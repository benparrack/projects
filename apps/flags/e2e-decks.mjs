import { firefox } from '/home/ben/.npm/_npx/86170c4cd1c5da32/node_modules/playwright-core/index.mjs';
import assert from 'assert';
// The decks other than Flags/Capitals/Cities (see e2e.mjs for those). Run: python3 -m http.server 5192 (in this folder), then node e2e-decks.mjs [screenshot-dir]
const shots = process.argv[2], url = process.env.URL || 'http://127.0.0.1:5192/';
const b = await firefox.launch({ env: { ...process.env, MOZ_DISABLE_CONTENT_SANDBOX: '1' } });
const ctx = await b.newContext({ viewport: { width: 1400, height: 900 } });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const shot = async (n, full = false) => shots && (await p.waitForTimeout(350), p.screenshot({ path: `${shots}/${n}.png`, fullPage: full }));
const st = () => p.evaluate(() => JSON.parse(JSON.stringify(flagsApp.state())));
const ses = () => p.evaluate(() => { const s = flagsApp.session(); return s && { done: s.done, q: s.queue[s.i], answered: s.answered }; });

await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(300);
const NAMES = await p.evaluate(() => ({ ...Object.fromEntries(MOREDATA.GREEK.map(g => [g.id, g.name])), ...Object.fromEntries(MOREDATA.ELEMENTS.map(e => [e.id, e.name])) }));

async function answerOne(wrong) {
  const { q } = await ses();
  if (q.kind === 'name' || q.kind === 'flag') await p.click(`[data-act="pick"][data-arg="${wrong ? q.choices.find(c => c !== q.code) : q.code}"]`);
  else if (q.kind === 'type') { await p.fill('#type-in', wrong ? 'zzzz' : (NAMES[q.code] || await p.evaluate(c => flagsApp.deck().answers(c)[0], q.code)).toLowerCase()); await p.press('#type-in', 'Enter'); }
  else { await p.focus('#type-in'); await p.keyboard.press(' '); await p.waitForSelector('[data-act="grade"]'); await p.keyboard.press(wrong ? '1' : '2'); return q; }
  await p.waitForSelector('.feedback');
  return q;
}
async function runSession(miss = 0, shotAt = {}) {
  for (let k = 0; k < 400; k++) {
    const s = await ses(); if (!s || s.done) return;
    if (shotAt[k]) await shot(shotAt[k]);
    const q = await answerOne(k < miss);
    if (shotAt[`fb${k}`]) await shot(shotAt[`fb${k}`]);
    if (q.kind !== 'card') { await p.keyboard.press('Enter'); await p.waitForTimeout(60); }
  }
  throw new Error('session never ended');
}

for (const [deck, lesson, first, scopeArg] of [['greek', 'g0-1', 'Alpha', 'gv'], ['elements', 'e0-1', 'Hydrogen', 'noble']]) {
  await p.click(`#deck-switch [data-act="deck"][data-arg="${deck}"]`); await p.waitForTimeout(150);
  assert.equal((await st()).settings.deck, deck);
  await shot(`${deck}-01-home`);
  await p.goto(url + '#/learn'); await p.waitForTimeout(150); await shot(`${deck}-02-learn`, true);
  // lesson: study, then practice with one miss
  await p.goto(url + `#/lesson/${lesson}`); await p.waitForTimeout(150);
  assert.match(await p.textContent('.study-card h1'), new RegExp(first));
  await shot(`${deck}-03-study`);
  await p.click('[data-act="lesson-practice"]'); await p.waitForSelector('.session');
  await runSession(1, { 0: `${deck}-04-name`, 6: `${deck}-05-find`, fb0: `${deck}-06-miss` });
  await p.waitForSelector('.results-hero'); await shot(`${deck}-07-lesson-done`, true);
  let d = (await st()).decks[deck];
  assert(d.lessons[lesson], 'lesson done');
  assert.equal(Object.keys(d.cards).length, 6);
  // quiz scoped to a second-level group (vowels / noble gases), typed answers
  await p.goto(url + '#/quiz'); await p.waitForTimeout(150);
  await p.click('[data-act="q-scope"][data-arg="regions"]');
  await p.click(`[data-act="q-sub"][data-arg="${scopeArg}"]`);
  await p.click('[data-act="q-kind"][data-arg="type"]');
  await p.click('[data-act="q-len"][data-arg="all"]');
  await shot(`${deck}-08-quiz-setup`);
  await p.click('[data-act="q-start"]'); await p.waitForSelector('.session');
  await shot(`${deck}-09-type`);
  await runSession(1);
  await p.waitForSelector('.results-hero'); await shot(`${deck}-10-results`, true);
  d = (await st()).decks[deck];
  assert.equal(d.quizzes.length, 1); assert.equal(d.quizzes[0].total, 7); assert.equal(d.quizzes[0].correct, 6);
  // "Learned" quiz: every item from the finished lessons, reached from Learn, set to all of them
  const lessonCodes = await p.evaluate(id => flagsApp.deck().lessons.find(l => l.id === id).codes, lesson);
  await p.goto(url + '#/learn'); await p.click('[data-act="quiz-learned"]'); await p.waitForSelector('[data-act="q-scope"][data-arg="learned"].on');
  assert.equal(await p.locator('.summary-card .count').innerText(), String(lessonCodes.length));
  await shot(`${deck}-10b-learned-setup`);
  await p.click('[data-act="q-start"]'); await p.waitForSelector('.session');
  const asked = new Set();
  for (let k = 0; k < 50; k++) { const s = await ses(); if (!s || s.done) break; asked.add(s.q.code); await answerOne(false); if (s.q.kind !== 'card') { await p.keyboard.press('Enter'); await p.waitForTimeout(60); } }
  assert.deepEqual([...asked].sort(), [...lessonCodes].sort(), 'learned quiz asks exactly the finished lesson');
  // leaving Learned puts a normal length back
  await p.goto(url + '#/quiz'); await p.click('[data-act="q-scope"][data-arg="world"]');
  assert.equal((await st()).settings.quiz[deck].length, 20);
  // typos are forgiven, other names are not
  // browse in every mode, with names hidden
  for (const m of ['area', 'country', 'all']) {
    await p.goto(url + '#/browse'); await p.click(`[data-act="b-mode"][data-arg="${m}"]`); await p.waitForTimeout(120);
    await shot(`${deck}-11-browse-${m}`, true);
  }
  await p.check('#b-hide'); await p.waitForTimeout(100);
  const hidden = await p.locator('[data-hidden="1"]').count();
  assert(hidden > 0, 'names hidden');
  await p.locator('[data-hidden="1"]').first().click(); await p.waitForTimeout(100);
  assert.equal(await p.locator('[data-hidden="1"]').count(), hidden - 1, 'click reveals one');
  await shot(`${deck}-12-browse-hidden`, true);
  await p.uncheck('#b-hide');
  await p.locator(deck === 'elements' ? '.pt-cell' : '.tile').first().click(); await p.waitForSelector('.sheet');
  await shot(`${deck}-13-detail`);
  await p.keyboard.press('Escape');
  await p.goto(url + '#/progress'); await p.waitForTimeout(150); await shot(`${deck}-14-progress`, true);
  // look-alikes drill
  await p.goto(url + '#/group/' + (deck === 'greek' ? 'gr0' : 'el1')); await p.waitForTimeout(150); await shot(`${deck}-15-group`);
  await p.keyboard.press('Enter'); await p.waitForSelector('.session'); await runSession(0); await p.waitForSelector('.results-hero');
}

// ---- the newer decks: a lesson, a typed quiz, Browse, and a full game of Name them all ----
for (const deck of ['countries', 'states', 'nato', 'morse', 'roman', 'si', 'currencies', 'languages', 'solar']) {
  await p.click(`#deck-switch [data-act="deck"][data-arg="${deck}"]`); await p.waitForTimeout(150);
  assert.equal((await st()).settings.deck, deck);
  await p.goto(url + '#/learn'); await p.waitForTimeout(120); await shot(`${deck}-02-learn`, true);
  assert.doesNotMatch(await p.locator('#view').innerText(), /undefined|NaN|\[object/, `${deck} learn page text`);
  const lesson = await p.evaluate(() => flagsApp.deck().lessons[0]);
  await p.goto(url + `#/lesson/${lesson.id}`); await p.waitForSelector('.study-card'); await shot(`${deck}-03-study`);
  await p.click('[data-act="lesson-practice"]'); await p.waitForSelector('.session');
  await runSession(1, { 0: `${deck}-04-q`, 4: `${deck}-05-q` });
  await p.waitForSelector('.results-hero');
  assert((await st()).decks[deck].lessons[lesson.id], `${deck} lesson done`);
  await p.goto(url + '#/quiz'); await p.click('[data-act="q-kind"][data-arg="type"]'); await p.click('[data-act="quick"][data-arg="10"]'); await p.waitForSelector('.session');
  await shot(`${deck}-06-type`); await runSession(0); await p.waitForSelector('.results-hero');
  const qz = (await st()).decks[deck].quizzes.at(-1); assert.equal(qz.correct, qz.total, `${deck}: every typed answer accepted`);
  for (const m of ['area', 'country', 'all']) {
    await p.goto(url + '#/browse'); await p.click(`[data-act="b-mode"][data-arg="${m}"]`); await p.waitForTimeout(100);
    assert.doesNotMatch(await p.locator('#view').innerText(), /undefined|NaN|\[object/, `${deck} browse ${m}`);
  }
  await shot(`${deck}-07-browse`, true);
  await p.locator('[data-act="tile"]').first().click(); await p.waitForSelector('.sheet'); await shot(`${deck}-08-detail`); await p.keyboard.press('Escape');
  await p.goto(url + '#/progress'); await p.waitForTimeout(100);
  assert.doesNotMatch(await p.locator('#view').innerText(), /undefined|NaN|\[object/, `${deck} progress`);
  // Name them all: type the first answer of everything not yet filled in (one currency can fill many countries)
  await p.goto(url + '#/all'); await p.waitForSelector('#wm-in'); await shot(`${deck}-09-all-empty`, true);
  const [ids, total] = await p.evaluate(() => [flagsApp.deck().items, flagsApp.deck().items.length]);
  for (const id of ids) {
    if (!(await p.locator('#wm-in').count())) break;
    if ((await st()).decks[deck].all.current?.found.includes(id)) continue;
    await p.type('#wm-in', await p.evaluate(c => flagsApp.deck().answers(c)[0], id));
    if (await p.locator('#wm-in').count() && await p.inputValue('#wm-in')) await p.press('#wm-in', 'Enter');
    if (ids.indexOf(id) === Math.floor(total / 2)) await shot(`${deck}-10-all-half`, true);
  }
  await p.waitForSelector('[data-act="wm-new"]');
  const run = (await st()).decks[deck].all.runs.at(-1);
  assert(run.done && run.found === total && run.total === total, `${deck}: named all ${total}`);
  assert.match(await p.locator('.wm-end').innerText(), new RegExp(`All ${total} in`));
  await shot(`${deck}-11-all-done`, true);
}
// the old World map games now live in Countries, and the maps' Name them all keeps zoom per deck
assert.equal((await st()).map, undefined);

// matching: typos and aliases pass, a different name doesn't
const m = await p.evaluate(() => [Logic.greekMatch.matches('sigmma', 'sigma'), Logic.greekMatch.matches('mu', 'nu'), Logic.elementMatch.matches('aluminum', 'Al'),
  Logic.elementMatch.matches('sulphur', 'S'), Logic.elementMatch.matches('magnesium', 'Mn'), Logic.elementMatch.matches('flourine', 'F')]);
assert.deepEqual(m, [true, false, true, true, false, true]);

// "I know these already" in Learn: two clicks, then all mastered and every lesson done
await p.goto(url + '#/deck/countries'); await p.waitForTimeout(150); await p.goto(url + '#/learn'); await p.waitForTimeout(150);
await p.click('[data-act="master-all"]'); assert.match(await p.locator('[data-act="master-all"]').innerText(), /Click again/, 'asks first');
await p.click('[data-act="master-all"]'); await p.waitForTimeout(200);
{
  const d = (await st()).decks.countries, lv = await p.evaluate(() => flagsApp.deck().items.map(id => Logic.level(flagsApp.state().decks.countries.cards[id]).id));
  assert(lv.every(x => x === 'mastered'), 'all 197 mastered'); assert.equal(lv.length, 197);
  assert.equal(Object.keys(d.lessons).length, await p.evaluate(() => flagsApp.deck().lessons.length), 'every lesson done');
  assert.equal(await p.locator('[data-act="master-all"]').count(), 0, 'the button goes away');
  assert.equal(await p.evaluate(() => Logic.weakest(flagsApp.state().decks.countries.cards, 99, FLAGDATA.BY_CODE).length), 0, 'no weak spots left');
  await shot('countries-mastered-learn', true);
  await p.goto(url + '#/'); await p.waitForTimeout(150);
  assert.match(await p.locator('.stat').first().innerText(), /197\s*\/\s*197/);
}

// Home's Today counts only this mode's answers
const todays = [];
for (const k of ['greek', 'solar', 'nato']) {
  await p.goto(url + '#/deck/' + k); await p.waitForTimeout(150);
  const want = (await st()).decks[k].activity[await p.evaluate(() => Logic.dayKey(Date.now()))] || 0;
  assert.equal(parseInt(await p.locator('.stat:has-text("Today in") .value').innerText()), want, `${k} Today`);
  todays.push(want);
}
assert.equal(new Set(todays).size, 3, `modes have their own counts: ${todays}`);
await shot('today-per-mode');

// deep link from Pursuits: #/deck/<id> switches mode, then shows Home
await p.goto(url + '#/deck/elements'); await p.waitForTimeout(200);
assert.equal((await st()).settings.deck, 'elements'); assert(p.url().endsWith('#/'));

// phone size
await p.setViewportSize({ width: 390, height: 844 });
await p.goto(url + '#/'); await p.waitForTimeout(150); await shot('phone-home');
await p.goto(url + '#/browse'); await p.waitForTimeout(150); await shot('phone-table');
await p.click('.deckbar [data-act="deck"][data-arg="greek"]'); await p.waitForTimeout(150);
assert.equal((await st()).settings.deck, 'greek');

assert.deepEqual(errs, []);
await b.close();
console.log('e2e-decks passed');
