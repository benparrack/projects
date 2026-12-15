// Endgames: must-know positions played against Stockfish at full strength, with the technique explained.
// Stars for winning within par, new random positions for the basic mates, and a mirrored version to play as Black.
import { S, save, bump } from '../store.js';
import { createBoard, cgColor, arrow, mirrorFen, uciOf, Chess } from '../board.js';
import { GROUPS, DRILLS, randomMate } from '../../content/endgames.js';
import { boardPage, keys, back, miniBoard } from '../ui.js';
import { esc, icon, stars, plural, sleep, toast } from '../util.js';
import { engine, scoreCp } from '../engine.js';
import { sound } from '../sound.js';

const starsFor = (d, moves) => !d.par ? 3 : moves <= d.par ? 3 : moves <= Math.ceil(d.par * 1.5) ? 2 : 1;
const goalText = d => d.goal === 'mate' ? 'Checkmate.' : d.goal === 'promote' ? 'Make a new queen and keep the win.' : `Hold the draw${d.hold ? ` for ${d.hold} moves` : ''}.`;

export function render(root, [id]) {
  if (id) { const d = DRILLS.find(x => x.id === id); if (d) return drill(root, d); }
  return hub(root);
}

function hub(root) {
  const won = DRILLS.filter(d => S.endgames[d.id]?.wins).length;
  root.className = 'page';
  root.innerHTML = `<header class="page-head"><div><div class="eyebrow">Technique</div><h1>Endgames</h1>
    <p class="muted">${DRILLS.length} positions every player should know, played against Stockfish at full strength, so you have to really know the technique. ${won} of ${DRILLS.length} done.</p></div>
    <label class="check"><input type="checkbox" id="mirror" ${S.settings.egMirror ? 'checked' : ''}> Play the mirrored version (as Black)</label></header>
    ${GROUPS.map(g => `<section class="section"><div class="section-head"><h2>${esc(g.name)}</h2><p class="muted small">${esc(g.blurb)}</p></div>
      <div class="cards cards-4">${DRILLS.filter(d => d.group === g.id).map(d => {
        const r = S.endgames[d.id];
        return `<a class="card course-card" href="#/endgames/${d.id}"><div class="eg-mini" data-fen="${esc(S.settings.egMirror ? mirrorFen(d.fen) : d.fen)}" data-or="${(S.settings.egMirror ? mirrorFen(d.fen) : d.fen).split(' ')[1]}"></div>
          <div class="head"><h3>${esc(d.name)}</h3></div>
          <div class="course-meta"><span>${goalText(d)}</span><span>${r?.wins ? stars(r.stars || 1) : r?.tries ? `${plural(r.tries, 'try', 'tries')}` : d.advanced ? 'advanced' : 'new'}</span></div></a>`;
      }).join('')}</div></section>`).join('')}`;
  const boards = [...root.querySelectorAll('.eg-mini')].map(el => miniBoard(el, el.dataset.fen, { orientation: cgColor(el.dataset.or) }));
  root.querySelector('#mirror').onchange = e => { S.settings.egMirror = e.target.checked; save(); hub(root); };
  return () => boards.forEach(b => b.destroy());
}

function drill(root, d) {
  const mirrored = !!S.settings.egMirror;
  let fen0 = mirrored ? mirrorFen(d.fen) : d.fen, official = true;
  const you = fen0.split(' ')[1];
  const { host, side } = boardPage(root, {
    side: `${back('#/endgames', 'Endgames')}
      <div class="panel"><div class="panel-head"><div class="eyebrow">${esc(GROUPS.find(g => g.id === d.group).name)}${mirrored ? ' · mirrored' : ''}</div><h2>${esc(d.name)}</h2></div>
        <div class="kv"><span>Goal</span><b>${goalText(d)}</b></div>
        ${d.par ? `<div class="kv"><span>Three stars</span><b>${d.par} moves or fewer</b></div>` : ''}
        <div id="eg-status"></div><div class="btn-row" id="eg-btns"></div></div>
      <div class="panel"><h3>The technique</h3><p class="lesson-text">${esc(d.lesson)}</p><ol class="ideas">${d.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        ${mirrored ? '<p class="small faint">Mirrored: squares in the text are flipped top to bottom.</p>' : ''}</div>
      <div class="panel subtle small muted" id="eg-rec"></div>`,
  });
  const $ = s => root.querySelector(s);
  const board = createBoard(host, { fen: fen0, orientation: cgColor(you), user: null });
  board.onMove = onMove;
  let moves = 0, over = false, thinking = false, alive = true, demo = false, startedAt = Date.now();
  const rec = () => (S.endgames[d.id] ||= { tries: 0, wins: 0, best: null, stars: 0 });

  function restart(newFen) {
    if (newFen) { fen0 = newFen; official = false; }
    board.load(fen0);
    moves = 0; over = false; demo = false; startedAt = Date.now();
    board.shapes([]);
    board.setUser(you);
    status(`<div class="st"><span class="turn-chip ${you}"></span><div><b>Your move</b><p>${goalText(d)}</p></div></div>`);
    buttons();
    record();
  }
  function buttons() {
    $('#eg-btns').innerHTML = `<button class="btn" data-a="restart">${icon('repeat')}Restart</button>
      ${d.random ? `<button class="btn" data-a="random">${icon('bolt')}New position</button>` : ''}
      <button class="btn" data-a="hint">${icon('hint')}Hint</button><button class="btn" data-a="demo">${icon('play')}Show me</button>`;
    $('#eg-btns').querySelectorAll('[data-a]').forEach(b => b.onclick = {
      restart: () => restart(official ? null : fen0), random: () => { const f = randomMate(d.random, Chess); restart(mirrored ? mirrorFen(f) : f); }, hint, demo: showMe,
    }[b.dataset.a]);
  }
  const status = html => { $('#eg-status').innerHTML = html; };
  function record() {
    const r = S.endgames[d.id];
    $('#eg-rec').innerHTML = r ? `${plural(r.tries || 0, 'try', 'tries')} · ${plural(r.wins || 0, 'success', 'successes')}${r.best ? ` · best ${r.best} moves` : ''} ${r.stars ? stars(r.stars) : ''}` : 'Not tried yet.';
  }

  async function onMove(mv) {
    if (over) return;
    if (moves === 0 && !demo) { rec().tries++; save(); }
    moves++;
    board.setUser(null);
    board.shapes([]);
    if (await check(true)) return;
    await opponent();
  }
  async function opponent() {
    thinking = true;
    status(`<div class="st">${icon('clock')}<div><b>Stockfish is thinking...</b><p>Moves played: ${moves}</p></div></div>`);
    const r = await engine('main').analyse(board.fen, { movetime: 650, depth: 30 }).promise;
    thinking = false;
    if (!alive || over || !r?.best) return;
    await sleep(150);
    board.play(r.best);
    // The engine's own evaluation tells us if the goal has slipped away.
    if (await check(false, r)) return;
    if (demo) { await sleep(700); return demoStep(); }
    board.setUser(you);
    status(`<div class="st"><span class="turn-chip ${you}"></span><div><b>Your move</b><p>Moves played: ${moves}${d.goal === 'draw' && d.hold ? ` of ${d.hold}` : ''}</p></div></div>`);
  }

  // Did the drill just end? yourMove: whether you just moved.
  async function check(yourMove, r) {
    const c = board.chess;
    const sgn = you === 'w' ? 1 : -1;
    if (c.isCheckmate()) return c.turn() === you ? fail('You were checkmated.') : (d.goal === 'mate' || d.goal === 'promote' ? win('Checkmate!') : win('Checkmate, even better than a draw!'));
    if (c.isDraw() || c.isStalemate()) {
      const why = c.isStalemate() ? 'Stalemate' : c.isInsufficientMaterial() ? 'Not enough material to mate' : c.isThreefoldRepetition() ? 'Threefold repetition' : 'The 50-move rule';
      return d.goal === 'draw' ? win(`${why}: draw. Held!`) : fail(`${why}. It is a draw.`);
    }
    const last = c.history({ verbose: true }).slice(-1)[0];
    if (d.goal === 'promote' && yourMove && last?.promotion) {
      const e = await engine('main').analyse(board.fen, { depth: 14 }).promise;
      if (!alive) return true;
      return sgn * scoreCp(e?.lines[0]) >= 400 ? win('Promoted, and the win is safe.') : fail('You promoted, but the new queen can be won back. Look for a safer way.');
    }
    if (d.goal === 'draw') {
      if (!yourMove && last?.promotion && last.color !== you) return fail('Your opponent made a new queen.');
      if (r && sgn * scoreCp(r.lines[0]) < -600) return fail('The position is now lost: Stockfish found a winning plan.');
      if (yourMove && d.hold && moves >= d.hold) {
        const e = await engine('main').analyse(board.fen, { depth: 16 }).promise;
        if (!alive) return true;
        return sgn * scoreCp(e?.lines[0]) > -200 ? win(`You held for ${d.hold} moves. Draw.`) : fail('You lasted, but the position is lost.');
      }
    }
    if ((d.goal === 'mate' || d.goal === 'promote') && moves >= 75) return fail('Too many moves: the 50-move rule would have saved your opponent.');
    // A win goal that slipped: no longer winning at all. Against a bare king the engine's numbers vary too much
    // without tablebases (two bishops, bishop and knight), and losing a piece there ends in a detected draw anyway.
    const bare = !c.board().flat().some(p => p && p.color !== you && p.type !== 'k');
    if ((d.goal === 'mate' || d.goal === 'promote') && !bare && r && sgn * scoreCp(r.lines[0]) < 150 && moves > 2) return fail('The win has slipped away.');
    return false;
  }

  function win(msg) {
    over = true;
    board.setUser(null);
    if (demo) { status(`<div class="st good">${icon('check')}<div><b>${esc(msg)}</b><p>That is the technique. Now you try.</p></div></div>`); return true; }
    const s = starsFor(d, moves);
    const r = rec();
    r.wins++; r.last = Date.now();
    if (official) { r.best = r.best ? Math.min(r.best, moves) : moves; r.stars = Math.max(r.stars || 0, d.goal === 'draw' ? 3 : s); }
    bump('endgames');
    save();
    sound('win');
    board.flash('good');
    status(`<div class="st good">${icon('check')}<div><b>${esc(msg)}</b><p>${d.goal === 'draw' ? '' : `${plural(moves, 'move')}. `}${d.goal !== 'draw' && official ? stars(s) : ''}${d.goal !== 'draw' && s < 3 ? ` Three stars needs ${d.par} or fewer.` : ''}</p></div></div>`);
    record();
    return true;
  }
  function fail(msg) {
    over = true;
    board.setUser(null);
    if (!demo) { sound('lose'); board.flash('bad'); }
    status(`<div class="st bad">${icon('x')}<div><b>${esc(msg)}</b><p>Restart and try again, or watch the technique with Show me.</p></div></div>`);
    save();
    record();
    return true;
  }

  async function hint() {
    if (over || thinking || board.turn !== you) return;
    const r = await engine('main').analyse(board.fen, { movetime: 800, depth: 30 }).promise;
    if (r?.best) board.shapes([arrow(r.best, 'green')]);
  }
  async function showMe() {
    if (thinking) return;
    if (over) restart(official ? null : fen0);
    demo = true;
    board.setUser(null);
    status(`<div class="st">${icon('play')}<div><b>Watch</b><p>Stockfish plays your side. Restart to take over.</p></div></div>`);
    demoStep();
  }
  async function demoStep() {
    if (!alive || over || !demo) return;
    const r = await engine('main').analyse(board.fen, { movetime: 700, depth: 30 }).promise;
    if (!alive || !demo || over || !r?.best) return;
    board.shapes([arrow(r.best, 'blue')]);
    await sleep(500);
    if (!alive || !demo) return;
    board.play(r.best);
    board.shapes([]);
    moves++;
    if (await check(true)) return;
    await opponent();
  }

  const unkey = keys({ f: () => board.flip(), r: () => restart(official ? null : fen0), h: hint });
  restart();
  return () => { alive = false; demo = false; unkey(); board.destroy(); };
}
