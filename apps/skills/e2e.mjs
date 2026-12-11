import { firefox } from '/home/ben/.npm/_npx/86170c4cd1c5da32/node_modules/playwright-core/index.mjs';
import assert from 'assert';
// Run: python3 -m http.server 5291 (in this folder), then node e2e.mjs [screenshot-dir]
const shots = process.argv[2], url = process.env.URL || 'http://127.0.0.1:5291/';
const b = await firefox.launch({ env: { ...process.env, MOZ_DISABLE_CONTENT_SANDBOX: '1' } });
const ctx = await b.newContext({ viewport: { width: 1320, height: 900 }, acceptDownloads: true });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const shot = async (n, full = true) => shots && (await p.waitForTimeout(300), p.screenshot({ path: `${shots}/${n}.png`, fullPage: full }));
const st = () => p.evaluate(() => JSON.parse(JSON.stringify(skillsApp.state())));

await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForSelector('.entry');
const total = await p.locator('.entry').count();
assert(total >= 64);
await shot('01-catalog');

// filter by category, search, sort
await p.click('[data-act="cat"][data-arg="music"]');
assert.equal(await p.locator('.entry').count(), await p.evaluate(() => SKILLS.filter(s => s.cat === 'music').length));
await p.click('[data-act="cat"][data-arg=""]');
await p.fill('#q', 'flip'); await p.waitForTimeout(100);
const names = await p.locator('.entry .nm').allTextContents();
assert(names.includes('Backflip') && names.includes('Front Flip'), names.join());
await p.fill('#q', 'zzzz'); assert(await p.locator('.empty').count());
await p.click('[data-act="clear"]'); assert.equal(await p.locator('.entry').count(), total);
await p.selectOption('#sort', 'quick'); await p.selectOption('#sort', 'name');

// the guide (deep link, as Pursuits opens it), status, milestones
await p.goto(url + '#/skill/backflip'); await p.waitForSelector('.g-head');
assert.match(await p.textContent('.g-head h1'), /Backflip/);
assert(await p.locator('.safety').count(), 'safety shown');
await shot('02-guide');
await p.click('[data-act="status"][data-arg="want"]');
assert.equal((await st()).skills.backflip.status, 'want');
await p.click('#stage-0 .ms li:nth-child(1) label');
await p.click('#stage-0 .ms li:nth-child(2) label');
let s = (await st()).skills.backflip;
assert.equal(s.status, 'learning', 'ticking starts it'); assert.equal(Object.keys(s.checks).length, 2);
assert.match(await p.textContent('.big'), /^2\s*\/\s*\d+/);
await p.fill('#notes', 'Trampoline park on Saturday'); await p.waitForTimeout(450);
assert.equal((await st()).skills.backflip.notes, 'Trampoline park on Saturday');
await shot('03-guide-progress');
// untick
await p.click('#stage-0 .ms li:nth-child(2) label');
assert.equal(Object.keys((await st()).skills.backflip.checks).length, 1);
// keyboard: space toggles a focused milestone
await p.focus('#stage-1 .ms li:nth-child(1) input'); await p.keyboard.press(' ');
assert(Object.keys((await st()).skills.backflip.checks).includes('1.0'));

// learn a whole skill
await p.goto(url + '#/skill/whistling'); await p.waitForSelector('.g-head');
const boxes = await p.locator('.ms label').count();
for (let i = 0; i < boxes; i++) await p.locator('.ms label').nth(i).click();
assert.equal((await st()).skills.whistling.status, 'learned');
assert.match(await p.textContent('#toast'), /every milestone done/);
await shot('04-learned', false);

// related link and pager
await p.locator('.related a').first().click(); await p.waitForTimeout(100);
assert(/#\/skill\//.test(p.url()) && !p.url().endsWith('whistling'));

// home shelves
await p.goto(url + '#/'); await p.waitForSelector('.shelf-card');
assert.match(await p.textContent('.shelf'), /Backflip/);
await p.selectOption('#show', 'learned'); assert.equal(await p.locator('.entry').count(), 1);
await p.selectOption('#show', 'all');
await shot('05-catalog-with-progress');

// clear progress (two clicks)
await p.goto(url + '#/skill/whistling'); await p.waitForSelector('.g-head');
await p.click('[data-act="reset"]'); await p.click('[data-act="reset"]');
assert(!(await st()).skills.whistling);

// export, wipe, import
const [dl] = await Promise.all([p.waitForEvent('download'), (await p.goto(url + '#/'), p.click('[data-act="export"]'))]);
const file = await dl.path();
await p.evaluate(() => { localStorage.setItem('skills.v1', '{"skills":{}}'); }); await p.reload(); await p.waitForSelector('.entry');
await p.setInputFiles('#imp', file); await p.waitForTimeout(300);
assert.equal((await st()).skills.backflip.notes, 'Trampoline park on Saturday');

// dark theme and phone
await p.click('[data-act="theme"]'); await p.click('[data-act="theme"]');
assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
await p.goto(url + '#/skill/backflip'); await p.waitForSelector('.g-head'); await shot('06-dark', false);
await p.setViewportSize({ width: 390, height: 844 });
await p.goto(url + '#/'); await shot('07-phone', false);
await p.goto(url + '#/skill/produce-a-beat'); await p.waitForSelector('.g-head'); await shot('08-phone-guide', false);

assert.deepEqual(errs, []);
await b.close();
console.log('e2e passed');
