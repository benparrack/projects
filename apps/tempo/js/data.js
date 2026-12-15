// Data files and the small bits of maths shared by several pages: puzzle set, opening names, ratings, spaced repetition.
import { Chess } from '../vendor/chess.js';

let puzzles = null, openings = null;
export async function getPuzzles() {
  if (!puzzles) {
    const raw = await (await fetch('data/puzzles.json')).json();
    puzzles = raw.map(([id, fen, moves, rating, themes]) => ({ id, fen, moves: moves.split(' '), rating, themes: themes ? themes.split(' ') : [] }));
  }
  return puzzles;
}
export async function getOpenings() {
  return openings ||= await (await fetch('data/openings.json')).json();
}
const key = fen => fen.split(' ').slice(0, 4).join(' ');
// The name of the deepest named position reached in a list of FENs (positions after each move).
export function openingOf(fens, book) {
  let found = null, ply = 0;
  fens.forEach((f, i) => { const o = book[key(f)]; if (o) { found = o; ply = i + 1; } });
  return found ? { eco: found[0], name: found[1], ply } : null;
}
export const inBook = (fen, book) => !!book[key(fen)];

// ---------- puzzle themes, in plain words ----------
export const THEMES = {
  fork: 'Fork', pin: 'Pin', skewer: 'Skewer', discoveredAttack: 'Discovered attack', discoveredCheck: 'Discovered check', doubleCheck: 'Double check',
  deflection: 'Deflection', attraction: 'Attraction', capturingDefender: 'Remove the defender', intermezzo: 'In-between move', clearance: 'Clearance',
  interference: 'Interference', xRayAttack: 'X-ray', trappedPiece: 'Trapped piece', hangingPiece: 'Hanging piece', quietMove: 'Quiet move',
  defensiveMove: 'Defensive move', sacrifice: 'Sacrifice', zugzwang: 'Zugzwang', advancedPawn: 'Advanced pawn', promotion: 'Promotion',
  underPromotion: 'Underpromotion', enPassant: 'En passant', castling: 'Castling', exposedKing: 'Exposed king', kingsideAttack: 'Kingside attack',
  queensideAttack: 'Queenside attack', attackingF2F7: 'Attacking f2/f7', collinearMove: 'Collinear move',
  mate: 'Checkmate', mateIn1: 'Mate in 1', mateIn2: 'Mate in 2', mateIn3: 'Mate in 3', mateIn4: 'Mate in 4', mateIn5: 'Mate in 5+',
  backRankMate: 'Back-rank mate', smotheredMate: 'Smothered mate', anastasiaMate: 'Anastasia\'s mate', arabianMate: 'Arabian mate', bodenMate: 'Boden\'s mate',
  hookMate: 'Hook mate', dovetailMate: 'Dovetail mate', doubleBishopMate: 'Double bishop mate', operaMate: 'Opera mate', pillsburysMate: 'Pillsbury\'s mate',
  epauletteMate: 'Epaulette mate', cornerMate: 'Corner mate', vukovicMate: 'Vukovic mate', morphysMate: 'Morphy\'s mate', swallowstailMate: 'Swallow\'s tail mate',
  blindSwineMate: 'Blind swine mate', killBoxMate: 'Kill box mate', triangleMate: 'Triangle mate', balestraMate: 'Balestra mate',
  opening: 'Opening', middlegame: 'Middlegame', endgame: 'Endgame', pawnEndgame: 'Pawn endgame', rookEndgame: 'Rook endgame', bishopEndgame: 'Bishop endgame',
  knightEndgame: 'Knight endgame', queenEndgame: 'Queen endgame', queenRookEndgame: 'Queen and rook endgame',
  crushing: 'Crushing', advantage: 'Advantage', equality: 'Equality',
};
export const THEME_GROUPS = [
  ['Motifs', ['fork', 'pin', 'skewer', 'discoveredAttack', 'discoveredCheck', 'doubleCheck', 'deflection', 'attraction', 'capturingDefender', 'intermezzo', 'clearance', 'interference', 'xRayAttack', 'trappedPiece', 'hangingPiece', 'sacrifice']],
  ['Harder ideas', ['quietMove', 'defensiveMove', 'zugzwang', 'advancedPawn', 'promotion', 'underPromotion', 'enPassant', 'collinearMove', 'castling']],
  ['Attack', ['kingsideAttack', 'queensideAttack', 'exposedKing', 'attackingF2F7']],
  ['Mates', ['mateIn1', 'mateIn2', 'mateIn3', 'mateIn4', 'mateIn5', 'backRankMate', 'smotheredMate', 'anastasiaMate', 'arabianMate', 'bodenMate', 'hookMate', 'dovetailMate', 'doubleBishopMate', 'operaMate', 'pillsburysMate', 'epauletteMate', 'cornerMate', 'vukovicMate', 'morphysMate', 'swallowstailMate', 'blindSwineMate', 'killBoxMate', 'triangleMate', 'balestraMate']],
  ['Phase', ['opening', 'middlegame', 'endgame', 'pawnEndgame', 'rookEndgame', 'bishopEndgame', 'knightEndgame', 'queenEndgame', 'queenRookEndgame']],
];
export const themeName = t => THEMES[t] || t.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());

// ---------- Glicko-2, one result at a time ----------
const Q = 173.7178;
export function glicko(player, oppRating, score, oppRd = 80) {
  const mu = (player.rating - 1500) / Q, phi = player.rd / Q, sigma = player.vol;
  const muJ = (oppRating - 1500) / Q, phiJ = oppRd / Q;
  const g = 1 / Math.sqrt(1 + 3 * phiJ * phiJ / (Math.PI * Math.PI));
  const E = 1 / (1 + Math.exp(-g * (mu - muJ)));
  const v = 1 / (g * g * E * (1 - E));
  const delta = v * g * (score - E);
  // Volatility (Illinois algorithm)
  const tau = 0.5, a = Math.log(sigma * sigma);
  const f = x => { const ex = Math.exp(x); return ex * (delta * delta - phi * phi - v - ex) / (2 * Math.pow(phi * phi + v + ex, 2)) - (x - a) / (tau * tau); };
  let A = a, B;
  if (delta * delta > phi * phi + v) B = Math.log(delta * delta - phi * phi - v);
  else { let k = 1; while (f(a - k * tau) < 0) k++; B = a - k * tau; }
  let fA = f(A), fB = f(B);
  for (let i = 0; i < 60 && Math.abs(B - A) > 1e-6; i++) {
    const C = A + (A - B) * fA / (fB - fA), fC = f(C);
    if (fC * fB <= 0) { A = B; fA = fB; } else fA /= 2;
    B = C; fB = fC;
  }
  const vol = Math.exp(A / 2);
  const phiStar = Math.sqrt(phi * phi + vol * vol);
  const phiNew = 1 / Math.sqrt(1 / (phiStar * phiStar) + 1 / v);
  const muNew = mu + phiNew * phiNew * g * (score - E);
  // Floor the deviation so the rating keeps moving as you improve.
  return { rating: Math.max(100, 1500 + Q * muNew), rd: Math.max(45, Math.min(350, Q * phiNew)), vol: Math.min(0.1, vol) };
}

// ---------- spaced repetition ----------
export const INTERVALS = [0, 1, 3, 7, 16, 35, 90]; // days, by box
const DAY = 864e5;
export function grade(card, ok, now = Date.now()) {
  card.n = (card.n || 0) + 1;
  if (ok) { card.ok = (card.ok || 0) + 1; card.box = Math.min(INTERVALS.length - 1, (card.box || 0) + 1); card.due = now + INTERVALS[card.box] * DAY - 3600e3; }
  else { card.box = 1; card.due = now + 10 * 60e3; } // a miss comes back in ten minutes, then climbs again
  card.last = now;
  return card;
}
export const isDue = (card, now = Date.now()) => !card.due || card.due <= now;
export const mastered = card => (card?.box || 0) >= 4;

// ---------- lines from a move list ----------
export function fensOf(startFen, sans) {
  const c = new Chess(startFen);
  return sans.map(s => { c.move(s); return c.fen(); });
}
