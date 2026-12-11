// Run: node test.js. Checks every guide's data and the progress logic.
const assert = require('assert');
global.window = globalThis;
require('./skills.js'); require('./logic.js');
const L = SkillLogic, SK = SKILLS;

// data
const ids = new Set(SK.map(s => s.id));
assert.equal(ids.size, SK.length, 'unique ids');
assert(SK.length >= 64);
for (const s of SK) {
  assert(CATS[s.cat], s.id);
  for (const f of ['name', 'pitch', 'what', 'why', 'time', 'daily', 'session']) assert(typeof s[f] === 'string' && s[f].length > 3, `${s.id} ${f}`);
  assert(Number.isFinite(s.cost) && s.cost >= 0, s.id);
  assert.deepEqual(s.stages.map(x => x.name), ['First steps', 'Basics', 'Solid', 'Beyond'], s.id);
  for (const st of s.stages) { assert(st.goal && st.how.length >= 2 && st.checks.length >= 1, `${s.id} ${st.name}`); }
  const checks = s.stages.reduce((a, x) => a + x.checks.length, 0);
  assert(checks >= 8 && checks <= 16, `${s.id} has ${checks} milestones`);
  assert(s.mistakes.length >= 2 && s.tips.length >= 1 && s.res.length >= 2, s.id);
  for (const r of s.res) assert(/^[vwa]:/.test(r), `${s.id} resource ${r}`);
  for (const n of s.next) assert(ids.has(n), `${s.id} links to missing ${n}`);
  assert(!/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(JSON.stringify(s)), `${s.id} has an emoji`);
}
for (const id of ['backflip', 'front-flip', 'whistling', 'guitar-chords', 'produce-a-beat', 'clay-sculpting', 'sketchbook', 'neural-net-from-scratch', 'speed-chess', 'bouldering-technique'])
  assert(ids.has(id), `missing ${id}`);

// progress and status
const s = SK.find(x => x.id === 'backflip'), total = s.stages.reduce((a, x) => a + x.checks.length, 0);
let r = L.blank();
assert.deepEqual(L.progress(s, r), { done: 0, total, stage: 0, next: s.stages[0].checks[0], pct: 0 });
r = L.toggle(s, r, 0, 0, '2026-12-11');
assert.equal(r.status, 'learning', 'ticking starts it'); assert.equal(r.since, '2026-12-11'); assert.equal(r.checks['0.0'], '2026-12-11');
assert.equal(L.progress(s, r).next, s.stages[0].checks[1]);
r = L.toggle(s, r, 0, 0); assert(!r.checks['0.0'], 'untick');
// tick everything: learned; untick one: back to learning
s.stages.forEach((st, si) => st.checks.forEach((_, ci) => { r = L.toggle(s, r, si, ci, '2026-12-12'); }));
assert.equal(r.status, 'learned'); assert.equal(L.progress(s, r).stage, 4); assert.equal(L.progress(s, r).next, null);
r = L.toggle(s, r, 2, 0); assert.equal(r.status, 'learning'); assert.equal(L.progress(s, r).stage, 2);
// want stays want until something is ticked; clicking a status again clears it
let w = L.setStatus(L.blank(), 'want'); assert.equal(w.status, 'want');
assert.equal(L.setStatus(w, 'want').status, '');
assert.equal(L.toggle(s, w, 1, 0).status, 'learning');

// loading
const c = L.clean({ skills: { backflip: { status: 'learning', checks: { '0.0': '2026-12-01', '9.9': '2026-12-01', '0.1': 'x' }, notes: 'n' }, nope: { status: 'want' }, juggling: { status: 'bogus' } }, settings: { theme: 'dark' } }, SK);
assert.deepEqual(Object.keys(c.skills), ['backflip']); assert.deepEqual(c.skills.backflip.checks, { '0.0': '2026-12-01' });
assert.equal(c.settings.theme, 'dark');
assert.deepEqual(L.clean(c, SK), c, 'stable');
assert.deepEqual(L.clean('garbage', SK), { v: 1, skills: {}, settings: { theme: '' } });
console.log('all tests passed');
