// UI: hash routes over one state object, saved to the server (state.json) with a revision check.
(function () {
  const L = window.PursuitsLogic, SEED = window.PURSUITS_SEED;
  const SKILLS = Object.fromEntries((window.SKILLS || []).map(s => [s.id, s]));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const view = $('#view');
  const actions = {};
  const TOOLS = { atlas: 'Atlas', crux: 'Crux', backpack: 'Backpack', daily: 'Daily Learning', limber: 'Limber', internship: 'Internship Bot',
    waveform: 'Waveform', gameterminal: 'Game Terminal', skills: 'Skills', tempo: 'Tempo' };
  const KIND_NAMES = { move: 'Movement', study: 'Study', make: 'Making', admin: 'Errand' };
  const today = () => L.dayKey();

  // ---------- state and saving ----------
  let S = null, saveTimer = null, saving = false, dirty = false;
  const LOCAL = 'pursuits.mirror'; // a local copy, in case the server is down when the page closes
  async function load() {
    let server = null;
    try { server = (await (await fetch('/api/state')).json()).state; } catch (e) { toast('Can\'t reach the Pursuits server. Changes stay in this window for now.'); }
    const local = JSON.parse(localStorage.getItem(LOCAL) || 'null');
    // The server copy wins, except for edits this window couldn't send last time (same revision, marked dirty).
    if (server) S = L.clean(local && local.dirty && local.rev === server.rev ? local : server, SEED);
    else S = L.clean(local, SEED); // nothing saved anywhere yet: clean() starts from the seed list
    if (!server || (local && local.dirty && local.rev === server.rev)) save();
  }
  function save() {
    dirty = true;
    localStorage.setItem(LOCAL, JSON.stringify({ ...S, dirty: true }));
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 350);
  }
  async function flush() {
    if (saving) { saveTimer = setTimeout(flush, 200); return; }
    if (!dirty) return;
    saving = true; dirty = false;
    try {
      const r = await fetch('/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S) });
      const j = await r.json();
      if (r.status === 409) { // changed in another window: take that version
        S = L.clean(j.state, SEED); toast('Updated from another window'); route();
      } else if (!r.ok) throw new Error(j.error);
      else S.rev = j.rev;
      localStorage.setItem(LOCAL, JSON.stringify({ ...S, dirty: false }));
    } catch (e) {
      dirty = true; toast('Not saved yet: the Pursuits server isn\'t answering. Your changes are kept here.');
    } finally { saving = false; }
  }
  addEventListener('focus', async () => { // pick up edits made in another window
    if (dirty || saving) return;
    try { const st = (await (await fetch('/api/state')).json()).state; if (st && st.rev !== S.rev) { S = L.clean(st, SEED); route(); } } catch (e) { /* offline: keep what we have */ }
  });

  // ---------- helpers ----------
  const G = id => S.goals.find(g => g.id === id);
  const areaName = id => (S.areas.find(a => a.id === id) || { name: id }).name;
  const plural = (n, w, ws = w + 's') => `${n} ${n === 1 ? w : ws}`;
  const fmt = (k, o) => new Date(`${k}T12:00:00`).toLocaleDateString('en-GB', o);
  function ago(k) {
    if (!k) return 'not yet';
    const n = L.between(k, today());
    return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 14 ? `${n} days ago` : n < 60 ? `${Math.round(n / 7)} weeks ago` : fmt(k, { day: 'numeric', month: 'short' });
  }
  function dueText(g) {
    const n = L.dueIn(g, today());
    if (n === null) return '';
    return n < 0 ? `${plural(-n, 'day')} overdue` : n === 0 ? 'due today' : n === 1 ? 'due tomorrow' : `due ${fmt(g.due, { weekday: 'short', day: 'numeric', month: 'short' })}`;
  }
  let toastTimer;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200); }
  function armed(btn, label) { // two-click confirm, no browser dialogs
    if (btn.dataset.armed && Date.now() - btn.dataset.armed < 4000) return true;
    btn.dataset.armed = Date.now(); btn.dataset.label = btn.dataset.label || btn.textContent; btn.textContent = label;
    setTimeout(() => { if (btn.isConnected) { btn.textContent = btn.dataset.label; delete btn.dataset.armed; } }, 4000);
    return false;
  }
  const icon = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    swap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5C6 4.5 9 4.5 12 6c3-1.5 6-1.5 8-.5V19c-2-1-5-1-8 .5-3-1.5-6-1.5-8-.5zM12 6v13.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  };
  async function launch(app, path) {
    toast(`Opening ${TOOLS[app] || app}`);
    try {
      const r = await fetch('/api/launch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ app, path }) });
      if (!r.ok) throw new Error((await r.json()).error);
    } catch (e) { toast(`Couldn't open ${TOOLS[app] || app}: ${e.message}`); }
  }
  const toolBtn = g => g.tool ? `<button class="btn" data-act="open" data-arg="${g.id}">${icon.out}${esc(TOOLS[g.tool.app] || g.tool.app)}</button>` : '';
  const guideBtn = g => g.skill ? `<button class="btn" data-act="guide" data-arg="${g.skill}" title="The step-by-step guide in Skills">${icon.book}Guide</button>` : '';
  // The last 28 days as ticks, oldest first.
  function ticks(g) {
    const t = today(), set = new Set(g.log.map(x => x.d));
    return `<span class="ticks" aria-label="Sessions in the last four weeks: ${g.log.filter(x => L.between(x.d, t) < 28).length}">${[...Array(28)].map((_, i) => {
      const k = L.addDays(t, i - 27); return `<i class="${set.has(k) ? 'on' : ''}${i === 27 ? ' now' : ''}" title="${fmt(k, { weekday: 'short', day: 'numeric', month: 'short' })}"></i>`; }).join('')}</span>`;
  }
  const stepsDone = g => g.steps.filter(s => s.done).length;

  // ---------- router ----------
  const ROUTES = { '': todayView, goals: goalsView, goal: goalView, review: reviewView };
  function route() {
    const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === ({ '': 'today', goal: 'goals' }[name] ?? name)));
    (ROUTES[name] || todayView)(arg && decodeURIComponent(arg));
  }
  addEventListener('hashchange', () => { route(); scrollTo(0, 0); });

  // ---------- today ----------
  function ensureToday() {
    const t = today();
    if (!S.today || S.today.d !== t) { S.today = { d: t, picks: L.pickToday(S.goals, t), skip: [] }; save(); }
    S.today.picks = S.today.picks.filter(id => G(id) && G(id).status !== 'done');
  }
  function todayView() {
    ensureToday();
    const t = today(), picks = S.today.picks.map(G);
    const doneCount = picks.filter(g => L.doneOn(g, t)).length;
    const wk = L.week(S.goals, t), streak = L.streak(S.goals, t);
    const weekSessions = S.goals.reduce((a, g) => a + g.log.filter(x => x.d >= wk.days[0] && x.d <= wk.days[6]).length, 0);
    const extra = S.goals.filter(g => g.status === 'active' && !S.today.picks.includes(g.id) && L.doneOn(g, t));
    const plate = S.goals.filter(g => g.status === 'active' && !S.today.picks.includes(g.id) && (g.kind === 'admin' && !g.every || g.due))
      .sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
    const dow = new Date().getDay();
    const reviewed = S.reviews.some(r => r.d === L.weekStart(t));
    const reviewNudge = (dow === 0 || dow === 6) && !reviewed;
    const hour = new Date().getHours();

    view.innerHTML = `
      <section class="day-head">
        <div>
          <div class="eyebrow">${fmt(t, { weekday: 'long' })}</div>
          <h1 class="date">${fmt(t, { day: 'numeric', month: 'long' })}</h1>
          ${S.values.length ? `<p class="values">${S.values.map(esc).join(' ')}</p>` : ''}
        </div>
        <dl class="figures">
          <div><dt>Today</dt><dd>${doneCount}<small>/${picks.length}</small></dd></div>
          <div><dt>This week</dt><dd>${weekSessions}<small> ${weekSessions === 1 ? 'session' : 'sessions'}</small></dd></div>
          <div><dt>Streak</dt><dd>${streak}<small> ${streak === 1 ? 'day' : 'days'}</small></dd></div>
        </dl>
      </section>
      ${reviewNudge ? `<a class="nudge" href="#/review"><b>Weekly review.</b> Five minutes: what moved, what stuck, what's next. <span class="arrow">&rarr;</span></a>` : ''}
      <section class="section">
        <div class="section-head"><h2>${doneCount === picks.length && picks.length ? 'All done for today' : hour < 12 ? 'This morning' : hour < 18 ? 'Today' : 'This evening'}</h2>
          <span class="muted small">One thing to move, one to study, one to make. Swap any you can't do today.</span></div>
        <div class="agenda">${picks.map(card).join('') || '<p class="empty">Nothing active. Add goals or wake some up on the Goals page.</p>'}</div>
        ${extra.length ? `<div class="also"><span class="muted small">Also done today:</span> ${extra.map(g => `<a href="#/goal/${g.id}">${esc(g.title)}</a>`).join(', ')}</div>` : ''}
      </section>
      <div class="split section">
        <section>
          <div class="section-head"><h2>On your plate</h2><span class="muted small">Errands and deadlines</span></div>
          ${plate.length ? `<ul class="plate">${plate.map(g => `<li class="a-${g.area}"><a href="#/goal/${g.id}"><span class="t">${esc(g.title)}</span><span class="n">${esc(g.next)}</span></a>
            ${g.due ? `<span class="due ${L.dueIn(g, t) <= 1 ? 'hot' : ''}">${dueText(g)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="empty">Nothing waiting.</p>'}
          <button class="link-btn" data-act="log-other">Log something else you did today</button>
          <div id="log-other"></div>
        </section>
        <section>
          <div class="section-head"><h2>This week</h2><a class="muted small" href="#/review">Review</a></div>
          ${weekGrid(wk)}
        </section>
      </div>`;
  }
  function card(g) {
    const t = today(), done = L.doneOn(g, t), entry = g.log.find(x => x.d === t);
    const meta = [areaName(g.area), g.due ? `<span class="${L.dueIn(g, t) <= 1 ? 'hot' : ''}">${dueText(g)}</span>` : '', g.every ? `${L.rhythmName(g.every).toLowerCase()}, ${L.lastDone(g) ? `last ${ago(L.lastDone(g))}` : 'not started yet'}` : ''].filter(Boolean).join('<span class="dot">·</span>');
    const nextStep = g.steps.find(s => !s.done);
    return `<article class="card a-${g.area} ${done ? 'done' : ''}" data-id="${g.id}">
      <div class="card-meta">${meta}</div>
      <a class="card-title" href="#/goal/${g.id}">${esc(g.title)}</a>
      <p class="card-next">${esc(g.next || (nextStep && nextStep.t) || 'Decide the next small step')}</p>
      ${done ? `<div class="after">
          <div class="done-line">${icon.check}<span>Done today</span><button class="link-btn" data-act="undo" data-arg="${g.id}">Undo</button></div>
          <label class="field"><span>Note</span><input class="input" data-field="note" data-id="${g.id}" value="${esc(entry.note)}" placeholder="How it went, anything to remember"></label>
          <label class="field"><span>Next time</span><input class="input" data-field="next" data-id="${g.id}" value="${esc(g.next)}" placeholder="The next small step"></label>
        </div>`
        : `<div class="card-actions"><button class="btn primary" data-act="done" data-arg="${g.id}">${icon.check}Done</button>${toolBtn(g)}${guideBtn(g)}
          <button class="btn ghost" data-act="swap" data-arg="${g.id}" title="Pick something else for today">${icon.swap}Swap</button></div>`}
    </article>`;
  }
  function weekGrid(wk) {
    const t = today();
    const cells = wk.days.map(k => {
      const did = S.goals.filter(g => L.doneOn(g, k));
      return `<div class="wday ${k === t ? 'is-today' : ''} ${k > t ? 'future' : ''}"><span class="wd">${fmt(k, { weekday: 'narrow' })}</span><span class="wn">${fmt(k, { day: 'numeric' })}</span>
        <div class="dots">${did.map(g => `<i class="a-${g.area}" title="${esc(g.title)}"></i>`).join('')}</div></div>`;
    }).join('');
    // Behind = fewer sessions than the week so far calls for (on Wednesday, 3/7 of the target).
    const elapsed = wk.days.indexOf(t) + 1;
    const behind = wk.rows.filter(r => r.done < Math.floor(r.target * elapsed / 7)).map(r => ({ ...r, g: G(r.id) })).sort((a, b) => (b.target - b.done) - (a.target - a.done)).slice(0, 4);
    return `<div class="week">${cells}</div>
      ${behind.length ? `<div class="behind"><span class="muted small">Behind this week</span>${behind.map(r => `<a href="#/goal/${r.id}"><span>${esc(r.g.title)}</span><b>${r.done}/${r.target}</b></a>`).join('')}</div>` : `<p class="muted small" style="margin-top:12px">${wk.rows.some(r => r.done) ? 'On track with every rhythm so far this week.' : 'Nothing logged yet this week.'}</p>`}`;
  }
  function logSession(g, k = today(), note = '') {
    if (!g.log.some(x => x.d === k)) g.log.push({ d: k, note });
    g.log.sort((a, b) => a.d.localeCompare(b.d));
    save();
  }

  // ---------- goals ----------
  let filter = 'active';
  function goalsView() {
    const t = today();
    const list = S.goals.filter(g => filter === 'all' || g.status === filter);
    const counts = Object.fromEntries(['active', 'later', 'done'].map(s => [s, S.goals.filter(g => g.status === s).length]));
    view.innerHTML = `
      <section class="page-head"><div><h1>Goals</h1><p class="muted">Everything on the list, with its next step and how often you've shown up for it.</p></div>
        <button class="btn primary" data-act="new-goal">New goal</button></section>
      <div class="tabs" role="tablist">${[['active', 'Active'], ['later', 'Later'], ['done', 'Done'], ['all', 'All']].map(([id, n]) =>
        `<button role="tab" aria-selected="${filter === id}" class="${filter === id ? 'on' : ''}" data-act="filter" data-arg="${id}">${n}${id !== 'all' ? ` <span>${counts[id]}</span>` : ''}</button>`).join('')}</div>
      ${S.areas.map(a => {
        const gs = list.filter(g => g.area === a.id);
        if (!gs.length) return '';
        return `<section class="area a-${a.id}"><h2>${esc(a.name)}</h2><div class="rows">${gs.map(g => `<a class="row ${g.status}" href="#/goal/${g.id}">
          <span class="r-main"><span class="r-title">${esc(g.title)}</span><span class="r-next">${esc(g.next)}</span></span>
          <span class="r-rhythm">${g.status === 'active' ? (g.due ? `<span class="${L.dueIn(g, t) <= 1 ? 'hot' : ''}">${dueText(g)}</span>` : esc(L.rhythmName(g.every))) : g.status === 'later' ? 'Later' : 'Done'}</span>
          <span class="r-last">${ago(L.lastDone(g))}</span>
          ${ticks(g)}
          <span class="r-steps">${g.steps.length ? `${stepsDone(g)}/${g.steps.length}` : ''}</span></a>`).join('')}</div></section>`;
      }).join('') || '<p class="empty">Nothing here.</p>'}
      <section class="section values-edit">
        <h2>Principles</h2><p class="muted small">Not tasks. They sit at the top of Today and come up in the weekly review.</p>
        <textarea class="input" id="values" rows="2">${esc(S.values.join(' '))}</textarea>
      </section>`;
    $('#values').addEventListener('change', e => { S.values = e.target.value.split(/(?<=\.)\s+/).map(v => v.trim()).filter(Boolean); save(); });
  }

  // ---------- one goal ----------
  function goalView(id) {
    const g = G(id);
    if (!g) return (location.hash = '#/goals');
    const t = today(), skill = g.skill && SKILLS[g.skill];
    const opt = (v, cur, label) => `<option value="${esc(v)}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(label)}</option>`;
    view.innerHTML = `
      <a class="back" href="#/goals">${icon.back}Goals</a>
      <section class="goal-head a-${g.area}">
        <input class="title-input" data-g="title" value="${esc(g.title)}" aria-label="Goal">
        <div class="seg" role="radiogroup" aria-label="Status">${[['active', 'Active'], ['later', 'Later'], ['done', 'Done']].map(([v, n]) =>
          `<button role="radio" aria-checked="${g.status === v}" class="${g.status === v ? 'on' : ''}" data-act="status" data-arg="${v}">${n}</button>`).join('')}</div>
      </section>
      <div class="goal-grid">
        <div class="stack">
          <label class="field big"><span>Next step</span><textarea class="input" data-g="next" rows="2" placeholder="The next small, concrete thing to do">${esc(g.next)}</textarea></label>
          <div class="row-actions">
            ${L.doneOn(g, t) ? `<span class="done-chip">${icon.check}Done today</span><button class="link-btn" data-act="undo" data-arg="${g.id}">Undo</button>`
              : `<button class="btn primary" data-act="done" data-arg="${g.id}">${icon.check}Done today</button>`}
            ${toolBtn(g)}${guideBtn(g)}
          </div>
          <section class="panel">
            <div class="panel-head"><h2>Steps</h2><span class="muted small">${g.steps.length ? `${stepsDone(g)} of ${g.steps.length}` : 'Break it into milestones'}</span></div>
            <ul class="steps">${g.steps.map((s, i) => `<li class="${s.done ? 'done' : ''}">
              <label class="check"><input type="checkbox" data-act="step" data-arg="${i}" ${s.done ? 'checked' : ''}><span></span></label>
              <input class="step-text" data-step="${i}" value="${esc(s.t)}" aria-label="Step ${i + 1}">
              ${s.done ? `<span class="faint small">${fmt(s.done, { day: 'numeric', month: 'short' })}</span>` : ''}
              <button class="icon-btn" data-act="del-step" data-arg="${i}" aria-label="Remove step">${icon.x}</button></li>`).join('')}</ul>
            <form id="add-step" class="add-row"><input class="input" id="new-step" placeholder="Add a step" autocomplete="off"><button class="btn">Add</button></form>
          </section>
          <section class="panel">
            <div class="panel-head"><h2>Sessions</h2><span class="muted small">${plural(g.log.length, 'session')}${g.log.length ? `, last ${ago(L.lastDone(g))}` : ''}</span></div>
            <div style="margin-bottom:14px">${ticks(g)}</div>
            <form id="add-log" class="add-row"><input class="input date" type="date" id="log-day" value="${t}" max="${t}"><input class="input" id="log-note" placeholder="Note (optional)" autocomplete="off"><button class="btn">Log</button></form>
            <ul class="log">${g.log.slice().reverse().slice(0, 60).map(x => `<li><span class="d">${fmt(x.d, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
              <span class="n">${esc(x.note) || '<span class="faint">No note</span>'}</span><button class="icon-btn" data-act="del-log" data-arg="${x.d}" aria-label="Remove session">${icon.x}</button></li>`).join('')}</ul>
          </section>
        </div>
        <aside class="stack side">
          <label class="field"><span>Why</span><textarea class="input" data-g="why" rows="3" placeholder="Why this matters, or how you want to go about it">${esc(g.why)}</textarea></label>
          <label class="field"><span>Area</span><select class="input" data-g="area">${S.areas.map(a => opt(a.id, g.area, a.name)).join('')}</select></label>
          <label class="field"><span>Kind</span><select class="input" data-g="kind">${Object.entries(KIND_NAMES).map(([v, n]) => opt(v, g.kind, n)).join('')}</select></label>
          <label class="field"><span>Rhythm</span><select class="input" data-g="every">${L.RHYTHMS.map(([v, n]) => opt(v, g.every, n)).join('')}</select></label>
          <label class="field"><span>Deadline</span><input class="input" type="date" data-g="due" value="${g.due}"></label>
          <label class="field"><span>Opens</span><select class="input" data-g="tool">${opt('', g.tool ? g.tool.app : '', 'Nothing')}${Object.entries(TOOLS).filter(([v]) => v !== 'skills').map(([v, n]) => opt(v, g.tool ? g.tool.app : '', n)).join('')}</select></label>
          <label class="field"><span>Guide</span><select class="input" data-g="skill">${opt('', g.skill, 'None')}${Object.values(SKILLS).sort((a, b) => a.name.localeCompare(b.name)).map(s => opt(s.id, g.skill, s.name)).join('')}${g.skill && !skill ? opt(g.skill, g.skill, g.skill) : ''}</select></label>
          <p class="muted small">Today picks one Movement, one Study and one Making goal, whichever is most overdue for its rhythm, plus anything due within three days. Errands show under On your plate.</p>
          <button class="btn danger" data-act="del-goal">Delete goal</button>
        </aside>
      </div>`;
    view.querySelectorAll('[data-g]').forEach(el => el.addEventListener(el.tagName === 'SELECT' || el.type === 'date' ? 'change' : 'input', () => {
      const k = el.dataset.g, v = el.value;
      if (k === 'every') g.every = +v;
      else if (k === 'tool') g.tool = v ? { app: v, ...(v === 'atlas' && g.tool && g.tool.path ? { path: g.tool.path } : {}) } : null;
      else g[k] = k === 'title' ? v || 'Untitled' : v;
      save();
      if (['area', 'tool', 'skill', 'kind'].includes(k)) goalView(id);
    }));
    view.querySelectorAll('[data-step]').forEach(el => el.addEventListener('input', () => { g.steps[+el.dataset.step].t = el.value; save(); }));
    $('#add-step').addEventListener('submit', e => { e.preventDefault(); const v = $('#new-step').value.trim(); if (!v) return; g.steps.push({ t: v, done: '' }); save(); goalView(id); $('#new-step').focus(); });
    $('#add-log').addEventListener('submit', e => {
      e.preventDefault(); const d = $('#log-day').value;
      if (!/^\d{4}-\d\d-\d\d$/.test(d) || d > t) return toast('Pick a day up to today');
      const ex = g.log.find(x => x.d === d), note = $('#log-note').value.trim();
      if (ex) { if (note) ex.note = note; save(); } else logSession(g, d, note);
      goalView(id);
    });
    Object.assign(actions, {
      status: v => { g.status = v; save(); goalView(id); },
      step: i => { const s = g.steps[+i]; s.done = s.done ? '' : t; save(); goalView(id); },
      'del-step': i => { g.steps.splice(+i, 1); save(); goalView(id); },
      'del-log': d => { g.log = g.log.filter(x => x.d !== d); save(); goalView(id); },
      'del-goal': (_, el) => { if (!armed(el, 'Click again to delete')) return; S.goals = S.goals.filter(x => x.id !== id); save(); toast(`Deleted ${g.title}`); location.hash = '#/goals'; },
    });
  }

  // ---------- weekly review ----------
  function reviewView() {
    const t = today(), ws = L.weekStart(t), wk = L.week(S.goals, t);
    let r = S.reviews.find(x => x.d === ws);
    const past = S.reviews.filter(x => x.d !== ws).sort((a, b) => b.d.localeCompare(a.d));
    const rows = wk.rows.map(x => ({ ...x, g: G(x.id) }));
    const later = S.goals.filter(g => g.status === 'later');
    const q = (k, label, hint) => `<label class="field big"><span>${label}</span><textarea class="input" data-r="${k}" rows="3" placeholder="${hint}">${esc(r ? r[k] : '')}</textarea></label>`;
    view.innerHTML = `
      <section class="page-head"><div><div class="eyebrow">Week of ${fmt(ws, { day: 'numeric', month: 'long' })}</div><h1>Weekly review</h1>
        <p class="muted">Five minutes. Look at what happened, set each next step, pick a focus.</p></div></section>
      <div class="review-grid">
        <section class="panel">
          <div class="panel-head"><h2>Rhythms this week</h2><span class="muted small">sessions against the target</span></div>
          <ul class="bars">${rows.map(x => `<li class="a-${x.g.area}"><a href="#/goal/${x.id}">${esc(x.g.title)}</a>
            <span class="bar"><i style="width:${Math.min(100, 100 * x.done / x.target)}%"></i></span><b>${x.done}/${x.target}</b></li>`).join('')}</ul>
        </section>
        <section class="stack">
          ${q('moved', 'What moved?', 'Wins, however small')}
          ${q('stuck', 'What got stuck, and why?', 'Too big, no time, not that interested any more...')}
          ${q('people', 'Who did you show up for?', S.values.length ? S.values.join(' ') : 'Kindness, patience, people')}
          ${q('focus', 'Focus for next week', 'One or two things that matter most')}
        </section>
      </div>
      <section class="section panel">
        <div class="panel-head"><h2>Next steps</h2><span class="muted small">Make each one small and concrete enough to do in one sitting</span></div>
        <div class="next-list">${S.goals.filter(g => g.status === 'active').map(g => `<label class="a-${g.area}"><span>${esc(g.title)}</span>
          <input class="input" data-next="${g.id}" value="${esc(g.next)}"></label>`).join('')}</div>
        ${later.length ? `<p class="muted small" style="margin-top:16px">On hold: ${later.map(g => `<a href="#/goal/${g.id}">${esc(g.title)}</a>`).join(', ')}. Wake one up when there's room.</p>` : ''}
      </section>
      ${past.length ? `<section class="section"><div class="section-head"><h2>Past reviews</h2></div>${past.slice(0, 12).map(p => `<details class="past"><summary>Week of ${fmt(p.d, { day: 'numeric', month: 'long', year: 'numeric' })}<span class="muted small">${esc((p.focus || p.moved).slice(0, 80))}</span></summary>
        <dl>${[['What moved', p.moved], ['Stuck', p.stuck], ['Showed up for', p.people], ['Focus', p.focus]].filter(x => x[1]).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></details>`).join('')}</section>` : ''}`;
    view.querySelectorAll('[data-r]').forEach(el => el.addEventListener('input', () => {
      if (!r) { r = { d: ws, moved: '', stuck: '', people: '', focus: '' }; S.reviews.push(r); }
      r[el.dataset.r] = el.value; save();
    }));
    view.querySelectorAll('[data-next]').forEach(el => el.addEventListener('input', () => { G(el.dataset.next).next = el.value; save(); }));
  }

  // ---------- actions ----------
  Object.assign(actions, {
    done: id => { logSession(G(id)); route(); const el = $(`.card[data-id="${id}"] [data-field="note"]`); if (el) el.focus(); },
    undo: id => { const g = G(id); g.log = g.log.filter(x => x.d !== today()); save(); route(); },
    swap: id => { ensureToday(); S.today.skip.push(id); S.today.picks = L.swapPick(S.goals, today(), S.today.picks, S.today.skip, id); save(); route(); },
    open: id => { const g = G(id); launch(g.tool.app, g.tool.path); },
    guide: skill => launch('skills', `#/skill/${skill}`),
    filter: f => { filter = f; goalsView(); },
    'new-goal': () => {
      const id = 'g' + Date.now().toString(36);
      S.goals.push({ id, area: S.areas[0].id, kind: 'study', every: 7, title: 'New goal', next: '', why: '', due: '', status: 'active', tool: null, skill: '', steps: [], log: [] });
      save(); location.hash = `#/goal/${id}`;
      setTimeout(() => { const el = $('.title-input'); if (el) { el.focus(); el.select(); } }, 30);
    },
    'log-other': () => {
      const t = today(), opts = S.goals.filter(g => g.status === 'active' && !L.doneOn(g, t)).sort((a, b) => a.title.localeCompare(b.title));
      $('#log-other').innerHTML = `<form class="add-row" id="other-form" style="margin-top:10px"><select class="input" id="other-goal">${opts.map(g => `<option value="${g.id}">${esc(g.title)}</option>`).join('')}</select>
        <button class="btn">Log it</button></form>`;
      $('#other-form').addEventListener('submit', e => { e.preventDefault(); const g = G($('#other-goal').value); if (g) { logSession(g); toast(`Logged ${g.title}`); route(); } });
    },
  });
  // Today's card fields: note and next step, saved as you type.
  view.addEventListener('input', e => {
    const el = e.target.closest('[data-field]'); if (!el) return;
    const g = G(el.dataset.id), t = today();
    if (el.dataset.field === 'note') { const x = g.log.find(l => l.d === t); if (x) x.note = el.value; } else g.next = el.value;
    save();
  });
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = actions[el.dataset.act]; if (!fn) return;
    if (el.type !== 'checkbox') e.preventDefault();
    fn(el.dataset.arg, el);
  });

  window.pursuits = { state: () => S, flush }; // for e2e.mjs
  load().then(route);
})();
