# Flags

Learn all 197 world flags (the 193 UN members plus Vatican City, Palestine, Kosovo and Taiwan), quiz yourself, and track
what you know over time. Static files, no build, works offline.

- **Home**: mastered count, reviews due, day streak, today vs your daily goal, next lesson, quick quiz, progress per
  continent, recent quizzes, flags that need work.
- **Learn**
  - **Lessons**: 38 short lessons, one per region (split into chunks of 7 or fewer). Study each flag (big flag, capital,
    a "how to recognise it" tip, its look-alikes, your own memory hook), then practise: name it, find it among 4, type it.
    Misses come back a few questions later.
  - **Daily review**: spaced repetition. Every answer anywhere in the app updates the flag's schedule, which steps through
    1, 3, 7, 16, 35 and 90 days. A miss starts it over. Answer by typing, or press Space to reveal and grade yourself.
  - **Weak spots**: drills the flags you've missed recently.
  - **Look-alikes**: 36 sets of easily confused flags (Chad/Romania, Indonesia/Monaco/Poland, the Nordic crosses...),
    side by side with what tells them apart, plus a drill where the wrong options all come from the set.
- **Quiz**: pick the whole world, continents, regions, hand-picked countries, look-alike sets or your weak spots; pick
  Name the flag, Find the flag, Type it, or Mixed; 10, 20, 50 or all. Wrong options are smart (look-alikes and
  neighbours first). Results show your misses with what you answered, "Retry the ones I missed", and personal bests.
- **Browse**: by area (continent, then region), by country (A to Z table with capital and progress), or all flags.
  Search by name, capital or region; **Hide names** turns the page into a self-test. Click any flag for its detail sheet
  (tip, capital, your answer history, next review, look-alikes, notes); arrow keys step through.
- **Progress**: every flag coloured by level (New, Learning, Known, Mastered), mastery per region, a 20-week activity
  heatmap, the quiz score trend, and the full quiz history.
- **Settings**: dark or light, daily goal, export/import a JSON backup, reset (two clicks; a copy is kept in storage).

Typed answers forgive small typos, swapped letters, accents, "St." for "Saint", and common aliases (Ivory Coast, Czech
Republic, USA, Burma...), but never accept another country's name ("Austria" is wrong for Australia, "Niger" for Nigeria).

## Run

- From the app grid: **Flags** (Projects folder). It runs `app-launch Flags 5187 ...`, which starts
  `python3 -m http.server 5187` here if needed and opens a Chrome app window with its own profile.
- Progress lives in that Chrome profile's localStorage for http://127.0.0.1:5187, so always open it the same way
  (or move it with Settings > Export / Import).

## Test

- `node test.js`: data (197 countries, every flag file, look-alike codes), spaced repetition, typed-answer matching,
  quiz building, lessons, streaks.
- `python3 -m http.server 5192`, then `node e2e.mjs [screenshot-dir]`: drives Firefox through a lesson, a quiz with
  misses and a retry, a review, a look-alike drill, Browse, Progress, export/reset/import and phone size. It imports
  playwright-core from the npx cache (see the path at the top); if that cache updates, point it at a copy whose
  `browsers.json` Firefox revision is in `~/.cache/ms-playwright/`.

## Files

- `data.js`: countries (code, name, region, capital, tip, aliases) and the look-alike sets.
- `logic.js`: pure logic (scheduling, matching, distractors, lessons, streaks), shared by the app and `test.js`.
- `app.js`: the UI. Hash routes, one saved state object (`flags.v1` in localStorage), one question engine for quizzes,
  lessons, reviews and drills.
- `flags/*.svg`: flag images from [flagcdn.com](https://flagcdn.com) (public domain, from Wikimedia Commons), in their
  real proportions. `ratios.js` holds each one's width/height so layouts don't jump; if a flag file changes, regenerate it:

  ```sh
  node -e 'const fs=require("fs"),o={};for(const f of fs.readdirSync("flags").sort()){const s=fs.readFileSync("flags/"+f,"utf8").slice(0,800),v=s.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/),w=s.match(/<svg[^>]*\swidth="([\d.]+)/),h=s.match(/<svg[^>]*\sheight="([\d.]+)/);o[f.slice(0,-4)]=+(w&&h?w[1]/h[1]:v[1]/v[2]).toFixed(4)}fs.writeFileSync("ratios.js","// Width/height of each flag SVG (generated from flags/*.svg; see README).\nwindow.FLAG_RATIO = "+JSON.stringify(o)+";\n")'
  ```
