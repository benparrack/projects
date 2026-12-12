// Run: node test.js. Checks the data, spaced repetition, answer matching, quizzes, lessons and streaks.
const assert = require('assert');
const fs = require('fs');
global.window = globalThis;
require("./data.js");
require("./decks.js");
require('./logic.js');
require('./worldmap.js');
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
okc('Sanaa', 'ye'); okc('Nuku alofa', 'to'); okc('Kuwait', 'kw'); okc('Bratislava', 'sk'); okc('Ljubljana', 'si'); okc('Ouagadougou', 'bf');
noc('Kingston', 'vc'); noc('Kingstown', 'jm'); noc('Sydney', 'au'); noc('Vienna', 'au'); noc('Bratislava', 'si'); noc('Niamey', 'ng');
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
for (const k of ['capitals', 'cities']) assert.deepEqual(v2.decks[k], { cards: {}, quizzes: [], lessons: {}, notes: {} });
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
  // every country is on the map, as a shape, a dot (too small to see), or both
  for (const c of D.COUNTRIES) assert(WORLDMAP.countries[c.code] || WORLDMAP.dots[c.code], `${c.name} is on the map`);
  assert.equal(Object.keys(WORLDMAP.countries).filter(k => !D.BY_CODE[k]).length, 0);
  // map runs survive loading; junk is dropped
  const m = L.migrate({ v: 2, map: { runs: [{ ts: 5, found: 197, total: 197, ms: 600000, done: true }, { found: 0 }, 'x'], current: { found: ['fr', 'zz', 'de'], ms: 1234 } } }).map;
  assert.deepEqual(m, { runs: [{ ts: 5, found: 197, total: 197, ms: 600000, done: true }], current: { found: ['fr', 'de'], ms: 1234 } });
  assert.deepEqual(L.migrate({ v: 2, map: 'nope' }).map, { runs: [], current: null });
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
