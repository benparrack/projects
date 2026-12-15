// Endgame drills, played against Stockfish at full strength.
// goal: 'mate' (checkmate), 'promote' (make a queen and stay winning), 'draw' (hold: reach a draw, or survive `hold` of your moves).
// par: your moves for three stars (win goals). random: a generator name for "new position" practice (see endgames view).
export const GROUPS = [
  { id: 'mates', name: 'Basic checkmates', blurb: 'The mates every player must be able to do quickly, with no thinking. Do them until they are automatic.' },
  { id: 'pawns', name: 'King and pawn endings', blurb: 'The foundation of all endgames: opposition, key squares, the square of the pawn, and breakthroughs.' },
  { id: 'rooks', name: 'Rook endings', blurb: 'The most common endings in real games. Lucena wins, Philidor draws: know both.' },
  { id: 'other', name: 'Queens, bishops and fortresses', blurb: 'Queen against a pawn on the seventh, the wrong bishop, and other must-know cases.' },
];

export const DRILLS = [
  {
    id: 'kqk', group: 'mates', name: 'Queen and king vs king', fen: '8/8/3k4/8/8/8/8/Q3K3 w - - 0 1', goal: 'mate', par: 10, random: 'kqk',
    lesson: 'Use the queen to shrink the king\'s box, staying a knight\'s move away from it. When the king is on the edge, bring your own king up and deliver mate. Watch out for stalemate: after every queen move, check the enemy king still has a square.',
    steps: ['Queen a knight\'s move from the king makes the box smaller each move.', 'Once the king is stuck on the edge, stop moving the queen and walk your king over.', 'Mate with the queen next to the king, protected by your king, or along the edge.'],
  },
  {
    id: 'krk', group: 'mates', name: 'Rook and king vs king', fen: '8/8/8/3k4/8/8/8/R3K3 w - - 0 1', goal: 'mate', par: 16, random: 'krk',
    lesson: 'The rook cuts the king off along a rank or file. Your king walks up to face the enemy king (opposition). When the kings face each other, the rook checks and pushes the king back one line. Repeat until mate on the edge.',
    steps: ['Cut the king off with the rook.', 'Bring your king opposite the enemy king.', 'Check from the side when the kings face each other.', 'Use a waiting rook move to get the timing right.'],
  },
  {
    id: 'krrk', group: 'mates', name: 'Two rooks: the ladder', fen: '8/8/8/3k4/8/8/8/R3K2R w - - 0 1', goal: 'mate', par: 8, random: 'krrk',
    lesson: 'The rooks take turns: one holds a line, the other checks on the next line. The king is pushed back one rank at a time. If the king attacks a rook, move it to the far side of the board.',
    steps: ['One rook guards a rank, the other checks on the next rank.', 'Keep the rooks far from the enemy king.', 'No need for your own king at all.'],
  },
  {
    id: 'kbbk', group: 'mates', name: 'Two bishops vs king', fen: '8/8/8/3k4/8/8/8/2B1KB2 w - - 0 1', goal: 'mate', par: 20, random: 'kbbk',
    lesson: 'Side by side, the bishops make a wall the king cannot cross. Push the king into a corner (any corner works), with your king helping. Mate comes with the bishops on neighbouring diagonals.',
    steps: ['Place the bishops next to each other to form a diagonal wall.', 'Use your king to take squares away.', 'Drive the king to a corner, then mate. Avoid stalemate.'],
  },
  {
    id: 'kbnk', group: 'mates', name: 'Bishop and knight vs king', fen: '8/8/8/4k3/8/8/8/1N2KB2 w - - 0 1', goal: 'mate', par: 34, random: 'kbnk',
    lesson: 'The hardest basic mate. You can only mate in a corner of your bishop\'s colour. First drive the king to the edge, then use the W manoeuvre with the knight (for example Nd7-f6... or Ne5-d7-c5) to walk it to the right corner.',
    steps: ['Push the king to an edge with king, bishop and knight together.', 'If it runs to the wrong corner, use the knight to block it and the bishop to herd it.', 'You must mate within 50 moves.'],
    advanced: true,
  },
  {
    id: 'kp-6th', group: 'pawns', name: 'King in front on the 6th', fen: '3k4/8/3K4/3P4/8/8/8/8 w - - 0 1', goal: 'promote', par: 6,
    lesson: 'With your king on the sixth rank in front of its pawn, you always win (except with a rook pawn). Take the opposition or step aside and push.',
    steps: ['Keep your king in front of the pawn.', 'Use the opposition to force the enemy king aside.', 'Then escort the pawn to promotion.'],
  },
  {
    id: 'kp-opposition', group: 'pawns', name: 'Take the opposition', fen: '8/8/4k3/8/8/4K3/4P3/8 w - - 0 1', goal: 'promote', par: 12,
    lesson: 'Key squares: if your king reaches a key square of the pawn (two squares in front of it, and the squares beside those), the pawn queens. Here 1.Ke4 takes the opposition and reaches a key square at once. Lead with the king, not the pawn.',
    steps: ['Do not push the pawn first: the king leads.', 'Face the enemy king with one square between (the opposition) so it has to step aside.', 'Walk your king to the key squares, then push.'],
  },
  {
    id: 'kp-defend', group: 'pawns', name: 'Defend with the opposition', fen: '4k3/8/8/8/8/8/4P3/4K3 b - - 0 1', goal: 'draw', hold: 20,
    lesson: 'The defender wants to stop the attacking king reaching the key squares. Go straight toward the pawn and take the opposition. When the pawn reaches the 7th rank with check, step into the corner square or in front of it so the only way to keep the pawn is stalemate.',
    steps: ['Head for the squares in front of the pawn.', 'Take the opposition when the kings meet.', 'Never step away from the pawn\'s file to the wrong side.'],
  },
  {
    id: 'kp-reti', group: 'pawns', name: 'Réti\'s study', fen: '7K/8/k1P5/7p/8/8/8/8 w - - 0 1', goal: 'draw', hold: 12,
    lesson: 'A famous study: your king seems hopelessly far from both pawns. But a king moving diagonally works toward two goals at once: catching the black pawn and supporting your own. 1.Kg7! h4 2.Kf6 and the king is in time for both.',
    steps: ['Walk diagonally toward the centre.', 'If Black chases your pawn, enter the square of the h-pawn.', 'If Black runs with the h-pawn, support your c-pawn so it queens too.'],
  },
  {
    id: 'kp-breakthrough', group: 'pawns', name: 'The breakthrough', fen: '8/ppp3k1/8/PPP5/8/8/8/6K1 w - - 0 1', goal: 'promote', par: 6,
    lesson: 'Three pawns against three, facing each other, and the enemy king far away. 1.b6! is the breakthrough: after 1...axb6 2.c6! or 1...cxb6 2.a6!, one pawn gets through.',
    steps: ['Sacrifice the middle pawn first.', 'Then sacrifice the pawn on the side Black did not take with.', 'The last pawn runs to queen.'],
  },
  {
    id: 'kp-square', group: 'pawns', name: 'The square of the pawn', fen: 'k7/8/8/8/1p6/8/8/5K2 w - - 0 1', goal: 'draw', hold: 6,
    lesson: 'Draw a square from the pawn to its queening square. If the king can step into that square, it catches the pawn. Here your king just makes it: 1.Ke2 b3 2.Kd2 b2 3.Kc2.',
    steps: ['Picture the square from the pawn to its promotion square.', 'Walk straight into it.', 'Capture the pawn or its new queen.'],
  },
  {
    id: 'lucena', group: 'rooks', name: 'Lucena: build a bridge', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', goal: 'promote', par: 10,
    lesson: 'Your pawn is on the 7th, your king is stuck in front of it, and the enemy king is cut off. Push the enemy king one more file away with a check (Rd1+), then put your rook on the 4th rank (Rd4). When the checks come, your rook blocks them: the bridge.',
    steps: ['Check to push the defending king further away.', 'Rook to the 4th rank (the bridge).', 'Walk the king out toward the checking rook, then block the last check with your rook.'],
  },
  {
    id: 'philidor', group: 'rooks', name: 'Philidor: the third-rank defence', fen: '4k3/7R/1r6/3KP3/8/8/8/8 b - - 0 1', goal: 'draw', hold: 20,
    lesson: 'Defending rook against rook and pawn: keep your king in front of the pawn and your rook on your third rank (the 6th here). The white king can never get to the 6th. When the pawn goes to e6, your rook drops to the first rank and checks from behind forever.',
    steps: ['Rook stays on the 6th rank while the pawn is on e5.', 'When the pawn moves to e6, go to the back rank and check from behind.', 'Keep your king on the pawn\'s file or next to it.'],
  },
  {
    id: 'q-vs-p', group: 'other', name: 'Queen vs pawn on the 7th', fen: 'Q7/8/8/8/8/8/3pk3/K7 w - - 0 1', goal: 'mate', par: 26,
    lesson: 'Against a centre or knight pawn, the queen wins. Check, or pin, until the enemy king must stand in front of its own pawn. That gives you one free move to bring your king closer. Repeat until your king arrives, then win the pawn and mate.',
    steps: ['Check from close by to force the king onto the queening square.', 'Use each free tempo to bring your king one step closer.', 'Win the pawn, then mate with king and queen.'],
  },
  {
    id: 'wrong-bishop', group: 'other', name: 'The wrong bishop', fen: '7k/8/8/7P/8/8/2B5/5K2 b - - 0 1', goal: 'draw', hold: 20,
    lesson: 'A rook pawn and a bishop that does not control the queening square cannot win if your king reaches the corner. Just stay in the corner: you will be stalemated or the pawn will never queen.',
    steps: ['Go to the corner and stay near it.', 'Never leave the corner area.', 'A stalemate is a draw: you are happy with it.'],
  },
];

// Random legal starting positions for the basic mates ("new position" button).
// shortcut: placement is retried until legal and not too easy; fine for the five piece sets used here.
const sqName = i => 'abcdefgh'[i % 8] + (Math.floor(i / 8) + 1);
const near = (a, b) => Math.abs((a % 8) - (b % 8)) <= 1 && Math.abs(Math.floor(a / 8) - Math.floor(b / 8)) <= 1;
const dist = (a, b) => Math.max(Math.abs((a % 8) - (b % 8)), Math.abs(Math.floor(a / 8) - Math.floor(b / 8)));
const SETS = { kqk: ['Q'], krk: ['R'], krrk: ['R', 'R'], kbbk: ['B', 'B'], kbnk: ['B', 'N'] };
export function randomMate(kind, Chess) {
  for (let tries = 0; tries < 500; tries++) {
    const used = new Set();
    const take = () => { let s; do s = Math.floor(Math.random() * 64); while (used.has(s)); used.add(s); return s; };
    const wk = take(), bk = take();
    if (near(wk, bk) || dist(wk, bk) < 3) continue;
    // The defending king starts away from the edge, so the drill is a real job.
    const bf = bk % 8, br = Math.floor(bk / 8);
    if (bf < 2 || bf > 5 || br < 2 || br > 5) continue;
    const pieces = SETS[kind].map(p => [p, take()]);
    if (kind === 'kbbk' && ((pieces[0][1] % 8 + Math.floor(pieces[0][1] / 8)) % 2) === ((pieces[1][1] % 8 + Math.floor(pieces[1][1] / 8)) % 2)) continue;
    const grid = Array(64).fill(null);
    grid[wk] = 'K'; grid[bk] = 'k';
    for (const [p, s] of pieces) grid[s] = p;
    let fen = '';
    for (let r = 7; r >= 0; r--) {
      let e = 0;
      for (let f = 0; f < 8; f++) { const p = grid[r * 8 + f]; if (!p) e++; else { if (e) fen += e; e = 0; fen += p; } }
      if (e) fen += e;
      if (r) fen += '/';
    }
    fen += ' w - - 0 1';
    try {
      const c = new Chess(fen);
      // Black must not be in check (it would be White's move) and every piece must be safe from the black king.
      c.load(fen.replace(' w ', ' b '));
      if (c.inCheck()) continue;
      if (pieces.some(([, s]) => near(s, bk))) continue;
      c.load(fen);
      if (c.isGameOver()) continue;
      return fen;
    } catch (e) { /* illegal: try again */ }
  }
  return DRILLS.find(d => d.random === kind).fen;
}
export { sqName };
