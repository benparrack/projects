// Middlegame pawn structures. Each position is reached by real opening moves, so it is always legal.
// Read the plans, then play the position out against the bot from either side.
export const STRUCTURES = [
  {
    id: 'iqp', name: 'Isolated queen\'s pawn', moves: 'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3 Nc6 O-O O-O Re1',
    summary: 'White\'s d4 pawn has no pawn neighbours. It gives White space and active pieces, but it can become a weakness in the endgame.',
    white: ['Attack: the pieces are active and the e5 square is a great outpost for a knight.', 'Line up queen and bishop (Qd3 and Bc2, or Bb1) at h7.', 'The d4-d5 break opens lines when your pieces are ready.', 'Avoid trades: every trade makes the pawn weaker.'],
    black: ['Blockade d5 with a piece, ideally a knight.', 'Trade pieces, especially the attacking ones (the light-squared bishop and knights).', 'Pressure d4 with ...Nc6, ...Rd8 and ...Bf6.', 'Head for the endgame, where the isolated pawn is a target.'],
  },
  {
    id: 'carlsbad', name: 'Carlsbad (QGD Exchange)', moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8',
    summary: 'White has pawns on d4 and e3 against d5 and c6. The c- and e-files are half-open. Both sides know their plans.',
    white: ['The minority attack: Rb1, b4 and b5. Trading on c6 leaves Black a weak pawn on c6 or d5.', 'Keep the knight on f3 or e2 to cover the kingside.', 'Later, a central break with f3 and e4 is also possible.'],
    black: ['Play on the kingside: ...Ne4, ...f5, or knights to g6 and h4.', 'Meet b4-b5 with ...a6 or ...cxb5 at a moment when your pawn will not be weak.', 'The light-squared bishop is free: develop it to g4 or f5.'],
  },
  {
    id: 'french-chain', name: 'French chain', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 Nc3 Nf5 Na4 Qa5+ Bd2 Bb4',
    summary: 'White\'s chain d4-e5 points at the kingside. Black\'s chain d5-e6 points at the queenside. Attack the base of your opponent\'s chain.',
    white: ['Use your extra space on the kingside: f4-f5, g4, or pieces to g5 and h5.', 'Protect d4, the base of your chain.', 'Black\'s light-squared bishop is shut in: keep it that way.'],
    black: ['Pressure d4 with ...Qb6, ...Nc6, ...Nf5 and ...Nge7-f5.', 'The ...f6 break hits the head of the chain.', 'Trade your bad light-squared bishop with ...Bd7-b5.'],
  },
  {
    id: 'kid-closed', name: 'King\'s Indian: closed centre', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5 Bd2 Nf6 f3',
    summary: 'The centre is locked. White plays on the queenside, Black storms the kingside. It is a race: speed matters more than material.',
    white: ['Push c5 to open the c-file and attack c7.', 'Use b4, Rc1 and Nb5 to break through.', 'Keep f3 and Bf2 to hold the kingside.'],
    black: ['...f4, ...g5, ...g4: throw the pawns at the white king.', 'Bring the rook to f6 or f7 and the knight to g6.', 'A sacrifice on g2 or h3 often finishes the attack.'],
  },
  {
    id: 'maroczy', name: 'Maroczy bind', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O Bd7',
    summary: 'White\'s pawns on c4 and e4 clamp the d5 square and stop Black\'s natural ...b5 and ...d5 breaks.',
    white: ['Keep the bind: do not let Black play ...b5 or ...d5 cheaply.', 'Expand with f4 or Qd2 and Rac1, slowly.', 'The endgame usually favours White.'],
    black: ['Trade pieces to ease the cramp: ...Nxd4 then ...Bc6.', 'Prepare ...a5 and ...a4, or the ...b5 break with ...a6 and ...Rb8.', 'The dark-squared bishop on g7 is your best piece.'],
  },
  {
    id: 'yugoslav', name: 'Opposite-side castling (Dragon)', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O',
    summary: 'Kings on opposite sides: both players throw pawns and pieces at the other king. The first attack to arrive wins.',
    white: ['h4-h5 to open the h-file, then Bh6 to trade the Dragon bishop.', 'Sacrifice material to open lines: tempo is everything.', 'Keep a piece near your king to stop ...Rxc3 sacrifices.'],
    black: ['Open the c-file: ...Rc8, ...Ne5-c4, ...Qa5.', 'The exchange sacrifice ...Rxc3 is a key weapon.', 'Push ...b5 and ...a5 against White\'s king.'],
  },
];
