// Builds data/openings.json (position -> [eco, name]) from lichess-org/chess-openings (CC0).
// Run: node tools/build_openings.mjs a.tsv b.tsv c.tsv d.tsv e.tsv > data/openings.json
import { readFileSync } from 'fs';
import { Chess } from '../vendor/chess.js';
const out = {};
for (const f of process.argv.slice(2)) {
  for (const line of readFileSync(f, 'utf8').trim().split('\n').slice(1)) {
    const [eco, name, pgn] = line.split('\t');
    const c = new Chess();
    for (const san of pgn.replace(/\d+\.\s*/g, '').split(/\s+/).filter(Boolean)) c.move(san);
    const key = c.fen().split(' ').slice(0, 4).join(' ');
    // Several lines can reach one position: keep the shortest (most general) name.
    if (!out[key] || name.length < out[key][1].length) out[key] = [eco, name];
  }
}
process.stdout.write(JSON.stringify(out));
console.error(Object.keys(out).length, 'positions');
