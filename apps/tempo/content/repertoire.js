// Opening courses. Each line is SAN moves with {comments} after the move they explain.
// side: the colour you play. trap: a line where the opponent goes wrong (or that you must avoid), learned like any other.
export const COURSES = [
  {
    id: 'italian', side: 'w', name: 'Italian Game', first: '1.e4 e5',
    blurb: 'Quick development, the bishop on c4 eyeing f7, and a slow build-up with c3 and d3. Easy to learn, played at every level up to world champion.',
    ideas: [
      'Develop knights before bishops, castle early, then improve slowly: Re1, h3, Nbd2-f1-g3.',
      'c3 prepares d4 and gives the bishop a retreat square on b3 or c2.',
      'Your light-squared bishop is your best attacker. Keep it with a3 or Bb3 if Black tries ...Na5.',
      'The d3-d4 break is the main plan once your pieces are out. Play it when Black cannot win the e4 pawn.',
    ],
    lines: [
      { id: 'it-pianissimo', name: 'Giuoco Pianissimo: the slow build-up', moves: 'e4 e5 Nf3 {Attacks e5 and develops toward the centre.} Nc6 Bc4 {The Italian bishop: it looks straight at f7, the square only the king defends.} Bc5 c3 {Prepares d4 and opens c2 and b3 for the bishop.} Nf6 d3 {The quiet modern move. The centre stays solid and e4 is protected.} d6 O-O O-O Re1 {Defends e4 a second time and prepares Nbd2.} a6 Bb3 {Avoids ...Na5 hitting the bishop and keeps the diagonal.} Ba7 Nbd2 {The knight is heading to f1 and g3, toward Black\'s king.} Re8 Nf1 h6 Ng3 {All pieces out, king safe. Next plans: h3, d4, or Nh4-f5.}' },
      { id: 'it-two-knights-d3', name: 'Two Knights: 4.d3', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 {The Two Knights Defence. Black attacks e4.} d3 {Protects e4 and keeps things calm. No need to rush with Ng5.} Be7 O-O O-O Re1 d6 c3 {Same plan as against ...Bc5: Nbd2-f1-g3 and the d4 break later.} Na5 Bb5 {The bishop dodges ...Nxc4 and makes ...a6 cost Black time.} a6 Ba4 b5 Bc2 c5 Nbd2 {The bishop is safe on c2, aiming at Black\'s kingside. Next: Nf1-g3 and d4.}' },
      { id: 'it-d4-center', name: 'Giuoco Piano: 4.c3 Nf6 5.d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 {The sharp main line: build a big centre right away.} exd4 cxd4 Bb4+ {Black must give this check: after ...Bb6 your pawns roll with d5.} Bd2 Bxd2+ Nbxd2 d5 {Black hits the centre back. This is the only good way for Black.} exd5 Nxd5 Qb3 {Pressure on d5 and b7.} Nce7 O-O O-O Rfe1 c6 {You have an isolated d-pawn but very active pieces: use them to attack.}' },
      { id: 'it-fried-liver', name: 'Trap: the Fried Liver attack', trap: true, moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 {The aggressive try. Both knights and the bishop now aim at f7.} d5 {The only good answer is ...d5 then ...Na5.} exd5 Nxd5 {A mistake! Black should play 5...Na5.} Nxf7 {The Fried Liver: sacrifice the knight to drag the king out.} Kxf7 Qf3+ Ke6 {The king must defend the pinned knight on d5.} Nc3 {Pile up on the pinned knight. Black\'s king is stuck in the centre and White\'s attack is worth much more than the piece.} Ncb4 a3 Nxc2+ Kd1 Nxa1 Nxd5 {Ignore the rook. Black\'s king has no shelter.}' },
      { id: 'it-two-knights-ng5-main', name: 'Two Knights: 4.Ng5 main line', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 {Black\'s best: the knight hits your bishop and Black gives a pawn for quick development.} Bb5+ c6 dxc6 bxc6 Be2 {Keep the extra pawn; the bishop retreats in time.} h6 Nf3 e4 Ne5 Bd6 d4 {You are a pawn up; Black has active pieces. Develop, castle and hold on.}' },
      { id: 'it-blackburne', name: 'Trap avoided: 3...Nd4 (Blackburne Shilling)', trap: true, moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4 {A cheap trap. If 4.Nxe5? Qg5! attacks e5 and g2 and many players have been mated on f2.} Nxd4 {The simple answer: take the knight.} exd4 O-O {Castle and play c3 or d3. Black has wasted time and has a weak d4 pawn.} Nf6 e5 {Kick the knight; your pieces come out faster.}' },
      { id: 'it-petrov', name: 'Petrov 2...Nf6', moves: 'e4 e5 Nf3 Nf6 {The Petrov. Black copies you and counterattacks e4.} Nxe5 d6 {Black must drive the knight back first. Copying with 3...Nxe4? loses: see the trap line.} Nf3 Nxe4 d4 d5 Bd3 {Develop with tempo against the e4 knight, then castle.} Nc6 O-O Be7 Re1 {Pressure the knight on e4. White has a small, lasting edge.}' },
      { id: 'it-petrov-trap', name: 'Trap: Petrov copycat 3...Nxe4?', trap: true, moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 {Copying White is a mistake here.} Qe2 {Pins the knight against the king along the e-file.} Qe7 Qxe4 d6 d4 {Protect the knight with tempo.} dxe5 dxe5 {You are a clean pawn up.}' },
      { id: 'it-philidor', name: 'Philidor 2...d6', moves: 'e4 e5 Nf3 d6 {Solid but passive. Black defends e5 with a pawn.} d4 {Hit the centre at once.} exd4 Nxd4 Nf6 Nc3 Be7 Be2 {Simple development. Nothing fancy needed against a passive setup.} O-O O-O Re8 f4 {Use your extra space: f4, Bf3 and Kh1 are the plans.}' },
    ],
  },
  {
    id: 'e4-rest', side: 'w', name: '1.e4 against everything else', first: '1.e4',
    blurb: 'One clear plan against each answer to 1.e4 that is not 1...e5: the Alapin against the Sicilian, the Advance against the French and Caro-Kann, and simple lines against the rest.',
    ideas: [
      'Against the Sicilian, 2.c3 builds a big centre with d4 and avoids pages of theory.',
      'Against the French and Caro-Kann, push e5 and grab space. Your plans are kingside: Nf3, Be2, O-O, then f4 or a pawn storm.',
      'Against early queen moves (Scandinavian), develop with gain of time: Nc3, d4, Nf3, Bc4.',
      'Against the Pirc and Modern, the 150 Attack: Be3, Qd2, f3 or h4, and castle long.',
    ],
    lines: [
      { id: 'e4-alapin-d5', name: 'Sicilian Alapin: 2...d5', moves: 'e4 c5 c3 {The Alapin: you want d4 next with a full pawn centre.} d5 exd5 Qxd5 d4 {The queen in the centre is not a problem for Black yet, but you will gain time on it with Nc3 later.} Nf6 Nf3 Bg4 Be2 e6 O-O Nc6 Be3 cxd4 cxd4 Be7 Nc3 {Gains time on the queen. You have the classic isolated pawn: play for an attack.} Qd6 h3 Bh5' },
      { id: 'e4-alapin-nf6', name: 'Sicilian Alapin: 2...Nf6', moves: 'e4 c5 c3 Nf6 e5 {Chase the knight.} Nd5 d4 cxd4 Nf3 {You will recapture on d4 with the c-pawn.} Nc6 cxd4 d6 Bc4 Nb6 Bb5 {Pin the c6 knight and keep pressure on the centre.} dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3 {Easy development and a slightly better position.}' },
      { id: 'e4-alapin-e6', name: 'Sicilian Alapin: 2...e6', moves: 'e4 c5 c3 e6 d4 d5 e5 {Now it is a French Advance where you already have c3 in. Same plans: Nf3, Be2, O-O.} Nc6 Nf3 Qb6 a3 {Prepares b4 and stops ...Bb4.} c4 Nbd2 Na5 Be2 Bd7 O-O' },
      { id: 'e4-french-adv', name: 'French Advance', moves: 'e4 e6 {The French: Black will hit your centre with ...d5 and ...c5.} d4 d5 e5 {The Advance: space on the kingside, and Black\'s light-squared bishop is shut in.} c5 c3 {Support d4 with another pawn.} Nc6 Nf3 Qb6 {Black piles on d4.} a3 {Prepares b4 to grab space, and keeps the queen out of b4 later.} c4 Nbd2 Na5 Be2 Bd7 O-O {Castle, then Rb1, b4 and kingside play with g3, h4 or Nh2-g4.}' },
      { id: 'e4-french-adv-bd7', name: 'French Advance: 5...Bd7', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2 {Keep it simple: castle and support d4.} Nge7 Na3 {The knight heads to c2, protecting d4.} cxd4 cxd4 Nf5 Nc2 Qb6 O-O' },
      { id: 'e4-caro-adv', name: 'Caro-Kann Advance: short system', moves: 'e4 c6 {The Caro-Kann: ...d5 next, with the light-squared bishop coming out before ...e6.} d4 d5 e5 {Grab space. Black\'s bishop goes to f5.} Bf5 Nf3 e6 Be2 {The Short system: quiet development, castle, then c4 or c3 depending on Black\'s setup.} c5 Be3 {Puts pressure on c5 and supports d4.} Qb6 Nc3 Nc6 O-O {If ...Qxb2, Nb5 gives you a strong attack on c7.}' },
      { id: 'e4-caro-adv-nd7', name: 'Caro-Kann Advance: 5...Nd7', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O Ne7 Nbd2 {The knight goes to b3 or h4 to chase the bishop.} h6 Nb3 {Eyes c5 and a5 and frees the d2 square for the bishop.} g5 Bd2' },
      { id: 'e4-scandi', name: 'Scandinavian 2...Qxd5', moves: 'e4 d5 {The Scandinavian. Black takes on d5 with the queen.} exd5 Qxd5 Nc3 {Develop with tempo: the queen must move again.} Qa5 d4 Nf6 Nf3 c6 Bc4 {Natural development. Bd2 next sets up a discovered attack on the queen.} Bf5 Bd2 e6 Qe2 {Long castling with Ne5 and g4 ideas.}' },
      { id: 'e4-scandi-qd6', name: 'Scandinavian 3...Qd6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 {The bishop goes to g2 where the queen cannot block it.} Bg4 Bg2 Nc6 O-O' },
      { id: 'e4-pirc', name: 'Pirc: the 150 Attack', moves: 'e4 d6 d4 Nf6 Nc3 {Defend e4 with the knight.} g6 Be3 {The 150 Attack: Be3, Qd2, then Bh6 to trade Black\'s best defender.} Bg7 Qd2 c6 f3 {Holds e4 solidly and prepares g4 and h4.} b5 Nge2 Nbd7 Bh6 {Trade the dark-squared bishop, then storm with h4-h5.}' },
      { id: 'e4-alekhine', name: 'Alekhine: modern line', moves: 'e4 Nf6 {Alekhine\'s Defence: Black invites your pawns forward to attack them later.} e5 Nd5 d4 d6 Nf3 {Do not overextend: develop and keep a healthy centre.} Bg4 Be2 e6 O-O Be7 c4 {Kick the knight; you get a nice space advantage.} Nb6 Nc3 O-O Be3' },
    ],
  },
  {
    id: 'london', side: 'w', name: 'London System', first: '1.d4',
    blurb: 'The same solid setup almost every game: d4, Bf4, e3, Nf3, c3, Bd3 and Nbd2. Low on theory, high on plans. Great for building understanding.',
    ideas: [
      'Get the dark-squared bishop out to f4 before playing e3, or it gets locked in.',
      'The pyramid c3-d4-e3 is very hard for Black to break. Do not rush.',
      'Ne5 followed by f4 or Qf3 and h4 is the classic kingside attack.',
      'When Black plays ...Bd6 to trade bishops, Bg3 keeps your structure intact.',
    ],
    lines: [
      { id: 'lon-main', name: 'Main setup against ...d5 and ...e6', moves: 'd4 d5 Bf4 {The London bishop, out before e3.} Nf6 e3 e6 Nf3 Bd6 Bg3 {Meet the trade with Bg3: if Black takes, hxg3 opens your h-file.} O-O Bd3 c5 c3 {The pyramid. Your centre is rock solid.} Nc6 Nbd2 b6 Ne5 {The attacking knight. Next ideas: f4, Qf3, h4.} Bb7 f4' },
      { id: 'lon-c5-qb6', name: 'Against ...c5 and ...Qb6', moves: 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 {Black hits b2, the London\'s soft spot.} Qb3 {Offer a queen trade. If Black trades, your a-file opens for the rook.} c4 Qc2 {Black gained space but closed the position; your bishop on f4 is still the better piece.} Bf5 Qc1 e6 Nd2 Nf6 Ngf3' },
      { id: 'lon-c5', name: 'Against ...c5 and ...Nc6', moves: 'd4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 {Keep the option of Ngf3 and Bd3 with the usual setup.} e6 Ngf3 Bd6 Bg3 O-O Bd3 {Same plan: Ne5 and kingside pressure.} b6 Ne5 Bb7 f4' },
      { id: 'lon-kid', name: 'Against the King\'s Indian setup', moves: 'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 {Against ...g6 the bishop is better on e2: it does not run into ...e5.} d6 h3 {A retreat square for the bishop on h2 when Black plays ...Nh5.} c5 c3 b6 O-O Bb7 Nbd2' },
      { id: 'lon-qid', name: 'Against ...b6 and ...Bb7', moves: 'd4 Nf6 Bf4 b6 e3 Bb7 Nd2 {Prevent ...Ne4 lines and keep f3 for the other knight.} e6 Ngf3 c5 c3 Be7 h3 O-O Bd3' },
    ],
  },
  {
    id: 'qg', side: 'w', name: 'Queen\'s Gambit', first: '1.d4 d5 2.c4',
    blurb: 'The classical way to play 1.d4: offer the c-pawn to pull Black\'s d-pawn away from the centre. Teaches pawn structures that come up in every kind of game.',
    ideas: [
      'The c4 pawn attacks d5 from the side. If Black takes, you win the centre with e4 or e3 and Bxc4.',
      'In the Exchange Variation (Carlsbad structure) your plan is the minority attack: b4-b5 to give Black a weak c-pawn.',
      'Against the King\'s Indian, grab space and play on the queenside with c5. Black attacks on the kingside.',
      'Against the Nimzo-Indian, Qc2 avoids doubled c-pawns.',
    ],
    lines: [
      { id: 'qg-qgd-exchange', name: 'QGD: Exchange Variation (Carlsbad)', moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 {Fix the structure.} exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2 O-O Nge2 {Knight to e2 keeps f3 free for f3 and e4 ideas.} Re8 O-O Nf8 Rab1 {The minority attack: b4 and b5 next.}' },
      { id: 'qg-slav', name: 'Slav: main line with a4', moves: 'd4 d5 c4 c6 {The Slav: Black defends d5 with the c-pawn and keeps the bishop free.} Nf3 Nf6 Nc3 dxc4 a4 {Stops ...b5, which would hold the extra pawn.} Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 {Prepares e4. Your extra centre control gives you the edge.}' },
      { id: 'qg-qga', name: 'Queen\'s Gambit Accepted', moves: 'd4 d5 c4 dxc4 {Black takes the pawn but cannot keep it.} e3 {Opens the bishop to take on c4.} Nf6 Bxc4 e6 Nf3 c5 O-O a6 Qe2 {Prepare Rd1 and dxc5 or d5 at the right moment.} b5 Bd3 cxd4 exd4' },
      { id: 'qg-albin', name: 'Trap avoided: Albin Countergambit', trap: true, moves: 'd4 d5 c4 e5 {The Albin. Sharp and full of traps.} dxe5 d4 Nf3 {Develop. The careless 4.e3? Bb4+ 5.Bd2 dxe3! leads to the Lasker trap, where Black wins with ...exf2+ and ...fxg1=N+.} Nc6 g3 {The bishop on g2 will hit the queenside; the d4 pawn falls later.} Be6 Nbd2 Qd7 Bg2 O-O-O O-O' },
      { id: 'qg-kid', name: 'King\'s Indian: Classical', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O {Calm development before committing.} Nc6 d5 {Lock the centre. Now you attack on the queenside and Black on the kingside.} Ne7 Ne1 {The knight heads to d3 to support c5.} Nd7 Nd3 f5 Bd2 Nf6 f3 {Hold e4 and the kingside, then c5.}' },
      { id: 'qg-nimzo', name: 'Nimzo-Indian: 4.Qc2', moves: 'd4 Nf6 c4 e6 Nc3 Bb4 {The Nimzo: Black pins the knight and may double your c-pawns.} Qc2 {Recapture on c3 with the queen, keeping your pawns healthy.} O-O a3 Bxc3+ Qxc3 {You have the bishop pair; Black has quicker development.} b6 Bg5 Bb7 f3 h6 Bh4 d5 e3' },
    ],
  },
  {
    id: 'e5', side: 'b', name: '1...e5: classical defence', first: '1.e4 e5',
    blurb: 'The most principled reply to 1.e4: take your share of the centre and develop. You will face the Italian, the Ruy Lopez, the Scotch and some tricky gambits.',
    ideas: [
      'Develop knights before bishops, castle quickly, and keep the e5 pawn protected.',
      'Against the Italian, mirror White\'s calm setup: ...Bc5, ...d6, ...a6 and ...Ba7.',
      'Against the Ruy Lopez, ...a6 and ...b5 kick the bishop. Your knight on c6 is pinned only in some lines.',
      'Against early queen sorties (Qh5, Qf3) cover f7, develop with tempo, and you will be better.',
    ],
    lines: [
      { id: 'e5-italian-slow', name: 'Italian: the slow line', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 {Mirror White: your bishop aims at f2.} c3 Nf6 d3 d6 O-O a6 {A retreat square for the bishop so ...Na5 or d4 does not catch it.} a4 Ba7 Re1 O-O h3 h6 {Stop Bg5 pins. Equal and comfortable.} Nbd2 Re8' },
      { id: 'e5-italian-d4', name: 'Italian: 4.c3 Nf6 5.d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ {Check first, so White cannot push d5 with tempo.} Bd2 Bxd2+ Nbxd2 d5 {Strike the centre at once.} exd5 Nxd5 Qb3 Nce7 {Protect d5 with the knight.} O-O O-O Rfe1 c6 {Rock-solid. White\'s d4 pawn is isolated.}' },
      { id: 'e5-two-knights', name: 'Two Knights: 4.Ng5 d5 5.exd5 Na5', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 {White attacks f7.} d5 exd5 Na5 {The correct reply. 5...Nxd5? allows the Fried Liver attack (6.Nxf7).} Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 {Gain time on the knight. You are a pawn down but much more active.} Ne5 Bd6 d4 exd3 Nxd3 Qc7' },
      { id: 'e5-ruy', name: 'Ruy Lopez: closed main line', moves: 'e4 e5 Nf3 Nc6 Bb5 {The Ruy Lopez. The bishop pressures the knight that defends e5.} a6 {Ask the question at once.} Ba4 Nf6 O-O Be7 {Calm and solid: the Closed Ruy.} Re1 b5 Bb3 d6 c3 O-O h3 Na5 {Trade off White\'s best bishop or chase it back.} Bc2 c5 d4 Qc7 {The Chigorin setup: solid on e5 and space on the queenside.}' },
      { id: 'e5-ruy-exchange', name: 'Ruy Lopez: Exchange Variation', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 {Recapture toward the centre and open your light-squared bishop.} O-O f6 {Solidly protects e5. 5.Nxe5? Qd4! wins the pawn back.} d4 exd4 Nxd4 c5 Nb3 Qxd1 Rxd1 Bg4 {The bishop pair makes up for the pawn structure.}' },
      { id: 'e5-ruy-trap', name: 'Trap: Exchange Ruy 5.Nxe5?', trap: true, moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5 {Grabbing a pawn too early.} Qd4 {Forks e5 and e4.} Nf3 Qxe4+ Qe2 Qxe2+ Kxe2 {Material is level and you have the two bishops.} Bd6' },
      { id: 'e5-scotch', name: 'Scotch: Four Knights', moves: 'e4 e5 Nf3 Nc6 d4 {The Scotch: open the centre at once.} exd4 Nxd4 Nf6 Nc3 Bb4 {Pin the knight and pressure e4.} Nxc6 bxc6 Bd3 d5 {Fight for the centre right away.} exd5 cxd5 O-O O-O Bg5 c6 {Equal: your centre pawns are a strength.}' },
      { id: 'e5-scotch-mieses', name: 'Scotch: 5.Nxc6 (Mieses)', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 {Kick the knight.} Qe7 {Pin the e5 pawn to the queen.} Qe2 Nd5 c4 Ba6 {Pin the c4 pawn. Black\'s pieces are very active.} b3 g5' },
      { id: 'e5-vienna', name: 'Vienna: 3.f4 d5', moves: 'e4 e5 Nc3 Nf6 f4 {The Vienna Gambit.} d5 {The best answer: hit the centre back.} fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5 {Support the strong knight on e4.}' },
      { id: 'e5-vienna-bc4', name: 'Vienna: 3.Bc4', moves: 'e4 e5 Nc3 Nf6 Bc4 Nc6 d3 Bc5 f4 d6 Nf3 {Calm development. Castle and keep an eye on f7.} Bg4 h3 Bxf3 Qxf3 Nd4 {The knight jumps in with tempo on the queen.}' },
      { id: 'e5-kg', name: 'King\'s Gambit: 3...d5', moves: 'e4 e5 f4 {The King\'s Gambit.} exf4 {Take it.} Nf3 d5 {Give the pawn back to open lines and develop fast.} exd5 Nf6 Bc4 Nxd5 O-O Be7 {Develop, castle and keep the f4 pawn if White allows it.}' },
      { id: 'e5-scholar', name: 'Trap avoided: early queen attacks', trap: true, moves: 'e4 e5 Qh5 {The queen comes out early, aiming at f7 and e5.} Nc6 {Defend e5 with development.} Bc4 g6 {Block the queen with tempo. Never ...Nf6?? here: Qxf7 is mate.} Qf3 Nf6 {Now f7 is covered, and the queen is in the way of White\'s knight.} Ne2 Bg7 Nbc3 d6 {You are ahead in development. Next ...Bg4 or ...Nd4 with tempo on the queen.}' },
      { id: 'e5-center', name: 'Center Game', moves: 'e4 e5 d4 exd4 Qxd4 Nc6 {Develop with tempo on the queen.} Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 {Pressure e4 down the open file.}' },
    ],
  },
  {
    id: 'caro', side: 'b', name: 'Caro-Kann', first: '1.e4 c6',
    blurb: 'Solid and sound: ...c6 and ...d5 challenge the centre without weakening your king. The light-squared bishop gets out before ...e6, so it never gets shut in.',
    ideas: [
      'Get the bishop out to f5 or g4 before playing ...e6.',
      'Against the Advance, hit White\'s centre with ...c5 and ...Nc6, and use ...Qb6 against d4 and b2.',
      'In the Classical, keep your bishop safe from h4-h5 by retreating to h7.',
      'In the Exchange lines, the minority attack ...b5-b4 is yours this time.',
    ],
    lines: [
      { id: 'ck-classical', name: 'Classical 4...Bf5', moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 {The classical move: develop the bishop with tempo on the knight.} Ng3 Bg6 h4 {White chases the bishop.} h6 Nf3 Nd7 h5 Bh7 {The bishop stays on the good diagonal.} Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6 O-O-O Be7 {Solid. Castle and play ...c5 or ...Qc7.}' },
      { id: 'ck-smothered-trap', name: 'Trap: never ...Ngf6 with Qe2 and Ne4', trap: true, moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 {A sneaky move. The queen lines up on the e-file.} Ngf6 {A blunder.} Nd6# {Smothered mate: the e7 pawn is pinned and cannot take the knight. Play 5...Ndf6 instead.}' },
      { id: 'ck-advance', name: 'Advance: 4.Nf3', moves: 'e4 c6 d4 d5 e5 Bf5 {Out before ...e6.} Nf3 e6 Be2 c5 {Strike the base of White\'s chain.} Be3 cxd4 Nxd4 Ne7 {Heading for c6 or f5, hitting d4.} c4 Nbc6 Qa4 dxc4' },
      { id: 'ck-advance-c3', name: 'Advance: 4.c3 and 5.Be2', moves: 'e4 c6 d4 d5 e5 Bf5 c3 e6 Be2 c5 Nf3 Nc6 O-O {The French-style plan: pressure d4.} Qb6 Na3 cxd4 cxd4 Nge7 Nc2 Be4 {Trade bad pieces and keep an eye on d4.}' },
      { id: 'ck-exchange', name: 'Exchange Variation', moves: 'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 {Develop the bishop before ...e6, as always.} Qb3 {Hits b7.} Qd7 Nd2 e6 Ngf3 Bh5 {Keep the bishop active on the h5-d1 diagonal.} O-O Bg6 {Offer to trade White\'s best attacking bishop. Then ...Be7, ...O-O and the minority attack ...b5-b4.}' },
      { id: 'ck-panov', name: 'Panov Attack', moves: 'e4 c6 d4 d5 exd5 cxd5 c4 {White goes for an isolated d-pawn position.} Nf6 Nc3 e6 Nf3 Bb4 {Pin and put pressure on the blockade square d5.} cxd5 Nxd5 Bd2 Nc6 Bd3 O-O O-O Be7 {Blockade d5 and trade pieces. Endgames favour you.}' },
      { id: 'ck-two-knights', name: 'Two Knights', moves: 'e4 c6 Nc3 d5 Nf3 Bg4 {Pin the knight.} h3 Bxf3 Qxf3 e6 {Solid. You traded the bishop but your pawns are on light squares, so you do not miss it.} d4 Nf6 Bd3 dxe4 Nxe4 Nxe4 Qxe4 Nd7 {Then ...Nf6 and ...Be7. Very solid.}' },
      { id: 'ck-fantasy', name: 'Fantasy: 3.f3', moves: 'e4 c6 d4 d5 f3 {The Fantasy. White props up e4.} e6 Nc3 Bb4 {Pin the knight and pressure e4.} Bf4 Nf6 Qd3 c5 {Hit the centre while White\'s king is still in the middle.}' },
    ],
  },
  {
    id: 'qgd', side: 'b', name: 'Queen\'s Gambit Declined and flank openings', first: '1.d4 d5 / 1.c4 / 1.Nf3',
    blurb: 'Classical and trusted for 150 years: hold the d5 point with ...e6, develop, castle, then free your game with ...c5 or ...e5. Plus simple setups against 1.c4 and 1.Nf3.',
    ideas: [
      'Hold d5 with ...e6, develop with ...Nf6 and ...Be7, castle.',
      'Your light-squared bishop is your problem piece. Free it with ...b6 and ...Bb7, or ...dxc4 and ...b5.',
      'In the Carlsbad structure, play on the kingside with ...Ne4, ...f5 or ...Nf8-g6, while White plays b4-b5.',
      'Against 1.c4, play ...e5: a Sicilian with an extra move for you, but colours reversed.',
    ],
    lines: [
      { id: 'qgd-tartakower', name: 'Orthodox: Tartakower', moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 {Ask the bishop at once.} Bh4 b6 {The Tartakower: the bishop goes to b7 and you free your game.} Bd3 Bb7 O-O Nbd7 Qe2 c5 {Strike the centre. Equal and solid.}' },
      { id: 'qgd-exchange', name: 'Exchange Variation (Carlsbad)', moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 {Your light-squared bishop is free now.} Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8 {Heading to g6 or e6. Then ...Ne4 or ...Bg4 for kingside play.}' },
      { id: 'qgd-elephant', name: 'Trap: the Elephant trap', trap: true, moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 {The knight looks like it leaves d5 to fall...} cxd5 exd5 Nxd5 {White grabs the pawn, but it is a trap.} Nxd5 {Give up the queen!} Bxd8 Bb4+ {The point: a check that wins back the queen.} Qd2 Bxd2+ Kxd2 Kxd8 {You end up a knight for a pawn ahead.}' },
      { id: 'qgd-catalan', name: 'Open Catalan', moves: 'd4 Nf6 c4 e6 g3 {The Catalan: the bishop on g2 hits your queenside.} d5 Bg2 Be7 Nf3 O-O O-O dxc4 {Take the pawn and hold it for a while.} Qc2 a6 Qxc4 b5 Qc2 Bb7 {Your bishop fights the g2 bishop on the long diagonal.}' },
      { id: 'qgd-london', name: 'Against the London', moves: 'd4 d5 Bf4 Nf6 e3 c5 {Hit d4 right away.} c3 Nc6 Nd2 e6 Ngf3 Bd6 {Offer to trade White\'s best piece.} Bg3 O-O Bd3 b6 {Develop the bishop to b7 and break with ...c4 or ...e5 later.}' },
      { id: 'qgd-colle', name: 'Against the Colle and quiet systems', moves: 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 b3 Nc6 O-O Bd6 Bb2 O-O {Equal. If White plays Ne5 and f4, meet it with ...Qc7 and ...cxd4.}' },
      { id: 'qgd-english', name: 'Against 1.c4: reversed Sicilian', moves: 'c4 e5 Nc3 Nf6 g3 d5 {A Sicilian Dragon with colours reversed.} cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 {Castle, then ...Be6 and ...f6 to hold e5.} d3 O-O' },
      { id: 'qgd-reti', name: 'Against 1.Nf3', moves: 'Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O {A solid setup; follow up with ...c5 and ...Nc6.} Nbd2 c5 e4 Nc6' },
    ],
  },
];

// Parse a line's move string into [{ san, note }].
export function parseLine(str) {
  const out = [];
  const re = /\{([^}]*)\}|(\S+)/g;
  let m;
  while ((m = re.exec(str))) {
    if (m[1] != null) { if (out.length) out[out.length - 1].note = m[1].trim(); }
    else out.push({ san: m[2] });
  }
  return out;
}
