// Pure logic: spaced repetition, answer matching, lessons, question building. No DOM.
(function () {
  const D = window.FLAGDATA, M = window.MOREDATA;
  const DAY = 864e5;
  // Days until the next review for each box. Box 0 = never answered, 1 = missed (due now).
  const INTERVALS = [0, 0, 1, 3, 7, 16, 35, 90];
  const MAX_BOX = INTERVALS.length - 1;
  const LEVELS = [
    { id: 'new', name: 'New', min: 0 },
    { id: 'learning', name: 'Learning', min: 1 },
    { id: 'known', name: 'Known', min: 3 },
    { id: 'mastered', name: 'Mastered', min: 5 },
  ];

  const blank = () => ({ box: 0, due: 0, seen: 0, right: 0, last: 0, hist: '' });

  // "I know these already": every item to the top box, due back between 30 and 90 days from now so the reviews
  // trickle in instead of landing on one day. Items already mastered keep their schedule; answer history is untouched.
  function masterAll(cards, ids, now, rnd = Math.random) {
    const out = { ...cards };
    for (const id of ids) if (!out[id] || out[id].box < LEVELS[3].min)
      out[id] = { ...blank(), ...out[id], box: MAX_BOX, due: now + Math.round((30 + 60 * rnd()) * DAY) };
    return out;
  }

  // One answer, from anywhere in the app. Correct answers only move a card up a box once it is
  // at least half way to due, so cramming the same flag ten times in a row doesn't fake mastery.
  function record(rec, correct, now) {
    const r = { ...blank(), ...rec };
    r.seen++; r.last = now; r.hist = (r.hist + (correct ? '1' : '0')).slice(-20);
    if (correct) {
      r.right++;
      if (r.box <= 1) r.box = 2;
      else if (now >= r.due - INTERVALS[r.box] * DAY / 2) r.box = Math.min(MAX_BOX, r.box + 1);
      else return r; // early review: keep the schedule
    } else {
      r.box = 1;
    }
    r.due = now + INTERVALS[r.box] * DAY;
    return r;
  }

  const level = rec => {
    const box = rec ? rec.box : 0;
    let l = LEVELS[0];
    for (const x of LEVELS) if (box >= x.min) l = x;
    return l;
  };

  // 0..1 strength for colouring and "weakest" sorting: box progress, pulled down by recent misses.
  function strength(rec) {
    if (!rec || !rec.seen) return 0;
    const recent = rec.hist.slice(-5);
    const acc = recent.split('').filter(x => x === '1').length / recent.length;
    return Math.min(1, rec.box / 5) * 0.7 + acc * 0.3;
  }

  const isDue = (rec, now) => !!rec && rec.box >= 1 && rec.due <= now;

  // valid: the deck's id lookup, so leftovers from removed items are ignored
  function dueCodes(cards, now, valid = D.BY_CODE) {
    return Object.keys(cards).filter(c => valid[c] && isDue(cards[c], now))
      .sort((a, b) => cards[a].box - cards[b].box || cards[a].due - cards[b].due);
  }

  // Flags missed recently (a miss in the last 5 answers), worst first.
  // Mastered ones never count: answering can't get a card there with a recent miss, only "I know these already" can.
  function weakest(cards, n, valid = D.BY_CODE) {
    return Object.keys(cards).filter(c => valid[c] && cards[c].seen && cards[c].box < LEVELS[3].min && (cards[c].box === 1 || cards[c].hist.slice(-5).includes('0')))
      .sort((a, b) => strength(cards[a]) - strength(cards[b]) || (cards[b].seen - cards[b].right) - (cards[a].seen - cards[a].right))
      .slice(0, n);
  }

  // ---- answer matching ----
  const norm = s => strictNorm(s.replace(/\bst\b\.?/gi, 'saint'));
  // Without "St." -> "Saint", for modes that take full names only: "St Lucia" is then too far from "Saint Lucia" to count.
  const strictNorm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/^the\s+/, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();

  // Edit distance where swapping two neighbouring letters counts as one typo.
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }

  // A typed answer is right if it's the name (or an alias), allowing small typos,
  // but never when it is closer to some other entry ("Austria" for Australia).
  function matcher(pairs, nf = norm) {
    const names = pairs.map(([n, id]) => [nf(n), id]);
    const best = (input, prefer) => {
      const q = nf(input);
      if (!q) return null;
      let id = null, bestD = Infinity;
      for (const [n, c] of names) {
        const d = lev(q, n);
        if (d < bestD || (d === bestD && c === prefer)) { id = c; bestD = d; }
      }
      return bestD <= (q.length >= 9 ? 2 : q.length >= 5 ? 1 : 0) ? id : null;
    };
    return { matches: (input, id) => best(input, id) === id, find: input => best(input) };
  }
  const countryMatch = matcher(D.COUNTRIES.flatMap(c => [c.name, ...c.aliases].map(n => [n, c.code])));
  const countryFullMatch = matcher(D.COUNTRIES.flatMap(c => [c.name, ...c.fullAliases].map(n => [n, c.code])), strictNorm);
  const capitalMatch = matcher(D.COUNTRIES.flatMap(c => [c.capital, ...c.capitalAliases].map(n => [n, c.code])));
  const matches = countryMatch.matches;

  // Name them all: an answer counts as soon as the typing is exactly one of its names. One name can fill several
  // items ("euro"). If the text could still grow into an item not found yet ("uk" -> Ukraine, "niger" -> Nigeria)
  // or a longer name of the same one ("us" -> "usa"), wait: the app submits after a pause, so the rest of the word
  // never spills into the next answer. pairs: [name, id].
  function answerIndex(pairs, nf = norm) {
    const exact = {};
    for (const [n, id] of pairs) { const k = nf(n); if (k && !(exact[k] ||= []).includes(id)) exact[k].push(id); }
    return { exact, keys: Object.keys(exact), match: matcher(pairs, nf), norm: nf };
  }
  function guess(index, input, found) {
    const q = index.norm(input), ids = index.exact[q];
    if (!ids) return null;
    return { ids, wait: index.keys.some(n => n !== q && n.startsWith(q) && index.exact[n].some(id => ids.includes(id) || !found.has(id))) };
  }
  const COUNTRY_INDEX = answerIndex(D.COUNTRIES.flatMap(c => [c.name, ...c.aliases].map(n => [n, c.code])));
  const mapGuess = (input, found) => { const g = guess(COUNTRY_INDEX, input, found); return g && { code: g.ids[0], wait: g.wait }; };

  // ---- questions ----
  function shuffle(a, rnd = Math.random) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Wrong options that make you think: up to two look-alikes, then same subregion, continent, world.
  function distractors(code, n, rnd = Math.random, looks = D.LOOKS) {
    const c = D.BY_CODE[code];
    const out = [];
    const add = list => { for (const x of list) if (out.length < n && x !== code && !out.includes(x)) out.push(x); };
    add(shuffle(looks[code] || [], rnd).slice(0, 2));
    add(shuffle(D.COUNTRIES.filter(o => o.subregion === c.subregion).map(o => o.code), rnd));
    add(shuffle(D.COUNTRIES.filter(o => o.continent === c.continent).map(o => o.code), rnd));
    add(shuffle(D.COUNTRIES.map(o => o.code), rnd));
    return out;
  }

  // Cities: the options must all be in different countries, or "which country is it in" has two right answers.
  function cityDistractors(id, n, rnd = Math.random) {
    const home = D.BY_CODE[D.CITY_BY_ID[id].country];
    const out = [], used = new Set([home.code]);
    const add = list => { for (const c of list) if (out.length < n && !used.has(c.country)) { out.push(c.id); used.add(c.country); } };
    add(shuffle(D.CITIES.filter(c => D.BY_CODE[c.country].subregion === home.subregion), rnd));
    add(shuffle(D.CITIES.filter(c => D.BY_CODE[c.country].continent === home.continent), rnd));
    add(shuffle(D.CITIES, rnd));
    return out;
  }

  // Greek and elements: look-alikes first, then the same family, the same row, then anything.
  function poolDistractors(id, n, rnd = Math.random, looks, list, byId) {
    const it = byId[id], out = [];
    const add = xs => { for (const x of xs) if (out.length < n && x !== id && !out.includes(x)) out.push(x); };
    add(shuffle(looks[id] || [], rnd).slice(0, 2));
    add(shuffle(list.filter(o => o.subregion === it.subregion && o.continent === it.continent).map(o => o.id), rnd));
    add(shuffle(list.filter(o => o.subregion === it.subregion).map(o => o.id), rnd));
    add(shuffle(list.filter(o => o.continent === it.continent).map(o => o.id), rnd));
    add(shuffle(list.map(o => o.id), rnd));
    return out;
  }

  // kind: 'name' (recognise: pick the answer), 'flag' (reverse: pick the item), 'type' (type the answer), 'mixed'
  function buildQuiz(codes, kind, length, rnd = Math.random, distract = distractors) {
    const picked = shuffle(codes, rnd).slice(0, Math.min(length || codes.length, codes.length));
    // mixed: an even share of each kind, in random order
    const kinds = kind === 'mixed' ? shuffle(picked.map((_, i) => ['name', 'flag', 'type'][i % 3]), rnd) : null;
    return picked.map((code, i) => {
      const k = kinds ? kinds[i] : kind;
      return { code, kind: k, choices: k === 'type' ? null : shuffle([code, ...distract(code, 3, rnd)], rnd) };
    });
  }

  // ---- lessons: each subregion split into even chunks of at most 7 ----
  function lessonsOf(items, subregionOf, subs = D.SUBREGIONS) {
    const out = [];
    for (const s of subs) {
      const codes = items.filter(id => subregionOf(id) === s.id);
      const parts = Math.ceil(codes.length / 7);
      for (let p = 0, start = 0; p < parts; p++) {
        const size = Math.ceil((codes.length - start) / (parts - p));
        out.push({ id: `${s.id}${p + 1}`, subregion: s.id, continent: s.continent,
          title: parts > 1 ? `${s.name} ${p + 1}` : s.name, codes: codes.slice(start, start + size) });
        start += size;
      }
    }
    return out;
  }
  const LESSONS = lessonsOf(D.COUNTRIES.map(c => c.code), c => D.BY_CODE[c].subregion);
  const CITY_LESSONS = lessonsOf(D.CITIES.map(c => c.id), id => D.BY_CODE[D.CITY_BY_ID[id].country].subregion);
  // Greek and elements: lessons in alphabet / atomic-number order, one block per top-level group, titled by range.
  const inOrder = (list, conts, name, pre) => lessonsOf(list.map(x => x.id), id => pre + conts.indexOf(list.find(x => x.id === id).continent) + '-',
    conts.map((c, i) => ({ id: `${pre}${i}-`, name: c, continent: c })))
    .map(l => ({ ...l, title: `${name(l.codes[0])} to ${name(l.codes[l.codes.length - 1])}` }));
  const GREEK_LESSONS = inOrder(M.GREEK, M.GREEK_CONTS, id => M.GREEK_BY_ID[id].name, 'g');
  const ELEMENT_LESSONS = inOrder(M.ELEMENTS, M.EL_CONTS, id => M.ELEMENT_BY_ID[id].name, 'e');
  const ST = window.STATEDATA, X = window.EXTRA;
  const bySub = (list, subs, pre = '') => lessonsOf(list.map(x => x.id), id => pre + list.find(x => x.id === id).subregion, subs.map(s => ({ ...s, id: pre + s.id })));
  const MORE_LESSONS = {
    states: bySub(ST.STATES, ST.DIVISIONS),
    nato: inOrder(X.NATO, X.NATO_CONTS, id => X.NATO_BY_ID[id].name, 'n'),
    morse: inOrder(X.MORSE, X.MORSE_CONTS, id => X.MORSE_BY_ID[id].name, 'm'),
    roman: inOrder(X.ROMAN, X.ROMAN_CONTS, id => X.ROMAN_BY_ID[id].numeral, 'r'),
    si: inOrder(X.SI, X.SI_CONTS, id => X.SI_BY_ID[id].name, 's'),
    // By region, related languages together (families alone would leave one-language lessons like Persian).
    languages: [['Germanic', 0, 'en de nl sv no da is'], ['Romance', 0, 'es fr it pt ro la'], ['Slavic and Celtic', 0, 'ru uk pl cs ga cy'],
      ['Greek, Finnish, Hungarian, Basque', 0, 'el fi hu eu'], ['The Middle East', 1, 'ar he fa tr hy ka'], ['Africa', 1, 'am ha sw yo zu'],
      ['Hindi and its neighbours', 2, 'hi ur pa gu ne'], ['East and south India', 2, 'bn mr ta te'], ['East Asia', 3, 'zh yue ja ko mn'],
      ['Southeast Asia', 3, 'my th vi km id ms fil'], ['The Americas and Pacific', 4, 'qu gn nv haw mi']]
      .map(([title, c, codes], i) => ({ id: `lg${i + 1}`, title, continent: X.LANG_CONTS[c], codes: codes.split(' ') })),
    solar: bySub(X.SOLAR, X.SOL_SUBS),
  };
  const greekMatch = matcher(M.GREEK.flatMap(g => [g.name, ...g.aliases].map(n => [n, g.id])));
  const elementMatch = matcher(M.ELEMENTS.flatMap(e => [e.name, ...e.aliases].map(n => [n, e.id])));

  // ---- saved state: validate anything loaded or imported, and upgrade v1 (flags only) to v2 (one entry per deck) ----
  const DECK_IDS = { flags: D.BY_CODE, capitals: D.BY_CODE, cities: D.CITY_BY_ID, countries: D.BY_CODE, states: ST.STATE_BY_ID,
    greek: M.GREEK_BY_ID, elements: M.ELEMENT_BY_ID, nato: X.NATO_BY_ID, morse: X.MORSE_BY_ID, roman: X.ROMAN_BY_ID, si: X.SI_BY_ID,
    currencies: D.BY_CODE, languages: X.LANGUAGE_BY_ID, solar: X.SOLAR_BY_ID };
  const fresh = () => ({ v: 2, decks: Object.fromEntries(Object.keys(DECK_IDS).map(k => [k, { cards: {}, quizzes: [], lessons: {}, notes: {}, activity: {}, all: { runs: [], current: null } }])),
    activity: {}, settings: { theme: 'dark', goal: 30, deck: 'flags', quiz: {} } });
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const num = x => Number.isFinite(+x) ? +x : 0;
  // Answers per day ({ '2026-12-11': 14 }), kept for the whole app and for each mode.
  const cleanActivity = a => Object.fromEntries(Object.entries(isObj(a) ? a : {}).filter(([k, v]) => /^\d{4}-\d\d-\d\d$/.test(k) && num(v) > 0).map(([k, v]) => [k, num(v)]));
  function cleanDeck(d, valid) {
    if (!isObj(d)) d = {};
    for (const k of ['cards', 'lessons', 'notes']) if (d[k] !== undefined && !isObj(d[k])) throw new Error(`bad ${k}`);
    if (d.quizzes !== undefined && !Array.isArray(d.quizzes)) throw new Error('bad quizzes');
    const cards = {};
    for (const [id, r] of Object.entries(d.cards || {})) if (valid[id] && isObj(r))
      cards[id] = { box: Math.max(0, Math.min(MAX_BOX, Math.round(num(r.box)))), due: num(r.due), seen: num(r.seen), right: num(r.right), last: num(r.last), hist: String(r.hist || '').replace(/[^01]/g, '').slice(-20) };
    const quizzes = (d.quizzes || []).filter(q => isObj(q) && ['name', 'flag', 'type', 'mixed'].includes(q.kind) && num(q.total) > 0)
      .map(q => ({ ts: num(q.ts), label: String(q.label || 'Quiz'), kind: q.kind, key: String(q.key || ''), total: num(q.total), correct: num(q.correct), ms: num(q.ms),
        misses: (Array.isArray(q.misses) ? q.misses : []).filter(m => isObj(m) && valid[m.code])
          .map(m => ({ code: m.code, said: typeof m.said === 'string' ? m.said : D.BY_CODE[m.given] ? D.BY_CODE[m.given].name : null })) }));
    return { cards, quizzes, lessons: Object.fromEntries(Object.entries(d.lessons || {}).filter(([, v]) => isObj(v))),
      notes: Object.fromEntries(Object.entries(d.notes || {}).filter(([id, t]) => valid[id] && typeof t === 'string')),
      activity: d.activity === undefined ? seedToday(cards) : cleanActivity(d.activity), all: cleanAll(d.all, valid) };
  }
  // Modes only started counting their own answers on 2026-12-11; until then, today's count is the items answered today.
  function seedToday(cards) {
    const today = dayKey(Date.now()), n = Object.values(cards).filter(r => r.last && dayKey(r.last) === today).length;
    return n ? { [today]: n } : {};
  }
  // Name them all: finished or given-up games, and the one in progress (paused whenever you leave the page).
  function cleanAll(m, valid) {
    if (!isObj(m)) return { runs: [], current: null };
    const runs = (Array.isArray(m.runs) ? m.runs : []).filter(r => isObj(r) && num(r.found) > 0)
      .map(r => ({ ts: num(r.ts), found: num(r.found), total: num(r.total), ms: num(r.ms), done: !!r.done })).slice(-200);
    const c = m.current;
    const current = isObj(c) && Array.isArray(c.found) ? { found: [...new Set(c.found.filter(id => valid[id]))], ms: num(c.ms) } : null;
    return { runs, current };
  }
  function migrate(s) {
    if (!isObj(s)) throw new Error('not a progress file');
    const f = fresh(), set = isObj(s.settings) ? s.settings : {};
    const v1 = s.v !== 2;
    const decks = v1 ? { flags: { cards: s.cards, quizzes: s.quizzes, lessons: s.lessons, notes: s.notes } } : isObj(s.decks) ? { ...s.decks } : {};
    // The World map game (Dec 2026) kept its games in s.map; they now belong to the Countries deck's Name them all.
    if (isObj(s.map) && !(isObj(decks.countries) && decks.countries.all)) decks.countries = { ...(isObj(decks.countries) ? decks.countries : {}), all: s.map };
    const settings = { ...f.settings, ...set, quiz: v1 ? (isObj(set.quiz) ? { flags: set.quiz } : {}) : isObj(set.quiz) ? set.quiz : {} };
    if (!['dark', 'light'].includes(settings.theme)) settings.theme = 'dark';
    if (!(num(settings.goal) > 0)) settings.goal = f.settings.goal;
    if (!DECK_IDS[settings.deck]) settings.deck = 'flags';
    for (const k of Object.keys(settings.quiz)) if (!DECK_IDS[k] || !isObj(settings.quiz[k])) delete settings.quiz[k];
    return { v: 2, decks: Object.fromEntries(Object.entries(DECK_IDS).map(([k, valid]) => [k, cleanDeck(decks[k], valid)])),
      activity: cleanActivity(s.activity),
      settings };
  }

  // ---- days and streaks ----
  const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  // Consecutive days with activity, ending today (or yesterday, so the streak isn't lost before you practise today).
  function streak(activity, now) {
    const noon = new Date(now); noon.setHours(12, 0, 0, 0); // noon: stepping back 24h never skips a day across DST
    let t = noon.getTime(), n = 0;
    if (!activity[dayKey(t)]) t -= DAY;
    while (activity[dayKey(t)]) { n++; t -= DAY; }
    return n;
  }

  window.Logic = { DAY, INTERVALS, LEVELS, blank, masterAll, record, level, strength, isDue, dueCodes, weakest,
    norm, strictNorm, lev, matcher, matches, countryMatch, countryFullMatch, capitalMatch, shuffle, distractors, cityDistractors, poolDistractors, buildQuiz,
    lessonsOf, LESSONS, CITY_LESSONS, GREEK_LESSONS, ELEMENT_LESSONS, greekMatch, elementMatch, mapGuess, answerIndex, guess, MORE_LESSONS, dayKey, streak, fresh, migrate };
})();
