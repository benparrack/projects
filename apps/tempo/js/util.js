// Small shared helpers: escaping, toasts, dialogs, charts, icons.
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
export const plural = (n, w, ws = w + 's') => `${n} ${n === 1 ? w : ws}`;
export const fmtClock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : ms < 10000 ? (Math.max(0, ms) / 1000).toFixed(1) : `0:${String(s).padStart(2, '0')}`; };
export const fmtMin = m => m < 1 ? '0 min' : m < 60 ? `${Math.round(m)} min` : `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, '0')}`;
export function ago(ts) {
  const s = (Date.now() - ts) / 1000;
  if (s < 90) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  if (s < 86400 * 2) return 'yesterday';
  if (s < 86400 * 30) return `${Math.round(s / 86400)} days ago`;
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

let toastTimer;
export function toast(msg, ms = 2600) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), ms);
}

// A modal dialog. Returns a promise of the value passed to close(); Esc or the backdrop close with null.
export function dialog(html, bind = () => {}) {
  return new Promise(res => {
    const d = document.createElement('div');
    d.className = 'modal-back';
    d.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(d);
    const prev = document.activeElement;
    const close = v => { d.remove(); removeEventListener('keydown', key, true); prev?.focus?.(); res(v); };
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(null); } };
    addEventListener('keydown', key, true);
    d.addEventListener('pointerdown', e => { if (e.target === d) close(null); });
    d.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(b.dataset.close || null)));
    bind(d.firstChild, close);
    (d.querySelector('[autofocus]') || d.querySelector('button, input, select'))?.focus();
  });
}
export const confirmBox = (title, body, yes = 'Yes', danger = false) => dialog(
  `<h3>${esc(title)}</h3><p class="muted">${body}</p><div class="row end gap"><button class="btn" data-close="">Cancel</button><button class="btn ${danger ? 'danger' : 'primary'}" data-close="yes" autofocus>${esc(yes)}</button></div>`
).then(v => v === 'yes');

// ---------- icons (24px stroke) ----------
const P = {
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
  puzzle: '<path d="M4 8h3a2 2 0 1 0 4 0h3v3a2 2 0 1 1 0 4v3H4z"/><path d="M14 8h6v10h-6"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/><path d="M9 7h6"/>',
  middle: '<path d="M4 20h16"/><path d="M7 20v-5l-2-2 2-2V8h10v3l2 2-2 2v5"/><path d="M9 8V5h6v3"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  games: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="m7 15 4-5 3 3 5-7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  flip: '<path d="M7 4v16M7 4 4 7M7 4l3 3"/><path d="M17 20V4m0 16 3-3m-3 3-3-3"/>',
  back: '<path d="m15 18-6-6 6-6"/>', fwd: '<path d="m9 18 6-6-6-6"/>',
  first: '<path d="m17 18-6-6 6-6M7 6v12"/>', last: '<path d="m7 18 6-6-6-6M17 6v12"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  hint: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5h.01"/>',
  check: '<path d="m5 12 5 5L20 7"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  fire: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 8 0 5 3 8 7 8z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  download: '<path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v3h16v-3"/>', upload: '<path d="M12 15V3m0 0L8 7m4-4 4 4"/><path d="M4 17v3h16v-3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.5 6.5 20.4l1-6.3L3 9.7l6.2-.9z"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
  sword: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>', shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  analysis: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6M11 8v6"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
};
export const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

// ---------- charts (plain SVG) ----------
// Line chart. points: [[x, y]...], x numeric (timestamps fine). opts: { h, yFmt, xFmt, color, area, refY }
export function lineChart(points, { h = 180, yFmt = v => Math.round(v), xFmt = null, color = 'var(--accent)', area = true, refY = null, yMax = null, pad = 0.08 } = {}) {
  if (points.length < 2) return `<div class="chart-empty">Not enough data yet.</div>`;
  const W = 640, H = h, L = 44, R = 10, T = 10, B = xFmt ? 22 : 8;
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  let y0 = Math.min(...ys, refY ?? Infinity), y1 = Math.max(...ys, refY ?? -Infinity, yMax ?? -Infinity);
  if (y1 - y0 < 1e-9) { y0 -= 1; y1 += 1; }
  const span = y1 - y0; y0 -= span * pad; y1 += span * pad;
  const x0 = Math.min(...xs), x1 = Math.max(...xs) || 1;
  const X = x => L + (W - L - R) * (x1 === x0 ? 0.5 : (x - x0) / (x1 - x0)), Y = y => T + (H - T - B) * (1 - (y - y0) / (y1 - y0));
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
  const ticks = [0, 0.5, 1].map(f => y0 + (y1 - y0) * (0.1 + 0.8 * f));
  // Labels are HTML on top of the stretched SVG, so the text keeps its shape at any width.
  const px = x => `${(x / W * 100).toFixed(2)}%`;
  const grid = ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" class="grid"/>`).join('');
  const labels = ticks.map(t => `<span class="ax ay" style="left:${px(L - 6)};top:${Y(t)}px">${esc(yFmt(t))}</span>`).join('')
    + (xFmt ? [0, Math.floor((points.length - 1) / 2), points.length - 1].filter((i, k, a) => a.findIndex(j => xFmt(points[j][0]) === xFmt(points[i][0])) === k).map((i, k, a) => `<span class="ax ax${a.length === 1 ? 1 : k === 0 ? 0 : k === a.length - 1 ? 2 : 1}" style="left:${px(X(points[i][0]))};top:${H - 11}px">${esc(xFmt(points[i][0]))}</span>`).join('') : '');
  const ref = refY != null ? `<line x1="${L}" x2="${W - R}" y1="${Y(refY)}" y2="${Y(refY)}" class="ref"/>` : '';
  const last = points[points.length - 1];
  return `<div class="chart-wrap"><svg class="chart" viewBox="0 0 ${W} ${H}" style="height:${H}px" preserveAspectRatio="none" role="img">${grid}${ref}
    ${area ? `<path d="${d}L${X(last[0])},${H - B}L${X(points[0][0])},${H - B}Z" fill="${color}" opacity=".12"/>` : ''}
    <path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
    </svg><i class="dot" style="left:${px(X(last[0]))};top:${Y(last[1])}px;background:${color}"></i>${labels}</div>`;
}

// Calendar heatmap of the last `weeks` weeks. value(dayKey) -> number.
export function heatmap(value, weeks = 26, dayKeyFn) {
  const end = new Date(); end.setHours(12);
  const start = new Date(end); start.setDate(start.getDate() - (weeks * 7 - 1) - start.getDay());
  const cells = [], vals = [];
  for (let d = new Date(start), i = 0; d <= end; d.setDate(d.getDate() + 1), i++) {
    const k = dayKeyFn(d), v = value(k);
    vals.push(v); cells.push({ k, v, col: Math.floor(i / 7), row: d.getDay() });
  }
  const max = Math.max(1, ...vals);
  const s = 13, g = 3;
  const cols = Math.max(...cells.map(c => c.col)) + 1;
  return `<svg class="heat" viewBox="0 0 ${cols * (s + g)} ${7 * (s + g)}" role="img">${cells.map(c => {
    const lvl = c.v ? Math.min(4, 1 + Math.floor(3.999 * c.v / max)) : 0;
    return `<rect x="${c.col * (s + g)}" y="${c.row * (s + g)}" width="${s}" height="${s}" rx="3" class="h${lvl}"><title>${c.k}: ${Math.round(c.v)} min</title></rect>`;
  }).join('')}</svg>`;
}

// Horizontal bars: rows [{ label, value (0-100), note, href }]
export const bars = rows => `<div class="bars">${rows.map(r => `<${r.href ? `a href="${r.href}"` : 'div'} class="bar-row">
  <span class="bar-label">${esc(r.label)}</span><span class="bar"><i style="width:${clamp(r.value, 0, 100)}%;${r.color ? `background:${r.color}` : ''}"></i></span><span class="bar-note">${esc(r.note ?? '')}</span></${r.href ? 'a' : 'div'}>`).join('')}</div>`;

export const stars = (n, of = 3) => `<span class="stars" aria-label="${n} of ${of} stars">${Array.from({ length: of }, (_, i) => icon('star', i < n ? 'on' : '')).join('')}</span>`;

export function download(name, text, type = 'application/json') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
