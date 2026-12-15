// Click-through tests in Firefox against a fresh server and empty data. Run: node e2e.mjs [screenshot-dir]
import { firefox } from '/home/ben/.npm/_npx/86170c4cd1c5da32/node_modules/playwright-core/index.mjs';
import assert from 'assert';
import { spawn } from 'child_process';
import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
const port = 5290 + Math.floor(Math.random() * 9), shots = process.argv[2];
const url = `http://127.0.0.1:${port}/`;
const server = spawn('python3', ['server.py'], { cwd: import.meta.dirname, env: { ...process.env, PORT: port, TEMPO_DATA: mkdtempSync(join(tmpdir(), 'tempo-e2e-')) }, stdio: 'ignore' });
process.on('exit', () => server.kill());
await new Promise(r => setTimeout(r, 700));
const b = await firefox.launch({ env: { ...process.env, MOZ_DISABLE_CONTENT_SANDBOX: '1' } });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const shot = async n => shots && (await p.waitForTimeout(300), p.screenshot({ path: `${shots}/${n}.png` }));
const S = () => p.evaluate(() => JSON.parse(JSON.stringify(tempo.S())));
const go = async (h, wait = 900) => { await p.goto(url + '#/' + h); await p.waitForTimeout(wait); };
const until = async (fn, ms = 20000, what = 'condition', arg) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.evaluate(fn, arg)) return; await p.waitForTimeout(150); } throw new Error(`timed out waiting for ${what}`); };

// Click a square on the current board (click-to-move, the way a person plays).
async function clickSq(sq) {
  const box = await p.locator('.board-host cg-board').boundingBox();
  const flipped = await p.evaluate(() => tempo.board.orientation === 'black');
  const f = sq.charCodeAt(0) - 97, r = +sq[1] - 1;
  const x = (flipped ? 7 - f : f) + 0.5, y = (flipped ? r : 7 - r) + 0.5;
  await p.mouse.click(box.x + x * box.width / 8, box.y + y * box.height / 8);
}
async function move(uci) {
  await clickSq(uci.slice(0, 2)); await p.waitForTimeout(60); await clickSq(uci.slice(2, 4));
  if (uci[4]) { await p.waitForTimeout(150); const n = await p.locator('.promo-pc').count(); if (n) await p.click(`.promo-pc[data-r=${{ q: 'queen', r: 'rook', b: 'bishop', n: 'knight' }[uci[4]]}]`); }
  await p.waitForTimeout(150);
}

// ---------- fresh start ----------
await go('');
await p.evaluate(() => fetch('/api/state').then(r => r.json()));
let s = await S();
assert.equal(s.puzzle.rating, 1200);
await shot('01-home');

// ---------- puzzles: solve one, miss one ----------
await go('puzzles/rated', 600);
await until(() => tempo.pz && tempo.pz().step === 1, 5000, 'opponent first move');
let pz = await p.evaluate(() => tempo.pz().cur);
for (let i = 1; i < pz.moves.length; i += 2) {
  await move(pz.moves[i]);
  if (i + 1 < pz.moves.length) await until(i2 => tempo.pz().step >= i2 + 2 || tempo.pz().done, 5000, 'reply', i); 
}
await until(() => tempo.pz().done, 5000, 'puzzle solved');
assert(await p.locator('.st.good').count(), 'solved message');
s = await S();
assert(s.puzzle.rating > 1200, 'rating went up after a clean solve');
assert.equal(Object.values(s.puzzle.seen)[0].ok, true);
await shot('02-puzzle-solved');
await p.click('[data-a=next]');
await until(() => tempo.pz().step === 1 && !tempo.pz().done, 5000, 'next puzzle');
pz = await p.evaluate(() => tempo.pz().cur);
// A wrong but legal move for the side to move.
const wrong = await p.evaluate(want => { const c = tempo.board.chess; return c.moves({ verbose: true }).map(m => m.from + m.to + (m.promotion || '')).find(u => u !== want && !u.endsWith('q') && !(() => { c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); const mate = c.isCheckmate(); c.undo(); return mate; })()); }, pz.moves[1]);
const beforeMiss = (await S()).puzzle.rating;
await move(wrong);
await p.waitForTimeout(300);
assert(await p.locator('.st.bad').count(), 'wrong move message');
s = await S();
assert(s.puzzle.rating < beforeMiss, 'rating dropped after a miss');
assert.equal(s.puzzle.hist[0][1], 1200, 'the chart starts at the starting rating');
assert(Object.keys(s.puzzle.misses).length === 1, 'miss scheduled for review');
await shot('03-puzzle-wrong');

// ---------- play: a few moves vs level 1, then resign and review ----------
await go('play', 800);
await p.click('#go');
await p.waitForTimeout(800);
await until(() => tempo.S().playing && tempo.board.turn === 'w', 5000, 'game start');
for (const u of ['e2e4', 'g1f3', 'f1c4']) {
  await until(() => tempo.board.turn === 'w' && !document.querySelector('.st.bad'), 15000, 'your turn');
  const legal = await p.evaluate(u => tempo.board.chess.moves({ verbose: true }).some(m => m.from + m.to === u), u);
  const mv = legal ? u : await p.evaluate(() => { const m = tempo.board.chess.moves({ verbose: true }).find(x => !x.captured); return m.from + m.to; });
  await move(mv);
  await p.waitForTimeout(300);
  // Coach may stop a bad move: keep it anyway.
  if (await p.locator('[data-a=keep]').count()) await p.click('[data-a=keep]');
}
await until(() => tempo.board.chess.history().length >= 6, 20000, 'bot replies');
await shot('04-game');
await p.click('[data-a=resign]');
await p.click('.modal [data-close=yes]');
await p.waitForTimeout(500);
s = await S();
assert.equal(s.games.length, 1); assert.equal(s.games[0].youLost, true); assert(!s.playing);
assert.equal(s.bot[s.games[0].level].l, 1);
await p.click('a[href^="#/analysis/game/"]');
await until(() => tempo.S().games[0].an, 60000, 'review finished');
await p.waitForTimeout(500);
assert(await p.locator('.acc b').first().textContent() !== '...', 'accuracy shown');
await shot('05-review');
await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
assert(await p.locator('.moves .mv.cur').count() === 1, 'move list follows the arrow keys');

// ---------- openings: learn a line by playing it ----------
await go('openings/learn/lon-main', 600);
const steps = await p.evaluate(async () => { const { lineById } = await import('/js/rep.js'); return lineById('lon-main').steps.map(s => s.san); });
for (let i = 0; i < steps.length; i += 2) {
  await until(i2 => tempo.board.chess.history().length === i2 && tempo.board.cg.state.movable.color, 8000, `ply ${i}`, i);
  const uci = await p.evaluate(san => { const c = tempo.board.chess; const m = c.move(san); c.undo(); return m.from + m.to; }, steps[i]);
  await move(uci);
}
await until(() => !!tempo.S().openings.lines['lon-main'], 8000, 'line learned');
s = await S();
assert.equal(s.openings.lines['lon-main'].box, 1); assert(s.openings.active.london);
await shot('06-line-learned');

// ---------- endgame: start the queen mate, make a move, the engine answers ----------
await go('endgames/kqk', 800);
await move('a1a5');
await until(() => tempo.board.chess.history().length === 2, 8000, 'engine reply');
s = await S();
assert.equal(s.endgames.kqk.tries, 1);
await shot('07-endgame');

// ---------- vision: find three squares ----------
await go('vision/coords', 600);
await p.click('#go');
for (let i = 0; i < 3; i++) { const t = (await p.locator('#prompt').textContent()).trim(); await clickSq(t); await p.waitForTimeout(80); }
assert.equal((await p.locator('#sc').textContent()).trim(), '3');
await shot('08-vision');

// ---------- analysis: a FEN loads and the engine thinks ----------
await go(`analysis/fen/${encodeURIComponent('r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4')}`, 600);
await until(() => document.querySelectorAll('.engine-line').length >= 1, 15000, 'engine lines');
assert((await p.locator('.engine-line .sc').first().textContent()).startsWith('M'), 'finds Qxf7 mate');
await shot('09-analysis');

// ---------- the rest of the pages render ----------
for (const h of ['', 'puzzles', 'openings', 'openings/course/caro', 'openings/quiz', 'middlegame', 'middlegame/structure/carlsbad', 'middlegame/convert', 'endgames', 'vision', 'games', 'learn', 'learn/pin', 'progress', 'settings', 'puzzles/review', 'puzzles/rush']) {
  await go(h, 700);
  assert(!(await p.locator('h1:has-text("Something went wrong")').count()), `page ${h} renders`);
}
await go('progress', 900); await shot('10-progress');
await go('', 900); await shot('11-home-after');

// ---------- settings persist on the server ----------
await go('settings', 600);
await p.click('#theme [data-v=light]');
await p.waitForTimeout(900);
const srv = await p.evaluate(() => fetch('/api/state').then(r => r.json()));
assert.equal(srv.state.settings.theme, 'light');
assert(srv.state.rev > 3, 'saved revisions');
await shot('12-settings-light');
await p.click('#theme [data-v=dark]'); await p.waitForTimeout(600);

assert.deepEqual(errs, [], `no page errors:\n${errs.join('\n')}`);
console.log('e2e passed');
await b.close();
process.exit(0);
