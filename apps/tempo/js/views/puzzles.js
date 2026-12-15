// Puzzles: rated, by theme, rush, streak, blindfold, review of misses, and mistakes from your own games.
import { S, save, bump } from '../store.js';
import { createBoard, cgColor, arrow, circle, parseUci, Chess } from '../board.js';
import { getPuzzles, THEMES, THEME_GROUPS, themeName, glicko, grade, isDue } from '../data.js';
import { boardPage, keys, back } from '../ui.js';
import { esc, icon, pct, pick, shuffle, fmtClock, plural, clamp, sleep, toast } from '../util.js';
import { sound } from '../sound.js';
import { engine, scoreCp } from '../engine.js';
import { refreshNav } from '../app.js';

const MODES = {
  rated: { title: 'Rated puzzles', sub: 'Puzzles at your level. Your rating goes up when you solve them first time.' },
  theme: { title: 'Theme', sub: '' },
  rush: { title: 'Puzzle rush', sub: 'Solve as many as you can before time runs out. Three misses and it is over.' },
  streak: { title: 'Streak', sub: 'Puzzles get harder each time. One miss ends the run.' },
  blind: { title: 'Blindfold puzzles', sub: 'Study the position, then the pieces disappear. Solve it in your head.' },
  review: { title: 'Review misses', sub: 'Puzzles you got wrong, coming back on a spaced schedule until you know them.' },
  mine: { title: 'Mistakes from your games', sub: 'Positions where you went wrong in your own games. Find the move you missed.' },
};

export async function render(root, [mode, arg]) {
  if (!mode) return hub(root);
  if (!MODES[mode]) { location.hash = '#/puzzles'; return; }
  const all = await getPuzzles();
  return session(root, mode, arg, all);
}

// ---------- hub ----------
async function hub(root) {
  const all = await getPuzzles();
  const P = S.puzzle;
  const due = Object.entries(P.misses).filter(([, c]) => isDue(c)).length;
  const mine = Object.values(S.mistakes).filter(isDue).length;
  const tStats = t => P.themes[t] || { n: 0, ok: 0 };
  const count = {};
  for (const p of all) for (const t of p.themes) count[t] = (count[t] || 0) + 1;
  root.className = 'page';
  root.innerHTML = `
    <header class="page-head"><div><div class="eyebrow">Tactics</div><h1>Puzzles</h1>
      <p class="muted">${all.length.toLocaleString()} puzzles from real games, rated 400 to 3000. Your puzzle rating is <b>${Math.round(P.rating)}</b>${P.rd > 150 ? ' (still settling in)' : ''}.</p></div></header>
    <div class="cards cards-3">
      <a class="card mode-card hero" href="#/puzzles/rated">${icon('target')}<h3>Rated</h3><p>Puzzles near ${Math.round(P.rating)}. The main way to train.</p><span class="go">Start</span></a>
      <a class="card mode-card" href="#/puzzles/rush">${icon('bolt')}<h3>Puzzle rush</h3><p>Three minutes, three lives. Best: <b>${P.rush.best}</b></p><span class="go">Start</span></a>
      <a class="card mode-card" href="#/puzzles/streak">${icon('fire')}<h3>Streak</h3><p>Harder and harder until you miss. Best: <b>${P.streakBest}</b></p><span class="go">Start</span></a>
      <a class="card mode-card" href="#/puzzles/blind">${icon('eye')}<h3>Blindfold</h3><p>The pieces vanish after ${S.settings.blindPeek} s. Trains calculation. Best run: <b>${P.blindBest}</b></p><span class="go">Start</span></a>
      <a class="card mode-card ${due ? '' : 'dim'}" href="#/puzzles/review">${icon('repeat')}<h3>Review misses</h3><p>${due ? `<b>${due}</b> due now` : 'Nothing due. Misses come back here.'}</p><span class="go">${due ? 'Review' : 'Open'}</span></a>
      <a class="card mode-card ${mine ? '' : 'dim'}" href="#/puzzles/mine">${icon('games')}<h3>Your game mistakes</h3><p>${mine ? `<b>${mine}</b> due now` : 'Import or play games, then review them to fill this.'}</p><span class="go">${mine ? 'Train' : 'Open'}</span></a>
    </div>
    <section class="section"><div class="section-head"><h2>Train a theme</h2><p class="muted small">Your success rate shows on each theme once you have tried it.</p></div>
      ${THEME_GROUPS.map(([g, ts]) => `<h4 class="group-title">${g}</h4><div class="chips">${ts.filter(t => count[t]).map(t => {
        const s = tStats(t);
        const rate = s.n ? pct(s.ok, s.n) : null;
        return `<a class="chip theme-chip" href="#/puzzles/theme/${t}" title="${count[t]} puzzles">${esc(themeName(t))}${rate != null ? `<span class="chip-rate ${rate >= 70 ? 'good' : rate < 50 ? 'bad' : ''}">${rate}%</span>` : ''}</a>`;
      }).join('')}</div>`).join('')}
    </section>`;
}

// ---------- a session of puzzles ----------
function session(root, mode, arg, all) {
  const P = S.puzzle;
  const isMine = mode === 'mine';
  const title = mode === 'theme' ? themeName(arg) : MODES[mode].title;
  const { host, side } = boardPage(root, {
    side: `${back('#/puzzles', 'Puzzles')}
      <div class="panel">
        <div class="panel-head"><h2>${esc(title)}</h2>${mode === 'theme' ? '' : `<p class="muted small">${MODES[mode].sub}</p>`}</div>
        <div class="pz-top" id="pz-top"></div>
        <div class="pz-status" id="pz-status"></div>
        <div class="pz-actions" id="pz-actions"></div>
      </div>
      <div class="panel" id="pz-meta"></div>
      <div class="panel subtle" id="pz-session"></div>`,
  });
  const $ = s => side.querySelector(s);
  const board = createBoard(host, { user: null });
  board.onMove = onUserMove;

  let cur = null, step = 0, failed = false, hinted = 0, done = false, timers = [], solvedRun = 0, lives = 3, startedAt = 0;
  const sess = { solved: 0, failed: 0, ratingStart: P.rating, history: [] };
  let rushEnd = 0, rushTimer = null, peekTimer = null, ended = false;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };

  // ----- choosing puzzles -----
  const seen = id => P.seen[id];
  function nearRating(list, target, spread = 90) {
    for (let w = spread; w < 3000; w *= 1.6) {
      const c = list.filter(p => Math.abs(p.rating - target) <= w && !seen(p.id));
      if (c.length >= 3 || w > 1500) return c.length ? pick(c) : null;
    }
    return null;
  }
  function next() {
    const target = P.rating;
    if (mode === 'rated') return nearRating(all, target) || pick(all);
    if (mode === 'theme') { const l = all.filter(p => p.themes.includes(arg)); return nearRating(l, target, 150) || pick(l); }
    if (mode === 'rush') return nearRating(all, 600 + sess.solved * 70, 60) || pick(all);
    if (mode === 'streak') return nearRating(all, 700 + solvedRun * 55, 50) || pick(all);
    if (mode === 'blind') {
      const short = all.filter(p => p.moves.length <= 4 + 2 * Math.min(2, Math.floor(solvedRun / 4)));
      return nearRating(short, Math.min(target, 600 + solvedRun * 60), 120) || pick(short);
    }
    if (mode === 'review') {
      const ids = Object.entries(P.misses).filter(([, c]) => isDue(c)).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
      const p = ids.length && all.find(x => x.id === ids[0]);
      return p || null;
    }
    if (isMine) {
      const due = Object.entries(S.mistakes).filter(([, c]) => isDue(c)).sort((a, b) => (a[1].due || 0) - (b[1].due || 0));
      if (!due.length) return null;
      const [id, c] = due[0];
      return { id, mine: c, fen: c.fen, moves: [c.best], rating: null, themes: [] };
    }
  }

  // ----- playing a puzzle -----
  function load(p) {
    clearTimers();
    cur = p; step = 0; failed = false; hinted = 0; done = false; startedAt = Date.now();
    board.blind(false);
    board.setDests(mode !== 'blind');
    board.shapes([]); board.clearDrawn();
    if (!p) { emptyState(); return; }
    if (isMine) {
      board.load(p.fen, p.mine.lastUci);
      board.orient(cgColor(board.turn));
      board.setUser(board.turn);
      status('turn');
      renderMeta();
      return;
    }
    board.load(p.fen);
    // Lichess puzzles start one move early: the opponent's move is played first.
    const userColor = board.turn === 'w' ? 'b' : 'w';
    board.orient(cgColor(userColor));
    board.setUser(null);
    status('watch');
    renderMeta();
    later(() => {
      board.play(p.moves[0]);
      step = 1;
      board.setUser(userColor);
      status('turn');
      if (mode === 'blind') startBlind();
    }, 550);
  }

  function startBlind() {
    let left = S.settings.blindPeek;
    const tick = () => {
      if (done || ended) return;
      if (left <= 0) { board.blind(true); status('turn'); return; }
      $('#pz-status').querySelector('.peek-count')?.replaceChildren(String(left));
      left--; peekTimer = later(tick, 1000);
    };
    status('peek');
    tick();
  }

  async function onUserMove(mv) {
    if (done || !cur) return;
    const uci = mv.from + mv.to + (mv.promotion || '');
    if (isMine) return judgeMine(mv, uci);
    const want = cur.moves[step];
    const mateAlt = board.chess.isCheckmate();
    if (uci === want || mateAlt) {
      step++;
      board.badge(mv.to, 'good');
      if (step >= cur.moves.length || mateAlt) return finish(true);
      sound('click');
      board.setUser(null);
      status('good');
      later(() => {
        board.play(cur.moves[step]);
        step++;
        board.setUser(cgColor(board.turn)[0]);
        if (mode === 'blind') board.blind(true);
        status('turn');
      }, 380);
    } else {
      board.badge(mv.to, 'bad');
      board.flash('bad');
      sound('bad');
      board.setUser(null);
      const first = !failed;
      failed = true;
      if (first && ['rated', 'theme', 'review', 'blind'].includes(mode)) record(false);
      if (mode === 'rush') { lives--; sess.failed++; sess.history.push({ id: cur.id, ok: false, rating: cur.rating }); renderSession(); if (lives <= 0) return endRun(); later(() => load(next()), 700); return; }
      if (mode === 'streak' || mode === 'blind') { sess.failed++; sess.history.push({ id: cur.id, ok: false, rating: cur.rating }); return endRun(cur); }
      status('wrong');
      later(() => { board.undo(); board.setUser(cgColor(board.turn)[0]); if (mode === 'blind') board.blind(true); }, 650);
    }
  }

  async function judgeMine(mv, uci) {
    const c = cur.mine;
    board.setUser(null);
    if (uci === c.best || board.chess.isCheckmate()) return finishMine(true, 'best');
    status('checking');
    const r = await engine('main').analyse(board.fen, { depth: 13 }).promise;
    if (done || !r) return;
    const side = c.fen.split(' ')[1] === 'w' ? 1 : -1;
    const got = side * scoreCp(r.lines[0]);
    const loss = (c.bestCp ?? got) - got;
    if (loss <= 40) return finishMine(true, 'alt');
    board.badge(mv.to, 'bad'); board.flash('bad'); sound('bad');
    failed = true;
    status('wrong-mine');
    later(() => { board.undo(); board.setUser(board.turn); }, 700);
  }
  function finishMine(ok, how) {
    done = true;
    const c = cur.mine;
    grade(c, ok && !failed && !hinted);
    sess[ok && !failed ? 'solved' : 'failed']++;
    bump('mistakes');
    save();
    board.badge(board.chess.history({ verbose: true }).slice(-1)[0]?.to, 'good');
    board.flash('good'); sound('good');
    board.shapes([arrow(c.best, 'green')]);
    status(how === 'alt' ? 'mine-alt' : 'solved');
    renderSession();
  }

  function finish(ok) {
    done = true;
    board.setUser(null);
    board.blind(false);
    board.flash('good');
    sound('good');
    if (!failed) record(true);
    sess.history.push({ id: cur.id, ok: !failed, rating: cur.rating });
    if (!failed) { sess.solved++; solvedRun++; } else sess.failed++;
    renderSession();
    status(failed ? 'solved-after' : 'solved');
    renderMeta(true);
    if (mode === 'rush' && !ended) later(() => load(next()), 350);
    else if ((mode === 'streak' || mode === 'blind') && !failed) later(() => load(next()), 900);
    else if (mode === 'review' && !ended) later(() => {}, 0);
  }

  function record(ok) {
    if (!cur || cur.recorded) return;
    cur.recorded = true;
    const clean = ok && !hinted;
    P.seen[cur.id] = { t: Date.now(), ok: clean };
    for (const t of cur.themes) { const s = P.themes[t] ||= { n: 0, ok: 0 }; s.n++; if (clean) s.ok++; }
    if (mode === 'rated' || mode === 'theme') {
      const before = P.rating;
      if (!P.hist.length) P.hist.push([Date.now() - 1, Math.round(before)]); // the starting point of the rating chart
      Object.assign(P, glicko(P, cur.rating, clean ? 1 : 0, 75));
      P.hist.push([Date.now(), Math.round(P.rating)]);
      if (P.hist.length > 4000) P.hist.splice(0, P.hist.length - 4000);
      cur.delta = Math.round(P.rating - before);
    }
    if (!clean) P.misses[cur.id] = grade(P.misses[cur.id] || {}, false);
    else if (P.misses[cur.id]) { grade(P.misses[cur.id], true); if (P.misses[cur.id].box >= 4) delete P.misses[cur.id]; }
    bump('puzzles');
    save();
    refreshNav();
  }

  function hint() {
    if (done || !cur || step >= cur.moves.length) return;
    hinted++;
    if (!failed && ['rated', 'theme', 'review'].includes(mode)) { failed = true; record(false); }
    const m = isMine ? cur.mine.best : cur.moves[step];
    if (hinted === 1) board.shapes([circle(m.slice(0, 2), 'green')]);
    else board.shapes([arrow(m, 'green')]);
    status('hint');
  }

  async function solution() {
    if (done || !cur) return;
    if (!failed) { failed = true; if (!isMine) record(false); }
    board.setUser(null);
    board.blind(false);
    if (isMine) { finishMine(false); return; }
    done = true;
    status('showing');
    while (step < cur.moves.length && cur) {
      const u = cur.moves[step];
      board.shapes([arrow(u, 'blue')]);
      await sleep(450);
      if (!cur || ended) return;
      board.play(u);
      step++;
      await sleep(550);
    }
    board.shapes([]);
    sess.failed++;
    sess.history.push({ id: cur.id, ok: false, rating: cur.rating });
    renderSession();
    status('shown');
    renderMeta(true);
  }

  function retry() { const p = cur; if (p) { delete p.recorded; load({ ...p }); failed = true; } }

  // ----- runs (rush, streak, blindfold) -----
  function startRush(mins) {
    rushEnd = Date.now() + mins * 60000;
    lives = 3; ended = false;
    const tick = () => {
      const left = rushEnd - Date.now();
      const el = $('#rush-clock');
      if (el) { el.textContent = fmtClock(left); el.classList.toggle('low', left < 20000); }
      if (left <= 0) return endRun();
      rushTimer = setTimeout(tick, 200);
    };
    tick();
    load(next());
  }
  function endRun(missed) {
    if (ended) return;
    ended = true; done = true;
    clearTimeout(rushTimer);
    board.setUser(null);
    board.blind(false);
    let best = false;
    if (mode === 'rush') {
      P.rush.runs.push([Date.now(), sess.solved]);
      if (sess.solved > P.rush.best) { P.rush.best = sess.solved; best = true; }
    } else if (mode === 'streak') { if (solvedRun > P.streakBest) { P.streakBest = solvedRun; best = true; } }
    else if (mode === 'blind') { if (solvedRun > P.blindBest) { P.blindBest = solvedRun; best = true; } }
    save();
    sound(best ? 'win' : 'lose');
    if (missed && missed.moves) {
      // Show what the missed puzzle wanted.
      board.load(missed.fen);
      board.play(missed.moves[0], { quiet: true });
      board.shapes([arrow(missed.moves[1], 'green')]);
    }
    const score = mode === 'rush' ? sess.solved : solvedRun;
    $('#pz-status').innerHTML = `<div class="run-over"><div class="big-num">${score}</div><p>${mode === 'rush' ? 'puzzles solved' : 'in a row'}${best ? ' · <b class="good">new best</b>' : ''}</p>
      ${missed ? '<p class="muted small">The arrow shows the move you missed.</p>' : ''}</div>`;
    $('#pz-actions').innerHTML = `<button class="btn primary" data-a="again">${icon('repeat')}Play again</button><a class="btn" href="#/puzzles">All puzzle modes</a>`;
    $('#pz-actions [data-a=again]').onclick = () => dispatchEvent(new HashChangeEvent('hashchange'));
  }

  // ----- panel -----
  function status(kind) {
    const youW = board.orientation === 'white';
    const side = `<span class="turn-chip ${youW ? 'w' : 'b'}"></span>`;
    const st = $('#pz-status'), act = $('#pz-actions');
    const msgs = {
      watch: `<div class="st">Watch your opponent's move...</div>`,
      peek: `<div class="st">${side}<div><b>Memorise the position</b><p>The pieces disappear in <span class="peek-count">${S.settings.blindPeek}</span> s.</p></div></div>`,
      turn: `<div class="st">${side}<div><b>Your turn</b><p>Find the best move for ${youW ? 'White' : 'Black'}.${mode === 'blind' && board.el.classList.contains('blind') ? ' Click a square to pick up its piece, then click where it goes.' : ''}${isMine ? ` In the game you played <b>${esc(cur.mine.san)}</b>.` : ''}</p></div></div>`,
      good: `<div class="st good">${icon('check')}<div><b>Best move</b><p>Keep going.</p></div></div>`,
      wrong: `<div class="st bad">${icon('x')}<div><b>That's not it</b><p>Try something else.</p></div></div>`,
      'wrong-mine': `<div class="st bad">${icon('x')}<div><b>Not good enough</b><p>There is a clearly better move. Try again.</p></div></div>`,
      checking: `<div class="st">${icon('clock')}<div><b>Checking your move...</b></div></div>`,
      hint: `<div class="st">${icon('hint')}<div><b>Hint</b><p>${hinted === 1 ? 'Move the highlighted piece.' : 'Play the arrow.'}</p></div></div>`,
      solved: `<div class="st good">${icon('check')}<div><b>Solved${cur?.delta != null ? ` <span class="delta up">+${cur.delta}</span>` : ''}</b><p>${['streak', 'blind', 'rush'].includes(mode) ? 'Next one coming...' : 'Well done.'}</p></div></div>`,
      'mine-alt': `<div class="st good">${icon('check')}<div><b>Good move</b><p>That works too. The arrow shows the engine's first choice.</p></div></div>`,
      'solved-after': `<div class="st">${icon('check')}<div><b>Solved, not first try</b><p>It will come back for review.${cur?.delta != null ? ` <span class="delta down">${cur.delta}</span>` : ''}</p></div></div>`,
      showing: `<div class="st">Showing the solution...</div>`,
      shown: `<div class="st">${icon('book')}<div><b>Solution shown</b><p>Step through it with the arrows below the board or in Analysis.${cur?.delta != null ? ` <span class="delta down">${cur.delta}</span>` : ''}</p></div></div>`,
    };
    st.innerHTML = msgs[kind] || '';
    const playing = ['turn', 'good', 'wrong', 'hint', 'peek', 'wrong-mine', 'checking'].includes(kind);
    const btn = (a, ic, label, cls = '') => `<button class="btn ${cls}" data-a="${a}">${icon(ic)}${label}</button>`;
    let html = '';
    if (mode === 'rush' || ((mode === 'streak' || mode === 'blind') && !done)) html = (mode === 'blind' && board.el.classList.contains('blind') && !done) ? btn('peek', 'eye', 'Peek (ends the run)') : '';
    else if (playing) html = (S.settings.hints ? btn('hint', 'hint', 'Hint') : '') + btn('solution', 'book', isMine ? 'Show best move' : 'Solution');
    else if (done) html = btn('next', 'fwd', 'Next puzzle', 'primary') + btn('retry', 'repeat', 'Try again') + `<a class="btn" href="#/analysis/fen/${encodeURIComponent(cur.fen)}">${icon('analysis')}Analyse</a>`;
    act.innerHTML = html;
    act.querySelectorAll('[data-a]').forEach(b => b.onclick = () => ({ hint, solution, next: () => load(next()), retry, peek: () => { board.blind(false); endRun(cur); } })[b.dataset.a]());
  }

  function renderMeta(reveal = false) {
    const m = $('#pz-meta');
    if (!cur) { m.innerHTML = ''; return; }
    if (isMine) {
      const g = S.games.find(x => x.id === cur.mine.gameId);
      m.innerHTML = `<div class="kv"><span>From</span><b>${g ? esc(`${g.white} vs ${g.black}`) : 'one of your games'}</b></div>
        <div class="kv"><span>Move</span><b>${Math.floor(cur.mine.ply / 2) + 1}${cur.mine.ply % 2 ? '...' : '.'} ${esc(cur.mine.san)}</b></div>
        <div class="kv"><span>Reviewed</span><b>${plural(cur.mine.n || 0, 'time')}</b></div>
        ${g ? `<a class="btn small" href="#/analysis/game/${g.id}/${cur.mine.ply}">${icon('analysis')}Open the game here</a>` : ''}`;
      return;
    }
    const themes = (reveal || done) ? cur.themes.filter(t => THEMES[t] && !['crushing', 'advantage', 'equality', 'mate'].includes(t)) : [];
    m.innerHTML = `<div class="kv"><span>Puzzle rating</span><b>${['rush', 'streak', 'blind'].includes(mode) && !done ? 'hidden' : cur.rating}</b></div>
      <div class="kv"><span>Themes</span><b>${themes.length ? themes.map(t => `<a href="#/puzzles/theme/${t}">${esc(themeName(t))}</a>`).join(', ') : '<span class="faint">shown after solving</span>'}</b></div>`;
  }

  function renderSession() {
    const el = $('#pz-session');
    const dots = sess.history.slice(-30).map(h => `<i class="dot ${h.ok ? 'ok' : 'no'}" title="${h.rating || ''}"></i>`).join('');
    const rd = Math.round(P.rating - sess.ratingStart);
    el.innerHTML = `<div class="sess-row"><span><b>${sess.solved}</b> solved</span><span><b>${sess.failed}</b> missed</span>
      ${mode === 'rated' || mode === 'theme' ? `<span>Rating <b>${Math.round(P.rating)}</b> <span class="delta ${rd >= 0 ? 'up' : 'down'}">${rd >= 0 ? '+' : ''}${rd}</span></span>` : ''}
      ${mode === 'rush' ? `<span>Lives <b>${'●'.repeat(Math.max(0, lives))}${'○'.repeat(3 - Math.max(0, lives))}</b></span>` : ''}
      ${mode === 'streak' || mode === 'blind' ? `<span>Run <b>${solvedRun}</b></span>` : ''}</div><div class="dots">${dots}</div>`;
  }

  function emptyState() {
    $('#pz-status').innerHTML = `<div class="st">${icon('check')}<div><b>All done</b><p>${isMine ? 'No mistakes from your games are due. Review more games in My games, or come back tomorrow.' : 'Nothing is due for review right now. Misses come back here on a schedule.'}</p></div></div>`;
    $('#pz-actions').innerHTML = `<a class="btn primary" href="#/puzzles/rated">Rated puzzles</a>`;
    $('#pz-meta').innerHTML = '';
  }

  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  if (window.tempo) window.tempo.pz = () => ({ cur, step, done, mode });
  // ----- start -----
  if (mode === 'rush') {
    $('#pz-top').innerHTML = `<div class="rush-clock" id="rush-clock">3:00</div>`;
    $('#pz-status').innerHTML = `<p class="muted">Puzzles start easy and get harder. A wrong move costs a life and skips to the next puzzle.</p>`;
    $('#pz-actions').innerHTML = `<button class="btn primary" data-m="3">${icon('bolt')}3 minutes</button><button class="btn" data-m="5">5 minutes</button>`;
    $('#pz-actions').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { $('#rush-clock').textContent = fmtClock(+b.dataset.m * 60000); startRush(+b.dataset.m); });
  } else load(next());
  renderSession();

  const unkey = keys({
    Enter: () => done && !ended && load(next()), ' ': () => done && !ended && load(next()),
    h: hint, f: () => board.flip(),
  });
  return () => { ended = true; clearTimers(); clearTimeout(rushTimer); unkey(); board.destroy(); cur = null; };
}
