// Tips and lessons. theme: a Lichess puzzle theme; the lesson shows a real example and links to practice.
// moves: an opening line shown on the board. fen: a fixed diagram.
export const CATEGORIES = [
  { id: 'think', name: 'How to think', blurb: 'The habits that stop most lost games before they happen.' },
  { id: 'opening', name: 'Opening principles', blurb: 'What to do in the first ten moves when you do not know the theory.' },
  { id: 'tactics', name: 'Tactical patterns', blurb: 'The motifs behind almost every combination. Learn to spot them, then drill them in Puzzles.' },
  { id: 'mates', name: 'Mating patterns', blurb: 'Named checkmates worth knowing by sight.' },
  { id: 'strategy', name: 'Strategy', blurb: 'What to do when there is no tactic: how to improve your position.' },
  { id: 'endgame', name: 'Endgame principles', blurb: 'The ideas that matter once the queens are gone.' },
  { id: 'practical', name: 'Practical play and improving', blurb: 'Time, nerves, and how to train so it sticks.' },
];

export const LESSONS = [
  // ---------- how to think ----------
  { id: 'cct', cat: 'think', title: 'Checks, captures, threats', body: [
    'Before every move, look at every check, every capture and every threat, first for your opponent and then for you. Forcing moves come first because they limit the replies.',
    'Most tactics you miss are forcing moves you never looked at. Most blunders are forcing replies you never considered.',
    'Make it a ritual: CCT for them (what does their last move threaten?), then CCT for you.',
  ], practice: '#/vision/checks' },
  { id: 'blunder-check', cat: 'think', title: 'The blunder check', body: [
    'You have chosen a move. Before you play it, imagine it on the board and ask: what are all my opponent\'s checks, captures and threats now?',
    'Ask specifically: is any piece left undefended? Does the move open a line to my king? Does it remove a defender?',
    'This takes ten seconds and saves most games below 1800. In the Play page, coach mode does this check for you until it becomes a habit.',
  ] },
  { id: 'their-move', cat: 'think', title: 'What did their move change?', body: [
    'Every move does three things: it attacks new squares, it stops defending old ones, and it opens or closes lines.',
    'After each opponent move ask: what does this piece attack now? What did it stop defending? What line did it open behind it?',
    'Discovered attacks and hanging pieces are almost always explained by this question.',
  ] },
  { id: 'candidates', cat: 'think', title: 'Candidate moves', body: [
    'Do not fall in love with the first move you see. List two or three candidates, then compare them.',
    'Check the forcing ones deeply and the quiet ones roughly. Pick the move that is safest when you are winning and the move that keeps the most chances when you are worse.',
    'When you find a good move, look for a better one. When you find a tactic, check your opponent\'s best defence.',
  ] },
  { id: 'loose-pieces', cat: 'think', title: 'Loose pieces drop off', body: [
    'A loose piece is one with no defender. Even if nothing attacks it now, it is the first target for a fork or a double attack.',
    'Keep your pieces protected, and look at which of your opponent\'s pieces are loose: that is where the tactics are.',
  ], theme: 'hangingPiece' },

  // ---------- opening principles ----------
  { id: 'centre', cat: 'opening', title: 'Fight for the centre', body: [
    'The four centre squares (d4, e4, d5, e5) matter most: pieces there control more of the board and can switch sides quickly.',
    'Occupy the centre with pawns (e4, d4) or control it with pieces (Nf3, Bc4, Bb5).',
  ], moves: 'e4 e5 Nf3 Nc6 d4' },
  { id: 'develop', cat: 'opening', title: 'Develop, then castle', body: [
    'Bring out a new piece with nearly every move: knights first, then bishops. Castle early to make your king safe and to bring a rook toward the centre.',
    'Moving the same piece twice in the opening is usually a waste of time, unless it is to win material or answer a threat.',
    'Connect your rooks (nothing between them on the back rank) before starting an attack.',
  ], moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 O-O' },
  { id: 'queen-early', cat: 'opening', title: 'Do not bring the queen out early', body: [
    'An early queen gets chased by minor pieces, and every chase move develops one of your opponent\'s pieces for free.',
    'Exceptions exist (the Scandinavian), but they need precise play.',
  ], moves: 'e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 Ne2 Bg7' },
  { id: 'pawn-moves', cat: 'opening', title: 'Few pawn moves, and the right ones', body: [
    'In the opening, move only the pawns that help development or fight for the centre: usually the e- and d-pawns, sometimes the c-pawn.',
    'Pawn moves cannot be taken back. Every pawn move leaves squares behind that can never again be covered by that pawn.',
    'Avoid weakening your king early: f3, g4 and h4 moves need a good reason.',
  ] },
  { id: 'opening-traps', cat: 'opening', title: 'Learn ideas, not only moves', body: [
    'When you know why a move is played, you can find it again when your opponent leaves the book.',
    'For every opening you play, know the main plan, the typical pawn break, and the most common trap. The Openings section shows all three for each course.',
  ], practice: '#/openings' },

  // ---------- tactics ----------
  { id: 'fork', cat: 'tactics', title: 'The fork', body: ['One piece attacks two things at once. Knights are the classic forkers, but every piece (even a pawn or the king) can fork.', 'Look for undefended pieces and the king: squares that hit two of them are fork squares.'], theme: 'fork' },
  { id: 'pin', cat: 'tactics', title: 'The pin', body: ['A piece cannot move without exposing something more valuable behind it. An absolute pin (against the king) means it cannot move at all.', 'Attack a pinned piece again: it cannot run away.'], theme: 'pin' },
  { id: 'skewer', cat: 'tactics', title: 'The skewer', body: ['The reverse of a pin: you attack a valuable piece, it moves away, and you take what was behind it.', 'Kings and queens on the same line as a rook or bishop are skewer targets.'], theme: 'skewer' },
  { id: 'discovered', cat: 'tactics', title: 'Discovered attack', body: ['Move one piece out of the way to unleash an attack from the piece behind it. The moving piece can make its own threat at the same time.', 'A discovered check is especially strong: the moving piece can go anywhere, even to a square where it is attacked.'], theme: 'discoveredAttack' },
  { id: 'double-check', cat: 'tactics', title: 'Double check', body: ['Two pieces give check at once. The king must move: blocking or capturing cannot stop both.', 'Double check is often the start of a mating attack.'], theme: 'doubleCheck' },
  { id: 'deflection', cat: 'tactics', title: 'Deflection', body: ['Force a defender away from the square or piece it guards, usually with a capture or check it must answer.', 'Ask: which enemy piece is doing an important job? Can I give it a second job?'], theme: 'deflection' },
  { id: 'attraction', cat: 'tactics', title: 'Attraction (decoy)', body: ['Sacrifice to drag a piece (often the king) onto a bad square, where it can be forked, checked or mated.'], theme: 'attraction' },
  { id: 'remove-defender', cat: 'tactics', title: 'Remove the defender', body: ['Capture or chase away the piece that defends something, then take what it defended.'], theme: 'capturingDefender' },
  { id: 'intermezzo', cat: 'tactics', title: 'In-between move (zwischenzug)', body: ['Instead of the expected recapture, first play a stronger forcing move (a check or a bigger threat), and recapture later.', 'Always ask: do I have to recapture right now?'], theme: 'intermezzo' },
  { id: 'clearance', cat: 'tactics', title: 'Clearance', body: ['Move a piece out of the way, often with tempo, so another piece can use its square or line.'], theme: 'clearance' },
  { id: 'interference', cat: 'tactics', title: 'Interference', body: ['Put a piece on the line between an enemy piece and what it defends, cutting the connection.'], theme: 'interference' },
  { id: 'xray', cat: 'tactics', title: 'X-ray', body: ['A piece acts through another piece along a line: when the front piece is exchanged, the back one takes over.'], theme: 'xRayAttack' },
  { id: 'trapped', cat: 'tactics', title: 'Trapped pieces', body: ['A piece with no safe squares can be attacked and won. Bishops on h7/a7 after ...g6/...b6, and knights on the rim, are common victims.'], theme: 'trappedPiece' },
  { id: 'quiet', cat: 'tactics', title: 'The quiet move', body: ['Some combinations need a non-forcing move in the middle: it creates a threat your opponent cannot meet.', 'These are the hardest to see because we look at checks and captures first. That is why they are worth training.'], theme: 'quietMove' },
  { id: 'defend', cat: 'tactics', title: 'Defensive moves', body: ['Tactics work both ways. When your opponent threatens something, look for the one move that defends everything.', 'Puzzles tagged defensive train you to find saving moves, which wins many half-points.'], theme: 'defensiveMove' },
  { id: 'promotion', cat: 'tactics', title: 'Promotion tactics', body: ['A pawn on the seventh rank creates constant threats. Deflections and decoys often clear the promotion square.', 'Underpromotion to a knight can give a fork or a check where a queen cannot.'], theme: 'promotion' },
  { id: 'f7', cat: 'tactics', title: 'Attacking f7 and f2', body: ['Early in the game, f7 (f2 for White) is defended only by the king. Bishops on c4, knights on g5 and queens on h5 or f3 all aim there.'], theme: 'attackingF2F7' },

  // ---------- mates ----------
  { id: 'back-rank', cat: 'mates', title: 'Back-rank mate', body: ['The king is shut in by its own pawns and a rook or queen mates on the back rank.', 'Make "luft" (h3 or g3) when it costs nothing, and always check whether your back rank is covered.'], theme: 'backRankMate' },
  { id: 'smothered', cat: 'mates', title: 'Smothered mate', body: ['A knight mates a king surrounded by its own pieces. The classic finish: a queen sacrifice on g8 forces the rook to block the king in, then Nf7#.'], theme: 'smotheredMate' },
  { id: 'anastasia', cat: 'mates', title: 'Anastasia\'s mate', body: ['A knight on e7 takes the escape squares and a rook or queen mates on the h-file.'], theme: 'anastasiaMate' },
  { id: 'arabian', cat: 'mates', title: 'Arabian mate', body: ['Rook and knight work together in the corner: the knight protects the rook and covers the escape square.'], theme: 'arabianMate' },
  { id: 'boden', cat: 'mates', title: 'Boden\'s mate', body: ['Two bishops on crossing diagonals mate a king that has castled long, usually after a queen sacrifice on c6 or c3.'], theme: 'bodenMate' },
  { id: 'hook', cat: 'mates', title: 'Hook mate', body: ['A rook protected by a knight, which is protected by a pawn, mates the king on the edge.'], theme: 'hookMate' },
  { id: 'dovetail', cat: 'mates', title: 'Dovetail mate', body: ['The queen mates from diagonally next to the king, whose escape squares are blocked by its own pieces.'], theme: 'dovetailMate' },
  { id: 'mate-in-2', cat: 'mates', title: 'Mate in two', body: ['Most short mates start with a check or a sacrifice that removes a defender or blocks an escape square. Look at every check, even the ones that lose material.'], theme: 'mateIn2' },

  // ---------- strategy ----------
  { id: 'activity', cat: 'strategy', title: 'Improve your worst piece', body: [
    'When you do not know what to do, find your worst-placed piece and find it a better square.',
    'Activity often matters more than a pawn. A rook on an open file or a knight on an outpost can decide the game.',
  ] },
  { id: 'outposts', cat: 'strategy', title: 'Outposts and weak squares', body: [
    'A weak square is one that can no longer be covered by an enemy pawn. When it is in your opponent\'s half and supported by your pawn, it is an outpost: perfect for a knight.',
    'Before pushing a pawn, ask which squares it will never defend again.',
  ], moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Be3 Be6' },
  { id: 'open-files', cat: 'strategy', title: 'Rooks belong on open files', body: [
    'An open file has no pawns; a half-open file has only your opponent\'s pawns. Put your rooks there and double them.',
    'A rook on the seventh rank attacks pawns and traps the enemy king. Two rooks on the seventh usually win.',
  ] },
  { id: 'bishops', cat: 'strategy', title: 'Good and bad bishops', body: [
    'A bishop is "bad" when your own pawns sit on its colour and block it. Put your pawns on the opposite colour to your remaining bishop.',
    'Two bishops together are often worth more than bishop and knight, especially in open positions.',
  ] },
  { id: 'pawn-weakness', cat: 'strategy', title: 'Pawn weaknesses', body: [
    'Isolated pawns have no neighbours to protect them. Doubled pawns cannot protect each other. Backward pawns cannot advance safely.',
    'Weak pawns matter most in the endgame. Attack them with pieces and blockade the square in front of them.',
  ], practice: '#/middlegame' },
  { id: 'passed-pawn', cat: 'strategy', title: 'Passed pawns', body: [
    'A pawn with no enemy pawns in front of it or on the neighbouring files is passed. Passed pawns must be pushed.',
    'Blockade enemy passed pawns with a piece (a knight is best). A protected passed pawn is often a winning advantage.',
  ], theme: 'advancedPawn' },
  { id: 'prophylaxis', cat: 'strategy', title: 'Prophylaxis', body: [
    'Ask what your opponent wants to do, and stop it before it happens. A small move like h3 or a3 that takes away a good square can be stronger than an attack.',
  ] },
  { id: 'trades', cat: 'strategy', title: 'When to trade', body: [
    'Ahead in material? Trade pieces (not pawns): the endgame will be easy.',
    'Behind or under attack? Avoid trades of your active pieces, but trade off your opponent\'s attackers.',
    'Cramped? Trades free your position.',
  ] },
  { id: 'king-safety', cat: 'strategy', title: 'King safety', body: [
    'Keep pawns in front of your castled king and avoid moving them without a reason.',
    'When the centre opens, a king that has not castled becomes a target. When kings castle on opposite sides, attack fast with pawns.',
  ], theme: 'kingsideAttack' },

  // ---------- endgame ----------
  { id: 'king-active', cat: 'endgame', title: 'Activate the king', body: ['In the endgame the king is a strong piece. As soon as the queens are off, bring it to the centre.'], practice: '#/endgames' },
  { id: 'opposition', cat: 'endgame', title: 'The opposition', body: ['When the kings face each other with one square between, the side NOT to move has the opposition. It decides most king and pawn endings.'], practice: '#/endgames/kp-opposition' },
  { id: 'rook-behind', cat: 'endgame', title: 'Rooks behind passed pawns', body: ['Rooks belong behind passed pawns, yours or your opponent\'s. Behind your own pawn the rook gets stronger as the pawn advances.'] },
  { id: 'lucena-philidor', cat: 'endgame', title: 'Lucena and Philidor', body: ['Rook and pawn against rook: if the attacking king reaches the queening square region with the defending king cut off, it is the Lucena (win). If the defending king is in front of the pawn, it is the Philidor (draw).'], practice: '#/endgames/lucena' },
  { id: 'two-weaknesses', cat: 'endgame', title: 'The principle of two weaknesses', body: ['One weakness can usually be defended. Create a second one on the other side of the board: the defender cannot cover both.'] },
  { id: 'dont-hurry', cat: 'endgame', title: 'Do not hurry', body: ['In winning endgames there is no time pressure from the position. Improve everything first (king, rook, pawns), then break through.'] },

  // ---------- practical ----------
  { id: 'time', cat: 'practical', title: 'Use your clock', body: [
    'Spend time on the critical moments: when the position changes (captures, pawn breaks, the transition to an endgame), and when you feel something is there.',
    'Play quickly in the opening if you know it and in simple positions. Never let yourself fall below a minute with many moves to go.',
  ] },
  { id: 'slow-games', cat: 'practical', title: 'Play slower games', body: [
    'You improve in games where you have time to think: 15+10 or longer. Bullet trains reflexes, not understanding.',
    'A good week: daily puzzles, two or three slow games, a review of each, and some endgame or opening work.',
  ] },
  { id: 'review', cat: 'practical', title: 'Review every loss', body: [
    'Before using the engine, go through the game yourself: where did you feel unsure, what did you miss?',
    'Then run the engine review. Find the one or two moments that decided the game. Mistakes from your games become personal puzzles in Tempo.',
  ], practice: '#/games' },
  { id: 'tilt', cat: 'practical', title: 'Stop after two losses', body: [
    'Losing makes you play faster and worse. After two losses in a row, stop playing and do puzzles or review instead.',
  ] },
  { id: 'study-plan', cat: 'practical', title: 'What to study at your level', body: [
    'Under 1200: tactics, tactics, tactics. Learn the basic mates and opening principles. Stop hanging pieces (blunder check).',
    '1200 to 1600: deeper tactics, a small repertoire you understand, king and pawn endings, rook endings basics, reviewing your games.',
    '1600 and up: calculation, pawn structures and plans, a wider repertoire, practical endgames.',
  ] },
];

// Short tips, one shown each day on the home page.
export const TIPS = [
  'Before every move, ask what your opponent\'s last move threatens.',
  'Checks, captures, threats: look at all of them, for both sides, every move.',
  'If you see a good move, look for a better one.',
  'A knight on the rim is dim: knights belong in the centre.',
  'Castle early, unless the centre is locked and you have a good reason.',
  'Do not move the same piece twice in the opening without a reason.',
  'Rooks belong on open files and behind passed pawns.',
  'When ahead in material, trade pieces, not pawns.',
  'When under attack, trade your opponent\'s attacking pieces.',
  'In the endgame, the king is a fighting piece. Use it.',
  'Passed pawns must be pushed.',
  'Put your pawns on the opposite colour to your bishop.',
  'Two bishops are usually worth more than bishop and knight in open positions.',
  'A loose piece is the first target for a fork.',
  'Knights are at their best on outposts protected by a pawn.',
  'Make "luft" for your king when it costs nothing, to avoid back-rank mates.',
  'Do not grab a pawn if it costs you three moves of development.',
  'When you do not know what to do, improve your worst piece.',
  'Ask what your opponent wants, and stop it (prophylaxis).',
  'A pin is only as strong as the piece behind it. Attack the pinned piece again.',
  'Look at every check, even ones that sacrifice material. That is how mates are found.',
  'Count attackers and defenders before you capture.',
  'Opposite-side castling means a pawn race: attack fast.',
  'The side with more space should avoid trades; the cramped side should seek them.',
  'In rook endings, activity is worth more than a pawn.',
  'In king and pawn endings, the king leads and the pawn follows.',
  'Learn the opposition: it decides most pawn endings.',
  'The Philidor position draws: rook on the third rank, then check from behind.',
  'The Lucena position wins: build a bridge with your rook on the fourth rank.',
  'After two losses in a row, stop playing and do puzzles instead.',
  'Review every game you lose before playing the next one.',
  'Play slower games to improve: you learn in the moments you have time to think.',
  'Do not resign too early, and do not play on forever in dead lost positions. Learn from both.',
  'An isolated pawn is strong in the middlegame and weak in the endgame.',
  'Before a pawn push, ask which squares it leaves behind for good.',
  'Double check: the king must move.',
  'A discovered attack lets the moving piece make its own threat for free.',
  'The f7 and f2 squares are weakest early on: only the king defends them.',
  'If your opponent attacks on the wing, strike back in the centre.',
  'Use your time on critical moments: captures, pawn breaks and simplifications.',
  'Look for zwischenzugs: you do not always have to recapture at once.',
  'Underpromote when a knight gives a fork or check a queen cannot.',
  'Stalemate saves lost games: when far behind, look for it.',
  'When ahead, check every move for stalemate tricks.',
  'Doubled rooks on an open file are often decisive.',
  'Opening principles beat memorised moves you do not understand.',
  'Puzzles every day build pattern recognition. Ten a day beats a hundred once a week.',
  'When a puzzle fails, set it up and work out why the move you chose does not work.',
  'Visualise: try solving easy puzzles without moving pieces, then check.',
  'Your opponent has a plan too. Find it before it finds you.',
];
