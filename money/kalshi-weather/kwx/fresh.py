"""Fresh forecasts: the newest model run that was public at each decision, from Open-Meteo's Single Runs API.

weather.py's Previous Runs data is 24h (day-of) or 48h (evening-before) old by the decision, while the market
already prices the latest runs. Here each decision uses the newest 00/06/12/18Z cycle started at least
CYCLE_LAG before it (global models finish publishing ~4-7h after their cycle), so there's still no look-ahead.
The archive starts 2026-04-02 for most models; older days keep the Previous Runs features.
Rows have the same columns as weather.daily(), so the model treats them the same, plus fresh=1.
"""
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta, timezone

import pandas as pd

from .stations import DATA, local_time_utc
from .weather import DECISION_TIME, LEADS, MODELS, daily

URL = "https://single-runs-api.open-meteo.com/v1/forecast"
ARCHIVE_START = date(2026, 4, 3)
CYCLE_LAG = timedelta(hours=8)
HOURS = 60  # covers the settlement day from any cycle we pick (latest day end is ~44h after an evening cycle)
FRESH = DATA / "fresh"
PACE = 0.75  # seconds per location-call: stays under the free tier's 5,000 calls/hour


def cycle(station, d, lead):
    """Newest 6-hourly cycle (UTC) started at least CYCLE_LAG before the decision for day d."""
    hour, before = DECISION_TIME[lead]
    t = local_time_utc(station, d, hour, before) - CYCLE_LAG
    return t.replace(hour=t.hour - t.hour % 6, minute=0, second=0, microsecond=0)


def fetch(stations, run, wait=False):
    """{icao: hourly DataFrame} for one cycle, many stations per request, columns named like weather.fetch()'s
    (temperature_2m_previous_day{k}_{model}) for every lead so weather.daily() can be reused as is."""
    out = {}
    for unit in ("F", "C"):
        group = [s for s in stations if s["unit"] == unit]
        if not group:
            continue
        q = {"latitude": ",".join(str(s["lat"]) for s in group), "longitude": ",".join(str(s["lon"]) for s in group),
             "run": run.strftime("%Y-%m-%dT%H:%M"), "hourly": "temperature_2m", "models": ",".join(MODELS),
             "forecast_hours": HOURS, "timezone": "GMT",
             "temperature_unit": "fahrenheit" if unit == "F" else "celsius"}
        url = URL + "?" + urllib.parse.urlencode(q)
        attempt, limited = 0, 0
        while True:
            attempt += 1
            try:
                with urllib.request.urlopen(url, timeout=45) as r:
                    res = json.load(r)
                time.sleep(PACE * len(group))  # each location counts as one call against the free tier's limits
                break
            except urllib.error.HTTPError as e:
                if e.code == 400:  # cycle not archived (or not out yet)
                    return {}
                if e.code == 429 and not wait:  # live: fall back to the stale features rather than stall the scan
                    return {}
                if e.code == 429 and limited < 30:  # backfill: hourly/daily free-tier cap, wait for the next hour
                    limited += 1
                    now = datetime.now(timezone.utc)
                    time.sleep(3660 - now.minute * 60 - now.second)
                    continue
                if attempt >= 7:
                    raise RuntimeError(f"Open-Meteo single runs failed: {e}") from e
                time.sleep(min(600, 2 ** attempt * 10))
            except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
                if attempt >= 7:
                    raise RuntimeError(f"Open-Meteo single runs failed: {e}") from e
                time.sleep(2 ** attempt * 5)
        for s, loc in zip(group, res if isinstance(res, list) else [res]):
            h = pd.DataFrame(loc["hourly"])
            h["time"] = pd.to_datetime(h["time"], utc=True)
            h = h.set_index("time")
            h = h.rename(columns={f"temperature_2m_{m}": m for m in MODELS})
            h = h[[m for m in MODELS if m in h.columns]]
            out[s["icao"]] = pd.concat({f"temperature_2m_previous_day{k}_{m}": h[m] for k in LEADS for m in h},
                                       axis=1)
    return out


def rows_for(station, hourly, d, lead):
    """weather.daily()'s row for one (day, lead), from one run's hourly data; None if the run doesn't cover it."""
    r = [x for x in daily(station, hourly, [d]) if x["lead"] == lead]
    if not r:
        return None
    return dict(r[0], fresh=1, cycle=cycle(station, d, lead).isoformat())


def load(icao):
    f = FRESH / f"{icao}.csv"
    return pd.read_csv(f) if f.exists() else pd.DataFrame(columns=["date", "lead"])


def update(by_station, log=print):
    """Cache fresh rows for every station, day and lead (by_station: {icao: (info, days)}). Resumable."""
    stations = {i: v[0] for i, v in by_station.items()}
    FRESH.mkdir(parents=True, exist_ok=True)
    have = {i: load(i) for i in stations}
    done = {(i, r.date, r.lead) for i, h in have.items() for r in h.itertuples()}
    today = datetime.now(timezone.utc).date()
    todo = {}  # cycle -> [(icao, d, lead)]
    for i, (info, days) in by_station.items():
        for d in days:
            if not (ARCHIVE_START <= d < today - timedelta(days=1)):
                continue
            for k in LEADS:
                if (i, d.isoformat(), k) not in done:
                    todo.setdefault(cycle(info, d, k), []).append((i, d, k))
    log(f"  fresh runs: {len(todo)} cycles to fetch")
    new = {i: [] for i in stations}
    for n, run in enumerate(sorted(todo, reverse=True)):  # newest first: the recent regime matters most
        jobs = todo[run]
        got = fetch([stations[i] for i in sorted({j[0] for j in jobs})], run, wait=True)
        for i, d, k in jobs:
            r = rows_for(stations[i], got[i], d, k) if i in got else None
            # Remember gaps too (NaN row), so a missing cycle isn't re-requested on every pull.
            new[i].append(r or {"date": d.isoformat(), "lead": k, "fresh": 1, "cycle": run.isoformat()})
        if n % 10 == 9 or n == len(todo) - 1:
            for i, rows in new.items():
                if rows:
                    have[i] = pd.concat([have[i], pd.DataFrame(rows)], ignore_index=True).sort_values(["date", "lead"])
                    have[i].to_csv(FRESH / f"{i}.csv", index=False)
                    new[i] = []
            log(f"    {n + 1}/{len(todo)} cycles ({datetime.now():%H:%M})")


def forecast_rows(station, days):
    """Live: fresh rows for upcoming days (not cached). A cycle that isn't out yet comes back as no row."""
    out = []
    for d in sorted(days):
        for k in LEADS:
            run = cycle(station, d, k)
            if run > datetime.now(timezone.utc) - timedelta(hours=4):
                continue
            got = fetch([station], run)
            r = rows_for(station, got[station["icao"]], d, k) if station["icao"] in got else None
            if r:
                out.append(r)
    return pd.DataFrame(out)


ENABLED = os.environ.get("KWX_FRESH", "1") != "0"  # KWX_FRESH=0 backtests the stale-only features for comparison


def overlay(stale, fresh_rows):
    """Previous Runs rows with each (date, lead) replaced by its fresh row where that has ≥2 models.
    Adds fresh = 1/0 so the model can learn that fresh rows are more accurate."""
    stale = stale.assign(fresh=0)
    if not ENABLED or fresh_rows.empty:
        return stale
    cols = [c for c in fresh_rows.columns if c.endswith("_max")]
    fr = fresh_rows[fresh_rows[cols].notna().sum(axis=1) >= 2].drop(columns="cycle", errors="ignore")
    out = pd.concat([stale, fr], ignore_index=True).drop_duplicates(["date", "lead"], keep="last")
    return out.sort_values(["date", "lead"]).reset_index(drop=True)
