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

await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(300);
const NAME = await p.evaluate(() => Object.fromEntries(FLAGDATA.COUNTRIES.map(c => [c.code, c.name])));
await shot('01-home-empty');

// Answer the current question; wrong=true picks/types something else.
async function answerOne(wrong = false) {
  const s = await ses();
  const q = s.q;
  if (q.kind === 'name' || q.kind === 'flag') {
    const target = wrong ? q.choices.find(c => c !== q.code) : q.code;
    await p.click(`[data-act="pick"][data-arg="${target}"]`);
  } else if (q.kind === 'type') {
    await p.fill('#type-in', wrong ? 'Atlantis' : NAME[q.code].toLowerCase());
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
let s = await st();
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
s = await st();
assert.equal(s.quizzes.length, 1); assert.equal(s.quizzes[0].total, 10); assert.equal(s.quizzes[0].correct, 8);
assert.equal(s.quizzes[0].misses.length, 2);
assert(s.quizzes[0].misses.every(m => NAME[m.code]));
// retry missed
await p.click('[data-act="retry-miss"]'); await p.waitForSelector('.session');
await runSession(0); await p.waitForSelector('.results-hero');
s = await st(); assert.equal(s.quizzes.length, 2); assert.equal(s.quizzes[1].total, 2); assert.equal(s.quizzes[1].correct, 2);

// ---- review: make everything due ----
await p.evaluate(() => { const S = flagsApp.state(); for (const r of Object.values(S.cards)) r.due = 0; localStorage.setItem('flags.v1', JSON.stringify(S)); });
await p.reload(); await p.goto(url + '#/'); await p.waitForTimeout(200);
await shot('11-home-progress', true);
const dueCount = Object.keys((await st()).cards).length;
assert.match(await p.textContent('[data-nav="learn"]'), new RegExp(String(dueCount)));
await p.goto(url + '#/review'); await p.waitForSelector('.session');
await shot('12-review-card');
await p.focus('#type-in'); await p.keyboard.press(' '); await p.waitForSelector('[data-act="grade"]'); await shot('13-review-revealed');
await p.keyboard.press('1');
await runSession(0);
await p.waitForSelector('.results-hero');
s = await st();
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
await p.evaluate(() => { const S = flagsApp.state(); for (let i = 0; i < 12; i++) S.quizzes.push({ ts: Date.now() - (12 - i) * 86400000, label: 'Whole world', kind: 'name', key: 'x', total: 20, correct: 8 + i, ms: 90000, misses: [{ code: 'td', given: 'ro' }] });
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
const before = await st();
await p.goto(url + '#/settings');
const dl = p.waitForEvent('download'); await p.click('[data-act="export"]'); const file = await (await dl).path();
await p.click('[data-act="reset"]'); assert.equal(Object.keys((await st()).cards).length, Object.keys(before.cards).length, 'one click does not reset');
await p.click('[data-act="reset"]'); await p.waitForTimeout(100);
assert.equal(Object.keys((await st()).cards).length, 0);
await p.goto(url + '#/settings'); await p.setInputFiles('#imp', file); await p.waitForTimeout(300);
s = await st(); assert.equal(Object.keys(s.cards).length, Object.keys(before.cards).length); assert.equal(s.quizzes.length, before.quizzes.length);
await p.setInputFiles('#imp', { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{"cards": []}') }); await p.waitForTimeout(200);
assert.equal(Object.keys((await st()).cards).length, Object.keys(before.cards).length, 'bad import changes nothing');

// ---- phone size ----
await p.setViewportSize({ width: 390, height: 844 });
await p.click('[data-act="theme"][data-arg="dark"]');
await p.goto(url + '#/'); await p.waitForTimeout(200); await shot('21-phone-home');
await p.goto(url + '#/quiz'); await p.click('[data-act="q-kind"][data-arg="flag"]'); await p.click('[data-act="quick"][data-arg="10"]'); await p.waitForSelector('.flags-grid');
await shot('22-phone-quiz'); await answerOne(true); await shot('22b-phone-quiz-wrong');
await p.goto(url + '#/browse/area'); await p.waitForTimeout(200); await shot('23-phone-browse');

assert.deepEqual(errs, []);
console.log('e2e passed');
await b.close();
