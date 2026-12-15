// Middlegame: pawn structures and their plans (then play them out), converting winning positions, and themed tactics.
import { S, save } from '../store.js';
import { cgColor, Chess, START } from '../board.js';
import { STRUCTURES } from '../../content/structures.js';
import { LESSONS } from '../../content/lessons.js';
import { getPuzzles, themeName } from '../data.js';
import { back, miniBoard } from '../ui.js';
import { esc, icon, pick, pct, plural } from '../util.js';
import { engine, LEVELS } from '../engine.js';
import { suggestedLevel } from './home.js';

const fenOf = st => { const c = new Chess(); st.moves.split(' ').forEach(m => c.move(m)); return c.fen(); };

export function render(root, [sub, id]) {
  if (sub === 'structure') { const st = STRUCTURES.find(x => x.id === id); if (st) return structure(root, st); }
  if (sub === 'convert') return convert(root);
  return hub(root);
}

function startGame({ fen, you, level, structure = null, convert = false, pre = [] }) {
  S.playing = {
    id: `g${Date.now().toString(36)}`, fen0: fen, pre, moves: [], level, you, tc: 'none', clocks: null, started: Date.now(),
    takebacks: 0, hints: 0, coachSaves: 0, blind: false, structure, convert,
  };
  save();
  engine('main').newGame();
  location.hash = '#/play/game';
}

function hub(root) {
  const conv = S.convert;
  const strat = LESSONS.filter(l => l.cat === 'strategy');
  root.className = 'page';
  root.innerHTML = `<header class="page-head"><div><div class="eyebrow">Plans and tactics</div><h1>Middlegame</h1>
    <p class="muted">Know what the pawns are telling you, convert winning positions, and sharpen your attack and defence.</p></div></header>
    <section><div class="section-head"><h2>Pawn structures</h2><p class="muted small">Read the plans for both sides, then play the position against the bot.</p></div>
      <div class="cards cards-3">${STRUCTURES.map(st => {
        const r = S.structures[st.id];
        return `<a class="card course-card" href="#/middlegame/structure/${st.id}"><div class="eg-mini" data-fen="${esc(fenOf(st))}"></div><h3>${esc(st.name)}</h3><p>${esc(st.summary)}</p>
          <div class="course-meta"><span>${r ? `${plural(r.games, 'game')} · ${r.wins} won` : 'not played yet'}</span><span class="good">Study</span></div></a>`;
      }).join('')}</div></section>
    <section class="section"><div class="cards cards-2">
      <a class="card mode-card hero" href="#/middlegame/convert">${icon('sword')}<h3>Convert the advantage</h3><p>You are winning after a tactic from a real game. Finish the job against a strong bot: winning won positions is a skill of its own.</p>
        <p class="small">${conv.tries ? `${conv.wins} of ${conv.tries} converted (${pct(conv.wins, conv.tries)}%)` : 'Not tried yet.'}</p><span class="go">Start</span></a>
      <div class="card"><h3>Tactics by plan</h3><p class="muted small" style="margin:4px 0 12px">Puzzles grouped by what you are trying to do.</p>
        <div class="chips">${[['kingsideAttack', 'Attack the king'], ['sacrifice', 'Sacrifices'], ['exposedKing', 'Exposed king'], ['defensiveMove', 'Defend'], ['quietMove', 'Quiet moves'], ['intermezzo', 'In-between moves'], ['middlegame', 'Any middlegame'], ['mateIn3', 'Calculate: mate in 3']].map(([t, l]) => `<a class="chip" href="#/puzzles/theme/${t}">${esc(l)}</a>`).join('')}
          <a class="chip" href="#/puzzles/blind">Blindfold calculation</a></div></div>
    </div></section>
    <section class="section"><div class="section-head"><h2>Strategy lessons</h2></div><div class="chips">${strat.map(l => `<a class="chip" href="#/learn/${l.id}">${esc(l.title)}</a>`).join('')}</div></section>`;
  const boards = [...root.querySelectorAll('.eg-mini')].map(el => miniBoard(el, el.dataset.fen));
  return () => boards.forEach(b => b.destroy());
}

function structure(root, st) {
  const fen = fenOf(st);
  let level = suggestedLevel();
  root.className = 'page';
  root.innerHTML = `${back('#/middlegame', 'Middlegame')}
    <header class="page-head"><div><div class="eyebrow">Pawn structure</div><h1>${esc(st.name)}</h1><p class="muted">${esc(st.summary)}</p></div></header>
    <div class="lesson-grid"><div>
      <div class="cards cards-2">
        <div class="card"><h3><span class="tag w">White</span> plans</h3><ul class="ideas" style="margin-top:10px">${st.white.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="card"><h3><span class="tag b">Black</span> plans</h3><ul class="ideas" style="margin-top:10px">${st.black.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>
      <section class="section card"><h3>Play it out</h3><p class="muted small" style="margin:4px 0 12px">Play the position against the bot and try to carry out the plan for your side. Then review the game to see where the plan went right or wrong.</p>
        <label class="field"><span>Bot: level <b id="lv">${level}</b> · about <b id="lve">${LEVELS[level].elo}</b></span><input type="range" min="1" max="10" value="${level}" id="lvl"></label>
        <div class="btn-row" style="margin-top:12px"><button class="btn primary" data-c="w">${icon('play')}Play White</button><button class="btn primary" data-c="b">${icon('play')}Play Black</button>
          <a class="btn" href="#/analysis/fen/${encodeURIComponent(fen)}">${icon('analysis')}Analyse</a></div></section>
      <p class="small faint" style="margin-top:14px">Reached by: ${esc(st.moves.split(' ').map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.` : '') + m).join(' '))}</p>
    </div><aside class="lesson-board"><div id="st-board"></div></aside></div>`;
  const cg = miniBoard(root.querySelector('#st-board'), fen, { coords: true });
  root.querySelector('#lvl').oninput = e => { level = +e.target.value; root.querySelector('#lv').textContent = level; root.querySelector('#lve').textContent = LEVELS[level].elo; };
  root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => startGame({ fen, you: b.dataset.c, level, structure: st.id, pre: st.moves.split(' ') }));
  return () => cg.destroy();
}

async function convert(root) {
  const all = await getPuzzles();
  // Winning but not mating: a puzzle tagged "crushing", played to its end, leaves the solver clearly ahead.
  const pool = all.filter(p => p.themes.includes('crushing') && !p.themes.includes('mate') && p.rating < S.puzzle.rating + 400);
  let level = Math.max(6, suggestedLevel() + 2);
  const pickOne = () => {
    const p = pick(pool);
    const c = new Chess(p.fen);
    for (const u of p.moves) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    return { fen: c.fen(), you: new Chess(p.fen).turn() === 'w' ? 'b' : 'w', p };
  };
  let cur = pickOne();
  root.className = 'page';
  const draw = () => {
    root.innerHTML = `${back('#/middlegame', 'Middlegame')}
      <header class="page-head"><div><div class="eyebrow">Technique</div><h1>Convert the advantage</h1>
      <p class="muted">This position comes right after a tactic from a real game: you (${cur.you === 'w' ? 'White' : 'Black'}) are clearly winning. Win it against the bot. It resigns when the position is hopeless for it.</p></div></header>
      <div class="lesson-grid"><div class="card">
        <h3>How to win won positions</h3><ul class="ideas" style="margin-top:10px"><li>Trade pieces, not pawns. Every trade makes your extra material count for more.</li>
        <li>Before every move, check your opponent's checks and captures: the only way to lose now is a blunder.</li><li>Do not rush. Improve your worst piece, take away counterplay, then push.</li>
        <li>Go for simple wins over pretty ones.</li></ul>
        <label class="field" style="margin-top:16px"><span>Bot: level <b id="lv">${level}</b> · about <b id="lve">${LEVELS[level].elo}</b></span><input type="range" min="1" max="10" value="${level}" id="lvl"></label>
        <div class="btn-row" style="margin-top:12px"><button class="btn primary" id="go">${icon('play')}Play it</button><button class="btn" id="another">${icon('repeat')}Another position</button></div>
        <p class="small faint" style="margin-top:12px">${S.convert.tries ? `${S.convert.wins} of ${S.convert.tries} converted so far.` : ''}</p>
      </div><aside class="lesson-board"><div id="cv-board"></div></aside></div>`;
    const cg = miniBoard(root.querySelector('#cv-board'), cur.fen, { orientation: cgColor(cur.you), coords: true });
    root.querySelector('#lvl').oninput = e => { level = +e.target.value; root.querySelector('#lv').textContent = level; root.querySelector('#lve').textContent = LEVELS[level].elo; };
    root.querySelector('#another').onclick = () => { cg.destroy(); cur = pickOne(); draw(); };
    root.querySelector('#go').onclick = () => { S.convert.tries++; startGame({ fen: cur.fen, you: cur.you, level, convert: true }); };
  };
  draw();
}
