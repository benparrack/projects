// Progress: ratings over time, strengths and weaknesses by theme, results against the bot, repertoire and endgame mastery.
import { S, today, streak } from '../store.js';
import { esc, icon, pct, lineChart, bars, heatmap, fmtMin, plural, stars } from '../util.js';
import { themeName, getOpenings, mastered } from '../data.js';
import { LEVELS } from '../engine.js';
import { courses, courseStats } from '../rep.js';
import { DRILLS } from '../../content/endgames.js';
import { classify, accuracy } from './analysis.js';

const dShort = ts => new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

export async function render(root) {
  const book = await getOpenings();
  const P = S.puzzle;
  const seen = Object.values(P.seen);
  const firstTry = seen.filter(x => x.ok).length;
  const peak = P.hist.reduce((m, h) => Math.max(m, h[1]), Math.round(P.rating));
  const totalMin = Object.values(S.activity).reduce((a, d) => a + Object.values(d.min || {}).reduce((x, y) => x + y, 0), 0);
  const byArea = {};
  for (const d of Object.values(S.activity)) for (const [k, v] of Object.entries(d.min || {})) byArea[k] = (byArea[k] || 0) + v;

  // Bot games: performance from unassisted results.
  const botGames = S.games.filter(g => g.src === 'bot' && !g.structure && !g.convert);
  const clean = botGames.filter(g => !g.assisted);
  const perf = clean.length >= 3 ? Math.round(clean.reduce((a, g) => a + LEVELS[g.level].elo, 0) / clean.length + 400 * (clean.filter(g => g.youWon).length - clean.filter(g => g.youLost).length) / clean.length) : null;
  // Accuracy of your reviewed games over time.
  const accPts = S.games.filter(g => g.you && g.an).map(g => [g.date, accuracy(classify(g, g.an.evals, book), g.you)]).filter(x => x[1] != null).sort((a, b) => a[0] - b[0]);
  // Themes
  const themes = Object.entries(P.themes).filter(([t, s]) => s.n >= 3 && !['crushing', 'advantage', 'equality', 'mate', 'short', 'long', 'veryLong', 'oneMove'].includes(t)).map(([t, s]) => ({ t, rate: s.ok / s.n, n: s.n }));
  const strong = [...themes].sort((a, b) => b.rate - a.rate || b.n - a.n).slice(0, 8), weak = [...themes].sort((a, b) => a.rate - b.rate || b.n - a.n).slice(0, 8);
  const tRow = x => ({ label: themeName(x.t), value: Math.round(x.rate * 100), note: `${Math.round(x.rate * 100)}% · ${x.n}`, href: `#/puzzles/theme/${x.t}`, color: x.rate >= .7 ? 'var(--good)' : x.rate < .5 ? 'var(--bad)' : 'var(--warn)' });
  const egDone = DRILLS.filter(d => S.endgames[d.id]?.wins);
  const lines = Object.values(S.openings.lines);
  const last30 = Array.from({ length: 30 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 29 + i); const k = today(d); return [i, Object.values((S.activity[k] || {}).min || {}).reduce((a, b) => a + b, 0)]; });

  root.className = 'page';
  root.innerHTML = `<header class="page-head"><div><div class="eyebrow">Since ${new Date(S.created).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</div><h1>Progress</h1>
    <p class="muted">Everything you have trained, and where it is working.</p></div></header>
    <div class="stat-tiles">
      <div class="tile"><div class="lbl">Puzzle rating</div><div class="val">${Math.round(P.rating)}</div><div class="note">peak ${peak} · ±${Math.round(P.rd)}</div></div>
      <div class="tile"><div class="lbl">Puzzles</div><div class="val">${seen.length}</div><div class="note">${pct(firstTry, seen.length)}% first try</div></div>
      <div class="tile"><div class="lbl">Bot performance</div><div class="val">${perf ?? '-'}</div><div class="note">${perf ? `from ${plural(clean.length, 'unassisted game')}` : 'play 3 games without takebacks'}</div></div>
      <div class="tile"><div class="lbl">Game accuracy</div><div class="val">${accPts.length ? (accPts.slice(-10).reduce((a, x) => a + x[1], 0) / Math.min(10, accPts.length)).toFixed(1) : '-'}</div><div class="note">last ${Math.min(10, accPts.length) || ''} reviewed games</div></div>
      <div class="tile"><div class="lbl">Lines</div><div class="val">${lines.length}</div><div class="note">${lines.filter(mastered).length} mastered</div></div>
      <div class="tile"><div class="lbl">Endgames</div><div class="val">${egDone.length}<small>/ ${DRILLS.length}</small></div><div class="note">${egDone.reduce((a, d) => a + (S.endgames[d.id].stars || 0), 0)} stars</div></div>
      <div class="tile"><div class="lbl">Time trained</div><div class="val">${fmtMin(totalMin)}</div><div class="note">${streak()} day streak</div></div>
    </div>
    <div class="cards cards-2 section">
      <div class="card"><h3>Puzzle rating</h3>${lineChart(P.hist.map((h, i) => [i, h[1]]), { h: 190, xFmt: i => dShort(P.hist[i][0]) })}</div>
      <div class="card"><h3>Game accuracy</h3>${lineChart(accPts.map((a, i) => [i, a[1]]), { h: 190, xFmt: i => dShort(accPts[i][0]), color: 'var(--info)', yFmt: v => `${Math.round(v)}%` })}</div>
      <div class="card"><h3>Minutes trained, last 30 days</h3>${lineChart(last30, { h: 160, color: 'var(--gold)', refY: 0, yMax: 10, yFmt: v => Math.round(v) })}
        <p class="small muted" style="margin-top:8px">${Object.entries(byArea).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)} ${fmtMin(v)}`).join(' · ') || 'No training time recorded yet.'}</p></div>
      <div class="card"><h3>Puzzle rush</h3>${lineChart(P.rush.runs.map((r, i) => [i, r[1]]), { h: 160, color: 'var(--gold)' })}
        <p class="small muted" style="margin-top:8px">Best rush ${P.rush.best} · best streak ${P.streakBest} · best blindfold run ${P.blindBest}</p></div>
    </div>
    <div class="cards cards-2 section">
      <div class="card"><h3>Strongest themes</h3><p class="small muted" style="margin:4px 0 12px">First-try success, themes with at least 3 puzzles.</p>${strong.length ? bars(strong.map(tRow)) : '<p class="empty">Solve more puzzles to see this.</p>'}</div>
      <div class="card"><h3>Weakest themes</h3><p class="small muted" style="margin:4px 0 12px">Train these: click one to start.</p>${weak.length ? bars(weak.map(tRow)) : '<p class="empty">Solve more puzzles to see this.</p>'}</div>
    </div>
    <div class="cards cards-2 section">
      <div class="card"><h3>Results against the bot</h3>${Object.keys(S.bot).length ? `<div class="class-table" style="margin-top:10px;grid-template-columns:1fr auto auto auto"><span class="h" style="text-align:left">Level</span><span class="h">Won</span><span class="h">Drawn</span><span class="h">Lost</span>
        ${Object.entries(S.bot).sort((a, b) => a[0] - b[0]).map(([lv, r]) => `<span>Level ${lv} · ${LEVELS[lv].elo}</span><span class="n good">${r.w}</span><span class="n">${r.d}</span><span class="n bad">${r.l}</span>`).join('')}</div>` : '<p class="empty">No games yet.</p>'}</div>
      <div class="card"><h3>Repertoire</h3><div style="margin-top:12px">${bars(courses().filter(c => S.openings.active[c.id]).map(c => { const s = courseStats(c); return { label: c.name, value: pct(s.learned, s.n), note: `${s.learned}/${s.n}`, href: `#/openings/course/${c.id}` }; })) || '<p class="empty">No courses started.</p>'}</div></div>
    </div>
    <div class="cards cards-2 section">
      <div class="card"><h3>Endgames</h3><div class="list" style="margin-top:12px">${DRILLS.map(d => { const r = S.endgames[d.id]; return `<a class="list-row" href="#/endgames/${d.id}"><span class="grow">${esc(d.name)}</span>${r?.wins ? stars(r.stars || 1) : `<span class="small faint">${r?.tries ? plural(r.tries, 'try', 'tries') : 'not tried'}</span>`}</a>`; }).join('')}</div></div>
      <div class="card"><h3>Board vision</h3><div class="list" style="margin-top:12px">${[['coords', 'Find the square'], ['name', 'Name the square'], ['color', 'Light or dark'], ['knight', 'Knight routes'], ['checks', 'Find every check'], ['loose', 'Loose pieces']].map(([k, l]) => `<a class="list-row" href="#/vision/${k}"><span class="grow">${l}</span><b>${S.vision[k]?.best ?? '-'}${S.vision[k]?.best != null && ['knight', 'checks', 'loose'].includes(k) ? '%' : ''}</b></a>`).join('')}</div></div>
    </div>
    <section class="section"><div class="section-head"><h2>Activity</h2><span class="muted small">Last 52 weeks</span></div><div class="card">${heatmap(k => Object.values((S.activity[k] || {}).min || {}).reduce((a, b) => a + b, 0), 52, d => today(d))}</div></section>`;
}
