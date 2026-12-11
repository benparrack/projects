// UI: a catalog you browse and pick from, and a guide per skill with milestones to tick. One saved object in localStorage.
(function () {
  const L = window.SkillLogic, SK = window.SKILLS, CATS = window.CATS;
  const BY = Object.fromEntries(SK.map(s => [s.id, s]));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const view = $('#view'), q = $('#q');
  const actions = {};

  // ---------- saved state ----------
  const KEY = 'skills.v1';
  function load() {
    const raw = localStorage.getItem(KEY);
    try { return L.clean(JSON.parse(raw || 'null'), SK); } catch (e) {
      localStorage.setItem(`${KEY}.broken-${Date.now()}`, raw); // never silently drop unreadable progress
      return L.clean(null, SK);
    }
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save: ' + e.message); } };
  addEventListener('storage', e => { if (e.key === KEY) { S = load(); route(); } });
  const R = id => S.skills[id] || L.blank();
  const put = (id, rec) => { if (rec.status || rec.notes || Object.keys(rec.checks).length) S.skills[id] = rec; else delete S.skills[id]; save(); };

  // ---------- helpers ----------
  const cost = n => (n ? `about $${n}` : 'Free');
  const statusName = st => (L.STATUSES.find(x => x[0] === st) || [, ''])[1];
  const days = t => { const m = String(t).match(/(\d+)/), n = m ? +m[1] : 99; return n * (/month/.test(t) ? 30 : /week/.test(t) ? 7 : /hour/.test(t) ? 0.1 : /day|session/.test(t) ? 1 : 30); };
  const resLink = r => {
    const kind = r.slice(0, 2), text = r.slice(2);
    if (kind === 'v:') return `<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(text)}" target="_blank" rel="noopener"><span class="rk">Video</span>${esc(text)}</a>`;
    if (kind === 'w:') return `<a href="https://www.google.com/search?q=${encodeURIComponent(text)}" target="_blank" rel="noopener"><span class="rk">Search</span>${esc(text)}</a>`;
    return `<span class="res-plain"><span class="rk">${/book/i.test(text) ? 'Book' : 'Use'}</span>${esc(kind === 'a:' ? text : r)}</span>`;
  };
  const bar = (p, cls = '') => `<span class="pbar ${cls}"><i style="width:${Math.round(p.pct * 100)}%"></i></span>`;
  const badge = st => st ? `<span class="badge s-${st}">${statusName(st)}</span>` : '';
  let toastTimer;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2800); }
  function armed(btn, label) {
    if (btn.dataset.armed && Date.now() - btn.dataset.armed < 4000) return true;
    btn.dataset.armed = Date.now(); btn.dataset.label = btn.dataset.label || btn.textContent; btn.textContent = label;
    setTimeout(() => { if (btn.isConnected) { btn.textContent = btn.dataset.label; delete btn.dataset.armed; } }, 4000);
    return false;
  }
  const chk = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  // ---------- router ----------
  function route() {
    const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
    if (name === 'skill' && BY[arg]) return guide(arg);
    catalog();
  }
  // Going into a guide starts at the top; coming back to the catalog returns to where you were in it.
  let catalogY = 0, onGuide = location.hash.startsWith('#/skill');
  addEventListener('hashchange', () => {
    if (!onGuide) catalogY = scrollY;
    onGuide = location.hash.startsWith('#/skill');
    route(); scrollTo(0, onGuide ? 0 : catalogY);
  });

  // ---------- catalog ----------
  const F = { cat: '', show: 'all', sort: 'name' };
  function catalog() {
    document.title = 'Skills';
    const mine = st => SK.filter(s => R(s.id).status === st);
    const learning = mine('learning'), want = mine('want'), learned = mine('learned');
    view.innerHTML = `
      <section class="intro">
        <div><h1>Skills</h1><p class="lede">${SK.length} things worth learning, each with a guide from the first session to doing it well. Pick the ones you want, when you want them, and tick off the milestones as you go.</p></div>
        <dl class="tally"><div><dt>Learning</dt><dd>${learning.length}</dd></div><div><dt>Want to learn</dt><dd>${want.length}</dd></div><div><dt>Learned</dt><dd>${learned.length}</dd></div></dl>
      </section>
      ${learning.length ? `<section class="block"><h2 class="block-h">In progress</h2><div class="shelf">${learning.map(s => { const p = L.progress(s, R(s.id));
        return `<a class="shelf-card c-${s.cat}" href="#/skill/${s.id}"><span class="cat">${CATS[s.cat].name}</span><span class="nm">${esc(s.name)}</span>
          <span class="stg">${p.next ? `Stage ${p.stage + 1} of 4: ${esc(s.stages[p.stage].name)}` : 'Every milestone done'}</span>${bar(p)}
          <span class="nx">${p.next ? `<span class="faint">Next:</span> ${esc(p.next)}` : ''}</span></a>`; }).join('')}</div></section>` : ''}
      ${want.length ? `<section class="block"><h2 class="block-h">Want to learn</h2><div class="wantlist">${want.map(s => `<a class="c-${s.cat}" href="#/skill/${s.id}"><i></i>${esc(s.name)}<span>${esc(s.time)}</span></a>`).join('')}</div></section>` : ''}
      <section class="block">
        <div class="toolbar">
          <div class="cats" role="tablist" aria-label="Category">${[['', 'All'], ...Object.entries(CATS).map(([id, c]) => [id, c.name])].map(([id, n]) =>
            `<button role="tab" aria-selected="${F.cat === id}" class="${F.cat === id ? 'on' : ''} ${id ? `c-${id}` : ''}" data-act="cat" data-arg="${id}">${id ? '<i></i>' : ''}${n} <span>${id ? SK.filter(s => s.cat === id).length : SK.length}</span></button>`).join('')}</div>
          <div class="toolbar-r">
            <select class="select" id="show" aria-label="Show">${[['all', 'Everything'], ['open', 'Not started'], ['want', 'Want to learn'], ['learning', 'Learning'], ['learned', 'Learned']].map(([v, n]) => `<option value="${v}" ${F.show === v ? 'selected' : ''}>${n}</option>`).join('')}</select>
            <select class="select" id="sort" aria-label="Sort">${[['name', 'A to Z'], ['quick', 'Quickest first'], ['cheap', 'Cheapest first'], ['progress', 'Most progress']].map(([v, n]) => `<option value="${v}" ${F.sort === v ? 'selected' : ''}>${n}</option>`).join('')}</select>
          </div>
        </div>
        <div id="grid"></div>
      </section>
      <footer class="foot"><span class="faint small">Progress is saved in this app on this computer.</span>
        <button class="link" data-act="export">Export</button><button class="link" data-act="import">Import</button><input type="file" id="imp" accept=".json,application/json" hidden>
        <button class="link" data-act="theme">${{ '': 'Theme: system', light: 'Theme: light', dark: 'Theme: dark' }[S.settings.theme]}</button></footer>`;
    $('#show').addEventListener('change', e => { F.show = e.target.value; drawGrid(); });
    $('#sort').addEventListener('change', e => { F.sort = e.target.value; drawGrid(); });
    $('#imp').addEventListener('change', importFile);
    drawGrid();
  }
  function drawGrid() {
    const el = $('#grid'); if (!el) return;
    const f = q.value.trim().toLowerCase();
    let list = SK.filter(s => (!F.cat || s.cat === F.cat) && (F.show === 'all' || (F.show === 'open' ? !R(s.id).status : R(s.id).status === F.show)) &&
      (!f || [s.name, s.pitch, CATS[s.cat].name, ...s.gear].join(' ').toLowerCase().includes(f)));
    const by = { name: (a, b) => a.name.localeCompare(b.name), quick: (a, b) => days(a.time) - days(b.time) || a.name.localeCompare(b.name),
      cheap: (a, b) => a.cost - b.cost || a.name.localeCompare(b.name), progress: (a, b) => L.progress(b, R(b.id)).pct - L.progress(a, R(a.id)).pct || a.name.localeCompare(b.name) }[F.sort];
    list = list.sort(by);
    el.innerHTML = list.length ? `<div class="grid">${list.map(s => { const r = R(s.id), p = L.progress(s, r);
      return `<a class="entry c-${s.cat} ${r.status ? `is-${r.status}` : ''}" href="#/skill/${s.id}">
        <span class="entry-top"><span class="cat"><i></i>${CATS[s.cat].name}</span>${badge(r.status)}</span>
        <span class="nm">${esc(s.name)}</span><span class="pitch">${esc(s.pitch)}</span>
        <span class="meta">${esc(s.time)}<span class="sep">·</span>${esc(s.daily)}<span class="sep">·</span>${cost(s.cost)}</span>
        ${p.done ? `<span class="entry-p">${bar(p)}<span>${p.done}/${p.total}</span></span>` : ''}</a>`; }).join('')}</div>`
      : `<p class="empty">No skills match${f ? ` "${esc(q.value)}"` : ''}. <button class="link" data-act="clear">Show everything</button></p>`;
  }
  q.addEventListener('input', () => { if (location.hash.startsWith('#/skill')) location.hash = '#/'; else drawGrid(); });

  // ---------- one skill ----------
  function guide(id) {
    const s = BY[id], r = R(id), p = L.progress(s, r), c = CATS[s.cat];
    document.title = `${s.name} · Skills`;
    const i = SK.findIndex(x => x.id === id);
    view.innerHTML = `
      <article class="guide c-${s.cat}">
        <a class="back" href="#/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>All skills</a>
        <header class="g-head">
          <div class="cat"><i></i>${c.name}</div>
          <h1>${esc(s.name)}</h1>
          <p class="lede">${esc(s.pitch)}</p>
          <dl class="facts">
            <div><dt>To get solid</dt><dd>${esc(s.time)}</dd></div>
            <div><dt>Per session</dt><dd>${esc(s.daily)}</dd></div>
            <div><dt>To start</dt><dd>${cost(s.cost)}</dd></div>
          </dl>
          <div class="status" role="radiogroup" aria-label="Status">${L.STATUSES.map(([v, n]) => `<button role="radio" aria-checked="${r.status === v}" class="${r.status === v ? 'on' : ''} s-${v}" data-act="status" data-arg="${v}">${r.status === v ? chk : ''}${n}</button>`).join('')}</div>
        </header>
        <div class="g-body">
          <div class="g-main">
            ${s.safety ? `<aside class="safety"><b>Safety</b><p>${esc(s.safety)}</p></aside>` : ''}
            <section class="prose two"><div><h2>What it is</h2><p>${esc(s.what)}</p></div><div><h2>Why bother</h2><p>${esc(s.why)}</p></div></section>
            ${s.gear.length ? `<section class="prose"><h2>What you need</h2><ul class="gear">${s.gear.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
            <section class="path"><h2>The path</h2>
              ${s.stages.map((st, si) => {
                const stDone = st.checks.every((_, ci) => r.checks[L.key(si, ci)]), cur = p.stage === si;
                return `<section class="stage ${stDone ? 'done' : ''} ${cur ? 'current' : ''}" id="stage-${si}">
                  <div class="st-num">${stDone ? chk : si + 1}</div>
                  <div class="st-body">
                    <div class="st-head"><h3>${esc(st.name)}</h3>${cur && p.done ? '<span class="here">You are here</span>' : ''}</div>
                    <p class="st-goal">${esc(st.goal)}</p>
                    <ol class="how">${st.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
                    <div class="ms-label">Milestones</div>
                    <ul class="ms">${st.checks.map((ck, ci) => { const k = L.key(si, ci), d = r.checks[k];
                      return `<li class="${d ? 'ticked' : ''}"><label><input type="checkbox" data-act="tick" data-arg="${k}" ${d ? 'checked' : ''}><span class="box"></span><span class="t">${esc(ck)}</span></label>
                        ${d ? `<span class="when">${new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>` : ''}</li>`; }).join('')}</ul>
                  </div></section>`; }).join('')}
            </section>
            <section class="prose"><h2>A good session</h2><p>${esc(s.session)}</p></section>
            <section class="prose two"><div><h2>Common mistakes</h2><ul class="dash">${s.mistakes.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
              <div><h2>Tips</h2><ul class="dash">${s.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
            <section class="prose"><h2>Resources</h2><div class="res">${s.res.map(resLink).join('')}</div></section>
            ${s.next.length ? `<section class="prose"><h2>Related</h2><div class="related">${s.next.filter(n => BY[n]).map(n => { const o = BY[n];
              return `<a class="c-${o.cat}" href="#/skill/${o.id}"><span class="cat"><i></i>${CATS[o.cat].name}</span><b>${esc(o.name)}</b><span class="faint small">${esc(o.time)}</span></a>`; }).join('')}</div></section>` : ''}
            <nav class="pager">${i > 0 ? `<a href="#/skill/${SK[i - 1].id}"><span class="faint small">Previous</span>${esc(SK[i - 1].name)}</a>` : '<span></span>'}
              ${i < SK.length - 1 ? `<a class="nx" href="#/skill/${SK[i + 1].id}"><span class="faint small">Next</span>${esc(SK[i + 1].name)}</a>` : ''}</nav>
          </div>
          <aside class="g-side">
            <div class="side-card">
              <div class="side-h">Your progress</div>
              <div class="big"><b>${p.done}</b><span>/ ${p.total} milestones</span></div>
              ${bar(p, 'thick')}
              <ol class="stage-nav">${s.stages.map((st, si) => { const n = st.checks.filter((_, ci) => r.checks[L.key(si, ci)]).length;
                return `<li class="${n === st.checks.length ? 'done' : ''} ${p.stage === si ? 'current' : ''}"><a href="#stage-${si}" data-act="jump" data-arg="${si}"><span>${esc(st.name)}</span><span class="faint">${n}/${st.checks.length}</span></a></li>`; }).join('')}</ol>
              ${p.next ? `<div class="next-ms"><span class="side-h">Next milestone</span><p>${esc(p.next)}</p></div>` : '<div class="next-ms"><p>Every milestone done.</p></div>'}
            </div>
            <label class="side-card notes"><span class="side-h">Notes</span><textarea id="notes" rows="6" placeholder="What worked, what to fix, links you found">${esc(r.notes)}</textarea></label>
            ${Object.keys(r.checks).length || r.status ? `<button class="link danger" data-act="reset">Clear my progress on this skill</button>` : ''}
          </aside>
        </div>
      </article>`;
    let nt; $('#notes').addEventListener('input', e => { clearTimeout(nt); nt = setTimeout(() => put(id, { ...R(id), notes: e.target.value }), 300); });
  }

  // ---------- actions ----------
  function rerender() { const y = scrollY; route(); scrollTo(0, y); }
  function importFile(e) {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => {
      const raw = JSON.parse(t);
      if (!raw || typeof raw.skills !== 'object') throw new Error('no progress in it');
      localStorage.setItem(`${KEY}.before-import-${Date.now()}`, JSON.stringify(S));
      S = L.clean(raw, SK); save(); toast(`Imported progress on ${Object.keys(S.skills).length} ${Object.keys(S.skills).length === 1 ? "skill" : "skills"}`); route();
    }).catch(err => toast(`That file isn't a Skills backup (${err.message})`));
  }
  Object.assign(actions, {
    cat: c => { F.cat = c; catalog(); },
    clear: () => { q.value = ''; F.cat = ''; F.show = 'all'; catalog(); },
    status: st => { const id = location.hash.split('/')[2]; put(id, L.setStatus(R(id), st)); rerender(); },
    tick: (k, el) => {
      const id = location.hash.split('/')[2], s = BY[id], [si, ci] = k.split('.').map(Number), before = R(id).status;
      const rec = L.toggle(s, R(id), si, ci); put(id, rec);
      if (rec.status === 'learned' && before !== 'learned') toast(`${s.name}: every milestone done`);
      rerender();
      const box = $(`[data-arg="${k}"]`); if (box) box.focus();
    },
    jump: si => { const el = document.getElementById(`stage-${si}`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    reset: (_, el) => { if (!armed(el, 'Click again to clear')) return; const id = location.hash.split('/')[2]; delete S.skills[id]; save(); rerender(); },
    export: () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
      a.download = `skills-progress-${L.dayKey()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    },
    import: () => $('#imp').click(),
    theme: () => { S.settings.theme = { '': 'light', light: 'dark', dark: '' }[S.settings.theme]; save(); document.documentElement.dataset.theme = S.settings.theme; catalog(); },
  });
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = actions[el.dataset.act]; if (!fn) return;
    if (el.type !== 'checkbox') e.preventDefault();
    fn(el.dataset.arg, el);
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); q.focus(); }
    if (e.key === 'Escape' && e.target === q) { q.value = ''; drawGrid(); q.blur(); }
  });

  window.skillsApp = { state: () => S }; // for e2e.mjs
  route();
})();
