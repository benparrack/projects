# kalshi-weather

Does a weather model beat Kalshi's daily temperature markets ("Will NYC's high be 72–73°F today?") after fees?
This project downloads every settled market, its hourly order-book quotes, its public trade tape and archived
forecasts from nine weather models, then runs a strict walk-forward backtest. Everything is paper-traded: placing
real orders is not built.

## Result (2026-12-02, 48 US series, Sep 2024 → Nov 2026)

**The edge is in how you trade, not in the weather.** Crossing the spread with the weather model (the original
strategy) has lost money since Kalshi switched its settlement source on ~2026-08-15, and the paper ledger agreed
(1,066 trades, −2.4%; the backtest over the same dates: −2.3%, so the live code matched the test). Resting a
**maker** order one cent inside the spread, priced off the market's own recalibrated odds, holds up:

| Strategy | Trades | ROI | p(ROI≤0) |
|---|---|---|---|
| **Maker, market-calibrated price, spreads ≥ 2¢** (all months) | 15,464 fills | **+2.5%** | 0.000 |
| — highs, day-of (08:00) | 7,104 | +2.0% | 0.002 |
| — highs, evening-before (18:00 the day before) | 6,019 | +2.1% | 0.001 |
| — lows, evening-before | 2,341 | +5.0% | 0.000 |
| — since the settlement switch | 4,003 | +1.5% | 0.093 |
| — before the switch (checked once, after the idea was found on post-switch data) | 11,461 | +2.8% | 0.000 |
| Maker on 1¢ spreads (joining an existing queue, so skipped), before / since the switch | 4,695 / 2,293 | +1.0% / +0.7% | 0.08 / 0.27 |
| Taker, weather + market blend (holdout Oct 2025 → Nov 2026) | 17,852 | +1.5% | 0.001 |
| — since the settlement switch | 6,325 | −0.5% to −1.4% | 0.78–0.96 |

26 of 27 months were positive for the maker (Aug 2026: −0.7%; Oct and Nov 2026: +2.7%, +3.1%). The weather model
doesn't help it: since the switch, pricing maker orders off the weather blend earned +0.3% against +1.5% for the
market alone (both measured with 1¢ spreads included). What pays is the spread plus the market's
favourite-longshot bias (`MarketCal`). Fills come from Kalshi's trade tape: a resting order counts as filled only if
a taker traded at or through its price within 4 hours, and fills that then lost are counted (adverse selection is in
the number). Spreads of 1¢ are skipped because there our order would join a queue, and the tape can't tell whether
it would have reached us.

At 10 contracts per order that is about $2,800 of profit over 27 months on ~$114k of contracts bought, before any
real-world slippage the tape can't show. Treat it as "worth paper-trading properly", not proven money.

## Run

```bash
./run.sh pull          # first time: several hours (Kalshi ~5 requests/s, Open-Meteo free-tier caps). Resumes; re-run to top up.
./run.sh backtest      # walk-forward test, verdicts (taker and maker), trains the live models, writes reports/latest.html
./run.sh scan          # live maker orders (data/paper-maker.csv) and weather taker picks (data/paper.csv)
./run.sh settle        # fill in results; maker orders are checked against the trade tape 4 h after placement
./run.sh report        # rebuild the report with current picks and the taker ledger
.venv/bin/python -m pytest -q tests
```

Paper-trade automatically (hourly at :02, just after each city's 08:00 and 18:00 local decision times; the report
is rebuilt each run):

```bash
cp systemd/kalshi-weather.* ~/.config/systemd/user/ && systemctl --user daemon-reload && systemctl --user enable --now kalshi-weather.timer
journalctl --user -u kalshi-weather -n 30   # last run
./run.sh settle                             # both ledgers' running totals
```

`scan` only acts in the first 30 minutes after the two moments the backtest tested: **day-of** (daily highs, 08:00
local) and **evening-before** (highs and lows for tomorrow, 18:00 local). Paper trades placed hours later lost more,
because by then the market has absorbed newer model runs and observations. Maker orders go first and need only
Kalshi, so an Open-Meteo outage skips the weather picks but not them.

## How it works

| Step | Where | What |
|---|---|---|
| Markets | `kalshi.py`, `data.py` | Every `KXHIGH*`/`KXLOW*` series, settled markets from both the live and historical endpoints, and hourly bid/ask candles (batched for recent markets). |
| Stations | `stations.py` | Settlement station parsed from each series' rules (`CLINYC` → KNYC, "recorded at EGLL"). US climate days run midnight to midnight local *standard* time all year; international ones use the civil day. |
| Forecasts | `weather.py` | Open-Meteo Previous Runs API: what GFS, ECMWF, ICON, GEM, JMA, Météo-France, UKMO, NBM and AIFS forecast 1–2 days ahead, from Feb 2024. Only forecasts already public at decision time are used. |
| Fresh runs | `fresh.py` | Open-Meteo Single Runs API (archive from Apr 2026): the newest 00/06/12/18Z run at least 8 h older than the decision, replacing the 24/48 h-old run above where it exists (flagged `fresh` in the features). `KWX_FRESH=0` backtests without it. |
| NWS guidance | `nbs.py` | National Blend of Models text guidance (NBS, US stations), archived per run at IEM: the newest run issued ≥3 h before each decision. Alone it beats the 9-model ensemble (RMSE 2.7 vs 3.2 °F). |
| Observations | `obs.py` | ASOS observations from IEM: how far the models were off in the 3 hours before the decision. |
| Temperature model | `model.py` | Ridge regression of the settled value on the models' forecasts (bias-corrected per station and season), a second ridge for the spread, Student-t tails. Each bracket's probability is the t mass between its edges. |
| Blend | `model.py` | Logistic regression on the model's and the market's log-odds. If the market already knows everything, the model weight goes to ~0. A model-free baseline (`MarketCal`, the price recalibrated on history) shows how much is just favorite-longshot bias. |
| Backtest | `backtest.py` | Each month is predicted by models trained only on days before it. Trade if expected value beats the price plus Kalshi's taker fee (`ceil(0.07·C·P·(1−P))`) by a margin. The margin is picked on the first half of the months, and the second half (the holdout) decides the verdict. p-values come from a bootstrap over whole dates. |
| Maker | `maker.py` | One resting order per event and decision, 1¢ inside spreads of ≥2¢, at the side with the best expected value under `MarketCal`. Fills from the public trade tape (`/markets/trades`, `/historical/trades`, cached in `data/trades/`); maker fee `ceil(0.0175·C·P·(1−P))` charged always, to stay conservative. |
| Live | `live.py` | Same features from current forecasts, quarter-Kelly sizing (≤10% of bankroll per market), paper ledgers for both strategies. |

`dataset.check_brackets` re-derives every market's result from the settled temperature (e.g. NYC: 0 of 8,277 wrong),
so the bracket semantics can't drift silently.

## Limits

- Forecasts more than 12 °F from the other models' median are dropped (NBM's archive has 72 °F highs on 29 °F days in Nov 2024).
- Since mid-August 2026 Kalshi settles on The Weather Company's figure instead of the NWS climate report (same stations).
  Settled minus hourly-METAR max looks the same before and after (~+0.7 °F at NYC/CHI/AUS/MIA/LAX), so older data is kept.
- Taker fills at the hourly closing bid/ask, and assumes our 10 contracts don't move the price. Thin markets will be worse.
- Maker fills assume our order was first at its new price and that nobody reacted to it. A real order can still be
  front-run by someone improving on it, and 10 contracts is small: larger sizes would fill less often.
- The maker rule (market-calibrated, ≥2¢ spreads) was chosen after trying a few variants on post-switch data. The
  pre-switch check was run once, afterwards, but the post-switch figure alone (p 0.09) would not be convincing.
- Open-Meteo's free tier allows 5,000 location-calls an hour and 10,000 a day. A fresh-run backfill uses all of it, and
  while it does the live scan's weather picks get 429s (maker orders are unaffected).
- Open-Meteo's free API is for non-commercial use, which covers paper trading. Real-money use should move to a paid key.
- Placing orders is out of scope: it needs a funded Kalshi account and API keys.
