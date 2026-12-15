// Content and logic checks. Run: node test.js
// Every opening line, structure and lesson line must be legal; drills must be legal positions; puzzles must replay;
// spaced repetition, ratings and board helpers behave.
import assert from 'assert';
import { readFileSync } from 'fs';
import { Chess } from './vendor/chess.js';
import { COURSES, parseLine } from './content/repertoire.js';
import { STRUCTURES } from './content/structures.js';
import { LESSONS, CATEGORIES, TIPS } from './content/lessons.js';
import { DRILLS, GROUPS, randomMate } from './content/endgames.js';
import { glicko, grade, INTERVALS, THEMES, openingOf } from './js/data.js';
import { mirrorFen, material } from './js/board.js';

let n = 0;
const ok = (c, m) => { assert(c, m); n++; };

// ---------- openings ----------
const ids = new Set();
for (const c of COURSES) {
  ok(['w', 'b'].includes(c.side), `${c.id} side`);
  ok(c.lines.length >= 4 && c.ideas.length >= 3 && c.blurb, `${c.id} has lines, ideas and a blurb`);
  for (const l of c.lines) {
    ok(!ids.has(l.id), `unique line id ${l.id}`); ids.add(l.id);
    const steps = parseLine(l.moves);
    ok(steps.length >= 6, `${l.id} is long enough`);
    ok(steps.some(s => s.note), `${l.id} explains something`);
    const ch = new Chess();
    steps.forEach((s, i) => { try { ch.move(s.san); } catch (e) { assert.fail(`${l.id}: illegal move ${i + 1} ${s.san}`); } });
    // Each line ends on your opponent's move or yours, but never in the middle of nothing: at least one of your moves.
    const yours = steps.filter((_, i) => (i % 2 === 0) === (c.side === 'w'));
    ok(yours.length >= 3, `${l.id} has at least three of your moves`);
    if (l.trap) ok(/trap/i.test(l.name), `${l.id} trap lines say so in the name`);
  }
}
// The smothered-mate trap really is mate.
{ const ch = new Chess(); parseLine(COURSES.find(c => c.id === 'caro').lines.find(l => l.id === 'ck-smothered-trap').moves).forEach(s => ch.move(s.san)); ok(ch.isCheckmate(), 'Caro smothered mate trap ends in mate'); }
// The Elephant trap wins a piece for Black.
{ const ch = new Chess(); parseLine(COURSES.find(c => c.id === 'qgd').lines.find(l => l.id === 'qgd-elephant').moves).forEach(s => ch.move(s.san)); ok(material(ch).diff === -2, 'Elephant trap leaves Black a knight for a pawn up'); }
// parseLine attaches comments to the move before them.
{ const p = parseLine('e4 {centre} e5 Nf3 {attack}'); ok(p.length === 3 && p[0].note === 'centre' && !p[1].note && p[2].note === 'attack', 'parseLine'); }

// ---------- structures and lessons ----------
for (const s of STRUCTURES) {
  const ch = new Chess();
  s.moves.split(' ').forEach((m, i) => { try { ch.move(m); } catch (e) { assert.fail(`${s.id}: illegal move ${i + 1} ${m}`); } });
  ok(s.white.length >= 3 && s.black.length >= 3 && s.summary, `${s.id} has plans`);
}
const lessonIds = new Set();
for (const l of LESSONS) {
  ok(!lessonIds.has(l.id), `unique lesson ${l.id}`); lessonIds.add(l.id);
  ok(CATEGORIES.some(c => c.id === l.cat), `${l.id} category`);
  ok(l.body.length >= 1 && l.body.every(p => p.length > 20), `${l.id} body`);
  if (l.moves) { const ch = new Chess(); l.moves.split(' ').forEach(m => { try { ch.move(m); } catch (e) { assert.fail(`${l.id}: illegal ${m}`); } }); }
  if (l.theme) ok(THEMES[l.theme], `${l.id} theme ${l.theme} is known`);
}
ok(TIPS.length >= 40 && new Set(TIPS).size === TIPS.length, 'tips are many and unique');
ok(!/[\u{1F300}-\u{1FAFF}]/u.test(readFileSync('content/lessons.js', 'utf8') + readFileSync('content/repertoire.js', 'utf8')), 'no emojis in content');

// ---------- endgames ----------
for (const d of DRILLS) {
  ok(GROUPS.some(g => g.id === d.group), `${d.id} group`);
  let ch; try { ch = new Chess(d.fen); } catch (e) { assert.fail(`${d.id}: illegal FEN ${e.message}`); }
  ok(!ch.isGameOver(), `${d.id} is not already over`);
  ok(['mate', 'promote', 'draw'].includes(d.goal), `${d.id} goal`);
  ok(d.goal === 'draw' ? d.hold > 0 : d.par > 0, `${d.id} has par or hold`);
  ok(d.lesson && d.steps.length >= 2, `${d.id} lesson`);
  const m = new Chess(mirrorFen(d.fen));
  ok(m.turn() !== ch.turn() && m.moves().length === ch.moves().length, `${d.id} mirrors to the same position for the other side`);
}
for (const k of ['kqk', 'krk', 'krrk', 'kbbk', 'kbnk']) for (let i = 0; i < 40; i++) {
  const f = randomMate(k, Chess); const ch = new Chess(f);
  ok(ch.turn() === 'w' && !ch.isGameOver() && !ch.inCheck(), `random ${k} is a fresh legal start`);
}
ok(mirrorFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1') === 'rnbqkbnr/pppp1ppp/8/4p3/8/8/PPPPPPPP/RNBQKBNR w KQkq e6 0 1', 'mirrorFen');

// ---------- puzzles and openings data ----------
const puzzles = JSON.parse(readFileSync('data/puzzles.json', 'utf8'));
ok(puzzles.length > 8000, 'puzzle set is big');
for (const [id, fen, moves] of puzzles.filter((_, i) => i % 7 === 0)) {
  const ch = new Chess(fen);
  for (const u of moves.split(' ')) { try { ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } catch (e) { assert.fail(`puzzle ${id} does not replay`); } }
}
const book = JSON.parse(readFileSync('data/openings.json', 'utf8'));
{
  const ch = new Chess(); const fens = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'].map(m => { ch.move(m); return ch.fen(); });
  ok(openingOf(fens, book).name === 'Italian Game', `opening name: ${openingOf(fens, book).name}`);
}

// ---------- spaced repetition and ratings ----------
{
  const c = {}; const t = Date.UTC(2026, 0, 1);
  grade(c, true, t); ok(c.box === 1 && c.due > t, 'a right answer schedules ahead');
  grade(c, true, t); grade(c, true, t); ok(c.box === 3 && Math.abs(c.due - (t + INTERVALS[3] * 864e5 - 3600e3)) < 1, 'boxes climb');
  grade(c, false, t); ok(c.box === 1 && c.due === t + 600e3, 'a miss restarts in ten minutes');
}
{
  const p = { rating: 1500, rd: 300, vol: 0.06 };
  const up = glicko(p, 1500, 1), down = glicko(p, 1500, 0);
  ok(up.rating > 1500 && down.rating < 1500 && Math.abs((up.rating - 1500) + (down.rating - 1500)) < 1, 'glicko is symmetric');
  ok(up.rd < 300, 'glicko becomes surer');
  const settled = { rating: 1500, rd: 60, vol: 0.06 };
  ok(glicko(settled, 1500, 1).rating - 1500 < up.rating - 1500, 'a settled rating moves less');
  ok(glicko(p, 2400, 1).rating - 1500 > up.rating - 1500, 'beating a harder puzzle gains more');
}
// Material helper
{ const ch = new Chess('4k3/8/8/8/8/8/8/R3K3 w - - 0 1'); ok(material(ch).diff === 5, 'material counts a rook'); }

console.log(`${n} checks passed`);
process.exit(0);
