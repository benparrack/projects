// Shared page pieces: the board-and-panel layout, eval bar, move list, small static boards.
import { Chessground } from '../vendor/chessground.min.js';
import { esc, icon } from './util.js';
import { fmtScore, scoreCp, winPct } from './engine.js';

// The standard training layout: board on the left, panel on the right.
export function boardPage(root, { top = '', bottom = '', side = '', evalBar = false, cls = '' } = {}) {
  root.className = 'board-view';
  root.innerHTML = `<div class="bp ${cls}">
    <div class="bp-main">
      ${top ? `<div class="strip strip-top">${top}</div>` : ''}
      <div class="bp-boardrow">${evalBar ? '<div class="evalbar" aria-hidden="true"><i></i><span></span></div>' : ''}<div class="board-host"></div></div>
      ${bottom ? `<div class="strip strip-bottom">${bottom}</div>` : ''}
    </div>
    <aside class="bp-side">${side}</aside>
  </div>`;
  return { host: root.querySelector('.board-host'), side: root.querySelector('.bp-side'), bar: root.querySelector('.evalbar') };
}

// Eval bar: White's share from the bottom (flipped with the board).
export function setEvalBar(bar, score, orientation = 'white') {
  if (!bar) return;
  bar.classList.toggle('flipped', orientation === 'black');
  if (!score) { bar.querySelector('i').style.height = '50%'; bar.querySelector('span').textContent = ''; return; }
  const w = score.mate != null ? (score.mate > 0 || (score.mate === 0 && score.winner === 'w') ? 100 : 0) : winPct(scoreCp(score));
  bar.querySelector('i').style.height = `${w}%`;
  const s = bar.querySelector('span');
  s.textContent = fmtScore(score).replace('+', '');
  s.className = w >= 50 ? 'w' : 'b';
}

// Move list in two columns. sans: SAN list; startTurn 'w'|'b'; startNo full-move number; marks[i]: class for move i.
export function moveListHtml(sans, { cur = -1, startTurn = 'w', startNo = 1, marks = {}, notes = {} } = {}) {
  if (!sans.length) return '<div class="moves-empty">No moves yet.</div>';
  let html = '', no = startNo, i = 0;
  if (startTurn === 'b') { html += `<span class="mn">${no}.</span><span class="mv empty">...</span>`; }
  for (; i < sans.length; i++) {
    const white = (startTurn === 'w') === (i % 2 === 0);
    if (white) html += `<span class="mn">${no}.</span>`;
    html += `<button class="mv ${i === cur ? 'cur' : ''} ${marks[i] || ''}" data-ply="${i}">${esc(sans[i])}${notes[i] ? `<em>${esc(notes[i])}</em>` : ''}</button>`;
    if (!white) no++;
  }
  if ((startTurn === 'w') === (sans.length % 2 === 1)) html += '<span class="mv empty"></span>';
  return `<div class="moves">${html}</div>`;
}

// A small static board for lessons, lists and previews.
export function miniBoard(el, fen, { orientation = 'white', lastMove, shapes = [], coords = false } = {}) {
  el.classList.add('mini');
  const cg = Chessground(el, {
    fen, orientation, viewOnly: true, coordinates: coords, lastMove,
    drawable: { enabled: false, visible: true, autoShapes: shapes },
    animation: { enabled: true, duration: 180 },
  });
  return cg;
}

export const back = (href, label = 'Back') => `<a class="back-link" href="${href}">${icon('back')}${esc(label)}</a>`;

export function result(kind, title, body = '') {
  return `<div class="result r-${kind}"><div class="result-ic">${icon(kind === 'good' ? 'check' : kind === 'bad' ? 'x' : 'target')}</div><div><b>${esc(title)}</b>${body ? `<p>${body}</p>` : ''}</div></div>`;
}

// Keyboard shortcuts for a page; returns a remover.
export function keys(map) {
  const f = e => {
    if (e.target.closest('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
    const fn = map[e.key];
    if (fn) { e.preventDefault(); fn(e); }
  };
  addEventListener('keydown', f);
  return () => removeEventListener('keydown', f);
}
