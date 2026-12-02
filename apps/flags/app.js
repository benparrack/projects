// UI: hash-routed views over one saved state object. Logic lives in logic.js, data in data.js.
(function () {
  const D = window.FLAGDATA, L = window.Logic, RATIO = window.FLAG_RATIO;
  const ALL = D.COUNTRIES.map(c => c.code);
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const view = $('#view');
  const C = code => D.BY_CODE[code];
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const actions = {}; // data-act name -> handler(arg, element); views add their own

  // ---------- saved state ----------
  const KEY = 'flags.v1';
  const fresh = () => ({ v: 1, cards: {}, quizzes: [], lessons: {}, activity: {}, notes: {}, settings: { theme: 'dark', goal: 30, quiz: null } });
  const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
  function shape(s) {
    const f = fresh();
    if (!isObj(s)) throw new Error('not a progress file');
    for (const k of ['cards', 'lessons', 'activity', 'notes']) if (s[k] !== undefined && !isObj(s[k])) throw new Error(`bad ${k}`);
    if (s.quizzes !== undefined && !Array.isArray(s.quizzes)) throw new Error('bad quizzes');
    const num = x => Number.isFinite(+x) ? +x : 0;
    const cards = {};
    for (const [code, r] of Object.entries(s.cards || {})) if (D.BY_CODE[code] && isObj(r))
      cards[code] = { box: Math.max(0, Math.min(L.INTERVALS.length - 1, Math.round(num(r.box)))), due: num(r.due), seen: num(r.seen), right: num(r.right), last: num(r.last), hist: String(r.hist || '').replace(/[^01]/g, '').slice(-20) };
    const quizzes = (s.quizzes || []).filter(q => isObj(q) && ['name', 'flag', 'type', 'mixed'].includes(q.kind) && num(q.total) > 0)
      .map(q => ({ ts: num(q.ts), label: String(q.label || 'Quiz'), kind: q.kind, key: String(q.key || ''), total: num(q.total), correct: num(q.correct), ms: num(q.ms),
        misses: (Array.isArray(q.misses) ? q.misses : []).filter(m => isObj(m) && D.BY_CODE[m.code]).map(m => ({ code: m.code, given: D.BY_CODE[m.given] ? m.given : null })) }));
    const notes = Object.fromEntries(Object.entries(s.notes || {}).filter(([c, t]) => D.BY_CODE[c] && typeof t === 'string'));
    const activity = Object.fromEntries(Object.entries(s.activity || {}).filter(([k, v]) => /^\d{4}-\d\d-\d\d$/.test(k) && num(v) > 0).map(([k, v]) => [k, num(v)]));
    const lessons = Object.fromEntries(Object.entries(s.lessons || {}).filter(([, v]) => isObj(v)));
    const settings = { ...f.settings, ...(isObj(s.settings) ? s.settings : {}) };
    if (!['dark', 'light'].includes(settings.theme)) settings.theme = 'dark';
    if (!(num(settings.goal) > 0)) settings.goal = f.settings.goal;
    if (!isObj(settings.quiz)) settings.quiz = null;
    return { v: 1, cards, quizzes, lessons, activity, notes, settings };
  }
  function load() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    try { return shape(JSON.parse(raw)); } catch (e) {
      localStorage.setItem(`${KEY}.broken-${Date.now()}`, raw); // never silently drop unreadable progress
      setTimeout(() => toast('Saved progress was unreadable; a copy was kept and a fresh start made.'), 500);
      return fresh();
    }
  }
  let S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save progress: ' + e.message); }
  }
  function answer(code, ok) {
    const now = Date.now();
    S.cards[code] = L.record(S.cards[code], ok, now);
    const k = L.dayKey(now);
    S.activity[k] = (S.activity[k] || 0) + 1;
    save();
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  // Another window changed progress: pick it up (unless mid-session, where the next answer would clobber it anyway).
  addEventListener('storage', e => { if (e.key === KEY && (!session || session.done)) { S = load(); route(); } });

  // ---------- small helpers ----------
  function flag(code, w, h, cls = '', alt = '') {
    const r = RATIO[code] || 1.5;
    let fw = w, fh = w / r;
    if (fh > h) { fh = h; fw = h * r; }
    return `<img class="flag ${cls}" src="flags/${code}.svg" width="${Math.round(fw)}" height="${Math.round(fh)}" alt="${esc(alt)}" draggable="false" decoding="async">`;
  }
  const levelOf = code => L.level(S.cards[code]);
  function counts(codes) {
    const n = { new: 0, learning: 0, known: 0, mastered: 0 };
    for (const c of codes) n[levelOf(c).id]++;
    return n;
  }
  function mbar(codes, h) {
    const n = counts(codes);
    const segs = L.LEVELS.slice().reverse().filter(l => n[l.id])
      .map(l => `<i class="m-${l.id}" style="flex:${n[l.id]}" data-tip="${l.name}: ${n[l.id]} of ${codes.length}"></i>`).join('');
    return `<div class="mbar" ${h ? `style="height:${h}px"` : ''}>${segs}</div>`;
  }
  const legend = codes => {
    const n = codes ? counts(codes) : null;
    return `<div class="legend">${L.LEVELS.slice().reverse().map(l => `<span><i class="m-${l.id}"></i>${l.name}${n ? ` <b class="num">${n[l.id]}</b>` : ''}</span>`).join('')}</div>`;
  };
  const levelPill = code => { const l = levelOf(code); return `<span class="level-pill"><i class="m-${l.id}"></i>${l.name}</span>`; };
  function ago(t) {
    if (!t) return 'never';
    const m = (Date.now() - t) / 6e4;
    if (m < 1) return 'just now';
    if (m < 60) return `${Math.floor(m)} min ago`;
    if (m < 1440) return `${Math.floor(m / 60)} h ago`;
    const d = Math.floor(m / 1440);
    return d === 1 ? 'yesterday' : d < 30 ? `${d} days ago` : new Date(t).toLocaleDateString();
  }
  function until(t) {
    const m = (t - Date.now()) / 6e4;
    if (m <= 0) return 'due now';
    if (m < 60) return `in ${Math.ceil(m)} min`;
    if (m < 1200) return `in ${Math.round(m / 60)} h`;
    const d = Math.round(m / 1440);
    return d === 1 ? 'tomorrow' : `in ${d} days`;
  }
  const dur = ms => { const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }
  const check = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const cross = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const searchIcon = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const KIND = {
    name: ['Name the flag', 'See a flag, pick the country'],
    flag: ['Find the flag', 'See a country, pick its flag'],
    type: ['Type it', 'See a flag, type the country'],
    mixed: ['Mixed', 'All three, shuffled'],
  };
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  // Two-click confirm for destructive buttons, no browser dialogs.
  function armed(btn, label) {
    if (btn.dataset.armed && Date.now() - btn.dataset.armed < 4000) return true;
    btn.dataset.armed = Date.now(); btn.dataset.label = btn.dataset.label || btn.textContent; btn.textContent = label;
    setTimeout(() => { if (btn.isConnected) { btn.textContent = btn.dataset.label; delete btn.dataset.armed; } }, 4000);
    return false;
  }

  // ---------- lessons ----------
  const nextLesson = () => L.LESSONS.find(l => !S.lessons[l.id]);
  const lessonById = id => L.LESSONS.find(l => l.id === id);

  // ---------- router ----------
  let keyHandler = null, session = null, sessionTick = null;
  const ROUTES = { '': home, learn, lesson: lessonView, group: groupView, review: startReview, weak: startWeak,
    quiz: quizSetup, play: playView, results: resultsView, browse, progress, settings };
  function route() {
    const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
    if (name !== 'play' && session && !session.done) endSession();
    keyHandler = null; closeModal(); hideTip();
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active',
      a.dataset.nav === ({ '': 'home', lesson: 'learn', group: 'learn', review: 'learn', weak: 'learn', play: session && session.nav, results: session && session.nav }[name] ?? name)));
    const due = L.dueCodes(S.cards, Date.now()).length;
    const learnLink = $('[data-nav="learn"]');
    learnLink.querySelector('.badge-count')?.remove();
    if (due) learnLink.insertAdjacentHTML('beforeend', `<span class="badge-count" title="${due} due for review">${due}</span>`);
    (ROUTES[name] || home)(arg ? decodeURIComponent(arg) : undefined);
    if (name !== 'play') { window.scrollTo(0, 0); }
  }
  addEventListener('hashchange', route);

  // ---------- home ----------
  function home() {
    const now = Date.now(), due = L.dueCodes(S.cards, now);
    const n = counts(ALL), today = S.activity[L.dayKey(now)] || 0, goal = S.settings.goal;
    const streak = L.streak(S.activity, now), next = nextLesson(), weak = L.weakest(S.cards, 8);
    const hour = new Date().getHours();
    const greet = hour < 5 ? 'Up late' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    const upcoming = Object.values(S.cards).filter(r => r.box >= 1 && r.due > now).sort((a, b) => a.due - b.due)[0];
    const started = Object.keys(S.cards).length > 0;
    const peek = codes => `<div class="flags-peek">${codes.slice(0, 7).map(c => flag(c, 40, 26)).join('')}</div>`;

    const reviewCard = due.length
      ? `<div tabindex="0" role="button" class="card action ${due.length ? 'primary-action' : ''}" data-go="#/review"><span class="kicker">Daily review</span>
          <h2>${plural(due.length, 'flag')} due</h2><p class="muted">Recall them now, right before you'd forget, so they stick.</p>${peek(due)}</div>`
      : `<div tabindex="0" role="button" class="card action" data-go="#/learn"><span class="kicker">Daily review</span><h2>All caught up</h2>
          <p class="muted">${upcoming ? `Next review ${until(upcoming.due)}.` : 'Finish a lesson or a quiz and your flags will start coming back for review.'}</p></div>`;
    const lessonCard = next
      ? `<div tabindex="0" role="button" class="card action ${due.length ? '' : 'primary-action'}" data-go="#/lesson/${next.id}"><span class="kicker">${started ? 'Next lesson' : 'Start here'}</span>
          <h2>${esc(next.title)}</h2><p class="muted">${next.continent} · ${plural(next.codes.length, 'flag')}</p>${peek(next.codes)}</div>`
      : `<div tabindex="0" role="button" class="card action" data-go="#/learn"><span class="kicker">Lessons</span><h2>All ${L.LESSONS.length} done</h2><p class="muted">Keep them fresh with reviews and look-alike drills.</p></div>`;
    const quizCard = `<div tabindex="0" role="button" class="card action" data-act="quick" data-arg="10"><span class="kicker">Quick quiz</span><h2>10 random flags</h2>
      <p class="muted">${KIND[(S.settings.quiz || {}).kind || 'name'][0]}, from anywhere in the world.</p></div>`;

    const recent = S.quizzes.slice().sort((a, b) => b.ts - a.ts).slice(0, 5);
    view.innerHTML = `
      <div class="page-head"><div><h1>${greet}</h1><p>${started ? `${n.learning} learning, ${n.known} known and ${n.mastered} mastered, out of 197.` : 'Learn all 197 flags with short lessons, spaced reviews and quizzes.'}</p></div></div>
      <div class="grid g4">
        <div class="card stat"><div class="label">Mastered</div><div class="value num">${n.mastered}<small>/ 197</small></div><div class="meter"><i style="width:${pct(n.mastered, 197)}%"></i></div></div>
        <div class="card stat"><div class="label">Due for review</div><div class="value num">${due.length}</div><div class="sub">${due.length ? 'Ready now' : upcoming ? `Next ${until(upcoming.due)}` : 'Nothing scheduled yet'}</div></div>
        <div class="card stat"><div class="label">Day streak</div><div class="value num">${streak}<small>${streak === 1 ? 'day' : 'days'}</small></div><div class="sub">${today ? 'Practised today' : streak ? 'Practise today to keep it' : 'Answer anything to start one'}</div></div>
        <div class="card stat"><div class="label">Today</div><div class="value num">${today}<small>/ ${goal}</small></div><div class="meter"><i style="width:${Math.min(100, pct(today, goal))}%;${today >= goal ? 'background:var(--good)' : ''}"></i></div></div>
      </div>
      <div class="hero-actions section">${due.length ? reviewCard + lessonCard : lessonCard + reviewCard}${quizCard}</div>
      <div class="grid g2 section">
        <div class="card">
          <div class="card-head"><h2>World progress</h2><a class="small muted" href="#/progress">Details</a></div>
          ${D.CONTINENTS.map(cn => { const codes = ALL.filter(c => C(c).continent === cn); const k = counts(codes);
            return `<div class="continent-row"><span>${cn}</span>${mbar(codes)}<span class="n num">${k.known + k.mastered}/${codes.length}</span></div>`; }).join('')}
          <div style="margin-top:14px">${legend()}</div>
        </div>
        <div class="stack">
          <div class="card">
            <div class="card-head"><h2>Recent quizzes</h2><a class="small muted" href="#/progress">History</a></div>
            ${recent.length ? recent.map(q => `<div class="list-row"><div class="grow"><div>${esc(q.label)}</div><div class="small faint">${KIND[q.kind][0]} · ${ago(q.ts)}</div></div><span class="score">${q.correct}/${q.total}</span><span class="faint num small" style="width:42px;text-align:right">${pct(q.correct, q.total)}%</span></div>`).join('')
              : '<div class="empty">No quizzes yet. Your attempts will show up here.</div>'}
          </div>
          <div class="card">
            <div class="card-head"><h2>Needs work</h2>${weak.length ? '<a class="small muted" href="#/weak">Practise these</a>' : ''}</div>
            ${weak.length ? `<div class="row wrap" style="gap:12px">${weak.map(c => `<button class="lookalike-btn" data-act="detail" data-arg="${c}" data-list="${weak.join(',')}" data-tip="${esc(C(c).name)}" style="background:none;border:0;padding:0;cursor:pointer">${flag(c, 64, 40)}</button>`).join('')}</div>`
              : '<div class="empty">Flags you miss will collect here so you can drill them.</div>'}
          </div>
        </div>
      </div>`;
  }

  // ---------- learn ----------
  function learn() {
    const now = Date.now(), due = L.dueCodes(S.cards, now), weak = L.weakest(S.cards, 12), next = nextLesson();
    const doneCount = L.LESSONS.filter(l => S.lessons[l.id]).length;
    view.innerHTML = `
      <div class="page-head"><div><h1>Learn</h1><p>Short lessons by region, reviews spaced out so flags stick, and drills for flags that look alike.</p></div></div>
      <div class="grid g3">
        <div class="card stack">
          <div><h2>Daily review</h2><p class="muted small" style="margin-top:6px">Flags come back after 1, 3, 7, 16, 35 and 90 days. Miss one and it starts over.</p></div>
          <button class="btn ${due.length ? 'primary' : ''}" data-go="#/review" ${due.length ? '' : 'disabled'}>${due.length ? `Review ${plural(due.length, 'flag')}` : 'Nothing due'}</button>
        </div>
        <div class="card stack">
          <div><h2>Weak spots</h2><p class="muted small" style="margin-top:6px">The flags you've missed most lately, until they stop being weak.</p></div>
          <button class="btn" data-go="#/weak" ${weak.length ? '' : 'disabled'}>${weak.length ? `Practise ${plural(weak.length, 'flag')}` : 'None yet'}</button>
        </div>
        <div class="card stack">
          <div><h2>Look-alikes</h2><p class="muted small" style="margin-top:6px">${D.GROUPS.length} sets of flags people mix up, side by side with what tells them apart.</p></div>
          <button class="btn" data-act="scroll" data-arg="lookalikes">Compare sets</button>
        </div>
      </div>
      <div class="section">
        <div class="section-head"><h2>Lessons</h2><span class="muted small">${doneCount} of ${L.LESSONS.length} done</span></div>
        ${D.CONTINENTS.map(cn => `<div class="continent-block"><h3>${cn}</h3><div class="lesson-grid">${L.LESSONS.filter(l => l.continent === cn).map(l => {
          const k = counts(l.codes), done = S.lessons[l.id], isNext = next && next.id === l.id;
          return `<div class="card lesson ${isNext ? 'next' : ''}" data-go="#/lesson/${l.id}" tabindex="0" role="link">
            <div class="top"><h3>${esc(l.title)}</h3>${done ? `<span class="done-mark">${check}Done</span>` : isNext ? '<span class="next-tag">Next</span>' : `<span class="faint small">${l.codes.length}</span>`}</div>
            <div class="flags-row">${l.codes.map(c => flag(c, 34, 22)).join('')}</div>
            ${mbar(l.codes, 6)}
            <div class="small faint">${k.known + k.mastered} of ${l.codes.length} known${k.mastered ? ` · ${k.mastered} mastered` : ''}</div>
          </div>`; }).join('')}</div></div>`).join('')}
      </div>
      <div class="section" id="lookalikes">
        <div class="section-head"><h2>Look-alikes</h2><span class="muted small">Open a set to compare, then drill it</span></div>
        <div class="lesson-grid">${D.GROUPS.map(g => `<div class="card group-card" data-go="#/group/${g.id}" tabindex="0" role="link">
          <h3>${esc(g.title)}</h3><div class="flags-row">${g.codes.map(c => flag(c, 48, 30)).join('')}</div>
          <div class="small faint">${g.codes.map(c => esc(C(c).name)).join(', ')}</div></div>`).join('')}</div>
      </div>`;
  }

  // Lesson: study each flag, then practise until each is right (name it, find it, type it).
  function lessonView(id) {
    const l = lessonById(id);
    if (!l) return go('#/learn');
    let i = 0;
    const draw = () => {
      const c = C(l.codes[i]), looks = D.LOOKS[c.code] || [], last = i === l.codes.length - 1;
      view.innerHTML = `<div class="study">
        <div class="session-top"><a class="btn ghost" href="#/learn">${cross}<span class="sr">Back</span></a>
          <div class="title grow">${esc(l.title)} <span class="faint">· study</span></div>
          <button class="btn ghost" data-act="lesson-practice" data-arg="${l.id}">Skip to practice</button></div>
        <div class="card study-card pop">
          <div class="dots">${l.codes.map((_, j) => `<i class="${j === i ? 'on' : j < i ? 'seen' : ''}"></i>`).join('')}</div>
          ${flag(c.code, 440, 260, 'lg', `Flag of ${c.name}`)}
          <div><h1>${esc(c.name)}</h1><p class="meta" style="margin-top:6px">Capital ${esc(c.capital)} · ${esc(c.subregionName)}</p></div>
          <p class="tip">${esc(c.tip)}</p>
          ${looks.length ? `<div><div class="small faint" style="margin-bottom:8px">Don't confuse with</div><div class="lookalikes">${looks.map(o => `<button data-act="detail" data-arg="${o}">${flag(o, 72, 44)}<span>${esc(C(o).name)}</span></button>`).join('')}</div></div>` : ''}
          <div class="note-box"><label for="note">Your memory hook</label><textarea id="note" class="input" rows="2" placeholder="Anything that helps you remember it">${esc(S.notes[c.code] || '')}</textarea></div>
          <div class="row" style="justify-content:center;gap:12px;margin-top:4px">
            <button class="btn" data-act="study-prev" ${i ? '' : 'disabled'}>Back <span class="kbd">&larr;</span></button>
            <button class="btn primary big" data-act="study-next">${last ? 'Start practice' : 'Next'} <span class="kbd">&rarr;</span></button>
          </div>
        </div></div>`;
      $('#note').addEventListener('input', e => setNote(c.code, e.target.value));
    };
    actions['study-prev'] = () => { if (i) { i--; draw(); } };
    actions['study-next'] = () => { if (i < l.codes.length - 1) { i++; draw(); } else startLessonPractice(l); };
    keyHandler = e => {
      if (e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); actions['study-next'](); }
      if (e.key === 'ArrowLeft') actions['study-prev']();
    };
    draw();
  }

  function choicesFor(code, prefer) {
    const pick = L.shuffle(prefer.filter(c => c !== code)).slice(0, 3);
    for (const d of L.distractors(code, 6)) if (pick.length < 3 && !pick.includes(d)) pick.push(d);
    return L.shuffle([code, ...pick]);
  }
  function startLessonPractice(l) {
    const qs = [
      ...L.shuffle(l.codes).map(code => ({ code, kind: 'name', choices: choicesFor(code, l.codes) })),
      ...L.shuffle(l.codes).map(code => ({ code, kind: 'flag', choices: choicesFor(code, l.codes) })),
      ...L.shuffle(l.codes).map(code => ({ code, kind: 'type' })),
    ];
    startSession({ mode: 'lesson', nav: 'learn', title: l.title, queue: qs, requeue: true, lesson: l.id, back: '#/learn' });
  }

  function groupView(id) {
    const gi = D.GROUPS.findIndex(g => g.id === id);
    if (gi < 0) return go('#/learn');
    const g = D.GROUPS[gi], prev = D.GROUPS[gi - 1], next = D.GROUPS[gi + 1];
    view.innerHTML = `<div class="study" style="max-width:1000px">
      <div class="session-top"><a class="btn ghost" href="#/learn">${cross}<span class="sr">Back</span></a><div class="title grow">Look-alikes · ${esc(g.title)}</div>
        <span class="faint small">${gi + 1} of ${D.GROUPS.length}</span></div>
      <div class="card" style="padding:26px">
        <p style="font-size:17px;text-align:center;max-width:680px;margin:0 auto 24px">${esc(g.tip)}</p>
        <div class="compare">${g.codes.map(c => `<button class="item card" data-act="detail" data-arg="${c}" data-list="${g.codes.join(',')}" style="cursor:pointer">
          <span class="fbox" style="height:140px">${flag(c, 220, 140, 'lg', `Flag of ${C(c).name}`)}</span><h3>${esc(C(c).name)}</h3><span class="small muted">${esc(C(c).tip)}</span>${levelPill(c)}</button>`).join('')}</div>
        <div class="row" style="justify-content:center;margin-top:26px;gap:12px">
          ${prev ? `<a class="btn ghost" href="#/group/${prev.id}">&larr; ${esc(prev.title)}</a>` : ''}
          <button class="btn primary big" data-act="drill" data-arg="${g.id}">Drill this set <span class="kbd">Enter</span></button>
          ${next ? `<a class="btn ghost" href="#/group/${next.id}">${esc(next.title)} &rarr;</a>` : ''}
        </div>
      </div></div>`;
    keyHandler = e => {
      if (e.key === 'Enter') { e.preventDefault(); actions.drill(g.id); }
      if (e.key === 'ArrowRight' && next) go(`#/group/${next.id}`);
      if (e.key === 'ArrowLeft' && prev) go(`#/group/${prev.id}`);
    };
  }

  function startReview() {
    const due = L.dueCodes(S.cards, Date.now()).slice(0, 40);
    if (!due.length) { toast('Nothing is due for review right now'); return go('#/learn'); }
    startSession({ mode: 'review', nav: 'learn', title: 'Daily review', queue: L.shuffle(due).map(code => ({ code, kind: 'card' })), requeue: true, back: '#/learn' });
  }
  function startWeak() {
    const weak = L.weakest(S.cards, 12);
    if (!weak.length) { toast('No weak flags yet'); return go('#/learn'); }
    const kinds = ['name', 'flag', 'type'];
    startSession({ mode: 'practice', nav: 'learn', title: 'Weak spots', requeue: true, back: '#/learn',
      queue: L.shuffle(weak).map((code, i) => ({ code, kind: kinds[i % 3], choices: choicesFor(code, D.LOOKS[code] || []) })) });
  }

  // ---------- quiz setup ----------
  const quizCfg = () => ({ scope: 'world', continents: [], subregions: [], groups: [], custom: [], kind: 'name', length: 20, ...(S.settings.quiz || {}) });
  function scopeCodes(q) {
    switch (q.scope) {
      case 'continents': return ALL.filter(c => q.continents.includes(C(c).continent));
      case 'regions': return ALL.filter(c => q.subregions.includes(C(c).subregion));
      case 'countries': return q.custom.filter(C);
      case 'groups': return [...new Set(D.GROUPS.filter(g => q.groups.includes(g.id)).flatMap(g => g.codes))];
      case 'weak': return L.weakest(S.cards, 30);
      default: return ALL;
    }
  }
  function scopeLabel(q) {
    const list = (xs, n) => xs.length <= 3 ? xs.join(', ') : `${xs.slice(0, 2).join(', ')} +${xs.length - 2}`;
    switch (q.scope) {
      case 'continents': return list(q.continents);
      case 'regions': return list(q.subregions.map(id => D.SUBREGIONS.find(s => s.id === id).name));
      case 'countries': return q.custom.length <= 3 ? q.custom.map(c => C(c).name).join(', ') : `${q.custom.length} chosen countries`;
      case 'groups': return `Look-alikes: ${list(D.GROUPS.filter(g => q.groups.includes(g.id)).map(g => g.title))}`;
      case 'weak': return 'Weak spots';
      default: return 'Whole world';
    }
  }
  const qLen = (q, n) => q.length === 'all' ? n : Math.min(q.length, n);
  // Same scope + type + length = comparable attempts for "personal best".
  const qKey = q => [q.scope, q.kind, q.length, q.scope === 'continents' ? q.continents.slice().sort() : q.scope === 'regions' ? q.subregions.slice().sort() : q.scope === 'groups' ? q.groups.slice().sort() : q.scope === 'countries' ? q.custom.slice().sort() : ''].join('|');

  let pickFilter = '';
  function quizSetup() {
    const q = quizCfg();
    const setQ = patch => { S.settings.quiz = { ...q, ...patch }; save(); quizSetup(); };
    const codes = scopeCodes(q), n = qLen(q, codes.length);
    const best = S.quizzes.filter(x => x.key === qKey(q)).sort((a, b) => b.correct / b.total - a.correct / a.total || a.ms - b.ms)[0];
    const toggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
    const pickShown = () => { const f = L.norm(pickFilter); return D.COUNTRIES.filter(c => !f || L.norm([c.name, c.capital, c.subregionName, c.continent, ...c.aliases].join(' ')).includes(f)).map(c => c.code); };
    const scopeBody = {
      world: `<p class="muted">All 197 flags. Pick a length below for a random set.</p>`,
      continents: `<div class="chips">${D.CONTINENTS.map(cn => `<button class="chip ${q.continents.includes(cn) ? 'on' : ''}" data-act="q-cont" data-arg="${cn}">${cn} <span class="faint">${ALL.filter(c => C(c).continent === cn).length}</span></button>`).join('')}</div>`,
      regions: D.CONTINENTS.map(cn => `<div class="sub-group"><span class="faint">${cn}</span><div class="chips">${D.SUBREGIONS.filter(s => s.continent === cn).map(s => `<button class="chip ${q.subregions.includes(s.id) ? 'on' : ''}" data-act="q-sub" data-arg="${s.id}">${esc(s.name)} <span class="faint">${ALL.filter(c => C(c).subregion === s.id).length}</span></button>`).join('')}</div></div>`).join(''),
      countries: `<div class="row wrap"><div class="search grow">${searchIcon}<input class="input" id="pick-q" placeholder="Search countries, capitals or regions" value="${esc(pickFilter)}"></div>
          <button class="btn" data-act="pick-all">Select shown</button><button class="btn ghost" data-act="pick-none">Clear</button></div>
          <div class="small muted" style="margin-top:10px">${q.custom.length} selected</div><div class="pick-list" id="pick-list"></div>`,
      groups: `<div class="row" style="margin-bottom:12px"><button class="btn" data-act="q-groups-all">${q.groups.length === D.GROUPS.length ? 'Clear all' : 'Select all sets'}</button></div>
          <div class="chips">${D.GROUPS.map(g => `<button class="chip ${q.groups.includes(g.id) ? 'on' : ''}" data-act="q-group" data-arg="${g.id}">${g.codes.slice(0, 3).map(c => flag(c, 24, 15)).join('')} ${esc(g.title)}</button>`).join('')}</div>`,
      weak: `<p class="muted">${codes.length ? `Your ${codes.length} weakest flags, based on recent misses.` : 'Nothing here yet. Flags you miss will show up as weak spots.'}</p>`,
    }[q.scope];

    view.innerHTML = `
      <div class="page-head"><div><h1>Quiz</h1><p>Test yourself on any part of the world. Every answer counts toward your progress.</p></div></div>
      <div class="quick">
        <button data-act="quick" data-arg="10"><b>Random 10</b><span>${KIND[q.kind][0]}, whole world</span></button>
        <button data-act="quick" data-arg="25"><b>Random 25</b><span>${KIND[q.kind][0]}, whole world</span></button>
        <button data-act="quick" data-arg="all"><b>All 197</b><span>${KIND[q.kind][0]}, the full set</span></button>
      </div>
      <div class="setup section">
        <div>
          <div class="card"><div class="step-label">1 · What to quiz</div>
            <div class="seg" style="margin-bottom:16px">${[['world', 'Whole world'], ['continents', 'Continents'], ['regions', 'Regions'], ['countries', 'Pick countries'], ['groups', 'Look-alikes'], ['weak', 'Weak spots']]
              .map(([id, t]) => `<button class="${q.scope === id ? 'on' : ''}" data-act="q-scope" data-arg="${id}">${t}</button>`).join('')}</div>
            ${scopeBody}
          </div>
          <div class="card"><div class="step-label">2 · Question type</div>
            <div class="kinds">${Object.entries(KIND).map(([id, [t, d]]) => `<button class="kind ${q.kind === id ? 'on' : ''}" data-act="q-kind" data-arg="${id}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>
          </div>
          <div class="card"><div class="step-label">3 · Length</div>
            <div class="chips">${[10, 20, 50, 'all'].map(len => `<button class="chip ${q.length === len ? 'on' : ''}" data-act="q-len" data-arg="${len}">${len === 'all' ? `All${codes.length ? ` (${codes.length})` : ''}` : len}</button>`).join('')}</div>
          </div>
        </div>
        <div class="card summary-card stack">
          <div><div class="step-label">Your quiz</div><div class="count num">${n}</div><div class="muted">${n === 1 ? 'question' : 'questions'}</div></div>
          <div><div style="font-weight:650">${esc(scopeLabel(q) || 'Nothing selected')}</div><div class="small muted">${KIND[q.kind][0]}${codes.length > n ? ` · random ${n} of ${codes.length}` : ''}</div></div>
          ${best ? `<div class="small muted">Best: <b class="num" style="color:var(--text)">${best.correct}/${best.total}</b> in ${dur(best.ms)} · ${ago(best.ts)}</div>` : ''}
          <button class="btn primary big" data-act="q-start" ${n ? '' : 'disabled'} style="width:100%">Start quiz <span class="kbd">Enter</span></button>
        </div>
      </div>`;

    Object.assign(actions, {
      'q-scope': s => { pickFilter = ''; setQ({ scope: s }); },
      'q-cont': cn => setQ({ continents: toggle(q.continents, cn) }),
      'q-sub': id => setQ({ subregions: toggle(q.subregions, id) }),
      'q-group': id => setQ({ groups: toggle(q.groups, id) }),
      'q-groups-all': () => setQ({ groups: q.groups.length === D.GROUPS.length ? [] : D.GROUPS.map(g => g.id) }),
      'q-kind': k => setQ({ kind: k }),
      'q-len': len => setQ({ length: len === 'all' ? 'all' : +len }),
      'q-start': () => n && startQuiz(q),
      'pick-all': () => setQ({ custom: [...new Set([...q.custom, ...pickShown()])] }),
      'pick-none': () => setQ({ custom: [] }),
    });
    keyHandler = e => { if (e.key === 'Enter' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON' && n) startQuiz(q); };

    if (q.scope === 'countries') {
      const input = $('#pick-q');
      const drawList = () => {
        const shown = pickShown();
        $('#pick-list').innerHTML = shown.length ? D.COUNTRIES.filter(c => shown.includes(c.code)).sort((a, b) => a.name.localeCompare(b.name)).map(c => `<label class="pick">
          <input type="checkbox" data-code="${c.code}" ${q.custom.includes(c.code) ? 'checked' : ''}>${flag(c.code, 36, 22)}<span class="grow">${esc(c.name)}</span><span class="small faint">${esc(c.subregionName)}</span></label>`).join('')
          : '<div class="empty">No matches</div>';
      };
      input.addEventListener('input', () => { pickFilter = input.value; drawList(); });
      $('#pick-list').addEventListener('change', e => {
        const code = e.target.dataset.code; if (!code) return;
        S.settings.quiz = { ...q, custom: toggle(q.custom, code) }; save();
        const y = $('#pick-list').scrollTop; quizSetup(); $('#pick-list').scrollTop = y;
      });
      drawList();
      if (pickFilter) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    }
  }
  function startQuiz(q, remember = true) {
    const codes = scopeCodes(q);
    if (!codes.length) return;
    if (remember) { S.settings.quiz = q; save(); }
    startSession({ mode: 'quiz', nav: 'quiz', title: scopeLabel(q), queue: L.buildQuiz(codes, q.kind, qLen(q, codes.length)), cfg: q, back: '#/quiz' });
  }

  // ---------- sessions: one engine for quizzes, lessons, reviews and drills ----------
  function startSession(s) {
    session = { i: 0, log: [], start: Date.now(), answered: false, ...s };
    if (/^#\/(review|weak)/.test(location.hash)) location.replace('#/play'); else go('#/play');
  }
  function endSession() { clearInterval(sessionTick); clearTimeout(session && session.timer); session = null; }

  function playView() {
    const s = session;
    if (!s || s.done) return go('#/');
    const q = s.queue[s.i];
    const firsts = s.log.filter(x => !x.retry);
    const right = firsts.filter(x => x.ok).length;
    const total = s.queue.filter(x => !x.retry).length;
    const pos = s.queue.slice(0, s.i).filter(x => !x.retry).length + (q.retry ? 0 : 1);
    s.answered = false; s.revealed = false;
    const c = C(q.code);
    let body;
    if (q.kind === 'name') {
      body = `<div class="prompt"><div class="ask">Which country's flag is this?</div><div class="stage">${flag(q.code, 440, 260, 'lg', 'Flag to identify')}</div></div>
        <div class="choices">${q.choices.map((o, j) => `<button class="choice" data-act="pick" data-arg="${o}"><span class="kbd">${j + 1}</span>${esc(C(o).name)}</button>`).join('')}</div>`;
    } else if (q.kind === 'flag') {
      body = `<div class="prompt"><div class="ask">Which is the flag of</div><div class="country">${esc(c.name)}</div></div>
        <div class="choices flags-grid">${q.choices.map((o, j) => `<button class="choice flagc" data-act="pick" data-arg="${o}" aria-label="Option ${j + 1}"><span class="kbd">${j + 1}</span>${flag(o, 240, 120, '', `Option ${j + 1}`)}</button>`).join('')}</div>`;
    } else {
      const card = q.kind === 'card';
      body = `<div class="prompt"><div class="ask">${card ? 'Which country is this? Type it, or reveal and grade yourself' : 'Type the country'}</div><div class="stage">${flag(q.code, 440, 260, 'lg', 'Flag to identify')}</div></div>
        <form class="type-row" id="type-form" autocomplete="off"><input class="input" id="type-in" placeholder="Country name" spellcheck="false" autocapitalize="off" autocomplete="off">
          <button class="btn primary" type="submit">Check</button></form>
        <div class="feedback-actions">${card ? '<button class="btn" data-act="reveal">Show answer <span class="kbd">Space</span></button>' : '<button class="btn ghost" data-act="dunno">I don\'t know</button>'}</div>`;
    }
    view.innerHTML = `<div class="session">
      <div class="session-top"><button class="btn ghost" data-act="quit" title="Leave (Esc twice)">${cross}<span class="sr">Leave</span></button>
        <div class="title">${esc(s.title)}</div><div class="progress"><i style="width:${pct(pos - 1, total)}%"></i></div>
        <div class="session-stats"><span><b>${Math.min(pos, total)}</b>/${total}</span><span><b>${right}</b> right</span>${s.mode === 'quiz' ? `<span id="clock">${dur(Date.now() - s.start)}</span>` : ''}</div></div>
      <div id="qa">${body}</div><div id="fb"></div></div>`;
    clearInterval(sessionTick);
    if (s.mode === 'quiz') sessionTick = setInterval(() => { const el = $('#clock'); if (el) el.textContent = dur(Date.now() - s.start); }, 1000);
    if (q.kind === 'type' || q.kind === 'card') {
      const input = $('#type-in');
      input.focus();
      $('#type-form').addEventListener('submit', e => { e.preventDefault(); if (!s.answered && input.value.trim()) submitTyped(input.value); });
      input.addEventListener('keydown', e => { if (q.kind === 'card' && e.key === ' ' && !input.value) { e.preventDefault(); reveal(); } });
    }
    // Load the next question's flags now so it appears instantly.
    const nx = s.queue[s.i + 1];
    if (nx) for (const code of nx.choices || [nx.code]) new Image().src = `flags/${code}.svg`;

    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); return quit(); }
      if (s.answered) {
        if (e.key === 'Enter' || (e.key === ' ' && e.target.tagName !== 'INPUT')) { e.preventDefault(); advance(); }
        return;
      }
      // preventDefault: the next question's input gets focus during this keydown and would receive the digit
      if (s.revealed) { if (e.key === '1') { e.preventDefault(); grade(false); } if (e.key === '2' || e.key === 'Enter') { e.preventDefault(); grade(true); } return; }
      if (q.choices && /^[1-4]$/.test(e.key) && e.target.tagName !== 'INPUT') { e.preventDefault(); pick(q.choices[+e.key - 1]); }
    };
  }
  let quitAt = 0;
  function quit() {
    if (Date.now() - quitAt < 2000 || session.log.length === 0) { const back = session.back; endSession(); return go(back); }
    quitAt = Date.now(); toast('Press Esc again to leave. Answers so far are saved.');
  }
  function settle(ok, given) {
    const s = session, q = s.queue[s.i];
    s.answered = true;
    answer(q.code, ok);
    s.log.push({ code: q.code, kind: q.kind, ok, given, retry: !!q.retry });
    if (!ok && s.requeue) {
      const again = { ...q, retry: true, choices: q.choices && L.shuffle(q.choices) };
      s.queue.splice(Math.min(s.i + 3, s.queue.length), 0, again);
    }
    const c = C(q.code), g = given && C(given) && given !== q.code ? C(given) : null;
    const note = S.notes[q.code] ? `<div class="note-view" style="margin-top:6px">${esc(S.notes[q.code])}</div>` : '';
    $('#fb').innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}"><span class="icon">${ok ? check : cross}</span><div class="body">
      <div><span class="verdict">${ok ? 'Correct' : 'Not quite'}</span> · <b>${esc(c.name)}</b> <span class="faint small">${esc(c.capital)}</span></div>
      <div class="tip">${esc(c.tip)}</div>${note}
      ${g ? `<div class="confused"><div>${flag(q.code, 54, 34)}${esc(c.name)}</div><span class="faint small">vs your answer</span><div>${flag(g.code, 54, 34)}${esc(g.name)}</div></div>` : ''}
      </div></div>
      <div class="feedback-actions"><button class="btn ${ok ? '' : 'primary'}" data-act="next">${s.i + 1 >= s.queue.length ? 'See results' : 'Next'} <span class="kbd">Enter</span></button></div>`;
    const bar = $('.session-stats'); if (bar) bar.children[1].innerHTML = `<b>${s.log.filter(x => !x.retry && x.ok).length}</b> right`;
    // Right answers move on by themselves; misses wait so you can look.
    if (ok) s.timer = setTimeout(advance, q.kind === 'card' ? 1100 : 950);
  }
  function pick(code) {
    const s = session, q = s.queue[s.i];
    if (s.answered) return;
    const ok = code === q.code;
    $('#qa').classList.add('answered');
    document.querySelectorAll('.choice').forEach(b => {
      const o = b.dataset.arg;
      b.classList.add(o === q.code ? 'correct' : o === code ? 'wrong' : 'dim');
      if (q.kind === 'flag') b.insertAdjacentHTML('beforeend', `<span class="reveal-name">${esc(C(o).name)}</span>`);
    });
    settle(ok, code);
  }
  function submitTyped(text) {
    const s = session, q = s.queue[s.i];
    const ok = L.matches(text, q.code);
    const input = $('#type-in');
    input.disabled = true; input.classList.add(ok ? 'correct' : 'wrong');
    if (!ok) input.parentElement.classList.add('shake');
    // If the text was clearly some other country, show that flag next to the right one.
    const other = ok ? null : ALL.find(c => c !== q.code && L.matches(text, c));
    document.querySelectorAll('.feedback-actions [data-act="reveal"], .feedback-actions [data-act="dunno"]').forEach(b => b.remove());
    settle(ok, other);
  }
  function reveal() {
    const s = session, q = s.queue[s.i];
    if (s.answered || s.revealed) return;
    s.revealed = true;
    const c = C(q.code), input = $('#type-in');
    input.disabled = true; input.blur();
    $('.feedback-actions').innerHTML = '';
    $('#fb').innerHTML = `<div class="feedback"><div class="body" style="text-align:center;align-items:center">
        <div style="font-size:24px;font-weight:750">${esc(c.name)}</div><div class="faint small">${esc(c.capital)} · ${esc(c.subregionName)}</div>
        <div class="tip">${esc(c.tip)}</div>${S.notes[q.code] ? `<div class="note-view">${esc(S.notes[q.code])}</div>` : ''}</div></div>
      <div class="feedback-actions"><button class="btn" data-act="grade" data-arg="0">Missed it <span class="kbd">1</span></button>
        <button class="btn primary" data-act="grade" data-arg="1">Got it <span class="kbd">2</span></button></div>`;
  }
  function grade(ok) {
    const s = session;
    if (!s.revealed || s.answered) return;
    s.answered = true;
    const q = s.queue[s.i];
    answer(q.code, ok);
    s.log.push({ code: q.code, kind: q.kind, ok, retry: !!q.retry });
    if (!ok) s.queue.splice(Math.min(s.i + 3, s.queue.length), 0, { ...q, retry: true });
    advance();
  }
  function advance() {
    const s = session;
    if (!s || !s.answered) return;
    clearTimeout(s.timer);
    s.i++;
    if (s.i >= s.queue.length) return finish();
    playView();
  }

  function finish() {
    const s = session;
    clearInterval(sessionTick);
    s.done = true; s.ms = Date.now() - s.start;
    const firsts = s.log.filter(x => !x.retry);
    s.correct = firsts.filter(x => x.ok).length; s.total = firsts.length;
    s.misses = firsts.filter(x => !x.ok).map(x => ({ code: x.code, given: x.given || null }));
    if (s.mode === 'quiz') {
      const key = qKey(s.cfg);
      const prior = S.quizzes.filter(x => x.key === key);
      s.best = prior.length > 0 && prior.every(x => s.correct / s.total > x.correct / x.total || (s.correct / s.total === x.correct / x.total && s.ms < x.ms));
      S.quizzes.push({ ts: Date.now(), label: s.title, kind: s.cfg.kind, key, total: s.total, correct: s.correct, ms: s.ms, misses: s.misses });
      if (S.quizzes.length > 1000) S.quizzes = S.quizzes.slice(-1000);
    }
    if (s.mode === 'lesson') S.lessons[s.lesson] = { done: Date.now(), acc: pct(s.correct, s.total) };
    save();
    go('#/results');
  }

  function resultsView() {
    const s = session;
    if (!s || !s.done) return go('#/');
    const p = pct(s.correct, s.total), R = 56, circ = 2 * Math.PI * R;
    const headline = p === 100 ? 'Perfect run' : p >= 90 ? 'Excellent' : p >= 75 ? 'Solid work' : p >= 50 ? 'Getting there' : 'Keep at it';
    const uniqMiss = [...new Map(s.misses.map(m => [m.code, m])).values()];
    const l = s.lesson && lessonById(s.lesson), nl = l && nextLesson();
    const title = { quiz: headline, lesson: `${l ? esc(l.title) : 'Lesson'} complete`, review: 'Review done', practice: 'Practice done' }[s.mode];
    const sub = {
      quiz: s.mode === 'quiz' && `${esc(s.title)} · ${KIND[s.cfg.kind][0]}${s.best ? ' · <b style="color:var(--good)">New personal best</b>' : ''}`,
      lesson: 'These flags are now in your review schedule and will come back tomorrow.',
      review: `${plural(new Set(s.log.map(x => x.code)).size, 'flag')} reviewed. Misses come back sooner.`,
      practice: 'Practised flags will come back in your reviews.',
    }[s.mode];
    let buttons;
    if (s.mode === 'quiz') buttons = `${uniqMiss.length ? '<button class="btn primary" data-act="retry-miss">Retry the ones I missed</button>' : ''}
      <button class="btn ${uniqMiss.length ? '' : 'primary'}" data-act="again">Same quiz again</button><a class="btn ghost" href="#/quiz">New quiz</a>`;
    else if (s.mode === 'lesson') buttons = `${nl ? `<a class="btn primary" href="#/lesson/${nl.id}">Next: ${esc(nl.title)}</a>` : ''}
      <button class="btn" data-act="quiz-lesson">Quiz this lesson</button><a class="btn ghost" href="#/learn">Back to Learn</a>`;
    else buttons = `<a class="btn primary" href="#/">Home</a><a class="btn ghost" href="#/learn">Learn</a>`;
    const shownCodes = s.mode === 'lesson' && l ? l.codes : [...new Set(s.log.map(x => x.code))];
    view.innerHTML = `<div class="session">
      <div class="card results-hero">
        <div class="ring"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="${R}" fill="none" stroke="var(--surface-3)" stroke-width="10"/>
          <circle cx="66" cy="66" r="${R}" fill="none" stroke="${p >= 75 ? 'var(--good)' : 'var(--accent)'}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${circ * p / 100} ${circ}"/></svg>
          <div class="v"><div><b class="num">${p}%</b><span>first try</span></div></div></div>
        <div class="stack grow" style="min-width:240px"><div><h1>${title}</h1><p class="muted" style="margin-top:6px">${sub}</p></div>
          <div class="row wrap" style="gap:28px"><div><div class="faint small">Score</div><b class="num" style="font-size:20px">${s.correct}/${s.total}</b></div>
            <div><div class="faint small">Time</div><b class="num" style="font-size:20px">${dur(s.ms)}</b></div>
            <div><div class="faint small">Per question</div><b class="num" style="font-size:20px">${(s.ms / 1000 / Math.max(1, s.log.length)).toFixed(1)}s</b></div></div>
          <div class="row wrap">${buttons}</div></div>
      </div>
      ${uniqMiss.length ? `<div class="section"><div class="section-head"><h2>Missed</h2><span class="muted small">${plural(uniqMiss.length, 'flag')}</span></div>
        <div class="miss-list">${uniqMiss.map(m => `<div class="card miss" data-act="detail" data-arg="${m.code}" data-list="${uniqMiss.map(x => x.code).join(',')}">${flag(m.code, 72, 46)}
          <div><div class="name">${esc(C(m.code).name)}</div>${m.given && C(m.given) ? `<div class="given">You said ${esc(C(m.given).name)}</div>` : '<div class="given">Not answered</div>'}</div></div>`).join('')}</div></div>` : ''}
      <div class="section"><div class="section-head"><h2>Where these stand</h2>${legend(shownCodes)}</div>
        <div class="tiles" style="--tile:120px">${shownCodes.map(c => tile(c, shownCodes)).join('')}</div></div>
    </div>`;
    Object.assign(actions, {
      'retry-miss': () => startSession({ ...s, i: 0, log: [], start: Date.now(), done: false, best: false, title: `${s.cfg ? scopeLabel(s.cfg) : s.title} (missed)`,
        queue: L.buildQuiz(uniqMiss.map(m => m.code), s.cfg.kind, uniqMiss.length), cfg: { ...s.cfg, scope: 'countries', custom: uniqMiss.map(m => m.code), length: 'all' } }),
      again: () => startQuiz(s.cfg, false),
      'quiz-lesson': () => startQuiz({ ...quizCfg(), scope: 'countries', custom: l.codes, length: 'all', kind: 'mixed' }, false),
    });
    const shownAt = Date.now();
    keyHandler = e => { if (e.key === 'Enter' && Date.now() - shownAt > 700 && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') { const b = view.querySelector('.results-hero .btn.primary'); if (b) { e.preventDefault(); b.click(); } } };
  }

  // ---------- browse ----------
  const B = { mode: 'area', q: '', cont: '', hide: false, revealed: new Set() };
  function tile(code, list) {
    const c = C(code), l = levelOf(code), hidden = B.hide && !B.revealed.has(code) && location.hash.startsWith('#/browse');
    return `<button class="tile" data-act="tile" data-arg="${code}" data-list="${list.join(',')}" ${hidden ? 'data-hidden="1"' : ''}>
      <i class="dot m-${l.id}" data-tip="${l.name}"></i><span class="fbox" style="height:72px">${flag(code, 116, 72, '', hidden ? 'Hidden flag' : `Flag of ${c.name}`)}</span>
      <span class="name ${hidden ? 'hidden' : ''}">${hidden ? 'Hidden' : esc(c.name)}</span></button>`;
  }
  function browse(mode) {
    if (mode) B.mode = mode;
    view.innerHTML = `
      <div class="page-head"><div><h1>Browse</h1><p>Every flag, labeled. Turn on <b>Hide names</b> to test yourself as you scroll.</p></div>
        <div class="seg">${[['area', 'By area'], ['country', 'By country'], ['all', 'All flags']].map(([id, t]) => `<button class="${B.mode === id ? 'on' : ''}" data-act="b-mode" data-arg="${id}">${t}</button>`).join('')}</div></div>
      <div class="toolbar">
        <div class="search">${searchIcon}<input class="input" id="b-q" placeholder="Search by country, capital or region  ( / )" value="${esc(B.q)}"></div>
        <div class="chips">${['', ...D.CONTINENTS].map(cn => `<button class="chip ${B.cont === cn ? 'on' : ''}" data-act="b-cont" data-arg="${cn}">${cn || 'All'}</button>`).join('')}</div>
        <label class="toggle"><input type="checkbox" id="b-hide" ${B.hide ? 'checked' : ''}>Hide names</label>
      </div>
      <div id="b-list"></div>`;
    const input = $('#b-q');
    input.addEventListener('input', () => { B.q = input.value; drawBrowse(); });
    $('#b-hide').addEventListener('change', e => { B.hide = e.target.checked; B.revealed.clear(); drawBrowse(); });
    Object.assign(actions, {
      'b-mode': m => { B.mode = m; browse(); },
      'b-cont': cn => { B.cont = cn; browse(); },
    });
    keyHandler = e => { if (e.key === '/' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') { e.preventDefault(); input.focus(); } };
    drawBrowse();
    if (B.q) { input.focus(); input.setSelectionRange(B.q.length, B.q.length); }
  }
  function drawBrowse() {
    const f = L.norm(B.q);
    const shown = D.COUNTRIES.filter(c => (!B.cont || c.continent === B.cont) &&
      (!f || L.norm([c.name, c.capital, c.subregionName, c.continent, ...c.aliases].join(' ')).includes(f)));
    const az = shown.slice().sort((a, b) => a.name.localeCompare(b.name));
    const el = $('#b-list');
    if (!shown.length) { el.innerHTML = '<div class="empty card">No flags match that search.</div>'; return; }
    if (B.mode === 'all') {
      el.innerHTML = `<div class="muted small" style="margin-bottom:12px">${plural(az.length, 'flag')}, A to Z</div><div class="tiles">${az.map(c => tile(c.code, az.map(x => x.code))).join('')}</div>`;
    } else if (B.mode === 'country') {
      let letter = '';
      const list = az.map(x => x.code).join(',');
      el.innerHTML = `<div class="card" style="padding:6px 8px"><table class="table"><thead><tr><th style="width:84px">Flag</th><th>Country</th><th>Capital</th><th>Region</th><th>Progress</th></tr></thead><tbody>${az.map(c => {
        const head = c.name[0] !== letter ? (letter = c.name[0], `<tr class="letter"><td colspan="5">${letter}</td></tr>`) : '';
        const r = S.cards[c.code], hidden = B.hide && !B.revealed.has(c.code);
        return `${head}<tr class="click" data-act="tile" data-arg="${c.code}" data-list="${list}" ${hidden ? 'data-hidden="1"' : ''}><td>${flag(c.code, 60, 36)}</td>
          <td><b>${hidden ? '<span class="faint">Hidden, click to reveal</span>' : esc(c.name)}</b></td><td class="muted">${hidden ? '' : esc(c.capital)}</td><td class="muted small">${esc(c.subregionName)}</td>
          <td>${levelPill(c.code)}${r && r.seen ? ` <span class="faint small num">${r.right}/${r.seen}</span>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
    } else {
      el.innerHTML = D.CONTINENTS.filter(cn => shown.some(c => c.continent === cn)).map(cn => {
        const cc = shown.filter(c => c.continent === cn);
        const all = ALL.filter(c => C(c).continent === cn);
        return `<div class="area"><div class="section-head"><h2>${cn}</h2><span class="muted small">${plural(cc.length, 'flag')}</span></div>${mbar(all, 6)}
          ${D.SUBREGIONS.filter(s => s.continent === cn && cc.some(c => c.subregion === s.id)).map(s => {
            const sc = cc.filter(c => c.subregion === s.id).map(c => c.code);
            return `<h3>${esc(s.name)}</h3><div class="tiles">${sc.map(code => tile(code, shown.map(x => x.code))).join('')}</div>`; }).join('')}</div>`;
      }).join('');
    }
  }

  // ---------- detail sheet ----------
  let sheet = null;
  function openDetail(code, list) {
    sheet = { code, list: list && list.length ? list : [code] };
    drawDetail();
  }
  function drawDetail() {
    const { code, list } = sheet, c = C(code), r = S.cards[code], i = list.indexOf(code);
    const looks = D.LOOKS[code] || [], groups = D.GROUPS.filter(g => g.codes.includes(code));
    const m = $('#modal');
    m.hidden = false;
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(c.name)}">
      <div class="sheet-flag">${flag(code, 380, 210, 'lg', `Flag of ${c.name}`)}
        ${list.length > 1 ? `<button class="sheet-nav prev" data-act="d-step" data-arg="-1" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button class="sheet-nav next" data-act="d-step" data-arg="1" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>` : ''}
        <button class="btn ghost sheet-close" data-act="close" aria-label="Close">${cross}</button></div>
      <div class="sheet-body">
        <div class="row" style="justify-content:space-between;align-items:flex-start"><div><h1>${esc(c.name)}</h1><p class="muted" style="margin-top:4px">${esc(c.subregionName)} · ${c.continent}</p></div>${levelPill(code)}</div>
        <p style="font-size:16px">${esc(c.tip)}</p>
        <div class="facts"><div><span>Capital</span><b>${esc(c.capital)}</b></div>
          <div><span>Your answers</span><b class="num">${r && r.seen ? `${r.right} of ${r.seen} right` : 'None yet'}</b></div>
          <div><span>Next review</span><b>${r && r.box ? until(r.due) : 'Not started'}</b></div></div>
        ${r && r.hist ? `<div><div class="small faint" style="margin-bottom:6px">Last ${r.hist.length} answers, oldest first · last seen ${ago(r.last)}</div><div class="row" style="gap:4px">${r.hist.split('').map(x => `<i style="width:14px;height:14px;border-radius:3px;background:${x === '1' ? 'var(--good)' : 'var(--bad)'}" data-tip="${x === '1' ? 'Right' : 'Missed'}"></i>`).join('')}</div></div>` : ''}
        ${looks.length ? `<div><div class="small faint" style="margin-bottom:8px">Looks like</div><div class="lookalikes" style="justify-content:flex-start">${looks.map(o => `<button data-act="d-go" data-arg="${o}">${flag(o, 72, 44)}<span>${esc(C(o).name)}</span></button>`).join('')}</div></div>` : ''}
        <div class="note-box" style="max-width:none"><label for="d-note">Your memory hook</label><textarea id="d-note" class="input" rows="2" placeholder="Anything that helps you remember it">${esc(S.notes[code] || '')}</textarea></div>
        ${groups.length ? `<div class="row wrap">${groups.map(g => `<a class="btn" href="#/group/${g.id}">Compare: ${esc(g.title)}</a>`).join('')}</div>` : ''}
        ${list.length > 1 ? `<div class="faint small" style="text-align:center">${i + 1} of ${list.length} · use the arrow keys</div>` : ''}
      </div></div>`;
    $('#d-note').addEventListener('input', e => setNote(code, e.target.value));
  }
  function closeModal() { const m = $('#modal'); if (!m.hidden) { m.hidden = true; m.innerHTML = ''; sheet = null; } }
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  let noteTimer;
  function setNote(code, text) {
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { if (text.trim()) S.notes[code] = text; else delete S.notes[code]; save(); }, 300);
  }

  // ---------- progress ----------
  let wallFilter = '', histAll = false;
  function progress() {
    const cards = Object.values(S.cards), seen = cards.reduce((a, r) => a + r.seen, 0), right = cards.reduce((a, r) => a + r.right, 0);
    const n = counts(ALL), now = Date.now();
    const qs = S.quizzes.slice().sort((a, b) => b.ts - a.ts);
    view.innerHTML = `
      <div class="page-head"><div><h1>Progress</h1><p>Which flags you know, how your quizzes went, and when you practised.</p></div></div>
      <div class="grid g4">
        <div class="card stat"><div class="label">Known or mastered</div><div class="value num">${n.known + n.mastered}<small>/ 197</small></div><div class="sub">${n.mastered} mastered</div></div>
        <div class="card stat"><div class="label">Answers</div><div class="value num">${seen.toLocaleString()}</div><div class="sub">${pct(right, seen)}% right overall</div></div>
        <div class="card stat"><div class="label">Quizzes taken</div><div class="value num">${S.quizzes.length}</div><div class="sub">${S.quizzes.length ? `${pct(S.quizzes.reduce((a, q) => a + q.correct, 0), S.quizzes.reduce((a, q) => a + q.total, 0))}% average` : 'None yet'}</div></div>
        <div class="card stat"><div class="label">Lessons done</div><div class="value num">${Object.keys(S.lessons).length}<small>/ ${L.LESSONS.length}</small></div><div class="meter"><i style="width:${pct(Object.keys(S.lessons).length, L.LESSONS.length)}%"></i></div></div>
      </div>

      <div class="card section">
        <div class="card-head"><h2>Every flag</h2>${legend(ALL)}</div>
        ${mbar(ALL, 12)}
        <div class="chips" style="margin:18px 0 16px">${[['', 'All'], ...L.LEVELS.map(l => [l.id, l.name])].map(([id, t]) => `<button class="chip ${wallFilter === id ? 'on' : ''}" data-act="wall" data-arg="${id}">${t}</button>`).join('')}</div>
        ${D.CONTINENTS.map(cn => { const codes = ALL.filter(c => C(c).continent === cn); return `<div style="margin-top:14px"><div class="small faint" style="margin-bottom:8px;font-weight:650">${cn}</div><div class="wall">${codes.map(c => {
          const l = levelOf(c), r = S.cards[c];
          return `<button class="${wallFilter && l.id !== wallFilter ? 'faded' : ''}" data-act="detail" data-arg="${c}" data-list="${codes.join(',')}" data-tip="<b>${esc(C(c).name)}</b><br>${l.name}${r && r.seen ? ` · ${r.right}/${r.seen} right` : ''}">${flag(c, 46, 30)}<i class="m-${l.id}"></i></button>`; }).join('')}</div></div>`; }).join('')}
      </div>

      <div class="grid g2 section">
        <div class="card"><div class="card-head"><h2>By region</h2><span class="small faint">known or mastered</span></div>
          ${D.SUBREGIONS.map(s => { const codes = ALL.filter(c => C(c).subregion === s.id), k = counts(codes);
            return `<div class="continent-row" style="grid-template-columns:170px 1fr 52px"><span class="small">${esc(s.name)}</span>${mbar(codes, 8)}<span class="n num">${k.known + k.mastered}/${codes.length}</span></div>`; }).join('')}
        </div>
        <div class="stack">
          <div class="card"><div class="card-head"><h2>Activity</h2><span class="small faint">answers per day, last 20 weeks</span></div>${heatmap(now)}</div>
          <div class="card"><div class="card-head"><h2>Quiz scores</h2><span class="small faint">${S.quizzes.length > 40 ? 'last 40, ' : ''}first-try accuracy</span></div>
            ${S.quizzes.length >= 2 ? lineChart(S.quizzes.slice().sort((a, b) => a.ts - b.ts).slice(-40)) : '<div class="empty">Take two or more quizzes to see your trend.</div>'}</div>
        </div>
      </div>

      <div class="card section"><div class="card-head"><h2>Quiz history</h2><span class="small faint">${plural(S.quizzes.length, 'attempt')}</span></div>
        ${qs.length ? `<table class="table history"><thead><tr><th>When</th><th>Quiz</th><th>Score</th><th>Time</th><th>Missed</th></tr></thead><tbody>
          ${(histAll ? qs : qs.slice(0, 15)).map(q => `<tr><td class="small muted" style="white-space:nowrap">${new Date(q.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} ${new Date(q.ts).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</td>
            <td><div>${esc(q.label)}</div><div class="small faint">${KIND[q.kind][0]}</div></td>
            <td style="white-space:nowrap"><span class="score">${q.correct}/${q.total}</span> <span class="faint small num">${pct(q.correct, q.total)}%</span></td><td class="num muted">${dur(q.ms)}</td>
            <td class="misses"><div class="mini-flags">${q.misses.slice(0, 10).map(m => `<button style="background:none;border:0;padding:0;cursor:pointer" data-act="detail" data-arg="${m.code}" data-list="${q.misses.map(x => x.code).join(',')}" data-tip="${esc(C(m.code) ? C(m.code).name : m.code)}">${C(m.code) ? flag(m.code, 30, 20) : ''}</button>`).join('')}${q.misses.length > 10 ? `<span class="small faint">+${q.misses.length - 10}</span>` : ''}${q.misses.length ? '' : '<span class="small faint">None</span>'}</div></td></tr>`).join('')}
          </tbody></table>${qs.length > 15 && !histAll ? '<div style="text-align:center;margin-top:12px"><button class="btn ghost" data-act="hist-all">Show all</button></div>' : ''}`
          : '<div class="empty">No quizzes yet.</div>'}
      </div>`;
    Object.assign(actions, { wall: id => { wallFilter = id; const y = scrollY; progress(); scrollTo(0, y); }, 'hist-all': () => { histAll = true; const y = scrollY; progress(); scrollTo(0, y); } });
  }

  function heatmap(now) {
    const end = new Date(now); end.setHours(12, 0, 0, 0);
    const days = 20 * 7 - (6 - ((end.getDay() + 6) % 7)); // columns are Monday..Sunday weeks, ending this week
    const vals = [];
    for (let i = days - 1; i >= 0; i--) { const t = end.getTime() - i * L.DAY; vals.push([t, S.activity[L.dayKey(t)] || 0]); }
    const max = Math.max(1, ...vals.map(v => v[1]));
    const steps = ['var(--surface-3)', 'var(--h1)', 'var(--h2)', 'var(--h3)', 'var(--h4)'];
    return `<div class="heat">${vals.map(([t, v]) => `<i style="background:${steps[v ? Math.min(4, 1 + Math.floor(3 * v / max)) : 0]}" data-tip="${new Date(t).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}: ${plural(v, 'answer')}"></i>`).join('')}</div>
      <div class="legend" style="margin-top:10px;align-items:center"><span class="small faint">Less</span>${steps.map(s => `<i style="background:${s};width:12px;height:12px"></i>`).join('')}<span class="small faint">More</span></div>`;
  }

  function lineChart(items) {
    const W = 600, H = 210, P = { l: 40, r: 14, t: 12, b: 26 }, n = items.length;
    const step = (W - P.l - P.r) / Math.max(1, n - 1);
    const x = i => P.l + i * step, y = v => P.t + (1 - v) * (H - P.t - P.b);
    const pts = items.map((q, i) => [x(i), y(q.correct / q.total)]);
    const d = new Date(items[0].ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const d2 = new Date(items[n - 1].ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Quiz accuracy over the last ${n} quizzes">
      ${[0, .5, 1].map(v => `<line class="grid-line" x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="axis-text" x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end">${v * 100}%</text>`).join('')}
      <text class="axis-text" x="${P.l}" y="${H - 6}">${d}</text><text class="axis-text" x="${W - P.r}" y="${H - 6}" text-anchor="end">${d2}</text>
      <polyline class="line" points="${pts.map(p => p.join(',')).join(' ')}"/>
      ${items.map((q, i) => `<g class="col"><line class="cross" x1="${pts[i][0]}" x2="${pts[i][0]}" y1="${P.t}" y2="${H - P.b}" opacity="0"/>
        <circle class="pt" cx="${pts[i][0]}" cy="${pts[i][1]}" r="4"/>
        <rect class="hit" x="${pts[i][0] - step / 2}" y="0" width="${Math.max(step, 12)}" height="${H}" data-tip="<b>${pct(q.correct, q.total)}%</b> · ${q.correct}/${q.total}<br>${esc(q.label)}<br><span class='faint'>${KIND[q.kind][0]} · ${new Date(q.ts).toLocaleDateString()}</span>"/></g>`).join('')}
    </svg>`;
  }

  // ---------- settings ----------
  function settings() {
    const st = S.settings;
    view.innerHTML = `
      <div class="page-head"><div><h1>Settings</h1><p>Your progress is saved in this app on this computer. Back it up now and then.</p></div></div>
      <div class="grid g2">
        <div class="card stack"><h2>Appearance</h2>
          <div class="seg">${[['dark', 'Dark'], ['light', 'Light']].map(([id, t]) => `<button class="${st.theme === id ? 'on' : ''}" data-act="theme" data-arg="${id}">${t}</button>`).join('')}</div></div>
        <div class="card stack"><h2>Daily goal</h2><p class="muted small">Answers per day. It only drives the goal meter on Home.</p>
          <div class="chips">${[10, 20, 30, 50, 100].map(g => `<button class="chip ${st.goal === g ? 'on' : ''}" data-act="goal" data-arg="${g}">${g}</button>`).join('')}</div></div>
        <div class="card stack"><h2>Back up and restore</h2><p class="muted small">Export saves everything (flag progress, quiz history, lessons, notes) to one file. Import replaces what's here with a file's contents.</p>
          <div class="row wrap"><button class="btn primary" data-act="export">Export progress</button><button class="btn" data-act="import">Import from file</button><input type="file" id="imp" accept="application/json,.json" hidden></div></div>
        <div class="card stack"><h2>Start over</h2><p class="muted small">Erases all progress, history and notes in this app. Export first if you might want it back.</p>
          <div><button class="btn danger" data-act="reset">Reset all progress</button></div></div>
      </div>
      <div class="card section stack"><h2>About</h2>
        <p class="muted">197 flags: the 193 UN members plus Vatican City, Palestine, Kosovo and Taiwan. Flag images come from flagcdn.com (public domain, sourced from Wikimedia Commons) and are stored with the app, so it works offline.</p>
        <p class="muted">Every answer, in any mode, updates a flag's review schedule. A right answer moves the flag up one step, so it comes back after 1, 3, 7, 16, 35 and then 90 days. A miss sends it back to the start. Answering the same flag again before it's due counts toward your accuracy but doesn't skip steps. <b>Learning</b> flags have been answered right at most once in a row; <b>Known</b> ones have passed a 1-day or 3-day review; <b>Mastered</b> ones have passed a 7-day review.</p>
        <p class="muted">Keyboard: <span class="kbd">1</span>–<span class="kbd">4</span> pick an answer, <span class="kbd">Enter</span> continue, <span class="kbd">Space</span> reveal in reviews, <span class="kbd">Esc</span> twice to leave a quiz, <span class="kbd">/</span> search in Browse, <span class="kbd">&larr;</span> <span class="kbd">&rarr;</span> step through flags.</p>
      </div>`;
    $('#imp').addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const next = shape(JSON.parse(await f.text()));
        localStorage.setItem(`${KEY}.before-import-${Date.now()}`, JSON.stringify(S));
        S = next; save(); applyTheme(); toast(`Imported ${plural(Object.keys(S.cards).length, 'flag record')} and ${plural(S.quizzes.length, 'quiz')}`); settings();
      } catch (err) { toast(`That file isn't a Flags backup (${err.message})`); }
    });
  }
  function applyTheme() { document.documentElement.dataset.theme = S.settings.theme; }

  // ---------- actions (event delegation) ----------
  function actions_init() {
    Object.assign(actions, {
      pick: code => pick(code), next: () => advance(), reveal: () => reveal(), dunno: () => { if (!session.answered) { const i = $('#type-in'); i.disabled = true; i.classList.add('wrong'); document.querySelector('[data-act="dunno"]')?.remove(); settle(false, null); } },
      grade: v => grade(v === '1'), quit: () => { quitAt = Date.now(); const back = session.back; endSession(); go(back); },
      quick: n => startQuiz({ ...quizCfg(), scope: 'world', length: n === 'all' ? 'all' : +n }, false),
      drill: id => { const g = D.GROUPS.find(x => x.id === id);
        startSession({ mode: 'practice', nav: 'learn', title: g.title, requeue: true, back: `#/group/${id}`,
          queue: [...L.shuffle(g.codes).map(code => ({ code, kind: 'name', choices: choicesFor(code, g.codes) })), ...L.shuffle(g.codes).map(code => ({ code, kind: 'flag', choices: choicesFor(code, g.codes) }))] }); },
      'lesson-practice': id => startLessonPractice(lessonById(id)),
      detail: (code, el) => openDetail(code, el.dataset.list ? el.dataset.list.split(',') : [code]),
      tile: (code, el) => {
        if (el.dataset.hidden) { B.revealed.add(code); drawBrowse(); return; }
        openDetail(code, el.dataset.list.split(','));
      },
      'd-step': d => { const i = sheet.list.indexOf(sheet.code); sheet.code = sheet.list[(i + +d + sheet.list.length) % sheet.list.length]; drawDetail(); },
      'd-go': code => { sheet = { code, list: sheet.list.includes(code) ? sheet.list : [code] }; drawDetail(); },
      close: () => closeModal(),
      scroll: id => document.getElementById(id).scrollIntoView({ behavior: 'smooth' }),
      theme: t => { S.settings.theme = t; save(); applyTheme(); settings(); },
      goal: g => { S.settings.goal = +g; save(); settings(); },
      export: () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
        a.download = `flags-progress-${L.dayKey(Date.now())}.json`; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      },
      import: () => $('#imp').click(),
      reset: (_, el) => { if (!armed(el, 'Click again to erase everything')) return;
        localStorage.setItem(`${KEY}.before-reset-${Date.now()}`, JSON.stringify(S));
        const theme = S.settings.theme; S = fresh(); S.settings.theme = theme; save(); toast('Progress reset'); go('#/'); },
    });
  }

  document.addEventListener('click', e => {
    const goEl = e.target.closest('[data-go]');
    const el = e.target.closest('[data-act]');
    if (el && !el.disabled) { const fn = actions[el.dataset.act]; if (fn) { e.preventDefault(); fn(el.dataset.arg, el); } return; }
    if (goEl && !goEl.disabled) go(goEl.dataset.go);
  });
  document.addEventListener('keydown', e => {
    if (!$('#modal').hidden) {
      if (e.key === 'Escape') closeModal();
      if (e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' && sheet && sheet.list.length > 1) actions['d-step']('1');
      if (e.key === 'ArrowLeft' && sheet && sheet.list.length > 1) actions['d-step']('-1');
      return;
    }
    // Enter on a focused card-link opens it.
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-go][tabindex], [data-act][tabindex]')) { e.preventDefault(); return e.target.click(); }
    if (keyHandler) keyHandler(e);
  });

  // Hover tips for anything with data-tip (chart points, heatmap cells, mastery bars).
  const tipEl = $('#tip');
  function hideTip() { tipEl.hidden = true; }
  document.addEventListener('mouseover', e => {
    const t = e.target.closest && e.target.closest('[data-tip]');
    if (!t) return hideTip();
    tipEl.innerHTML = t.dataset.tip; tipEl.hidden = false;
    const col = t.closest('.col'); document.querySelectorAll('.chart .cross').forEach(l => l.setAttribute('opacity', 0));
    if (col) col.querySelector('.cross').setAttribute('opacity', 1);
  });
  document.addEventListener('mousemove', e => {
    if (tipEl.hidden) return;
    const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    tipEl.style.left = Math.min(innerWidth - w - 8, e.clientX + 14) + 'px';
    tipEl.style.top = (e.clientY + h + 22 > innerHeight ? e.clientY - h - 12 : e.clientY + 18) + 'px';
  });

  window.flagsApp = { state: () => S, session: () => session }; // for e2e.mjs
  actions_init();
  applyTheme();
  route();
})();
