// Pure logic: spaced repetition, answer matching, lessons, question building. No DOM.
(function () {
  const D = window.FLAGDATA;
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

  function dueCodes(cards, now) {
    return Object.keys(cards).filter(c => D.BY_CODE[c] && isDue(cards[c], now))
      .sort((a, b) => cards[a].box - cards[b].box || cards[a].due - cards[b].due);
  }

  // Flags missed recently (a miss in the last 5 answers), worst first.
  function weakest(cards, n) {
    return Object.keys(cards).filter(c => D.BY_CODE[c] && cards[c].seen && (cards[c].box === 1 || cards[c].hist.slice(-5).includes('0')))
      .sort((a, b) => strength(cards[a]) - strength(cards[b]) || (cards[b].seen - cards[b].right) - (cards[a].seen - cards[a].right))
      .slice(0, n);
  }

  // ---- answer matching ----
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/\bst\b\.?/g, 'saint').replace(/^the\s+/, '')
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

  const NAMES = D.COUNTRIES.flatMap(c => [c.name, ...c.aliases].map(n => [norm(n), c.code]));

  // Typed answer is right if it's the country (or an alias), allowing small typos,
  // but never when it is closer to some other country ("Austria" for Australia).
  function matches(input, code) {
    const q = norm(input);
    if (!q) return false;
    let best = null, bestD = Infinity;
    for (const [n, c] of NAMES) {
      const d = lev(q, n);
      if (d < bestD || (d === bestD && c === code)) { best = c; bestD = d; }
    }
    const tol = q.length >= 9 ? 2 : q.length >= 5 ? 1 : 0;
    return best === code && bestD <= tol;
  }

  // ---- questions ----
  function shuffle(a, rnd = Math.random) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Wrong options that make you think: up to two look-alikes, then same subregion, continent, world.
  function distractors(code, n, rnd = Math.random) {
    const c = D.BY_CODE[code];
    const out = [];
    const add = list => { for (const x of list) if (out.length < n && x !== code && !out.includes(x)) out.push(x); };
    add(shuffle(D.LOOKS[code] || [], rnd).slice(0, 2));
    add(shuffle(D.COUNTRIES.filter(o => o.subregion === c.subregion).map(o => o.code), rnd));
    add(shuffle(D.COUNTRIES.filter(o => o.continent === c.continent).map(o => o.code), rnd));
    add(shuffle(D.COUNTRIES.map(o => o.code), rnd));
    return out;
  }

  // kind: 'name' (see flag, pick name), 'flag' (see name, pick flag), 'type' (see flag, type name), 'mixed'
  function buildQuiz(codes, kind, length, rnd = Math.random) {
    const picked = shuffle(codes, rnd).slice(0, Math.min(length || codes.length, codes.length));
    // mixed: an even share of each kind, in random order
    const kinds = kind === 'mixed' ? shuffle(picked.map((_, i) => ['name', 'flag', 'type'][i % 3]), rnd) : null;
    return picked.map((code, i) => {
      const k = kinds ? kinds[i] : kind;
      return { code, kind: k, choices: k === 'type' ? null : shuffle([code, ...distractors(code, 3, rnd)], rnd) };
    });
  }

  // ---- lessons: each subregion split into even chunks of at most 7 flags ----
  const LESSONS = [];
  for (const s of D.SUBREGIONS) {
    const codes = D.COUNTRIES.filter(c => c.subregion === s.id).map(c => c.code);
    const parts = Math.ceil(codes.length / 7);
    for (let p = 0, start = 0; p < parts; p++) {
      const size = Math.ceil((codes.length - start) / (parts - p));
      LESSONS.push({ id: `${s.id}${p + 1}`, subregion: s.id, continent: s.continent,
        title: parts > 1 ? `${s.name} ${p + 1}` : s.name, codes: codes.slice(start, start + size) });
      start += size;
    }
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

  window.Logic = { DAY, INTERVALS, LEVELS, blank, record, level, strength, isDue, dueCodes, weakest,
    norm, lev, matches, shuffle, distractors, buildQuiz, LESSONS, dayKey, streak };
})();
