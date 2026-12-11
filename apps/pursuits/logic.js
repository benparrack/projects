// Pure logic: days, rhythm, what to do today, week stats. No DOM. Shared with test.js.
(function (root) {
  const DAY = 864e5;
  const pad = n => String(n).padStart(2, '0');
  const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const noon = k => new Date(`${k}T12:00:00`).getTime(); // noon: adding days never skips one across DST
  const addDays = (k, n) => dayKey(noon(k) + n * DAY);
  const between = (a, b) => Math.round((noon(b) - noon(a)) / DAY);
  const weekStart = k => addDays(k, -((new Date(noon(k)).getDay() + 6) % 7)); // Monday

  const KINDS = ['move', 'study', 'make'];
  const RHYTHMS = [[1, 'Every day'], [2, 'Every other day'], [3.5, 'Twice a week'], [7, 'Once a week'], [14, 'Every two weeks'], [0, 'No set rhythm']];
  const rhythmName = every => (RHYTHMS.find(r => r[0] === every) || [0, `Every ${every} days`])[1];

  const lastDone = g => g.log.reduce((m, x) => (x.d > m ? x.d : m), '');
  const doneOn = (g, k) => g.log.some(x => x.d === k);
  const since = (g, today) => { const l = lastDone(g); return l ? between(l, today) : null; };
  // How far past its rhythm a goal is: 1 = due today, 2 = twice as long as planned. Never-done goals count as well overdue.
  const pressure = (g, today) => { if (!g.every) return 0; const s = since(g, today); return s === null ? 3 : s / g.every; };
  const dueIn = (g, today) => (g.due ? between(today, g.due) : null);
  const active = goals => goals.filter(g => g.status === 'active');

  // A stable per-day shuffle for ties, so Today doesn't reorder on every reload.
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const byNeed = today => (a, b) => pressure(b, today) - pressure(a, today) || hash(today + a.id) - hash(today + b.id);

  // Today: anything with a deadline in the next 3 days (or overdue), then the neediest goal of each kind,
  // then one admin goal if it's past its rhythm.
  function pickToday(goals, today, skip = []) {
    const pool = active(goals).filter(g => !skip.includes(g.id));
    const picks = pool.filter(g => g.due && dueIn(g, today) <= 3)
      .sort((a, b) => a.due.localeCompare(b.due)).slice(0, 2).map(g => g.id);
    for (const k of KINDS) {
      const best = pool.filter(g => g.kind === k && g.every && !picks.includes(g.id)).sort(byNeed(today))[0];
      if (best) picks.push(best.id);
    }
    const admin = pool.filter(g => g.kind === 'admin' && g.every && !picks.includes(g.id) && pressure(g, today) >= 1).sort(byNeed(today))[0];
    if (admin) picks.push(admin.id);
    return picks;
  }
  // Swap one pick for the next neediest goal of the same kind (any kind if there's none left).
  function swapPick(goals, today, picks, skip, id) {
    const g = goals.find(x => x.id === id), out = new Set([...picks, ...skip, id]);
    const pool = active(goals).filter(x => x.every && !out.has(x.id)).sort(byNeed(today));
    const next = pool.find(x => x.kind === g.kind) || pool[0];
    return next ? picks.map(p => (p === id ? next.id : p)) : picks.filter(p => p !== id);
  }

  // Sessions per goal in the week containing `today`, and the target for that week.
  function week(goals, today) {
    const start = weekStart(today), days = [...Array(7)].map((_, i) => addDays(start, i));
    return { days, rows: active(goals).filter(g => g.every).map(g => ({
      id: g.id, done: g.log.filter(x => x.d >= start && x.d <= days[6]).length, target: Math.max(1, Math.round(7 / g.every)) })) };
  }
  // Days in a row with at least one session, ending today (or yesterday, so it isn't lost before you start today).
  function streak(goals, today) {
    const days = new Set(goals.flatMap(g => g.log.map(x => x.d)));
    let k = days.has(today) ? today : addDays(today, -1), n = 0;
    while (days.has(k)) { n++; k = addDays(k, -1); }
    return n;
  }

  // Validate anything loaded or imported. Unknown fields are dropped; bad goals are skipped, never the whole file.
  const str = (x, max = 2000) => (typeof x === 'string' ? x.slice(0, max) : '');
  const isDay = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x);
  function clean(s, seed) {
    if (!s || typeof s !== 'object' || !Array.isArray(s.goals)) return fresh(seed);
    const goals = s.goals.filter(g => g && typeof g.id === 'string' && g.id && typeof g.title === 'string').map(g => ({
      id: str(g.id, 80), area: str(g.area, 40) || 'mind', kind: ['move', 'study', 'make', 'admin'].includes(g.kind) ? g.kind : 'study',
      every: Number.isFinite(+g.every) && +g.every >= 0 ? +g.every : 0, title: str(g.title, 200), next: str(g.next, 400), why: str(g.why),
      due: isDay(g.due) ? g.due : '', status: ['active', 'later', 'done'].includes(g.status) ? g.status : 'active',
      tool: g.tool && typeof g.tool.app === 'string' ? { app: g.tool.app, ...(typeof g.tool.path === 'string' ? { path: g.tool.path } : {}) } : null,
      skill: str(g.skill, 80),
      steps: (Array.isArray(g.steps) ? g.steps : []).filter(x => x && typeof x.t === 'string').map(x => ({ t: str(x.t, 300), done: isDay(x.done) ? x.done : '' })),
      log: (Array.isArray(g.log) ? g.log : []).filter(x => x && isDay(x.d)).map(x => ({ d: x.d, note: str(x.note, 1000) })),
    }));
    const today = s.today && isDay(s.today.d) ? { d: s.today.d, picks: (s.today.picks || []).filter(id => typeof id === 'string'), skip: (s.today.skip || []).filter(id => typeof id === 'string') } : null;
    return {
      v: 1, rev: Number.isInteger(s.rev) ? s.rev : 0, goals,
      areas: Array.isArray(s.areas) && s.areas.length ? s.areas.filter(a => a && typeof a.id === 'string').map(a => ({ id: a.id, name: str(a.name, 60) })) : seed.AREAS,
      values: Array.isArray(s.values) ? s.values.filter(v => typeof v === 'string').map(v => str(v, 120)) : seed.VALUES,
      today,
      reviews: (Array.isArray(s.reviews) ? s.reviews : []).filter(r => r && isDay(r.d)).map(r => ({ d: r.d, moved: str(r.moved), stuck: str(r.stuck), people: str(r.people), focus: str(r.focus) })),
    };
  }
  const fresh = seed => ({ v: 1, rev: 0, goals: JSON.parse(JSON.stringify(seed.GOALS)), areas: seed.AREAS, values: seed.VALUES, today: null, reviews: [] });

  root.PursuitsLogic = { DAY, dayKey, addDays, between, weekStart, KINDS, RHYTHMS, rhythmName, lastDone, doneOn, since, pressure, dueIn,
    pickToday, swapPick, week, streak, clean, fresh };
})(typeof window !== 'undefined' ? window : globalThis);
