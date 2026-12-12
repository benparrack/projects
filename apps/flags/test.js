// Run: node test.js. Checks the data, spaced repetition, answer matching, quizzes, lessons and streaks.
const assert = require('assert');
const fs = require('fs');
global.window = globalThis;
require("./data.js");
require("./decks.js");
require('./states.js');
require('./extra.js');
require('./logic.js');
require('./worldmap.js');
require('./usmap.js');
const D = FLAGDATA, L = Logic, DAY = L.DAY;

// Data: 197 countries, unique codes, every flag file present, every look-alike code real.
assert.equal(D.COUNTRIES.length, 197);
assert.equal(new Set(D.COUNTRIES.map(c => c.code)).size, 197);
assert.equal(new Set(D.COUNTRIES.map(c => c.name)).size, 197);
for (const c of D.COUNTRIES) {
  assert(fs.existsSync(`${__dirname}/flags/${c.code}.svg`), `missing flag ${c.code}`);
  assert(c.tip && c.capital && D.CONTINENTS.includes(c.continent), c.code);
}
for (const g of D.GROUPS) for (const c of g.codes) assert(D.BY_CODE[c], `bad look-alike ${c}`);
const perContinent = n => D.COUNTRIES.filter(c => c.continent === n).length;
assert.deepEqual(D.CONTINENTS.map(perContinent), [54, 48, 46, 23, 12, 14]);

// Spaced repetition.
const t0 = Date.UTC(2026, 0, 1, 12);
let r = L.record(L.blank(), true, t0);
assert.equal(r.box, 2); assert.equal(r.due, t0 + DAY); assert.equal(L.level(r).id, 'learning');
r = L.record(r, true, t0 + 60e3); // cramming: no promotion
assert.equal(r.box, 2); assert.equal(r.due, t0 + DAY); assert.equal(r.seen, 2);
r = L.record(r, true, t0 + DAY);
assert.equal(r.box, 3); assert.equal(L.level(r).id, 'known');
r = L.record(r, true, t0 + 4 * DAY); r = L.record(r, true, t0 + 11 * DAY);
assert.equal(r.box, 5); assert.equal(L.level(r).id, 'mastered');
assert(!L.isDue(r, t0 + 12 * DAY) && L.isDue(r, t0 + 27 * DAY));
r = L.record(r, false, t0 + 30 * DAY);
assert.equal(r.box, 1); assert.equal(r.due, t0 + 30 * DAY); assert(L.isDue(r, t0 + 30 * DAY));
assert.equal(r.hist, '111110');
assert.equal(L.level(L.blank()).id, 'new'); assert.equal(L.strength(undefined), 0);

const cards = { fr: { ...L.blank(), box: 3, due: t0 - 5, seen: 3, right: 3, hist: '111' }, de: { ...L.blank(), box: 1, due: t0, seen: 2, right: 0, hist: '00' },
  it: { ...L.blank(), box: 4, due: t0 + DAY, seen: 4, right: 4, hist: '1111' }, zz: { ...L.blank(), box: 1, due: 0, seen: 1 } };
assert.deepEqual(L.dueCodes(cards, t0), ['de', 'fr']); // lowest box first, unknown codes ignored
assert.deepEqual(L.weakest(cards, 5), ['de']); // fr and it have no recent misses, zz isn't a country

// Typed answers.
const ok = (s, c) => assert(L.matches(s, c), `${s} should match ${c}`);
const no = (s, c) => assert(!L.matches(s, c), `${s} should not match ${c}`);
ok('France', 'fr'); ok('  france ', 'fr'); ok('Frnace', 'fr'); ok('cote divoire', 'ci'); ok('Ivory Coast', 'ci');
ok('St. Lucia', 'lc'); ok('saint kitts & nevis', 'kn'); ok('the bahamas', 'bs'); ok('USA', 'us'); ok('Czech Republic', 'cz');
ok('sao tome and principe', 'st'); ok('Turkiye', 'tr'); ok('DRC', 'cd'); ok('Phillipines', 'ph'); ok('Kyrgystan', 'kg');
no('Austria', 'au'); no('Australia', 'at'); no('Niger', 'ng'); no('Nigeria', 'ne'); no('Dominica', 'do'); no('Guinea', 'gq');
no('Congo', 'cd'); no('Slovenia', 'sk'); no('Iran', 'iq'); no('Mali', 'mw'); no('', 'fr'); no('Fr', 'fr');

// Questions: distractors are unique, never the answer, prefer look-alikes.
for (const c of D.COUNTRIES) {
  const d = L.distractors(c.code, 3);
  assert.equal(new Set(d).size, 3); assert(!d.includes(c.code));
}
let seeded = 1; const rnd = () => (seeded = (seeded * 16807) % 2147483647) / 2147483647;
assert(L.distractors('td', 3, rnd).filter(x => ['ro', 'ad', 'md'].includes(x)).length === 2);
const q = L.buildQuiz(D.COUNTRIES.map(c => c.code), 'mixed', 30, rnd);
assert.equal(q.length, 30); assert.equal(new Set(q.map(x => x.code)).size, 30);
for (const k of ['name', 'flag', 'type']) assert.equal(q.filter(x => x.kind === k).length, 10);
for (const x of q) if (x.kind !== 'type') { assert.equal(x.choices.length, 4); assert(x.choices.includes(x.code)); } else assert.equal(x.choices, null);
assert.equal(L.buildQuiz(['fr', 'de'], 'name', 20).length, 2);

// Lessons cover every country once, at most 7 each, evenly split.
const inLessons = L.LESSONS.flatMap(l => l.codes);
assert.equal(inLessons.length, 197); assert.equal(new Set(inLessons).size, 197);
assert(L.LESSONS.every(l => l.codes.length >= 1 && l.codes.length <= 7));
assert.deepEqual(L.LESSONS.filter(l => l.subregion === 'eaf').map(l => l.codes.length), [6, 6, 6]);

// Streaks.
const now = new Date(2026, 2, 30, 9).getTime(); // the day after the EU clock change
const act = { [L.dayKey(now)]: 3, [L.dayKey(now - DAY)]: 1, '2026-03-28': 5, '2026-03-26': 1 };
assert.equal(L.streak(act, now), 3);
assert.equal(L.streak({ '2026-03-29': 1 }, now), 1); // nothing today yet, yesterday still counts
assert.equal(L.streak({}, now), 0);

// ---- capitals ----
const okc = (s, c) => assert(L.capitalMatch.matches(s, c), `${s} should be the capital of ${c}`);
const noc = (s, c) => assert(!L.capitalMatch.matches(s, c), `${s} should not be the capital of ${c}`);
okc('Paris', 'fr'); okc('washington dc', 'us'); okc('Washington, D.C.', 'us'); okc('Kiev', 'ua'); okc('Kyiv', 'ua'); okc('chisinau', 'md');
okc('La Paz', 'bo'); okc('Sucre', 'bo'); okc('Cape Town', 'za'); okc('Pretoria', 'za'); okc('Reykjavik', 'is'); okc('St Johns', 'ag');
okc('Sanaa', 'ye'); okc('Nuku alofa', 'to'); okc('Kuwait City', 'kw'); okc('Panama City', 'pa'); okc('Bratislava', 'sk'); okc('Ljubljana', 'si'); okc('Ouagadougou', 'bf');
noc('Kingston', 'vc'); noc('Kingstown', 'jm'); noc('Sydney', 'au'); noc('Vienna', 'au'); noc('Bratislava', 'si'); noc('Niamey', 'ng');
// full names only: no abbreviations or cut-down forms, not even with Enter's typo forgiveness
for (const [t, c] of [['Kuwait', 'kw'], ['Panama', 'pa'], ['Guatemala', 'gt'], ['Vatican', 'va'], ['Washington', 'us'], ['Kotte', 'lk'], ['DC', 'us'], ['KL', 'my'], ['BA', 'ar'], ['CDMX', 'mx'], ['Addis', 'et']]) {
  noc(t, c); assert.notEqual(L.capitalMatch.find(t), c, `${t} is not taken as ${c}`);
}
assert.equal(L.capitalMatch.find('Canberra'), 'au'); assert.equal(L.capitalMatch.find('zzzz'), null);
for (const g of D.CAP_GROUPS) for (const c of g.codes) assert(D.BY_CODE[c], `bad capital look-alike ${c}`);
const capNames = D.COUNTRIES.flatMap(c => [c.capital, ...c.capitalAliases].map(n => L.norm(n)));
for (const c of D.COUNTRIES) assert(L.capitalMatch.matches(c.capital, c.code), `own capital ${c.capital}`);

// ---- cities ----
assert(D.CITIES.length >= 180, `${D.CITIES.length} cities`);
assert.equal(new Set(D.CITIES.map(c => c.id)).size, D.CITIES.length);
for (const c of D.CITIES) {
  assert(D.BY_CODE[c.country] && c.note, c.id);
  assert(!capNames.includes(L.norm(c.name)) || ['la-paz', 'cape-town', 'colombo'].includes(c.id), `${c.name} is a national capital`);
  const d = L.cityDistractors(c.id, 3);
  assert.equal(d.length, 3);
  assert.equal(new Set([c.country, ...d.map(x => D.CITY_BY_ID[x].country)]).size, 4, `${c.id}: options share a country`);
}
// Cities takes full names only: its countries leave out abbreviations and cut-downs, and "St" doesn't stand for "Saint"
for (const a of D.SHORT_NAMES) assert(D.COUNTRIES.some(c => c.aliases.includes(a) && !c.fullAliases.includes(a)), `short name ${a} is an alias`);
for (const [t, c] of [['USA', 'us'], ['US', 'us'], ['UK', 'gb'], ['DRC', 'cd'], ['UAE', 'ae'], ['St Lucia', 'lc'], ['St Kitts and Nevis', 'kn'], ['Czech', 'cz'], ['Bosnia', 'ba'], ['NZ', 'nz'], ['America', 'us']]) {
  assert(!L.countryFullMatch.matches(t, c), `${t} is not taken in Cities`); assert(L.countryMatch.matches(t, c), `${t} still works elsewhere`);
}
for (const [t, c] of [['United States', 'us'], ['united states of america', 'us'], ['United Kingdom', 'gb'], ['Great Britain', 'gb'], ['Saint Lucia', 'lc'], ['Ivory Coast', 'ci'], ['Czech Republic', 'cz'], ['DR Congo', 'cd'], ['Democratic Republic of the Congo', 'cd'], ['Bosnia and Herzegovina', 'ba'], ['Untied States', 'us']])
  assert(L.countryFullMatch.matches(t, c), `${t} counts in Cities`);
for (const c of D.COUNTRIES) assert(L.countryFullMatch.matches(c.name, c.code), `${c.name} counts in Cities`);
{
  const idx = L.answerIndex(D.CITIES.flatMap(c => [c.name, ...c.aliases].map(n => [n, c.id])), L.strictNorm), none = new Set();
  for (const t of ['LA', 'NYC', 'HCMC', 'St Petersburg', 'Rio', 'Cluj', 'Joburg']) { assert.equal(L.guess(idx, t, none), null, t); assert.equal(idx.match.find(t), null, `${t} with Enter`); }
  for (const t of ['Los Angeles', 'New York City', 'Saint Petersburg', 'Bombay', 'Saigon']) assert(L.guess(idx, t, none), t);
  for (const c of D.CITIES) assert(L.guess(idx, c.name, new Set(D.CITIES.map(x => x.id).filter(x => x !== c.id)))?.ids.includes(c.id), `${c.name} can be typed`);
}
// everywhere else, "St" still stands for "Saint"
assert(L.countryMatch.matches('St Lucia', 'lc')); assert(L.capitalMatch.matches("Saint John's", 'ag'));
const cityLessons = L.CITY_LESSONS.flatMap(l => l.codes);
assert.equal(cityLessons.length, D.CITIES.length); assert.equal(new Set(cityLessons).size, D.CITIES.length);
const cq = L.buildQuiz(D.CITIES.map(c => c.id), 'mixed', 30, rnd, L.cityDistractors);
assert(cq.every(x => x.kind === 'type' || x.choices.includes(x.code)));

// ---- saved progress: v1 (flags only) upgrades to v2 without losing anything ----
const v1 = { v: 1, cards: { fr: { box: 3, due: 5, seen: 4, right: 3, last: 9, hist: '1011' }, xx: { box: 2 } },
  quizzes: [{ ts: 1, label: 'Europe', kind: 'name', key: 'k', total: 10, correct: 8, ms: 60000, misses: [{ code: 'td', given: 'ro' }, { code: 'xx' }] }],
  lessons: { neu1: { done: 3, acc: 90 } }, activity: { '2026-12-01': 12, bad: 3 }, notes: { ca: 'maple', xx: 'junk' },
  settings: { theme: 'light', goal: 50, quiz: { scope: 'world', kind: 'type', length: 20 } } };
const v2 = L.migrate(JSON.parse(JSON.stringify(v1)));
assert.equal(v2.v, 2);
assert.deepEqual(v2.decks.flags.cards, { fr: { box: 3, due: 5, seen: 4, right: 3, last: 9, hist: '1011' } });
assert.equal(v2.decks.flags.quizzes.length, 1); assert.deepEqual(v2.decks.flags.quizzes[0].misses, [{ code: 'td', said: 'Romania' }]);
assert.deepEqual(v2.decks.flags.lessons, { neu1: { done: 3, acc: 90 } }); assert.deepEqual(v2.decks.flags.notes, { ca: 'maple' });
assert.deepEqual(v2.activity, { '2026-12-01': 12 });
assert.equal(v2.settings.theme, 'light'); assert.equal(v2.settings.goal, 50); assert.equal(v2.settings.deck, 'flags');
assert.deepEqual(v2.settings.quiz, { flags: { scope: 'world', kind: 'type', length: 20 } });
for (const k of ['capitals', 'cities']) assert.deepEqual(v2.decks[k], { cards: {}, quizzes: [], lessons: {}, notes: {}, activity: {}, all: { runs: [], current: null } });
// each mode counts its own answers per day; saves from before that seed today from the items answered today
{
  const t = Date.now(), today = L.dayKey(t);
  const card = last => ({ box: 1, due: 0, seen: 1, right: 1, last, hist: '1' });
  const s = L.migrate({ v: 2, decks: { greek: { cards: { alpha: card(t), beta: card(t), gamma: card(t - 3 * 86400000) } }, nato: { activity: { [today]: 9, junk: 4, '2026-01-02': -1 } } } });
  assert.deepEqual(s.decks.greek.activity, { [today]: 2 }); assert.deepEqual(s.decks.nato.activity, { [today]: 9 }); assert.deepEqual(s.decks.flags.activity, {});
  assert.deepEqual(L.migrate(JSON.parse(JSON.stringify(s))), s, 'loads unchanged');
}
assert.deepEqual(L.migrate(JSON.parse(JSON.stringify(v2))), v2, 'v2 loads unchanged');
v2.decks.cities.cards['new-york'] = { box: 2, due: 1, seen: 1, right: 1, last: 1, hist: '1' }; v2.decks.cities.cards.fr = { box: 2 };
assert.deepEqual(Object.keys(L.migrate(v2).decks.cities.cards), ['new-york'], 'each deck keeps only its own ids');
assert.throws(() => L.migrate({ cards: [] })); assert.throws(() => L.migrate('nope'));
assert.deepEqual(L.migrate({}), L.fresh());

// ---- world map quiz: exact names and abbreviations count at once, unless the text could still be another country ----
{
  const none = new Set(), g = (t, f = none) => L.mapGuess(t, f);
  assert.deepEqual(g('France'), { code: 'fr', wait: false });
  for (const [t, code] of [['uk', 'gb'], ['drc', 'cd'], ['USA', 'us'], ['u.s.', 'us'], ['nz', 'nz'], ['uae', 'ae'], ['Côte d’Ivoire', 'ci'], ['ivory coast', 'ci'], ['st lucia', 'lc'], ['ksa', 'sa']])
    assert.equal(g(t)?.code ?? null, code, t);
  assert.equal(g('franc'), null, 'no partial names');
  assert.equal(g('austria').code, 'at'); assert.equal(g('australi'), null);
  assert.equal(g('uk').wait, true, 'uk could still be Ukraine'); assert.equal(g('uk', new Set(['ua'])).wait, false);
  assert.equal(g('niger').wait, true); assert.equal(g('niger', new Set(['ng'])).wait, false);
  assert.equal(g('guinea').wait, true); assert.equal(g('dominica').wait, true); assert.equal(g('congo').wait, true);
  assert.equal(g('us').wait, true, '"us" may still become "usa"'); assert.equal(g('usa').wait, false); assert.equal(g('saint vincent').wait, true);
  assert.equal(g('france').wait, false); assert.equal(g('saint vincent and the grenadines').wait, false);
  // every country can be reached by typing its name
  for (const c of D.COUNTRIES) assert.equal(g(c.name, new Set(D.COUNTRIES.map(x => x.code).filter(x => x !== c.code))).code, c.code, c.name);
  // every country and state is on its map, as a shape, a dot (too small to see), or both, with a zoom box
  for (const [MAP, list] of [[WORLDMAP, D.COUNTRIES.map(c => c.code)], [USMAP, STATEDATA.STATES.map(s => s.id)]]) {
    for (const id of list) { assert(MAP.shapes[id] || MAP.dots[id], `${id} is on the map`); assert(MAP.boxes[id] && MAP.boxes[id].every(Number.isFinite), `${id} has a box`); }
    assert.equal(Object.keys(MAP.shapes).filter(k => !list.includes(k)).length, 0);
    for (const [id, [x, y, w, h]] of Object.entries(MAP.boxes)) assert(x >= 0 && y >= 0 && x + w <= MAP.w && y + h <= MAP.h && w < MAP.w, `${id} box inside the map`);
  }
  // World map games (saved in s.map before Countries existed) move to Countries > Name them all; junk is dropped
  const m = L.migrate({ v: 2, map: { runs: [{ ts: 5, found: 197, total: 197, ms: 600000, done: true }, { found: 0 }, 'x'], current: { found: ['fr', 'zz', 'de'], ms: 1234 } } });
  assert.deepEqual(m.decks.countries.all, { runs: [{ ts: 5, found: 197, total: 197, ms: 600000, done: true }], current: { found: ['fr', 'de'], ms: 1234 } });
  assert.equal(m.map, undefined);
  assert.deepEqual(L.migrate({ v: 2, map: 'nope' }).decks.countries.all, { runs: [], current: null });
  assert.deepEqual(L.migrate(JSON.parse(JSON.stringify(m))), m, 'loads unchanged after the move');
  // each deck keeps its own games, with only its own ids
  const gm = L.migrate({ v: 2, decks: { states: { all: { runs: [{ ts: 1, found: 3, total: 50, ms: 9, done: false }], current: { found: ['ca', 'fr', 'ca', 'tx'], ms: 5 } } } } });
  assert.deepEqual(gm.decks.states.all.current, { found: ['ca', 'tx'], ms: 5 });
}

// ---- the newer decks: data, lessons, typed answers and Name them all ----
{
  const X = EXTRA, ST = STATEDATA;
  const decks = { states: [ST.STATES, ST.REGIONS, ST.DIVISIONS], nato: [X.NATO, X.NATO_CONTS, X.NATO_SUBS], morse: [X.MORSE, X.MORSE_CONTS, X.MORSE_SUBS],
    roman: [X.ROMAN, X.ROMAN_CONTS, X.ROMAN_SUBS], si: [X.SI, X.SI_CONTS, X.SI_SUBS], languages: [X.LANGUAGES, X.LANG_CONTS, X.LANG_FAMILIES], solar: [X.SOLAR, X.SOL_CONTS, X.SOL_SUBS] };
  const sizes = { states: 50, nato: 26, morse: 36, roman: 31, si: 24, languages: 60, solar: 35 };
  for (const [k, [list, conts, subs]] of Object.entries(decks)) {
    assert.equal(list.length, sizes[k], k);
    assert.equal(new Set(list.map(x => x.id)).size, list.length, `${k} ids unique`);
    for (const x of list) {
      assert(conts.includes(x.continent), `${k} ${x.id} continent`); assert(subs.some(s => s.id === x.subregion), `${k} ${x.id} subregion`);
      assert(x.name && Array.isArray(x.aliases) && typeof x.tip === 'string', `${k} ${x.id} fields`);
    }
    // lessons cover every item exactly once, none longer than 7
    const lessons = L.MORE_LESSONS[k], codes = lessons.flatMap(l => l.codes);
    assert.equal(codes.length, list.length, `${k} lessons cover all`); assert.equal(new Set(codes).size, list.length);
    assert(lessons.every(l => l.codes.length <= 7 && l.title), `${k} lesson sizes`);
    assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length, `${k} lesson ids unique`);
    // Name them all: every item can be typed in full, and its name never belongs to another item
    const idx = L.answerIndex(list.flatMap(x => [x.name, ...x.aliases].map(n => [n, x.id])));
    for (const x of list) {
      const others = new Set(list.map(o => o.id).filter(o => o !== x.id));
      assert.deepEqual(L.guess(idx, x.name, others)?.ids, [x.id], `${k}: ${x.name}`);
    }
  }
  // Solar System clues never give the answer away
  for (const b of X.SOLAR) assert(!new RegExp(`\\b${b.name}\\b`, 'i').test(b.tip), `${b.name} clue names itself`);
  // Morse codes are all different and right for a few known letters
  assert.equal(new Set(X.MORSE.map(m => m.code)).size, 36); assert.equal(X.MORSE_BY_ID.s.code, '...'); assert.equal(X.MORSE_BY_ID.o.code, '---');
  // Roman numerals
  for (const [n, r] of [[4, 'IV'], [9, 'IX'], [14, 'XIV'], [40, 'XL'], [44, 'XLIV'], [49, 'XLIX'], [90, 'XC'], [99, 'XCIX'], [400, 'CD'], [900, 'CM'], [1066, 'MLXVI'], [1776, 'MDCCLXXVI'], [1999, 'MCMXCIX'], [2026, 'MMXXVI']])
    assert.equal(X.toRoman(n), r, String(n));
  assert.equal(X.ROMAN_BY_ID.r1999.tip.includes('M (1000) + CM (900) + XC (90) + IX (9)'), true);
  // SI prefixes run from 10^30 down to 10^-30 with no gaps in the thousands
  assert.deepEqual(X.SI.map(p => p.exp), [30, 27, 24, 21, 18, 15, 12, 9, 6, 3, 2, 1, -1, -2, -3, -6, -9, -12, -15, -18, -21, -24, -27, -30]);
  // currencies: every country has one; shared names fill every country that uses them
  for (const c of D.COUNTRIES) assert(X.CURRENCY[c.code] && /^[A-Z]{3}$/.test(X.CURRENCY[c.code].iso), `${c.name} currency`);
  const cur = L.answerIndex(D.COUNTRIES.flatMap(c => [X.CURRENCY[c.code].name, ...X.CURRENCY[c.code].aliases].map(n => [n, c.code])));
  const none = new Set();
  assert.equal(L.guess(cur, 'euro', none).ids.length, 27, 'euro: 21 EU members (Bulgaria from 2026) and 6 others');
  assert(L.guess(cur, 'yen', none).ids.includes('jp')); assert(L.guess(cur, 'usd', none).ids.includes('ec'));
  assert.equal(L.guess(cur, 'dollar', none), null, 'a bare "dollar" is too vague'); assert.equal(L.guess(cur, 'peso', none), null);
  assert.deepEqual(L.guess(cur, 'cfa franc', none).ids.length, 14);
  assert(L.guess(cur, 'us dollar', none).ids.includes('pa'), 'Panama uses the US dollar too');
  // US states: full names only, never postal codes or short forms
  const st = L.answerIndex(ST.STATES.flatMap(s => [s.name, ...s.aliases].map(n => [n, s.id])));
  for (const ab of ['CA', 'ny', 'TX', 'wa', 'Mass', 'Calif']) { assert.equal(L.guess(st, ab, none), null, ab); assert.equal(st.match.find(ab), null, `${ab} even with Enter`); }
  assert.equal(L.guess(st, 'texas', none).wait, false); assert.deepEqual(L.guess(st, 'washington state', none).ids, ['wa']);
  assert.equal(L.guess(st, 'virginia', none).wait, false, '"west virginia" does not start with "virginia"');
  // country pages: every language's countries are real, and the big ones are where they should be
  for (const l of X.LANGUAGES) { assert(l.countries.length && l.countries.every(c => D.BY_CODE[c]), `${l.id} countries`); assert.equal(new Set(l.countries).size, l.countries.length); }
  const langsOf = c => X.LANGUAGES.filter(l => l.countries.includes(c)).map(l => l.id);
  for (const [c, l] of [['ar', 'es'], ['mx', 'es'], ['br', 'pt'], ['sn', 'fr'], ['ie', 'en'], ['ie', 'ga'], ['ch', 'de'], ['ch', 'fr'], ['ch', 'it'], ['in', 'hi'], ['eg', 'ar'], ['nz', 'mi']])
    assert(langsOf(c).includes(l), `${l} in ${c}`);
  // the new decks start empty and keep their place in saved progress
  for (const k of ['countries', 'states', 'nato', 'morse', 'roman', 'si', 'currencies', 'languages', 'solar']) assert(L.fresh().decks[k], k);
}

// "I know these already": all to the top box, due in 30 to 90 days; mastered ones and history untouched
{
  const now = 1e12, kept = { box: 7, due: 5, seen: 9, right: 8, last: 3, hist: '1101' }, part = { box: 2, due: 7, seen: 2, right: 1, last: 4, hist: '01' };
  const m = L.masterAll({ fr: kept, de: part }, ['fr', 'de', 'it'], now, () => 0.5);
  assert.deepEqual(m.fr, kept);
  assert.deepEqual(m.de, { ...part, box: 7, due: now + 60 * L.DAY });
  assert.equal(L.level(m.it).id, 'mastered'); assert.equal(m.it.seen, 0, 'no made-up answers');
  for (const r of Object.values(L.masterAll({}, D.COUNTRIES.map(c => c.code), now))) assert(r.due >= now + 30 * L.DAY && r.due <= now + 90 * L.DAY);
  assert.deepEqual(L.dueCodes(L.masterAll({}, ['fr'], now), now, D.BY_CODE), [], 'nothing due today');
  assert.deepEqual(L.weakest({ de: part }, 5), ['de']); assert.deepEqual(L.weakest(m, 5), [], 'marked mastered is not weak');
}

console.log('all tests passed');

// Greek and elements decks
{
  const M = MOREDATA;
  assert.equal(M.GREEK.length, 24); assert.equal(new Set(M.GREEK.map(g => g.upper + g.lower)).size, 24);
  assert.equal(M.ELEMENTS.length, 118); assert.equal(new Set(M.ELEMENTS.map(e => e.sym)).size, 118); assert.equal(new Set(M.ELEMENTS.map(e => e.name)).size, 118);
  for (const e of M.ELEMENTS) assert(e.tip && e.continent && M.FAMILIES.some(f => f.id === e.family), e.sym);
  // every element has its own cell in the 18-column layout, f-block in two rows of 15
  const cells = M.ELEMENTS.map(e => e.fRow ? `f${e.fRow}:${e.z}` : `${e.period}:${e.group}`);
  assert.equal(new Set(cells).size, 118);
  assert.equal(M.ELEMENTS.filter(e => e.fRow).length, 30);
  assert.deepEqual(['Fe', 'Au', 'Og', 'La'].map(s => [M.ELEMENT_BY_ID[s].period, M.ELEMENT_BY_ID[s].group]), [[4, 8], [6, 11], [7, 18], [6, null]]);
  for (const g of [...M.GREEK_GROUPS]) for (const c of g.codes) assert(M.GREEK_BY_ID[c], c);
  for (const g of [...M.EL_GROUPS]) for (const c of g.codes) assert(M.ELEMENT_BY_ID[c], c);
  assert.equal(L.GREEK_LESSONS.flatMap(l => l.codes).length, 24); assert.equal(L.ELEMENT_LESSONS.flatMap(l => l.codes).length, 118);
  assert(L.ELEMENT_LESSONS.every(l => l.codes.length <= 7));
  // distractors: never the answer, no repeats, look-alikes first
  for (let i = 0; i < 50; i++) { const d = L.poolDistractors('Mg', 3, Math.random, { Mg: ['Mn', 'Mo'] }, M.ELEMENTS, M.ELEMENT_BY_ID); assert(!d.includes('Mg') && new Set(d).size === 3 && d.includes('Mn') && d.includes('Mo')); }
  // typed answers
  assert(L.greekMatch.matches('Omicorn', 'omicron')); assert(!L.greekMatch.matches('mu', 'nu')); assert(L.greekMatch.matches('ksi', 'xi'));
  assert(L.elementMatch.matches('Aluminum', 'Al')); assert(L.elementMatch.matches('cesium', 'Cs')); assert(!L.elementMatch.matches('magnesium', 'Mn'));
  // old saves gain the new decks without losing anything
  const up = L.migrate({ v: 2, decks: { flags: { cards: { fr: { box: 3, due: 5, seen: 1, right: 1, last: 1, hist: '1' } } } } });
  assert(up.decks.flags.cards.fr && up.decks.greek && up.decks.elements);
  const ok = L.migrate({ v: 2, decks: { elements: { cards: { Fe: { box: 2 }, fr: { box: 2 } } } }, settings: { deck: 'elements' } });
  assert.deepEqual(Object.keys(ok.decks.elements.cards), ['Fe']); assert.equal(ok.settings.deck, 'elements');
}
console.log('deck tests passed');
