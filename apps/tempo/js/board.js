// The board: chessground (Lichess's board) for drawing and input, chess.js for the rules.
// Drag or click to move, right-click drag to draw arrows, legal-move dots, promotion picker, sounds, blindfold.
import { Chessground } from '../vendor/chessground.min.js';
import { Chess } from '../vendor/chess.js';
import { moveSound } from './sound.js';
import { S } from './store.js';

export { Chess };
export const cgColor = c => (c === 'w' || c === 'white' ? 'white' : 'black');
export const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
export const uciOf = m => m.from + m.to + (m.promotion || '');
export const parseUci = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });

export function destsOf(chess) {
  const m = new Map();
  for (const mv of chess.moves({ verbose: true })) {
    if (!m.has(mv.from)) m.set(mv.from, []);
    m.get(mv.from).push(mv.to);
  }
  return m;
}

// Square colour themes: [light, dark]
export const BOARDS = {
  walnut: ['#ecd7b4', '#b0805a'], green: ['#eeeed2', '#769656'], blue: ['#dee3e6', '#8ca2ad'], slate: ['#d9dde3', '#6f7c8f'],
  olive: ['#e8e4c9', '#9a9a5f'], rose: ['#f0d9d9', '#b97a7f'], ice: ['#e9f1f7', '#7fa3bf'], night: ['#9aa6b4', '#4d5a6b'],
};
export function applyBoardTheme(name) {
  const [l, d] = BOARDS[name] || BOARDS.walnut;
  let sq = '';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) if ((r + f) % 2) sq += `<rect x="${f}" y="${r}" width="1" height="1"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><rect width="8" height="8" fill="${l}"/><g fill="${d}">${sq}</g></svg>`;
  let st = document.getElementById('board-theme');
  if (!st) { st = document.createElement('style'); st.id = 'board-theme'; document.head.appendChild(st); }
  st.textContent = `cg-board{background-image:url("data:image/svg+xml,${encodeURIComponent(svg)}")}:root{--sq-light:${l};--sq-dark:${d}}`;
}

const BRUSHES = {
  green: { key: 'g', color: '#15781B', opacity: 1, lineWidth: 10 },
  red: { key: 'r', color: '#882020', opacity: 1, lineWidth: 10 },
  blue: { key: 'b', color: '#003088', opacity: 1, lineWidth: 10 },
  yellow: { key: 'y', color: '#e68f00', opacity: 1, lineWidth: 10 },
  paleBlue: { key: 'pb', color: '#003088', opacity: 0.4, lineWidth: 15 },
  paleGreen: { key: 'pg', color: '#15781B', opacity: 0.4, lineWidth: 15 },
  paleRed: { key: 'pr', color: '#882020', opacity: 0.4, lineWidth: 15 },
  paleGrey: { key: 'pgr', color: '#4a4a4a', opacity: 0.35, lineWidth: 15 },
};

/**
 * createBoard(el, opts) -> board
 * opts.fen, opts.orientation ('white'|'black'), opts.user ('w'|'b'|'both'|null: who may move pieces),
 * opts.onMove(move) after a user move is applied, opts.premove (bool), opts.free (bool: moves not checked; for setup)
 */
export function createBoard(el, opts = {}) {
  el.classList.add('board');
  el.innerHTML = '<div class="cg-host"></div><div class="board-badges"></div>';
  const host = el.firstChild, badges = el.lastChild;
  const f0 = opts.fen || START;
  const chess = new Chess(f0, { skipValidation: !/k/.test(f0.split(' ')[0]) || !/K/.test(f0.split(' ')[0]) });
  let user = opts.user ?? null, last = undefined, promoOpen = null, showDests = opts.dests ?? true;
  const movable = () => (user === 'both' ? 'both' : user ? cgColor(user) : undefined);

  const cg = Chessground(host, {
    fen: chess.fen(), orientation: opts.orientation || 'white', turnColor: cgColor(chess.turn()),
    coordinates: opts.coords ?? S.settings.coords, animation: { enabled: S.settings.anim > 0, duration: S.settings.anim },
    highlight: { lastMove: true, check: true }, autoCastle: true,
    movable: { free: false, color: movable(), dests: user ? destsOf(chess) : new Map(), showDests, events: { after: (o, d) => userMove(o, d) } },
    premovable: { enabled: !!opts.premove },
    draggable: { enabled: true, showGhost: true },
    drawable: { enabled: true, brushes: BRUSHES, defaultSnapToValidMove: true },
    events: { select: key => board.onSelect?.(key) },
  });

  function sync() {
    const turn = cgColor(chess.turn());
    cg.set({
      fen: chess.fen(), turnColor: turn, check: chess.inCheck() ? turn : false, lastMove: last,
      movable: { color: movable(), dests: user && !chess.isGameOver() ? destsOf(chess) : new Map(), showDests },
    });
  }

  async function userMove(from, to) {
    const p = chess.get(from);
    let promotion;
    if (p?.type === 'p' && (to[1] === '8' || to[1] === '1')) {
      promotion = S.settings.autoQueen ? 'q' : await askPromotion(to, p.color);
      if (!promotion) { sync(); return; }
    }
    let mv;
    try { mv = chess.move({ from, to, promotion }); } catch (e) { sync(); return; }
    last = [mv.from, mv.to];
    sync();
    moveSound(mv, chess.inCheck());
    board.onMove?.(mv);
  }

  function askPromotion(to, color) {
    return new Promise(res => {
      const flipped = cg.state.orientation === 'black';
      const file = to.charCodeAt(0) - 97, top = (to[1] === '8') !== flipped;
      const left = (flipped ? 7 - file : file) * 12.5;
      const box = document.createElement('div');
      box.className = 'promo cg-wrap';
      const roles = ['queen', 'knight', 'rook', 'bishop'];
      box.innerHTML = `<div class="promo-col" style="left:${left}%;${top ? 'top:0' : 'bottom:0;flex-direction:column-reverse'}">${roles.map(r =>
        `<button class="promo-pc" data-r="${r}" aria-label="Promote to ${r}"><piece class="${r} ${cgColor(color)}"></piece></button>`).join('')}</div>`;
      el.appendChild(box);
      const done = r => { box.remove(); promoOpen = null; res(r); };
      promoOpen = () => done(null);
      box.addEventListener('pointerdown', e => {
        const b = e.target.closest('.promo-pc');
        e.preventDefault(); e.stopPropagation();
        done(b ? { queen: 'q', knight: 'n', rook: 'r', bishop: 'b' }[b.dataset.r] : null);
      });
    });
  }

  const board = {
    el, cg, chess,
    onMove: opts.onMove,
    get fen() { return chess.fen(); },
    get turn() { return chess.turn(); },
    get orientation() { return cg.state.orientation; },
    // Set a position (no sound). lastMove: [from, to] or a uci string.
    load(fen, lastMove) {
      promoOpen?.();
      // Drills may show boards without kings (board vision), so only real positions are validated.
      chess.load(fen, { skipValidation: !/k/.test(fen.split(' ')[0]) || !/K/.test(fen.split(' ')[0]) });
      last = typeof lastMove === 'string' ? [lastMove.slice(0, 2), lastMove.slice(2, 4)] : lastMove;
      clearBadges();
      sync();
    },
    // Play a move on the board: SAN, uci, or {from,to,promotion}. Returns the chess.js move or null.
    play(m, { quiet = false } = {}) {
      let mv;
      try { mv = chess.move(typeof m === 'string' && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m) ? parseUci(m) : m); } catch (e) { return null; }
      last = [mv.from, mv.to];
      clearBadges();
      sync();
      if (!quiet) moveSound(mv, chess.inCheck());
      cg.playPremove();
      return mv;
    },
    undo() { const m = chess.undo(); const h = chess.history({ verbose: true }); const p = h[h.length - 1]; last = p ? [p.from, p.to] : undefined; sync(); return m; },
    setUser(u) { user = u; sync(); },
    setDests(on) { showDests = on; sync(); },
    flip() { cg.toggleOrientation(); },
    orient(c) { cg.set({ orientation: cgColor(c) }); },
    shapes(list) { cg.setAutoShapes(list || []); },
    clearDrawn() { cg.setShapes([]); },
    blind(on) { el.classList.toggle('blind', !!on); },
    cancelPremove() { cg.cancelPremove(); },
    // A small badge in the corner of a square: 'good' | 'bad' | 'best' | 'blunder' | 'mistake' | 'inaccuracy' | 'book' | 'great'
    badge(sq, kind) {
      clearBadges();
      if (!sq) return;
      const flipped = cg.state.orientation === 'black';
      const f = sq.charCodeAt(0) - 97, r = +sq[1] - 1;
      const x = flipped ? 7 - f : f, y = flipped ? r : 7 - r;
      const b = document.createElement('div');
      b.className = `badge b-${kind}`;
      b.style.left = `${(x + 1) * 12.5}%`; b.style.top = `${y * 12.5}%`;
      b.innerHTML = BADGE[kind] || '';
      badges.appendChild(b);
    },
    flash(kind) { el.classList.remove('flash-good', 'flash-bad'); void el.offsetWidth; el.classList.add(`flash-${kind}`); },
    redraw() { cg.redrawAll(); },
    // Tint squares: { e4: 'hl-good', d5: 'hl-bad' }
    tint(map) { cg.set({ highlight: { custom: new Map(Object.entries(map || {})) } }); },
    destroy() { promoOpen?.(); cg.destroy(); el.innerHTML = ''; },
  };
  function clearBadges() { badges.innerHTML = ''; }
  if (window.tempo) window.tempo.board = board; // the newest board, for tests and the console
  return board;
}

const BADGE = {
  good: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>',
  best: '<svg viewBox="0 0 24 24"><path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/></svg>',
  great: '<b>!</b>', brilliant: '<b>!!</b>',
  bad: '<svg viewBox="0 0 24 24"><path d="M17 7 7 17M7 7l10 10"/></svg>',
  blunder: '<b>??</b>', mistake: '<b>?</b>', inaccuracy: '<b>?!</b>',
  book: '<svg viewBox="0 0 24 24"><path d="M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5zM19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z"/></svg>',
};

export const arrow = (uci, brush = 'green') => ({ orig: uci.slice(0, 2), dest: uci.slice(2, 4), brush });
export const circle = (sq, brush = 'green') => ({ orig: sq, brush });

// Plays a list of SAN or uci moves from a fen; returns { chess, moves (verbose) } or throws on an illegal move.
export function replay(fen, moves) {
  const c = new Chess(fen || START);
  const out = moves.map(m => {
    const mv = c.move(/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m) ? parseUci(m) : m);
    return mv;
  });
  return { chess: c, moves: out };
}

// Mirror a position: swap colours and flip ranks (so a White drill becomes the same drill for Black).
export function mirrorFen(fen) {
  const [pos, turn, castle, ep, half, full] = fen.split(' ');
  const swap = ch => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase());
  const rows = pos.split('/').reverse().map(r => [...r].map(ch => (/[a-z]/i.test(ch) ? swap(ch) : ch)).join(''));
  const c2 = castle === '-' ? '-' : [...castle].map(swap).sort((a, b) => 'KQkq'.indexOf(a) - 'KQkq'.indexOf(b)).join('');
  const ep2 = ep === '-' ? '-' : ep[0] + (9 - +ep[1]);
  return `${rows.join('/')} ${turn === 'w' ? 'b' : 'w'} ${c2} ${ep2} ${half || 0} ${full || 1}`;
}

// Material balance (White minus Black) in pawns, and captured pieces per side, for a position.
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
export function material(chess) {
  const have = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
  for (const row of chess.board()) for (const sq of row) if (sq && sq.type !== 'k') have[sq.color][sq.type]++;
  const start = { p: 8, n: 2, b: 2, r: 2, q: 1 };
  const lost = c => Object.entries(start).flatMap(([t, n]) => Array(Math.max(0, n - have[c][t])).fill(t));
  const score = c => Object.entries(have[c]).reduce((s, [t, n]) => s + VAL[t] * n, 0);
  return { diff: score('w') - score('b'), lostW: lost('w'), lostB: lost('b') };
}
