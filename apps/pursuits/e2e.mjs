import { firefox } from '/home/ben/.npm/_npx/86170c4cd1c5da32/node_modules/playwright-core/index.mjs';
import assert from 'assert';
import { spawn } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
// Run: node e2e.mjs [screenshot-dir]. Starts its own server on port 5290 with a throwaway data folder and a fake
// app launcher, so nothing real is touched or opened.
const shots = process.argv[2], PORT = 5290, url = `http://127.0.0.1:${PORT}/`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pursuits-e2e-')), data = path.join(tmp, 'data'), apps = path.join(tmp, 'apps'), opened = path.join(tmp, 'opened');
fs.mkdirSync(apps);
fs.writeFileSync(path.join(apps, 'flags.desktop'), `[Desktop Entry]\nExec=/bin/sh -c 'echo "atlas $APP_PATH" >> ${opened}' %U\n`);
fs.writeFileSync(path.join(apps, 'skills.desktop'), `[Desktop Entry]\nExec=/bin/sh -c 'echo "skills $APP_PATH" >> ${opened}'\n`);
const srv = spawn('python3', ['server.py'], { cwd: path.dirname(new URL(import.meta.url).pathname), env: { ...process.env, PORT, PURSUITS_DATA: data, PURSUITS_APPS: apps }, stdio: 'inherit' });
await new Promise(r => setTimeout(r, 600));
const stateFile = () => JSON.parse(fs.readFileSync(path.join(data, 'state.json'), 'utf8'));

const b = await firefox.launch({ env: { ...process.env, MOZ_DISABLE_CONTENT_SANDBOX: '1' } });
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && !/skills-data/.test(m.text()) && errs.push(m.text()));
const shot = async (n, full = true) => shots && (await p.waitForTimeout(300), p.screenshot({ path: `${shots}/${n}.png`, fullPage: full }));
const st = () => p.evaluate(() => JSON.parse(JSON.stringify(pursuits.state())));
const settle = async () => { await p.evaluate(() => pursuits.flush()); await p.waitForTimeout(450); };
try {
  // ---- first run: the seed list is saved to the server ----
  await p.goto(url); await p.waitForSelector('.card');
  await settle();
  let s = stateFile();
  assert(s.goals.length >= 20 && s.rev >= 1, 'seed saved');
  assert.equal(s.today.d, await p.evaluate(() => PursuitsLogic.dayKey()));
  const picks = s.today.picks;
  assert(picks.length >= 3 && picks.includes('internship'), 'internship has a deadline this week');
  await shot('01-today');

  // ---- done, with a note and the next step; survives a reload ----
  const first = picks.find(id => id !== 'internship');
  await p.click(`[data-act="done"][data-arg="${first}"]`);
  await p.fill(`[data-field="note"][data-id="${first}"]`, 'Went well');
  await p.fill(`[data-field="next"][data-id="${first}"]`, 'Do it again, harder');
  await settle(); await shot('02-done');
  await p.reload(); await p.waitForSelector('.card.done');
  s = await st();
  const g1 = s.goals.find(g => g.id === first);
  assert.equal(g1.log.at(-1).note, 'Went well'); assert.equal(g1.next, 'Do it again, harder');
  assert.equal(await p.textContent('.figures div:first-child dd'), `1/${picks.length}`);
  // undo
  await p.click(`[data-act="undo"][data-arg="${first}"]`); await settle();
  assert.equal(stateFile().goals.find(g => g.id === first).log.length, 0);

  // ---- swap ----
  const swapOut = picks.find(id => !['internship', first].includes(id));
  await p.click(`[data-act="swap"][data-arg="${swapOut}"]`); await settle();
  s = stateFile();
  assert(!s.today.picks.includes(swapOut) && s.today.skip.includes(swapOut), 'swapped out and remembered');
  assert.equal(s.today.picks.length, picks.length);

  // ---- opening another app passes the deep link on ----
  await p.goto(url + '#/goal/greek'); await p.waitForSelector('.title-input');
  await p.click('[data-act="open"]'); await p.waitForTimeout(500);
  assert.match(fs.readFileSync(opened, 'utf8'), /atlas #\/deck\/greek/);
  // forbidden from other sites, and unknown apps refused
  const evil = await fetch(url + 'api/launch', { method: 'POST', headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' }, body: '{"app":"atlas"}' });
  assert.equal(evil.status, 403);
  const put = await fetch(url + 'api/state', { method: 'PUT', headers: { Origin: 'https://evil.example' }, body: '{}' });
  assert.equal(put.status, 403);
  const bad = await p.evaluate(async () => (await fetch('/api/launch', { method: 'POST', body: JSON.stringify({ app: 'rm' }) })).status);
  assert.equal(bad, 400);
  const badPath = await p.evaluate(async () => (await fetch('/api/launch', { method: 'POST', body: JSON.stringify({ app: 'atlas', path: '#/x; rm -rf ~' }) })).status);
  assert.equal(badPath, 400);

  // ---- goal page: edit, steps, sessions ----
  await p.goto(url + '#/goal/guitar'); await p.waitForSelector('.title-input');
  await p.fill('.title-input', 'Guitar, properly');
  await p.fill('[data-g="next"]', 'Practise G to C changes for ten minutes');
  await p.selectOption('[data-g="every"]', '1');
  await p.fill('#new-step', 'Learn Wonderwall'); await p.press('#new-step', 'Enter');
  await p.click('.steps li:first-child .check');
  await p.fill('#log-day', await p.evaluate(() => PursuitsLogic.addDays(PursuitsLogic.dayKey(), -2)));
  await p.fill('#log-note', 'First chords'); await p.click('#add-log button');
  await settle(); await shot('03-goal');
  let gg = stateFile().goals.find(g => g.id === 'guitar');
  assert.equal(gg.title, 'Guitar, properly'); assert.equal(gg.every, 1); assert.equal(gg.steps.at(-1).t, 'Learn Wonderwall');
  assert(gg.steps[0].done); assert.equal(gg.log.length, 1); assert.equal(gg.log[0].note, 'First chords');
  await p.click('[data-act="status"][data-arg="later"]'); await settle();
  assert.equal(stateFile().goals.find(g => g.id === 'guitar').status, 'later');

  // ---- goals list, filters, a new goal, delete it ----
  await p.goto(url + '#/goals'); await p.waitForSelector('.row'); await shot('04-goals');
  await p.click('[data-act="filter"][data-arg="later"]');
  assert(await p.locator('.row', { hasText: 'Guitar, properly' }).count() === 1);
  await p.click('[data-act="new-goal"]'); await p.waitForSelector('.title-input');
  await p.fill('.title-input', 'Learn to juggle'); await settle();
  const newId = (await st()).goals.at(-1).id;
  assert.equal(stateFile().goals.at(-1).title, 'Learn to juggle');
  await p.click('[data-act="del-goal"]'); await p.click('[data-act="del-goal"]'); await settle();
  assert(!stateFile().goals.some(g => g.id === newId), 'deleted after two clicks');

  // ---- review ----
  await p.goto(url + '#/review'); await p.waitForSelector('[data-r="moved"]');
  await p.fill('[data-r="moved"]', 'Two climbing sessions');
  await p.fill('[data-r="focus"]', 'Email David');
  await p.fill('[data-next="climbing"]', 'Project the blue in the cave');
  await settle(); await shot('05-review');
  s = stateFile();
  assert.equal(s.reviews[0].moved, 'Two climbing sessions'); assert.equal(s.goals.find(g => g.id === 'climbing').next, 'Project the blue in the cave');

  // ---- another window saves first: this one takes that version instead of overwriting it ----
  const cur = stateFile();
  cur.goals.find(g => g.id === 'chess').next = 'Changed elsewhere';
  const r = await p.evaluate(async body => (await fetch('/api/state', { method: 'PUT', body })).status, JSON.stringify(cur));
  assert.equal(r, 200);
  await p.fill('[data-next="history"]', 'Stale edit'); await settle();
  s = stateFile();
  assert.equal(s.goals.find(g => g.id === 'chess').next, 'Changed elsewhere', 'other window kept');
  assert.equal((await st()).goals.find(g => g.id === 'chess').next, 'Changed elsewhere', 'this window took it');
  assert.equal(fs.readdirSync(path.join(data, 'backups')).length, 1, 'daily backup made');

  // ---- phone ----
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto(url); await p.waitForSelector('.card'); await shot('06-phone');
  await p.goto(url + '#/goals'); await shot('07-phone-goals');
  assert.deepEqual(errs, []);
  console.log('e2e passed');
} finally {
  await b.close(); srv.kill();
}
