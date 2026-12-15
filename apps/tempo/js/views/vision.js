// Board vision: the fundamentals under calculation. Coordinates, square colours, knight routes,
// finding every check, and spotting loose pieces.
import { S, save, bump } from '../store.js';
import { createBoard, cgColor, Chess, START } from '../board.js';
import { getPuzzles } from '../data.js';
import { boardPage, keys, back } from '../ui.js';
import { esc, icon, pick, shuffle, fmtClock, lineChart, sleep } from '../util.js';
import { sound } from '../sound.js';

const SQ = [...'abcdefgh'].flatMap(f => [...'12345678'].map(r => f + r));
const DRILLS = {
  coords: { name: 'Find the square', blurb: 'A square name appears: click it. 30 seconds.', timed: 30 },
  name: { name: 'Name the square', blurb: 'A square lights up: pick its name. 30 seconds.', timed: 30 },
  color: { name: 'Light or dark?', blurb: 'Know the colour of any square without looking. 30 seconds.', timed: 30 },
  knight: { name: 'Knight routes', blurb: 'Take the knight to the target in the fewest moves. Ten rounds.' },
  checks: { name: 'Find every check', blurb: 'Play every checking move in the position. Trains the first step of calculation.' },
  loose: { name: 'Loose pieces', blurb: 'Click every piece (not pawns or kings) that has no defender. Loose pieces drop off.' },
};
const isLight = sq => (sq.charCodeAt(0) - 97 + +sq[1]) % 2 === 1;

export function render(root, [id]) {
  if (DRILLS[id]) return drill(root, id);
  return hub(root);
}

function hub(root) {
  root.className = 'page';
  root.innerHTML = `<header class="page-head"><div><div class="eyebrow">Fundamentals</div><h1>Board vision</h1>
    <p class="muted">Strong players see the board without effort: where every square is, which squares a piece reaches, and what is loose. These drills build that, a minute at a time.</p></div></header>
    <div class="cards cards-3">${Object.entries(DRILLS).map(([k, d]) => {
      const v = S.vision[k];
      return `<a class="card mode-card" href="#/vision/${k}">${icon({ coords: 'target', name: 'search', color: 'eye', knight: 'repeat', checks: 'bolt', loose: 'shield' }[k])}<h3>${d.name}</h3><p>${d.blurb}</p>
        <p class="small">${v?.best != null ? `Best: <b>${v.best}</b>${k === 'checks' || k === 'loose' ? '%' : ''}` : 'Not tried yet.'}</p><span class="go">Start</span></a>`;
    }).join('')}</div>
    <section class="section"><div class="card"><h3>Why this matters</h3><p class="muted" style="margin-top:6px">Calculation is moving pieces in your head. If you need to look at the board to know where f6 is, or which squares a knight on c3 covers, you have less attention left for the real work. Do a drill as a warm-up before puzzles or games.</p></div></section>`;
}

function drill(root, id) {
  const D = DRILLS[id];
  const { host, side } = boardPage(root, {
    side: `${back('#/vision', 'Board vision')}<div class="panel"><div class="panel-head"><div class="eyebrow">Board vision</div><h2>${D.name}</h2><p class="small muted">${D.blurb}</p></div>
      <div id="v-main"></div><div class="btn-row" id="v-btns"></div></div><div class="panel subtle" id="v-hist"></div>`,
  });
  const $ = s => root.querySelector(s);
  const board = createBoard(host, { fen: '8/8/8/8/8/8/8/8 w - - 0 1', coords: !['coords', 'name', 'color'].includes(id), user: null });
  let orient = 'white', running = false, score = 0, misses = 0, endAt = 0, timer = null, alive = true, target = null, timers = [];
  const later = (f, ms) => timers.push(setTimeout(f, ms));

  function finish(value, label) {
    running = false;
    clearInterval(timer);
    board.setUser(null);
    board.onSelect = null;
    const v = S.vision[id] ||= { best: null, runs: [] };
    const best = v.best == null || value > v.best;
    if (best) v.best = value;
    v.runs.push([Date.now(), value]);
    if (v.runs.length > 500) v.runs.shift();
    bump('vision');
    save();
    sound(best ? 'win' : 'good');
    $('#v-main').innerHTML = `<div class="run-over"><div class="big-num">${value}${label || ''}</div><p>${best ? '<b class="good">New best</b>' : `Best: ${v.best}${label || ''}`}</p></div>`;
    $('#v-btns').innerHTML = `<button class="btn primary" id="again">${icon('repeat')}Again</button>`;
    $('#again').onclick = setup;
    hist();
  }
  function hist() {
    const v = S.vision[id];
    $('#v-hist').innerHTML = v?.runs.length > 1 ? `<div class="small faint">Your results</div>${lineChart(v.runs.slice(-60).map((r, i) => [i, r[1]]), { h: 110 })}` : '';
  }

  // ----- timed square drills -----
  function timedSetup() {
    board.load('8/8/8/8/8/8/8/8 w - - 0 1');
    board.tint({});
    $('#v-main').innerHTML = `<label class="field">Board side<div class="seg" id="or">${[['white', 'White'], ['black', 'Black'], ['random', 'Random']].map(([k, l]) => `<button data-v="${k}" class="${orient === k ? 'on' : ''}">${l}</button>`).join('')}</div></label>
      <p class="small muted">${id === 'coords' ? 'Click the square as fast as you can.' : id === 'name' ? 'Pick the name of the lit square. Keys 1 to 4 work too.' : 'Press L for light or D for dark.'}</p>`;
    root.querySelectorAll('#or button').forEach(b => b.onclick = () => { orient = b.dataset.v; timedSetup(); });
    $('#v-btns').innerHTML = `<button class="btn primary big" id="go">${icon('play')}Start</button>`;
    $('#go').onclick = timedStart;
  }
  function timedStart() {
    running = true; score = 0; misses = 0;
    board.orient(orient === 'random' ? pick(['white', 'black']) : orient);
    endAt = Date.now() + D.timed * 1000;
    $('#v-btns').innerHTML = '';
    $('#v-main').innerHTML = `<div class="rush-clock" id="clk">${fmtClock(D.timed * 1000)}</div><div class="big-prompt" id="prompt"></div><div id="opts"></div><div class="vision-score"><div><b id="sc">0</b><span>right</span></div><div><b id="ms">0</b><span>wrong</span></div></div>`;
    timer = setInterval(() => { const l = endAt - Date.now(); $('#clk').textContent = fmtClock(l); if (l <= 0) finish(score); }, 100);
    nextQ();
  }
  function nextQ() {
    if (!running) return;
    let t; do t = pick(SQ); while (t === target);
    target = t;
    if (id === 'coords') { $('#prompt').textContent = t; board.tint({}); }
    else if (id === 'name') {
      board.tint({ [t]: 'hl' });
      $('#prompt').textContent = '';
      const opts = shuffle([t, ...shuffle(SQ.filter(s => s !== t && (s[0] === t[0] || s[1] === t[1] || Math.random() < .2))).slice(0, 3)]);
      $('#opts').innerHTML = `<div class="answer-row">${opts.map((o, i) => `<button class="btn" data-o="${o}"><kbd>${i + 1}</kbd> ${o}</button>`).join('')}</div>`;
      root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => answer(b.dataset.o === t));
    } else if (id === 'color') {
      $('#prompt').textContent = t;
      $('#opts').innerHTML = `<div class="answer-row"><button class="btn" data-c="l">Light <kbd>L</kbd></button><button class="btn" data-c="d">Dark <kbd>D</kbd></button></div>`;
      root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => answer((b.dataset.c === 'l') === isLight(t)));
    }
  }
  function answer(ok) {
    if (!running) return;
    if (ok) { score++; sound('click'); } else { misses++; sound('bad'); board.flash('bad'); }
    $('#sc').textContent = score; $('#ms').textContent = misses;
    nextQ();
  }

  // ----- knight routes -----
  const kDist = (a, b) => { // breadth-first search on an empty board
    const seen = new Map([[a, 0]]), q = [a];
    while (q.length) {
      const s = q.shift(); if (s === b) return seen.get(s);
      for (const n of kMoves(s)) if (!seen.has(n)) { seen.set(n, seen.get(s) + 1); q.push(n); }
    }
    return -1;
  };
  const kMoves = s => { const f = s.charCodeAt(0) - 97, r = +s[1] - 1; return [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].map(([x, y]) => [f + x, r + y]).filter(([x, y]) => x >= 0 && x < 8 && y >= 0 && y < 8).map(([x, y]) => 'abcdefgh'[x] + (y + 1)); };
  let kn = null;
  function knightSetup() {
    $('#v-main').innerHTML = `<p class="muted small">The knight must reach the green square. Each move counts; take the shortest route. Ten rounds, against the clock.</p>`;
    $('#v-btns').innerHTML = `<button class="btn primary big" id="go">${icon('play')}Start</button>`;
    $('#go').onclick = () => { kn = { round: 0, perfect: 0, t0: Date.now() }; knightRound(); };
    board.load('8/8/8/8/8/8/8/8 w - - 0 1');
  }
  function knightRound() {
    if (kn.round >= 10) return finish(kn.perfect * 10, '%');
    let a, b; do { a = pick(SQ); b = pick(SQ); } while (kDist(a, b) < 2);
    kn.cur = a; kn.target = b; kn.moves = 0; kn.min = kDist(a, b);
    placeKnight();
    $('#v-btns').innerHTML = '';
    $('#v-main').innerHTML = `<div class="vision-score"><div><b>${kn.round + 1}</b><span>round of 10</span></div><div><b id="kmv">0</b><span>moves</span></div><div><b>${kn.perfect}</b><span>shortest</span></div></div><p class="small muted">From ${a} to ${b}.</p>`;
  }
  function placeKnight() {
    const f = kn.cur.charCodeAt(0) - 97, r = +kn.cur[1] - 1;
    const rows = Array.from({ length: 8 }, (_, ri) => { const rank = 7 - ri; let s = ''; for (let x = 0; x < 8; x++) s += (x === f && rank === r) ? 'N' : '1'; return s.replace(/1+/g, m => m.length); });
    board.load(`${rows.join('/')} w - - 0 1`);
    board.tint({ [kn.target]: 'hl-good' });
    // Free moves: any knight jump from here.
    board.cg.set({ movable: { free: false, color: 'white', dests: new Map([[kn.cur, kMoves(kn.cur)]]), events: { after: (o, d) => knightMove(d) } }, turnColor: 'white' });
  }
  function knightMove(d) {
    kn.cur = d; kn.moves++;
    sound('move');
    if (d === kn.target) {
      const ok = kn.moves === kn.min;
      if (ok) { kn.perfect++; sound('good'); board.flash('good'); } else { sound('bad'); board.flash('bad'); }
      $('#v-main').querySelector('#kmv').textContent = kn.moves;
      kn.round++;
      later(knightRound, ok ? 350 : 900);
      if (!ok) $('#v-main').insertAdjacentHTML('beforeend', `<p class="small bad">${kn.moves} moves; the shortest was ${kn.min}.</p>`);
      return;
    }
    $('#v-main').querySelector('#kmv').textContent = kn.moves;
    placeKnight();
  }

  // ----- position drills: checks and loose pieces -----
  let pos = null, rounds = null;
  async function posSetup() {
    const all = await getPuzzles();
    const pool = all.filter(p => p.themes.includes('middlegame'));
    rounds = { list: shuffle(pool).slice(0, 5), i: 0, found: 0, total: 0, wrong: 0 };
    $('#v-main').innerHTML = `<p class="muted small">${id === 'checks' ? 'Five positions. Play every move that gives check, one at a time; the board resets after each. Press Done when you think you have them all.' : 'Five positions. Click every knight, bishop, rook and queen (either colour) that no piece of its own colour defends. Press Done when finished.'}</p>`;
    $('#v-btns').innerHTML = `<button class="btn primary big" id="go">${icon('play')}Start</button>`;
    $('#go').onclick = posRound;
  }
  function posRound() {
    if (rounds.i >= rounds.list.length) return finish(Math.max(0, Math.round(100 * (rounds.found - rounds.wrong) / Math.max(1, rounds.total))), '%');
    const p = rounds.list[rounds.i];
    const c = new Chess(p.fen); c.move({ from: p.moves[0].slice(0, 2), to: p.moves[0].slice(2, 4), promotion: p.moves[0][4] });
    pos = { fen: c.fen(), got: new Set(), bad: new Set() };
    if (id === 'checks') pos.answer = new Set(c.moves({ verbose: true }).filter(m => m.san.includes('+') || m.san.includes('#')).map(m => m.from + m.to));
    else pos.answer = new Set(SQ.filter(sq => { const pc = c.get(sq); return pc && 'nbrq'.includes(pc.type) && c.attackers(sq, pc.color).length === 0; }));
    board.load(pos.fen);
    board.orient(cgColor(c.turn()));
    board.tint({});
    board.setUser(id === 'checks' ? c.turn() : null);
    board.onMove = id === 'checks' ? checkMove : null;
    board.onSelect = id === 'loose' ? looseClick : null;
    drawPos();
  }
  function drawPos() {
    const c = new Chess(pos.fen);
    $('#v-main').innerHTML = `<div class="vision-score"><div><b>${rounds.i + 1}</b><span>of 5</span></div><div><b>${pos.got.size}</b><span>found</span></div><div><b>${pos.bad.size}</b><span>wrong</span></div></div>
      <p class="small muted">${id === 'checks' ? `${c.turn() === 'w' ? 'White' : 'Black'} to move. Found: ${[...pos.got].map(u => esc(sanOf(u))).join(', ') || 'none yet'}` : 'Click loose pieces. Click again to unmark.'}</p>`;
    $('#v-btns').innerHTML = `<button class="btn primary" id="done">${icon('check')}Done</button>`;
    $('#done').onclick = reveal;
  }
  const sanOf = u => { const c = new Chess(pos.fen); try { return c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: 'q' }).san; } catch (e) { return u; } };
  function checkMove(mv) {
    const u = mv.from + mv.to;
    const ok = pos.answer.has(u);
    if (ok) { if (!pos.got.has(u)) { pos.got.add(u); sound('good'); } } else { pos.bad.add(u); sound('bad'); board.flash('bad'); }
    board.badge(mv.to, ok ? 'good' : 'bad');
    board.setUser(null);
    later(() => { board.load(pos.fen); board.setUser(new Chess(pos.fen).turn()); drawPos(); if (pos.got.size === pos.answer.size && pos.answer.size) reveal(); }, 500);
  }
  function looseClick(sq) {
    if (!pos) return;
    const c = new Chess(pos.fen); const pc = c.get(sq);
    if (!pc || !'nbrq'.includes(pc.type)) return;
    if (pos.got.has(sq) || pos.bad.has(sq)) { pos.got.delete(sq); pos.bad.delete(sq); }
    else if (pos.answer.has(sq)) pos.got.add(sq); else pos.bad.add(sq);
    sound('click');
    board.cg.selectSquare(null);
    board.tint(Object.fromEntries([...pos.got, ...pos.bad].map(s => [s, 'hl'])));
    drawPos();
  }
  function reveal() {
    board.setUser(null);
    board.onMove = null; board.onSelect = null;
    rounds.found += pos.got.size; rounds.total += pos.answer.size; rounds.wrong += pos.bad.size;
    const missed = [...pos.answer].filter(x => !pos.got.has(x));
    if (id === 'checks') board.shapes(missed.map(u => ({ orig: u.slice(0, 2), dest: u.slice(2, 4), brush: 'red' })).concat([...pos.got].map(u => ({ orig: u.slice(0, 2), dest: u.slice(2, 4), brush: 'green' }))));
    else board.tint(Object.fromEntries([...[...pos.got].map(s => [s, 'hl-good']), ...missed.map(s => [s, 'hl-bad']), ...[...pos.bad].map(s => [s, 'hl'])]));
    $('#v-main').innerHTML = `<div class="st ${missed.length || pos.bad.size ? '' : 'good'}">${icon(missed.length ? 'target' : 'check')}<div><b>${pos.got.size} of ${pos.answer.size} found${pos.bad.size ? `, ${pos.bad.size} wrong` : ''}</b>
      <p>${pos.answer.size === 0 ? (id === 'checks' ? 'There were no checks here.' : 'Nothing was loose here.') : missed.length ? (id === 'checks' ? 'Red arrows: checks you missed.' : 'Red: loose pieces you missed. Blue: pieces that were defended.') : 'All of them.'}</p></div></div>`;
    $('#v-btns').innerHTML = `<button class="btn primary" id="nx">${icon('fwd')}Next</button>`;
    $('#nx').onclick = () => { board.shapes([]); rounds.i++; posRound(); };
  }

  function setup() {
    clearInterval(timer); timers.forEach(clearTimeout); timers = [];
    board.shapes([]); board.tint({});
    board.onMove = null; board.onSelect = null;
    if (D.timed) {
      timedSetup();
      board.onSelect = sq => { if (running && id === 'coords') { board.cg.selectSquare(null); answer(sq === target); } };
    } else if (id === 'knight') knightSetup();
    else posSetup();
    hist();
  }

  const unkey = keys({
    l: () => id === 'color' && running && root.querySelector('[data-c=l]')?.click(), d: () => id === 'color' && running && root.querySelector('[data-c=d]')?.click(),
    1: () => root.querySelectorAll('[data-o]')[0]?.click(), 2: () => root.querySelectorAll('[data-o]')[1]?.click(),
    3: () => root.querySelectorAll('[data-o]')[2]?.click(), 4: () => root.querySelectorAll('[data-o]')[3]?.click(),
    Enter: () => root.querySelector('#v-btns .btn.primary')?.click(),
  });
  setup();
  return () => { alive = false; running = false; clearInterval(timer); timers.forEach(clearTimeout); unkey(); board.destroy(); };
}
