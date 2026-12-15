// Tips and lessons: short reads on thinking, openings, tactics, mates, strategy, endgames and practical play,
// each with a board example and a link to practise it.
import { S, save } from '../store.js';
import { cgColor, Chess, START, parseUci, arrow } from '../board.js';
import { CATEGORIES, LESSONS, TIPS } from '../../content/lessons.js';
import { getPuzzles, themeName } from '../data.js';
import { back, miniBoard } from '../ui.js';
import { esc, icon } from '../util.js';

export function render(root, [id]) {
  const l = LESSONS.find(x => x.id === id);
  return l ? lesson(root, l) : hub(root);
}

function hub(root) {
  const read = LESSONS.filter(l => S.lessons[l.id]).length;
  root.className = 'page';
  root.innerHTML = `<header class="page-head"><div><div class="eyebrow">Knowledge</div><h1>Tips &amp; lessons</h1>
    <p class="muted">${LESSONS.length} short lessons with real examples. ${read} read. Each one links to the drill that trains it.</p></div></header>
    ${CATEGORIES.map(c => `<section class="section"><div class="section-head"><h2>${esc(c.name)}</h2><p class="muted small">${esc(c.blurb)}</p></div>
      <div class="cards cards-3">${LESSONS.filter(l => l.cat === c.id).map(l => `<a class="card lesson-card" href="#/learn/${l.id}"><div class="row"><h3 class="grow">${esc(l.title)}</h3>${S.lessons[l.id] ? `<span class="good">${icon('check')}</span>` : ''}</div>
        <p class="small muted">${esc(l.body[0].slice(0, 110))}${l.body[0].length > 110 ? '...' : ''}</p></a>`).join('')}</div></section>`).join('')}
    <section class="section"><div class="section-head"><h2>Quick tips</h2></div><div class="card"><ul class="ideas tips-list">${TIPS.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></section>`;
}

async function lesson(root, l) {
  S.lessons[l.id] = S.lessons[l.id] || Date.now();
  save();
  const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1];
  const cat = CATEGORIES.find(c => c.id === l.cat);
  root.className = 'page';
  root.innerHTML = `${back('#/learn', 'Tips & lessons')}
    <header class="page-head"><div><div class="eyebrow">${esc(cat.name)}</div><h1>${esc(l.title)}</h1></div></header>
    <div class="lesson-grid"><div><div class="lesson-body">${l.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="btn-row" style="margin-top:26px">
        ${l.theme ? `<a class="btn primary" href="#/puzzles/theme/${l.theme}">${icon('puzzle')}Practise: ${esc(themeName(l.theme))} puzzles</a>` : ''}
        ${l.practice ? `<a class="btn ${l.theme ? '' : 'primary'}" href="${l.practice}">${icon('target')}Practise this</a>` : ''}
      </div>
      <div class="row" style="margin-top:40px;justify-content:space-between">${prev ? `<a class="btn ghost" href="#/learn/${prev.id}">${icon('back')}${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn ghost" href="#/learn/${next.id}">${esc(next.title)}${icon('fwd')}</a>` : ''}</div>
    </div><aside class="lesson-board" id="lb"></aside></div>`;
  const lb = root.querySelector('#lb');
  if (!l.moves && !l.theme && !l.fen) { lb.innerHTML = `<div class="tip"><div class="eyebrow">Remember</div><p>${esc(l.body[l.body.length - 1])}</p></div>`; return; }

  // A board that steps through a line: the lesson's moves, or a real puzzle and its solution.
  let fen0 = START, line = [], caption = '', orientation = 'white';
  if (l.moves) { line = l.moves.split(' '); caption = 'Step through the moves.'; }
  else if (l.theme) {
    const all = await getPuzzles();
    // A clear example: the easiest well-known puzzle of this theme above beginner level.
    const ex = all.filter(p => p.themes.includes(l.theme) && p.rating >= 700).sort((a, b) => a.rating - b.rating)[0];
    if (ex) {
      const c = new Chess(ex.fen); c.move(parseUci(ex.moves[0]));
      fen0 = c.fen(); orientation = cgColor(c.turn());
      line = ex.moves.slice(1);
      caption = `A real example (puzzle rated ${ex.rating}). ${c.turn() === 'w' ? 'White' : 'Black'} to move: can you see it? Then step through the solution.`;
    }
  }
  lb.innerHTML = `<div id="lboard"></div><p class="small muted">${esc(caption)}</p><div class="nav-btns"><button class="btn" data-n="first">${icon('first')}</button><button class="btn" data-n="prev">${icon('back')}</button><button class="btn primary" data-n="next">${icon('fwd')}</button><button class="btn" data-n="last">${icon('last')}</button></div><p class="small faint" id="lmove"></p>`;
  const positions = [{ fen: fen0 }];
  const c = new Chess(fen0);
  for (const m of line) { try { const mv = c.move(/^[a-h][1-8][a-h][1-8]/.test(m) ? parseUci(m) : m); positions.push({ fen: c.fen(), last: [mv.from, mv.to], san: mv.san, uci: mv.from + mv.to }); } catch (e) { break; } }
  let at = 0;
  const cg = miniBoard(root.querySelector('#lboard'), fen0, { orientation, coords: true });
  const show = () => {
    const p = positions[at];
    cg.set({ fen: p.fen, lastMove: p.last });
    cg.setAutoShapes(l.theme && at < positions.length - 1 && at > 0 ? [arrow(positions[at + 1].uci, 'paleGreen')] : []);
    root.querySelector('#lmove').textContent = at ? `${positions.slice(1, at + 1).map(x => x.san).join(' ')}` : '';
  };
  lb.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { at = { first: 0, prev: Math.max(0, at - 1), next: Math.min(positions.length - 1, at + 1), last: positions.length - 1 }[b.dataset.n]; show(); });
  show();
  return () => cg.destroy();
}
