// Tempo: hash routes over one saved state. Each view module renders into #view and may return a cleanup function.
import { load, S, setArea, streak } from './store.js';
import { icon, $, toast } from './util.js';
import { applyBoardTheme } from './board.js';

const NAV = [
  ['home', 'Today', 'home'],
  ['play', 'Play', 'play'],
  ['puzzles', 'Puzzles', 'puzzle'],
  ['openings', 'Openings', 'book'],
  ['middlegame', 'Middlegame', 'middle'],
  ['endgames', 'Endgames', 'flag'],
  ['vision', 'Board vision', 'eye'],
  ['games', 'My games', 'games'],
  ['analysis', 'Analysis', 'analysis'],
  ['learn', 'Tips & lessons', 'bulb'],
  ['progress', 'Progress', 'chart'],
  ['settings', 'Settings', 'gear'],
];
const VIEWS = {
  home: () => import('./views/home.js'), play: () => import('./views/play.js'), puzzles: () => import('./views/puzzles.js'),
  openings: () => import('./views/openings.js'), middlegame: () => import('./views/middlegame.js'), endgames: () => import('./views/endgames.js'),
  vision: () => import('./views/vision.js'), games: () => import('./views/games.js'), analysis: () => import('./views/analysis.js'),
  learn: () => import('./views/learn.js'), progress: () => import('./views/progress.js'), settings: () => import('./views/settings.js'),
};

let cleanup = null, routeId = 0;
const view = $('#view');

export function applySettings() {
  document.documentElement.dataset.theme = S.settings.theme;
  applyBoardTheme(S.settings.board);
}

function renderNav(active) {
  $('#nav').innerHTML = NAV.map(([id, label, ic]) => `<a href="#/${id === 'home' ? '' : id}" class="${id === active ? 'on' : ''}" ${id === active ? 'aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></a>`).join('');
  const n = streak();
  $('#side-foot').innerHTML = `<div class="side-stat" title="Days in a row you trained">${icon('fire')}<b>${n}</b><span>day streak</span></div>
    <div class="side-stat" title="Puzzle rating">${icon('puzzle')}<b>${Math.round(S.puzzle.rating)}</b><span>puzzle rating</span></div>`;
}

export async function route() {
  const id = ++routeId;
  const [name = '', ...rest] = location.hash.replace(/^#\/?/, '').split('/');
  const key = VIEWS[name] ? name : 'home';
  if (cleanup) { try { cleanup(); } catch (e) { console.error(e); } cleanup = null; }
  renderNav(key);
  setArea(key);
  let mod;
  try { mod = await VIEWS[key](); } catch (e) { console.error(e); view.innerHTML = `<div class="page"><p class="muted">Couldn't load this page: ${e.message}</p></div>`; return; }
  if (id !== routeId) return;
  view.innerHTML = '';
  view.className = '';
  try { cleanup = (await mod.render(view, rest.map(decodeURIComponent))) || null; }
  catch (e) { console.error(e); view.innerHTML = `<div class="page"><h1>Something went wrong</h1><p class="muted">${e.message}</p></div>`; }
  if (id !== routeId && cleanup) { cleanup(); cleanup = null; }
  document.title = `${NAV.find(n => n[0] === key)[1]} · Tempo`;
}
export const refreshNav = () => renderNav((location.hash.replace(/^#\/?/, '').split('/')[0]) || 'home');

window.addEventListener('hashchange', () => { route(); view.focus({ preventScroll: true }); window.scrollTo(0, 0); });
window.addEventListener('unhandledrejection', e => { console.error(e.reason); });

window.tempo = { S: () => S, route, toast };
await load(() => { applySettings(); route(); });
applySettings();
route();
