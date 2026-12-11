// Pure logic for the catalog: progress through a skill's milestones, status changes, loading saved state. No DOM.
(function (root) {
  const STATUSES = [['want', 'Want to learn'], ['learning', 'Learning'], ['learned', 'Learned']];
  const key = (si, ci) => `${si}.${ci}`;
  const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const blank = () => ({ status: '', checks: {}, notes: '', since: '' });

  // How far along a skill is: milestones done, which stage you're on, and the next milestone to aim for.
  function progress(skill, rec) {
    const checks = (rec && rec.checks) || {};
    let done = 0, total = 0, stage = -1, next = null;
    skill.stages.forEach((st, si) => st.checks.forEach((c, ci) => {
      total++;
      if (checks[key(si, ci)]) done++;
      else if (!next) { next = c; stage = si; }
    }));
    return { done, total, stage: next ? stage : skill.stages.length, next, pct: total ? done / total : 0 };
  }

  // Ticking a milestone: starts the skill if it wasn't, finishes it when the last one goes; unticking reopens it.
  function toggle(skill, rec, si, ci, today = dayKey()) {
    const r = { ...blank(), ...rec, checks: { ...((rec && rec.checks) || {}) } };
    const k = key(si, ci);
    if (r.checks[k]) delete r.checks[k]; else r.checks[k] = today;
    const p = progress(skill, r);
    if (p.done === p.total) r.status = 'learned';
    else if (p.done && (r.status === '' || r.status === 'want' || r.status === 'learned')) r.status = 'learning';
    if (r.status === 'learning' && !r.since) r.since = today;
    return r;
  }
  function setStatus(rec, status, today = dayKey()) {
    const r = { ...blank(), ...rec };
    r.status = r.status === status ? '' : status; // clicking the current status clears it
    if (r.status === 'learning' && !r.since) r.since = today;
    return r;
  }

  // Validate anything loaded or imported; unknown skills and malformed records are dropped.
  function clean(s, skills) {
    const valid = new Map(skills.map(k => [k.id, k]));
    const out = { v: 1, skills: {}, settings: { theme: '' } };
    if (!s || typeof s !== 'object') return out;
    if (s.settings && ['light', 'dark', ''].includes(s.settings.theme)) out.settings.theme = s.settings.theme;
    for (const [id, r] of Object.entries(s.skills && typeof s.skills === 'object' ? s.skills : {})) {
      const sk = valid.get(id);
      if (!sk || !r || typeof r !== 'object') continue;
      const checks = {};
      for (const [k, d] of Object.entries(r.checks && typeof r.checks === 'object' ? r.checks : {})) {
        const [si, ci] = k.split('.').map(Number);
        if (sk.stages[si] && sk.stages[si].checks[ci] !== undefined && /^\d{4}-\d\d-\d\d$/.test(d)) checks[k] = d;
      }
      const rec = { status: STATUSES.some(x => x[0] === r.status) ? r.status : '', checks, notes: typeof r.notes === 'string' ? r.notes.slice(0, 20000) : '',
        since: /^\d{4}-\d\d-\d\d$/.test(r.since) ? r.since : '' };
      if (rec.status || rec.notes || Object.keys(checks).length) out.skills[id] = rec;
    }
    return out;
  }

  root.SkillLogic = { STATUSES, key, dayKey, blank, progress, toggle, setStatus, clean };
})(typeof window !== 'undefined' ? window : globalThis);
