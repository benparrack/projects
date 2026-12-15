// Stockfish 19 (lite, single-threaded WASM) in a Web Worker, with a job queue.
// Scores are always from White's point of view: { cp } or { mate } (positive = White mates).

const WORKER = new URL('../vendor/stockfish-19-lite-single.js', import.meta.url);

export class Engine {
  constructor(name) {
    this.name = name;
    this.w = new Worker(WORKER);
    this.subs = new Set();
    this.w.onmessage = e => { const l = String(e.data); for (const f of [...this.subs]) f(l); };
    this.w.onerror = e => console.error('engine', e.message);
    this.chain = this.cmdWait(['uci', 'setoption name Hash value 32', 'isready'], 'readyok');
  }
  send(c) { this.w.postMessage(c); }
  cmdWait(cmds, token) {
    return new Promise(res => {
      const f = l => { if (l.startsWith(token)) { this.subs.delete(f); res(); } };
      this.subs.add(f);
      cmds.forEach(c => this.send(c));
    });
  }
  // analyse(fen, { depth, movetime, multipv, onInfo }) -> job { promise, cancel() }; promise -> { best, lines } or null if cancelled
  analyse(fen, { depth = 14, movetime = 0, nodes = 0, multipv = 1, onInfo = null, infinite = false } = {}) {
    const job = { cancelled: false, running: false };
    const black = fen.split(' ')[1] === 'b';
    job.promise = this.chain.then(() => job.cancelled ? null : new Promise(res => {
      job.running = true;
      const lines = [];
      let lastEmit = 0;
      const f = l => {
        if (l.startsWith('info') && l.includes(' pv ') && !l.includes('bound')) {
          const line = parseInfo(l, black);
          if (!line) return;
          lines[line.multipv - 1] = line;
          if (onInfo && (Date.now() - lastEmit > 120 || line.depth >= depth)) { lastEmit = Date.now(); onInfo(lines.filter(Boolean)); }
        } else if (l.startsWith('bestmove')) {
          this.subs.delete(f);
          job.running = false;
          const best = l.split(' ')[1];
          res(job.cancelled && !lines.length ? null : { best: best === '(none)' ? null : best, lines: lines.filter(Boolean) });
        }
      };
      this.subs.add(f);
      this.send('stop');
      this.send(`setoption name MultiPV value ${multipv}`);
      this.send(`position fen ${fen}`);
      this.send(infinite ? 'go infinite' : movetime ? `go movetime ${movetime}` : nodes ? `go nodes ${nodes}` : `go depth ${depth}`);
    }));
    this.chain = job.promise.catch(() => null);
    job.cancel = () => { if (job.cancelled) return; job.cancelled = true; if (job.running) this.send('stop'); };
    return job;
  }
  newGame() { this.chain = this.chain.then(() => this.cmdWait(['ucinewgame', 'isready'], 'readyok')); return this.chain; }
}

function parseInfo(l, black) {
  const t = l.split(' ');
  const get = k => { const i = t.indexOf(k); return i < 0 ? null : t[i + 1]; };
  const pvi = t.indexOf('pv');
  const sc = t.indexOf('score');
  if (sc < 0 || pvi < 0) return null;
  const kind = t[sc + 1], v = +t[sc + 2];
  const sign = black ? -1 : 1;
  return {
    depth: +get('depth'), multipv: +(get('multipv') || 1), nodes: +(get('nodes') || 0),
    cp: kind === 'cp' ? v * sign : null, mate: kind === 'mate' ? v * sign : null,
    pv: t.slice(pvi + 1),
  };
}

const pool = {};
// Shared engines: 'main' for bots, puzzles and drills; 'live' for the analysis board; 'review' for full-game reviews.
export const engine = name => (pool[name] ||= new Engine(name));

// ---------- scores ----------
// A single comparable number (centipawns, White POV). Mates map to ±(10000 - distance).
export const scoreCp = s => s == null ? 0 : s.mate != null ? (s.mate > 0 ? 10000 - s.mate * 10 : s.mate < 0 ? -10000 - s.mate * 10 : 0) : s.cp;
// Lichess's win-probability model, 0-100 for White.
export const winPct = cp => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * Math.max(-1500, Math.min(1500, cp)))) - 1);
export const fmtScore = s => {
  if (!s) return '';
  if (s.mate != null) return s.mate === 0 ? '#' : `${s.mate > 0 ? '' : '-'}M${Math.abs(s.mate)}`;
  const v = s.cp / 100;
  return `${v > 0 ? '+' : ''}${v.toFixed(Math.abs(v) >= 10 ? 0 : 1)}`;
};
// Accuracy of one move from the mover's win% before and after (Lichess formula).
export const moveAccuracy = (before, after) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * Math.max(0, before - after)) - 3.1669));

// ---------- bot ----------
// Levels 1-10 play like people: they see a few candidate moves and sometimes pick a worse one.
// Each level: search depth, how many candidates, how forgiving the choice is (temperature, cp), chance of a random move.
export const LEVELS = [
  null,
  { elo: 400, depth: 3, k: 6, temp: 320, rand: 0.22, label: 'Newcomer' },
  { elo: 650, depth: 4, k: 6, temp: 220, rand: 0.12, label: 'Beginner' },
  { elo: 850, depth: 5, k: 5, temp: 160, rand: 0.07, label: 'Casual' },
  { elo: 1050, depth: 6, k: 5, temp: 110, rand: 0.04, label: 'Club novice' },
  { elo: 1250, depth: 7, k: 4, temp: 75, rand: 0.02, label: 'Improver' },
  { elo: 1450, depth: 8, k: 4, temp: 50, rand: 0.01, label: 'Club player' },
  { elo: 1650, depth: 10, k: 3, temp: 32, rand: 0, label: 'Strong club' },
  { elo: 1900, depth: 12, k: 3, temp: 18, rand: 0, label: 'Expert' },
  { elo: 2200, depth: 14, k: 2, temp: 8, rand: 0, label: 'Master' },
  { elo: 2700, depth: 18, k: 1, temp: 1, rand: 0, label: 'Full strength' },
];

// Pick the bot's move. Returns { uci, lines } (lines from the bot's search, White POV).
export async function botMove(fen, level, legalUcis) {
  const L = LEVELS[level] || LEVELS[5];
  if (L.rand && Math.random() < L.rand && legalUcis?.length) return { uci: legalUcis[Math.floor(Math.random() * legalUcis.length)], lines: [] };
  const r = await engine('main').analyse(fen, { depth: L.depth, multipv: L.k }).promise;
  if (!r || !r.lines.length) return { uci: r?.best || legalUcis?.[0], lines: [] };
  const side = fen.split(' ')[1] === 'w' ? 1 : -1;
  const sc = r.lines.map(l => side * scoreCp(l));
  const best = Math.max(...sc);
  // Never throw away a forced mate it has found, and never walk into one when something else is available.
  const w = sc.map(s => (best > 9000 && s < 9000 ? 0 : Math.exp((s - best) / L.temp)));
  let x = Math.random() * w.reduce((a, b) => a + b, 0), i = 0;
  while (i < w.length - 1 && (x -= w[i]) > 0) i++;
  return { uci: r.lines[i].pv[0], lines: r.lines };
}
