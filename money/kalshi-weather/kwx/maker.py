"""Maker strategy: rest a limit order one cent inside the spread at the decision instead of crossing it.

The price comes from the market itself, recalibrated on history (model.MarketCal: the favourite-longshot bias),
not from the weather model, which added nothing once fills were simulated honestly. We only quote when the spread
is at least MIN_SPREAD, so our order sets a new best price and is first in its queue: then a resting buy-YES at L
is filled iff some taker sells YES at L or lower before we cancel, i.e. a trade with taker_side "no" and
yes_price <= L in [decision, decision + REST]. Buy-NO is the mirror (taker buys YES at >= U). Filled orders that
then lose are counted, so adverse selection (we get hit when the price is about to move against us) is in the
result. We assume our own order wouldn't have changed anyone else's behaviour.
"""
import json
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import pandas as pd

from . import kalshi
from .backtest import summary
from .stations import DATA

TRADES = DATA / "trades"
REST = 4 * 3600  # cancel whatever hasn't filled after this many seconds
CONTRACTS = 10


def maker_fee(price):
    """Kalshi's maker fee where it applies (ceil(0.0175·C·P·(1−P)) per order), charged always to stay conservative."""
    price = np.asarray(price, dtype=float)
    return np.ceil(np.round(1.75 * CONTRACTS * price * (1 - price), 9)) / 100 / CONTRACTS


MIN_SPREAD = 0.02  # at 1c we'd join an existing queue, where tape fills overstate ours (tested: ~+1%, not significant)


def orders(df, p, margin):
    """Resting order per quote row: buy YES at bid+1c or buy NO at (1 - (ask-1c)), whichever has more expected
    value after the maker fee; keeps the best per (series, date, decision) when it beats `margin`."""
    bid, ask = df["bid"].to_numpy(), df["ask"].to_numpy()
    wide = ask - bid >= MIN_SPREAD - 1e-9
    yes_px = np.round(bid + 0.01, 2)
    sell_px = np.round(ask - 0.01, 2)
    no_px = np.round(1 - sell_px, 2)
    ev_y = np.where(wide & (yes_px <= 0.99), p - yes_px - maker_fee(yes_px), -np.inf)
    ev_n = np.where(wide & (no_px <= 0.99), (1 - p) - no_px - maker_fee(no_px), -np.inf)
    buy_yes = ev_y >= ev_n
    o = df.assign(side=np.where(buy_yes, "YES", "NO"), ev=np.where(buy_yes, ev_y, ev_n),
                  price=np.where(buy_yes, yes_px, no_px), limit_yes=np.where(buy_yes, yes_px, sell_px), p_used=p,
                  won=np.where(buy_yes, df["yes"].to_numpy(), 1 - df["yes"].to_numpy()))
    o["cost"] = o["price"] + maker_fee(o["price"])
    o = o[o["ev"] > margin]
    if len(o):
        o = o.loc[o.groupby(["series", "date", "decision"])["ev"].idxmax()]
    return o


def _load(series):
    f = TRADES / f"{series}.jsonl"
    out = {}
    if f.exists():
        for line in f.open():
            try:
                r = json.loads(line)
            except json.JSONDecodeError:
                continue
            out[(r["ticker"], r["t"])] = r["trades"]
    return out


def _window(tk, t, cutoff):
    """Trades in [t, t + REST], or None if the API kept failing (left uncached so a later run retries)."""
    # Markets settled before the cutoff live in the historical partition; try both to be safe.
    paths = ("/historical/trades", "/markets/trades") if t < cutoff else ("/markets/trades", "/historical/trades")
    try:
        for path in paths:
            tr = [[kalshi.ts(x["created_time"]), float(x["yes_price_dollars"]), x["taker_side"], float(x["count_fp"])]
                  for x in kalshi.paged(path, "trades", ticker=tk, min_ts=t, max_ts=t + REST)]
            if tr:
                return tr
        return []
    except RuntimeError:
        return None


def tape(rows, log=print):
    """{(ticker, t): [[ts, yes_price, taker_side, count], ...]} for [t, t + REST], fetched once and cached."""
    TRADES.mkdir(parents=True, exist_ok=True)
    cutoff = kalshi.historical_cutoff()
    out = {}
    for s, g in rows.groupby("series"):
        have = _load(s)
        todo = sorted({(tk, int(t)) for tk, t in zip(g["ticker"], g["t"]) if (tk, int(t)) not in have})
        # Requests are latency-bound; kalshi.get's lock still caps the overall request rate.
        with (TRADES / f"{s}.jsonl").open("a") as f, ThreadPoolExecutor(8) as pool:
            for (tk, t), tr in zip(todo, pool.map(lambda k: _window(*k, cutoff), todo)):
                if tr is None:
                    log(f"  {tk}: trade tape unavailable, skipped")
                    continue
                have[(tk, t)] = tr
                f.write(json.dumps({"ticker": tk, "t": t, "trades": tr}) + "\n")
                f.flush()
        if todo:
            log(f"  {s}: {len(todo)} trade windows fetched")
        out.update({k: have[k] for k in zip(g["ticker"], g["t"].astype(int)) if k in have})
    return out


def fills(o, tp):
    """Adds filled (bool) and fill_ts. Our order is the best price at its level, so any taker trade at or
    through it in the window reaches us first."""
    filled, when = [], []
    for r in o.itertuples():
        ts = None
        if (r.ticker, int(r.t)) not in tp:  # tape couldn't be fetched: unknown, not unfilled
            filled.append(None)
            when.append(None)
            continue
        for t, yp, side, n in sorted(tp.get((r.ticker, int(r.t)), [])):
            if t < r.t:
                continue
            if (r.side == "YES" and side == "no" and yp <= r.limit_yes + 1e-9) or \
               (r.side == "NO" and side == "yes" and yp >= r.limit_yes - 1e-9):
                ts = t
                break
        filled.append(ts is not None)
        when.append(ts)
    return o.assign(filled=filled, fill_ts=when)


def simulate(df, p, margin, log=print):
    """Filled maker trades with pnl, in the same shape backtest.summary() expects."""
    o = orders(df, p, margin)
    if o.empty:
        return o.assign(filled=[], pnl=[])
    o = fills(o, tape(o, log))
    o = o[o["filled"].notna()]
    t = o[o["filled"].astype(bool)].copy()
    t["pnl"] = t["won"] - t["cost"]
    return t.assign(fill_rate=len(t) / max(len(o), 1))


def evaluate(oos, switch, log=print):
    """Market-calibrated maker orders over every out-of-sample month, and since the settlement switch."""
    o = oos[np.isfinite(oos["p_mcal"])]
    t = simulate(o, o["p_mcal"].to_numpy(), 0.0, log)
    return {"all": summary(t), "recent": summary(t[t["date"] >= switch]), "fill_rate": float(t["fill_rate"].iloc[0])
            if len(t) else float("nan"), "range": (o["date"].min(), o["date"].max())}
