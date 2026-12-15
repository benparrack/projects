// Analysis board and game review. Review: Stockfish checks every move, classifies it (best ... blunder),
// scores accuracy, explains the mistakes in words, and turns your mistakes into personal puzzles.
import { S, save } from '../store.js';
import { createBoard, cgColor, arrow, START, uciOf, parseUci, Chess, material } from '../board.js';
import { engine, scoreCp, winPct, fmtScore, moveAccuracy } from '../engine.js';
import { boardPage, moveListHtml, keys, setEvalBar, back } from '../ui.js';
import { esc, icon, toast, clamp, dialog, plural } from '../util.js';
import { getOpenings, openingOf, inBook, grade } from '../data.js';
import { sound, moveSound } from '../sound.js';

export const CLASSES = [
  ['best', 'Best', '★'], ['great', 'Only move', '!'], ['excellent', 'Excellent', ''], ['good', 'Good', ''], ['book', 'Book', ''],
  ['inaccuracy', 'Inaccuracy', '?!'], ['mistake', 'Mistake', '?'], ['blunder', 'Blunder', '??'],
];
const CLASS_COLOR = { best: 'var(--c-best)', great: 'var(--c-great)', excellent: 'var(--c-good)', good: 'var(--c-good)', book: 'var(--c-book)', inaccuracy: 'var(--c-inacc)', mistake: 'var(--c-mistake)', blunder: 'var(--c-blunder)' };

export async function render(root, [kind, a, b]) {
  if (kind === 'game') {
    const g = S.games.find(x => x.id === a);
    if (!g) { root.className = 'page'; root.innerHTML = `${back('#/games', 'My games')}<h1>Game not found</h1><p class="muted">It may have been deleted.</p>`; return; }
    return board(root, { game: g, startPly: b != null ? +b : null });
  }
  let fen = START;
  if (kind === 'fen' && a) { try { new Chess(a); fen = a; } catch (e) { toast('That position is not legal; showing the start position.'); } }
  return board(root, { fen0: fen });
}

const lineFrom = (fen0, sans) => {
  const c = new Chess(fen0);
  return sans.map(s => { const m = c.move(s); return { san: m.san, uci: uciOf(m), fen: c.fen(), from: m.from, to: m.to }; });
};

// ---------- classification ----------
// evals[i]: engine result for the position before move i (White POV), plus the final position.
export function classify(game, evals, book) {
  const fens = [game.fen0, ...lineFrom(game.fen0, game.sans).map(m => m.fen)];
  const moves = lineFrom(game.fen0, game.sans);
  const out = [];
  for (let i = 0; i < moves.length; i++) {
    const e0 = evals[i], e1 = evals[i + 1];
    if (!e0 || !e1) { out.push(null); continue; }
    const mover = fens[i].split(' ')[1], sgn = mover === 'w' ? 1 : -1;
    const wB = winPct(sgn * scoreCp(e0)), wA = winPct(sgn * scoreCp(e1));
    const drop = Math.max(0, wB - wA);
    const acc = moveAccuracy(wB, wA);
    let cls;
    if (book && i < 30 && inBook(moves[i].fen, book) && drop < 8) cls = 'book';
    else if (moves[i].uci === e0.best) {
      const second = e0.cp2 != null || e0.mate2 != null ? winPct(sgn * scoreCp({ cp: e0.cp2, mate: e0.mate2 })) : null;
      cls = second != null && wB - second >= 15 && wB < 92 && wB > 25 ? 'great' : 'best';
    } else if (drop < 2) cls = 'excellent';
    else if (drop < 6) cls = 'good';
    else if (drop < 12) cls = 'inaccuracy';
    else if (drop < 22) cls = 'mistake';
    else cls = 'blunder';
    // Already completely lost or won either way: do not shout about it.
    if (['inaccuracy', 'mistake', 'blunder'].includes(cls) && ((wB < 4 && wA < 4) || (wB > 97 && wA > 92))) cls = 'good';
    out.push({ cls, drop, acc, wB, wA, mover });
  }
  return out;
}
export function accuracy(cls, side) {
  const a = cls.filter(c => c && c.mover === side).map(c => c.acc);
  if (!a.length) return null;
  const mean = a.reduce((x, y) => x + y, 0) / a.length;
  const harm = a.length / a.reduce((x, y) => x + 1 / Math.max(5, y), 0);
  return clamp((mean + harm) / 2, 0, 100);
}

// Words for a mistake: what the engine's line after it does, and what was better.
function explain(i, moves, evals, cls, fens) {
  const c = cls[i]; if (!c) return '';
  const e0 = evals[i], e1 = evals[i + 1];
  const mv = moves[i];
  const no = moveNo(fens[i], mv.san);
  const sanOf = (fen, u) => { try { const x = new Chess(fen); return x.move(parseUci(u)).san; } catch (e) { return u; } };
  const pvSan = (fen, pv, n = 6) => { const x = new Chess(fen); const out = []; for (const u of pv.slice(0, n)) { try { const m = x.move(parseUci(u)); out.push(m.san); } catch (e) { break; } } return out; };
  const label = CLASSES.find(k => k[0] === c.cls)[1];
  let html = `<b class="c-${c.cls}">${esc(no)} is ${/^[aeiou]/i.test(label) ? 'an' : 'a'} ${label.toLowerCase()}.</b> `;
  if (c.cls === 'book') return html + 'A known opening move.';
  if (c.cls === 'best') return html + 'This is the engine\'s top choice.';
  if (c.cls === 'great') return html + 'The only move that keeps the position: everything else was clearly worse.';
  const best = e0.best ? sanOf(fens[i], e0.best) : null;
  const mover = c.mover, sgn = mover === 'w' ? 1 : -1;
  if (c.cls === 'excellent' || c.cls === 'good') return html + (best ? `The engine slightly preferred <b>${esc(best)}</b>.` : '');
  // What goes wrong: look at the engine's best line after the move.
  const reply = e1.pv?.length ? pvSan(fens[i + 1], e1.pv, 5) : [];
  if (e1.mate != null && Math.sign(e1.mate) === -sgn) html += `It allows mate in ${Math.abs(e1.mate)}${reply.length ? ` (${esc(reply.join(' '))})` : ''}. `;
  else if (e0.mate != null && Math.sign(e0.mate) === sgn && !(e1.mate != null && Math.sign(e1.mate) === sgn)) html += `It misses a forced mate in ${Math.abs(e0.mate)}. `;
  else {
    // Material swing along the refutation.
    const x = new Chess(fens[i + 1]);
    const m0 = sgn * material(x).diff;
    for (const u of (e1.pv || []).slice(0, 6)) { try { x.move(parseUci(u)); } catch (e) { break; } }
    const m1 = sgn * material(x).diff;
    if (m0 - m1 >= 2) html += `After ${reply.length ? `<b>${esc(reply[0])}</b>` : 'the best reply'}, ${mover === 'w' ? 'White' : 'Black'} loses material (about ${m0 - m1} pawns)${reply.length > 1 ? `: ${esc(reply.join(' '))}` : ''}. `;
    else if (reply.length) html += `The opponent's best answer is <b>${esc(reply[0])}</b>, and the evaluation goes from ${fmtScore(e0)} to ${fmtScore(e1)}. `;
  }
  if (best) {
    const bl = pvSan(fens[i], e0.pv || [e0.best], 5);
    html += `Better was <b>${esc(best)}</b>${bl.length > 1 ? ` (${esc(bl.join(' '))})` : ''}.`;
  }
  return html;
}
const moveNo = (fen, san) => { const [, t, , , , n] = fen.split(' '); return `${n}${t === 'w' ? '.' : '...'}${san}`; };

// Review a whole game with Stockfish. Fills evals (one per position) in place; resolves when done or cancelled.
export async function reviewGame(game, { depth = S.settings.reviewDepth, onProgress = () => {}, cancelled = () => false, setJob = () => {} } = {}) {
  const fens = [game.fen0, ...lineFrom(game.fen0, game.sans).map(m => m.fen)];
  const evals = game.an?.evals ? [...game.an.evals] : [];
  const ev = engine('review');
  await ev.newGame();
  for (let i = 0; i < fens.length; i++) {
    if (cancelled()) return null;
    if (evals[i] && evals[i].d >= depth) continue;
    const c = new Chess(fens[i]);
    if (c.isGameOver()) {
      // Mate is scored as a decided result, a draw as level.
      evals[i] = c.isCheckmate() ? { cp: c.turn() === 'w' ? -10000 : 10000, mate: null, d: 99 } : { cp: 0, mate: null, d: 99 };
      continue;
    }
    const job = ev.analyse(fens[i], { depth, multipv: 2 });
    setJob(job);
    const r = await job.promise;
    if (!r || cancelled()) return null;
    const [l1, l2] = r.lines;
    evals[i] = { cp: l1?.cp ?? null, mate: l1?.mate ?? null, best: r.best, pv: (l1?.pv || []).slice(0, 8), cp2: l2?.cp ?? null, mate2: l2?.mate ?? null, d: depth };
    onProgress(evals, i, fens.length);
  }
  game.an = { evals, depth, at: Date.now() };
  return evals;
}

// Your mistakes and blunders become spaced-repetition puzzles. Returns how many were added.
export function harvestMistakes(game, cls) {
  if (!game.you || !game.an) return 0;
  const evals = game.an.evals;
  const moves = lineFrom(game.fen0, game.sans);
  const fens = [game.fen0, ...moves.map(m => m.fen)];
  let n = 0;
  cls.forEach((c, i) => {
    if (!c || c.mover !== game.you || !['mistake', 'blunder'].includes(c.cls) || !evals[i]?.best) return;
    const id = `${game.id}:${i}`;
    if (S.mistakes[id]) return;
    const sgn = c.mover === 'w' ? 1 : -1;
    S.mistakes[id] = { fen: fens[i], best: evals[i].best, bestCp: sgn * scoreCp(evals[i]), san: moves[i].san, gameId: game.id, ply: i, lastUci: i ? moves[i - 1].uci : null, cls: c.cls, box: 0, due: Date.now(), n: 0, ok: 0 };
    n++;
  });
  return n;
}

// ---------- the page ----------
function board(root, { game = null, fen0 = START, startPly = null }) {
  const fen00 = game ? game.fen0 : fen0;
  const main = game ? lineFrom(game.fen0, game.sans) : [];
  let cur = startPly != null ? clamp(startPly, 0, main.length) : game ? 0 : 0; // position index: 0 = start
  let vari = null; // { at, moves: [], cur }
  let showEngine = !game, live = null, liveLines = [], book = null, cls = [], reviewJob = null, reviewing = false, retry = null;
  const orientation = game?.you === 'b' ? 'black' : 'white';
  const evals = game?.an?.evals || [];

  const { host, side, bar } = boardPage(root, {
    evalBar: true,
    side: `${game ? back('#/games', 'My games') : ''}
      <div class="panel" id="an-head"></div>
      <div class="panel" id="an-review" ${game ? '' : 'hidden'}></div>
      <div class="panel">
        <div id="an-explain" class="explain"></div>
        <div id="an-moves"></div>
        <div class="nav-btns">
          <button class="btn" data-n="first" title="Start (Home)">${icon('first')}</button><button class="btn" data-n="prev" title="Back (Left)">${icon('back')}</button>
          <button class="btn" data-n="next" title="Forward (Right)">${icon('fwd')}</button><button class="btn" data-n="last" title="End (End)">${icon('last')}</button>
          <button class="btn" data-n="flip" title="Flip (f)">${icon('flip')}</button>
        </div>
        <div id="an-var"></div>
      </div>
      <div class="panel" id="an-engine"></div>
      <div class="panel subtle"><div class="btn-row" id="an-tools"></div></div>`,
  });
  const $ = s => root.querySelector(s);
  const b = createBoard(host, { fen: fen00, orientation, user: 'both' });
  b.onMove = onMove;

  const fenAt = () => vari ? (vari.cur === 0 ? (vari.at === 0 ? fen00 : main[vari.at - 1].fen) : vari.moves[vari.cur - 1].fen) : (cur === 0 ? fen00 : main[cur - 1].fen);
  const lastAt = () => vari ? (vari.cur ? vari.moves[vari.cur - 1] : (vari.at ? main[vari.at - 1] : null)) : (cur ? main[cur - 1] : null);
  const fensMain = [fen00, ...main.map(m => m.fen)];

  function show(sound_ = false) {
    const fen = fenAt(), last = lastAt();
    b.load(fen, last ? [last.from, last.to] : undefined);
    if (!retry) b.setUser('both');
    if (sound_ && last) {
      const c = new Chess(fen);
      moveSound({ flags: last.san.startsWith('O-') ? 'k' : last.san.includes('=') ? 'p' : '', captured: last.san.includes('x') }, c.inCheck());
    }
    // Badge for the move that led here.
    if (!vari && cur > 0 && cls[cur - 1]) {
      const k = cls[cur - 1].cls;
      if (k !== 'good') b.badge(main[cur - 1].to, k);
    }
    drawShapes();
    renderPanel();
    runLive();
    if (!vari && evals[cur]) setEvalBar(bar, evalOf(cur), b.orientation);
  }
  const evalOf = i => {
    const e = evals[i]; if (!e) return null;
    return e.mate === 0 ? { mate: 0, winner: e.winner } : e;
  };

  function drawShapes() {
    const shapes = [];
    if (retry) { b.shapes([]); return; }
    if (!vari && game && evals[cur]?.best && cur < main.length) {
      const k = cls[cur]?.cls;
      // On a mistake, show the better move in green and the move played in red.
      if (k && ['inaccuracy', 'mistake', 'blunder'].includes(k)) { shapes.push(arrow(evals[cur].best, 'green')); shapes.push(arrow(main[cur].uci, 'red')); }
    }
    if (showEngine && liveLines[0]?.pv?.[0] && !shapes.length) shapes.push(arrow(liveLines[0].pv[0], 'paleBlue'));
    b.shapes(shapes);
  }

  function onMove(mv) {
    if (retry) return judgeRetry(mv);
    const m = { san: mv.san, uci: uciOf(mv), fen: b.fen, from: mv.from, to: mv.to };
    if (!vari) {
      if (main[cur]?.uci === m.uci) { cur++; return show(); }
      if (!game) { main.splice(cur); main.push(m); fensMain.splice(cur + 1); fensMain.push(m.fen); cur++; return show(); }
      vari = { at: cur, moves: [m], cur: 1 };
    } else {
      if (vari.moves[vari.cur]?.uci === m.uci) { vari.cur++; return show(); }
      vari.moves.splice(vari.cur); vari.moves.push(m); vari.cur++;
    }
    show();
  }

  function go(where) {
    retry = null;
    if (vari) {
      if (where === 'prev') { if (vari.cur > 0) vari.cur--; else { cur = vari.at; vari = null; } }
      else if (where === 'next') { if (vari.cur < vari.moves.length) vari.cur++; }
      else if (where === 'first') { cur = 0; vari = null; }
      else if (where === 'last') vari.cur = vari.moves.length;
    } else {
      if (where === 'prev') cur = Math.max(0, cur - 1);
      else if (where === 'next') cur = Math.min(main.length, cur + 1);
      else if (where === 'first') cur = 0;
      else if (where === 'last') cur = main.length;
    }
    show(where === 'next');
  }

  // ----- live engine -----
  function runLive() {
    live?.cancel();
    liveLines = [];
    const el = $('#an-engine');
    if (!showEngine) { el.innerHTML = `<div class="row"><b class="grow">Engine</b><button class="btn small" id="eng-on">${icon('bolt')}Turn on</button></div><p class="small muted">Stockfish 19. Off by default in reviews, so you can think first.</p>`; el.querySelector('#eng-on').onclick = () => { showEngine = true; runLive(); drawShapes(); }; return; }
    const fen = fenAt();
    const c = new Chess(fen);
    if (c.isGameOver()) { el.innerHTML = `<b>Engine</b><p class="muted small">${c.isCheckmate() ? 'Checkmate.' : 'Draw.'}</p>`; return; }
    el.innerHTML = `<div class="row"><b class="grow">Stockfish 19</b><span class="small faint" id="eng-depth"></span><button class="btn small ghost" id="eng-off">Hide</button></div><div class="engine-lines" id="eng-lines"><div class="small faint">Thinking...</div></div>`;
    el.querySelector('#eng-off').onclick = () => { showEngine = false; live?.cancel(); runLive(); drawShapes(); };
    live = engine('live').analyse(fen, { depth: 22, multipv: 3, onInfo: lines => {
      if (fenAt() !== fen) return;
      liveLines = lines;
      const box = root.querySelector('#eng-lines'); if (!box) return;
      root.querySelector('#eng-depth').textContent = `depth ${lines[0].depth}`;
      box.innerHTML = lines.map((l, k) => {
        const x = new Chess(fen), sans = [];
        for (const u of l.pv.slice(0, 10)) { try { sans.push(x.move(parseUci(u)).san); } catch (e) { break; } }
        return `<div class="engine-line" data-k="${k}"><span class="sc">${fmtScore(l)}</span><span class="pv">${esc(sans.join(' '))}</span></div>`;
      }).join('');
      box.querySelectorAll('.engine-line').forEach(r => r.onclick = () => { const u = lines[+r.dataset.k].pv[0]; b.play(u); onMove(b.chess.history({ verbose: true }).slice(-1)[0]); });
      if (vari || !evals[cur]) setEvalBar(bar, lines[0], b.orientation);
      drawShapes();
    } });
  }

  // ----- review -----
  async function runReview() {
    if (!game || reviewing) return;
    reviewing = true;
    renderReview();
    const r = await reviewGame(game, {
      cancelled: () => !reviewing, setJob: j => { reviewJob = j; },
      onProgress: (ev, i, n) => { ev.forEach((e, k) => { evals[k] = e; }); if (i % 4 === 0 || i === n - 1) { recompute(); renderReview(); } },
    });
    if (!r) return;
    r.forEach((e, k) => { evals[k] = e; });
    reviewing = false;
    recompute();
    const n = harvestMistakes(game, cls);
    if (n) toast(`${plural(n, 'mistake')} from this game added to your training.`);
    save();
    renderReview();
    show();
  }

  function recompute() { cls = classify(game, evals, book); }

  function renderReview() {
    if (!game) return;
    const el = $('#an-review');
    const done = !!game.an && !reviewing;
    const have = evals.filter(Boolean).length;
    if (!done && !reviewing) {
      el.innerHTML = `<div class="row"><div class="grow"><b>Game review</b><p class="small muted">Stockfish checks every move: accuracy, mistakes explained, and your errors become puzzles.</p></div></div>
        <button class="btn primary" id="rv-go">${icon('analysis')}Review with Stockfish</button>`;
      el.querySelector('#rv-go').onclick = runReview;
      return;
    }
    const pctDone = Math.round(100 * have / fensMain.length);
    const accW = accuracy(cls, 'w'), accB = accuracy(cls, 'b');
    const counts = side => Object.fromEntries(CLASSES.map(([k]) => [k, cls.filter(c => c && c.mover === side && c.cls === k).length]));
    const cw = counts('w'), cb = counts('b');
    el.innerHTML = `${reviewing ? `<div class="row"><b class="grow">Reviewing...</b><span class="small faint">${pctDone}%</span></div><div class="progress"><i style="width:${pctDone}%"></i></div>` : ''}
      <div class="acc-row">
        <div class="acc"><span>${esc(game.white)}</span><b>${accW != null ? accW.toFixed(1) : '...'}</b><span>accuracy</span></div>
        <div class="acc"><span>${esc(game.black)}</span><b>${accB != null ? accB.toFixed(1) : '...'}</b><span>accuracy</span></div>
      </div>
      ${graph()}
      <div class="class-table"><span></span><span class="h">White</span><span class="h">Black</span>
        ${CLASSES.filter(([k]) => k !== 'good' && k !== 'excellent').map(([k, label, sym]) => `<span><i class="cdot" style="background:${CLASS_COLOR[k]}"></i>${label}</span><span class="n">${cw[k]}</span><span class="n">${cb[k]}</span>`).join('')}
      </div>
      ${done && game.you ? `<div class="btn-row"><button class="btn small" id="rv-next">${icon('target')}Next mistake</button>${Object.values(S.mistakes).some(m => m.gameId === game.id) ? `<a class="btn small" href="#/puzzles/mine">${icon('puzzle')}Train your mistakes</a>` : ''}</div>` : ''}`;
    const g = el.querySelector('.evalgraph');
    g && (g.onclick = e => { const r = g.getBoundingClientRect(); cur = clamp(Math.round((e.clientX - r.left) / r.width * main.length), 0, main.length); vari = null; retry = null; show(); });
    el.querySelector('#rv-next') && (el.querySelector('#rv-next').onclick = () => {
      const order = cls.map((c, i) => ({ c, i })).filter(x => x.c && x.c.mover === game.you && ['inaccuracy', 'mistake', 'blunder'].includes(x.c.cls));
      if (!order.length) { toast('No mistakes for you in this game. Nice.'); return; }
      const nx = order.find(x => x.i >= cur) || order[0];
      vari = null; retry = null; cur = nx.i; show();
    });
  }

  function graph() {
    const n = fensMain.length;
    if (n < 2) return '';
    const W = 600, H = 90;
    const pts = fensMain.map((_, i) => { const e = evals[i]; return e ? [i, winPct(scoreCp(e))] : null; });
    let d = '', started = false;
    pts.forEach((p, i) => { if (!p) return; const x = (i / (n - 1)) * W, y = H - (p[1] / 100) * H; d += `${started ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`; started = true; });
    const lastI = pts.map((p, i) => p ? i : -1).filter(i => i >= 0).pop() ?? 0;
    const area = d ? `${d}L${(lastI / (n - 1)) * W},${H}L0,${H}Z` : '';
    const dots = cls.map((c, i) => c && ['mistake', 'blunder', 'inaccuracy'].includes(c.cls) && evals[i + 1] ? `<circle cx="${((i + 1) / (n - 1)) * W}" cy="${H - winPct(scoreCp(evals[i + 1])) / 100 * H}" r="${c.cls === 'inaccuracy' ? 2.5 : 3.6}" fill="${CLASS_COLOR[c.cls]}"/>` : '').join('');
    const cx = (cur / (n - 1)) * W;
    return `<svg class="evalgraph" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Evaluation over the game"><rect width="${W}" height="${H}" fill="#3a3b3d"/>
      ${area ? `<path d="${area}" fill="#eceae4"/>` : ''}<line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="#888" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>
      ${!vari ? `<line x1="${cx}" x2="${cx}" y1="0" y2="${H}" stroke="var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke"/>` : ''}${dots}</svg>`;
  }

  // ----- retry a mistake -----
  function startRetry() {
    if (vari || !cls[cur] || cur >= main.length) return;
    retry = { at: cur };
    b.load(fensMain[cur], cur ? [main[cur - 1].from, main[cur - 1].to] : undefined);
    b.setUser(fensMain[cur].split(' ')[1]);
    b.shapes([]);
    renderPanel();
  }
  async function judgeRetry(mv) {
    const i = retry.at, e = evals[i];
    const u = uciOf(mv);
    b.setUser(null);
    let ok = u === e.best;
    if (!ok) {
      const r = await engine('main').analyse(b.fen, { depth: 12 }).promise;
      const sgn = cls[i].mover === 'w' ? 1 : -1;
      ok = r && (sgn * scoreCp(e) - sgn * scoreCp(r.lines[0])) <= 40;
    }
    b.badge(mv.to, ok ? 'good' : 'bad');
    b.flash(ok ? 'good' : 'bad');
    sound(ok ? 'good' : 'bad');
    const card = S.mistakes[`${game.id}:${i}`];
    if (card) { grade(card, ok); save(); }
    retry.result = ok;
    renderPanel();
    if (!ok) setTimeout(() => { if (retry && retry.at === i) { b.undo(); b.setUser(fensMain[i].split(' ')[1]); retry.result = null; renderPanel(); } }, 900);
  }

  // ----- panel -----
  function renderPanel() {
    const head = $('#an-head');
    const o = book ? openingOf(fensMain.slice(1, Math.min(fensMain.length, 40)), book) : null;
    if (game) {
      const resText = game.result === '1-0' ? '1-0' : game.result === '0-1' ? '0-1' : '½-½';
      head.innerHTML = `<div class="eyebrow">${game.src === 'bot' ? 'Your game vs the bot' : game.src === 'pgn' ? 'Imported PGN' : `From ${game.src === 'lichess' ? 'Lichess' : 'Chess.com'}`} · ${new Date(game.date).toLocaleDateString()}</div>
        <h2>${esc(game.white)} vs ${esc(game.black)} <span class="faint">${resText}</span></h2>
        <p class="small muted">${o ? `${esc(o.eco)} · ${esc(o.name)}` : ''}${game.how ? `${o ? ' · ' : ''}${esc(game.how)}` : ''}</p>`;
    } else {
      head.innerHTML = `<div class="eyebrow">Analysis board</div><h2>${o ? esc(o.name) : 'Free analysis'}</h2><p class="small muted">Play moves for both sides. Stockfish shows the best lines. Paste a PGN or FEN to load a game or position.</p>`;
    }
    const sans = main.map(m => m.san);
    const marks = {}, notes = {};
    cls.forEach((c, i) => { if (c) { marks[i] = `c-${c.cls}`; const sym = CLASSES.find(k => k[0] === c.cls)[2]; if (['great', 'inaccuracy', 'mistake', 'blunder'].includes(c.cls)) notes[i] = sym; } });
    const startTurn = fen00.split(' ')[1], startNo = +fen00.split(' ')[5] || 1;
    $('#an-moves').innerHTML = moveListHtml(sans, { cur: vari ? vari.at - 1 : cur - 1, startTurn, startNo, marks, notes });
    $('#an-moves').querySelectorAll('.mv[data-ply]').forEach(x => x.onclick = () => { vari = null; retry = null; cur = +x.dataset.ply + 1; show(); });
    const curEl = $('#an-moves .mv.cur'); curEl && curEl.scrollIntoView({ block: 'nearest' });
    // Variation
    $('#an-var').innerHTML = vari ? `<div class="note-box"><div class="row"><b class="grow">Your line</b><button class="btn small" id="var-back">${icon('back')}Back to the game</button></div>
      <p class="small">${vari.moves.map((m, k) => `<a href="#" data-k="${k}" class="${k === vari.cur - 1 ? 'good' : ''}">${esc(m.san)}</a>`).join(' ')}</p></div>` : '';
    if (vari) {
      $('#var-back').onclick = () => { cur = vari.at; vari = null; show(); };
      $('#an-var').querySelectorAll('a[data-k]').forEach(a => a.onclick = e => { e.preventDefault(); vari.cur = +a.dataset.k + 1; show(); });
    }
    // Explanation
    const ex = $('#an-explain');
    if (retry) {
      ex.innerHTML = retry.result === true ? `<div class="st good">${icon('check')}<div><b>Yes, that works</b><p>Much better than ${esc(main[retry.at].san)}.</p></div></div><button class="btn small" id="rt-done">Continue the review</button>`
        : retry.result === false ? `<div class="st bad">${icon('x')}<div><b>Not that</b><p>Try another move.</p></div></div>`
          : `<div class="st"><span class="turn-chip ${fensMain[retry.at].split(' ')[1]}"></span><div><b>Find a better move</b><p>Instead of ${esc(main[retry.at].san)}. <a href="#" id="rt-give">Show me</a></p></div></div>`;
      $('#rt-done') && ($('#rt-done').onclick = () => { retry = null; show(); });
      $('#rt-give') && ($('#rt-give').onclick = e => { e.preventDefault(); retry = null; show(); });
    } else if (game && !vari && cur > 0 && cls[cur - 1]) {
      const c = cls[cur - 1];
      ex.innerHTML = explain(cur - 1, main, evals, cls, fensMain) + (['inaccuracy', 'mistake', 'blunder'].includes(c.cls) && (!game.you || c.mover === game.you) ? ` <a href="#" id="rt-go">Try to find it</a>` : '');
      $('#rt-go') && ($('#rt-go').onclick = e => { e.preventDefault(); cur = cur - 1; show(); startRetry(); });
    } else if (game && !vari && cur < main.length && cls[cur] && ['inaccuracy', 'mistake', 'blunder'].includes(cls[cur].cls)) {
      ex.innerHTML = `<span class="muted">Next: ${esc(moveNo(fensMain[cur], main[cur].san))} was ${cls[cur].cls === 'inaccuracy' ? 'an' : 'a'} ${cls[cur].cls}. </span>${!game.you || cls[cur].mover === game.you ? '<a href="#" id="rt-go2">Find a better move</a>' : ''}`;
      $('#rt-go2') && ($('#rt-go2').onclick = e => { e.preventDefault(); startRetry(); });
    } else ex.innerHTML = '';
    // Tools
    $('#an-tools').innerHTML = `<button class="btn small" id="t-fen">${icon('copy')}Copy FEN</button>
      ${main.length ? `<button class="btn small" id="t-pgn">${icon('copy')}Copy PGN</button>` : ''}
      <button class="btn small" id="t-load">${icon('upload')}Load PGN or FEN</button>
      ${game ? `<a class="btn small" href="#/analysis/fen/${encodeURIComponent(fenAt())}">${icon('analysis')}Open position on its own</a>` : ''}`;
    $('#t-fen').onclick = () => { navigator.clipboard?.writeText(fenAt()); toast('FEN copied'); };
    $('#t-pgn') && ($('#t-pgn').onclick = () => { navigator.clipboard?.writeText(pgnOf()); toast('PGN copied'); });
    $('#t-load').onclick = loadDialog;
  }

  function pgnOf() {
    const c = new Chess(fen00);
    main.forEach(m => c.move(m.san));
    if (game) { c.setHeader('White', game.white); c.setHeader('Black', game.black); c.setHeader('Result', game.result || '*'); c.setHeader('Date', new Date(game.date).toISOString().slice(0, 10).replace(/-/g, '.')); }
    return c.pgn();
  }

  async function loadDialog() {
    const v = await dialog(`<h3>Load a game or position</h3><p class="muted small">Paste a PGN (it is saved to My games so you can review it) or a FEN (opens on the board).</p>
      <textarea id="ld" placeholder="1. e4 e5 2. Nf3 ... or a FEN"></textarea>
      <div class="row end gap"><button class="btn" data-close="">Cancel</button><button class="btn primary" id="ld-go">Load</button></div>`, (m, close) => {
      m.querySelector('#ld-go').onclick = () => close(m.querySelector('#ld').value.trim());
    });
    if (!v) return;
    try { new Chess(v); location.hash = `#/analysis/fen/${encodeURIComponent(v)}`; return; } catch (e) { /* not a FEN */ }
    const { importPgn } = await import('./games.js');
    const g = importPgn(v, 'pgn');
    if (!g) { toast('Could not read that PGN.'); return; }
    S.games.unshift(g); save();
    location.hash = `#/analysis/game/${g.id}`;
  }

  // ----- wiring -----
  side.querySelectorAll('[data-n]').forEach(x => x.onclick = () => x.dataset.n === 'flip' ? (b.flip(), show()) : go(x.dataset.n));
  const unkey = keys({ ArrowLeft: () => go('prev'), ArrowRight: () => go('next'), ArrowUp: () => go('first'), ArrowDown: () => go('last'), Home: () => go('first'), End: () => go('last'), f: () => { b.flip(); show(); }, e: () => { showEngine = !showEngine; runLive(); drawShapes(); } });

  getOpenings().then(bk => { book = bk; if (game) recompute(); renderReview(); renderPanel(); });
  if (game && evals.length) recompute();
  show();
  renderReview();
  // Your own games are reviewed straight away; others on request.
  if (game && (!game.an || game.an.depth < S.settings.reviewDepth) && game.you) runReview();
  return () => { reviewing = false; reviewJob?.cancel(); live?.cancel(); unkey(); b.destroy(); };
}
