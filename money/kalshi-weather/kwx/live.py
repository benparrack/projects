"""Today's picks from live quotes, sizing, and the paper-trading ledger."""
import pickle
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import numpy as np
import pandas as pd

from . import dataset, fresh, kalshi, maker, nbs, obs, stations, weather
from .backtest import trades
from .model import bracket_probs

STATE = stations.DATA / "state.pkl"
LEDGER = stations.DATA / "paper.csv"
MAKER_LEDGER = stations.DATA / "paper-maker.csv"
# Only trade in the hour the backtest tested (08:00 / 18:00 local quotes; the timer scans at :02). Later the market
# has absorbed newer model runs and observations the features don't have; paper trades placed 2-6 h late lost more.
WINDOW_MINUTES = 30
KELLY = 0.25
MAX_BET = 0.10            # never more than this share of the bankroll on one market


def save_state(state):
    STATE.write_bytes(pickle.dumps(state))


def load_state():
    if not STATE.exists():
        raise SystemExit("No trained model yet: run `./run.sh backtest` first.")
    return pickle.loads(STATE.read_bytes())


def decision_for(info, kind, d, now):
    """Which tested decision a market for day d matches right now, if any."""
    local = now.astimezone(ZoneInfo(info["tz"]))
    for name, dec in dataset.DECISIONS.items():
        if kind in dec["kinds"] and d == local.date() + timedelta(days=dec["days_before"]):
            start = local.replace(hour=dec["hour"], minute=0, second=0, microsecond=0)
            if start <= local < start + timedelta(minutes=WINDOW_MINUTES):
                return name
    return None


def candidates(state, now=None):
    """Live quote rows (same columns as dataset.build's quotes) for every market we have a tested decision for."""
    now = now or datetime.now(timezone.utc)
    st = stations.load()
    rows = []
    for s, info in sorted(st.items()):
        kind = dataset.kind_of(s)
        for m in kalshi.open_markets(s):
            if not m["strike_type"] in ("greater", "less", "between"):
                continue
            d = date.fromisoformat(m["date"])
            dec = decision_for(info, kind, d, now)
            if dec is None or m["yes_bid"] is None or m["yes_ask"] is None:
                continue
            lo, hi = dataset.bracket(m["strike_type"], m["floor"], m["cap"])
            rows.append({"series": s, "date": m["date"], "ticker": m["ticker"], "decision": dec,
                         "lead": dataset.DECISIONS[dec]["lead"], "lo": lo, "hi": hi, "unit": info["unit"],
                         "bid": m["yes_bid"], "ask": m["yes_ask"], "yes": 0, "volume": m["volume"],
                         "t": int(now.timestamp()), "label": m.get("yes_sub_title") or ""})
    return pd.DataFrame(rows)


def live_events(quotes):
    """Forecast rows for the stations/days in `quotes`, built exactly like the training data."""
    st = stations.load()
    out = []
    for s, g in quotes.groupby("series"):
        info = st[s]
        days = {date.fromisoformat(d) for d in g["date"]}
        f = fresh.overlay(weather.forecast_days(info, days), fresh.forecast_rows(info, days))
        if f.empty:
            continue
        cols = dataset.temp_cols(f)
        f[cols] = dataset.to_f(f[cols], info["unit"])
        f["series"], f["kind"], f["unit"] = s, dataset.kind_of(s), info["unit"]
        out.append(dataset.drop_outliers(f))
    if not out:
        return pd.DataFrame()
    return nbs.attach(obs.attach(pd.concat(out, ignore_index=True), st, obs.recent), st, nbs.recent)


def size(p, price, bankroll):
    """Quarter-Kelly stake for a binary contract bought at `price` (fee included) with win probability p."""
    f = max(0.0, (p - price) / (1 - price)) * KELLY
    stake = min(f, MAX_BET) * bankroll
    return int(stake // price)


def picks(state, bankroll, now=None):
    q = candidates(state, now)
    if q.empty:
        return q
    ev = live_events(q)
    if ev.empty:
        return pd.DataFrame()
    q["p_model"] = bracket_probs(state["models"], ev, q)
    q = q[np.isfinite(q["p_model"])].copy()
    q["p_blend"] = np.nan
    for dec, g in q.groupby("decision"):
        b = state["blends"].get(dec)
        if b is not None:
            q.loc[g.index, "p_blend"] = b.predict(g["p_model"].to_numpy(), g)
    q = q[np.isfinite(q["p_blend"])]
    t = trades(q, q["p_blend"].to_numpy(), state["margin"])
    if t.empty:
        return t
    t["p_side"] = np.where(t["side"] == "YES", t["p_blend"], 1 - t["p_blend"])
    t["contracts"] = [size(p, c, bankroll) for p, c in zip(t["p_side"], t["cost"])]
    t["mode"] = "LIVE" if state["verdict"] == "EDGE" else "PAPER"
    return t[t["contracts"] > 0].sort_values("ev", ascending=False)  # too small an edge to size means no pick


def maker_orders(state, now=None):
    """Resting orders to place now: market-calibrated price, one cent inside spreads of 2c or more."""
    q = candidates(state, now)
    if q.empty or not state.get("cals"):
        return pd.DataFrame()
    q["p_mcal"] = np.nan
    for dec, g in q.groupby("decision"):
        if dec in state["cals"]:
            q.loc[g.index, "p_mcal"] = state["cals"][dec].predict(g)
    q = q[np.isfinite(q["p_mcal"])]
    return maker.orders(q, q["p_mcal"].to_numpy(), 0.0).sort_values("ev", ascending=False)


MAKER_COLS = ["logged", "ticker", "series", "date", "decision", "t", "side", "price", "limit_yes", "cost", "p_used",
              "ev", "contracts", "label", "filled", "result", "pnl"]


def log_maker(o):
    """Record resting orders once per (ticker, decision); fills are checked against the tape at settle time."""
    old = pd.read_csv(MAKER_LEDGER) if MAKER_LEDGER.exists() else pd.DataFrame(columns=MAKER_COLS)
    new = o.assign(logged=datetime.now(timezone.utc).isoformat(timespec="minutes"), contracts=maker.CONTRACTS,
                   filled="", result="", pnl=np.nan)[MAKER_COLS]
    seen = set(zip(old["ticker"], old["decision"]))
    new = new[[(a, b) not in seen for a, b in zip(new["ticker"], new["decision"])]]
    if len(new):
        pd.concat([old, new], ignore_index=True).to_csv(MAKER_LEDGER, index=False)
    return len(new)


def _result(ticker):
    m = (kalshi.get(f"/markets/{ticker}") or {}).get("market") or \
        (kalshi.get(f"/historical/markets/{ticker}") or {}).get("market") or {}
    return m.get("result") if m.get("result") in ("yes", "no") else None


def settle_maker():
    """Once an order's rest window is over, decide from the trade tape whether it filled; then settle fills."""
    if not MAKER_LEDGER.exists():
        return pd.DataFrame()
    led = pd.read_csv(MAKER_LEDGER, dtype={"filled": str, "result": str})
    pending = led[(led["filled"].fillna("") == "") & (led["t"] + maker.REST < datetime.now(timezone.utc).timestamp())]
    if len(pending):
        f = maker.fills(pending, maker.tape(pending, log=lambda *a: None))
        known = f["filled"].notna()
        led.loc[f.index[known], "filled"] = f.loc[known, "filled"].map({True: "yes", False: "no"})
    for i, r in led[(led["filled"] == "yes") & (led["result"].fillna("") == "")].iterrows():
        res = _result(r["ticker"])
        if res:
            won = (res == "yes") == (r["side"] == "YES")
            led.loc[i, "result"] = res
            led.loc[i, "pnl"] = round((float(won) - r["cost"]) * r["contracts"], 4)
    led.to_csv(MAKER_LEDGER, index=False)
    return led


def log_paper(t):
    """Record picks once per (ticker, decision) so repeated scans don't double count."""
    cols = ["logged", "ticker", "series", "date", "decision", "side", "price", "cost", "p_side", "ev", "contracts",
            "label", "result", "pnl"]
    old = pd.read_csv(LEDGER) if LEDGER.exists() else pd.DataFrame(columns=cols)
    new = t.assign(logged=datetime.now(timezone.utc).isoformat(timespec="minutes"), result="", pnl=np.nan)
    new["contracts"] = new["contracts"].clip(lower=1)  # paper-trade at least one contract so every pick counts
    new = new[cols]
    seen = set(zip(old["ticker"], old["decision"]))
    new = new[[(a, b) not in seen for a, b in zip(new["ticker"], new["decision"])]]
    if len(new):
        pd.concat([old, new], ignore_index=True).to_csv(LEDGER, index=False)
    return len(new)


def settle():
    """Fill in results for paper trades whose markets have settled. Returns the ledger."""
    if not LEDGER.exists():
        return pd.DataFrame()
    led = pd.read_csv(LEDGER, dtype={"result": str})
    for i, r in led[led["result"].isna() | (led["result"] == "")].iterrows():
        res = _result(r["ticker"])
        if res:
            won = (res == "yes") == (r["side"] == "YES")
            led.loc[i, "result"] = res
            led.loc[i, "pnl"] = round((float(won) - r["cost"]) * r["contracts"], 4)
    led.to_csv(LEDGER, index=False)
    return led


def ledger_summary(led):
    done = led[led["pnl"].notna()] if len(led) else led
    if done.empty:
        return {"n": len(led), "settled": 0}
    if "filled" in led:  # maker ledger: orders that never filled cost nothing and don't count
        return {"orders": len(led), "fill_rate": float((led["filled"] == "yes").sum() / max(led["filled"].isin(["yes", "no"]).sum(), 1)),
                **ledger_summary(led[led["filled"] == "yes"].drop(columns="filled"))}
    cost = float((done["cost"] * done["contracts"]).sum())
    return {"n": len(led), "settled": len(done), "pnl": float(done["pnl"].sum()), "cost": cost,
            "roi": float(done["pnl"].sum() / cost) if cost else float("nan"),
            "win": float((done["pnl"] > 0).mean())}
