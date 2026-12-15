// Engine checks on the content, run in a real browser with the app's own Stockfish.
// Run: python3 server.py (PORT=5291 TEMPO_DATA=/tmp/x), then node e2e-content.mjs
// Opening lines and structures must end in playable positions; endgame drills must be the win or draw they claim.
import { firefox } from '/home/ben/.npm/_npx/86170c4cd1c5da32/node_modules/playwright-core/index.mjs';
const url = process.env.URL || 'http://127.0.0.1:5291/';
const b = await firefox.launch({ env: { ...process.env, MOZ_DISABLE_CONTENT_SANDBOX: '1' } });
const p = await (await b.newContext()).newPage();
p.on('pageerror', e => console.log('PAGE', e.message));
await p.goto(url + '#/settings'); await p.waitForTimeout(800);
const out = await p.evaluate(async () => {
  const { engine, scoreCp, fmtScore } = await import('/js/engine.js');
  const { Chess, mirrorFen } = await import('/js/board.js');
  const { COURSES, parseLine } = await import('/content/repertoire.js');
  const { STRUCTURES } = await import('/content/structures.js');
  const { DRILLS } = await import('/content/endgames.js');
  const res = [];
  const ev = async (fen, depth) => { const r = await engine('main').analyse(fen, { depth }).promise; return r.lines[0]; };
  for (const c of COURSES) for (const l of c.lines) {
    const ch = new Chess(); parseLine(l.moves).forEach(s => ch.move(s.san));
    const e = await ev(ch.fen(), 16);
    const you = (c.side === 'w' ? 1 : -1) * scoreCp(e);
    res.push({ kind: 'line', id: l.id, trap: !!l.trap, you, s: fmtScore(e), bad: l.trap ? false : you < -90 });
  }
  for (const s of STRUCTURES) {
    const ch = new Chess(); s.moves.split(' ').forEach(m => ch.move(m));
    const e = await ev(ch.fen(), 16);
    res.push({ kind: 'structure', id: s.id, s: fmtScore(e), bad: Math.abs(scoreCp(e)) > 150 });
  }
  for (const d of DRILLS) {
    for (const fen of [d.fen, mirrorFen(d.fen)]) {
      const e = await ev(fen, 24);
      const side = fen.split(' ')[1] === 'w' ? 1 : -1, you = side * scoreCp(e);
      const bare = d.group === 'mates'; // engine numbers for bare-king mates without tablebases are only roughly right
      const bad = d.goal === 'draw' ? Math.abs(you) > 120 : you < (bare ? 150 : 350);
      res.push({ kind: 'drill', id: d.id + (fen === d.fen ? '' : ' (mirror)'), goal: d.goal, s: fmtScore(e), you, bad });
    }
  }
  return res;
});
for (const r of out) console.log(`${r.bad ? 'BAD ' : 'ok  '} ${r.kind.padEnd(9)} ${r.id.padEnd(30)} ${r.s}${r.trap ? ' (trap)' : ''}`);
const bad = out.filter(r => r.bad);
console.log(bad.length ? `${bad.length} problems` : 'all content checks passed');
await b.close();
process.exit(bad.length ? 1 : 0);
