// Openings: courses for White and Black, learn each line with explanations, then drill from memory on a
// spaced-repetition schedule. Plus a name-the-opening quiz and your own lines.
import { S, save, bump } from '../store.js';
import { createBoard, cgColor, arrow, START, uciOf, Chess } from '../board.js';
import { boardPage, keys, back, miniBoard } from '../ui.js';
import { esc, icon, pct, shuffle, pick, toast, plural, confirmBox, sleep } from '../util.js';
import { grade, isDue, mastered, getOpenings, INTERVALS } from '../data.js';
import { courses, courseById, lineById, courseStats, dueLines, card } from '../rep.js';
import { sound } from '../sound.js';

export async function render(root, [sub, arg]) {
  if (sub === 'course') return course(root, arg);
  if (sub === 'learn') return trainer(root, 'learn', [lineById(arg)].filter(Boolean));
  if (sub === 'drill') {
    const list = arg === 'due' ? dueLines() : arg?.startsWith('line-') ? [lineById(arg.slice(5))].filter(Boolean) : shuffle(courseById(arg)?.lines.filter(l => card(l.id)) || []);
    return trainer(root, 'drill', list, arg);
  }
  if (sub === 'quiz') return quiz(root);
  if (sub === 'build') return builder(root, arg);
  return hub(root);
}

// ---------- hub ----------
function hub(root) {
  const all = courses();
  const due = dueLines().length;
  const cardHtml = c => {
    const s = courseStats(c);
    const on = S.openings.active[c.id];
    return `<a class="card course-card" href="#/openings/course/${c.id}">
      <div class="head"><h3>${esc(c.name)}</h3><span class="tag ${c.side}">${c.side === 'w' ? 'White' : 'Black'}</span></div>
      <div class="small faint">${esc(c.first || '')}</div>
      <p>${esc(c.blurb)}</p>
      <div class="course-meta"><span>${s.learned} of ${s.n} lines learned${s.mastered ? ` · ${s.mastered} mastered` : ''}</span><span>${on ? (s.due ? `<b class="good">${s.due} due</b>` : 'up to date') : 'not started'}</span></div>
      <div class="progress"><i style="width:${pct(s.learned, s.n)}%"></i></div></a>`;
  };
  root.className = 'page';
  root.innerHTML = `
    <header class="page-head"><div><div class="eyebrow">Repertoire</div><h1>Openings</h1>
      <p class="muted">Pick one course for White and one for Black. Learn each line with its ideas, then Tempo brings it back for review just before you would forget it (1, 3, 7, 16, 35 and 90 days).</p></div>
      <div class="row">${due ? `<a class="btn primary" href="#/openings/drill/due">${icon('repeat')}Review ${plural(due, 'line')}</a>` : ''}<a class="btn" href="#/openings/quiz">${icon('target')}Name the opening</a><a class="btn" href="#/openings/build">${icon('plus')}Add your own line</a></div></header>
    <h2>For White</h2><div class="cards cards-3" style="margin:12px 0 30px">${all.filter(c => c.side === 'w' && !c.custom).map(cardHtml).join('')}</div>
    <h2>For Black</h2><div class="cards cards-3" style="margin:12px 0 30px">${all.filter(c => c.side === 'b' && !c.custom).map(cardHtml).join('')}</div>
    ${all.some(c => c.custom) ? `<h2>Your own lines</h2><div class="cards cards-3" style="margin:12px 0 30px">${all.filter(c => c.custom).map(cardHtml).join('')}</div>` : ''}
    <div class="card"><h3>How the training works</h3><ol class="ideas" style="margin-top:8px">
      <li><b>Learn</b> a line: the board plays your opponent's moves, you play yours with an arrow to follow, and each important move is explained.</li>
      <li><b>Drill</b> it from memory: no arrows. A wrong move shows the right one, and the line comes back sooner.</li>
      <li>Lines marked <span class="tag trap">trap</span> show a common trap: how to punish it, or how to avoid it.</li>
      <li>Use <b>Play</b> to start a game against the bot from the end of any line you know.</li></ol></div>`;
}

// ---------- one course ----------
function course(root, id) {
  const c = courseById(id);
  if (!c) { location.hash = '#/openings'; return; }
  const s = courseStats(c);
  const firstNew = c.lines.find(l => !card(l.id));
  root.className = 'page';
  root.innerHTML = `${back('#/openings', 'Openings')}
    <header class="page-head"><div><div class="eyebrow">${c.side === 'w' ? 'White' : 'Black'} · ${esc(c.first || '')}</div><h1>${esc(c.name)}</h1><p class="muted">${esc(c.blurb)}</p></div>
      <div class="row">${firstNew ? `<a class="btn primary" href="#/openings/learn/${firstNew.id}">${icon('book')}Learn next line</a>` : ''}
        ${s.learned ? `<a class="btn ${firstNew ? '' : 'primary'}" href="#/openings/drill/${c.id}">${icon('repeat')}Drill all learned lines</a>` : ''}
        ${c.custom ? `<a class="btn" href="#/openings/build/${c.id}">${icon('plus')}Add a line</a><button class="btn danger" id="del-course">${icon('trash')}Delete</button>` : ''}</div></header>
    <div class="lesson-grid"><div>
      <div class="stat-tiles"><div class="tile"><div class="lbl">Lines</div><div class="val">${s.n}</div></div><div class="tile"><div class="lbl">Learned</div><div class="val">${s.learned}</div></div>
        <div class="tile"><div class="lbl">Mastered</div><div class="val">${s.mastered}</div></div><div class="tile"><div class="lbl">Due now</div><div class="val">${s.due}</div></div></div>
      <section class="section"><h2>Lines</h2><div class="list" style="margin-top:12px">${c.lines.map(l => {
        const k = card(l.id);
        const due = k && isDue(k);
        return `<div class="list-row line-row" data-fen="${esc(endFen(l))}">
          <div class="grow"><div class="title">${esc(l.name)} ${l.trap ? '<span class="tag trap">trap</span>' : ''}</div>
          <div class="meta">${esc(movesText(l))}</div></div>
          ${k ? `<span class="boxes" title="Memory strength">${Array.from({ length: 6 }, (_, i) => `<i class="${i < k.box ? 'on' : ''}"></i>`).join('')}</span>` : ''}
          <span class="small ${due ? 'good' : 'faint'}" style="min-width:74px;text-align:right">${k ? (due ? 'due now' : `in ${Math.max(1, Math.round((k.due - Date.now()) / 864e5))} d`) : 'new'}</span>
          <a class="btn small" href="#/openings/learn/${l.id}">${k ? 'Study' : 'Learn'}</a>
          ${k ? `<a class="btn small" href="#/openings/drill/line-${l.id}">Drill</a>` : ''}</div>`;
      }).join('')}</div></section>
    </div>
    <aside class="lesson-board"><div id="prev-board"></div><div class="card"><h3>Key ideas</h3><ul class="ideas" style="margin-top:8px">${c.ideas.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>
      <a class="btn" href="#/play">${icon('play')}Play the bot from one of these lines</a></aside></div>`;
  const pb = root.querySelector('#prev-board');
  const cg = miniBoard(pb, endFen(c.lines[0]), { orientation: cgColor(c.side) });
  root.querySelectorAll('.line-row').forEach(r => r.addEventListener('mouseenter', () => cg.set({ fen: r.dataset.fen })));
  root.querySelector('#del-course') && (root.querySelector('#del-course').onclick = async () => {
    if (!await confirmBox('Delete this course?', 'Your own lines in it and their review history are deleted.', 'Delete', true)) return;
    S.openings.custom = S.openings.custom.filter(x => x.id !== c.id);
    c.lines.forEach(l => delete S.openings.lines[l.id]);
    delete S.openings.active[c.id];
    save(); location.hash = '#/openings';
  });
  return () => cg.destroy();
}
const endFen = l => { const c = new Chess(); l.steps.forEach(s => c.move(s.san)); return c.fen(); };
function movesText(l) {
  return l.steps.map((s, i) => (i % 2 === 0 ? `${i / 2 + 1}.` : '') + s.san).join(' ');
}

// ---------- learn and drill ----------
// mode 'learn': arrows show your moves and every comment is shown. mode 'drill': from memory.
function trainer(root, mode, queue, arg) {
  if (!queue.length) {
    root.className = 'page';
    root.innerHTML = `${back('#/openings', 'Openings')}<h1>Nothing to drill</h1><p class="muted" style="margin-top:8px">${arg === 'due' ? 'No lines are due. Learn a new line, or come back tomorrow.' : 'Learn some lines in this course first.'}</p><p style="margin-top:16px"><a class="btn primary" href="#/openings">Openings</a></p>`;
    return;
  }
  const { host, side } = boardPage(root, {
    side: `${back(queue[0] && mode === 'learn' ? `#/openings/course/${queue[0].course}` : '#/openings', mode === 'learn' ? 'Course' : 'Openings')}
      <div class="panel"><div class="panel-head"><div class="eyebrow" id="op-eyebrow"></div><h2 id="op-title"></h2><p class="small muted" id="op-name"></p></div>
        <div class="note-box" id="op-note"></div><div id="op-status"></div><div class="btn-row" id="op-btns"></div></div>
      <div class="panel" id="op-moves"></div>
      <div class="panel subtle small muted" id="op-session"></div>`,
  });
  const $ = s => root.querySelector(s);
  const board = createBoard(host, { user: null });
  board.onMove = onMove;
  let qi = 0, line = null, ply = 0, errors = 0, timers = [], alive = true, results = [], book = null, waitingRetry = false;
  getOpenings().then(b => { book = b; nameNow(); });
  const later = (f, ms) => timers.push(setTimeout(f, ms));

  function start() {
    timers.forEach(clearTimeout); timers = [];
    line = queue[qi]; ply = 0; errors = 0; waitingRetry = false;
    board.load(START);
    board.orient(cgColor(line.side));
    board.shapes([]);
    $('#op-eyebrow').textContent = `${mode === 'learn' ? 'Learn' : 'Drill'} · ${queue.length > 1 ? `line ${qi + 1} of ${queue.length}` : courseById(line.course)?.name || ''}`;
    $('#op-title').innerHTML = `${esc(line.name)} ${line.trap ? '<span class="tag trap">trap</span>' : ''}`;
    note(mode === 'learn' ? `You play ${line.side === 'w' ? 'White' : 'Black'}. Follow the arrows; each important move is explained here.` : `You play ${line.side === 'w' ? 'White' : 'Black'}. Play the line from memory.`);
    status('');
    renderMoves();
    step();
  }
  const yourTurn = () => board.turn === line.side;
  function step() {
    if (!alive) return;
    nameNow();
    if (ply >= line.steps.length) return finish();
    if (yourTurn()) {
      board.setUser(line.side);
      if (mode === 'learn') board.shapes([arrow(sanToUci(line.steps[ply].san), 'green')]);
      status(mode === 'drill' ? `<div class="st"><span class="turn-chip ${line.side}"></span><div><b>Your move</b><p>What do you play here?</p></div></div>` : '');
    } else {
      board.setUser(null);
      later(() => {
        const s = line.steps[ply];
        board.play(s.san);
        ply++;
        if (s.note) note(`<b>${esc(moveLabel(ply - 1, s.san))}</b> ${esc(s.note)}`);
        renderMoves();
        step();
      }, ply === 0 ? 450 : 520);
    }
  }
  function sanToUci(san) { const c = new Chess(board.fen); const m = c.move(san); return uciOf(m); }
  function moveLabel(i, san) { return `${Math.floor(i / 2) + 1}.${i % 2 ? '..' : ''}${san}`; }

  function onMove(mv) {
    if (!line || waitingRetry) return;
    const want = line.steps[ply];
    if (mv.san === want.san) {
      ply++;
      board.shapes([]);
      board.badge(mv.to, 'good');
      if (want.note) note(`<b>${esc(moveLabel(ply - 1, want.san))}</b> ${esc(want.note)}`);
      else if (mode === 'drill') note(`<b>${esc(moveLabel(ply - 1, want.san))}</b> Correct.`);
      renderMoves();
      board.setUser(null);
      step();
    } else {
      errors++;
      sound('bad');
      board.badge(mv.to, 'bad');
      board.setUser(null);
      waitingRetry = true;
      const correct = sanToUci(want.san);
      // Is the wrong move at least a known move from the opening book?
      const named = book && book[board.fen.split(' ').slice(0, 4).join(' ')];
      status(`<div class="st bad">${icon('x')}<div><b>Not this line</b><p>${esc(mv.san)}${named ? ` is playable (${esc(named[1])}), but` : ' is not'} the move in your repertoire. The arrow shows it.</p></div></div>`);
      later(() => { board.undo(); board.shapes([arrow(correct, 'green')]); board.setUser(line.side); waitingRetry = false; }, 900);
    }
  }

  function finish() {
    board.setUser(null);
    board.shapes([]);
    const k = S.openings.lines[line.id] || {};
    const first = !S.openings.lines[line.id];
    // Learning a line puts it in the first box; studying it again changes nothing; a drill with no errors moves it up.
    if (mode === 'drill') grade(k, errors === 0);
    else if (first) { grade(k, true); k.box = 1; k.due = Date.now() + INTERVALS[1] * 864e5 - 3600e3; }
    S.openings.lines[line.id] = k;
    S.openings.active[line.course] = true;
    bump('lines');
    save();
    results.push({ line, errors });
    sound(errors ? 'draw' : 'good');
    board.flash(errors ? 'bad' : 'good');
    const nextLine = mode === 'learn' ? courseById(line.course)?.lines.find(l => !card(l.id)) : null;
    status(`<div class="st ${errors ? '' : 'good'}">${icon(errors ? 'repeat' : 'check')}<div><b>${mode === 'learn' ? 'Line learned' : errors ? `Done, with ${plural(errors, 'mistake')}` : 'Perfect'}</b>
      <p>${mode === 'learn' ? (first ? 'It comes back for a drill tomorrow.' : 'Studied again. Its review schedule is unchanged.') : errors ? 'It will come back soon.' : `Next review in ${INTERVALS[k.box]} day${INTERVALS[k.box] === 1 ? '' : 's'}.`}</p></div></div>`);
    const btns = $('#op-btns');
    btns.innerHTML = qi < queue.length - 1 ? `<button class="btn primary" data-a="next">${icon('fwd')}Next line</button>`
      : mode === 'learn' ? `<a class="btn primary" href="#/openings/drill/line-${line.id}">${icon('repeat')}Drill it now</a>${nextLine ? `<a class="btn" href="#/openings/learn/${nextLine.id}">Learn the next line</a>` : ''}`
        : `<a class="btn primary" href="#/openings">Done</a>`;
    btns.innerHTML += `<button class="btn" data-a="again">${icon('repeat')}Again</button><a class="btn" href="#/analysis/fen/${encodeURIComponent(board.fen)}">${icon('analysis')}Analyse</a>`;
    btns.querySelector('[data-a=next]') && (btns.querySelector('[data-a=next]').onclick = () => { qi++; btns.innerHTML = ''; start(); });
    btns.querySelector('[data-a=again]').onclick = () => { btns.innerHTML = ''; start(); };
    renderSession();
  }

  function note(html) { $('#op-note').innerHTML = html; }
  function status(html) { $('#op-status').innerHTML = html; }
  function nameNow() {
    if (!book) return;
    const o = book[board.fen.split(' ').slice(0, 4).join(' ')];
    if (o) $('#op-name').textContent = `${o[0]} · ${o[1]}`;
  }
  function renderMoves() {
    const shown = line.steps.slice(0, ply);
    $('#op-moves').innerHTML = `<div class="small faint">Moves</div><p class="mono-moves">${shown.map((s, i) => `${i % 2 === 0 ? `<span class="faint">${i / 2 + 1}.</span>` : ''}<span class="${s.note ? 'has-note' : ''}" title="${esc(s.note || '')}">${esc(s.san)}</span>`).join(' ') || '<span class="faint">-</span>'}</p>`;
  }
  function renderSession() {
    if (queue.length < 2) { $('#op-session').innerHTML = ''; return; }
    const perfect = results.filter(r => !r.errors).length;
    $('#op-session').innerHTML = `${results.length} of ${queue.length} lines · ${perfect} perfect`;
  }

  const unkey = keys({ f: () => board.flip(), Enter: () => root.querySelector('#op-btns .btn.primary')?.click() });
  start();
  return () => { alive = false; timers.forEach(clearTimeout); unkey(); board.destroy(); };
}

// ---------- name the opening ----------
async function quiz(root) {
  const book = await getOpenings();
  // Positions grouped by family name; only families with a few positions, so names are well known.
  const fam = {};
  for (const [fen, [eco, name]] of Object.entries(book)) { const f = name.split(':')[0]; (fam[f] ||= []).push({ fen, eco, name }); }
  const families = Object.keys(fam).filter(f => fam[f].length >= 8 && !/^(Unknown|Irregular)/.test(f));
  const { host, side } = boardPage(root, {
    side: `${back('#/openings', 'Openings')}<div class="panel"><div class="panel-head"><div class="eyebrow">Quiz</div><h2>Name the opening</h2><p class="small muted">Which opening family is this position from?</p></div>
      <div id="qz-opts" class="set-checks"></div><div id="qz-res"></div></div><div class="panel subtle" id="qz-score"></div>`,
  });
  const board = createBoard(host, { user: null });
  let score = 0, n = 0, streak = 0, best = S.openings.quizBest || 0;
  function ask() {
    const answer = pick(families);
    const pos = pick(fam[answer]);
    const opts = shuffle([answer, ...shuffle(families.filter(f => f !== answer)).slice(0, 3)]);
    board.load(`${pos.fen} 0 1`);
    side.querySelector('#qz-res').innerHTML = '';
    side.querySelector('#qz-opts').innerHTML = opts.map(o => `<button class="btn" data-o="${esc(o)}" style="justify-content:flex-start">${esc(o)}</button>`).join('');
    side.querySelectorAll('[data-o]').forEach(bt => bt.onclick = () => {
      const ok = bt.dataset.o === answer;
      n++; if (ok) { score++; streak++; } else streak = 0;
      if (streak > best) { best = streak; S.openings.quizBest = best; save(); }
      sound(ok ? 'good' : 'bad');
      side.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (x.dataset.o === answer) x.classList.add('primary'); });
      side.querySelector('#qz-res').innerHTML = `<div class="st ${ok ? 'good' : 'bad'}">${icon(ok ? 'check' : 'x')}<div><b>${ok ? 'Right' : 'Not quite'}</b><p>${esc(pos.eco)} · ${esc(pos.name)}</p></div></div><button class="btn primary" id="qz-next">${icon('fwd')}Next</button>`;
      side.querySelector('#qz-next').onclick = ask;
      side.querySelector('#qz-score').innerHTML = `<div class="sess-row"><span><b>${score}</b> of ${n}</span><span>Streak <b>${streak}</b></span><span>Best streak <b>${best}</b></span></div>`;
    });
  }
  ask();
  const unkey = keys({ Enter: () => side.querySelector('#qz-next')?.click(), f: () => board.flip() });
  return () => { unkey(); board.destroy(); };
}

// ---------- build your own line ----------
function builder(root, courseId) {
  let sideC = courseById(courseId)?.side || 'w';
  const { host, side } = boardPage(root, {
    side: `${back('#/openings', 'Openings')}<div class="panel"><div class="panel-head"><div class="eyebrow">Your repertoire</div><h2>Add a line</h2>
      <p class="small muted">Play the moves for both sides on the board, then name the line and save it. It is drilled like the built-in lines.</p></div>
      <label class="field">You play<div class="seg" id="b-side">${[['w', 'White'], ['b', 'Black']].map(([k, l]) => `<button data-v="${k}" class="${sideC === k ? 'on' : ''}">${l}</button>`).join('')}</div></label>
      <label class="field">Course<select id="b-course"><option value="">New course...</option>${(S.openings.custom || []).map(c => `<option value="${c.id}" ${c.id === courseId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
      <input type="text" id="b-cname" placeholder="New course name, e.g. My Sicilian">
      <input type="text" id="b-name" placeholder="Line name, e.g. Main line with 6.Bg5">
      <div class="note-box" id="b-moves"></div>
      <div class="btn-row"><button class="btn" id="b-undo">${icon('undo')}Undo</button><button class="btn primary" id="b-save">${icon('check')}Save line</button></div></div>`,
  });
  const $ = s => root.querySelector(s);
  const board = createBoard(host, { user: 'both', orientation: cgColor(sideC) });
  const draw = () => {
    const h = board.chess.history();
    $('#b-moves').innerHTML = h.length ? h.map((s, i) => `${i % 2 === 0 ? `<span class="faint">${i / 2 + 1}.</span>` : ''}${esc(s)}`).join(' ') : '<span class="faint">Make moves on the board.</span>';
    $('#b-cname').hidden = !!$('#b-course').value;
  };
  board.onMove = draw;
  side.querySelectorAll('#b-side button').forEach(b => b.onclick = () => { sideC = b.dataset.v; side.querySelectorAll('#b-side button').forEach(x => x.classList.toggle('on', x === b)); board.orient(cgColor(sideC)); });
  $('#b-course').onchange = () => { const c = courseById($('#b-course').value); if (c) { sideC = c.side; board.orient(cgColor(sideC)); side.querySelectorAll('#b-side button').forEach(x => x.classList.toggle('on', x.dataset.v === sideC)); } draw(); };
  $('#b-undo').onclick = () => { board.undo(); draw(); };
  $('#b-save').onclick = () => {
    const moves = board.chess.history();
    if (moves.length < 2) { toast('Play at least two moves.'); return; }
    let c = (S.openings.custom ||= []).find(x => x.id === $('#b-course').value);
    if (!c) {
      const name = $('#b-cname').value.trim();
      if (!name) { toast('Name the new course.'); return; }
      c = { id: `my-${Date.now().toString(36)}`, side: sideC, name, first: '', lines: [] };
      S.openings.custom.push(c);
    } else if (c.side !== sideC) { toast(`That course is for ${c.side === 'w' ? 'White' : 'Black'}.`); return; }
    const lname = $('#b-name').value.trim() || moves.slice(0, 6).join(' ');
    c.lines.push({ id: `${c.id}-${Date.now().toString(36)}`, name: lname, moves: moves.join(' ') });
    if (!c.first) c.first = moves.slice(0, 2).map((s, i) => (i % 2 === 0 ? `1.${s}` : s)).join(' ');
    save();
    toast('Line saved');
    location.hash = `#/openings/course/${c.id}`;
  };
  draw();
  const unkey = keys({ f: () => board.flip() });
  return () => { unkey(); board.destroy(); };
}
