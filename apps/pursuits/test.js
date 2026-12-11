// Run: node test.js. Checks the seed list, rhythm maths, what Today picks, swaps, week stats, streaks and loading saved state.
const assert = require('assert');
require('./seed.js'); require('./logic.js');
const L = PursuitsLogic, SEED = PURSUITS_SEED;

// seed
const ids = SEED.GOALS.map(g => g.id);
assert.equal(new Set(ids).size, ids.length, 'unique ids');
for (const g of SEED.GOALS) {
  assert(SEED.AREAS.some(a => a.id === g.area), g.id);
  assert(['move', 'study', 'make', 'admin'].includes(g.kind), g.id);
  assert(L.RHYTHMS.some(r => r[0] === g.every), g.id);
  assert(g.next, g.id);
}
assert.deepEqual(L.clean(null, SEED).goals, SEED.GOALS, 'a fresh start is the seed list');

// days
assert.equal(L.addDays('2026-03-28', 2), '2026-03-30'); // across a DST change
assert.equal(L.between('2026-12-01', '2026-12-11'), 10);
assert.equal(L.weekStart('2026-12-13'), '2026-12-07'); // Sunday belongs to the week starting Monday
assert.equal(L.weekStart('2026-12-07'), '2026-12-07');

// rhythm pressure
const mk = (id, kind, every, log = [], extra = {}) => ({ id, area: 'mind', kind, every, title: id, next: 'x', why: '', due: '', status: 'active', tool: null, skill: '', steps: [], log: log.map(d => ({ d, note: '' })), ...extra });
const T = '2026-12-11';
assert.equal(L.pressure(mk('a', 'move', 2, ['2026-12-09']), T), 1);
assert.equal(L.pressure(mk('a', 'move', 7, ['2026-12-10']), T), 1 / 7);
assert.equal(L.pressure(mk('a', 'move', 0), T), 0);

// today: one of each kind, the most overdue, plus close deadlines first
const goals = [
  mk('m1', 'move', 7, ['2026-12-10']), mk('m2', 'move', 2, ['2026-12-05']),
  mk('s1', 'study', 1, ['2026-12-10']), mk('s2', 'study', 1),
  mk('k1', 'make', 3.5, ['2026-12-01']),
  mk('e1', 'admin', 0, [], { due: '2026-12-13' }), mk('e2', 'admin', 0, [], { due: '2026-12-30' }),
  mk('e3', 'admin', 7, ['2026-11-20']),
  mk('z', 'make', 1, [], { status: 'later' }),
];
let picks = L.pickToday(goals, T);
assert.deepEqual(picks, ['e1', 'm2', 's2', 'k1', 'e3']);
assert.deepEqual(L.pickToday(goals, T), picks, 'same picks on reload');
// swap keeps the kind when it can
assert.deepEqual(L.swapPick(goals, T, picks, [], 'm2'), ['e1', 'm1', 's2', 'k1', 'e3']);
// nothing of that kind left: take the neediest other goal, or drop the slot
assert.deepEqual(L.swapPick(goals, T, picks, ['m1'], 'm2'), ['e1', 's1', 's2', 'k1', 'e3']);
assert.deepEqual(L.swapPick([mk('only', 'move', 1)], T, ['only'], [], 'only'), []);
// a skipped goal stays out
assert(!L.pickToday(goals, T, ['m2']).includes('m2'));

// week and streak
const w = L.week([mk('a', 'move', 3.5, ['2026-12-07', '2026-12-09', '2026-12-06'])], T);
assert.deepEqual(w.rows, [{ id: 'a', done: 2, target: 2 }]);
assert.equal(w.days[0], '2026-12-07'); assert.equal(w.days[6], '2026-12-13');
assert.equal(L.streak([mk('a', 'move', 1, ['2026-12-09', '2026-12-10'])], T), 2, 'yesterday still counts before today is done');
assert.equal(L.streak([mk('a', 'move', 1, ['2026-12-09', '2026-12-10']), mk('b', 'move', 1, ['2026-12-11'])], T), 3);
assert.equal(L.streak([mk('a', 'move', 1, ['2026-12-08'])], T), 0);

// loading: bad goals are dropped one by one, never the whole file
const loaded = L.clean({ rev: 4, goals: [mk('ok', 'move', 1, ['2026-12-01']), { id: 'bad' }, null,
  { ...mk('weird', 'nope', -3), log: [{ d: 'yesterday' }, { d: '2026-12-02', note: 5 }], due: 'soon', status: 'x', steps: [{ t: 'a', done: 'never' }, 4] }],
  reviews: [{ d: '2026-12-07', moved: 'a lot' }, { d: 'x' }], today: { d: T, picks: ['ok', 3] } }, SEED);
assert.equal(loaded.rev, 4);
assert.deepEqual(loaded.goals.map(g => g.id), ['ok', 'weird']);
const weird = loaded.goals[1];
assert.equal(weird.kind, 'study'); assert.equal(weird.every, 0); assert.equal(weird.due, ''); assert.equal(weird.status, 'active');
assert.deepEqual(weird.log, [{ d: '2026-12-02', note: '' }]); assert.deepEqual(weird.steps, [{ t: 'a', done: '' }]);
assert.deepEqual(loaded.reviews.map(r => r.d), ['2026-12-07']);
assert.deepEqual(loaded.today.picks, ['ok']);
assert.deepEqual(L.clean(loaded, SEED), loaded, 'cleaning is stable');
console.log('all tests passed');
