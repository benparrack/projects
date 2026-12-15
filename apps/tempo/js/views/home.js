// Today: a short daily plan across every kind of training, your focus areas, and the tip of the day.
import { S, today, streak } from '../store.js';
import { esc, icon, pct, heatmap, plural, fmtMin, lineChart } from '../util.js';
import { TIPS } from '../../content/lessons.js';
import { DRILLS } from '../../content/endgames.js';
import { themeName, isDue } from '../data.js';
import { dueLines, nextNewLine, courses } from '../rep.js';
import { LEVELS } from '../engine.js';

export function suggestedLevel() {
  // Start from your puzzle rating, then follow your results: three wins in the last four at a level moves you up.
  const recent = S.games.filter(g => g.src === 'bot' && !g.structure && !g.convert).slice(0, 6);
  let lvl = S.settings.botLevel || 4;
  if (recent.length >= 3) {
    const at = recent.filter(g => g.level === lvl).slice(0, 4);
    const wins = at.filter(g => g.youWon).length, losses = at.filter(g => g.youLost).length;
    if (at.length >= 3 && wins >= 3) lvl = Math.min(10, lvl + 1);
    else if (at.length >= 3 && losses >= 3) lvl = Math.max(1, lvl - 1);
  }
  return lvl;
}

export function render(root) {
  const d = S.activity[today()] || { min: {} };
  const P = S.puzzle;
  const goal = S.settings.dailyPuzzles;
  const dueL = dueLines(), newL = nextNewLine();
  const mine = Object.values(S.mistakes).filter(isDue).length;
  const pzDue = Object.values(P.misses).filter(isDue).length;
  const egNext = DRILLS.find(x => !S.endgames[x.id]?.wins && !x.advanced) || DRILLS.find(x => !S.endgames[x.id]?.wins) || DRILLS[(new Date().getDate()) % DRILLS.length];
  const hasCourse = Object.keys(S.openings.active).length > 0;
  const lvl = suggestedLevel();

  const items = [
    { href: '#/vision/coords', title: 'Warm up: board vision', why: 'One minute of square names. Fast coordinates make calculation easier.', done: (d.vision || 0) >= 1, go: 'Warm up' },
    { href: '#/puzzles/rated', title: `${goal} puzzles`, why: `At your level (${Math.round(P.rating)}). Pattern recognition is built daily.`, done: (d.puzzles || 0) >= goal, prog: [Math.min(goal, d.puzzles || 0), goal], go: 'Solve' },
    hasCourse
      ? (dueL.length
        ? { href: '#/openings/drill/due', title: `Opening review: ${plural(dueL.length, 'line')}`, why: 'Lines due on your spaced-repetition schedule.', done: false, go: 'Review' }
        : newL
          ? { href: `#/openings/learn/${newL.id}`, title: `Learn a new line: ${newL.name}`, why: 'Nothing due today, so add one more line to your repertoire.', done: (d.lines || 0) >= 1, go: 'Learn' }
          : { href: '#/openings', title: 'Openings: all lines up to date', why: 'Pick another course to grow your repertoire.', done: true, go: 'Browse' })
      : { href: '#/openings', title: 'Choose your openings', why: 'Pick one course for White and one for Black. Tempo schedules the reviews.', done: false, go: 'Choose' },
    mine ? { href: '#/puzzles/mine', title: `Fix your mistakes: ${mine} due`, why: 'Positions from your own games where you went wrong.', done: false, go: 'Train' }
      : pzDue ? { href: '#/puzzles/review', title: `Puzzle review: ${pzDue} due`, why: 'Puzzles you missed, back on schedule.', done: false, go: 'Review' } : null,
    { href: `#/endgames/${egNext.id}`, title: `Endgame: ${egNext.name}`, why: S.endgames[egNext.id]?.wins ? 'Keep it fresh.' : 'Next in the endgame course.', done: (d.endgames || 0) >= 1, go: 'Practise' },
    { href: `#/play/new/${lvl}`, title: `Play a game, then review it`, why: `Against the level ${lvl} bot (about ${LEVELS[lvl].elo}). Your results move the level up or down.`, done: (d.games || 0) >= 1, go: 'Play' },
  ].filter(Boolean);
  const doneN = items.filter(i => i.done).length;

  // Focus: weakest themes with enough attempts, plus phase of your game mistakes.
  const weak = Object.entries(P.themes).filter(([t, s]) => s.n >= 6 && !['crushing', 'advantage', 'equality', 'mate', 'middlegame', 'endgame', 'opening', 'short', 'long'].includes(t))
    .map(([t, s]) => ({ t, rate: s.ok / s.n, n: s.n })).sort((a, b) => a.rate - b.rate).slice(0, 4);
  const tip = TIPS[Math.floor(Date.now() / 864e5) % TIPS.length];
  const mins = Object.entries(S.activity).filter(([k]) => k >= isoDaysAgo(6)).reduce((a, [, v]) => a + Object.values(v.min || {}).reduce((x, y) => x + y, 0), 0);
  const week = P.hist.filter(h => h[0] > Date.now() - 7 * 864e5);
  const wkDelta = week.length ? Math.round(P.rating - (P.hist[P.hist.indexOf(week[0]) - 1]?.[1] ?? week[0][1])) : 0;
  const learnedLines = Object.keys(S.openings.lines).length;
  const egWon = DRILLS.filter(x => S.endgames[x.id]?.wins).length;
  const hour = new Date().getHours();
  const hello = hour < 5 ? 'Late night session' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  root.className = 'page';
  root.innerHTML = `
    <header class="page-head"><div><div class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div>
      <h1>${hello}.</h1><p class="muted">${doneN === items.length ? 'Today\'s plan is done. Anything more is a bonus.' : `Today's plan: ${items.length} short steps, about 30 minutes. ${doneN ? `${doneN} done.` : ''}`}</p></div>
      <a class="btn primary" href="${(items.find(i => !i.done) || items[0]).href}">${icon('play')}${doneN ? 'Continue' : 'Start training'}</a></header>
    <div class="stat-tiles">
      <div class="tile"><div class="lbl">Puzzle rating</div><div class="val">${Math.round(P.rating)}${wkDelta ? `<small class="delta ${wkDelta > 0 ? 'up' : 'down'}">${wkDelta > 0 ? '+' : ''}${wkDelta} this week</small>` : ''}</div></div>
      <div class="tile"><div class="lbl">Day streak</div><div class="val">${streak()}</div></div>
      <div class="tile"><div class="lbl">Trained this week</div><div class="val">${fmtMin(mins)}</div></div>
      <div class="tile"><div class="lbl">Opening lines</div><div class="val">${learnedLines}<small>learned</small></div></div>
      <div class="tile"><div class="lbl">Endgames</div><div class="val">${egWon}<small>of ${DRILLS.length}</small></div></div>
    </div>
    <div class="today-grid section">
      <div><div class="section-head"><h2>Today's plan</h2><span class="muted small">${doneN} of ${items.length} done</span></div>
        <div class="plan">${items.map((it, i) => `<a class="plan-item ${it.done ? 'done' : ''}" href="${it.href}">
          <span class="num">${it.done ? icon('check') : i + 1}</span>
          <div class="grow"><div class="title">${esc(it.title)}</div><div class="why">${esc(it.why)}</div></div>
          ${it.prog ? `<div class="progress"><i style="width:${pct(it.prog[0], it.prog[1])}%"></i></div>` : ''}
          <span class="go">${it.done ? 'Again' : it.go}</span></a>`).join('')}</div>
      </div>
      <div class="focus-list">
        <div class="tip"><div class="eyebrow">Tip of the day</div><p>${esc(tip)}</p></div>
        <div class="card"><h3>Focus areas</h3>
          ${weak.length ? `<p class="muted small" style="margin:4px 0 10px">Your weakest puzzle themes. A few minutes on each pays off fast.</p>
            ${weak.map(w => `<a class="bar-row" href="#/puzzles/theme/${w.t}"><span class="bar-label">${esc(themeName(w.t))}</span><span class="bar"><i style="width:${Math.round(w.rate * 100)}%;background:${w.rate < .5 ? 'var(--bad)' : w.rate < .7 ? 'var(--warn)' : 'var(--good)'}"></i></span><span class="bar-note">${Math.round(w.rate * 100)}%</span></a>`).join('')}`
            : '<p class="muted small" style="margin-top:6px">Solve a few dozen puzzles and your weakest themes will show here.</p>'}
        </div>
        <div class="card"><h3>Puzzle rating</h3>${lineChart(P.hist.slice(-200).map((h, i) => [i, h[1]]), { h: 120 })}</div>
      </div>
    </div>
    <section class="section"><div class="section-head"><h2>Activity</h2><span class="muted small">Minutes trained per day, last 26 weeks</span></div>
      <div class="card">${heatmap(k => Object.values((S.activity[k] || {}).min || {}).reduce((a, b) => a + b, 0), 26, d => today(d))}</div></section>
    ${!courses().some(c => S.openings.active[c.id]) && !S.games.length ? `<section class="section"><div class="card"><h3>New here?</h3><p class="muted" style="margin-top:6px">A good first week: do the plan above every day. Play one game against the bot to find your level, and choose an opening course for each colour. Every page has its own keyboard shortcuts: arrows to step through moves, <kbd>f</kbd> to flip the board.</p></div></section>` : ''}`;
}

function isoDaysAgo(n) { const d = new Date(); d.setDate(d.getDate() - n); return today(d); }
