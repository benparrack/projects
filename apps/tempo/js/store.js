// One state object, saved to the server (state.json) with a revision check, mirrored in localStorage.
import { toast } from './util.js';

const LOCAL = 'tempo.mirror';
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const defaults = () => ({
  v: 1, rev: 0, created: Date.now(),
  settings: {
    theme: 'dark', board: 'walnut', sound: true, volume: 0.7, coords: true, anim: 220, autoQueen: false,
    coach: true, reviewDepth: 13, dailyPuzzles: 12, lichess: '', chesscom: '', blindPeek: 6, botLevel: 4,
    playColor: 'w', clock: 'none', showEval: false, hints: true,
  },
  activity: {}, // 'YYYY-MM-DD' -> { puzzles, lines, endgames, games, vision, mistakes, min: { area: minutes } }
  puzzle: { rating: 1200, rd: 300, vol: 0.06, hist: [], seen: {}, themes: {}, misses: {}, rush: { best: 0, runs: [] }, streakBest: 0, blindBest: 0 },
  openings: { lines: {}, custom: [], active: {}, quizBest: 0 },
  endgames: {}, // drill id -> { tries, wins, best, last }
  structures: {}, // structure id -> { games, wins }
  convert: { tries: 0, wins: 0 },
  games: [], // newest first
  mistakes: {}, // id -> { fen, best, played, san, gameId, ply, box, due, n, ok }
  vision: {}, // drill -> { best, runs: [[ts, score]] }
  lessons: {}, // id -> ts read
  bot: {}, // level -> { w, d, l }
});

export let S = null;
let saveTimer = null, saving = false, dirty = false, onExternal = () => {};

function merge(base, over) {
  if (!over || typeof over !== 'object' || Array.isArray(base) !== Array.isArray(over)) return base;
  if (Array.isArray(base)) return over;
  const out = { ...over };
  for (const k of Object.keys(base)) {
    const b = base[k];
    out[k] = b && typeof b === 'object' && !Array.isArray(b) && Object.keys(b).length ? merge(b, over[k]) : (k in over ? over[k] : b);
  }
  return out;
}
export const clean = s => merge(defaults(), s);

export async function load(onChange) {
  onExternal = onChange;
  let server = null, reached = false;
  try { server = (await (await fetch('/api/state')).json()).state; reached = true; } catch (e) { /* static hosting or offline */ }
  let local = null;
  try { local = JSON.parse(localStorage.getItem(LOCAL) || 'null'); } catch (e) { local = null; }
  // The server copy wins, except for edits this window couldn't send last time (same revision, marked dirty).
  const useLocal = local && (!server || (local.dirty && local.rev === server.rev));
  S = clean(useLocal ? local : server);
  delete S.dirty;
  if (!reached) toast('Running without the Tempo server: progress is kept in this browser only.');
  if (reached && useLocal) save();
  setInterval(pull, 30000);
  window.addEventListener('focus', pull);
  window.addEventListener('beforeunload', () => { if (dirty) flushSync(); });
}

function mirror(isDirty) {
  try { localStorage.setItem(LOCAL, JSON.stringify({ ...S, dirty: isDirty })); } catch (e) { /* quota: the server copy is the real one */ }
}

export function save() {
  dirty = true;
  mirror(true);
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 400);
}

async function flush() {
  if (saving) { saveTimer = setTimeout(flush, 250); return; }
  if (!dirty) return;
  saving = true; dirty = false;
  try {
    const r = await fetch('/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S) });
    const j = await r.json();
    if (r.status === 409) { S = clean(j.state); mirror(false); toast('Updated from another window'); onExternal(); }
    else if (r.ok) { S.rev = j.rev; mirror(false); }
    else throw new Error(j.error);
  } catch (e) { dirty = true; } // keep the local mirror marked dirty; the next save or reload retries
  saving = false;
}

function flushSync() {
  try {
    const x = new XMLHttpRequest();
    x.open('PUT', '/api/state', false);
    x.setRequestHeader('Content-Type', 'application/json');
    x.send(JSON.stringify(S));
    if (x.status === 200) S.rev = JSON.parse(x.responseText).rev;
  } catch (e) { /* mirror still has it */ }
}

async function pull() {
  if (dirty || saving || document.hidden) return;
  try {
    const st = (await (await fetch('/api/state')).json()).state;
    if (st && st.rev !== S.rev) { S = clean(st); mirror(false); onExternal(); }
  } catch (e) { /* offline */ }
}

export function replaceState(next) { S = clean(next); S.rev = S.rev || 0; save(); }

// ---------- activity ----------
export function day(k = today()) { return S.activity[k] ||= { min: {} }; }
export function bump(area, n = 1) { const d = day(); d[area] = (d[area] || 0) + n; save(); }

let lastInput = Date.now(), area = 'home';
['pointerdown', 'keydown', 'wheel'].forEach(e => globalThis.addEventListener?.(e, () => { lastInput = Date.now(); }, { passive: true }));
export function setArea(a) { area = a; }
// Minutes trained, per area: counted while the window is focused and you touched it in the last 90 seconds.
setInterval(() => {
  if (!S || document.hidden || !document.hasFocus() || Date.now() - lastInput > 90000) return;
  const d = day();
  d.min[area] = Math.round(((d.min[area] || 0) + 0.25) * 100) / 100;
  dirty = true; mirror(true); clearTimeout(saveTimer); saveTimer = setTimeout(flush, 5000);
}, 15000);

export function streak() {
  let n = 0;
  const active = k => { const d = S.activity[k]; return d && Object.values(d.min || {}).reduce((a, b) => a + b, 0) + (d.puzzles || 0) + (d.lines || 0) + (d.games || 0) + (d.endgames || 0) + (d.vision || 0) > 0; };
  const d = new Date();
  if (!active(today(d))) d.setDate(d.getDate() - 1); // today not started yet: the streak is still alive
  while (active(today(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
