# Skills

A catalog of 64 skills worth learning. Each one has a guide that takes you from the first session to doing it well,
with milestones to tick as you go. You pick what to learn and when. It used to be Skill Wheel, which picked one at
random each week.

## Run

- From the app grid: **Skills** (Projects folder). It runs `app-launch Skills 5211 ...`, which serves this folder
  on :5211 and opens a Chrome app window.
- `#/skill/<id>` opens one guide directly. Pursuits uses this for its Guide buttons.

Progress lives in that window's localStorage (`skills.v1`). Export and Import are in the catalog's footer.

## What's in it

- **Catalog**: search (`/`), 7 categories, filter by status (not started, want to learn, learning, learned), and
  sort A to Z, quickest, cheapest or most progress. Skills you're learning sit on an "In progress" shelf with their
  next milestone. Skills you want to learn come next.
- **Each guide**: what it is, why it's worth it, gear, time to get solid, time per session, cost, and a safety note
  where it matters. **The path** has four stages (First steps, Basics, Solid, Beyond). Each stage has a goal, how to
  practise, and milestones to tick (dated). Then a good session, common mistakes, tips, resources (YouTube and web
  searches, so links never go dead) and related skills. The side panel shows your progress per stage, the next
  milestone and your notes.
- Ticking a milestone starts the skill. Ticking the last one marks it learned. Want to learn, Learning and Learned
  can also be set by hand.

16 skills are new this round: backflip, front flip, whistling, guitar, producing a beat, clay, drawing from life,
watercolour, bouldering technique, the muscle-up, skateboarding, freestyle swimming, the Linux command line, a neural
network from scratch, chess and lockpicking. The other 48 were rewritten in more depth.

## Files

- `skills.js`: the categories and every guide.
- `logic.js`: progress, status changes and loading saved state (pure, shared with `test.js`).
- `app.js`, `style.css`, `index.html`: the UI.

## Test

- `node test.js`: every guide's shape (four stages, 8 to 16 milestones, valid resources and links, no emoji) and the
  progress logic.
- `python3 -m http.server 5291`, then `node e2e.mjs [screenshot-dir]`: drives Firefox through searching, filtering, a
  guide, status, ticking milestones (mouse and keyboard), notes, finishing a skill, shelves, clearing, export and
  import, dark theme and phone size.
