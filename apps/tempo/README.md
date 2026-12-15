# Tempo

A local chess trainer for getting good at chess: puzzles, an opening repertoire for White and Black, middlegame
plans, endgame technique, board vision and game review, all tied to one progress record. Everything runs on
this computer; Stockfish 19 runs in the browser.

Run it from the app menu (**Tempo**), or:

```
python3 server.py          # http://127.0.0.1:5220
```

## What is in it

- **Today**: a short daily plan built from your own data (warm-up, puzzles at your level, opening lines due,
  your game mistakes, the next endgame, a game at a bot level that moves with your results), tip of the day,
  focus areas.
- **Play**: Stockfish bot, levels 1 to 10 (about 400 to 2700), playing human-like moves instead of only
  weakened engine moves. Clocks, premoves, takeback, hint, coach (warns before a mistake), eval bar, blindfold,
  start from any opening line or FEN. Games are saved and reviewed automatically.
- **Puzzles**: 10,753 Lichess puzzles (400 to 3000), Glicko-2 rating; modes: rated, by theme (60+), rush
  (3 or 5 min), streak, blindfold (memorise, then solve without pieces), missed puzzles on spaced review, and
  puzzles made from your own games' mistakes.
- **Openings**: 7 courses (Italian, 1.e4 vs everything else, London, Queen's Gambit; 1...e5, Caro-Kann, QGD
  and flank openings), 60 lines with a comment on each important move, traps included. Learn by playing the
  moves, then drill from memory on spaced repetition (1, 3, 7, 16, 35, 90 days). Name-the-opening quiz, and
  your own lines.
- **Middlegame**: six pawn structures with plans for both sides, played out against the bot; converting won
  positions; tactics by plan; strategy lessons.
- **Endgames**: 15 drills (basic mates, king and pawn, Lucena, Philidor, queen vs pawn, wrong bishop and
  more) against Stockfish at full strength, with stars by move count, hints, a demo, and mirrored versions
  for practising as Black.
- **Board vision**: find the square, name the square, light or dark, knight routes, find every check, loose
  pieces.
- **My games**: import from Lichess or Chess.com by username, or paste PGN; batch review; stats by colour,
  opening and game phase.
- **Analysis**: move classification (best, only move, book, inaccuracy, mistake, blunder), accuracy, eval
  graph, explanations, retry your mistakes, live multi-line engine.
- **Tips & lessons**: about 55 short lessons with real examples on the board, linked to the drill that trains
  each one, plus 50 quick tips.
- **Progress**: rating and accuracy over time, strongest and weakest themes, results by bot level, repertoire
  and endgame mastery, vision bests, minutes per area, activity heatmap.

## Data

State is one JSON file at `~/.local/share/tempo/state.json` (override with `TEMPO_DATA`), with a daily backup
for 30 days and a copy in the browser's local storage. Settings has export, restore and reset. Imports send
only the username to Lichess or Chess.com, and only when you start one.

## Tests

```
node test.js              # content and logic: every line, structure, lesson and drill is legal; SRS, Glicko
node e2e.mjs [shots-dir]  # Firefox click-through: solve and miss a puzzle, play and review a game,
                          # learn a line, start an endgame, a vision drill, analysis, every page renders
node e2e-content.mjs      # Stockfish checks the content: lines end in sound positions, drills are the
                          # win or draw they claim (needs a server on 5291)
```

The browser tests use playwright-core with Firefox (`MOZ_DISABLE_CONTENT_SANDBOX=1` on this machine).

## Rebuilding the data

`tools/build_puzzles.py` samples the Lichess puzzle database into `data/puzzles.json`;
`tools/build_openings.mjs` turns lichess-org/chess-openings into `data/openings.json`.

## Credits

Stockfish 19 (GPLv3, via stockfish.js), chessground (GPLv3), chess.js (BSD-2), Lichess puzzle and opening
databases (CC0), cburnett pieces (CC BY-SA 3.0). Licences are in `vendor/LICENSES.md`.
