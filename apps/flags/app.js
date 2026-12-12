// UI: hash-routed views over one saved state object. Logic lives in logic.js, data in data.js.
// Three decks (flags, capitals, cities) share every screen; each deck says how its items look and are asked.
(function () {
  const D = window.FLAGDATA, L = window.Logic, RATIO = window.FLAG_RATIO;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const view = $('#view');
  const C = code => D.BY_CODE[code];
  const CITY = id => D.CITY_BY_ID[id];
  const M = window.MOREDATA, GK = id => M.GREEK_BY_ID[id], EL = id => M.ELEMENT_BY_ID[id];
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const actions = {}; // data-act name -> handler(arg, element); views add their own

  // ---------- saved state ----------
  const KEY = 'flags.v1'; // the key predates decks; the stored object carries its own version (v: 2)
  function load() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return L.fresh();
    try {
      const parsed = JSON.parse(raw);
      const s = L.migrate(parsed);
      // Keep an untouched copy of flags-only progress the first time it is upgraded.
      if (parsed.v !== 2 && !localStorage.getItem(`${KEY}.backup-before-v2`)) localStorage.setItem(`${KEY}.backup-before-v2`, raw);
      return s;
    } catch (e) {
      localStorage.setItem(`${KEY}.broken-${Date.now()}`, raw); // never silently drop unreadable progress
      setTimeout(() => toast('Saved progress was unreadable; a copy was kept and a fresh start made.'), 500);
      return L.fresh();
    }
  }
  let S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save progress: ' + e.message); }
  }
  save(); // writes the upgraded shape once, so other windows read the same thing
  const deck = () => DECKS[S.settings.deck];
  const DS = () => S.decks[S.settings.deck];
  function answer(id, ok) {
    const now = Date.now();
    DS().cards[id] = L.record(DS().cards[id], ok, now);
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
  const mini = code => flag(code, 30, 20);
  // A Greek letter, capital and small. Sizes: xs sm md lg xl, and opt for answer buttons.
  const glyph = (id, size) => `<span class="glyph ${size}" lang="el"><span>${GK(id).upper}</span><span>${GK(id).lower}${id === 'sigma' && (size === 'xl' || size === 'lg') ? ' ς' : ''}</span></span>`;
  // An element as a periodic-table cell, tinted by family.
  const cell = (id, size, showZ = true) => `<span class="el ${size} fam-${EL(id).family}">${showZ ? `<i>${EL(id).z}</i>` : ''}<b>${EL(id).sym}</b></span>`;
  // Groups of up to 6 become each member's "easy to mix up with" list (bigger groups are drills only).
  const looksOf = groups => { const o = {}; for (const g of groups) if (g.codes.length <= 6) for (const c of g.codes) o[c] = [...new Set([...(o[c] || []), ...g.codes.filter(x => x !== c)])]; return o; };
  const levelOf = id => L.level(DS().cards[id]);
  function counts(ids) {
    const n = { new: 0, learning: 0, known: 0, mastered: 0 };
    for (const c of ids) n[levelOf(c).id]++;
    return n;
  }
  function mbar(ids, h) {
    const n = counts(ids);
    const segs = L.LEVELS.slice().reverse().filter(l => n[l.id])
      .map(l => `<i class="m-${l.id}" style="flex:${n[l.id]}" data-tip="${l.name}: ${n[l.id]} of ${ids.length}"></i>`).join('');
    return `<div class="mbar" ${h ? `style="height:${h}px"` : ''}>${segs}</div>`;
  }
  const legend = ids => {
    const n = ids ? counts(ids) : null;
    return `<div class="legend">${L.LEVELS.slice().reverse().map(l => `<span><i class="m-${l.id}"></i>${l.name}${n ? ` <b class="num">${n[l.id]}</b>` : ''}</span>`).join('')}</div>`;
  };
  const levelPill = id => { const l = levelOf(id); return `<span class="level-pill"><i class="m-${l.id}"></i>${l.name}</span>`; };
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
    return d <= 1 ? 'tomorrow' : `in ${d} days`;
  }
  const dur = ms => { const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const cap = w => w[0].toUpperCase() + w.slice(1);
  const plural = (n, w, ws = w + 's') => `${n} ${n === 1 ? w : ws}`;
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }
  const check = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const cross = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const searchIcon = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const MIXED = ['Mixed', 'All three, shuffled'];
  const kindName = (d, k) => (d.kinds[k] || MIXED)[0];
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  // Two-click confirm for destructive buttons, no browser dialogs.
  function armed(btn, label) {
    if (btn.dataset.armed && Date.now() - btn.dataset.armed < 4000) return true;
    btn.dataset.armed = Date.now(); btn.dataset.label = btn.dataset.label || btn.textContent; btn.textContent = label;
    setTimeout(() => { if (btn.isConnected) { btn.textContent = btn.dataset.label; delete btn.dataset.armed; } }, 4000);
    return false;
  }
  const otherCities = (code, except) => (D.CITIES_OF[code] || []).filter(id => id !== except).map(id => CITY(id).name);

  // ---------- decks ----------
  // Every item belongs to a country (flags and capitals: the country itself; cities: where it is), which gives
  // it a region for lessons, browsing and quiz scopes. Kind ids are shared: 'name' = recognise (pick the answer),
  // 'flag' = reverse (pick the item), 'type' = type the answer. 'card' = type it or reveal and self-grade.
  const COUNTRY_CODES = D.COUNTRIES.map(c => c.code);
  const countryMatchFind = t => L.countryMatch.find(t);
  const countryChip = code => `${mini(code)}<span>${esc(C(code).name)}</span>`;
  // Geography decks group items by continent and region; the others bring their own groups and wording.
  const GEO = { conts: D.CONTINENTS, subs: D.SUBREGIONS, tileW: 140, browseW: 160, wallCls: '',
    words: { world: 'Whole world', anywhere: 'from anywhere in the world', conts: 'Continents', subs: 'Regions', area: 'By area', list: 'By country',
      progress: 'World progress', bySub: 'By region', lessonsBy: 'Short lessons by region', quizSub: 'Test yourself on any part of the world.' } };
  const flagThumbs = { thumb: id => flag(id, 64, 40), tiny: id => flag(id, 30, 20), missArt: id => flag(id, 72, 46), micro: id => flag(id, 24, 15), groupArt: id => flag(id, 48, 30) };
  const DECKS = {
    flags: {
      id: 'flags', name: 'Flags', one: 'flag', many: 'flags', items: COUNTRY_CODES, valid: D.BY_CODE, country: id => id,
      ...GEO, ...flagThumbs, tileW: 120, browseW: 150, missSub: () => '', hide: 'names', searchHint: 'country, capital or region', placeholder: 'Country name',
      lessons: L.LESSONS, groups: D.GROUPS, looks: D.LOOKS, distract: (c, n, r) => L.distractors(c, n, r, D.LOOKS),
      kinds: { name: ['Name the flag', 'See a flag, pick the country'], flag: ['Find the flag', 'See a country, pick its flag'], type: ['Type it', 'See a flag, type the country'] },
      ask: { name: "Which country's flag is this?", type: 'Type the country', card: 'Which country is this? Type it, or reveal and grade yourself' },
      stage: id => flag(id, 440, 260, 'lg', 'Flag to identify'),
      reverse: id => `<div class="ask">Which is the flag of</div><div class="country">${esc(C(id).name)}</div>`,
      flagGrid: true,
      option: (id, kind) => kind === 'flag' ? flag(id, 240, 120, '', 'Flag option') : esc(C(id).name),
      said: id => C(id).name,
      match: (t, id) => L.countryMatch.matches(t, id), find: countryMatchFind, otherChip: countryChip,
      result: id => `<b>${esc(C(id).name)}</b> <span class="faint small">${esc(C(id).capital)}</span>`,
      reveal: id => `<div style="font-size:24px;font-weight:750">${esc(C(id).name)}</div><div class="faint small">${esc(C(id).capital)} · ${esc(C(id).subregionName)}</div>`,
      chip: id => `${flag(id, 54, 34)}<span>${esc(C(id).name)}</span>`,
      title: id => C(id).name, subtitle: id => `Capital ${C(id).capital} · ${C(id).subregionName}`, tip: id => C(id).tip,
      hero: (id, w, h) => flag(id, w, h, 'lg', `Flag of ${C(id).name}`),
      extra: id => otherCities(id).length ? `Major cities: ${otherCities(id).join(', ')}` : '',
      facts: id => [['Capital', C(id).capital], ['Region', C(id).subregionName]],
      tile: (id, hidden) => `<span class="fbox" style="height:72px">${flag(id, 116, 72, '', hidden ? 'Hidden flag' : `Flag of ${C(id).name}`)}</span>
        <span class="name ${hidden ? 'hidden' : ''}">${hidden ? 'Hidden' : esc(C(id).name)}</span>`,
      peek: id => flag(id, 40, 26), mini: id => flag(id, 34, 22), wall: id => flag(id, 46, 30),
      look: id => `${flag(id, 72, 44)}<span>${esc(C(id).name)}</span>`,
      compare: id => `<span class="fbox" style="height:140px">${flag(id, 220, 140, 'lg', `Flag of ${C(id).name}`)}</span><h3>${esc(C(id).name)}</h3><span class="small muted">${esc(C(id).tip)}</span>`,
      search: id => [C(id).name, C(id).capital, ...C(id).aliases],
      sortKey: id => C(id).name,
      table: { cols: ['Flag', 'Country', 'Capital', 'Region'], group: id => C(id).name[0],
        cells: (id, hidden) => [flag(id, 60, 36), `<b>${hidden ? '<span class="faint">Hidden, click to reveal</span>' : esc(C(id).name)}</b>`,
          `<span class="muted">${hidden ? '' : esc(C(id).capital)}</span>`, `<span class="muted small">${esc(C(id).subregionName)}</span>`] },
    },
    capitals: {
      id: 'capitals', name: 'Capitals', one: 'capital', many: 'capitals', items: COUNTRY_CODES, valid: D.BY_CODE, country: id => id,
      ...GEO, ...flagThumbs, missSub: id => C(id).name, wallSub: id => C(id).name, hide: 'capitals', searchHint: 'country, capital or region', placeholder: 'Capital city',
      lessons: L.LESSONS, groups: D.CAP_GROUPS, looks: D.CAP_LOOKS, distract: (c, n, r) => L.distractors(c, n, r, D.CAP_LOOKS),
      kinds: { name: ['Name the capital', 'See a country, pick its capital'], flag: ['Find the country', 'See a capital, pick its country'], type: ['Type it', 'See a country, type its capital'] },
      ask: { name: 'What is the capital of', type: 'Type the capital of', card: 'What is the capital of' },
      stage: id => `<div class="stage-col">${flag(id, 220, 120, 'lg', '')}<div class="country">${esc(C(id).name)}</div></div>`,
      reverse: id => `<div class="ask">Which country has the capital</div><div class="country">${esc(C(id).capital)}</div>`,
      option: (id, kind) => kind === 'flag' ? `${mini(id)}<span>${esc(C(id).name)}</span>` : esc(C(id).capital),
      said: (id, kind) => kind === 'flag' ? C(id).name : C(id).capital,
      match: (t, id) => L.capitalMatch.matches(t, id), find: t => L.capitalMatch.find(t), otherChip: id => `${mini(id)}<span>${esc(C(id).capital)} is the capital of ${esc(C(id).name)}</span>`,
      result: id => `<b>${esc(C(id).capital)}</b> is the capital of ${esc(C(id).name)}`,
      reveal: id => `<div style="font-size:24px;font-weight:750">${esc(C(id).capital)}</div><div class="faint small">Capital of ${esc(C(id).name)}</div>`,
      chip: id => `${mini(id)}<span>${esc(C(id).capital)}, ${esc(C(id).name)}</span>`,
      title: id => C(id).capital, subtitle: id => `Capital of ${C(id).name} · ${C(id).subregionName}`, tip: id => C(id).capitalTip,
      hero: (id, w, h) => flag(id, Math.min(w, 300), Math.min(h, 170), 'lg', `Flag of ${C(id).name}`),
      extra: id => otherCities(id).length ? `Other cities: ${otherCities(id).join(', ')}` : '',
      facts: id => [['Country', C(id).name], ['Region', C(id).subregionName]],
      tile: (id, hidden) => `<span class="fbox" style="height:44px">${flag(id, 66, 44)}</span><span class="small muted">${esc(C(id).name)}</span>
        <span class="name ${hidden ? 'hidden' : ''}">${hidden ? 'Hidden' : esc(C(id).capital)}</span>`,
      peek: id => flag(id, 40, 26), mini: id => flag(id, 34, 22), wall: id => flag(id, 46, 30),
      look: id => `${flag(id, 72, 44)}<span>${esc(C(id).capital)}</span><span class="faint">${esc(C(id).name)}</span>`,
      compare: id => `<span class="fbox" style="height:90px">${flag(id, 140, 90, 'lg', '')}</span><span class="small muted">${esc(C(id).name)}</span><h3 style="font-size:20px">${esc(C(id).capital)}</h3>`,
      search: id => [C(id).name, C(id).capital, ...C(id).aliases, ...C(id).capitalAliases],
      sortKey: id => C(id).name,
      table: { cols: ['Flag', 'Country', 'Capital', 'Region'], group: id => C(id).name[0],
        cells: (id, hidden) => [flag(id, 60, 36), `<b>${esc(C(id).name)}</b>`, hidden ? '<span class="faint">Hidden, click to reveal</span>' : `<b>${esc(C(id).capital)}</b>`,
          `<span class="muted small">${esc(C(id).subregionName)}</span>`] },
    },
    cities: {
      id: 'cities', name: 'Cities', one: 'city', many: 'cities', items: D.CITIES.map(c => c.id), valid: D.CITY_BY_ID, country: id => CITY(id).country,
      ...GEO, wallCls: 'text', hide: 'countries', searchHint: 'city, country or region', placeholder: 'Country name',
      thumb: id => `<span class="city-chip">${esc(CITY(id).name)}</span>`, tiny: id => `<span class="city-chip">${esc(CITY(id).name)}</span>`,
      missArt: id => flag(CITY(id).country, 56, 36), missSub: id => C(CITY(id).country).name, wallSub: id => C(CITY(id).country).name,
      lessons: L.CITY_LESSONS, groups: [], looks: {}, distract: L.cityDistractors, textStage: true,
      kinds: { name: ['Name the country', 'See a city, pick its country'], flag: ['Find the city', 'See a country, pick a city in it'], type: ['Type it', 'See a city, type its country'] },
      ask: { name: 'Which country is this city in?', type: 'Which country is this city in?', card: 'Which country is this city in?' },
      stage: id => `<div class="country">${esc(CITY(id).name)}</div>`,
      reverse: id => `<div class="ask">Which of these cities is in</div><div class="stage-col">${flag(CITY(id).country, 90, 54, 'lg', '')}<div class="country">${esc(C(CITY(id).country).name)}</div></div>`,
      option: (id, kind) => kind === 'flag' ? esc(CITY(id).name) : `${mini(CITY(id).country)}<span>${esc(C(CITY(id).country).name)}</span>`,
      said: (id, kind) => kind === 'flag' ? CITY(id).name : C(CITY(id).country).name,
      match: (t, id) => L.countryMatch.matches(t, CITY(id).country), find: countryMatchFind, otherChip: countryChip,
      result: id => `<b>${esc(CITY(id).name)}</b> is in ${esc(C(CITY(id).country).name)}`,
      reveal: id => `<div class="row" style="justify-content:center">${flag(CITY(id).country, 48, 30)}<span style="font-size:24px;font-weight:750">${esc(C(CITY(id).country).name)}</span></div><div class="faint small">${esc(CITY(id).name)} · ${esc(C(CITY(id).country).subregionName)}</div>`,
      chip: id => `${mini(CITY(id).country)}<span>${esc(CITY(id).name)}, ${esc(C(CITY(id).country).name)}</span>`,
      title: id => CITY(id).name, subtitle: id => `${C(CITY(id).country).name} · ${C(CITY(id).country).subregionName}`, tip: id => CITY(id).note,
      hero: (id, w, h) => flag(CITY(id).country, Math.min(w, 220), Math.min(h, 130), 'lg', `Flag of ${C(CITY(id).country).name}`),
      extra: id => { const c = C(CITY(id).country), o = otherCities(c.code, id);
        return `Capital of ${c.name}: ${c.capital}${o.length ? `. Other cities: ${o.join(', ')}` : ''}`; },
      facts: id => [['Country', C(CITY(id).country).name], ['Region', C(CITY(id).country).subregionName]],
      tile: (id, hidden) => `<span class="fbox" style="height:44px">${hidden ? '<span class="flag-blank"></span>' : flag(CITY(id).country, 66, 44)}</span>
        <span class="name" style="min-height:22px">${esc(CITY(id).name)}</span><span class="small ${hidden ? 'name hidden' : 'muted'}">${hidden ? 'Hidden' : esc(C(CITY(id).country).name)}</span>`,
      peek: id => `<span class="city-chip">${esc(CITY(id).name)}</span>`, mini: id => `<span class="city-chip">${esc(CITY(id).name)}</span>`,
      wall: id => `<span class="city-chip">${esc(CITY(id).name)}</span>`,
      look: id => esc(CITY(id).name), compare: id => esc(CITY(id).name),
      search: id => [CITY(id).name, ...CITY(id).aliases, C(CITY(id).country).name],
      sortKey: id => CITY(id).name,
      // Grouped under each country normally; with countries hidden, a plain A to Z list so the headings don't give them away.
      table: hide => hide
        ? { cols: ['City', 'Country', 'Region'], group: id => CITY(id).name[0],
          cells: (id, hidden) => [`<b>${esc(CITY(id).name)}</b>`, hidden ? '<span class="faint">Hidden, click to reveal</span>' : `<span class="row" style="gap:8px">${mini(CITY(id).country)}${esc(C(CITY(id).country).name)}</span>`,
            `<span class="muted small">${esc(C(CITY(id).country).subregionName)}</span>`] }
        : { cols: ['City', 'Known for'], group: id => C(CITY(id).country).name, groupFlag: id => CITY(id).country,
          order: (a, b) => C(CITY(a).country).name.localeCompare(C(CITY(b).country).name) || CITY(a).name.localeCompare(CITY(b).name),
          cells: id => [`<b>${esc(CITY(id).name)}</b>`, `<span class="muted small">${esc(CITY(id).note)}</span>`] },
    },
    greek: {
      id: 'greek', name: 'Greek', one: 'letter', many: 'letters', items: M.GREEK.map(g => g.id), valid: M.GREEK_BY_ID, info: GK,
      conts: M.GREEK_CONTS, subs: M.GREEK_SUBS, tileW: 120, browseW: 128, wallCls: 'glyphs',
      words: { world: 'Whole alphabet', anywhere: 'from the whole alphabet', conts: 'Sets of six', subs: 'Vowels or consonants', area: 'In order', list: 'Table',
        progress: 'Alphabet progress', bySub: 'Vowels and consonants', lessonsBy: 'Four short lessons in alphabet order', quizSub: 'Test yourself on all 24 letters, or any part of the alphabet.' },
      lessons: L.GREEK_LESSONS, groups: M.GREEK_GROUPS, looks: looksOf(M.GREEK_GROUPS), distract: (c, n, r) => L.poolDistractors(c, n, r, DECKS.greek.looks, M.GREEK, M.GREEK_BY_ID),
      kinds: { name: ['Name the letter', 'See a letter, pick its name'], flag: ['Find the letter', 'See a name, pick the letter'], type: ['Type it', 'See a letter, type its name'] },
      ask: { name: 'Which letter is this?', type: 'Type the name of this letter', card: 'Which letter is this? Type it, or reveal and grade yourself' },
      stage: id => glyph(id, 'xl'),
      reverse: id => `<div class="ask">Which letter is</div><div class="country">${esc(GK(id).name)}</div>`,
      flagGrid: true,
      option: (id, kind) => kind === 'flag' ? glyph(id, 'opt') : esc(GK(id).name),
      said: id => GK(id).name,
      match: (t, id) => L.greekMatch.matches(t, id), find: t => L.greekMatch.find(t), otherChip: id => `${glyph(id, 'sm')}<span>${esc(GK(id).name)}</span>`,
      result: id => `<b>${esc(GK(id).name)}</b> <span class="faint small">sounds like ${esc(GK(id).sound)}</span>`,
      reveal: id => `<div style="font-size:24px;font-weight:750">${esc(GK(id).name)}</div><div class="faint small">Sounds like ${esc(GK(id).sound)}</div>`,
      chip: id => `${glyph(id, 'sm')}<span>${esc(GK(id).name)}</span>`,
      title: id => GK(id).name, subtitle: id => `Letter ${GK(id).n} of 24 · sounds like ${GK(id).sound}`, tip: id => GK(id).tip,
      hero: (id, w, h) => glyph(id, h >= 240 ? 'xl' : 'lg'),
      extra: () => '',
      facts: id => [['Sounds like', GK(id).sound]],
      tile: (id, hidden) => `<span class="fbox" style="height:72px">${glyph(id, 'md')}</span><span class="name ${hidden ? 'hidden' : ''}">${hidden ? 'Hidden' : esc(GK(id).name)}</span>`,
      peek: id => glyph(id, 'sm'), mini: id => glyph(id, 'xs'), wall: id => glyph(id, 'sm'), thumb: id => glyph(id, 'sm'), tiny: id => glyph(id, 'xs'),
      micro: id => glyph(id, 'xs'), groupArt: id => glyph(id, 'sm'), missArt: id => glyph(id, 'md'), missSub: id => `Sounds like ${GK(id).sound}`,
      look: id => `${glyph(id, 'sm')}<span>${esc(GK(id).name)}</span>`,
      compare: id => `<span class="fbox" style="height:140px">${glyph(id, 'lg')}</span><h3>${esc(GK(id).name)}</h3><span class="small muted">Sounds like ${esc(GK(id).sound)}</span>`,
      search: id => [GK(id).name, GK(id).upper, GK(id).lower, ...GK(id).aliases],
      sortKey: id => String(GK(id).n).padStart(2, '0'),
      hide: 'names', searchHint: 'name or letter', placeholder: 'Letter name',
      table: { cols: ['Letter', 'Name', 'Sounds like', 'Kind'], group: id => GK(id).continent,
        cells: (id, hidden) => [glyph(id, 'sm'), `<b>${hidden ? '<span class="faint">Hidden, click to reveal</span>' : esc(GK(id).name)}</b>`,
          `<span class="muted">${esc(GK(id).sound)}</span>`, `<span class="muted small">${GK(id).subregionName}</span>`] },
    },
    elements: {
      id: 'elements', name: 'Elements', one: 'element', many: 'elements', items: M.ELEMENTS.map(e => e.id), valid: M.ELEMENT_BY_ID, info: EL,
      conts: M.EL_CONTS, subs: M.FAMILIES, tileW: 120, browseW: 128, wallCls: 'cells', periodic: true,
      words: { world: 'Whole table', anywhere: 'from the whole table', conts: 'Periods', subs: 'Families', area: 'By period', list: 'By number',
        progress: 'Table progress', bySub: 'By family', lessonsBy: 'Short lessons in atomic-number order', quizSub: 'Test yourself on all 118 elements, a few periods, or one family.' },
      lessons: L.ELEMENT_LESSONS, groups: M.EL_GROUPS, looks: looksOf(M.EL_GROUPS), distract: (c, n, r) => L.poolDistractors(c, n, r, DECKS.elements.looks, M.ELEMENTS, M.ELEMENT_BY_ID),
      kinds: { name: ['Name the element', 'See a symbol, pick the element'], flag: ['Find the symbol', 'See an element, pick its symbol'], type: ['Type it', 'See a symbol, type the element'] },
      ask: { name: 'Which element is this?', type: 'Type the element', card: 'Which element is this? Type it, or reveal and grade yourself' },
      stage: id => cell(id, 'xl'),
      reverse: id => `<div class="ask">Which is the symbol for</div><div class="country">${esc(EL(id).name)}</div>`,
      flagGrid: true,
      option: (id, kind) => kind === 'flag' ? cell(id, 'opt', false) : esc(EL(id).name),
      said: id => EL(id).name,
      match: (t, id) => L.elementMatch.matches(t, id), find: t => L.elementMatch.find(t), otherChip: id => `${cell(id, 'sm')}<span>${esc(EL(id).name)}</span>`,
      result: id => `<b>${esc(EL(id).name)}</b> <span class="faint small">${EL(id).sym} · number ${EL(id).z} · ${esc(EL(id).subregionName.toLowerCase())}</span>`,
      reveal: id => `<div style="font-size:24px;font-weight:750">${esc(EL(id).name)}</div><div class="faint small">Number ${EL(id).z} · ${esc(EL(id).subregionName)}</div>`,
      chip: id => `${cell(id, 'sm')}<span>${esc(EL(id).name)}</span>`,
      title: id => EL(id).name, subtitle: id => `Number ${EL(id).z} · ${EL(id).subregionName} · period ${EL(id).period}${EL(id).group ? `, group ${EL(id).group}` : ''}`, tip: id => EL(id).tip,
      hero: (id, w, h) => cell(id, h >= 240 ? 'xl' : 'lg'),
      extra: () => '',
      facts: id => [['Atomic number', String(EL(id).z)]],
      tile: (id, hidden) => `<span class="fbox" style="height:72px">${cell(id, 'md')}</span><span class="name ${hidden ? 'hidden' : ''}">${hidden ? 'Hidden' : esc(EL(id).name)}</span>`,
      peek: id => cell(id, 'sm'), mini: id => cell(id, 'xs', false), wall: id => cell(id, 'xs', false), thumb: id => cell(id, 'sm'), tiny: id => cell(id, 'xs', false),
      micro: id => cell(id, 'xs', false), groupArt: id => cell(id, 'sm', false), missArt: id => cell(id, 'md'), missSub: id => `${EL(id).sym} · number ${EL(id).z}`,
      look: id => `${cell(id, 'sm')}<span>${esc(EL(id).name)}</span>`,
      compare: id => `<span class="fbox" style="height:140px">${cell(id, 'lg')}</span><h3>${esc(EL(id).name)}</h3><span class="small muted">${esc(EL(id).subregionName)}</span>`,
      search: id => [EL(id).name, EL(id).sym, String(EL(id).z), ...EL(id).aliases],
      sortKey: id => String(EL(id).z).padStart(3, '0'),
      hide: 'names', searchHint: 'name, symbol, number or family', placeholder: 'Element name',
      table: { cols: ['Symbol', 'Element', 'Number', 'Family'], group: id => EL(id).continent,
        cells: (id, hidden) => [cell(id, 'sm', false), `<b>${hidden ? '<span class="faint">Hidden, click to reveal</span>' : esc(EL(id).name)}</b>`,
          `<span class="muted num">${EL(id).z}</span>`, `<span class="muted small">${esc(EL(id).subregionName)}</span>`] },
    },
  };
  const info = (d, id) => d.info ? d.info(id) : C(d.country(id)); // what an item is grouped by (region and continent, or their stand-ins)

  // ---------- lessons ----------
  const nextLesson = () => deck().lessons.find(l => !DS().lessons[l.id]);
  // Everything from the lessons you've finished, in lesson order.
  const learnedCodes = () => [...new Set(deck().lessons.filter(l => DS().lessons[l.id]).flatMap(l => l.codes))].filter(id => deck().valid[id]);
  const lessonById = id => deck().lessons.find(l => l.id === id);

  // ---------- deck switcher ----------
  function drawDeckSwitch() {
    const now = Date.now();
    const btn = d => {
      const due = L.dueCodes(S.decks[d.id].cards, now, d.valid).length;
      return `<button role="tab" aria-selected="${d.id === deck().id}" class="${d.id === deck().id ? 'on' : ''}" data-act="deck" data-arg="${d.id}"
        title="${due ? `${due} due for review` : ''}">${d.name}${due ? `<i class="due-dot"></i>` : ''}</button>`; };
    const all = Object.values(DECKS), geo = all.filter(d => d.country), more = all.filter(d => !d.country);
    const html = `<div class="deck-rows" role="tablist" aria-label="What to learn"><div class="seg deck-seg">${geo.map(btn).join('')}</div><div class="seg deck-seg">${more.map(btn).join('')}</div></div>`;
    $('#deck-switch').innerHTML = html;
    $('#deckbar').innerHTML = html;
    document.title = `${deck().name} · Atlas`;
  }
  function setDeck(id) {
    if (!DECKS[id] || id === S.settings.deck) return;
    if (session && !session.done) endSession();
    S.settings.deck = id; save();
    const name = location.hash.replace(/^#\/?/, '').split('/')[0];
    if (['lesson', 'group', 'play', 'results', 'review', 'weak'].includes(name)) go(['play', 'results'].includes(name) ? '#/' : '#/learn');
    else route();
  }

  // ---------- router ----------
  let keyHandler = null, session = null, sessionTick = null;
  // #/deck/<id> (from the Pursuits hub) switches mode, then shows Home.
  const openDeck = id => { if (DECKS[id] && id !== S.settings.deck) { S.settings.deck = id; save(); } location.replace('#/'); };
  const ROUTES = { '': home, deck: openDeck, learn, lesson: lessonView, group: groupView, review: startReview, weak: startWeak,
    quiz: quizSetup, map: worldMap, play: playView, results: resultsView, browse, progress, settings };
  function route() {
    const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
    if (name !== 'play' && session && !session.done) endSession();
    mapPause(); // leaving (or redrawing) the world map stops its stopwatch until you type again
    keyHandler = null; closeModal(); hideTip();
    document.body.classList.toggle('in-session', name === 'play');
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active',
      a.dataset.nav === ({ '': 'home', lesson: 'learn', group: 'learn', review: 'learn', weak: 'learn', play: session && session.nav, results: session && session.nav }[name] ?? name)));
    const due = L.dueCodes(DS().cards, Date.now(), deck().valid).length;
    const learnLink = $('[data-nav="learn"]');
    learnLink.querySelector('.badge-count')?.remove();
    if (due) learnLink.insertAdjacentHTML('beforeend', `<span class="badge-count" title="${due} due for review">${due}</span>`);
    drawDeckSwitch();
    (ROUTES[name] || home)(arg ? decodeURIComponent(arg) : undefined);
    if (name !== 'play') window.scrollTo(0, 0);
  }
  addEventListener('hashchange', route);

  // ---------- home ----------
  function home() {
    const d = deck(), now = Date.now(), due = L.dueCodes(DS().cards, now, d.valid);
    const n = counts(d.items), N = d.items.length, today = S.activity[L.dayKey(now)] || 0, goal = S.settings.goal;
    const streak = L.streak(S.activity, now), next = nextLesson(), weak = L.weakest(DS().cards, 8, d.valid);
    const hour = new Date().getHours();
    const greet = hour < 5 ? 'Up late' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    const upcoming = Object.entries(DS().cards).filter(([id, r]) => d.valid[id] && r.box >= 1 && r.due > now).map(([, r]) => r).sort((a, b) => a.due - b.due)[0];
    const started = Object.keys(DS().cards).length > 0;
    const peek = ids => `<div class="flags-peek">${ids.slice(0, 7).map(d.peek).join('')}</div>`;

    const reviewCard = due.length
      ? `<div tabindex="0" role="button" class="card action primary-action" data-go="#/review"><span class="kicker">Daily review</span>
          <h2>${plural(due.length, d.one, d.many)} due</h2><p class="muted">Recall them now, right before you'd forget, so they stick.</p>${peek(due)}</div>`
      : `<div tabindex="0" role="button" class="card action" data-go="#/learn"><span class="kicker">Daily review</span><h2>All caught up</h2>
          <p class="muted">${upcoming ? `Next review ${until(upcoming.due)}.` : `Finish a lesson or a quiz and your ${d.many} will start coming back for review.`}</p></div>`;
    const lessonCard = next
      ? `<div tabindex="0" role="button" class="card action ${due.length ? '' : 'primary-action'}" data-go="#/lesson/${next.id}"><span class="kicker">${started ? 'Next lesson' : 'Start here'}</span>
          <h2>${esc(next.title)}</h2><p class="muted">${next.continent} · ${plural(next.codes.length, d.one, d.many)}</p>${peek(next.codes)}</div>`
      : `<div tabindex="0" role="button" class="card action" data-go="#/learn"><span class="kicker">Lessons</span><h2>All ${d.lessons.length} done</h2><p class="muted">Keep them fresh with reviews and quizzes.</p></div>`;
    const quizCard = `<div tabindex="0" role="button" class="card action" data-act="quick" data-arg="10"><span class="kicker">Quick quiz</span><h2>10 random ${d.many}</h2>
      <p class="muted">${kindName(d, quizCfg().kind)}, ${d.words.anywhere}.</p></div>`;

    const recent = DS().quizzes.slice().sort((a, b) => b.ts - a.ts).slice(0, 5);
    view.innerHTML = `
      <div class="page-head"><div><h1>${greet}</h1><p>${started ? `${d.name}: ${n.learning} learning, ${n.known} known and ${n.mastered} mastered, out of ${N}.` : `Learn all ${N} ${d.many} with short lessons, spaced reviews and quizzes.`}</p></div></div>
      <div class="grid g4">
        <div class="card stat"><div class="label">${cap(d.many)} mastered</div><div class="value num">${n.mastered}<small>/ ${N}</small></div><div class="meter"><i style="width:${pct(n.mastered, N)}%"></i></div></div>
        <div class="card stat"><div class="label">Due for review</div><div class="value num">${due.length}</div><div class="sub">${due.length ? 'Ready now' : upcoming ? `Next ${until(upcoming.due)}` : 'Nothing scheduled yet'}</div></div>
        <div class="card stat"><div class="label">Day streak</div><div class="value num">${streak}<small>${streak === 1 ? 'day' : 'days'}</small></div><div class="sub">${today ? 'Practised today' : streak ? 'Practise today to keep it' : 'Answer anything to start one'}</div></div>
        <div class="card stat"><div class="label">Today</div><div class="value num">${today}<small>/ ${goal}</small></div><div class="meter"><i style="width:${Math.min(100, pct(today, goal))}%;${today >= goal ? 'background:var(--good)' : ''}"></i></div></div>
      </div>
      <div class="hero-actions section">${due.length ? reviewCard + lessonCard : lessonCard + reviewCard}${quizCard}</div>
      <div class="grid g2 section">
        <div class="card">
          <div class="card-head"><h2>${d.words.progress}</h2><a class="small muted" href="#/progress">Details</a></div>
          ${d.conts.map(cn => { const ids = d.items.filter(id => info(d, id).continent === cn); const k = counts(ids);
            return `<div class="continent-row"><span>${cn}</span>${mbar(ids)}<span class="n num">${k.known + k.mastered}/${ids.length}</span></div>`; }).join('')}
          <div style="margin-top:14px">${legend()}</div>
        </div>
        <div class="stack">
          <div class="card">
            <div class="card-head"><h2>Recent quizzes</h2><a class="small muted" href="#/progress">History</a></div>
            ${recent.length ? recent.map(q => `<div class="list-row"><div class="grow"><div>${esc(q.label)}</div><div class="small faint">${kindName(d, q.kind)} · ${ago(q.ts)}</div></div><span class="score">${q.correct}/${q.total}</span><span class="faint num small" style="width:42px;text-align:right">${pct(q.correct, q.total)}%</span></div>`).join('')
              : '<div class="empty">No quizzes yet. Your attempts will show up here.</div>'}
          </div>
          <div class="card">
            <div class="card-head"><h2>Needs work</h2>${weak.length ? '<a class="small muted" href="#/weak">Practise these</a>' : ''}</div>
            ${weak.length ? `<div class="row wrap" style="gap:10px">${weak.map(id => `<button class="plain-btn" data-act="detail" data-arg="${id}" data-list="${weak.join(',')}" data-tip="${esc(d.title(id))}">${d.thumb(id)}</button>`).join('')}</div>`
              : `<div class="empty">${cap(d.many)} you miss will collect here so you can drill them.</div>`}
          </div>
        </div>
      </div>`;
  }

  // ---------- learn ----------
  function learn() {
    const d = deck(), now = Date.now(), due = L.dueCodes(DS().cards, now, d.valid), weak = L.weakest(DS().cards, 12, d.valid), next = nextLesson();
    const doneCount = d.lessons.filter(l => DS().lessons[l.id]).length;
    view.innerHTML = `
      <div class="page-head"><div><h1>Learn ${d.many}</h1><p>${d.words.lessonsBy}, reviews spaced out so they stick${d.groups.length ? `, and drills for ${d.many} people mix up` : ''}.</p></div></div>
      <div class="grid ${d.groups.length ? 'g3' : 'g2'}">
        <div class="card stack">
          <div><h2>Daily review</h2><p class="muted small" style="margin-top:6px">${cap(d.many)} come back after 1, 3, 7, 16, 35 and 90 days. Miss one and it starts over.</p></div>
          <button class="btn ${due.length ? 'primary' : ''}" data-go="#/review" ${due.length ? '' : 'disabled'}>${due.length ? `Review ${plural(due.length, d.one, d.many)}` : 'Nothing due'}</button>
        </div>
        <div class="card stack">
          <div><h2>Weak spots</h2><p class="muted small" style="margin-top:6px">The ${d.many} you've missed lately, until they stop being weak.</p></div>
          <button class="btn" data-go="#/weak" ${weak.length ? '' : 'disabled'}>${weak.length ? `Practise ${plural(weak.length, d.one, d.many)}` : 'None yet'}</button>
        </div>
        ${d.groups.length ? `<div class="card stack">
          <div><h2>Look-alikes</h2><p class="muted small" style="margin-top:6px">${d.groups.length} sets of ${d.many} people mix up, side by side with what tells them apart.</p></div>
          <button class="btn" data-act="scroll" data-arg="lookalikes">Compare sets</button>
        </div>` : ''}
      </div>
      <div class="section">
        <div class="section-head"><h2>Lessons</h2><span class="muted small">${doneCount} of ${d.lessons.length} done${doneCount ? ` · <a href="#/quiz" data-act="quiz-learned" style="color:var(--accent);font-weight:600">Quiz all ${learnedCodes().length} you've learned</a>` : ''}</span></div>
        ${(d.conts.every(cn => d.lessons.filter(l => l.continent === cn).length <= 1) ? [null] : d.conts).map(cn => `<div class="continent-block">${cn ? `<h3>${cn}</h3>` : ''}<div class="lesson-grid">${d.lessons.filter(l => !cn || l.continent === cn).map(l => {
          const k = counts(l.codes), done = DS().lessons[l.id], isNext = next && next.id === l.id;
          return `<div class="card lesson ${isNext ? 'next' : ''}" data-go="#/lesson/${l.id}" tabindex="0" role="link">
            <div class="top"><h3>${esc(l.title)}</h3>${done ? `<span class="done-mark">${check}Done</span>` : isNext ? '<span class="next-tag">Next</span>' : `<span class="faint small">${l.codes.length}</span>`}</div>
            <div class="flags-row">${l.codes.map(d.mini).join('')}</div>
            ${mbar(l.codes, 6)}
            <div class="small faint">${k.known + k.mastered} of ${l.codes.length} known${k.mastered ? ` · ${k.mastered} mastered` : ''}</div>
          </div>`; }).join('')}</div></div>`).join('')}
      </div>
      ${d.groups.length ? `<div class="section" id="lookalikes">
        <div class="section-head"><h2>Look-alikes</h2><span class="muted small">Open a set to compare, then drill it</span></div>
        <div class="lesson-grid">${d.groups.map(g => `<div class="card group-card" data-go="#/group/${g.id}" tabindex="0" role="link">
          <h3>${esc(g.title)}</h3><div class="flags-row">${g.codes.slice(0, 6).map(d.groupArt).join('')}</div>
          <div class="small faint">${g.codes.map(c => esc(d.title(c))).join(', ')}</div></div>`).join('')}</div>
      </div>` : ''}`;
    actions['quiz-learned'] = () => { S.settings.quiz[d.id] = { ...quizCfg(), scope: 'learned', length: 'all' }; save(); go('#/quiz'); };
  }

  function studyCardBody(d, id) {
    const looks = d.looks[id] || [], extra = d.extra(id), tip = d.tip(id);
    return `${d.hero(id, 440, 260)}
      <div><h1>${esc(d.title(id))}</h1><p class="meta" style="margin-top:6px">${esc(d.subtitle(id))}</p></div>
      ${tip ? `<p class="tip">${esc(tip)}</p>` : ''}${extra ? `<p class="muted small" style="max-width:560px">${esc(extra)}</p>` : ''}
      ${looks.length ? `<div><div class="small faint" style="margin-bottom:8px">Don't confuse with</div><div class="lookalikes">${looks.map(o => `<button data-act="detail" data-arg="${o}">${d.look(o)}</button>`).join('')}</div></div>` : ''}`;
  }

  // Lesson: study each item, then practise until each is right (recognise it, find it, type it).
  function lessonView(id) {
    const d = deck(), l = lessonById(id);
    if (!l) return go('#/learn');
    let i = 0;
    const draw = () => {
      const code = l.codes[i], last = i === l.codes.length - 1;
      view.innerHTML = `<div class="study">
        <div class="session-top"><a class="btn ghost" href="#/learn">${cross}<span class="sr">Back</span></a>
          <div class="title grow">${esc(l.title)} <span class="faint">· ${d.many} · study</span></div>
          <button class="btn ghost" data-act="lesson-practice" data-arg="${l.id}">Skip to practice</button></div>
        <div class="card study-card pop">
          <div class="dots">${l.codes.map((_, j) => `<i class="${j === i ? 'on' : j < i ? 'seen' : ''}"></i>`).join('')}</div>
          ${studyCardBody(d, code)}
          <div class="note-box"><label for="note">Your memory hook</label><textarea id="note" class="input" rows="2" placeholder="Anything that helps you remember it">${esc(DS().notes[code] || '')}</textarea></div>
          <div class="row" style="justify-content:center;gap:12px;margin-top:4px">
            <button class="btn" data-act="study-prev" ${i ? '' : 'disabled'}>Back <span class="kbd">&larr;</span></button>
            <button class="btn primary big" data-act="study-next">${last ? 'Start practice' : 'Next'} <span class="kbd">&rarr;</span></button>
          </div>
        </div></div>`;
      $('#note').addEventListener('input', e => setNote(code, e.target.value));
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

  // Options for a practice question: prefer ones from `prefer` (the lesson or set), fill up with the deck's usual picks.
  function choicesFor(d, id, prefer) {
    const pick = [];
    const ok = x => x !== id && !pick.includes(x) && (d.id !== 'cities' || ![id, ...pick].some(p => CITY(p).country === CITY(x).country));
    for (const x of L.shuffle(prefer)) if (pick.length < 3 && ok(x)) pick.push(x);
    for (const x of d.distract(id, 6)) if (pick.length < 3 && ok(x)) pick.push(x);
    return L.shuffle([id, ...pick]);
  }
  function startLessonPractice(l) {
    const d = deck();
    const qs = [
      ...L.shuffle(l.codes).map(code => ({ code, kind: 'name', choices: choicesFor(d, code, l.codes) })),
      ...L.shuffle(l.codes).map(code => ({ code, kind: 'flag', choices: choicesFor(d, code, l.codes) })),
      ...L.shuffle(l.codes).map(code => ({ code, kind: 'type' })),
    ];
    startSession({ mode: 'lesson', nav: 'learn', title: l.title, queue: qs, requeue: true, lesson: l.id, back: '#/learn' });
  }

  function groupView(id) {
    const d = deck(), gi = d.groups.findIndex(g => g.id === id);
    if (gi < 0) return go('#/learn');
    const g = d.groups[gi], prev = d.groups[gi - 1], next = d.groups[gi + 1];
    view.innerHTML = `<div class="study" style="max-width:1000px">
      <div class="session-top"><a class="btn ghost" href="#/learn">${cross}<span class="sr">Back</span></a><div class="title grow">Look-alikes · ${esc(g.title)}</div>
        <span class="faint small">${gi + 1} of ${d.groups.length}</span></div>
      <div class="card" style="padding:26px">
        <p style="font-size:17px;text-align:center;max-width:680px;margin:0 auto 24px">${esc(g.tip)}</p>
        <div class="compare">${g.codes.map(c => `<button class="item card" data-act="detail" data-arg="${c}" data-list="${g.codes.join(',')}" style="cursor:pointer">
          ${d.compare(c)}${levelPill(c)}</button>`).join('')}</div>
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
    const d = deck(), due = L.dueCodes(DS().cards, Date.now(), d.valid).slice(0, 40);
    if (!due.length) { toast('Nothing is due for review right now'); return go('#/learn'); }
    startSession({ mode: 'review', nav: 'learn', title: `${d.name} review`, queue: L.shuffle(due).map(code => ({ code, kind: 'card' })), requeue: true, back: '#/learn' });
  }
  function startWeak() {
    const d = deck(), weak = L.weakest(DS().cards, 12, d.valid);
    if (!weak.length) { toast(`No weak ${d.many} yet`); return go('#/learn'); }
    const kinds = ['name', 'flag', 'type'];
    startSession({ mode: 'practice', nav: 'learn', title: 'Weak spots', requeue: true, back: '#/learn',
      queue: L.shuffle(weak).map((code, i) => ({ code, kind: kinds[i % 3], choices: choicesFor(d, code, d.looks[code] || []) })) });
  }

  // ---------- quiz setup ----------
  const quizCfg = () => ({ scope: 'world', continents: [], subregions: [], groups: [], custom: [], items: [], kind: 'name', length: 20, ...(S.settings.quiz[deck().id] || {}) });
  function scopeCodes(q) {
    const d = deck(), inf = id => info(d, id);
    switch (q.scope) {
      case 'continents': return d.items.filter(id => q.continents.includes(inf(id).continent));
      case 'regions': return d.items.filter(id => q.subregions.includes(inf(id).subregion));
      case 'countries': return d.items.filter(id => q.custom.includes(d.country(id)));
      case 'groups': return [...new Set(d.groups.filter(g => q.groups.includes(g.id)).flatMap(g => g.codes))];
      case 'items': return (q.items || []).filter(id => d.valid[id]);
      case 'weak': return L.weakest(DS().cards, 30, d.valid);
      case 'learned': return learnedCodes();
      default: return d.items;
    }
  }
  function scopeLabel(q) {
    const d = deck(), list = xs => xs.length <= 3 ? xs.join(', ') : `${xs.slice(0, 2).join(', ')} +${xs.length - 2}`;
    switch (q.scope) {
      case 'continents': return list(q.continents);
      case 'regions': return list(q.subregions.map(id => (d.subs.find(s => s.id === id) || { name: '?' }).name));
      case 'countries': return q.custom.length <= 3 ? q.custom.map(c => C(c).name).join(', ') : `${q.custom.length} chosen countries`;
      case 'groups': return `Look-alikes: ${list(d.groups.filter(g => q.groups.includes(g.id)).map(g => g.title))}`;
      case 'items': return q.label || `${plural(q.items.length, d.one, d.many)}`;
      case 'weak': return 'Weak spots';
      case 'learned': return `Learned in lessons`;
      default: return d.words.world;
    }
  }
  const qLen = (q, n) => q.length === 'all' ? n : Math.min(q.length, n);
  // Same scope + type + length = comparable attempts for "personal best".
  const qKey = q => [q.scope, q.kind, q.length, { continents: q.continents, regions: q.subregions, groups: q.groups, countries: q.custom, items: q.items, learned: q.scope === 'learned' ? learnedCodes() : [] }[q.scope]?.slice().sort() || ''].join('|');

  let pickFilter = '';
  function quizSetup() {
    const d = deck(), q = quizCfg();
    if (q.scope === 'groups' && !d.groups.length) q.scope = 'world';
    if (q.scope === 'items' || (q.scope === 'countries' && !d.country)) q.scope = 'world';
    const setQ = patch => { S.settings.quiz[d.id] = { ...q, ...patch }; save(); quizSetup(); };
    const codes = scopeCodes(q), n = qLen(q, codes.length);
    const best = DS().quizzes.filter(x => x.key === qKey(q)).sort((a, b) => b.correct / b.total - a.correct / a.total || a.ms - b.ms)[0];
    const toggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
    const countIn = f => d.items.filter(id => f(info(d, id))).length;
    const pickShown = () => { const f = L.norm(pickFilter); return D.COUNTRIES.filter(c => !f || L.norm([c.name, c.capital, c.subregionName, c.continent, ...c.aliases].join(' ')).includes(f)).map(c => c.code); };
    const scopes = [['world', d.words.world], ['continents', d.words.conts], ['regions', d.words.subs], ...(d.country ? [['countries', 'Pick countries']] : []), ...(d.groups.length ? [['groups', 'Look-alikes']] : []), ['learned', 'Learned'], ['weak', 'Weak spots']];
    const subChip = s => `<button class="chip ${q.subregions.includes(s.id) ? 'on' : ''}" data-act="q-sub" data-arg="${s.id}">${esc(s.name)} <span class="faint">${countIn(c => c.subregion === s.id)}</span></button>`;
    const scopeBody = {
      world: `<p class="muted">All ${d.items.length} ${d.many}. Pick a length below for a random set.</p>`,
      continents: `<div class="chips">${d.conts.map(cn => `<button class="chip ${q.continents.includes(cn) ? 'on' : ''}" data-act="q-cont" data-arg="${cn}">${cn} <span class="faint">${countIn(c => c.continent === cn)}</span></button>`).join('')}</div>`,
      regions: d.subs[0].continent ? d.conts.map(cn => `<div class="sub-group"><span class="faint">${cn}</span><div class="chips">${d.subs.filter(s => s.continent === cn && countIn(c => c.subregion === s.id)).map(subChip).join('')}</div></div>`).join('')
        : `<div class="chips">${d.subs.map(subChip).join('')}</div>`,
      countries: `<div class="row wrap"><div class="search grow">${searchIcon}<input class="input" id="pick-q" placeholder="Search countries, capitals or regions" value="${esc(pickFilter)}"></div>
          <button class="btn" data-act="pick-all">Select shown</button><button class="btn ghost" data-act="pick-none">Clear</button></div>
          <div class="small muted" style="margin-top:10px">${q.custom.length} selected${d.id === 'cities' ? ` · ${plural(codes.length, 'city', 'cities')} in them` : ''}</div><div class="pick-list" id="pick-list"></div>`,
      groups: `<div class="row" style="margin-bottom:12px"><button class="btn" data-act="q-groups-all">${q.groups.length === d.groups.length ? 'Clear all' : 'Select all sets'}</button></div>
          <div class="chips">${d.groups.map(g => `<button class="chip ${q.groups.includes(g.id) ? 'on' : ''}" data-act="q-group" data-arg="${g.id}">${g.codes.slice(0, 3).map(d.micro).join('')} ${esc(g.title)}</button>`).join('')}</div>`,
      learned: `<p class="muted">${codes.length ? `All ${codes.length} ${d.many} from the ${plural(d.lessons.filter(l => DS().lessons[l.id]).length, 'lesson', 'lessons')} you've finished. It grows as you finish more.` : `Nothing here yet. Finish a lesson in Learn and its ${d.many} show up here.`}</p>
          ${codes.length ? `<div class="row wrap" style="gap:8px;margin-top:12px;max-height:190px;overflow:auto">${codes.map(id => `<button class="plain-btn" data-act="detail" data-arg="${id}" data-list="${codes.join(',')}" data-tip="${esc(d.title(id))}">${d.mini(id)}</button>`).join('')}</div>` : ''}`,
      weak: `<p class="muted">${codes.length ? `Your ${codes.length} weakest ${d.many}, based on recent misses.` : `Nothing here yet. ${cap(d.many)} you miss will show up as weak spots.`}</p>`,
    }[q.scope];

    view.innerHTML = `
      <div class="page-head"><div><h1>Quiz: ${d.many}</h1><p>${d.words.quizSub} Every answer counts toward your progress.</p></div></div>
      <div class="quick">
        <button data-act="quick" data-arg="10"><b>Random 10</b><span>${kindName(d, q.kind)}, ${d.words.world.toLowerCase()}</span></button>
        <button data-act="quick" data-arg="25"><b>Random 25</b><span>${kindName(d, q.kind)}, ${d.words.world.toLowerCase()}</span></button>
        <button data-act="quick" data-arg="all"><b>All ${d.items.length}</b><span>${kindName(d, q.kind)}, the full set</span></button>
      </div>
      <div class="setup section">
        <div>
          <div class="card"><div class="step-label">1 · What to quiz</div>
            <div class="seg" style="margin-bottom:16px">${scopes.map(([id, t]) => `<button class="${q.scope === id ? 'on' : ''}" data-act="q-scope" data-arg="${id}">${t}</button>`).join('')}</div>
            ${scopeBody}
          </div>
          <div class="card"><div class="step-label">2 · Question type</div>
            <div class="kinds">${[...Object.entries(d.kinds), ['mixed', MIXED]].map(([id, [t, ds]]) => `<button class="kind ${q.kind === id ? 'on' : ''}" data-act="q-kind" data-arg="${id}"><b>${t}</b><span>${ds}</span></button>`).join('')}</div>
          </div>
          <div class="card"><div class="step-label">3 · Length</div>
            <div class="chips">${[10, 20, 50, 'all'].map(len => `<button class="chip ${q.length === len ? 'on' : ''}" data-act="q-len" data-arg="${len}">${len === 'all' ? `All${codes.length ? ` (${codes.length})` : ''}` : len}</button>`).join('')}</div>
          </div>
        </div>
        <div class="card summary-card stack">
          <div><div class="step-label">Your quiz</div><div class="count num">${n}</div><div class="muted">${n === 1 ? 'question' : 'questions'}</div></div>
          <div><div style="font-weight:650">${esc(scopeLabel(q) || 'Nothing selected')}</div><div class="small muted">${d.name} · ${kindName(d, q.kind)}${codes.length > n ? ` · random ${n} of ${codes.length}` : ''}</div></div>
          ${best ? `<div class="small muted">Best: <b class="num" style="color:var(--text)">${best.correct}/${best.total}</b> in ${dur(best.ms)} · ${ago(best.ts)}</div>` : ''}
          <button class="btn primary big" data-act="q-start" ${n ? '' : 'disabled'} style="width:100%">Start quiz <span class="kbd">Enter</span></button>
        </div>
      </div>`;

    Object.assign(actions, {
      'q-scope': s => { pickFilter = ''; setQ({ scope: s, ...(s === 'learned' ? { length: 'all' } : q.scope === 'learned' && q.length === 'all' ? { length: 20 } : {}) }); },
      'q-cont': cn => setQ({ continents: toggle(q.continents, cn) }),
      'q-sub': id => setQ({ subregions: toggle(q.subregions, id) }),
      'q-group': id => setQ({ groups: toggle(q.groups, id) }),
      'q-groups-all': () => setQ({ groups: q.groups.length === d.groups.length ? [] : d.groups.map(g => g.id) }),
      'q-kind': k => setQ({ kind: k }),
      'q-len': len => setQ({ length: len === 'all' ? 'all' : +len }),
      'q-start': () => n && startQuiz(q),
      'pick-all': () => setQ({ custom: [...new Set([...q.custom, ...pickShown()])] }),
      'pick-none': () => setQ({ custom: [] }),
    });
    keyHandler = e => { if (e.key === 'Enter' && !['INPUT', 'BUTTON'].includes(e.target.tagName) && n) startQuiz(q); };

    if (q.scope === 'countries') {
      const input = $('#pick-q');
      const drawList = () => {
        const shown = pickShown();
        $('#pick-list').innerHTML = shown.length ? D.COUNTRIES.filter(c => shown.includes(c.code)).sort((a, b) => a.name.localeCompare(b.name)).map(c => `<label class="pick">
          <input type="checkbox" data-code="${c.code}" ${q.custom.includes(c.code) ? 'checked' : ''}>${flag(c.code, 36, 22)}<span class="grow">${esc(c.name)}</span><span class="small faint">${esc(d.id === 'cities' ? plural((D.CITIES_OF[c.code] || []).length, 'city', 'cities') : c.subregionName)}</span></label>`).join('')
          : '<div class="empty">No matches</div>';
      };
      input.addEventListener('input', () => { pickFilter = input.value; drawList(); });
      $('#pick-list').addEventListener('change', e => {
        const code = e.target.dataset.code; if (!code) return;
        S.settings.quiz[d.id] = { ...q, custom: toggle(q.custom, code) }; save();
        const y = $('#pick-list').scrollTop; quizSetup(); $('#pick-list').scrollTop = y;
      });
      drawList();
      if (pickFilter) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    }
  }
  function startQuiz(q, remember = true) {
    const d = deck(), codes = scopeCodes(q);
    if (!codes.length) return;
    if (remember) { S.settings.quiz[d.id] = q; save(); }
    startSession({ mode: 'quiz', nav: 'quiz', title: scopeLabel(q), queue: L.buildQuiz(codes, q.kind, qLen(q, codes.length), Math.random, d.distract), cfg: q, back: '#/quiz' });
  }

  // ---------- sessions: one engine for quizzes, lessons, reviews and drills ----------
  function startSession(s) {
    session = { i: 0, log: [], start: Date.now(), answered: false, deck: deck().id, ...s };
    if (/^#\/(review|weak)/.test(location.hash)) location.replace('#/play'); else go('#/play');
  }
  function endSession() { clearInterval(sessionTick); clearTimeout(session && session.timer); session = null; }

  function playView() {
    const s = session;
    if (!s || s.done || s.deck !== deck().id) return go('#/');
    const d = deck(), q = s.queue[s.i];
    const right = s.log.filter(x => !x.retry && x.ok).length;
    const total = s.queue.filter(x => !x.retry).length;
    const pos = s.queue.slice(0, s.i).filter(x => !x.retry).length + (q.retry ? 0 : 1);
    s.answered = false; s.revealed = false;
    let body;
    if (q.kind === 'name') {
      body = `<div class="prompt"><div class="ask">${d.ask.name}</div><div class="stage ${d.textStage ? 'text' : ''}">${d.stage(q.code)}</div></div>
        <div class="choices">${q.choices.map((o, j) => `<button class="choice" data-act="pick" data-arg="${o}"><span class="kbd">${j + 1}</span>${d.option(o, 'name')}</button>`).join('')}</div>`;
    } else if (q.kind === 'flag') {
      body = `<div class="prompt">${d.reverse(q.code)}</div>
        <div class="choices ${d.flagGrid ? 'flags-grid' : ''}">${q.choices.map((o, j) => `<button class="choice ${d.flagGrid ? 'flagc' : ''}" data-act="pick" data-arg="${o}" aria-label="Option ${j + 1}"><span class="kbd">${j + 1}</span>${d.option(o, 'flag')}</button>`).join('')}</div>`;
    } else {
      const card = q.kind === 'card';
      body = `<div class="prompt"><div class="ask">${card ? d.ask.card : d.ask.type}</div><div class="stage ${d.textStage ? 'text' : ''}">${d.stage(q.code)}</div>${card ? '<div class="faint small" style="margin-top:12px">Type it, or press Space to reveal and grade yourself</div>' : ''}</div>
        <form class="type-row" id="type-form" autocomplete="off"><input class="input" id="type-in" placeholder="${d.placeholder}" spellcheck="false" autocapitalize="off" autocomplete="off">
          <button class="btn primary" type="submit">Check</button></form>
        <div class="feedback-actions">${card ? '<button class="btn" data-act="reveal">Show answer <span class="kbd">Space</span></button>' : '<button class="btn ghost" data-act="dunno">I don\'t know</button>'}</div>`;
    }
    view.innerHTML = `<div class="session">
      <div class="session-top"><button class="btn ghost" data-act="quit" title="Leave (Esc twice)">${cross}<span class="sr">Leave</span></button>
        <div class="title">${esc(s.title)}</div><div class="progress"><i style="width:${pct(pos - 1, total)}%"></i></div>
        <div class="session-stats"><span><b>${Math.min(pos, total)}</b>/${total}</span><span id="right-count"><b>${right}</b> right</span>${s.mode === 'quiz' ? `<span id="clock">${dur(Date.now() - s.start)}</span>` : ''}</div></div>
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
    if (nx && d.country) for (const id of nx.choices || [nx.code]) new Image().src = `flags/${d.country(id)}.svg`;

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
    if (Date.now() - quitAt < 2000 || session.log.length === 0) { $('#toast').classList.remove('show'); const back = session.back; endSession(); return go(back); }
    quitAt = Date.now(); toast('Press Esc again to leave. Answers so far are saved.');
  }

  // otherHTML: a chip for what a wrong answer actually was, shown next to the right one.
  function settle(ok, said, otherHTML) {
    const s = session, d = deck(), q = s.queue[s.i];
    s.answered = true;
    answer(q.code, ok);
    s.log.push({ code: q.code, kind: q.kind, ok, said: said || null, retry: !!q.retry });
    if (!ok && s.requeue) s.queue.splice(Math.min(s.i + 3, s.queue.length), 0, { ...q, retry: true, choices: q.choices && L.shuffle(q.choices) });
    const note = DS().notes[q.code] ? `<div class="note-view" style="margin-top:6px">${esc(DS().notes[q.code])}</div>` : '';
    const tip = d.tip(q.code);
    $('#fb').innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}"><span class="icon">${ok ? check : cross}</span><div class="body">
      <div><span class="verdict">${ok ? 'Correct' : 'Not quite'}</span> · ${d.result(q.code)}</div>
      ${tip ? `<div class="tip">${esc(tip)}</div>` : ''}${note}
      ${otherHTML ? `<div class="confused"><div>${d.chip(q.code)}</div><span class="faint small">vs your answer</span><div>${otherHTML}</div></div>` : ''}
      </div></div>
      <div class="feedback-actions"><button class="btn ${ok ? '' : 'primary'}" data-act="next">${s.i + 1 >= s.queue.length ? 'See results' : 'Next'} <span class="kbd">Enter</span></button></div>`;
    const rc = $('#right-count'); if (rc) rc.innerHTML = `<b>${s.log.filter(x => !x.retry && x.ok).length}</b> right`;
    // Right answers move on by themselves; misses wait so you can look.
    if (ok) s.timer = setTimeout(advance, q.kind === 'card' ? 1100 : 950);
  }
  function pick(id) {
    const s = session, d = deck(), q = s.queue[s.i];
    if (s.answered) return;
    const ok = id === q.code;
    $('#qa').classList.add('answered');
    document.querySelectorAll('.choice').forEach(b => {
      const o = b.dataset.arg;
      b.classList.add(o === q.code ? 'correct' : o === id ? 'wrong' : 'dim');
      if (d.flagGrid && q.kind === 'flag') b.insertAdjacentHTML('beforeend', `<span class="reveal-name">${esc(d.title(o))}</span>`);
    });
    // A wrong city pick on 'which country' was a country, not the city it stands for.
    settle(ok, d.said(id, q.kind), ok ? null : d.id === 'cities' && q.kind === 'name' ? countryChip(CITY(id).country) : d.chip(id));
  }
  function submitTyped(text) {
    const s = session, d = deck(), q = s.queue[s.i];
    const ok = d.match(text, q.code);
    const input = $('#type-in');
    input.disabled = true; input.classList.add(ok ? 'correct' : 'wrong');
    if (!ok) input.parentElement.classList.add('shake');
    // If the text was clearly something else in the deck, show that next to the right answer.
    const other = ok ? null : d.find(text);
    document.querySelectorAll('.feedback-actions [data-act="reveal"], .feedback-actions [data-act="dunno"]').forEach(b => b.remove());
    settle(ok, text.trim().slice(0, 60), other ? d.otherChip(other) : null);
  }
  function reveal() {
    const s = session, d = deck(), q = s.queue[s.i];
    if (s.answered || s.revealed) return;
    s.revealed = true;
    const input = $('#type-in'), tip = d.tip(q.code);
    input.disabled = true; input.blur();
    $('.feedback-actions').innerHTML = '';
    $('#fb').innerHTML = `<div class="feedback"><div class="body" style="text-align:center;align-items:center">
        ${d.reveal(q.code)}${tip ? `<div class="tip">${esc(tip)}</div>` : ''}${DS().notes[q.code] ? `<div class="note-view">${esc(DS().notes[q.code])}</div>` : ''}</div></div>
      <div class="feedback-actions"><button class="btn" data-act="grade" data-arg="0">Missed it <span class="kbd">1</span></button>
        <button class="btn primary" data-act="grade" data-arg="1">Got it <span class="kbd">2</span></button></div>`;
  }
  function grade(ok) {
    const s = session;
    if (!s.revealed || s.answered) return;
    s.answered = true;
    const q = s.queue[s.i];
    answer(q.code, ok);
    s.log.push({ code: q.code, kind: q.kind, ok, said: null, retry: !!q.retry });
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
    s.misses = firsts.filter(x => !x.ok).map(x => ({ code: x.code, said: x.said }));
    if (s.mode === 'quiz') {
      const key = qKey(s.cfg), prior = DS().quizzes.filter(x => x.key === key), score = s.correct / s.total;
      s.best = prior.length > 0 && prior.every(x => score > x.correct / x.total || (score === x.correct / x.total && s.ms < x.ms));
      DS().quizzes.push({ ts: Date.now(), label: s.title, kind: s.cfg.kind, key, total: s.total, correct: s.correct, ms: s.ms, misses: s.misses });
      if (DS().quizzes.length > 1000) DS().quizzes = DS().quizzes.slice(-1000);
    }
    if (s.mode === 'lesson') DS().lessons[s.lesson] = { done: Date.now(), acc: pct(s.correct, s.total) };
    save();
    go('#/results');
  }

  function resultsView() {
    const s = session;
    if (!s || !s.done || s.deck !== deck().id) return go('#/');
    const d = deck(), p = pct(s.correct, s.total), R = 56, circ = 2 * Math.PI * R;
    const headline = p === 100 ? 'Perfect run' : p >= 90 ? 'Excellent' : p >= 75 ? 'Solid work' : p >= 50 ? 'Getting there' : 'Keep at it';
    const uniqMiss = [...new Map(s.misses.map(m => [m.code, m])).values()];
    const l = s.lesson && lessonById(s.lesson), nl = l && nextLesson();
    const title = { quiz: headline, lesson: `${l ? esc(l.title) : 'Lesson'} complete`, review: 'Review done', practice: 'Practice done' }[s.mode];
    const sub = s.mode === 'quiz' ? `${esc(s.title)} · ${d.name} · ${kindName(d, s.cfg.kind)}${s.best ? ' · <b style="color:var(--good)">New personal best</b>' : ''}`
      : s.mode === 'lesson' ? `These ${d.many} are now in your review schedule and will come back tomorrow.`
      : s.mode === 'review' ? `${plural(new Set(s.log.map(x => x.code)).size, d.one, d.many)} reviewed. Misses come back sooner.`
      : `Practised ${d.many} will come back in your reviews.`;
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
      ${uniqMiss.length ? `<div class="section"><div class="section-head"><h2>Missed</h2><span class="muted small">${plural(uniqMiss.length, d.one, d.many)}</span></div>
        <div class="miss-list">${uniqMiss.map(m => `<div class="card miss" data-act="detail" data-arg="${m.code}" data-list="${uniqMiss.map(x => x.code).join(',')}">
          ${d.missArt(m.code)}
          <div><div class="name">${esc(d.title(m.code))}</div>${d.missSub(m.code) ? `<div class="small muted">${esc(d.missSub(m.code))}</div>` : ''}
          <div class="given">${m.said ? `You said ${esc(m.said)}` : 'Not answered'}</div></div></div>`).join('')}</div></div>` : ''}
      <div class="section"><div class="section-head"><h2>Where these stand</h2>${legend(shownCodes)}</div>
        <div class="tiles" style="--tile:${d.tileW}px">${shownCodes.map(c => tile(c, shownCodes)).join('')}</div></div>
    </div>`;
    Object.assign(actions, {
      'retry-miss': () => startQuiz({ ...s.cfg, scope: 'items', items: uniqMiss.map(m => m.code), label: `${s.title} (missed)`, length: 'all' }, false),
      again: () => startQuiz(s.cfg, false),
      'quiz-lesson': () => startQuiz({ ...quizCfg(), scope: 'items', items: l.codes, label: l.title, length: 'all', kind: 'mixed' }, false),
    });
    const shownAt = Date.now();
    keyHandler = e => { if (e.key === 'Enter' && Date.now() - shownAt > 700 && !['BUTTON', 'A'].includes(e.target.tagName)) { const b = view.querySelector('.results-hero .btn.primary'); if (b) { e.preventDefault(); b.click(); } } };
  }

  // ---------- browse ----------
  const B = { mode: 'area', q: '', cont: '', hide: false, revealed: new Set() };
  function tile(id, list) {
    const d = deck(), l = levelOf(id), hidden = B.hide && !B.revealed.has(id) && location.hash.startsWith('#/browse');
    return `<button class="tile" data-act="tile" data-arg="${id}" data-list="${list.join(',')}" ${hidden ? 'data-hidden="1"' : ''}>
      <i class="dot m-${l.id}" data-tip="${l.name}"></i>${d.tile(id, hidden)}</button>`;
  }
  function browse(mode) {
    const d = deck();
    if (mode) B.mode = mode;
    const hideLabel = `Hide ${d.hide}`;
    view.innerHTML = `
      <div class="page-head"><div><h1>Browse ${d.many}</h1><p>Every ${d.one}, labeled. Turn on <b>${hideLabel}</b> to test yourself as you scroll.</p></div>
        <div class="seg">${[['area', d.words.area], ['country', d.words.list], ['all', d.periodic ? 'Periodic table' : `All ${d.many}`]].map(([id, t]) => `<button class="${B.mode === id ? 'on' : ''}" data-act="b-mode" data-arg="${id}">${t}</button>`).join('')}</div></div>
      <div class="toolbar">
        <div class="search">${searchIcon}<input class="input" id="b-q" placeholder="Search by ${d.searchHint}  ( / )" value="${esc(B.q)}"></div>
        <div class="chips">${['', ...d.conts].map(cn => `<button class="chip ${B.cont === cn ? 'on' : ''}" data-act="b-cont" data-arg="${cn}">${cn || 'All'}</button>`).join('')}</div>
        <label class="toggle"><input type="checkbox" id="b-hide" ${B.hide ? 'checked' : ''}>${hideLabel}</label>
      </div>
      <div id="b-list"></div>`;
    const input = $('#b-q');
    input.addEventListener('input', () => { B.q = input.value; drawBrowse(); });
    $('#b-hide').addEventListener('change', e => { B.hide = e.target.checked; B.revealed.clear(); drawBrowse(); });
    Object.assign(actions, { 'b-mode': m => { B.mode = m; browse(); }, 'b-cont': cn => { B.cont = cn; browse(); } });
    keyHandler = e => { if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) { e.preventDefault(); input.focus(); } };
    drawBrowse();
    if (B.q) { input.focus(); input.setSelectionRange(B.q.length, B.q.length); }
  }
  function drawBrowse() {
    const d = deck(), f = L.norm(B.q);
    const shown = d.items.filter(id => { const c = info(d, id); return (!B.cont || c.continent === B.cont) &&
      (!f || L.norm([...d.search(id), c.subregionName, c.continent].join(' ')).includes(f)); });
    const az = shown.slice().sort((a, b) => d.sortKey(a).localeCompare(d.sortKey(b)));
    const el = $('#b-list');
    if (!shown.length) { el.innerHTML = `<div class="empty card">No ${d.many} match that search.</div>`; return; }
    if (B.mode === 'all' && d.periodic) {
      el.innerHTML = periodicTable(d, new Set(shown));
    } else if (B.mode === 'all') {
      el.innerHTML = `<div class="muted small" style="margin-bottom:12px">${plural(az.length, d.one, d.many)}, ${d.country ? 'A to Z' : 'in order'}</div><div class="tiles" style="--tile:${d.browseW}px">${az.map(id => tile(id, az)).join('')}</div>`;
    } else if (B.mode === 'country') {
      const t = typeof d.table === 'function' ? d.table(B.hide) : d.table, rows = t.order ? shown.slice().sort(t.order) : az;
      let group = '';
      const list = rows.join(',');
      el.innerHTML = `<div class="card" style="padding:6px 8px"><table class="table"><thead><tr>${t.cols.map((c, i) => `<th ${i === 0 ? `style="width:${d.id === 'cities' ? 220 : 84}px"` : ''}>${c}</th>`).join('')}<th>Progress</th></tr></thead><tbody>${rows.map(id => {
        const g = t.group(id);
        const head = g !== group ? (group = g, `<tr class="letter"><td colspan="${t.cols.length + 1}">${t.groupFlag ? `<span class="row" style="gap:8px">${mini(t.groupFlag(id))}${esc(g)}</span>` : esc(g)}</td></tr>`) : '';
        const r = DS().cards[id], hidden = B.hide && !B.revealed.has(id);
        return `${head}<tr class="click" data-act="tile" data-arg="${id}" data-list="${list}" ${hidden ? 'data-hidden="1"' : ''}>${t.cells(id, hidden).map(c => `<td>${c}</td>`).join('')}
          <td>${levelPill(id)}${r && r.seen ? ` <span class="faint small num">${r.right}/${r.seen}</span>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
    } else {
      el.innerHTML = d.conts.filter(cn => shown.some(id => info(d, id).continent === cn)).map(cn => {
        const cc = shown.filter(id => info(d, id).continent === cn);
        const all = d.items.filter(id => info(d, id).continent === cn);
        return `<div class="area"><div class="section-head"><h2>${cn}</h2><span class="muted small">${plural(cc.length, d.one, d.many)}</span></div>${mbar(all, 6)}
          ${d.subs.filter(s => (!s.continent || s.continent === cn) && cc.some(id => info(d, id).subregion === s.id)).map(s => {
            const sc = cc.filter(id => info(d, id).subregion === s.id);
            return `<h3>${esc(s.name)}</h3><div class="tiles" style="--tile:${d.browseW}px">${sc.map(id => tile(id, shown)).join('')}</div>`; }).join('')}</div>`;
      }).join('');
    }
  }

  // The real 18-column layout. Cells outside the search or period filter fade instead of disappearing,
  // so the table keeps its shape; Hide names blanks the names (symbols stay, as on a real table).
  function periodicTable(d, shown) {
    const list = d.items.filter(id => shown.has(id)).join(',');
    const cellBtn = id => {
      const e = EL(id), l = levelOf(id), hidden = B.hide && !B.revealed.has(id), row = e.fRow ? e.fRow + 8 : e.period, col = e.fRow ? e.z - (e.fRow === 1 ? 57 : 89) + 3 : e.group;
      return `<button class="pt-cell fam-${e.family} ${shown.has(id) ? '' : 'out'}" style="grid-row:${row};grid-column:${col}" data-act="tile" data-arg="${id}" data-list="${list}" ${hidden ? 'data-hidden="1"' : ''}
        data-tip="${hidden ? 'Hidden name' : `<b>${esc(e.name)}</b>`} · ${e.z}<br>${esc(e.subregionName)}<br>${l.name}"><i>${e.z}</i><b>${e.sym}</b><small>${hidden ? '&nbsp;' : esc(e.name)}</small><span class="lv m-${l.id}"></span></button>`;
    };
    const marker = (row, text) => `<div class="pt-mark" style="grid-row:${row};grid-column:3">${text}</div>`;
    return `<div class="card pt-wrap"><div class="pt">${M.ELEMENTS.map(e => cellBtn(e.id)).join('')}${marker(6, '57–71')}${marker(7, '89–103')}
      <div class="pt-gap" style="grid-row:8"></div></div>
      <div class="pt-legend">${M.FAMILIES.map(f => `<span><i class="fam-${f.id}"></i>${esc(f.name)}</span>`).join('')}</div>
      <div class="small faint" style="margin-top:8px">The bar under each cell shows how well you know it. ${legend()}</div></div>`;
  }

  // ---------- detail sheet ----------
  let sheet = null;
  function openDetail(id, list) {
    sheet = { code: id, list: list && list.length ? list : [id] };
    drawDetail();
  }
  function drawDetail() {
    const d = deck(), { code, list } = sheet, r = DS().cards[code], i = list.indexOf(code);
    if (!d.valid[code]) return closeModal();
    const looks = d.looks[code] || [], groups = d.groups.filter(g => g.codes.includes(code)), tip = d.tip(code), extra = d.extra(code);
    const m = $('#modal');
    m.hidden = false;
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(d.title(code))}">
      <div class="sheet-flag">${d.hero(code, 380, 210)}
        ${list.length > 1 ? `<button class="sheet-nav prev" data-act="d-step" data-arg="-1" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button class="sheet-nav next" data-act="d-step" data-arg="1" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>` : ''}
        <button class="btn ghost sheet-close" data-act="close" aria-label="Close">${cross}</button></div>
      <div class="sheet-body">
        <div class="row" style="justify-content:space-between;align-items:flex-start"><div><h1>${esc(d.title(code))}</h1><p class="muted" style="margin-top:4px">${esc(d.subtitle(code))}</p></div>${levelPill(code)}</div>
        ${tip ? `<p style="font-size:16px">${esc(tip)}</p>` : ''}${extra ? `<p class="muted small">${esc(extra)}</p>` : ''}
        <div class="facts"><div><span>${d.facts(code)[0][0]}</span><b>${esc(d.facts(code)[0][1])}</b></div>
          <div><span>Your answers</span><b class="num">${r && r.seen ? `${r.right} of ${r.seen} right` : 'None yet'}</b></div>
          <div><span>Next review</span><b>${r && r.box ? until(r.due) : 'Not started'}</b></div></div>
        ${r && r.hist ? `<div><div class="small faint" style="margin-bottom:6px">Last ${r.hist.length} answers, oldest first · last seen ${ago(r.last)}</div><div class="row" style="gap:4px">${r.hist.split('').map(x => `<i style="width:14px;height:14px;border-radius:3px;background:${x === '1' ? 'var(--good)' : 'var(--bad)'}" data-tip="${x === '1' ? 'Right' : 'Missed'}"></i>`).join('')}</div></div>` : ''}
        ${looks.length ? `<div><div class="small faint" style="margin-bottom:8px">Easy to mix up with</div><div class="lookalikes" style="justify-content:flex-start">${looks.map(o => `<button data-act="d-go" data-arg="${o}">${d.look(o)}</button>`).join('')}</div></div>` : ''}
        <div class="note-box" style="max-width:none"><label for="d-note">Your memory hook</label><textarea id="d-note" class="input" rows="2" placeholder="Anything that helps you remember it">${esc(DS().notes[code] || '')}</textarea></div>
        ${groups.length ? `<div class="row wrap">${groups.map(g => `<a class="btn" href="#/group/${g.id}">Compare: ${esc(g.title)}</a>`).join('')}</div>` : ''}
        ${list.length > 1 ? `<div class="faint small" style="text-align:center">${i + 1} of ${list.length} · use the arrow keys</div>` : ''}
      </div></div>`;
    $('#d-note').addEventListener('input', e => setNote(code, e.target.value));
  }
  function closeModal() { const m = $('#modal'); if (!m.hidden) { m.hidden = true; m.innerHTML = ''; sheet = null; } }
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  let noteTimer;
  function setNote(id, text) {
    const notes = DS().notes;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { if (text.trim()) notes[id] = text; else delete notes[id]; save(); }, 300);
  }

  // ---------- progress ----------
  let wallFilter = '', histAll = false;
  function progress() {
    const d = deck(), cards = Object.values(DS().cards), seen = cards.reduce((a, r) => a + r.seen, 0), right = cards.reduce((a, r) => a + r.right, 0);
    const n = counts(d.items), N = d.items.length, now = Date.now(), quizzes = DS().quizzes;
    const qs = quizzes.slice().sort((a, b) => b.ts - a.ts);
    view.innerHTML = `
      <div class="page-head"><div><h1>Progress: ${d.many}</h1><p>Which ${d.many} you know, how your quizzes went, and when you practised.</p></div></div>
      <div class="grid g4">
        <div class="card stat"><div class="label">Known or mastered</div><div class="value num">${n.known + n.mastered}<small>/ ${N}</small></div><div class="sub">${n.mastered} mastered</div></div>
        <div class="card stat"><div class="label">Answers</div><div class="value num">${seen.toLocaleString()}</div><div class="sub">${pct(right, seen)}% right overall</div></div>
        <div class="card stat"><div class="label">Quizzes taken</div><div class="value num">${quizzes.length}</div><div class="sub">${quizzes.length ? `${pct(quizzes.reduce((a, q) => a + q.correct, 0), quizzes.reduce((a, q) => a + q.total, 0))}% average` : 'None yet'}</div></div>
        <div class="card stat"><div class="label">Lessons done</div><div class="value num">${Object.keys(DS().lessons).length}<small>/ ${d.lessons.length}</small></div><div class="meter"><i style="width:${pct(Object.keys(DS().lessons).length, d.lessons.length)}%"></i></div></div>
      </div>

      <div class="card section">
        <div class="card-head"><h2>Every ${d.one}</h2>${legend(d.items)}</div>
        ${mbar(d.items, 12)}
        <div class="chips" style="margin:18px 0 16px">${[['', 'All'], ...L.LEVELS.map(l => [l.id, l.name])].map(([id, t]) => `<button class="chip ${wallFilter === id ? 'on' : ''}" data-act="wall" data-arg="${id}">${t}</button>`).join('')}</div>
        ${d.conts.map(cn => { const ids = d.items.filter(id => info(d, id).continent === cn); return `<div style="margin-top:14px"><div class="small faint" style="margin-bottom:8px;font-weight:650">${cn}</div><div class="wall ${d.wallCls}">${ids.map(id => {
          const l = levelOf(id), r = DS().cards[id];
          return `<button class="${wallFilter && l.id !== wallFilter ? 'faded' : ''}" data-act="detail" data-arg="${id}" data-list="${ids.join(',')}" data-tip="<b>${esc(d.title(id))}</b>${d.wallSub ? ` · ${esc(d.wallSub(id))}` : ''}<br>${l.name}${r && r.seen ? ` · ${r.right}/${r.seen} right` : ''}">${d.wall(id)}<i class="m-${l.id}"></i></button>`; }).join('')}</div></div>`; }).join('')}
      </div>

      <div class="grid g2 section">
        <div class="card"><div class="card-head"><h2>${d.words.bySub}</h2><span class="small faint">known or mastered</span></div>
          ${d.subs.map(s => { const ids = d.items.filter(id => info(d, id).subregion === s.id); if (!ids.length) return ''; const k = counts(ids);
            return `<div class="continent-row" style="grid-template-columns:170px 1fr 52px"><span class="small">${esc(s.name)}</span>${mbar(ids, 8)}<span class="n num">${k.known + k.mastered}/${ids.length}</span></div>`; }).join('')}
        </div>
        <div class="stack">
          <div class="card"><div class="card-head"><h2>Activity</h2><span class="small faint">answers per day across all modes, last 20 weeks</span></div>${heatmap(now)}</div>
          <div class="card"><div class="card-head"><h2>Quiz scores</h2><span class="small faint">${quizzes.length > 40 ? 'last 40, ' : ''}first-try accuracy</span></div>
            ${quizzes.length >= 2 ? lineChart(quizzes.slice().sort((a, b) => a.ts - b.ts).slice(-40)) : '<div class="empty">Take two or more quizzes to see your trend.</div>'}</div>
        </div>
      </div>

      <div class="card section"><div class="card-head"><h2>Quiz history</h2><span class="small faint">${plural(quizzes.length, 'attempt')}</span></div>
        ${qs.length ? `<table class="table history"><thead><tr><th>When</th><th>Quiz</th><th>Score</th><th>Time</th><th>Missed</th></tr></thead><tbody>
          ${(histAll ? qs : qs.slice(0, 15)).map(q => `<tr><td class="small muted" style="white-space:nowrap">${new Date(q.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} ${new Date(q.ts).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</td>
            <td><div>${esc(q.label)}</div><div class="small faint">${kindName(d, q.kind)}</div></td>
            <td style="white-space:nowrap"><span class="score">${q.correct}/${q.total}</span> <span class="faint small num">${pct(q.correct, q.total)}%</span></td><td class="num muted">${dur(q.ms)}</td>
            <td class="misses"><div class="mini-flags">${q.misses.slice(0, 10).map(m => `<button class="plain-btn" data-act="detail" data-arg="${m.code}" data-list="${q.misses.map(x => x.code).join(',')}" data-tip="${esc(d.title(m.code))}${m.said ? ` · you said ${esc(m.said)}` : ''}">${d.tiny(m.code)}</button>`).join('')}${q.misses.length > 10 ? `<span class="small faint">+${q.misses.length - 10}</span>` : ''}${q.misses.length ? '' : '<span class="small faint">None</span>'}</div></td></tr>`).join('')}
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
    const d = deck(), W = 600, H = 210, P = { l: 40, r: 14, t: 12, b: 26 }, n = items.length;
    const step = (W - P.l - P.r) / Math.max(1, n - 1);
    const x = i => P.l + i * step, y = v => P.t + (1 - v) * (H - P.t - P.b);
    const pts = items.map((q, i) => [x(i), y(q.correct / q.total)]);
    const fmt = t => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Quiz accuracy over the last ${n} quizzes">
      ${[0, .5, 1].map(v => `<line class="grid-line" x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="axis-text" x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end">${v * 100}%</text>`).join('')}
      <text class="axis-text" x="${P.l}" y="${H - 6}">${fmt(items[0].ts)}</text><text class="axis-text" x="${W - P.r}" y="${H - 6}" text-anchor="end">${fmt(items[n - 1].ts)}</text>
      <polyline class="line" points="${pts.map(p => p.join(',')).join(' ')}"/>
      ${items.map((q, i) => `<g class="col"><line class="cross" x1="${pts[i][0]}" x2="${pts[i][0]}" y1="${P.t}" y2="${H - P.b}" opacity="0"/>
        <circle class="pt" cx="${pts[i][0]}" cy="${pts[i][1]}" r="4"/>
        <rect class="hit" x="${pts[i][0] - step / 2}" y="0" width="${Math.max(step, 12)}" height="${H}" data-tip="<b>${pct(q.correct, q.total)}%</b> · ${q.correct}/${q.total}<br>${esc(q.label)}<br><span class='faint'>${kindName(d, q.kind)} · ${new Date(q.ts).toLocaleDateString()}</span>"/></g>`).join('')}
    </svg>`;
  }

  // ---------- world map: type every country you can name ----------
  // One game at a time, saved as you go (S.map.current). The stopwatch runs only while you're on this page: it starts
  // with your first keystroke, pauses when you leave, and picks up again when you type.
  const WM = window.WORLDMAP;
  const MAP_CODES = D.COUNTRIES.map(c => c.code);
  let mapSince = 0, mapTick = null, mapWait = null, mapEnd = null, mapZoom = null;
  const mapCur = () => S.map.current || (S.map.current = { found: [], ms: 0 });
  const mapMs = () => mapCur().ms + (mapSince ? Date.now() - mapSince : 0);
  const clock = ms => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`; };
  function mapPause() {
    clearInterval(mapTick); clearTimeout(mapWait);
    if (mapSince) { mapCur().ms = mapMs(); mapSince = 0; save(); }
  }
  addEventListener('pagehide', mapPause);
  const mapBest = () => S.map.runs.filter(r => r.done).sort((a, b) => a.ms - b.ms)[0];

  function worldMap() {
    const found = new Set(mapEnd ? mapEnd.found : mapCur().found), over = !!mapEnd, total = MAP_CODES.length;
    const best = mapBest(), most = S.map.runs.reduce((a, r) => Math.max(a, r.found), 0);
    const tip = code => `data-tip="${esc(C(code).name)}"`;
    const cls = code => found.has(code) ? 'found' : over ? 'missed' : '';
    const shape = code => WM.countries[code] ? `<path class="wm-c ${cls(code)}" data-c="${code}" d="${WM.countries[code]}" ${found.has(code) || over ? tip(code) : ''}/>` : '';
    const dot = code => WM.dots[code] ? `<circle class="wm-dot ${cls(code)}" data-c="${code}" cx="${WM.dots[code][0]}" cy="${WM.dots[code][1]}" r="5" ${found.has(code) || over ? tip(code) : ''}/>` : '';
    const byCont = cn => D.COUNTRIES.filter(c => c.continent === cn).sort((a, b) => a.name.localeCompare(b.name));
    const slot = c => `<li class="wm-slot ${cls(c.code)}" data-c="${c.code}">${found.has(c.code) || over ? esc(c.name) : ''}</li>`;
    const runs = S.map.runs.slice(-8).reverse();
    const endLine = over ? (mapEnd.done
      ? `All ${total} in <b class="num">${clock(mapEnd.ms)}</b>${mapEnd.best ? ' · new best' : best ? ` · best ${clock(best.ms)}` : ''}`
      : `<b class="num">${found.size}</b> of ${total} in <b class="num">${clock(mapEnd.ms)}</b>. The ${total - found.size} you missed are in red.`) : '';
    view.innerHTML = `
      <div class="page-head"><div><h1>World map</h1><p>Type every country you can. Each one turns green as soon as it's right, no Enter needed. Abbreviations like UK, DRC or UAE count.</p></div>
        <div class="small muted">${best ? `Best <b class="num" style="color:var(--text)">${clock(best.ms)}</b>` : most ? `Most so far <b class="num" style="color:var(--text)">${most} of ${total}</b>` : ''}</div></div>
      <div class="wm-bar card">
        ${over ? `<div class="wm-end grow">${endLine}</div><button class="btn primary big" data-act="wm-new">New game <span class="kbd">Enter</span></button>`
        : `<input id="wm-in" class="input grow" placeholder="Type a country" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Country name">
          <div class="wm-stat"><b class="num" id="wm-count">${found.size}</b><span>of ${total}</span></div>
          <div class="wm-stat"><b class="num" id="wm-clock">${clock(mapMs())}</b><span id="wm-clock-note">${mapCur().ms ? 'paused' : 'starts as you type'}</span></div>
          <button class="btn ghost" data-act="wm-quit" ${found.size ? '' : 'disabled'}>Give up</button>`}
      </div>
      <div class="wm-note small" id="wm-note" aria-live="polite"></div>
      <div class="card wm-wrap">
        <svg class="wm-map ${over ? 'over' : ''}" id="wm-map" viewBox="0 0 ${WM.w} ${WM.h}" role="img" aria-label="World map, countries you have named in green">
          <path class="wm-other" d="${WM.other}"/>${MAP_CODES.map(shape).join('')}${MAP_CODES.map(dot).join('')}</svg>
        <div class="wm-zoom"><button class="btn" data-act="wm-zoom" data-arg="in" aria-label="Zoom in">+</button><button class="btn" data-act="wm-zoom" data-arg="out" aria-label="Zoom out">&minus;</button><button class="btn" data-act="wm-zoom" data-arg="reset" aria-label="Whole world">&#8634;</button></div>
      </div>
      <div class="wm-conts section">${D.CONTINENTS.map(cn => { const cs = byCont(cn), n = cs.filter(c => found.has(c.code)).length;
        return `<div class="card"><div class="card-head"><h2>${cn}</h2><span class="muted small num" data-cont="${cn}">${n} of ${cs.length}</span></div><ol class="wm-slots">${cs.map(slot).join('')}</ol></div>`; }).join('')}</div>
      ${runs.length ? `<div class="section card"><div class="card-head"><h2>Recent games</h2></div><table class="table"><tbody>${runs.map(r => `<tr><td>${new Date(r.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</td>
        <td class="num">${r.found} of ${r.total}</td><td class="num">${clock(r.ms)}</td><td class="small muted">${r.done ? 'All found' : 'Gave up'}</td></tr>`).join('')}</tbody></table></div>` : ''}`;

    const svg = $('#wm-map');
    // Zoom and pan by moving the viewBox: buttons, Ctrl+scroll or pinch, drag, double-click. Dots and borders stay the same size.
    const full = { x: 0, y: 0, w: WM.w, h: WM.h };
    let vb = mapZoom || full;
    const setVb = (v) => {
      const w = Math.max(WM.w / 16, Math.min(WM.w, v.w)), h = w * WM.h / WM.w;
      vb = { w, h, x: Math.max(0, Math.min(WM.w - w, v.x)), y: Math.max(0, Math.min(WM.h - h, v.y)) };
      mapZoom = vb.w < WM.w ? vb : null;
      svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
      svg.style.setProperty('--z', WM.w / vb.w);
      svg.classList.toggle('zoomed', !!mapZoom);
    };
    const pt = e => { const r = svg.getBoundingClientRect(); return [vb.x + (e.clientX - r.left) / r.width * vb.w, vb.y + (e.clientY - r.top) / r.height * vb.h]; };
    const zoomAt = (f, [cx, cy] = [vb.x + vb.w / 2, vb.y + vb.h / 2]) => setVb({ x: cx - (cx - vb.x) / f, y: cy - (cy - vb.y) / f, w: vb.w / f });
    setVb(vb);
    svg.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); zoomAt(Math.exp(-e.deltaY / 300), pt(e)); }, { passive: false });
    svg.addEventListener('dblclick', e => zoomAt(2, pt(e)));
    let drag = null;
    svg.addEventListener('pointerdown', e => { if (!mapZoom) return; drag = { x: e.clientX, y: e.clientY, vb }; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove', e => { if (!drag) return; const r = svg.getBoundingClientRect();
      setVb({ ...drag.vb, x: drag.vb.x - (e.clientX - drag.x) / r.width * vb.w, y: drag.vb.y - (e.clientY - drag.y) / r.height * vb.h }); });
    svg.addEventListener('pointerup', () => { drag = null; $('#wm-in')?.focus(); });

    let quitArmed = 0;
    Object.assign(actions, {
      'wm-zoom': a => { a === 'reset' ? setVb(full) : zoomAt(a === 'in' ? 2 : 0.5); $('#wm-in')?.focus(); },
      'wm-new': () => { mapEnd = null; S.map.current = { found: [], ms: 0 }; save(); worldMap(); },
      'wm-quit': (_, el) => {
        if (Date.now() - quitArmed > 3000) { quitArmed = Date.now(); el.textContent = 'Sure? Give up'; setTimeout(() => { if (el.isConnected) el.textContent = 'Give up'; }, 3000); return; }
        mapFinish(false);
      },
    });
    if (over) { keyHandler = e => { if (e.key === 'Enter') { e.preventDefault(); actions['wm-new'](); } }; return; }

    const input = $('#wm-in'), note = $('#wm-note');
    const say = (html, kind = '') => { note.innerHTML = html; note.className = `wm-note small ${kind}`; };
    const tick = () => { $('#wm-clock').textContent = clock(mapMs()); };
    const startClock = () => {
      if (mapSince) return;
      mapSince = Date.now(); $('#wm-clock-note').textContent = 'running';
      clearInterval(mapTick); mapTick = setInterval(() => { if (!$('#wm-clock')) return clearInterval(mapTick); tick(); }, 250);
    };
    const take = code => {
      clearTimeout(mapWait);
      const c = C(code); input.value = ''; input.classList.remove('pending');
      if (found.has(code)) return say(`You already have ${esc(c.name)}.`, 'muted');
      found.add(code); mapCur().found.push(code);
      const k = L.dayKey(Date.now()); S.activity[k] = (S.activity[k] || 0) + 1;
      save();
      svg.querySelectorAll(`[data-c="${code}"]`).forEach(el => { el.classList.add('found', 'just'); el.setAttribute('data-tip', esc(c.name)); setTimeout(() => el.classList.remove('just'), 1400); });
      const li = $(`.wm-slot[data-c="${code}"]`); li.classList.add('found', 'just'); li.textContent = c.name;
      const cs = D.COUNTRIES.filter(x => x.continent === c.continent);
      $(`[data-cont="${c.continent}"]`).textContent = `${cs.filter(x => found.has(x.code)).length} of ${cs.length}`;
      $('#wm-count').textContent = found.size;
      $('[data-act="wm-quit"]').disabled = false;
      say(`<b>${esc(c.name)}</b> · ${esc(c.continent)}`, 'good');
      if (found.size === total) mapFinish(true);
    };
    input.addEventListener('input', () => {
      clearTimeout(mapWait);
      if (input.value.trim()) startClock();
      const g = L.mapGuess(input.value, found);
      input.classList.toggle('pending', !!(g && g.wait));
      if (!g) return;
      if (g.wait) mapWait = setTimeout(() => take(g.code), 700); // "uk" might still become "ukraine"
      else take(g.code);
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { input.value = ''; clearTimeout(mapWait); return; }
      if (e.key !== 'Enter' || !input.value.trim()) return;
      e.preventDefault();
      const g = L.mapGuess(input.value, found), code = g ? g.code : L.countryMatch.find(input.value); // Enter forgives small typos
      if (code) take(code);
      else { say(`"${esc(input.value.trim())}" isn't one of the ${total} countries.`, 'bad'); input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake'); input.select(); }
    });
    // Typing anywhere on the page goes into the box (after clicking the map or a zoom button, say).
    keyHandler = e => { if (e.target !== input && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) input.focus(); };
    input.focus();
  }
  function mapFinish(done) {
    mapPause();
    const cur = mapCur(), best = mapBest();
    S.map.runs.push({ ts: Date.now(), found: cur.found.length, total: MAP_CODES.length, ms: cur.ms, done });
    if (S.map.runs.length > 200) S.map.runs = S.map.runs.slice(-200);
    mapEnd = { found: cur.found.slice(), ms: cur.ms, done, best: done && (!best || cur.ms < best.ms) }; mapZoom = null;
    S.map.current = null; save();
    worldMap();
    if (done) toast(mapEnd.best ? 'Every country, and a new best time' : 'Every country named');
  }

  // ---------- settings ----------
  function settings() {
    const st = S.settings;
    view.innerHTML = `
      <div class="page-head"><div><h1>Settings</h1><p>Your progress is saved in this app on this computer. Back it up now and then.</p></div></div>
      <div class="grid g2">
        <div class="card stack"><h2>Appearance</h2>
          <div class="seg">${[['dark', 'Dark'], ['light', 'Light']].map(([id, t]) => `<button class="${st.theme === id ? 'on' : ''}" data-act="theme" data-arg="${id}">${t}</button>`).join('')}</div></div>
        <div class="card stack"><h2>Daily goal</h2><p class="muted small">Answers per day, across every mode. It drives the goal meter on Home.</p>
          <div class="chips">${[10, 20, 30, 50, 100].map(g => `<button class="chip ${st.goal === g ? 'on' : ''}" data-act="goal" data-arg="${g}">${g}</button>`).join('')}</div></div>
        <div class="card stack"><h2>Back up and restore</h2><p class="muted small">Export saves everything (progress, quiz history, lessons and notes for every mode) to one file. Import replaces what's here with a file's contents.</p>
          <div class="row wrap"><button class="btn primary" data-act="export">Export progress</button><button class="btn" data-act="import">Import from file</button><input type="file" id="imp" accept="application/json,.json" hidden></div></div>
        <div class="card stack"><h2>Start over</h2><p class="muted small">Erases all progress, history and notes in every mode. Export first if you might want it back.</p>
          <div><button class="btn danger" data-act="reset">Reset all progress</button></div></div>
      </div>
      <div class="card section stack"><h2>About</h2>
        <p class="muted">Five modes, switched at the top of the sidebar: <b>Flags</b> and <b>Capitals</b> cover 197 countries (the 193 UN members plus Vatican City, Palestine, Kosovo and Taiwan); <b>Cities</b> covers ${D.CITIES.length} well-known cities that aren't national capitals; <b>Greek</b> is the 24-letter alphabet, with how each letter sounds and where you'll meet it; <b>Elements</b> is all 118 elements of the periodic table, by name and symbol. Each mode keeps its own progress, lessons and quiz history. Flag images come from flagcdn.com (public domain, sourced from Wikimedia Commons) and are stored with the app, so it works offline.</p>
        <p class="muted">Every answer, in any mode, updates that item's review schedule. A right answer moves it up one step, so it comes back after 1, 3, 7, 16, 35 and then 90 days. A miss sends it back to the start. Answering again before it's due counts toward your accuracy but doesn't skip steps. <b>Learning</b> items have been answered right at most once in a row; <b>Known</b> ones have passed a 1-day or 3-day review; <b>Mastered</b> ones have passed a 7-day review.</p>
        <p class="muted">Keyboard: <span class="kbd">1</span>–<span class="kbd">4</span> pick an answer, <span class="kbd">Enter</span> continue, <span class="kbd">Space</span> reveal in reviews, <span class="kbd">Esc</span> twice to leave a quiz, <span class="kbd">/</span> search in Browse, <span class="kbd">&larr;</span> <span class="kbd">&rarr;</span> step through cards.</p>
      </div>`;
    $('#imp').addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const raw = JSON.parse(await f.text()), obj = x => x && typeof x === 'object' && !Array.isArray(x);
        // migrate() is forgiving on purpose; an import replaces everything, so it must look like a real backup.
        if (!obj(raw) || !(raw.v === 2 ? obj(raw.decks) : obj(raw.cards))) throw new Error('no progress in it');
        const next = L.migrate(raw);
        localStorage.setItem(`${KEY}.before-import-${Date.now()}`, JSON.stringify(S));
        S = next; save(); applyTheme();
        const total = Object.values(S.decks).reduce((a, x) => a + Object.keys(x.cards).length, 0);
        toast(`Imported ${plural(total, 'progress record')} and ${plural(Object.values(S.decks).reduce((a, x) => a + x.quizzes.length, 0), 'quiz', 'quizzes')}`);
        route();
      } catch (err) { toast(`That file isn't an Atlas backup (${err.message})`); }
    });
  }
  function applyTheme() { document.documentElement.dataset.theme = S.settings.theme; }

  // ---------- actions (event delegation) ----------
  function actionsInit() {
    Object.assign(actions, {
      deck: id => setDeck(id),
      pick: id => pick(id), next: () => advance(), reveal: () => reveal(),
      dunno: () => { if (!session.answered) { const i = $('#type-in'); i.disabled = true; i.classList.add('wrong'); document.querySelector('[data-act="dunno"]')?.remove(); settle(false, null, null); } },
      grade: v => grade(v === '1'), quit: () => { quitAt = Date.now(); const back = session.back; endSession(); go(back); },
      quick: n => startQuiz({ ...quizCfg(), scope: 'world', length: n === 'all' ? 'all' : +n }, false),
      drill: id => { const d = deck(), g = d.groups.find(x => x.id === id);
        startSession({ mode: 'practice', nav: 'learn', title: g.title, requeue: true, back: `#/group/${id}`,
          queue: [...L.shuffle(g.codes).map(code => ({ code, kind: 'name', choices: choicesFor(d, code, g.codes) })), ...L.shuffle(g.codes).map(code => ({ code, kind: 'flag', choices: choicesFor(d, code, g.codes) }))] }); },
      'lesson-practice': id => startLessonPractice(lessonById(id)),
      detail: (id, el) => openDetail(id, el.dataset.list ? el.dataset.list.split(',') : [id]),
      tile: (id, el) => {
        if (el.dataset.hidden) { B.revealed.add(id); drawBrowse(); return; }
        openDetail(id, el.dataset.list.split(','));
      },
      'd-step': dir => { const i = sheet.list.indexOf(sheet.code); sheet.code = sheet.list[(i + +dir + sheet.list.length) % sheet.list.length]; drawDetail(); },
      'd-go': id => { sheet = { code: id, list: sheet.list.includes(id) ? sheet.list : [id] }; drawDetail(); },
      close: () => closeModal(),
      scroll: id => document.getElementById(id).scrollIntoView({ behavior: 'smooth' }),
      theme: t => { S.settings.theme = t; save(); applyTheme(); settings(); },
      goal: g => { S.settings.goal = +g; save(); settings(); },
      export: () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
        a.download = `atlas-progress-${L.dayKey(Date.now())}.json`; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      },
      import: () => $('#imp').click(),
      reset: (_, el) => { if (!armed(el, 'Click again to erase everything')) return;
        localStorage.setItem(`${KEY}.before-reset-${Date.now()}`, JSON.stringify(S));
        const keep = { theme: S.settings.theme, deck: S.settings.deck }; S = L.fresh(); Object.assign(S.settings, keep); save(); toast('Progress reset'); go('#/'); },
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
    // Enter or Space on a focused card acts like a click.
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
    const col = t.closest('.chart .col'); document.querySelectorAll('.chart .cross').forEach(l => l.setAttribute('opacity', 0));
    if (col) col.querySelector('.cross').setAttribute('opacity', 1);
  });
  document.addEventListener('mousemove', e => {
    if (tipEl.hidden) return;
    const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    tipEl.style.left = Math.min(innerWidth - w - 8, e.clientX + 14) + 'px';
    tipEl.style.top = (e.clientY + h + 22 > innerHeight ? e.clientY - h - 12 : e.clientY + 18) + 'px';
  });

  window.flagsApp = { state: () => S, session: () => session, deck: () => deck() }; // for e2e.mjs
  actionsInit();
  applyTheme();
  route();
})();
