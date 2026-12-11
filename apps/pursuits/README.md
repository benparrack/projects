# Pursuits

My life to-do list as one place to check each day. It shows what to do today, the next step for every goal, how
often I've actually shown up for each one, and a five-minute weekly review. Goals that have their own app (Atlas,
Crux, Backpack, Waveform...) open it in one click, and goals with a guide in Skills open that guide.

## Run

- From the app grid: **Pursuits** (Projects folder). It runs `app-launch Pursuits 5210 ... python3 server.py`.
- Or `python3 server.py` here and open http://127.0.0.1:5210/.

Everything is saved to `~/.local/share/pursuits/state.json`, not the browser, so it survives a new profile. Each day's
first save copies the previous file to `backups/state-YYYY-MM-DD.json` (the last 30 are kept). Each window also keeps
a copy in localStorage, so edits made while the server is down are sent next time.

## How it works

- **Today** picks, once per day: anything with a deadline in the next three days, then the one Movement, Study and
  Making goal that's most overdue for its rhythm (twice a week, daily...), then one errand if it's past its rhythm.
  The picks stay the same all day. **Done** logs a session and asks for a note and the next step. **Swap** trades a
  pick for the next most overdue goal of the same kind. Errands with no rhythm show under **On your plate**. **This
  week** has a dot per session and lists goals that are behind for this point in the week.
- **Goals**: every goal by area, with its next step, rhythm, last session, the last four weeks as ticks, and steps
  done. Each goal's page has: next step, steps to tick, a session log (back-dating allowed), why, area, kind, rhythm,
  deadline, which app it opens, and which Skills guide it links to. Status is Active, Later or Done. Principles (be
  kind, be patient, love) aren't tasks: they're shown on Today and in the review.
- **Review**: sessions against each rhythm this week, four questions (what moved, what got stuck, who did you show
  up for, focus for next week), and every goal's next step in one list to update. Past reviews are kept. Today nudges
  on weekends until it's done.

The starting list is in `seed.js`, from my to-do list. It's only used when there's no saved state.

## Server

`server.py` (stdlib only, bound to 127.0.0.1) serves the page and three endpoints:

- `GET/PUT /api/state`: the whole state. A PUT must carry the revision it was based on. If another window saved
  first, the server answers 409 with the newer state, and the page takes that instead of overwriting it.
- `POST /api/launch {app, path}`: runs an allowlisted launcher's `Exec` line from `~/.local/share/applications`.
  `path` (like `#/deck/greek`) is passed on as `APP_PATH`, which `app-launch` adds to the URL it opens.
- `GET /skills-data.js`: the Skills catalog's data, so goals can pick a guide by name.

PUT and launch are refused unless the request comes from this page (Origin check). Test settings: `PORT`,
`PURSUITS_DATA` (data folder) and `PURSUITS_APPS` (launcher folder).

## Test

- `node test.js`: the seed list, rhythm maths, what Today picks and swaps, week stats, streaks, cleaning saved state.
- `node e2e.mjs [screenshot-dir]`: starts its own server on :5290 with a throwaway data folder and fake launchers.
  It drives Firefox through Done/notes/undo, Swap, opening an app with a deep link, editing a goal, steps,
  sessions, a new goal, the review, a save conflict between two windows, the Origin checks and phone size.
