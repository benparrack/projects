import { firefox } from '/home/ben/.npm/_npx/86170c4cd1c5da32/node_modules/playwright-core/index.mjs';
import assert from 'assert';
// Run: python3 -m http.server 5192 (in this folder), then node e2e.mjs [screenshot-dir]
const shots = process.argv[2], url = process.env.URL || 'http://127.0.0.1:5192/';
const b = await firefox.launch({ env: { ...process.env, MOZ_DISABLE_CONTENT_SANDBOX: '1' } });
const ctx = await b.newContext({ viewport: { width: 1400, height: 900 }, acceptDownloads: true });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const shot = async (n, full = false) => shots && (await p.waitForTimeout(350), p.screenshot({ path: `${shots}/${n}.png`, fullPage: full }));
const st = () => p.evaluate(() => JSON.parse(JSON.stringify(flagsApp.state())));
const ses = () => p.evaluate(() => { const s = flagsApp.session(); return s && { i: s.i, done: s.done, q: s.queue[s.i], answered: s.answered, len: s.queue.length }; });

const fl = s => s.decks.flags;
const deckBtn = (id, where = '#deck-switch') => p.click(`${where} [data-act="deck"][data-arg="${id}"]`);

// ---- upgrade: flags-only (v1) progress from before decks existed must survive ----
await p.goto(url); await p.evaluate(() => {
  localStorage.clear();
  localStorage.setItem('flags.v1', JSON.stringify({ cards: { ca: { box: 4, due: Date.now() + 5e8, seen: 6, right: 6, last: Date.now(), hist: '111111' }, zz: { box: 1 } },
    quizzes: [{ ts: Date.now() - 1e6, label: 'Europe', kind: 'name', key: 'k', total: 10, correct: 9, ms: 60000, misses: [{ code: 'td', given: 'ro' }] }],
    lessons: { nam1: { done: Date.now(), acc: 90 } }, notes: { ca: 'Maple' }, activity: { '2026-11-30': 12 },
    settings: { theme: 'light', goal: 50, quiz: { scope: 'continents', continents: ['Europe'], kind: 'type', length: 10 } } }));
});
await p.reload(); await p.waitForTimeout(300);
let s = await st();
assert.equal(s.v, 2); assert.equal(fl(s).cards.ca.box, 4); assert(!fl(s).cards.zz, 'unknown codes dropped');
assert.equal(fl(s).quizzes[0].misses[0].said, 'Romania'); assert.equal(fl(s).notes.ca, 'Maple'); assert(fl(s).lessons.nam1);
assert.equal(s.activity['2026-11-30'], 12); assert.equal(s.settings.goal, 50); assert.equal(s.settings.theme, 'light'); assert.equal(s.settings.quiz.flags.kind, 'type');
assert(await p.evaluate(() => JSON.parse(localStorage.getItem('flags.v1.backup-before-v2')).cards.ca.box === 4), 'v1 backup kept');
assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('flags.v1')).v), 2, 'upgraded shape saved');
assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'light');
await shot('00-upgraded-home');

await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(300);
const NAME = await p.evaluate(() => Object.fromEntries(FLAGDATA.COUNTRIES.map(c => [c.code, c.name])));
const CAP = await p.evaluate(() => Object.fromEntries(FLAGDATA.COUNTRIES.map(c => [c.code, c.capital])));
const CITYC = await p.evaluate(() => Object.fromEntries(FLAGDATA.CITIES.map(c => [c.id, FLAGDATA.BY_CODE[c.country].name])));
const truth = async code => ({ flags: NAME, capitals: CAP, cities: CITYC })[(await st()).settings.deck][code];
await shot('01-home-empty');

// Answer the current question; wrong=true picks/types something else.
async function answerOne(wrong = false) {
  const s = await ses();
  const q = s.q;
  if (q.kind === 'name' || q.kind === 'flag') {
    const target = wrong ? q.choices.find(c => c !== q.code) : q.code;
    await p.click(`[data-act="pick"][data-arg="${target}"]`);
  } else if (q.kind === 'type') {
    await p.fill('#type-in', wrong ? 'Atlantis' : (await truth(q.code)).toLowerCase());
    await p.press('#type-in', 'Enter');
  } else { // card
    await p.focus('#type-in'); await p.keyboard.press(' ');
    await p.waitForSelector('[data-act="grade"]');
    await p.keyboard.press(wrong ? '1' : '2');
    return q;
  }
  await p.waitForSelector('.feedback');
  return q;
}
async function next() { const s = await ses(); if (s && !s.done && s.answered) await p.keyboard.press('Enter'); await p.waitForTimeout(60); }
async function runSession(missFirstN = 0, shotAt = {}) {
  let k = 0;
  for (let guard = 0; guard < 400; guard++) {
    const s = await ses();
    if (!s || s.done) return;
    if (shotAt[k]) await shot(shotAt[k]);
    const q = await answerOne(k < missFirstN);
    if (shotAt[`fb${k}`]) await shot(shotAt[`fb${k}`]);
    k++;
    if (q.kind !== 'card') await next();
  }
  throw new Error('session never ended');
}

// ---- lesson: study cards then practice ----
await p.goto(url + '#/learn'); await p.waitForTimeout(200); await shot('02-learn', true);
await p.goto(url + '#/lesson/nam1'); await p.waitForTimeout(200);
assert.match(await p.textContent('.study-card h1'), /Canada/);
await shot('03-study');
await p.fill('#note', 'Maple leaf, obviously'); await p.waitForTimeout(400); await p.locator('#note').blur();
for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight');
await p.waitForSelector('.session');
await runSession(1, { 0: '04-lesson-name-q', fb0: '05-lesson-miss-feedback' });
await p.waitForSelector('.results-hero'); await shot('06-lesson-results', true);
s = fl(await st());
assert(s.lessons.nam1, 'lesson marked done');
assert.equal(s.notes.ca, 'Maple leaf, obviously');
for (const c of ['ca', 'us', 'mx']) assert(s.cards[c] && s.cards[c].seen >= 3, c);
assert(Object.values(s.cards).some(r => r.box === 1 || r.hist.includes('0')), 'the miss was recorded');

// ---- quiz: Europe, mixed, 10 ----
await p.goto(url + '#/quiz'); await p.waitForTimeout(200);
await p.click('[data-act="q-scope"][data-arg="continents"]');
await p.click('[data-act="q-cont"][data-arg="Europe"]');
await p.click('[data-act="q-kind"][data-arg="mixed"]');
await p.click('[data-act="q-len"][data-arg="10"]');
await shot('07-quiz-setup');
assert.match(await p.textContent('.summary-card'), /10\s*questions/);
await p.click('[data-act="q-start"]');
await p.waitForSelector('.session');
const shotsByKind = {};
for (let guard = 0, k = 0; guard < 50; guard++, k++) {
  const x = await ses(); if (!x || x.done) break;
  if (!shotsByKind[x.q.kind]) { shotsByKind[x.q.kind] = 1; await shot(`08-quiz-${x.q.kind}`); }
  await answerOne(k < 2);
  if (k === 0) await shot('09-quiz-wrong');
  await next();
}
await p.waitForSelector('.results-hero'); await shot('10-quiz-results', true);
s = fl(await st());
assert.equal(s.quizzes.length, 1); assert.equal(s.quizzes[0].total, 10); assert.equal(s.quizzes[0].correct, 8);
assert.equal(s.quizzes[0].misses.length, 2);
assert(s.quizzes[0].misses.every(m => NAME[m.code]));
// retry missed
await p.click('[data-act="retry-miss"]'); await p.waitForSelector('.session');
await runSession(0); await p.waitForSelector('.results-hero');
s = fl(await st()); assert.equal(s.quizzes.length, 2); assert.equal(s.quizzes[1].total, 2); assert.equal(s.quizzes[1].correct, 2);

// ---- review: make everything due ----
await p.evaluate(() => { const S = flagsApp.state(); for (const r of Object.values(S.decks.flags.cards)) r.due = 0; localStorage.setItem('flags.v1', JSON.stringify(S)); });
await p.reload(); await p.goto(url + '#/'); await p.waitForTimeout(200);
await shot('11-home-progress', true);
const dueCount = Object.keys(fl(await st()).cards).length;
assert.match(await p.textContent('[data-nav="learn"]'), new RegExp(String(dueCount)));
await p.goto(url + '#/review'); await p.waitForSelector('.session');
await shot('12-review-card');
await p.focus('#type-in'); await p.keyboard.press(' '); await p.waitForSelector('[data-act="grade"]'); await shot('13-review-revealed');
await p.keyboard.press('1');
await runSession(0);
await p.waitForSelector('.results-hero');
s = fl(await st());
assert.equal(Object.values(s.cards).filter(r => r.due <= Date.now()).length, 0, 'nothing due after review');

// ---- look-alikes drill ----
await p.goto(url + '#/group/g0'); await p.waitForTimeout(200); await shot('14-group');
await p.keyboard.press('Enter'); await p.waitForSelector('.session');
const gq = await ses(); assert(['td', 'ro', 'ad', 'md'].includes(gq.q.code));
assert(gq.q.choices.every(c => ['td', 'ro', 'ad', 'md'].includes(c)), 'drill uses the set as choices');
await runSession(0); await p.waitForSelector('.results-hero');

// ---- browse ----
for (const mode of ['area', 'country', 'all']) { await p.goto(url + `#/browse/${mode}`); await p.waitForTimeout(300); await shot(`15-browse-${mode}`); }
await p.click('[data-act="b-mode"][data-arg="country"]'); await p.fill('#b-q', 'stockholm'); await p.waitForTimeout(100);
assert.equal(await p.locator('#b-list tr.click').count(), 1);
await p.fill('#b-q', ''); await p.click('[data-act="b-mode"][data-arg="area"]');
await p.check('#b-hide'); await p.waitForTimeout(100); await shot('16-browse-hidden');
const firstTile = p.locator('.tile').first();
await firstTile.click(); assert.equal(await p.locator('#modal').isHidden(), true, 'first click reveals');
await firstTile.click(); await p.waitForSelector('.sheet'); await shot('17-detail');
const t1 = await p.textContent('.sheet h1'); await p.keyboard.press('ArrowRight');
assert.notEqual(await p.textContent('.sheet h1'), t1);
await p.keyboard.press('Escape'); assert(await p.locator('#modal').isHidden());

// ---- progress + chart with some history ----
await p.evaluate(() => { const S = flagsApp.state(); for (let i = 0; i < 12; i++) S.decks.flags.quizzes.push({ ts: Date.now() - (12 - i) * 86400000, label: 'Whole world', kind: 'name', key: 'x', total: 20, correct: 8 + i, ms: 90000, misses: [{ code: 'td', said: 'Romania' }] });
  for (let i = 1; i < 60; i += 2) S.activity[Logic.dayKey(Date.now() - i * 86400000)] = (i * 7) % 45 + 1; localStorage.setItem('flags.v1', JSON.stringify(S)); });
await p.reload(); await p.goto(url + '#/progress'); await p.waitForTimeout(300);
await p.hover('.chart .col:nth-of-type(5) .hit'); await p.waitForTimeout(100);
assert(!(await p.locator('#tip').isHidden()), 'chart tooltip shows');
await shot('18-progress', true);

// ---- settings: light theme, import, reset ----
await p.goto(url + '#/settings'); await p.click('[data-act="theme"][data-arg="light"]');
assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'light');
await p.goto(url + '#/'); await p.waitForTimeout(200); await shot('19-home-light', true);
await p.goto(url + '#/quiz'); await p.click('[data-act="quick"][data-arg="10"]'); await p.waitForSelector('.session'); await shot('20-quiz-light');
await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
const before = fl(await st());
await p.goto(url + '#/settings');
const dl = p.waitForEvent('download'); await p.click('[data-act="export"]'); const file = await (await dl).path();
await p.click('[data-act="reset"]'); assert.equal(Object.keys(fl(await st()).cards).length, Object.keys(before.cards).length, 'one click does not reset');
await p.click('[data-act="reset"]'); await p.waitForTimeout(100);
assert.equal(Object.keys(fl(await st()).cards).length, 0);
await p.goto(url + '#/settings'); await p.setInputFiles('#imp', file); await p.waitForTimeout(300);
s = fl(await st()); assert.equal(Object.keys(s.cards).length, Object.keys(before.cards).length); assert.equal(s.quizzes.length, before.quizzes.length);
await p.setInputFiles('#imp', { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{"cards": []}') }); await p.waitForTimeout(200);
assert.equal(Object.keys(fl(await st()).cards).length, Object.keys(before.cards).length, 'bad import changes nothing');

// ---- capitals ----
const flagsBefore = JSON.stringify(fl(await st()));
await p.goto(url + '#/learn'); await deckBtn('capitals'); await p.waitForTimeout(200);
assert.match(await p.textContent('h1'), /capitals/i); await shot('30-cap-learn', true);
await p.goto(url + '#/lesson/nam1'); await p.waitForTimeout(200);
assert.match(await p.textContent('.study-card h1'), /Ottawa/); await shot('31-cap-study');
for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight');
await p.waitForSelector('.session');
await runSession(2, { 0: '32-cap-name-q', fb0: '33-cap-miss', 3: '34-cap-flag-q', 6: '35-cap-type-q' });
await p.waitForSelector('.results-hero'); await shot('36-cap-results', true);
s = await st();
assert(s.decks.capitals.lessons.nam1); assert(s.decks.capitals.cards.ca.seen >= 3);
assert.equal(JSON.stringify(fl(s)), flagsBefore, 'capitals answers leave flags progress alone');
await p.goto(url + '#/quiz'); await p.click('[data-act="q-scope"][data-arg="continents"]'); await p.click('[data-act="q-cont"][data-arg="Europe"]');
await p.click('[data-act="q-kind"][data-arg="type"]'); await p.click('[data-act="q-len"][data-arg="10"]'); await shot('37-cap-setup');
await p.click('[data-act="q-start"]'); await p.waitForSelector('.session');
await runSession(1, { fb0: '38-cap-type-wrong' }); await p.waitForSelector('.results-hero'); await shot('39-cap-quiz-results', true);
s = (await st()).decks.capitals; assert.equal(s.quizzes.length, 1); assert.equal(s.quizzes[0].correct, 9); assert.equal(s.quizzes[0].misses[0].said, 'Atlantis');
assert.equal((await st()).settings.quiz.flags.kind, 'mixed', 'flags quiz settings untouched');
// typed typo + alias
await p.evaluate(() => { const st = flagsApp.state(); st.settings.quiz.capitals = { scope: 'countries', custom: ['ua', 'us'], kind: 'type', length: 'all' }; });
await p.goto(url + '#/quiz'); await p.click('[data-act="q-start"]'); await p.waitForSelector('#type-in');
for (let k = 0; k < 2; k++) { const q = (await ses()).q; await p.fill('#type-in', q.code === 'ua' ? 'Kiev' : 'washingtn dc'); await p.press('#type-in', 'Enter'); await p.waitForSelector('.feedback.good'); await next(); }
await p.waitForSelector('.results-hero');
await p.goto(url + '#/group/c0'); await p.waitForTimeout(200); await shot('40-cap-group');
await p.goto(url + '#/browse/country'); await p.fill('#b-q', 'canberra'); await p.waitForTimeout(100);
assert.equal(await p.locator('#b-list tr.click').count(), 1); await shot('41-cap-browse-search');
await p.fill('#b-q', ''); await p.click('[data-act="b-mode"][data-arg="area"]'); await p.check('#b-hide'); await p.waitForTimeout(100); await shot('42-cap-browse-hidden');
await p.uncheck('#b-hide');
await p.goto(url + '#/progress'); await p.waitForTimeout(200); await shot('43-cap-progress', true);

// ---- cities ----
await deckBtn('cities'); await p.waitForTimeout(200);
assert.match(await p.textContent('.page-head h1'), /cities/i);
await p.goto(url + '#/'); await p.waitForTimeout(150); await shot('50-city-home', true);
await p.goto(url + '#/learn'); await p.waitForTimeout(150); await shot('51-city-learn', true);
assert.equal(await p.locator('#lookalikes').count(), 0, 'no look-alike sets for cities');
await p.goto(url + '#/lesson/naf1'); await p.waitForTimeout(200);
assert.match(await p.textContent('.study-card h1'), /Alexandria/); await shot('52-city-study');
await p.click('[data-act="lesson-practice"]'); await p.waitForSelector('.session');
const firstQ = (await ses()).q;
const ctry = await p.evaluate(ids => ids.map(id => FLAGDATA.CITY_BY_ID[id].country), firstQ.choices);
assert.equal(new Set(ctry).size, 4, 'city choices come from 4 different countries');
await runSession(1, { 0: '53-city-name-q', fb0: '54-city-miss', 5: '55-city-flag-q', 10: '56-city-type-q' });
await p.waitForSelector('.results-hero'); await shot('57-city-results', true);
s = await st(); assert(s.decks.cities.lessons.naf1); assert(s.decks.cities.cards.alexandria.seen >= 3);
await p.click('[data-act="quiz-lesson"]'); await p.waitForSelector('.session'); await runSession(0); await p.waitForSelector('.results-hero');
await p.goto(url + '#/quiz'); await p.click('[data-act="q-kind"][data-arg="mixed"]'); await p.click('[data-act="quick"][data-arg="10"]'); await p.waitForSelector('.session');
await runSession(2); await p.waitForSelector('.results-hero'); await shot('58-city-quiz-results', true);
await p.click('[data-act="retry-miss"]'); await p.waitForSelector('.session'); await runSession(0); await p.waitForSelector('.results-hero');
s = (await st()).decks.cities; assert.equal(s.quizzes.length, 3); assert.equal(s.quizzes[2].total, 2); assert.equal(s.quizzes[2].correct, 2);
await p.goto(url + '#/quiz'); await p.click('[data-act="q-scope"][data-arg="countries"]'); await p.fill('#pick-q', 'japan'); await p.click('[data-act="pick-all"]');
assert.match(await p.textContent('.summary-card'), /Japan/); await shot('59-city-pick');
for (const mode of ['area', 'country', 'all']) { await p.goto(url + `#/browse/${mode}`); await p.waitForTimeout(250); await shot(`60-city-browse-${mode}`); }
await p.check('#b-hide'); await p.waitForTimeout(100); await shot('61-city-browse-hidden');
await p.uncheck('#b-hide'); await p.click('[data-act="b-mode"][data-arg="area"]');
await p.locator('.tile').first().click(); await p.waitForSelector('.sheet'); await shot('62-city-detail'); await p.keyboard.press('Escape');
await p.goto(url + '#/progress'); await p.waitForTimeout(250); await shot('63-city-progress', true);
// switching decks mid-session leaves the session and keeps answers
await p.goto(url + '#/quiz'); await p.click('[data-act="quick"][data-arg="10"]'); await p.waitForSelector('.session'); await answerOne(false);
await deckBtn('flags'); await p.waitForTimeout(200);
assert.equal(await p.evaluate(() => location.hash), '#/');
assert.equal((await st()).settings.deck, 'flags');
assert.equal(JSON.stringify(fl(await st())), flagsBefore, 'flags still untouched after capitals and cities');


// ---- Countries > Name them all: type every country, no Enter, with a reload in the middle ----
{
  await p.goto(url + '#/map'); await p.waitForSelector('#wm-in'); // the old World map link opens it
  assert.equal(await p.evaluate(() => location.hash), '#/all'); assert.equal(await p.evaluate(() => flagsApp.deck().id), 'countries');
  assert.equal(await p.locator('[data-nav="all"].active, [data-nav="all"][aria-current="page"]').count() > 0, true, 'Name them all is the current tab');
  const names = await p.evaluate(() => FLAGDATA.COUNTRIES.map(c => [c.code, c.name]));
  const found = async () => (await st()).decks.countries.all.current?.found || [];
  // auto-submit, abbreviations, and "uk" waiting in case it becomes Ukraine
  await p.type('#wm-in', 'drc'); await p.type('#wm-in', 'uk');
  assert.deepEqual(await found(), ['cd']);
  await p.waitForTimeout(900); assert.deepEqual(await found(), ['cd', 'gb']);
  await p.type('#wm-in', 'ukraine'); assert.deepEqual(await found(), ['cd', 'gb', 'ua']);
  await p.waitForTimeout(1100);
  assert.notEqual(await p.locator('#wm-clock').innerText(), '0:00', 'the stopwatch runs once you type');
  await shot('30-world-map', true);
  // progress is saved: reload, and the clock is paused until you type again
  await p.reload(); await p.waitForSelector('#wm-in');
  assert.equal(await p.locator('#wm-count').innerText(), '3'); assert.equal(await p.locator('#wm-clock-note').innerText(), 'paused');
  assert.equal(await p.locator('.wm-c.found').count(), 3);
  for (const [code, name] of names) {
    if ((await found()).includes(code)) continue;
    await p.type('#wm-in', name);
    if (await p.locator('#wm-in').count() && await p.inputValue('#wm-in')) await p.press('#wm-in', 'Enter'); // names that could still grow wait for a pause; Enter takes them now
  }
  await p.waitForSelector('[data-act="wm-new"]');
  const m = (await st()).decks.countries.all;
  assert.equal(m.current, null); assert.equal(m.runs.length, 1); assert(m.runs[0].done && m.runs[0].found === 197 && m.runs[0].ms > 0);
  assert.equal(await p.locator('.wm-slot.found').count(), 197); assert.equal(await p.locator('.wm-c.missed, .wm-dot.missed').count(), 0);
  assert.match(await p.locator('.wm-end').innerText(), /All 197 in/);
  await shot('31-world-map-done');
  await p.keyboard.press('Enter'); await p.waitForTimeout(100);
  assert.equal(await p.locator('[data-act="wm-new"]').count(), 1, 'an Enter right after the last answer keeps the result up');
  await p.waitForTimeout(1200); await p.keyboard.press('Enter'); await p.waitForSelector('#wm-in'); assert.equal(await p.locator('#wm-count').innerText(), '0');
}

// ---- country pages: search, the map, arrow keys, and opening a mode from a page ----
{
  // the tab only shows in the Countries mode (or while a page is open)
  await p.goto(url + '#/deck/flags'); await p.waitForTimeout(150); assert(await p.locator('[data-nav="country"]').isHidden(), 'no Country pages tab in Flags');
  await p.goto(url + '#/deck/countries'); await p.waitForTimeout(150); assert(await p.locator('[data-nav="country"]').isVisible(), 'Country pages tab in Countries');
  await p.click('[data-nav="country"]'); await p.waitForSelector('#cp-q');
  assert.equal(await p.locator('.cp-tile').count(), 197);
  await p.keyboard.press('/'); await p.keyboard.type('yen');
  assert.equal(await p.locator('.cp-tile').count(), 1, 'search finds Japan by its currency');
  await p.keyboard.press('Enter'); await p.waitForSelector('.cp-head');
  assert.equal(await p.evaluate(() => location.hash), '#/country/jp');
  const text = await p.locator('#view').innerText();
  for (const t of ['Japan', 'Tokyo', 'Japanese yen', 'JPY', '日本語', 'Osaka']) assert(text.includes(t), `Japan page shows ${t}`);
  assert.doesNotMatch(text, /undefined|NaN|\[object/);
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100); assert.equal(await p.evaluate(() => location.hash), '#/country/jo', 'next is Jordan');
  await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(100); assert.equal(await p.evaluate(() => location.hash), '#/country/jp');
  // a row opens that mode's detail sheet (and switches to it)
  await p.click('[data-act="cp-open"][data-arg="capitals:jp"]'); await p.waitForSelector('.sheet');
  assert.equal((await st()).settings.deck, 'capitals'); assert.match(await p.locator('.sheet h1').innerText(), /Tokyo/);
  await shot('32-country-sheet');
  // ...and every sheet links back to the country page
  await p.click('.sheet a[href="#/country/jp"]'); await p.waitForSelector('.cp-head'); assert(await p.locator('#modal').isHidden());
  assert(await p.locator('[data-nav="country"].active').isVisible(), 'the tab shows while a page is open from another mode');
  await p.goto(url + '#/'); await p.waitForTimeout(100); assert(await p.locator('[data-nav="country"]').isHidden(), 'and goes away after (still in Capitals)');
  // every page renders, with the map zoomed to it
  for (const code of await p.evaluate(() => FLAGDATA.COUNTRIES.map(c => c.code))) {
    await p.goto(url + `#/country/${code}`);
    assert.equal(await p.locator('.cp-map .hl, .cp-map .hl-ring').count() > 0, true, `${code} map`);
  }
  assert.doesNotMatch(await p.locator('#view').innerText(), /undefined|NaN/);
  await p.goto(url + '#/country'); await p.fill('#cp-q', ''); await p.click('[data-act="cp-cont"][data-arg="Oceania"]');
  assert.equal(await p.locator('.cp-tile').count(), 14);
  await p.locator('#cp-map [data-c="au"]').click(); await p.waitForSelector('.cp-head'); assert.equal(await p.evaluate(() => location.hash), '#/country/au', 'the map opens a page');
  await shot('33-country-page', true);
  await p.goto(url + '#/country'); await p.click('[data-act="cp-cont"][data-arg=""]');
}

// ---- phone size ----
await p.setViewportSize({ width: 390, height: 844 });
await p.goto(url + '#/settings'); await p.click('[data-act="theme"][data-arg="dark"]');
await p.goto(url + '#/'); await p.waitForTimeout(200); await shot('21-phone-home');
assert(await p.locator('#deckbar').isVisible(), 'deck bar on phones');
await deckBtn('capitals', '#deckbar'); await p.waitForTimeout(150);
await p.goto(url + '#/quiz'); await p.click('[data-act="q-kind"][data-arg="name"]'); await p.click('[data-act="quick"][data-arg="10"]'); await p.waitForSelector('.session');
assert(await p.locator('#deckbar').isHidden(), 'deck bar hidden during a quiz'); await shot('24-phone-cap-quiz'); await answerOne(true); await shot('24b-phone-cap-wrong');
await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
await deckBtn('cities', '#deckbar'); await p.goto(url + '#/quiz'); await p.click('[data-act="q-kind"][data-arg="flag"]'); await p.click('[data-act="quick"][data-arg="10"]'); await p.waitForSelector('.session');
await shot('25-phone-city-quiz'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
await p.goto(url + '#/browse/country'); await p.waitForTimeout(200); await shot('26-phone-city-browse');
await deckBtn('flags', '#deckbar');
await p.goto(url + '#/quiz'); await p.click('[data-act="q-kind"][data-arg="flag"]'); await p.click('[data-act="quick"][data-arg="10"]'); await p.waitForSelector('.flags-grid');
await shot('22-phone-quiz'); await answerOne(true); await shot('22b-phone-quiz-wrong');
await p.goto(url + '#/browse/area'); await p.waitForTimeout(200); await shot('23-phone-browse');
await p.goto(url + '#/map'); await p.type('#wm-in', 'peru'); await p.waitForTimeout(150); await shot('27-phone-world-map');
assert.equal(await p.locator('.wm-c.found').count(), 1);
await p.goto(url + '#/country/br'); await p.waitForSelector('.cp-head'); await shot('28-phone-country');
assert(await p.locator('[data-nav="settings"]').isVisible() && await p.locator('[data-nav="country"]').isVisible(), 'all eight tabs on a phone');
const navR = await p.locator('[data-nav="settings"]').boundingBox(); assert(navR.x + navR.width <= 390, 'Settings fits on screen');

assert.deepEqual(errs, []);
console.log('e2e passed');
await b.close();
