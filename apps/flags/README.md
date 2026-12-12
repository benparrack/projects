# Atlas

Learn all 197 world flags (the 193 UN members plus Vatican City, Palestine, Kosovo and Taiwan), their capitals,
191 well-known cities that aren't capitals, the Greek alphabet and the periodic table. Quiz yourself and track what you know over time. Static files, no build,
works offline.

Five modes, switched at the top of the sidebar (or the bar at the top on a phone). Every screen below works the same in
each, and each mode keeps its own progress, lessons, notes and quiz history:

- **Flags**: name the flag, find the flag among 4, or type the country.
- **Capitals**: see a country (with its flag) and pick or type its capital, or see a capital and pick its country. Tips
  for the classic traps (Canberra not Sydney, Ottawa not Toronto, La Paz and Sucre), 32 sets of capitals people mix up,
  and a "Not the biggest city" drill.
- **Cities**: see a city and pick or type its country, or see a country and pick which city is in it. Each city has a
  one-line "known for" note, and wrong options always come from different countries.

- **Greek**: the 24 letters, capital and small. Name the letter, find it among 4, or type its name. Each has how it
  sounds and where you'll meet it (π, Σ, Δ, λ, μ...). Four lessons of six, plus 8 look-alike sets (η/n, ν/v, ρ/p, ζ/ξ,
  the two O's...). Quiz scopes: sets of six, vowels or consonants.
- **Elements**: all 118, by symbol and name. Name the element, find its symbol, or type it (Aluminum/Aluminium,
  Sulfur/Sulphur and Cesium/Caesium all count). 19 lessons in atomic-number order, 10 look-alike sets (the Latin
  symbols, Mg/Mn/Mo, the C, N, P, S and T symbols...), a one-line fact for every element, and Browse shows a real
  periodic table coloured by family (Hide names turns it into a blank-table test). Quiz scopes: periods or families.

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
- **Quiz**: pick the whole world, continents, regions, hand-picked countries, look-alike sets, everything from the
  lessons you've finished (**Learned**, also linked from Learn > Lessons; it grows with each lesson), or your weak spots; pick
  Name the flag, Find the flag, Type it, or Mixed; 10, 20, 50 or all. Wrong options are smart (look-alikes and
  neighbours first). Results show your misses with what you answered, "Retry the ones I missed", and personal bests.
- **World map**: name all 197 countries from memory against a stopwatch. Each one turns green on the map the moment
  it's typed right (no Enter), and fills its blank under its continent. Abbreviations count (UK, DRC, UAE, USA, NZ,
  CAR, PNG, KSA...). When what you've typed could still become another country ("uk" for Ukraine, "niger" for Nigeria)
  or a longer name ("us" for "usa"), it waits for a short pause instead; Enter takes it at once and forgives small
  typos. The stopwatch starts with your first key and pauses when you leave the page; a game in progress survives a
  reload. Give up shows the misses in red. Zoom with the buttons, Ctrl+scroll or a double-click, and drag to pan. Shared
  by all modes; best time and recent games are kept.
- **Browse**: by area (continent, then region), by country (A to Z table with capital and progress), or all flags.
  Search by name, capital or region; **Hide names** turns the page into a self-test. Click any flag for its detail sheet
  (tip, capital, your answer history, next review, look-alikes, notes); arrow keys step through.
- **Progress**: every flag coloured by level (New, Learning, Known, Mastered), mastery per region, a 20-week activity
  heatmap, the quiz score trend, and the full quiz history.
- **Settings**: dark or light, daily goal (shared by all modes), export/import a JSON backup of everything, reset (two
  clicks; a copy is kept in storage).

Typed answers forgive small typos, swapped letters, accents, "St." for "Saint", and common aliases (Ivory Coast, Czech
Republic, USA, Burma...), but never accept another country's name ("Austria" is wrong for Australia, "Niger" for Nigeria).
Capitals accept old and alternative names too (Kiev, Washington DC, Sucre or La Paz, Pretoria or Cape Town).

## Run

- From the app grid: **Atlas** (Projects folder). It runs `app-launch Flags 5187 ...`, which starts
  `python3 -m http.server 5187` here if needed and opens a Chrome app window with its own profile.
- Progress lives in that Chrome profile's localStorage for http://127.0.0.1:5187, so always open it the same way
  (or move it with Settings > Export / Import). The launcher's class stays `Flags` because it names that profile
  (`~/.config/flags-chrome`); changing it would open an empty one. The folder and the `flags.v1` storage key keep the old
  name for the same reason.
- Code changes never touch saved progress. When the saved format changes, `logic.js` `migrate()` upgrades it on load (the
  flags-only format from before modes existed is copied to `flags.v1.backup-before-v2` first), and `test.js` checks that
  nothing is lost.

## Test

- `node e2e-decks.mjs [screenshot-dir]` (same server): the Greek and Elements decks: a lesson, a typed quiz on one
  family, every Browse mode with Hide names, the periodic table, detail sheet, look-alike drill, and phone size.
- `node test.js`: data (197 countries, every flag file, look-alike codes, cities), spaced repetition, typed-answer
  matching for countries and capitals, World map auto-submit rules and coverage, quiz building, lessons, streaks, and
  upgrading old saved progress.
- `python3 -m http.server 5192`, then `node e2e.mjs [screenshot-dir]`: drives Firefox through upgrading flags-only
  progress, then in each mode a lesson, quizzes with misses and a retry, reviews, drills, Browse and Progress, plus
  export/reset/import, switching modes mid-quiz, a full World map game (typing all 197, with a reload midway), and
  phone size. It imports
  playwright-core from the npx cache (see the path at the top); if that cache updates, point it at a copy whose
  `browsers.json` Firefox revision is in `~/.cache/ms-playwright/`.

## Files

- `worldmap.js`: the world map (Natural Earth 1:50m, public domain), generated once by `build-worldmap.mjs`.
- `decks.js`: the Greek letters and the elements (with their table positions and families), and their look-alike sets.
- `data.js`: countries (code, name, region, capital, tips, aliases), flag and capital look-alike sets, and cities.
- `logic.js`: pure logic (scheduling, matching, distractors, lessons, streaks), shared by the app and `test.js`.
- `app.js`: the UI. Hash routes, one saved state object (`flags.v1` in localStorage, holding `decks.flags`,
  `decks.capitals`, `decks.cities`), one question engine for quizzes, lessons, reviews and drills. `DECKS` says how each
  mode shows and asks its items.
- `flags/*.svg`: flag images from [flagcdn.com](https://flagcdn.com) (public domain, from Wikimedia Commons), in their
  real proportions. `ratios.js` holds each one's width/height so layouts don't jump; if a flag file changes, regenerate it:

  ```sh
  node -e 'const fs=require("fs"),o={};for(const f of fs.readdirSync("flags").sort()){const s=fs.readFileSync("flags/"+f,"utf8").slice(0,800),v=s.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/),w=s.match(/<svg[^>]*\swidth="([\d.]+)/),h=s.match(/<svg[^>]*\sheight="([\d.]+)/);o[f.slice(0,-4)]=+(w&&h?w[1]/h[1]:v[1]/v[2]).toFixed(4)}fs.writeFileSync("ratios.js","// Width/height of each flag SVG (generated from flags/*.svg; see README).\nwindow.FLAG_RATIO = "+JSON.stringify(o)+";\n")'
  ```
