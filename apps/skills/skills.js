// The skill guides. Each: what it is, why, four stages (each with how-to steps and checkable milestones),
// a good session, common mistakes, tips, resources and related skills.
// res: "v:" = YouTube search, "w:" = web search, "a:" = app, site or book (plain text).
window.CATS = {
 "mind": {
  "name": "Mind",
  "color": "#5b6fd6"
 },
 "body": {
  "name": "Body",
  "color": "#d0573f"
 },
 "creative": {
  "name": "Creative",
  "color": "#c88a1e"
 },
 "practical": {
  "name": "Practical",
  "color": "#3d8b5e"
 },
 "social": {
  "name": "Social",
  "color": "#2f8aa8"
 },
 "tech": {
  "name": "Tech",
  "color": "#7b5cc4"
 },
 "music": {
  "name": "Music",
  "color": "#c24f86"
 }
};

window.SKILLS = [
 {
  "id": "memory-palace",
  "name": "The Memory Palace",
  "cat": "mind",
  "pitch": "Memorise a 20-item list, a talk outline or a shuffled deck of cards using the method memory champions use.",
  "what": "The method of loci: you mentally walk a route through a place you know well (your flat, your commute, your old school) and leave a vivid, absurd image of each thing you want to remember at a fixed spot (a locus) along the way. Recall is just walking the route again and looking at what you left there. Abstract words become concrete pictures first; later the Major System turns numbers into pictures too.",
  "why": "Memory for places and odd pictures is far stronger than memory for word lists, and this method borrows that strength. Within a week most people can recall 20 random items in order after one hearing. It is directly useful for talk outlines, exam lists, vocabulary and names, and it underpins every serious memory technique.",
  "time": "1 to 2 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "A place you know well",
   "Paper or a random word generator for test lists"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can store and recall 10 random words in order using one 10-spot palace.",
    "how": [
     "Pick your home. Choose 10 distinct spots in walking order: front door, coat hook, shoe rack, sofa, TV, window, and so on. Avoid two similar spots (two identical chairs get confused).",
     "Walk the route in your head five times forwards and twice backwards until you can name every spot without hesitation.",
     "Get 10 random nouns from a word generator. For each one, picture it doing something loud, huge or gross at the spot: milk flooding out under the front door, not a carton sitting near it.",
     "Close your eyes, walk the route and write down what you see. Then check."
    ],
    "checks": [
     "Name all 10 loci in order, forwards and backwards, in under 20 seconds",
     "Recall a list of 10 random nouns with at least 8 correct, in order"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can store 20 items, including abstract words, and still have them the next day.",
    "how": [
     "Extend the palace to 20 loci by adding a second room or the street outside. Rehearse the new part on its own first.",
     "Convert abstract words into pictures by sound or symbol: justice becomes a judge's gavel, Tuesday becomes a tuba, gravity an apple falling on your head.",
     "Review on a schedule: walk the palace right after encoding, an hour later and the next morning.",
     "Build a second palace (your school, a friend's house) so you can alternate and let old images fade."
    ],
    "checks": [
     "Recall 20 random nouns in order after one hearing, with at most one miss",
     "Recall the same 20 the next morning with at most three misses",
     "Store 10 abstract words (honesty, Friday, electricity...) and recall all 10"
    ]
   },
   {
    "name": "Solid",
    "goal": "You use the method for real things and can memorise numbers.",
    "how": [
     "Memorise something you actually need: a talk outline (one locus per point), 20 vocabulary words, or an exam list.",
     "Learn the Major System: each digit is a consonant sound (1=t/d, 2=n, 3=m, 4=r, 5=l, 6=j/sh, 7=k/g, 8=f/v, 9=p/b, 0=s/z). Turn 2-digit numbers into words: 14 = tire, 92 = bun.",
     "Build images for 00 to 99 over a week, 15 a day, and drill them with flashcards until each comes instantly.",
     "Store a 20-digit number as 10 images on 10 loci."
    ],
    "checks": [
     "Give a 5-minute talk with no notes using a palace for the outline",
     "Recall a 20-digit number after 2 minutes of study",
     "Have a friend read you 20 items once and recite them forwards, then backwards"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You can memorise a shuffled deck of cards.",
    "how": [
     "Assign a person or object to each of the 52 cards (many people derive them from the Major System: the 3 of hearts = 'H3' = ham).",
     "Learn PAO (person-action-object) to pack three cards into one image per locus, so a deck fits in 18 loci.",
     "Time yourself on Memory League or a card-shuffling app and aim to halve your time each fortnight."
    ],
    "checks": [
     "Memorise a full shuffled deck in under 10 minutes with no errors",
     "Memorise 50 digits of pi or a phone book page and recall them a week later"
    ]
   }
  ],
  "session": "Two minutes walking an existing palace to warm up, then generate a fresh test list and encode it at a steady pace of about 10 seconds per item. Recall on paper, check, and spend the last few minutes redoing the images that failed with more absurd versions. Never reuse the same palace twice in one day.",
  "mistakes": [
   "Images too sensible: if 'bread' is just a loaf on the table it will be gone; make it a loaf the size of a car crushing the table.",
   "Loci too similar or too close together: pick spots that are physically distinct and a few steps apart.",
   "Reusing a palace the same day: old images ghost into the new list, so rotate between two or three palaces."
  ],
  "tips": [
   "Recall backwards once; it proves the images are really attached to the loci and not just remembered as a story.",
   "Put yourself or people you know in the images; emotional and personal details stick best."
  ],
  "res": [
   "a:Moonwalking with Einstein (Joshua Foer)",
   "v:Nelson Dellis memory palace tutorial",
   "w:Major System memory technique",
   "a:Memory League (training site)",
   "w:random noun generator"
  ],
  "next": [
   "remember-names",
   "mental-math",
   "survival-language"
  ]
 },
 {
  "id": "mental-math",
  "name": "Lightning Mental Math",
  "cat": "mind",
  "pitch": "Multiply two-digit numbers in your head, split bills instantly and estimate answers to within a few percent.",
  "what": "A small toolbox of techniques rather than raw talent: adding and multiplying left to right, rounding to a friendly number and correcting, shortcuts for multiplying by 5, 9, 11 and 25, squaring numbers near 50 and 100, and splitting hard products into easy pieces (the distributive law in disguise). On top of that sits estimation: rounding to one or two significant figures to get a fast, roughly right answer.",
  "why": "Tips, discounts, unit prices, travel times and sanity-checking a spreadsheet or a benchmark result all become instant. For a CS student it also pays off directly: back-of-envelope estimates (how many requests per second, how much memory) and quant interview arithmetic tests both reward exactly this. The tricks take minutes to learn; the speed comes from a couple of weeks of short drills.",
  "time": "2 to 3 weeks",
  "daily": "15 min",
  "cost": 0,
  "gear": [],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You add and subtract 2- and 3-digit numbers left to right without paper.",
    "how": [
     "Add from the big end: 47 + 38 = 70 + 15 = 85. Hundreds first, then tens, then units.",
     "Subtract by rounding: 1000 - 374 is easier as 999 - 374 + 1, and 83 - 29 as 83 - 30 + 1.",
     "Say the running total out loud. It frees working memory and stops you losing the intermediate number.",
     "Do 30 problems, then time 10 more."
    ],
    "checks": [
     "Ten 2-digit additions in under 40 seconds total, all correct",
     "Ten 3-digit subtractions from 1000 with no errors"
    ]
   },
   {
    "name": "Basics",
    "goal": "You multiply any 2-digit number by a 1-digit number in a few seconds and know the main shortcuts.",
    "how": [
     "Split and add: 67 x 8 = 480 + 56 = 536. Always do the tens part first.",
     "Round and compensate: 49 x 7 = 50 x 7 - 7 = 343; 98 x 6 = 600 - 12.",
     "Shortcuts: x5 is x10 then halve; x25 is x100 then quarter; for x11 on a 2-digit number, put the digit sum in the middle (52 x 11 = 5_7_2 = 572, carrying if the sum is over 9).",
     "Percentages: 10% is a decimal shift, 5% is half that, 15% is 10% plus half of it, 20% is double 10%.",
     "Drill one technique per day for 10 minutes with random numbers, then 5 minutes mixed."
    ],
    "checks": [
     "Twenty 2-digit x 1-digit problems, each under 5 seconds",
     "Calculate a 15% and 20% tip on any bill under 100 in under 5 seconds",
     "Do 10 x11 and x25 problems with no errors"
    ]
   },
   {
    "name": "Solid",
    "goal": "You do 2-digit x 2-digit multiplication and squares reliably in your head.",
    "how": [
     "Split one factor: 34 x 27 = 34 x 20 + 34 x 7 = 680 + 238 = 918. Hold the first part by saying it.",
     "Squares ending in 5: take the tens digit n, compute n x (n+1), append 25 (65 squared = 6 x 7 | 25 = 4225).",
     "Squares near 50: 53 squared = (25 + 3) | 3 squared = 2809. Learn all squares up to 25 by heart.",
     "Use the difference of squares for close pairs: 48 x 52 = 50 squared - 2 squared = 2496.",
     "Practise on Zetamac daily and log your score."
    ],
    "checks": [
     "Fifteen 2-digit x 2-digit products, each under 30 seconds, at least 13 correct",
     "Recite the squares from 11 to 25 without pausing",
     "Score 30 or more on the default 120-second Zetamac game"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You estimate fluently and know a party trick or two.",
    "how": [
     "Estimate with powers of ten: round each number to one significant figure, multiply, then adjust the exponent. Check how close you got.",
     "Learn the Doomsday rule to name the weekday of any date.",
     "Try 3-digit x 1-digit and squaring 3-digit numbers from Arthur Benjamin's book."
    ],
    "checks": [
     "Name the weekday of 5 random dates from 1900 to 2099 in under 30 seconds each",
     "Estimate 10 real-world products (for example, seconds in a year) to within 10% of the true value"
    ]
   }
  ],
  "session": "Two minutes of warm-up additions, then 10 minutes drilling today's technique with random numbers from a generator or Zetamac, saying intermediate results aloud. Finish with 3 minutes of mixed problems timed, and log the score so you can see the trend.",
  "mistakes": [
   "Working right to left like on paper: you have to hold every digit until the end; go left to right instead.",
   "Losing the intermediate result: say it out loud or under your breath before starting the next part.",
   "Learning ten tricks and drilling none: one technique practised to automatic is worth more than a list you half remember."
  ],
  "tips": [
   "Before any calculation, estimate first; if the exact answer is far from the estimate, you made an error.",
   "Practise on real numbers you meet: receipts, unit prices per kilo, train times."
  ],
  "res": [
   "a:Secrets of Mental Math (Arthur Benjamin)",
   "v:Arthur Benjamin mathemagic",
   "w:Zetamac arithmetic game",
   "w:Doomsday rule day of the week"
  ],
  "next": [
   "memory-palace",
   "spreadsheets",
   "rubiks-cube"
  ]
 },
 {
  "id": "rubiks-cube",
  "name": "Solve a Rubik's Cube",
  "cat": "mind",
  "pitch": "Solve a scrambled 3x3 cube from memory with the beginner's layer-by-layer method, then push toward sub-1-minute.",
  "what": "The beginner's method solves the cube in seven stages: white cross, white corners, middle-layer edges, yellow cross, yellow edges, yellow corner positions and yellow corner orientation. The first stages are intuitive; the last layer uses four or five short algorithms (memorised move sequences) written in standard notation, where R means turn the right face clockwise, R' anticlockwise and R2 twice.",
  "why": "Most people get their first unaided solve within a week of short sessions, which makes it one of the fastest 'I could never do that' skills to tick off. It trains pattern recognition and spatial reasoning, and the path from beginner to speedsolving is long and well mapped if you get hooked.",
  "time": "1 to 2 weeks",
  "daily": "30 min",
  "cost": 10,
  "gear": [
   "A 3x3 speed cube (a budget magnetic cube such as a MoYu RS3M or GAN entry model turns far better than an original)"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can read notation and solve the white cross and first layer.",
    "how": [
     "Learn notation: U, D, L, R, F, B for each face, a plain letter is clockwise when looking at that face, an apostrophe is anticlockwise, 2 is a half turn.",
     "Make a daisy: bring the four white edges around the yellow centre, then turn each down to the white side when its side colour matches the centre below. That gives a white cross with matching sides.",
     "Insert white corners: hold the target slot at front-right-bottom, put the corner above it, and repeat R U R' U' until it drops in correctly.",
     "Do the first layer five times from scramble, slowly."
    ],
    "checks": [
     "Perform R U R' U' six times and return to a solved cube",
     "Complete the white cross with matching side centres from a scramble",
     "Complete the whole first layer from a scramble without help"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can solve the first two layers and the yellow cross.",
    "how": [
     "Middle layer: find an edge without yellow on the top, match it to its centre, and insert it with U R U' R' U' F' U F (to the right) or the mirror U' L' U L U F U' F' (to the left).",
     "Yellow cross: hold the case correctly (line horizontal, L shape at back-left) and use F R U R' U' F'. Dot, L and line cases each need it once or twice.",
     "Learn each algorithm in chunks of four moves and say them in rhythm.",
     "Repeat the full first-two-layers process from fresh scrambles until it needs no notes."
    ],
    "checks": [
     "Solve the first two layers from a scramble with no notes",
     "Make the yellow cross from all three starting cases (dot, L, line)",
     "Know the four middle-layer and yellow-cross algorithms by heart"
    ]
   },
   {
    "name": "Solid",
    "goal": "You solve the full cube from any scramble with no notes.",
    "how": [
     "Yellow edges: turn U until two edges match their centres. If the two are adjacent, hold them at the back and right and do R U R' U R U2 R' U. If they are opposite, do it once from any angle, then repeat with the adjacent case.",
     "Position corners: U R U' L' U R' U' L cycles three corners; hold a correctly placed corner at front-right-top.",
     "Orient corners: hold the cube with yellow on top, put an unsolved corner at front-right-top and repeat R' D' R D until it is yellow on top. Turn only U to bring the next corner there. The cube looks scrambled midway; keep going.",
     "Time solves with csTimer and keep a log of averages of five."
    ],
    "checks": [
     "First full solve without notes or video",
     "Five solves in a row without looking anything up",
     "An average of five under 3 minutes"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You move toward a sub-1-minute average with CFOP basics.",
    "how": [
     "Learn intuitive F2L: pair each white corner with its middle-layer edge and insert both at once.",
     "Learn 4-look last layer: 2-look OLL (about 10 algorithms) and 2-look PLL (about 6).",
     "Plan your cross during inspection and solve it in 8 moves or fewer."
    ],
    "checks": [
     "An average of five under 1 minute",
     "Solve the cross in 8 moves or fewer after 15 seconds of inspection on 5 scrambles"
    ]
   }
  ],
  "session": "Warm up with three slow full solves. Spend 15 minutes on the current weakest stage, setting it up repeatedly and solving only that part. Finish with five timed solves and note the average.",
  "mistakes": [
   "Changing grip mid-algorithm: keep the same face toward you for the whole sequence or the moves mean something else.",
   "Memorising the first two layers as algorithms: understand why the moves work and they will stop going wrong.",
   "Panicking during corner orientation when the bottom looks scrambled: finish all corners and it restores itself.",
   "Rushing to speed before the method is automatic: slow, pause-free solves get faster sooner than frantic ones."
  ],
  "tips": [
   "Lube and tension matter less than a decent magnetic cube; a cheap one is fine.",
   "If the last layer goes wrong, redo the current stage from the start rather than guessing.",
   "J Perm's beginner tutorial uses the same stages as this guide, so it is a good reference."
  ],
  "res": [
   "v:J Perm beginner Rubik's cube tutorial",
   "w:ruwix beginner method",
   "w:csTimer",
   "v:J Perm intuitive F2L"
  ],
  "next": [
   "speed-chess",
   "pen-spinning",
   "juggling"
  ]
 },
 {
  "id": "chess-tactics",
  "name": "Chess Tactics",
  "cat": "mind",
  "pitch": "Stop hanging pieces and start winning material with forks, pins, skewers and mating patterns.",
  "what": "Most games below about 1500 are decided by tactics: short forcing sequences (checks, captures, threats) that win material or mate. The core motifs are the fork, pin, skewer, discovered attack, double attack, removing the defender, deflection and the standard mates (back rank, smothered, ladder). Tactical skill is pattern recognition built from many puzzles, plus a habit of checking forcing moves before every move in your own games.",
  "why": "Tactics give the biggest rating gain per hour of study for a beginner or improving player, far more than openings. Chess is free, endlessly deep and social, and puzzle work trains calculation and focus that carry over to other problem solving.",
  "time": "4 to 8 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "A free Lichess or Chess.com account"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can recognise a fork, a pin and a skewer and explain each one.",
    "how": [
     "Read the Lichess practice pages on forks, pins and skewers.",
     "Do 20 puzzles from the Lichess 'Fork' theme. Before moving, say what the tactic is and what it wins.",
     "Learn the distinction: a pin has the more valuable piece behind, a skewer has it in front.",
     "Play one 10+5 game and look for these patterns for both sides."
    ],
    "checks": [
     "Solve 20 fork puzzles with at least 15 right first try",
     "Explain the difference between a pin and a skewer with a board example"
    ]
   },
   {
    "name": "Basics",
    "goal": "You check forcing moves before every move and have worked every core theme.",
    "how": [
     "Use the blunder check before each move in your games: what checks, captures and threats does my opponent have, and what do I have.",
     "Work through one theme a day: discovered attack, double attack, removing the defender, deflection, back-rank mate, smothered mate.",
     "Do 25 to 40 puzzles a day; calculate the whole line before you touch a piece.",
     "Play 15+10 or slower so there is time to use the checklist. Avoid bullet."
    ],
    "checks": [
     "Complete 20 puzzles in each of six named Lichess themes",
     "Play three 15+10 games without hanging a piece to a one-move tactic",
     "Your Lichess puzzle rating rises by at least 100 from its starting point"
    ]
   },
   {
    "name": "Solid",
    "goal": "You spot two- and three-move combinations in your own games and learn from losses.",
    "how": [
     "Review every loss: find the move where the evaluation swung, usually one missed tactic, and write a one-line note.",
     "Do mate-in-2 and mate-in-3 puzzles without moving pieces to build visualisation.",
     "Start a fixed puzzle set (for example 300 puzzles) and repeat it until you solve it faster each time.",
     "Play at least three rated games a week at 10+5 or slower."
    ],
    "checks": [
     "Solve 10 mate-in-2 puzzles in a row without moving pieces on the board",
     "Write a short review note for 10 consecutive losses",
     "Gain 100 rating points in your main time control"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You build depth: endgames, a small opening repertoire and longer calculation.",
    "how": [
     "Work through the Woodpecker Method or Chess Steps for structured, repeated tactical sets.",
     "Learn basic endgames: king and pawn opposition, the Lucena and Philidor rook endings.",
     "Choose one opening as White and one defence against e4 and d4, and learn ideas rather than long lines."
    ],
    "checks": [
     "Win the king and pawn versus king ending against the engine from a winning position",
     "Reach a puzzle rating 300 above your starting point"
    ]
   }
  ],
  "session": "Ten minutes on today's theme, 10 minutes of mixed rated puzzles where you calculate fully before moving, then either one 10+5 game or a review of a recent loss. End by noting one pattern you missed.",
  "mistakes": [
   "Guessing on puzzles: you train the hope reflex; calculate the opponent's best reply before moving.",
   "Playing lots of bullet: it reinforces impulse moves; keep most games 10+5 or longer.",
   "Studying openings first: below 1500 almost every game is decided by a tactic, not the opening.",
   "Playing on after two losses in a row while tilted: stop and do puzzles instead."
  ],
  "tips": [
   "Whenever two enemy pieces are on the same line or a knight-move apart, look for a fork or skewer.",
   "Undefended pieces are targets: scan for loose pieces on both sides every move.",
   "Checks first: most combinations start with a check, so look at every check even if it seems silly."
  ],
  "res": [
   "w:Lichess puzzle themes",
   "w:Lichess practice",
   "v:GothamChess tactics for beginners",
   "w:Chess Steps method",
   "a:The Woodpecker Method (Smith and Tikkanen)"
  ],
  "next": [
   "speed-chess",
   "rubiks-cube",
   "memory-palace"
  ]
 },
 {
  "id": "morse-code",
  "name": "Morse Code",
  "cat": "mind",
  "pitch": "Send and receive messages by sound, light or tapping, and read the whole alphabet at a real speed.",
  "what": "An encoding of letters and numbers as short (dit) and long (dah) signals. The right way to learn it is by ear with the Koch method: characters are sent at full speed (about 20 words per minute) from day one, you start with just two letters, and you add one only when you copy the current set at 90%. Farnsworth spacing stretches the gaps between characters so you have time to think while each letter still sounds like a single rhythm.",
  "why": "It is a genuinely useful emergency skill (SOS by torch, whistle or tapping), a strong exercise in auditory pattern recognition, a private language with friends and the entry point to CW on ham radio. Learning it by sound makes it fast; learning from a chart produces a slow lookup habit that is hard to unlearn.",
  "time": "4 to 6 weeks",
  "daily": "15 min, ideally twice",
  "cost": 0,
  "gear": [
   "Headphones",
   "A Koch-method trainer (LCWO.net or an app)"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You recognise K and M by sound at full character speed and know SOS.",
    "how": [
     "Make a free LCWO account and start Koch lesson 1 at 20 wpm character speed with about 10 wpm effective (Farnsworth) speed.",
     "Write each letter as you hear it; if you miss one, put a dash and move on instead of thinking about it.",
     "Learn SOS as one rhythm: di-di-dit dah-dah-dah di-di-dit, with no gaps inside it.",
     "Never look at a dot-dash chart; think of C as dah-di-dah-dit, a sound."
    ],
    "checks": [
     "Copy a 1-minute K and M group test at 90% or better",
     "Tap SOS on a table as one smooth rhythm"
    ]
   },
   {
    "name": "Basics",
    "goal": "You know about 10 to 12 characters by ear.",
    "how": [
     "Follow the LCWO Koch order (K, M, U, R, E, S, N, A, P, T, L, W...) and add a letter only when you score 90%.",
     "Do two short sessions a day rather than one long one; the ear learns between sessions.",
     "Tap or whistle the letters you know while walking to build sending rhythm.",
     "Copy short common words (THE, AND, ARE, YOU) and notice they start to sound like single words."
    ],
    "checks": [
     "Pass the 90% threshold on a lesson with 10 or more characters",
     "Send your first name by tapping, timed so a trainer app decodes it correctly",
     "Two weeks with at least one session every day"
    ]
   },
   {
    "name": "Solid",
    "goal": "You copy the full alphabet and numbers at 15 wpm or better.",
    "how": [
     "Keep adding characters through all 26 letters, the 10 digits and the full stop, comma, question mark and slash.",
     "Expect a plateau around 12 to 15 characters; keep doing short sessions and it breaks.",
     "Start copying random words and short sentences instead of letter groups.",
     "Practise sending: a straight key app or tapping, aiming for even spacing."
    ],
    "checks": [
     "Copy random letters from the full alphabet at 90% at 20 wpm character speed",
     "Copy a 1-minute plain English text at 15 wpm effective speed",
     "Send a 20-word message that a decoder app reads without errors"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You head toward head copy and real radio contacts.",
    "how": [
     "Practise head copy: listen to words and sentences without writing anything down.",
     "Listen to real CW on a web SDR (search WebSDR) and pick out callsigns.",
     "If you want to transmit, study for an amateur radio licence; CW Academy runs free classes."
    ],
    "checks": [
     "Head-copy common words at 20 wpm without writing",
     "Pick out three callsigns from live CW on a web SDR"
    ]
   }
  ],
  "session": "Ten minutes of the current Koch lesson in headphones, writing what you hear without hesitating. Check the score; if 90% or better, move to the next lesson. Spend the last few minutes sending a few words by tapping.",
  "mistakes": [
   "Learning from a chart: you end up counting dits; learn by sound only.",
   "Slowing the characters down: slow characters break into dots and dashes; keep characters fast and stretch only the gaps.",
   "Long sessions: after 15 minutes accuracy drops; two short sessions beat one long one.",
   "Stopping when you miss a letter: write a dash and catch the next one, or you lose the next three as well."
  ],
  "tips": [
   "Copy on a laptop keyboard with LCWO if your handwriting is slow; it removes the bottleneck.",
   "A plateau is normal; it almost always breaks with a few more days of short sessions.",
   "The most common letters (E, T, A, I, N) have the shortest codes, so word practice moves fast."
  ],
  "res": [
   "w:LCWO learn CW online",
   "w:Koch method Morse",
   "a:Morse Mania (app)",
   "w:CW Academy CWops",
   "w:WebSDR"
  ],
  "next": [
   "touch-typing",
   "sign-language",
   "finger-whistle"
  ]
 },
 {
  "id": "cryptic-crosswords",
  "name": "Cryptic Crosswords",
  "cat": "mind",
  "pitch": "Crack British cryptic crossword clues, where every clue is a small wordplay riddle with a fair answer.",
  "what": "Each cryptic clue has two parts that both lead to the answer: a straight definition at the start or end, and wordplay that builds the same word. The wordplay uses a dozen standard devices: anagrams, hidden words, containers (one word inside another), reversals, homophones, charades (parts joined end to end), deletions, double definitions and a stock of abbreviations. Indicator words tell you which device is in use. Once you know the conventions, clues that look like nonsense become solvable.",
  "why": "It is one of the most satisfying word puzzles there is, and it trains lateral thinking, vocabulary and the habit of reading a sentence in more than one way. A daily puzzle is a cheap, lifelong hobby, and it is a good shared activity with a friend or partner.",
  "time": "3 to 6 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "Free online puzzles (the Guardian Quiptic is the beginner one)",
   "A pencil or the online grid"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can split a clue into definition and wordplay and solve simple anagrams and hidden words.",
    "how": [
     "Read a beginner's guide to the anatomy of a clue. Example: 'Quiet, confused, listen (6)' is SILENT: 'quiet' is the definition, 'confused' is the anagram indicator and LISTEN is the anagram fodder.",
     "Look for the definition at the start or end of every clue first.",
     "Learn the common anagram indicators (broken, wild, mixed, strange, confused) and hidden-word indicators (some, partly, in, held by).",
     "Do 10 anagram clues and 10 hidden-word clues from a guide or Quiptic, revealing freely."
    ],
    "checks": [
     "Mark definition and wordplay for 10 clues before checking",
     "Solve 5 anagram clues with no help"
    ]
   },
   {
    "name": "Basics",
    "goal": "You know all the main devices and can finish part of a Quiptic.",
    "how": [
     "Learn containers (in, holding, about), reversals (back, returns, up in a down clue), homophones (we hear, reportedly) and charades.",
     "Start an abbreviation sheet: sailor = AB or TAR, river = R, quiet = P, soft = P, about = C or RE, worker = ANT, the French = LE or LA.",
     "Attempt a Quiptic for 30 minutes, then use reveal, and for every revealed clue work out why it is correct.",
     "Read the Fifteensquared blog entry for that puzzle to see each clue explained."
    ],
    "checks": [
     "Keep an abbreviation sheet of at least 40 entries",
     "Solve 8 or more clues of a Quiptic with no reveals",
     "Explain the wordplay of every answer in one full puzzle using the blog"
    ]
   },
   {
    "name": "Solid",
    "goal": "You finish a Quiptic and understand most of the wordplay on your own.",
    "how": [
     "Practise clues that combine devices, such as an anagram inside a container.",
     "Use crossing letters: fill easy clues first, then the hard ones with checkers in place.",
     "Learn setters' tricks of surface reading: a word like 'flower' may mean a river (it flows), 'number' may mean an anaesthetic.",
     "Do a Quiptic or easy cryptic every day for two weeks."
    ],
    "checks": [
     "Complete a full Quiptic with three reveals or fewer",
     "Explain the wordplay for every answer you entered",
     "Solve at least half of a Guardian weekday cryptic"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You solve harder puzzles and try writing clues.",
    "how": [
     "Move on to the Guardian weekday cryptic, the Times or the Financial Times.",
     "Read Times for the Times blog posts to learn harder setters' habits.",
     "Write one clue a day for a word you like, using a device you find hard."
    ],
    "checks": [
     "Finish a Guardian weekday cryptic unaided",
     "Write five clues a friend can solve and agrees are fair"
    ]
   }
  ],
  "session": "Thirty minutes on one puzzle: first pass reading every clue for definition and indicators, second pass using crossing letters, then reveal what is left and spend the final 10 minutes working out each revealed answer with the blog.",
  "mistakes": [
   "Reading the clue as a normal sentence: the surface meaning is a decoy; split it into parts.",
   "Forgetting the definition can be at either end: try both before giving up on a clue.",
   "Revealing without studying the answer: a reveal is only useful once you know why the answer fits.",
   "Starting with hard setters: jump to the Times too early and you learn nothing; stay on the Quiptic until you finish it."
  ],
  "tips": [
   "Every word in a good clue has a job; if one seems spare, it is probably an indicator.",
   "Count the letters given in brackets; an anagram must use exactly the same number.",
   "Solve with someone else; explaining a clue out loud locks in the device."
  ],
  "res": [
   "w:Guardian Quiptic",
   "w:Fifteensquared blog",
   "w:Times for the Times blog",
   "v:Cracking the Cryptic how to solve cryptic crosswords",
   "w:cryptic crossword abbreviations list"
  ],
  "next": [
   "flash-fiction",
   "regex",
   "memory-palace"
  ]
 },
 {
  "id": "constellations",
  "name": "Read the Night Sky",
  "cat": "mind",
  "pitch": "Find north without a phone and name 15 constellations, 10 bright stars and whatever planets are up.",
  "what": "Learning a few anchor patterns (the Big Dipper, Cassiopeia, Orion, the Summer Triangle, the Great Square of Pegasus) and star-hopping from them to their neighbours using lines and arcs. Alongside that, you learn how the sky moves: it turns around the celestial pole once a day, shifts about two hours earlier each month, and the planets wander along a single band called the ecliptic. This guide assumes the northern hemisphere; southern observers use the Southern Cross and Pointers instead of Polaris.",
  "why": "Every clear night becomes something you can read instead of a scatter of dots. It gives you a reliable direction without a phone, makes camping and late walks better, and is a lovely thing to show someone. It also builds an intuitive feel for Earth's rotation, seasons and orbit that most people never get.",
  "time": "3 to 5 weeks (weather dependent)",
  "daily": "20 min on clear nights",
  "cost": 0,
  "gear": [
   "A free sky app (Stellarium or SkyView) for checking",
   "A red torch or red screen filter",
   "Warm clothes"
  ],
  "safety": "Never point binoculars or a camera at or near the Sun. Dress for cold, and if you go somewhere dark, tell someone and watch your footing.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can find north from the stars and name three patterns.",
    "how": [
     "Go out away from direct lights and give your eyes 15 to 20 minutes to adapt. Use only red light from now on; one look at a white screen resets it.",
     "Find the Big Dipper (the seven bright stars of the Plough in Ursa Major). Follow the two stars at the end of its bowl about five times their gap to Polaris, the North Star.",
     "Find Cassiopeia, the W shape on the opposite side of Polaris from the Dipper.",
     "Drop a line from Polaris to the horizon: that point is due north. Your latitude roughly equals Polaris's height above the horizon."
    ],
    "checks": [
     "Point to Polaris in under a minute without the app",
     "Point to due north on the horizon and confirm with a compass",
     "Name the Big Dipper and Cassiopeia and point to both"
    ]
   },
   {
    "name": "Basics",
    "goal": "You know the seasonal anchors for this time of year and three star hops.",
    "how": [
     "In the app, find which big pattern is up in the evening now: Orion in winter, the Summer Triangle (Vega, Deneb, Altair) in summer and autumn, Leo and the Dipper high in spring.",
     "Learn three hops: follow the Dipper's handle in an arc to Arcturus, then on to Spica; Orion's belt points up-right to Aldebaran and down-left to Sirius.",
     "Find first with your eyes, then check with the app. Using the app to find stops you learning.",
     "Note star colours: Betelgeuse and Aldebaran are orange, Rigel and Vega blue-white."
    ],
    "checks": [
     "Name the anchor pattern of the current season and point to it unaided",
     "Complete three star hops from memory",
     "Name five bright stars and state the colour of each"
    ]
   },
   {
    "name": "Solid",
    "goal": "You know 15 constellations, 10 named stars and can pick out planets.",
    "how": [
     "Planets do not twinkle much, are often brighter than nearby stars and sit along the ecliptic (the line the Sun and Moon follow). Venus is the brilliant evening or morning star; Jupiter is steady and bright.",
     "Learn which way the sky turns: stars rise in the east and the whole sky rotates anticlockwise around Polaris.",
     "Learn the myth behind five constellations; stories make shapes stick."
    ],
    "checks": [
     "Name and point to 15 constellations across at least two months of sky",
     "Identify every naked-eye planet that is up on a given night",
     "Give someone a 10-minute sky tour without opening the app"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You hunt deep-sky objects with binoculars.",
    "how": [
     "Borrow or buy 7x50 or 10x50 binoculars and brace your elbows on something.",
     "Find the Pleiades, the Orion Nebula below the belt, and the Andromeda Galaxy using the hop from Cassiopeia or Pegasus.",
     "Look up the Messier list and tick objects off over a season."
    ],
    "checks": [
     "See the Andromeda Galaxy as a faint smudge",
     "Log 10 Messier objects with date and how you found them"
    ]
   }
  ],
  "session": "Step out, let your eyes adapt while you find Polaris, then review the anchors you already know. Learn one new hop or constellation from the anchor, confirm it in the app on red mode, and write a one-line log entry. Cloudy nights: do the same in Stellarium set to your location and time.",
  "mistakes": [
   "Using a bright phone screen: it destroys dark adaptation; use red mode or a red torch.",
   "Learning from charts of the wrong season: learn what is up tonight, at the time you actually go out.",
   "Expecting to see textbook pictures under light pollution: learn bright anchors first and use them to locate faint patterns."
  ],
  "tips": [
   "Your fist held at arm's length covers about 10 degrees of sky; use it to measure hops.",
   "The Moon washes out faint stars; new Moon weeks are best for learning faint patterns.",
   "H. A. Rey's The Stars redraws constellations so they actually look like their names."
  ],
  "res": [
   "a:Stellarium",
   "a:The Stars: A New Way to See Them (H. A. Rey)",
   "v:how to find constellations for beginners",
   "w:Messier objects binoculars list",
   "w:light pollution map"
  ],
  "next": [
   "survival-language",
   "phone-photography",
   "knots"
  ]
 },
 {
  "id": "juggling",
  "name": "Juggle Three Balls",
  "cat": "body",
  "pitch": "Juggle the three-ball cascade for a minute or more, start and stop on purpose, and add a few tricks.",
  "what": "The cascade is the basic three-ball pattern: each ball is thrown from one hand in an arc to the other, peaking just above head height, crossing in a figure of eight. The rule that makes it work is timing: you throw a ball when the incoming ball reaches its peak, never when it lands. You build it from one ball, to two, to a three-ball flash, to continuous juggling.",
  "why": "It is a fast, clear progression where you can feel yourself improving in days, it builds hand-eye coordination and rhythm, and it is meditative once the pattern runs. It also teaches a useful lesson about learning: the throw, not the catch, is the skill.",
  "time": "1 to 3 weeks",
  "daily": "15 min",
  "cost": 0,
  "gear": [
   "3 beanbags or juggling balls (rolled socks or oranges work)",
   "A bed or sofa to stand in front of"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You throw one and two balls in a consistent arc and understand the timing.",
    "how": [
     "One ball: throw from hand to hand in an arc peaking just above eye level, hands at waist height. Every throw should look identical.",
     "Throw from the inside of your hand toward the outside of the other, so the path crosses in front of you.",
     "Two balls: throw ball one; when it peaks, throw ball two under it toward the other hand. Catch, catch, stop. Start with each hand in turn.",
     "Stand facing a bed or wall so the pattern cannot drift forward."
    ],
    "checks": [
     "Twenty one-ball throws in a row where every peak is at the same height",
     "Ten clean two-ball exchanges starting with the right hand and ten with the left"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can flash three and string together your first runs.",
    "how": [
     "Flash: two balls in the dominant hand, one in the other. Throw right, left, right, each when the previous one peaks, and catch all three. Count it a win even if messy.",
     "Once the flash is clean, keep going: aim for 6 catches, then 10.",
     "When it falls apart, look at where: a ball thrown too far forward or too low is the cause, not the drop.",
     "Keep your eyes on the peaks, not your hands."
    ],
    "checks": [
     "Ten clean flashes in a row",
     "A run of 10 catches",
     "A run of 20 catches"
    ]
   },
   {
    "name": "Solid",
    "goal": "You juggle the cascade continuously and stop when you choose.",
    "how": [
     "Push run length in short sets: 5 minutes, then a break.",
     "Practise stopping on purpose: catch the last two balls in one hand and freeze.",
     "Work on height control: do runs where throws peak low, then high.",
     "Film from the front to check the pattern is symmetrical."
    ],
    "checks": [
     "Fifty consecutive catches",
     "Start and stop cleanly on purpose five times in a row",
     "One minute of continuous juggling"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You add tricks and take on new patterns.",
    "how": [
     "Learn the reverse cascade (throw over the top instead of from the inside), then over-the-top single throws.",
     "Try columns and the half shower, then Mills Mess.",
     "Learn siteswap notation (the cascade is 3, the tricks 441 and 531 are good next steps) and check patterns in Juggling Lab."
    ],
    "checks": [
     "Juggle 20 catches of the reverse cascade",
     "Perform 441 or 531 five times in a row within a cascade"
    ]
   }
  ],
  "session": "A few minutes of one- and two-ball warm-up, then focused attempts at the current stage, counting catches. Stop each attempt on the first bad throw rather than chasing it. Finish with your best run of the day and stop before you get sloppy.",
  "mistakes": [
   "Throwing when a ball lands instead of when it peaks: the pattern collapses; say 'throw' at each peak.",
   "Pattern drifting forward: you are throwing forward; practise facing a wall or bed.",
   "Passing the ball across instead of throwing it: both hands throw upward in arcs; neither hand hands off.",
   "Long frustrated sessions: stop when you start chasing balls; short sessions learn faster."
  ],
  "tips": [
   "Beanbags beat bouncy balls because they do not roll away.",
   "If you keep chasing forward, try juggling while kneeling on a bed.",
   "Your peak is the whole pattern; if peaks are consistent, catches follow."
  ],
  "res": [
   "v:learn to juggle 3 balls beginner",
   "w:Juggling Lab siteswap animator",
   "v:reverse cascade juggling tutorial",
   "w:siteswap notation beginner guide"
  ],
  "next": [
   "pen-spinning",
   "jump-rope",
   "card-magic"
  ]
 },
 {
  "id": "handstand",
  "name": "Hold a Handstand",
  "cat": "body",
  "pitch": "Build from a safe wall hold to a freestanding handstand of 10 seconds or more.",
  "what": "A handstand is a straight-body balance on the hands with arms locked, shoulders pushed up to the ears, ribs pulled in and legs squeezed together. It is built in stages: wrist preparation, a hollow body line, the chest-to-wall hold, a safe bail, kick-ups, and finally balancing freestanding by pressing through the fingers when you tip toward your back and the heel of the hand when you tip toward your belly. Expect weeks to months for the freestanding hold.",
  "why": "It builds overhead shoulder strength, core control and body awareness, and it is the gateway skill for most hand balancing and gymnastics. It needs no equipment, and the progress is very measurable: seconds on the wall, then seconds off it.",
  "time": "2 to 4 months",
  "daily": "20 min, 4 to 5 days a week",
  "cost": 0,
  "gear": [
   "A clear wall",
   "A soft floor, mat or grass"
  ],
  "safety": "Warm up wrists every session and stop if you feel sharp wrist or shoulder pain. Learn to bail (cartwheel or step out) before kicking up away from the wall, and practise with clear space around you. Avoid if you have high blood pressure or eye conditions made worse by being upside down, unless a doctor clears it.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can warm up your wrists, hold a hollow body and bail safely from a kick.",
    "how": [
     "Wrist warm-up: circles, gentle palm-down and palm-up rocks on all fours, and finger lifts, about 3 minutes.",
     "Hollow body hold on your back: lower back pressed to the floor, arms overhead, legs straight and low. 3 x 20 seconds.",
     "Plank and shoulder taps to load the wrists: 3 x 30 seconds.",
     "Bail drill: from a lunge, kick up a little, turn one hand out and step down sideways like a half cartwheel. Practise both sides 10 times."
    ],
    "checks": [
     "Hold a hollow body for 30 seconds with lower back on the floor",
     "Bail out sideways from a kick-up on both sides without hesitation"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can hold a straight chest-to-wall handstand for 30 seconds.",
    "how": [
     "Wall walk: start in a push-up position with feet at the wall, walk feet up and hands in until your chest faces the wall, hands about a hand-length from it.",
     "In the hold: arms locked, push the floor away so shoulders reach the ears, ribs in, glutes squeezed, toes pointed. Look at the floor between your hands.",
     "3 to 5 holds per session, stopping each before the line breaks.",
     "Avoid back-to-wall holds for now; they teach a banana-shaped arch."
    ],
    "checks": [
     "Walk up to chest-to-wall and back down with control",
     "Hold a chest-to-wall handstand for 30 seconds with hands within 15 cm of the wall",
     "A side-on video shows a straight line from wrists to ankles"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can find balance away from the wall and hold freestanding for 10 seconds.",
    "how": [
     "Toe pulls: in the chest-to-wall hold, pull one foot then both off the wall and balance using finger pressure. Count seconds.",
     "Kick-ups facing away from the wall with a soft tap, then kick-ups to free balance in open space with the bail ready.",
     "Balance by hand: falling toward your back, press with fingertips; falling toward your belly, push through the heel of the hand. Keep the arms locked.",
     "Do many short attempts (20 to 30 per session) rather than a few long ones."
    ],
    "checks": [
     "Hold a 60-second chest-to-wall handstand",
     "Five seconds balanced off the wall with both feet free",
     "A freestanding hold of 10 seconds from a kick-up"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You make it consistent and start on transitions.",
    "how": [
     "Aim for a reliable 30-second hold, then handstand walking a few steps.",
     "Train shoulder flexibility (arms overhead against a wall) to straighten the line.",
     "Start press work: tuck press against the wall, then straddle press negatives."
    ],
    "checks": [
     "Eight out of ten kick-ups result in a 10-second hold",
     "Walk 5 metres on your hands"
    ]
   }
  ],
  "session": "Three minutes of wrist and shoulder warm-up, a couple of hollow holds, then 10 to 15 minutes of skill work at your current stage (wall holds, toe pulls or kick-ups), resting between efforts. Finish with a short wrist stretch. Film one attempt a week from the side to check your line.",
  "mistakes": [
   "Bent arms: you cannot balance with bent elbows; lock them and push the floor away.",
   "Arching the back like a banana: pull ribs in and squeeze glutes, and train chest-to-wall, not back-to-wall.",
   "Hands too far from the wall in wall holds: walk them in until your body is nearly vertical.",
   "Kicking up too hard and too rarely out of fear: drill the bail until falling is boring, then take many small kicks.",
   "Training on sore wrists: rest a day and warm up longer; pain is a stop sign."
  ],
  "tips": [
   "Spread your fingers wide and grip the floor; the fingers are your balance controls.",
   "Short, frequent practice beats long sessions; balance is a nervous system skill.",
   "Look at a spot slightly ahead of your hands, not at your feet."
  ],
  "res": [
   "v:GMB handstand progression",
   "v:Handstand Factory wrist warm up",
   "v:chest to wall handstand tutorial",
   "v:Tom Merrick handstand"
  ],
  "next": [
   "cartwheel",
   "backflip",
   "muscle-up"
  ]
 },
 {
  "id": "jump-rope",
  "name": "Jump Rope Like a Boxer",
  "cat": "body",
  "pitch": "Skip smoothly and quietly for five minutes straight with the boxer step, criss-cross and a first double-under.",
  "what": "Rhythmic skipping with good technique: elbows close to the ribs, hands at hip height, the rope turned by the wrists, and tiny hops of 2 to 3 cm on the balls of the feet. On top of the basic bounce you learn footwork (the boxer skip, alternating feet, high knees), rope tricks (side swing, criss-cross) and eventually the double-under, where the rope passes twice per jump.",
  "why": "Ten minutes of rope is a hard, efficient cardio session you can do almost anywhere with a ten-dollar tool, and it builds foot speed, calf and ankle resilience and coordination. Once the footwork flows it becomes rhythmic and fun rather than a chore.",
  "time": "3 to 5 weeks",
  "daily": "15 min",
  "cost": 10,
  "gear": [
   "A speed rope sized so the handles reach your armpits when you stand on the middle",
   "Trainers",
   "A hard, flat floor (wood, rubber or smooth concrete)"
  ],
  "safety": "Build volume gradually; calves and Achilles tendons take a few weeks to adapt, and doing too much too soon causes shin splints. Avoid jumping on very hard concrete for long sessions.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can size the rope and bounce for 30 seconds without tripping.",
    "how": [
     "Size the rope: step on the middle, pull the handles up; they should reach your armpits. Shorten with the adjusters.",
     "Shadow jump with no rope for 1 minute: small hops on the balls of your feet, heels off the floor, wrists making small circles.",
     "Basic bounce with the rope in sets of 30 seconds on, 30 seconds off, 8 to 10 rounds.",
     "Jump only as the rope approaches your feet; it should barely clear them."
    ],
    "checks": [
     "Thirty seconds of basic bounce with no trips",
     "Landings are quiet enough that someone in the next room cannot hear them"
    ]
   },
   {
    "name": "Basics",
    "goal": "You have a steady rhythm and the boxer skip.",
    "how": [
     "Basic bounce in 45-second rounds.",
     "Boxer skip: shift weight from one foot to the other every turn, with the other foot lightly touching; it is what lets boxers skip for minutes.",
     "Alternating feet: a light running step in place, one foot per turn.",
     "Use music around 140 to 160 BPM to lock in timing."
    ],
    "checks": [
     "One minute of boxer skip with no trips",
     "One minute of alternating feet",
     "Three minutes total within a 4-minute window"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can skip for 5 minutes mixing footwork and simple tricks.",
    "how": [
     "Side swing: bring both hands to one side and swing the rope beside you, then the other side, then open into a jump.",
     "Criss-cross: cross your arms at the elbows as the rope comes over, jump through, then uncross.",
     "Build a combination: 20 basic, 20 boxer, 2 side swings, 1 criss-cross, and repeat.",
     "Work 3-minute rounds with 1 minute rest, like boxing rounds."
    ],
    "checks": [
     "Five minutes continuous with no more than three trips",
     "Five criss-crosses in a row",
     "Three 3-minute rounds in one session"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You can do double-unders and longer combinations.",
    "how": [
     "Double-unders: jump slightly higher with a fast wrist flick; first try single, single, double.",
     "Learn crossovers flowing into side swings, and the EB (one arm in front, one behind).",
     "Add 10-minute steady sessions as conditioning."
    ],
    "checks": [
     "Ten consecutive double-unders",
     "Ten minutes of continuous skipping"
    ]
   }
  ],
  "session": "Two minutes of ankle circles and shadow jumping, then 10 minutes of intervals at your current stage (30 to 60 seconds on, equal rest), with one footwork or trick focus per day. End with 2 minutes of calf and Achilles stretching.",
  "mistakes": [
   "Turning the rope with the arms: big arm circles tire you and widen the rope; keep elbows in and turn from the wrists.",
   "Jumping too high: 2 to 3 cm is enough; big jumps waste energy and stress the calves.",
   "Rope too long: it hits the floor far in front and slows down; shorten it to armpit height.",
   "Landing on flat feet or heels: stay on the balls of your feet with soft knees."
  ],
  "tips": [
   "Tripping on the heels usually means you are jumping too early; wait for the rope.",
   "A slightly heavier rope gives more feedback for beginners than a thin cable.",
   "Sore calves in week one are normal; take a rest day if they are tight."
  ],
  "res": [
   "v:Jump Rope Dudes beginner tutorial",
   "v:boxer skip tutorial",
   "v:double under tutorial beginners",
   "w:jump rope sizing chart"
  ],
  "next": [
   "juggling",
   "pistol-squat",
   "freestyle-swimming"
  ]
 },
 {
  "id": "flexibility",
  "name": "Touch Your Toes (and More)",
  "cat": "body",
  "pitch": "Get your palms toward the floor and loosen hips and upper back with a daily 15-minute routine.",
  "what": "A structured routine for the areas desk-sitting and climbing tighten: hamstrings, hip flexors, hips and the upper back and chest. It combines held static stretches, contract-relax (PNF) stretching where you push into the stretch for a few seconds and then relax deeper, and active flexibility where you lift into the stretched range with your own muscles. Early gains come largely from the nervous system tolerating the stretch, which is why progress is quick at first.",
  "why": "Better hip and hamstring range makes deadlifts, squats, high steps and heel hooks in climbing easier, and a mobile upper back helps posture after long screen sessions. The routine itself is a calm 15 minutes, and progress is easy to measure with a ruler.",
  "time": "4 to 8 weeks",
  "daily": "15 min",
  "cost": 0,
  "gear": [
   "Some floor space",
   "A towel or belt as a strap",
   "A ruler for measuring"
  ],
  "safety": "Stretch at a mild-to-moderate intensity, never into sharp, burning or tingling pain; nerve-type pain down the leg means back off. If you have a recent injury or back problem, check with a physio first.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have a baseline measurement and know a 10-minute starter routine.",
    "how": [
     "Measure: stand on a step, legs straight, fold forward and measure fingertips to the step (above is negative, below positive). Note it.",
     "Warm up with 2 minutes of movement: marching, arm circles, cat-cow.",
     "Learn the routine: standing forward fold, kneeling hip flexor lunge, pigeon or figure-four, thread the needle, doorway chest stretch. Hold each 45 to 60 seconds per side.",
     "Breathe slowly and sink a little further on each out-breath."
    ],
    "checks": [
     "Baseline forward fold measurement recorded",
     "Complete the starter routine from memory"
    ]
   },
   {
    "name": "Basics",
    "goal": "You do the routine most days and use contract-relax on hamstrings and hips.",
    "how": [
     "Contract-relax: in a seated or lying hamstring stretch, push the leg into the strap at about 30% effort for 5 seconds, relax, breathe out and go a little deeper. Repeat 3 times.",
     "Add the couch stretch (back knee against a wall) for hip flexors and 90/90 hip switches.",
     "Add thoracic rotations on all fours for the upper back.",
     "Keep intensity at about 6 out of 10 discomfort."
    ],
    "checks": [
     "Ten sessions completed in two weeks",
     "Forward fold improved by at least 3 cm from baseline",
     "Hold a couch stretch for 60 seconds per side with an upright torso"
    ]
   },
   {
    "name": "Solid",
    "goal": "You touch the floor with straight legs and have usable active range.",
    "how": [
     "Add active work: seated pike pulses (lift the feet off the floor with straight legs while folded) and straight-leg raises lying down.",
     "Do a longer pike session twice a week: 3 rounds of contract-relax, then 3 sets of active lifts.",
     "Do a deep squat hold for 1 to 2 minutes daily for hips and ankles.",
     "Remeasure every two weeks."
    ],
    "checks": [
     "Fingertips touch the floor with straight knees",
     "Hold a deep flat-foot squat for 2 minutes",
     "Ten pike pulses with feet clearing the floor"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You work toward palms flat, a pancake or front splits.",
    "how": [
     "Follow a structured pancake or splits programme 3 times a week with the same contract-relax method.",
     "Add light loaded stretching such as Romanian deadlifts with a light weight for active hamstring range.",
     "Keep a maintenance routine 3 times a week once you reach your goal."
    ],
    "checks": [
     "Palms flat on the floor with straight legs",
     "Chest within 30 cm of the floor in a seated straddle"
    ]
   }
  ],
  "session": "Two minutes of easy movement, then the routine in order from hamstrings to hips to upper back, using contract-relax on the day's focus area. Finish with a calm forward fold and note any measurement. Evening sessions after a warm shower work well.",
  "mistakes": [
   "Bouncing into stretches: it triggers protective tightening; move slowly and hold.",
   "Rounding only the upper back in a forward fold: hinge at the hips with a long spine; the stretch should be in the hamstrings.",
   "Stretching cold and hard: warm up first and keep intensity moderate.",
   "Doing it in bursts: two long sessions a week achieve less than 15 minutes most days."
  ],
  "tips": [
   "Slightly bent knees in a forward fold are fine early on; the aim is a hip hinge, not a curled spine.",
   "Exhaling slowly lowers muscle tone and lets you go deeper safely.",
   "Take a photo from the side each fortnight; small gains are easy to miss."
  ],
  "res": [
   "v:Tom Merrick beginner flexibility routine",
   "v:pike stretch contract relax",
   "w:hamstring PNF stretching guide",
   "v:couch stretch tutorial"
  ],
  "next": [
   "handstand",
   "pistol-squat",
   "bouldering-technique"
  ]
 },
 {
  "id": "meditation",
  "name": "Meditation Habit",
  "cat": "body",
  "pitch": "Build a 10 to 20 minute daily sitting practice that actually sticks, and know a few techniques for different moods.",
  "what": "Basic mindfulness meditation: you rest attention on a simple object (usually the breath), notice when the mind has wandered, and bring it back without fuss. That return is the repetition, like a curl for attention. Around this core you learn useful variants: counting breaths, box breathing for calming down, the body scan, noting (labelling thoughts as 'thinking', 'planning', 'hearing') and walking meditation.",
  "why": "Regular practice is linked with lower stress, better sleep and more of a gap between a feeling and your reaction to it. It is free, portable and takes 10 minutes, and the skill of noticing when your attention has drifted is directly useful when studying or coding.",
  "time": "3 to 4 weeks",
  "daily": "10 to 20 min",
  "cost": 0,
  "gear": [
   "A chair or cushion",
   "A timer",
   "Optional: a free guided app such as Medito"
  ],
  "safety": "If sitting quietly brings up panic, flashbacks or strong distress, open your eyes, switch to walking meditation or stop, and talk to a professional if it keeps happening.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can sit for 5 minutes counting breaths and know what a wandering mind feels like.",
    "how": [
     "Sit upright on a chair with feet flat or on a cushion with knees below hips. Hands rest, eyes closed or softly down.",
     "Count breaths: count 1 on an out-breath, up to 10, then start again at 1. When you lose count or notice you are thinking, start again at 1.",
     "Notice the moment you realise you drifted; that moment is the exercise, not a failure.",
     "Pick a fixed time attached to an existing habit, such as right after morning coffee."
    ],
    "checks": [
     "Complete a 5-minute sit with a timer",
     "Count accurately from 1 to 10 at least once without losing track"
    ]
   },
   {
    "name": "Basics",
    "goal": "You meditate daily and know three techniques.",
    "how": [
     "Add a minute every two or three days until you reach 10 minutes.",
     "Try box breathing (in 4, hold 4, out 4, hold 4) for 3 minutes when stressed.",
     "Do a guided 10-minute body scan, moving attention from head to toe.",
     "Try noting: when the mind wanders, label it softly ('thinking', 'hearing') and return to the breath.",
     "Log every sit with one line: duration and what you noticed."
    ],
    "checks": [
     "Seven days in a row of practice",
     "A 10-minute unguided sit",
     "Use box breathing once in a real stressful moment"
    ]
   },
   {
    "name": "Solid",
    "goal": "You sit 15 to 20 minutes unguided and the habit survives busy days.",
    "how": [
     "Extend to 15, then 20 minutes, using a simple interval bell (Insight Timer or Medito).",
     "Make a rule for bad days: even 2 minutes counts, so the streak is never broken by perfectionism.",
     "Try 10 minutes of walking meditation: slow steps, attention on the feet.",
     "Read Mindfulness in Plain English for the reasoning behind the practice."
    ],
    "checks": [
     "A 20-minute unguided sit",
     "Practice on 25 of 30 days",
     "Notice and name a strong emotion during the day before reacting to it, and write it in your log"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You deepen practice with longer sits and new styles.",
    "how": [
     "Try loving-kindness (metta) practice once a week.",
     "Do a half-day at home: alternating 30-minute sits and walking periods, phone off.",
     "Follow a structured stage-based book such as The Mind Illuminated."
    ],
    "checks": [
     "A 45-minute sit",
     "Complete a half-day silent practice at home"
    ]
   }
  ],
  "session": "Sit down at your fixed time, set a timer, take three slow breaths, then count breaths or rest on the breath for the full time, returning gently each time you drift. When the bell goes, sit for a few more seconds, then write one line in your log.",
  "mistakes": [
   "Judging sessions as good or bad: a session full of wandering with many returns is a productive one.",
   "Trying to stop thinking: the aim is to notice thinking, not to empty the mind.",
   "Starting with 30 minutes: the habit breaks; start at 5 and grow slowly.",
   "Practising only when stressed: daily practice in calm moments is what makes it work under stress."
  ],
  "tips": [
   "Sleepy? Sit straighter, open your eyes slightly or practise earlier in the day.",
   "Same place and time every day removes the decision of when.",
   "Restless? Count longer out-breaths (in for 4, out for 6) for a minute to settle."
  ],
  "res": [
   "a:Medito (free app)",
   "a:Insight Timer",
   "a:Mindfulness in Plain English (Bhante Gunaratana)",
   "a:The Mind Illuminated (Culadasa)"
  ],
  "next": [
   "flexibility",
   "memory-palace",
   "impromptu-speaking"
  ]
 },
 {
  "id": "cartwheel",
  "name": "Cartwheel and Roundoff",
  "cat": "body",
  "pitch": "Do a clean, straight-line cartwheel on both sides, then turn it into a roundoff.",
  "what": "A cartwheel is a sideways rotation through a straddled handstand, with hands and feet landing one after another on a straight line: hand, hand, foot, foot. You start facing forward in a lunge, reach down, and finish facing sideways or back toward the start. The roundoff adds a quarter turn and snaps the legs together in the air so both feet land at once facing back where you came from, which is the entry to backward tumbling.",
  "why": "It teaches you to be comfortable upside down, loads the shoulders and wrists, and is the foundation of the bail you use for handstands and of most tumbling and parkour movement. Adults can usually get a decent cartwheel in a week or two of short sessions.",
  "time": "2 to 4 weeks",
  "daily": "15 min",
  "cost": 0,
  "gear": [
   "Grass or a mat",
   "About 4 m of clear space",
   "Chalk, tape or a rope to mark a line"
  ],
  "safety": "Warm up wrists and shoulders, practise on grass or a mat, and keep the space clear of furniture. Do not attempt the roundoff at speed until the cartwheel is consistent, and stop if your wrists hurt.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You are comfortable putting weight on your hands and kicking your hips up.",
    "how": [
     "Wrist warm-up for 2 minutes, then plank holds 3 x 30 seconds.",
     "Bunny hops sideways: hands on the floor, kick your bent legs up and over to land on the other side of your hands. Ten each way.",
     "Kick to half handstand from a lunge, 10 times, landing back on the same foot.",
     "Mark a straight line on the floor."
    ],
    "checks": [
     "Ten sideways bunny hops each way, hips rising above shoulders",
     "Kick up to a half handstand 10 times without collapsing the arms"
    ]
   },
   {
    "name": "Basics",
    "goal": "You do a low cartwheel on your good side with all four contacts on the line.",
    "how": [
     "Start facing along the line in a lunge, lead leg forward, arms up by your ears.",
     "Reach forward and down: first hand lands on the line, second hand follows further along, turned in, then the back leg kicks up and over.",
     "Land first foot then second foot on the line, finishing in a lunge facing back toward the start.",
     "Bent legs are fine. Do 15 to 20 reps, then 5 on your weak side."
    ],
    "checks": [
     "Hand, hand, foot, foot landing on the line 5 times in a row on your good side",
     "Finish standing in a lunge, not stumbling sideways",
     "Complete a low cartwheel on your weak side"
    ]
   },
   {
    "name": "Solid",
    "goal": "Your cartwheel is straight-legged, vertical and works on both sides.",
    "how": [
     "Kick the back leg harder so the hips pass directly over the hands; legs straddle wide and straight.",
     "Keep arms straight and next to your ears the whole time.",
     "Film from the front: your body should pass through vertical like a wheel spoke.",
     "Give the weak side equal reps."
    ],
    "checks": [
     "A side-on video shows hips directly over hands at the midpoint",
     "Five straight-legged cartwheels in a row along the line",
     "A clean straight-legged cartwheel on the weak side"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You do a roundoff and start on harder variations.",
    "how": [
     "Roundoff drill: from a cartwheel, turn the second hand in more, bring legs together above you and snap them down so both feet land together facing back.",
     "Add a short hurdle step before the roundoff once it is consistent.",
     "Explore one-handed cartwheels and aerial drills (on soft surfaces, ideally with a coach)."
    ],
    "checks": [
     "Land a roundoff with both feet together facing the start, 5 times",
     "A one-handed cartwheel on your good side"
    ]
   }
  ],
  "session": "Wrist and shoulder warm-up, a few kicks to half handstand, then 15 to 20 cartwheels on the line split between sides, filming one or two. Finish with one focused drill for whatever the video showed.",
  "mistakes": [
   "Starting side-on: begin facing forward in a lunge, then rotate as the hands go down.",
   "Bent arms: keep elbows locked or you will collapse; strengthen with planks and wall holds.",
   "Hips staying low and to the side: kick the back leg up harder and look at your hands.",
   "Only practising your good side: the weak side improves your control on both."
  ],
  "tips": [
   "Look at your hands as they land, not ahead.",
   "If you land facing sideways and falling over, rotate the hips more and land in a lunge.",
   "Think 'tall to tall': start reaching up high and finish reaching up high."
  ],
  "res": [
   "v:how to do a cartwheel for adults",
   "v:roundoff tutorial adult beginner",
   "v:cartwheel drills straight legs"
  ],
  "next": [
   "handstand",
   "backflip",
   "front-flip"
  ]
 },
 {
  "id": "pistol-squat",
  "name": "The Pistol Squat",
  "cat": "body",
  "pitch": "Squat all the way down and back up on one leg, with the other leg held straight out in front.",
  "what": "A full-depth single-leg squat: one foot flat, the other leg extended forward off the floor, hips sinking below the knee and standing back up without help. It combines leg strength, ankle mobility, balance and core control (the extended leg needs active hip flexors), and is built with mobility work, assisted reps, box pistols and slow lowering.",
  "why": "It is one of the best no-equipment leg exercises, exposes and fixes left/right imbalances, and the progressions build strong knees and ankles that help with climbing high steps, running and jumping. It is also a clear, satisfying test of control.",
  "time": "4 to 8 weeks",
  "daily": "15 min, 3 to 4 days a week",
  "cost": 0,
  "gear": [
   "A chair, box or step",
   "A door frame or pole to hold"
  ],
  "safety": "Keep the knee tracking over the toes, not caving inward, and stop if you feel sharp knee pain. Build volume gradually; the progressions are surprisingly hard on legs.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can hold a deep two-leg squat and know your mobility limits.",
    "how": [
     "Deep squat hold: feet shoulder width, heels down, chest up. 3 x 45 seconds, holding a door frame if needed.",
     "Ankle test: knee to wall with the foot about 10 cm back. If you cannot touch, do ankle rocks daily.",
     "Single-leg balance: 30 seconds per leg with eyes open, then closed.",
     "Calf raises 3 x 15."
    ],
    "checks": [
     "Hold a flat-footed deep squat for 45 seconds",
     "Touch the wall with your knee with the foot 10 cm away on both sides"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can do full-range assisted pistols and box pistols to chair height.",
    "how": [
     "Assisted pistols: hold a door frame and lower on one leg to full depth, using arms only as much as needed. 3 x 5 each leg.",
     "Box pistols: stand in front of a chair, lift one leg, sit down slowly on one leg, then stand up without rocking. 3 x 6.",
     "Arms forward as a counterweight throughout.",
     "Rest a day between leg sessions."
    ],
    "checks": [
     "Three sets of five assisted pistols per leg to full depth",
     "Five controlled box pistols per leg to chair height without bouncing",
     "Hold the bottom of an assisted pistol for 10 seconds per leg"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can do a full pistol squat on each leg.",
    "how": [
     "Lower the box over time: chair, then a step, then a thick book.",
     "Slow negatives: lower for 5 seconds to the bottom on one leg, then stand on two. 3 x 4.",
     "Hold a light weight (a book or 2 to 5 kg) in front as a counterweight if you fall backward at the bottom.",
     "If the heel lifts, put a small plate or wedge under it while ankle mobility catches up."
    ],
    "checks": [
     "Box pistol to a step about 20 cm high, 5 reps per leg",
     "Five-second negative to the floor, 4 reps per leg",
     "One full unassisted pistol on each leg"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You build pistol volume and try harder single-leg work.",
    "how": [
     "Build to 3 x 5 pistols per leg, then add weight with a backpack or kettlebell.",
     "Learn the shrimp squat (rear leg held behind) for a different challenge.",
     "Add Nordic curl progressions for hamstrings to balance the quads."
    ],
    "checks": [
     "Five consecutive pistols per leg",
     "One shrimp squat per leg"
    ]
   }
  ],
  "session": "Five minutes of ankle and hip mobility and a deep squat hold, then 3 to 4 sets of today's progression per leg with full rest, focusing on slow control and knee tracking. Finish with calf raises and a quad stretch.",
  "mistakes": [
   "Collapsing into the bottom: control the descent; a fast drop stresses the knee.",
   "Knee caving inward: push it out over the middle toes.",
   "Falling backward at the bottom: reach arms forward or hold a light counterweight.",
   "Ignoring ankle mobility: tight ankles force the heel up; work on them daily."
  ],
  "tips": [
   "Lower the extended leg slightly if your hip flexors cramp; it gets easier with practice.",
   "Shoes with a slightly raised heel make early pistols easier, barefoot makes them harder.",
   "Train the weaker leg first in each session."
  ],
  "res": [
   "v:pistol squat progression beginners",
   "v:ankle mobility for squats",
   "v:shrimp squat tutorial"
  ],
  "next": [
   "bouldering-technique",
   "muscle-up",
   "flexibility"
  ]
 },
 {
  "id": "perspective-drawing",
  "name": "Draw in Perspective",
  "cat": "creative",
  "pitch": "Draw convincing boxes, rooms and street scenes from imagination using one-, two- and three-point perspective.",
  "what": "Linear perspective is the rule set behind realistic drawing: the horizon line sits at your eye level, parallel lines recede toward vanishing points on it, and objects shrink with distance. You learn to construct boxes in one-, two- and three-point perspective, then everything built from boxes (rooms, buildings, furniture, cars), plus ellipses for anything round. Later you learn to draw boxes freehand and judge them by eye.",
  "why": "It is the fastest way to make drawings look solid and believable, and unlike much of drawing it is a learnable rule set rather than a matter of feel. It also sharpens how you see rooms and streets, which carries into sketching, photography and 3D work.",
  "time": "3 to 6 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "Paper (cheap printer paper is fine)",
   "A pencil or fineliner",
   "A ruler"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can construct boxes in one-point perspective above, below and on the horizon.",
    "how": [
     "Draw a horizon line across the page and one vanishing point (VP) on it.",
     "Draw a square face-on, then connect its corners to the VP and cut off the back with lines parallel to the front.",
     "Draw 20 boxes: some above the horizon (you see the bottom), some below (you see the top), some crossing it.",
     "Use a ruler and keep construction lines light."
    ],
    "checks": [
     "A page of 20 one-point boxes where all receding lines meet at the VP",
     "Explain why boxes above the horizon show their underside"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can draw a room in one-point and buildings in two-point perspective.",
    "how": [
     "One-point room: draw the back wall as a rectangle, run the corners to a VP inside it, then add a door, window and a table as boxes.",
     "Two-point: place two VPs far apart on the horizon, often off the page edges. Draw a vertical edge, run its ends to both VPs, and add the far verticals.",
     "Draw 20 two-point boxes, then a corner building with windows and a door.",
     "Find the middle of a wall by drawing its diagonals; use this to place windows evenly."
    ],
    "checks": [
     "A one-point room with at least three objects drawn in correct perspective",
     "A two-point corner building with evenly spaced windows",
     "A page of 20 two-point boxes with no visible distortion"
    ]
   },
   {
    "name": "Solid",
    "goal": "You draw freehand boxes and real scenes from life with consistent perspective.",
    "how": [
     "Ghosting: hover over the line a few times, then draw it in one confident stroke from the shoulder.",
     "Fill pages with freehand boxes at random angles, then extend their lines with a ruler to check convergence.",
     "Draw from life: sit in a room or on a street, find the horizon at your eye level, estimate the VPs, then draw.",
     "Learn ellipses in perspective: a circle sits inside a square in perspective, and its minor axis lines up with the axis of the cylinder."
    ],
    "checks": [
     "A page of 50 freehand boxes where extended lines converge reasonably",
     "A street or room drawn from life with a correct horizon at eye level",
     "Draw a mug or bottle with ellipses that match its perspective"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You use three-point perspective and draw scenes from imagination.",
    "how": [
     "Add a third VP above or below for looking up at skyscrapers or down from a height.",
     "Work through Drawabox lessons 1 and 2 for disciplined construction practice.",
     "Try urban sketching: a 30-minute pen sketch on location once a week."
    ],
    "checks": [
     "A three-point drawing looking up at a tall building",
     "An imagined street scene with consistent VPs and figures scaled to the horizon"
    ]
   }
  ],
  "session": "Ten minutes of warm-up lines and ellipses, 15 minutes on the day's construction exercise with a ruler, and 5 minutes freehand applying the same idea. Check work by extending lines to the vanishing points.",
  "mistakes": [
   "Vanishing points too close together: it causes stretched, distorted boxes; put them far apart, even off the page.",
   "Forgetting the horizon: draw it first in every drawing; it is your eye level.",
   "Verticals that lean in one- and two-point perspective: keep them truly vertical.",
   "Drawing lines from the wrist: lock the wrist and move from the shoulder for straighter lines."
  ],
  "tips": [
   "People standing on the same ground as you have their eyes on the horizon line; use that to scale figures.",
   "Tape a sheet down and use the table edge as a ruler for VPs off the page.",
   "Photos with obvious lines (corridors, rail tracks) are good for finding VPs with a ruler."
  ],
  "res": [
   "w:Drawabox lesson 1",
   "v:Proko perspective drawing",
   "v:Circle Line Art School perspective",
   "w:urban sketching beginner tips"
  ],
  "next": [
   "sketchbook",
   "draw-faces",
   "blender"
  ]
 },
 {
  "id": "draw-faces",
  "name": "Draw a Face",
  "cat": "creative",
  "pitch": "Draw a recognisable portrait from a photo using the Loomis head and classic proportions.",
  "what": "Face drawing is structure first, features second. The Loomis method builds the head as a ball with the sides sliced off plus a jaw, with guidelines that let you turn it to any angle. The classic proportions place the eyes about halfway down the head, one eye-width apart, the base of the nose halfway between eyes and chin, and the mouth about a third of the way from nose to chin. Then you learn how each feature is built and how light and shadow create form.",
  "why": "Portraits are among the most rewarding things to draw and the most noticeable to improve at. Studying proportions also teaches you to look more carefully, and a sketch of someone is a good personal gift.",
  "time": "4 to 8 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "Paper",
   "An HB and a 2B pencil",
   "A kneaded eraser",
   "Photo references"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can construct a Loomis head from the front and in three-quarter view.",
    "how": [
     "Draw a circle, slice off the side as a smaller circle, and draw the centre line and brow line through the ball.",
     "Divide the face into thirds: hairline to brow, brow to nose base, nose base to chin. Add the jaw down to the chin.",
     "Draw 10 heads front-on and 10 in three-quarter view, turning the guidelines.",
     "Keep lines light; this is scaffolding."
    ],
    "checks": [
     "Twenty Loomis heads with consistent thirds",
     "Draw a three-quarter Loomis head where the centre line curves correctly around the ball"
    ]
   },
   {
    "name": "Basics",
    "goal": "You place features correctly and can draw each feature convincingly.",
    "how": [
     "On front-view heads, place eyes on the halfway line, one eye-width apart, nose base and mouth by proportion, ears between brow and nose base.",
     "Spend a session each on eyes (eyelids wrap around a ball, highlight placement), noses (planes and nostrils, not outlines), mouths (the line between the lips is darkest) and ears.",
     "Draw features from photo references, not from memory.",
     "Shade shadows as shapes rather than outlining everything."
    ],
    "checks": [
     "A page each of eyes, noses, mouths and ears from references",
     "Five front-view faces with features placed by measurement",
     "Eyes placed at the halfway point of the head in all five"
    ]
   },
   {
    "name": "Solid",
    "goal": "You draw a recognisable portrait from a photo in under an hour.",
    "how": [
     "Pick a well-lit photo with clear shadows. Block in the head shape and guidelines, then features, then shadow shapes.",
     "Measure with your pencil: compare the eye-to-chin distance to the width of the face, and so on.",
     "Squint at the photo to see the big shadow shapes and shade those first, then refine.",
     "Flip your drawing in a mirror or photo to spot errors your eye has adjusted to."
    ],
    "checks": [
     "A portrait from a photo that a friend recognises",
     "Three portraits of different people, each in under an hour",
     "A portrait in three-quarter view from a photo"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You draw from life and push expression and style.",
    "how": [
     "Draw yourself in a mirror and friends in short sittings.",
     "Do timed head drawing on Line of Action (2 to 5 minutes each).",
     "Study the planes of the head (the Asaro head) and read Loomis's Drawing the Head and Hands."
    ],
    "checks": [
     "A self-portrait from a mirror",
     "Ten 5-minute heads from varied angles in one session"
    ]
   }
  ],
  "session": "Ten minutes of quick Loomis heads at different angles, 15 minutes on one feature or on placing features, then a short timed portrait from a reference. Compare today's work with something from last week.",
  "mistakes": [
   "Placing eyes too high: they sit about halfway down the head; most beginners shrink the cranium.",
   "Drawing symbols instead of what you see: copy the shapes in the reference, not your idea of an eye.",
   "Outlining every feature: use shadow shapes and soft edges, especially on noses.",
   "Starting with details: block the head and big proportions first, then features."
  ],
  "tips": [
   "The space between the eyes is about one eye wide; the corners of the mouth line up roughly with the pupils.",
   "Use a reference with a single strong light source; flat lighting is much harder.",
   "Draw lots of quick heads rather than a few slow ones."
  ],
  "res": [
   "v:Proko Loomis method",
   "w:Line of Action face practice",
   "a:Drawing the Head and Hands (Andrew Loomis)",
   "v:Proko portrait drawing fundamentals"
  ],
  "next": [
   "sketchbook",
   "watercolour",
   "perspective-drawing"
  ]
 },
 {
  "id": "hand-lettering",
  "name": "Brush Lettering",
  "cat": "creative",
  "pitch": "Write clean thick-and-thin script with a cheap brush pen, from basic strokes to a finished card.",
  "what": "Modern brush calligraphy: thin upstrokes with light pressure and thick downstrokes with heavy pressure, made with a flexible brush pen. Letters are assembled from a small set of basic strokes (entrance and exit strokes, underturns, overturns, compound curves, ovals, ascending and descending loops), lifting the pen between strokes. Then you learn consistent slant and spacing, connections, capitals and layout.",
  "why": "It is quick to see improvement and the results look good immediately on cards, notes and signs. It is relaxing, cheap, and builds fine motor control and an eye for spacing that carries over into drawing and design.",
  "time": "3 to 6 weeks",
  "daily": "20 min",
  "cost": 8,
  "gear": [
   "A small brush pen (Tombow Fudenosuke is a good first pen)",
   "Smooth paper such as a marker pad or laser printer paper",
   "Free printable guide sheets"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can make clean thin upstrokes and thick downstrokes.",
    "how": [
     "Hold the pen at about 45 degrees to the paper, not upright.",
     "Draw slow lines: upstroke with hardly any pressure, downstroke pressing so the tip flexes. Make transitions at the turns.",
     "Fill a page with alternating up and down lines in a consistent slant (about 55 to 65 degrees).",
     "Go slowly; calligraphy is drawing letters, not writing."
    ],
    "checks": [
     "A line of 20 downstrokes with even thickness and slant",
     "Upstrokes visibly thinner than downstrokes across a whole page"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can write the whole lowercase alphabet from basic strokes.",
    "how": [
     "Drill the basic strokes on guide sheets: underturn, overturn, compound curve, oval, ascending and descending loops.",
     "Build letters from strokes, lifting the pen between them: a is an oval plus an underturn, n is a downstroke plus an overturn.",
     "Write each letter five times, a to m one day, n to z the next.",
     "Keep a consistent x-height using guidelines."
    ],
    "checks": [
     "Two pages of clean basic strokes on guide sheets",
     "The full lowercase alphabet with consistent slant and x-height",
     "Ovals that close cleanly with no flat sides"
    ]
   },
   {
    "name": "Solid",
    "goal": "You write connected words and a short quote that looks finished.",
    "how": [
     "Join letters using the exit stroke of one as the entrance of the next; practise words like 'minimum', 'hello' and 'lovely'.",
     "Learn simple brush capitals and write your name.",
     "Space by eye: the gap between letters should look even, not measure even.",
     "Layout: pencil the quote first, vary word size, centre it, then ink."
    ],
    "checks": [
     "Write 'minimum' with even spacing and matching strokes",
     "Write a full name with capital letters",
     "Letter a short quote on a card with a pencilled layout"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You develop style and try new tools.",
    "how": [
     "Try bounce lettering (letters dropping below the baseline) and flourishes.",
     "Use a larger brush pen (Tombow Dual Brush) and try blended colours.",
     "Learn pointed-pen copperplate with nib and ink."
    ],
    "checks": [
     "A card in bounce style with one flourish",
     "A finished piece gifted to someone"
    ]
   }
  ],
  "session": "Five minutes of basic stroke drills on guide sheets, 10 minutes on the day's letters or words, and 5 minutes writing something real: a word, a name or a quote. Compare a stroke page with one from your first week.",
  "mistakes": [
   "Pressing on the upstroke: thin lines need almost no pressure; slow down.",
   "Writing too fast: speed causes wobbly downstrokes and uneven thickness.",
   "Trying to write letters in one continuous motion: lift the pen between strokes.",
   "Rough paper: it frays brush tips; use smooth paper."
  ],
  "tips": [
   "Shaky lines often come from holding your breath; breathe out during the stroke.",
   "Rotate the paper rather than your wrist to keep a consistent slant.",
   "A small firm-tip pen is much easier than a big soft brush at the start."
  ],
  "res": [
   "w:free brush lettering practice sheets",
   "v:brush lettering basic strokes for beginners",
   "v:Amanda Arneill brush lettering",
   "w:Tombow Fudenosuke practice"
  ],
  "next": [
   "sketchbook",
   "watercolour",
   "origami"
  ]
 },
 {
  "id": "origami",
  "name": "Origami",
  "cat": "creative",
  "pitch": "Fold a crane, a box and modular models from memory, and read any diagram you find.",
  "what": "The art of folding a single square of paper into a model, usually with no cutting or glue. You learn a small set of folds (valley, mountain, squash, petal, inside and outside reverse) and standard bases (square or preliminary, bird, waterbomb, fish), from which hundreds of traditional and modern models grow. Reading diagrams is its own skill: symbols tell you which way to fold, and the next step shows what you should end up with.",
  "why": "It is almost free, calming and portable, and it trains precision, patience and spatial reasoning. Small models are welcome gifts and good with kids, and modular origami and tessellations reach into real geometry.",
  "time": "2 to 4 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "Square paper (origami paper, or printer paper cut square)",
   "A hard flat surface"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can read diagram symbols and fold three simple models.",
    "how": [
     "Learn the symbols: valley fold (dashed line), mountain fold (dash-dot line), fold-and-unfold, turn over, rotate.",
     "Fold a paper cup, a jumping frog and a simple fox.",
     "Crease sharply by running a fingernail along each fold, and line up corners and edges precisely before creasing.",
     "Use larger paper (15 to 20 cm) while learning."
    ],
    "checks": [
     "Name the valley, mountain and turn-over symbols",
     "Fold a cup and a jumping frog from diagrams"
    ]
   },
   {
    "name": "Basics",
    "goal": "You know the main bases and can fold a crane.",
    "how": [
     "Fold a square base and a lily from it.",
     "Learn the petal fold and the bird base, then the traditional crane. Fold it three times in a row.",
     "Fold the waterbomb base, an inflatable waterbomb and a tulip.",
     "When stuck, look at the next diagram step to see the target shape."
    ],
    "checks": [
     "Fold square, waterbomb and bird bases without diagrams",
     "Three cranes in a row, each neater than the last",
     "An inflatable waterbomb that holds its shape"
    ]
   },
   {
    "name": "Solid",
    "goal": "You fold a crane and a box from memory and a modular model.",
    "how": [
     "Fold a masu box and its lid (from a slightly larger square).",
     "Fold six Sonobe units and assemble a cube; then 12 for a larger star.",
     "Fold the crane and box from memory without looking.",
     "Try a flapping bird and a model with reverse folds, such as a swan or a fish."
    ],
    "checks": [
     "A crane from memory in under 5 minutes",
     "A masu box with a lid that fits",
     "A six-unit Sonobe cube that holds together"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You fold intermediate models and explore tessellations.",
    "how": [
     "Work through Jo Nakashima's intermediate models (dragons, animals) with their video diagrams.",
     "Try a simple twist tessellation on a pre-creased grid.",
     "Try thinner, larger paper for complex models and wet-folding for curved shapes."
    ],
    "checks": [
     "Complete an intermediate model rated over 50 steps",
     "Fold a twist-fold tessellation of at least four twists"
    ]
   }
  ],
  "session": "Fold one model you already know as a warm-up, then work through a new model slowly from diagrams, folding it twice. End by refolding the previous day's model from memory.",
  "mistakes": [
   "Sloppy early creases: small errors compound; align carefully and crease firmly.",
   "Reading only the arrows: always check the next step's picture to confirm the result.",
   "Paper not truly square: everything ends up crooked; cut carefully or buy origami paper.",
   "Jumping to complex models: learn the bases first and models become familiar."
  ],
  "tips": [
   "Fold each new model three times in a row; the third time it becomes yours.",
   "Thin paper (kami) holds sharper creases than printer paper for small models.",
   "Pre-crease where possible; many complex steps are easy on existing creases."
  ],
  "res": [
   "v:Jo Nakashima origami crane",
   "w:origami diagram symbols guide",
   "v:Sonobe unit cube tutorial",
   "w:masu box origami diagram"
  ],
  "next": [
   "clay-sculpting",
   "knots",
   "card-magic"
  ]
 },
 {
  "id": "phone-photography",
  "name": "Phone Photography",
  "cat": "creative",
  "pitch": "Take deliberate, well-lit, well-composed photos with the phone you already own, and edit them cleanly.",
  "what": "The fundamentals that matter far more than gear: light (its direction, quality and colour), composition (rule of thirds, leading lines, framing, foreground interest, negative space, getting low or high), choosing a clear subject, and controlling the phone's camera (tap to focus, lock exposure, pull exposure down to protect highlights). Then a light editing workflow: crop, straighten, exposure, contrast, colour, done.",
  "why": "Better photos of trips, friends and things you make, cleaner product shots for selling things online, and a habit of noticing light that carries over to drawing and design. It costs nothing and you carry the camera everywhere already.",
  "time": "3 to 5 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "Your phone",
   "A free editor (Snapseed, Lightroom mobile or the built-in editor)"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You control focus, exposure and composition basics on your phone.",
    "how": [
     "Wipe the lens; a smudge softens more phone photos than anything else.",
     "Turn on the grid in the camera settings and place your subject on a third line or intersection.",
     "Tap to focus, then slide exposure down until bright areas (sky, white walls) keep detail. Long-press to lock focus and exposure.",
     "Shoot 30 photos of one subject and pick your best three."
    ],
    "checks": [
     "Grid turned on and exposure lock found in your camera app",
     "Three photos with the subject deliberately on a third line"
    ]
   },
   {
    "name": "Basics",
    "goal": "You choose light and composition on purpose.",
    "how": [
     "Light study: photograph the same subject in noon sun, open shade and golden hour (the hour after sunrise or before sunset). Compare.",
     "Leading lines: roads, rails and fences pointing to a subject.",
     "Framing and depth: shoot through doorways or branches and add something in the foreground.",
     "Change height: shoot from knee level and from above the subject, not just eye level."
    ],
    "checks": [
     "A three-photo set of one subject in three kinds of light",
     "Five photos using leading lines or framing",
     "One portrait lit by a window with the face turned toward the light"
    ]
   },
   {
    "name": "Solid",
    "goal": "You produce a consistent, edited set of photos you are proud of.",
    "how": [
     "Edit in a fixed order: crop and straighten, exposure, highlights and shadows, contrast, white balance, then stop.",
     "Avoid digital zoom; walk closer or use the phone's dedicated telephoto lens if it has one.",
     "Go on a one-hour photo walk with one theme (shadows, red things, reflections) and shoot at least 60 photos.",
     "Curate ruthlessly: a set is only as strong as its weakest photo."
    ],
    "checks": [
     "Edit 10 photos with a consistent look",
     "A curated set of 9 photos from one walk that work together",
     "A photo of a backlit scene where both sky and subject keep detail"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You take manual control and specialise.",
    "how": [
     "Shoot RAW (ProRAW or Expert RAW, or a manual camera app) and edit in Lightroom mobile.",
     "Try street photography, night shooting on a support, or product shots with a window and white card.",
     "Study photographers whose work you like and copy one technique each week."
    ],
    "checks": [
     "A sharp night photo using a stable support",
     "A 20-photo portfolio of your best work"
    ]
   }
  ],
  "session": "Pick a theme or technique, then shoot for 20 minutes, moving your feet for each shot (closer, lower, different angle). Spend the last 10 minutes picking the best three and editing them with the fixed workflow.",
  "mistakes": [
   "Blown-out skies: tap the bright area or pull exposure down; you can lift shadows later, but lost highlights are gone.",
   "Subject too small in the frame: get closer until it fills a deliberate part of the frame.",
   "Over-editing: heavy saturation and HDR look cheap; small adjustments only.",
   "Shooting everything at standing eye level: change height for almost every shot."
  ],
  "tips": [
   "Open shade (next to a building on a sunny day) gives soft, flattering light for portraits.",
   "Check the edges of the frame before shooting for poles and bins.",
   "Turn off the flash for almost everything."
  ],
  "res": [
   "a:Snapseed",
   "a:Lightroom mobile (free tier)",
   "v:phone photography composition tips",
   "w:golden hour calculator"
  ],
  "next": [
   "sketchbook",
   "perspective-drawing",
   "constellations"
  ]
 },
 {
  "id": "flash-fiction",
  "name": "Write Flash Fiction",
  "cat": "creative",
  "pitch": "Write complete, satisfying stories under 1,000 words, and polish one good enough to submit.",
  "what": "Flash fiction is a complete story in under about 1,000 words. Because it is short, you practise the whole arc every time: a character who wants something, an obstacle, and a change, even a small one. You learn the core craft tools in compressed form: starting late in the action, specific detail over adjectives, showing through action and dialogue, subtext, strong endings and, above all, cutting.",
  "why": "Finishing something every day builds the writing habit without a novel-sized commitment, and the editing skills (cutting, choosing exact words, getting to the point) improve everything you write, from emails to reports. Many literary magazines publish flash, so there is a real place to submit.",
  "time": "4 to 6 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "A notes app or notebook",
   "A source of prompts"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can write a complete tiny story with a beginning, middle and end.",
    "how": [
     "Write five 50-word stories from random prompts. Each must show a want, an obstacle and a change.",
     "Set a timer for 10 minutes per story and do not edit while drafting.",
     "Read 10 published flash pieces (Flash Fiction Online, SmokeLong Quarterly) and note what each one leaves out.",
     "Read your stories aloud."
    ],
    "checks": [
     "Five finished 50-word stories",
     "Explain the want, obstacle and change in each one"
    ]
   },
   {
    "name": "Basics",
    "goal": "You write 300 to 500 word stories using a hook, specific detail and dialogue.",
    "how": [
     "Write 10 opening lines, then expand the best into a 300-word story that starts in the middle of the action.",
     "Rewrite a told sentence ('she was angry') as action and detail ('she put the plate down very carefully').",
     "Write a story told almost entirely in dialogue, where what matters is never said directly.",
     "Replace general nouns with specific ones: 'a dented Volvo', not 'an old car'."
    ],
    "checks": [
     "Three finished stories of 300 to 500 words",
     "One story told mostly in dialogue",
     "A first draft in which every paragraph contains a concrete detail"
    ]
   },
   {
    "name": "Solid",
    "goal": "You draft, revise and finish a strong 1,000-word piece.",
    "how": [
     "Draft fast, then revise in passes: structure first (does it change?), then scenes, then sentences.",
     "Cut 20% of every draft. Delete throat-clearing openings and endings that explain the story.",
     "End on an image or action, not a summary of the lesson.",
     "Swap stories with a friend or an online group and ask where they got bored."
    ],
    "checks": [
     "Seven finished stories in total",
     "A story revised through at least three drafts, cut by 20% or more",
     "One piece shared with a reader for feedback"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You submit work and stretch to longer forms.",
    "how": [
     "Research flash magazines and submit a polished piece; track submissions in a spreadsheet.",
     "Try a 3,000-word short story with two scenes and a time jump.",
     "Read a short-story collection and imitate one writer's structure."
    ],
    "checks": [
     "Submit a story to a magazine or contest",
     "Finish a story over 2,500 words"
    ]
   }
  ],
  "session": "Five minutes reading one published flash piece, 15 minutes drafting a new story against a timer without stopping, then 10 minutes revising an older draft: cutting words and sharpening details.",
  "mistakes": [
   "Starting with background: open in the middle of the moment and slip context in later.",
   "Nothing changes: if the character ends where they began, it is a scene, not a story.",
   "Explaining the ending: trust the reader; cut the final paragraph that states the theme.",
   "Editing while drafting: get the whole thing down first, then fix."
  ],
  "tips": [
   "Titles do work in flash; use them to set place, time or irony.",
   "Write the story you would want to read on your phone in two minutes.",
   "Keep a list of overheard lines and odd details for prompts."
  ],
  "res": [
   "w:r/WritingPrompts",
   "a:Flash Fiction Online",
   "a:SmokeLong Quarterly",
   "w:Ray Bradbury write a short story every week advice"
  ],
  "next": [
   "storytelling",
   "impromptu-speaking",
   "cryptic-crosswords"
  ]
 },
 {
  "id": "card-magic",
  "name": "Card Magic",
  "cat": "creative",
  "pitch": "Perform a smooth five-minute routine of card tricks built on a few real sleights.",
  "what": "Close-up card magic: self-working principles (the key card, mathematical tricks), a few core sleights (the double lift, the overhand shuffle control, a false shuffle, the glide and the Elmsley count), and the performance skills that matter more than the moves: patter, misdirection, pacing, and structuring tricks into a routine with a strong ending.",
  "why": "It is a reliable icebreaker and a way to make people laugh and gasp, and it teaches confidence, storytelling and how attention works. The sleights build fine motor control, and a deck costs a few dollars.",
  "time": "4 to 8 weeks",
  "daily": "20 min",
  "cost": 5,
  "gear": [
   "A standard poker-size deck (Bicycle is the usual choice)",
   "A mirror or phone camera"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can perform two self-working tricks with confident patter.",
    "how": [
     "Learn the key-card principle: glimpse the bottom card, have their card placed on top of the pile, cut, and their card ends up next to your key.",
     "Build a find-their-card trick around it, with a short story to tell while you do it.",
     "Learn one mathematical trick such as the 21-card trick or a spelling trick.",
     "Rehearse each trick 10 times out loud before showing anyone."
    ],
    "checks": [
     "Perform the key-card trick for someone and find their card",
     "Perform a self-working trick with patter, without hesitation"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can secretly control a card to the top and do a clean double lift.",
    "how": [
     "Learn the overhand shuffle control with an injog to bring a chosen card to the top while appearing to shuffle.",
     "Learn the double lift: secretly lift two cards as one and turn them over. Practise 50 times a day, checking in a mirror at the spectator's eye level.",
     "Learn a simple false shuffle that keeps the top card in place.",
     "Combine control and double lift into the ambitious card: their card keeps rising to the top."
    ],
    "checks": [
     "Control a card to the top with an overhand shuffle 10 times in a row",
     "A double lift that looks like one card on video from the front",
     "Perform three phases of the ambitious card"
    ]
   },
   {
    "name": "Solid",
    "goal": "You perform a structured 5-minute routine for real people.",
    "how": [
     "Choose three tricks that flow: open quick, build in the middle, end on the strongest effect.",
     "Write patter: a short story or reason for each trick so people watch your face, not your hands.",
     "Use misdirection: look at the spectator when you want them to look at you, and do the move during a moment of relaxation.",
     "Rehearse the full routine to camera, then perform for friends."
    ],
    "checks": [
     "Run the full routine on video with no visible flashes",
     "Perform the routine for three different people",
     "Perform without apologising or pausing mid-trick"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You learn harder sleights and study the classic books.",
    "how": [
     "Learn the Elmsley count for packet tricks and the classic force.",
     "Work through The Royal Road to Card Magic or Card College volume 1.",
     "Develop an original presentation for a classic effect."
    ],
    "checks": [
     "A clean Elmsley count on video",
     "Perform a classic force successfully three times"
    ]
   }
  ],
  "session": "Five minutes of sleight drills while watching TV, 10 minutes on the current trick in front of a mirror with patter spoken aloud, and 5 minutes running through the full routine. Film once a week from the spectator's angle.",
  "mistakes": [
   "Showing a trick before it is ready: practise the sleight 100 times first.",
   "Repeating a trick for the same audience: they will know what to watch; move on.",
   "Staring at your hands during the move: people look where you look.",
   "Rushing: nervous speed looks suspicious; slow down and pause between phases."
  ],
  "tips": [
   "Practise sleights at the spectator's eye level, not looking down from above.",
   "If someone catches you, laugh and move on to a different trick.",
   "A good story makes an easy trick stronger than a hard trick done in silence."
  ],
  "res": [
   "v:Chris Ramsay easy card tricks",
   "v:double lift tutorial",
   "a:The Royal Road to Card Magic (Hugard and Braue)",
   "a:Card College volume 1 (Roberto Giobbi)",
   "v:52Kards beginner card tricks"
  ],
  "next": [
   "storytelling",
   "pen-spinning",
   "juggling"
  ]
 },
 {
  "id": "pen-spinning",
  "name": "Pen Spinning",
  "cat": "creative",
  "pitch": "Spin a pen through the thumbaround, charge, sonic and fingerless, and link them into a smooth combo.",
  "what": "Controlled rotation of a pen around and between the fingers. The core tricks are the thumbaround (the pen circles the thumb), the charge (spinning between index and middle finger), the sonic (the pen flips between finger gaps) and the fingerless (spinning on one finger). Each trick has a defined start and end position; linking those into continuous combos is the real skill.",
  "why": "It is free, silent, portable fidgeting that builds finger dexterity and coordination, and a clean combo is satisfying to watch. Like juggling, it is a clear lesson in short, frequent practice.",
  "time": "3 to 6 weeks",
  "daily": "15 min, split into short bursts",
  "cost": 0,
  "gear": [
   "A pen, ideally slightly long with weight at both ends",
   "A bed or sofa to practise over"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can land a basic thumbaround.",
    "how": [
     "Grip the pen like for writing, near the middle. Push its tip with the middle finger so it swings around the thumb.",
     "Keep the thumb still and the hand relaxed; catch with the index finger and thumb.",
     "Practise over a bed so drops are not a chore. 100 attempts per session.",
     "Watch a slow-motion tutorial to see the finger push."
    ],
    "checks": [
     "Land the thumbaround 5 times out of 10",
     "Land it 3 times in a row"
    ]
   },
   {
    "name": "Basics",
    "goal": "You have a consistent thumbaround and charge.",
    "how": [
     "Drill thumbarounds until 10 in a row.",
     "Charge: hold the pen between index and middle finger and rotate it using the thumb and fingers, continuous spins.",
     "Practise in many short bursts of a few minutes through the day.",
     "Try both hands for the thumbaround once the dominant one is consistent."
    ],
    "checks": [
     "Ten thumbarounds in a row",
     "Five continuous charge rotations",
     "A thumbaround landed with your non-dominant hand"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can do sonic and fingerless and link three tricks.",
    "how": [
     "Sonic: the pen moves from between middle and ring finger to between index and middle with a half spin. Learn it slowly in sections.",
     "Fingerless: spin the pen on the index finger with a push from the thumb.",
     "Link tricks by their end positions: charge to sonic to thumbaround.",
     "Film yourself; speed up only once the slow version is clean."
    ],
    "checks": [
     "Five clean sonics in a row",
     "Land a fingerless",
     "Land a three-trick combo on video"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You build longer combos and advanced tricks.",
    "how": [
     "Learn the backaround, infinity and twisted sonic.",
     "Try a mod pen designed for spinning for smoother rotation.",
     "Build a 15-second combo with at least five tricks."
    ],
    "checks": [
     "Land a backaround",
     "A five-trick combo on video"
    ]
   }
  ],
  "session": "A couple of minutes of easy thumbarounds to warm up, then focused reps on one new trick in slow motion, then a few attempts at linking it into what you know. Split the time across the day rather than doing it all at once.",
  "mistakes": [
   "Tense hand: tension kills rotation; shake out the hand and keep it loose.",
   "Pushing too hard: most tricks need a light push; the pen's momentum does the rest.",
   "Learning tricks only at full speed: break them into slow positions first.",
   "Wrong pen: very light or unbalanced pens make everything harder."
  ],
  "tips": [
   "Tape a coin or some putty to each end of a cheap pen for better balance.",
   "Learn where each trick ends; that is where the next trick starts.",
   "A minute of practice in each lecture break adds up quickly."
  ],
  "res": [
   "v:pen spinning tutorial thumbaround",
   "v:sonic pen spinning tutorial",
   "v:charge pen spinning tutorial",
   "w:pen spinning beginner trick list"
  ],
  "next": [
   "card-magic",
   "juggling",
   "rubiks-cube"
  ]
 },
 {
  "id": "knife-skills",
  "name": "Chef's Knife Skills",
  "cat": "practical",
  "pitch": "Dice an onion evenly in under a minute, and slice, mince and julienne safely.",
  "what": "The core of a cook's technique: the pinch grip (thumb and index finger on the blade just in front of the bolster), the claw hand (fingertips tucked, knuckles guiding the side of the blade), the rocking cut and the push cut, and the classic cuts: slice, dice, mince, julienne, batonnet and chiffonade. Plus keeping the edge aligned with a honing steel and sharpening when honing stops working.",
  "why": "Cooking becomes faster and more enjoyable, food cooks evenly because pieces are the same size, and good technique is much safer than hacking with a dull knife. Prepping everything before cooking (mise en place) also makes recipes less stressful.",
  "time": "2 to 4 weeks",
  "daily": "20 min, during normal cooking",
  "cost": 0,
  "gear": [
   "A chef's knife (20 cm is standard)",
   "A large stable cutting board",
   "A damp towel to stop the board sliding",
   "Cheap vegetables (onions, carrots, potatoes)"
  ],
  "safety": "Keep the knife sharp, use the claw with fingertips tucked, and put a damp towel under the board. Never try to catch a falling knife; step back. Do not leave knives in a sink of water.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You hold the knife and guide hand correctly and slice evenly.",
    "how": [
     "Pinch grip: pinch the blade with thumb and the side of the index finger just in front of the handle, other fingers wrapped around the handle.",
     "Claw: curl the fingertips of the guide hand under, with the flat of the blade resting against your knuckles.",
     "Slice a carrot into even coins with a forward-and-down motion, letting the blade glide rather than chopping straight down.",
     "Cut a flat side onto round vegetables first so they do not roll."
    ],
    "checks": [
     "Slice a whole carrot into coins of even thickness with the claw throughout",
     "Square off a potato so it sits flat and stable"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can dice an onion properly and mince garlic and herbs.",
    "how": [
     "Onion dice: halve through the root, peel, make horizontal and then vertical cuts toward but not through the root, then slice across. The root holds it together.",
     "Mince garlic and herbs with a rocking motion, the tip on the board and your other palm flat on the spine.",
     "Scrape food off the board with the spine of the knife, never the edge.",
     "Cook something every time you practise so nothing is wasted."
    ],
    "checks": [
     "Dice three onions with the root-end method",
     "Mince a clove of garlic finely with the rocking motion",
     "Your diced onion pieces are roughly even in size"
    ]
   },
   {
    "name": "Solid",
    "goal": "You know the classic cuts and work quickly and safely.",
    "how": [
     "Julienne and batonnet: cut a carrot into planks, stack them and cut into matchsticks or sticks.",
     "Chiffonade: stack basil or spinach leaves, roll them tightly and slice into ribbons.",
     "Hone before each session: a few light strokes per side at about 15 to 20 degrees.",
     "Prep a full recipe's ingredients into bowls before turning on the heat."
    ],
    "checks": [
     "Dice an onion evenly in under 60 seconds",
     "A carrot cut into even julienne matchsticks",
     "Prep a full stir-fry's ingredients before cooking"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You sharpen your own knives and take on harder prep.",
    "how": [
     "Learn to sharpen on a whetstone (a 1000/6000 combination stone is a good start).",
     "Break down a whole chicken into eight pieces.",
     "Practise brunoise (tiny even cubes) and supreme a citrus fruit."
    ],
    "checks": [
     "Sharpen a knife until it slices paper cleanly",
     "Break down a whole chicken"
    ]
   }
  ],
  "session": "Hone the knife, set up a stable board, then prep a real meal with one technique as the focus (dicing onions, julienne, mincing). Go slowly and accurately; time yourself only once a week to track speed.",
  "mistakes": [
   "Fingertips sticking out: keep them tucked in the claw so the blade only touches knuckles.",
   "A dull knife: it slips off skins and needs force; hone often and sharpen when needed.",
   "Chopping straight down: use a forward or rocking motion so the blade slices.",
   "Rushing for speed: speed comes naturally from consistent technique, not from forcing it."
  ],
  "tips": [
   "A damp paper towel under the board stops it sliding.",
   "Chill onions briefly to reduce tearing.",
   "Keep a bowl on the counter for scraps so the board stays clear."
  ],
  "res": [
   "v:Gordon Ramsay how to chop an onion",
   "v:Babish Basics knife skills",
   "w:Serious Eats how to dice an onion",
   "v:how to use a honing steel"
  ],
  "next": [
   "fresh-pasta",
   "bread",
   "fermentation"
  ]
 },
 {
  "id": "bread",
  "name": "Bake Real Bread",
  "cat": "practical",
  "pitch": "Bake a crackly, open-crumb loaf from four ingredients, then shape and score your own.",
  "what": "The basics of yeasted bread: weighing ingredients and using baker's percentages (everything as a percentage of flour weight), hydration, gluten development by stretch-and-fold instead of heavy kneading, bulk fermentation, shaping, proofing and baking with steam for a crisp crust. You start with no-knead bread baked in a lidded pot, then focaccia, then a shaped and scored loaf.",
  "why": "Fresh bread costs a fraction of bakery prices, makes a good weekly ritual, and teaches how yeast, gluten and heat actually work. It is also one of the most appreciated things you can bring to someone.",
  "time": "3 to 5 weeks (a bake or two a week)",
  "daily": "30 min of active work plus waiting",
  "cost": 5,
  "gear": [
   "Bread flour, salt, instant yeast, water",
   "A kitchen scale",
   "A large bowl",
   "A lidded oven-safe pot (Dutch oven), or a tray plus a pan of water for steam"
  ],
  "safety": "The pot and oven are around 250 C; use dry, thick oven gloves and lift the lid away from your face to avoid steam burns.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You bake a no-knead loaf with a crisp crust.",
    "how": [
     "Mix 500 g bread flour, 375 g water (75% hydration), 10 g salt and 1/4 teaspoon instant yeast until no dry flour remains. Cover and leave 12 to 18 hours at room temperature.",
     "Tip it onto a floured surface, fold into a rough ball, and let it rest seam-down for 1 to 2 hours.",
     "Preheat the pot in the oven at 250 C for 30 minutes. Bake lid on for 30 minutes, then lid off for 10 to 15 until deep brown.",
     "Cool at least one hour before slicing; the inside is still setting."
    ],
    "checks": [
     "A finished no-knead loaf with a hollow-sounding base",
     "Waited one hour before cutting"
    ]
   },
   {
    "name": "Basics",
    "goal": "You understand hydration and can make focaccia and flatbreads.",
    "how": [
     "Learn baker's percentages: 375 g water to 500 g flour is 75% hydration; 2% salt is standard.",
     "Make a focaccia at about 80% hydration in an oiled tray, dimpled with oiled fingers before baking.",
     "Make quick pan flatbreads or naan to see how hydration changes handling.",
     "Keep a bake log: recipe, timings, room temperature and result."
    ],
    "checks": [
     "A focaccia with an airy crumb and crisp oily base",
     "Calculate the hydration of any recipe in grams",
     "Three bakes recorded in a log"
    ]
   },
   {
    "name": "Solid",
    "goal": "You make a shaped, scored, same-day loaf you would happily give away.",
    "how": [
     "Same-day loaf: 500 g flour, 350 g water, 10 g salt, 5 g instant yeast. Do four sets of stretch-and-folds 30 minutes apart during bulk.",
     "Judge bulk by the dough, not the clock: about 50 to 75% bigger, domed, with bubbles at the sides.",
     "Shape a tight boule by dragging the dough toward you on an unfloured surface to build tension, then proof in a floured bowl or banneton.",
     "Poke test: a dent that springs back slowly means it is ready. Score with a razor or sharp knife just before baking."
    ],
    "checks": [
     "A boule that holds its shape and rises upward in the oven",
     "A score that opens into an 'ear' along the cut",
     "A loaf with a deep golden crust and even, open crumb"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You move to sourdough and enriched doughs.",
    "how": [
     "Build a sourdough starter from flour and water over about a week, feeding daily.",
     "Try an enriched dough such as cinnamon buns or brioche.",
     "Read Flour Water Salt Yeast by Ken Forkish for longer, cooler fermentation."
    ],
    "checks": [
     "A starter that doubles within 4 to 8 hours of feeding",
     "A first sourdough loaf"
    ]
   }
  ],
  "session": "Weigh and mix the dough, set timers for folds, and spend the waiting time on other things. Shape, proof, preheat the oven well and bake, then log what happened. Compare the crumb photo to the last bake.",
  "mistakes": [
   "Measuring by volume: cups vary hugely; weigh everything in grams.",
   "Adding lots of flour to sticky dough: wet hands and a scraper work better and keep the crumb open.",
   "Underbaking for a pale crust: bake until deep brown; colour is flavour.",
   "Slicing hot bread: the crumb turns gummy; wait an hour."
  ],
  "tips": [
   "A cold kitchen slows everything down; watch the dough, not the clock.",
   "Put the shaped loaf on baking paper so you can lower it into the hot pot safely.",
   "Store bread cut-side down on a board or frozen in slices, not in the fridge."
  ],
  "res": [
   "w:Jim Lahey no knead bread recipe",
   "a:Flour Water Salt Yeast (Ken Forkish)",
   "w:King Arthur baker's percentage",
   "v:Joshua Weissman bread for beginners",
   "v:how to shape a boule"
  ],
  "next": [
   "fresh-pasta",
   "fermentation",
   "knife-skills"
  ]
 },
 {
  "id": "fresh-pasta",
  "name": "Fresh Pasta by Hand",
  "cat": "practical",
  "pitch": "Make egg and semolina pasta by hand, from tagliatelle to ravioli, and serve it with the classic sauces.",
  "what": "Making fresh pasta with nothing but a board, a rolling pin and a knife. Egg dough (flour and eggs) is rolled thin for ribbons and filled pasta such as tagliatelle, pappardelle and ravioli. Semolina dough (durum wheat and water) is shaped by hand into orecchiette and cavatelli.",
  "why": "A plate of fresh pasta costs about a dollar in ingredients and tastes like a restaurant meal. It is also one of the best things to cook with or for other people: everyone can help shape, and it looks impressive on the table.",
  "time": "2 to 3 weeks",
  "daily": "45 min",
  "cost": 5,
  "gear": [
   "Flour (00 or plain) and eggs",
   "Fine semolina (semola rimacinata)",
   "A long rolling pin, or a wine bottle for small batches",
   "A sharp knife and a bench scraper"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can make a smooth egg dough and roll and cut a batch of tagliatelle.",
    "how": [
     "Weigh 200 g flour and use 2 large eggs (about 100 g flour per egg). Make a well, beat the eggs inside it with a fork, and draw flour in from the walls until it becomes a shaggy mass.",
     "Knead for 8 to 10 minutes, pushing away with the heel of your hand and folding back. Stop when it is smooth and springs back slowly when poked.",
     "Wrap it and rest it 30 minutes at room temperature so the gluten relaxes; unrested dough shrinks back under the pin.",
     "Roll from the centre outwards, turning the sheet a quarter turn every few strokes, until you can see the shadow of your hand through it.",
     "Dust with semolina, roll the sheet loosely into a tube, slice 6 to 8 mm ribbons and shake them out. Cook 2 to 3 minutes in well-salted boiling water and toss with butter and parmesan."
    ],
    "checks": [
     "Knead a dough from scratch that is smooth with no dry streaks",
     "Roll a sheet thin enough to see your hand through",
     "Cook a plate of tagliatelle that does not clump together"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can shape semolina pasta by hand and pair it with three classic sauces.",
    "how": [
     "Make a semolina dough: 200 g fine semolina to about 100 ml warm water. It is firmer than egg dough and is shaped, not rolled thin.",
     "Orecchiette: roll a rope about 1 cm thick, cut 1 cm pieces, drag each towards you with a blunt table knife so it curls, then flip it inside out over your thumb.",
     "Cavatelli: press two fingers into each piece and drag so it curls into a little shell. A gnocchi board or fork adds ridges that hold sauce.",
     "Learn three sauces: butter and sage, cacio e pepe (cheese and pepper emulsified with starchy pasta water), and a quick tomato sauce.",
     "Always save a mug of pasta water before draining; it is what turns butter and cheese into a glossy sauce instead of an oily one."
    ],
    "checks": [
     "Shape 40 orecchiette of roughly the same size",
     "Make cacio e pepe that stays creamy instead of clumping",
     "Go from flour to a finished plate of pasta in under an hour"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can make filled pasta that holds together and serve a fresh pasta dinner to guests.",
    "how": [
     "Ravioli: roll two thin sheets, place teaspoon mounds of filling (ricotta, spinach squeezed very dry, parmesan, nutmeg) 4 cm apart, lay the second sheet over and press out every air pocket before cutting.",
     "Seal edges with a light brush of water. Trapped air, not weak dough, is what makes ravioli burst in the pot.",
     "Cut pappardelle (wide ribbons) and farfalle (small rectangles pinched in the middle). Match shapes to sauces: wide pasta for heavy sauces, thin pasta for light ones.",
     "Cook a slow ragu (2 to 3 hours) to serve with pappardelle.",
     "Work ahead: uncooked filled pasta freezes well spread on a floured tray, then bagged, and cooks straight from frozen."
    ],
    "checks": [
     "Cook 20 ravioli with none bursting",
     "Roll a sheet about 1 mm thick with no thick edges",
     "Serve fresh pasta and a sauce you made to at least two people",
     "Freeze a batch and cook it straight from frozen"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You can make folded and coloured pastas and invent your own dishes.",
    "how": [
     "Tortellini and cappelletti: small squares of dough, filled, folded into triangles and wrapped around a fingertip.",
     "Coloured doughs: replace part of the egg with spinach or beetroot puree and adjust with flour.",
     "Potato gnocchi: baked floury potatoes pressed through a ricer, as little flour as possible, and a light hand."
    ],
    "checks": [
     "Make 30 tortellini of even size",
     "Make a batch of gnocchi that is light, not gummy"
    ]
   }
  ],
  "session": "Make the dough first and let it rest while you prepare the sauce and bring the water to the boil. Roll and cut in one focused stretch, keeping finished pasta dusted and spread out. Cook, sauce and eat, then note one thing to change next time, such as thinner sheets or a wetter dough.",
  "mistakes": [
   "Adding water to a dry dough makes it sticky in patches; wet your hands and keep kneading instead, because the flour hydrates slowly.",
   "Rolling the middle thin and leaving thick edges gives uneven cooking; roll outwards and turn the sheet often.",
   "Piling cut pasta in a heap glues it together; dust with semolina and spread it out or twist it into loose nests.",
   "Underseasoned water gives bland pasta that no sauce fixes; use about 10 g of salt per litre."
  ],
  "tips": [
   "Dust with semolina rather than flour: it does not get absorbed and make the pasta gummy.",
   "Fresh pasta is done about a minute after it floats; taste a piece rather than trusting the clock."
  ],
  "res": [
   "v:Pasta Grannies",
   "v:Vincenzo's Plate fresh pasta by hand",
   "v:Pasta Grannies orecchiette",
   "w:Serious Eats cacio e pepe",
   "w:Flour + Water Pasta Thomas McNaughton"
  ],
  "next": [
   "bread",
   "knife-skills",
   "fermentation"
  ]
 },
 {
  "id": "knots",
  "name": "Essential Knots",
  "cat": "practical",
  "pitch": "Tie the nine knots that solve almost every rope job, by feel, and know which one to use when.",
  "what": "A small set of knots that covers nearly every everyday rope job: the figure-eight (stopper) and bowline (fixed loop), the clove hitch and round turn with two half hitches (tie to a post or ring), the taut-line hitch (adjustable guyline), the trucker's hitch (cinch a load down), the sheet bend (join two ropes), the reef knot (bundles and bandages) and the Ian knot for shoelaces. For each you learn how to tie it, what it is for, and how a correctly tied one looks.",
  "why": "Rope problems come up constantly: a mattress on a roof rack, a tarp in the rain, a hammock, a boat, a bundle of junk for the tip. Most people tie a granny knot and hope. A few well-chosen knots tied properly are stronger, faster and easy to untie afterwards.",
  "time": "2 weeks",
  "daily": "15 min",
  "cost": 5,
  "gear": [
   "2 m of 6 to 8 mm rope or cord",
   "A second cord in a different colour",
   "A chair leg or pole to tie around",
   "A shoelace"
  ],
  "safety": "Never trust your body weight or a heavy load to a knot learned from a website. For climbing, learn the figure-eight follow-through from a qualified instructor and always do a partner check.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can tie a figure-eight, bowline and clove hitch correctly with a diagram in front of you.",
    "how": [
     "Learn the vocabulary first: working end (the end you move), standing part (the rest), bight (a U-shaped fold) and loop (a crossing turn). Every diagram uses these words.",
     "Figure-eight stopper: make a loop, wrap the working end once around the standing part, and come back through the loop. Dressed neatly it looks like an 8.",
     "Bowline: make a small overhand loop in the standing part, bring the end up through it, around behind the standing part, and back down the same hole. Pull the standing part; the big loop must not shrink.",
     "Clove hitch around a chair leg: two turns that cross over each other, with the end tucked under the second turn.",
     "Tie each knot 10 times slowly, pull it hard, and compare it with the diagram."
    ],
    "checks": [
     "Tie a bowline whose loop does not shrink when the standing part is loaded",
     "Tie a figure-eight that shows a clean 8 when dressed",
     "Tie a clove hitch around a chair leg in under 10 seconds"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can tie all nine knots from memory and say what each one is for.",
    "how": [
     "Add one or two knots per session in this order: round turn and two half hitches, taut-line hitch, trucker's hitch, sheet bend, reef knot, Ian knot.",
     "Open every session by retying the previous knots without looking. Spaced recall is what makes knots stick.",
     "Dress and set every knot: arrange the strands so they lie neatly without crossings, then pull each strand tight. A messy knot is a weaker knot.",
     "Learn each knot's visual test: the two short ends of a sheet bend sit on the same side, and a reef knot is symmetrical with each end beside its own standing part. If not, it is a granny knot."
    ],
    "checks": [
     "Tie all nine knots from memory in one sitting",
     "Tell a reef knot from a granny knot at a glance",
     "Tie your shoes with the Ian knot and have them stay tied all day"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can tie the knots blindfolded and use them on real jobs.",
    "how": [
     "Tie each knot with your eyes closed. Feel replaces sight in the dark, in rain or with cold hands.",
     "Tie around real objects in real orientations: a tree, a roof bar, a tent peg, a metal ring. Knots feel different when the post is horizontal.",
     "Use the trucker's hitch to tension a load or washing line; the loop acts as a pulley and gives roughly double the pull.",
     "Rig a tarp or hammock with a bowline at one end, taut-line hitches on the guylines and a clove hitch to a pole.",
     "Untie each knot after loading it. Knowing which knots jam and which release is part of choosing the right one."
    ],
    "checks": [
     "Tie all nine with your eyes closed",
     "Pitch a tarp or hang a hammock using at least three different knots",
     "Tension a line with a trucker's hitch that holds overnight",
     "Untie a heavily loaded bowline by breaking its back"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You can pick a knot for an unfamiliar job and are ready for specialist knots.",
    "how": [
     "Learn square and diagonal lashings to build frames and tripods from poles.",
     "Learn the prusik hitch, a friction knot that grips a rope when loaded and slides when not.",
     "For climbing knots (figure-eight follow-through, double fisherman's), learn in person from an instructor."
    ],
    "checks": [
     "Build a small tripod or frame with lashings",
     "Tie a prusik that grips under load and slides when unloaded"
    ]
   }
  ],
  "session": "Warm up by tying yesterday's knots blind, one each. Learn or refine one new knot: 10 slow ties with the diagram, 10 without, then a hard pull test. Finish by using any knot on something real, even tying a bag shut.",
  "mistakes": [
   "Tying a granny instead of a reef knot; check that both ends leave on the same side as their own standing parts.",
   "Only ever tying from one diagram orientation; flip the rope, swap hands and tie around different objects.",
   "Leaving very short tails; leave at least 10 rope diameters past the knot so it cannot slip out.",
   "Joining two ropes under load with a reef knot, which can capsize; use a sheet bend."
  ],
  "tips": [
   "The bowline rhyme works: the rabbit comes out of the hole, round the tree and back down the hole.",
   "Learn bends with two different coloured cords; the structure becomes obvious."
  ],
  "res": [
   "w:Animated Knots by Grog",
   "a:Knots 3D",
   "w:The Ashley Book of Knots",
   "v:trucker's hitch tutorial",
   "w:Ian's Shoelace Site Ian knot"
  ],
  "next": [
   "bouldering-technique",
   "first-aid",
   "mending"
  ]
 },
 {
  "id": "mending",
  "name": "Sewing and Mending",
  "cat": "practical",
  "pitch": "Sew on buttons, close split seams, fix hems and patch holes by hand so your clothes last years longer.",
  "what": "Hand sewing for repairs: threading and knotting, then the five stitches that cover almost every fix (running stitch, backstitch, whip stitch, ladder stitch and blind hem stitch), sewing buttons on properly with a thread shank, and darning and patching holes.",
  "why": "Most clothes get thrown away for small faults: a lost button, a split seam, a dropped hem, a hole in the knee. Each is a 10 to 30 minute fix once you know how. Over years that saves real money, keeps clothes you like in rotation, and it is calm, hands-on work that pairs well with a podcast.",
  "time": "2 to 3 weeks",
  "daily": "20 min",
  "cost": 10,
  "gear": [
   "A basic sewing kit: hand needles, thread in black, white, navy and grey, small sharp scissors",
   "Pins and a thimble",
   "Fabric scraps or old clothes",
   "Embroidery thread for visible mending (optional)"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can thread a needle, knot the thread, and sew even running stitch and backstitch on scrap fabric.",
    "how": [
     "Cut thread from fingertip to elbow, about 45 cm. Longer thread tangles and frays before you use it up.",
     "Thread the needle with a freshly cut, angled end. Tie a quilter's knot: wrap the thread three times round the needle tip, pinch the wraps and slide them down to the end.",
     "Running stitch: in and out along a pencil line, stitches about 3 mm long and evenly spaced.",
     "Backstitch: one stitch forward, then bring the needle back down at the end of the previous stitch. It is the strong stitch for seams.",
     "Finish with two tiny stitches in the same spot, passing the needle through the loop to lock it."
    ],
    "checks": [
     "Sew 10 cm of running stitch with stitches you could not tell apart",
     "Join two scraps with a 10 cm backstitch seam that holds when pulled",
     "Start and finish a thread without it pulling through the fabric"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can sew on any button and close a split seam on a real garment.",
    "how": [
     "Buttons: lay a pin or toothpick across the top of the button, sew over it 6 to 8 times through the holes, remove it, then wrap the thread round the stitches under the button to form a shank. The shank leaves room for the buttonhole fabric.",
     "Use doubled thread for buttons and anything under strain.",
     "Split seam: turn the garment inside out, pin along the original seam line and backstitch from 1 cm before the split to 1 cm after it.",
     "Ladder stitch closes a gap invisibly from the outside: take small stitches alternately along each folded edge, then pull the thread so the stitches vanish.",
     "Match thread to the fabric for hidden repairs; if you cannot match exactly, go one shade darker."
    ],
    "checks": [
     "Sew on a button with a shank that buttons easily and does not wobble",
     "Repair a split seam on a real piece of clothing",
     "Close a gap with ladder stitch so the stitches are invisible from 1 m"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can hem trousers and repair holes so damaged clothes go back into rotation.",
    "how": [
     "Blind hem: fold and press the hem, then catch only one or two threads of the outer fabric with each stitch, about 1 cm apart. From outside you see tiny dots or nothing.",
     "Darn a sock: stretch it over a darning mushroom or an orange, run parallel stitches across the hole and a little beyond, then weave crossing stitches over and under them.",
     "Patch: cut a patch 2 cm bigger than the hole on every side, place it behind (hidden) or on top (visible), and whip stitch or running stitch it down.",
     "Sashiko-style mending: rows of even running stitch in contrasting thread across a patch reinforce worn denim and look deliberate.",
     "Press seams and hems with an iron as you go; it is what makes hand sewing look professional."
    ],
    "checks": [
     "Hem a pair of trousers with an invisible blind hem",
     "Darn a hole in a sock that you then wear",
     "Patch a hole in jeans or a jacket so it survives a wash",
     "Fix three real items and wear them again"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You can do simple alterations and know when a machine would help.",
    "how": [
     "Take in a shirt or waistband: wear it inside out, pin a new seam line, then backstitch and trim.",
     "Learn a sewing machine (libraries and makerspaces often have them) for long seams and jeans hems.",
     "Sew a small project from scratch, such as a tote bag or pouch, which needs only straight seams."
    ],
    "checks": [
     "Alter one garment so it fits better",
     "Sew a tote bag from flat fabric"
    ]
   }
  ],
  "session": "Pick one real item from the mending pile, or one stitch to drill on scrap if the pile is empty. Spend five minutes on scrap warming up the stitch you need, then do the repair, pressing as you go. Finish by checking it from the outside at arm's length.",
  "mistakes": [
   "Pulling stitches so tight the fabric puckers; tighten until the thread lies flat, not until the fabric gathers.",
   "Using a very long thread to avoid rethreading, which tangles and knots; rethread more often with shorter lengths.",
   "Sewing a button flat against the fabric so it is hard to fasten and tears off; always make a shank.",
   "Patching with fabric much heavier than the garment, which pulls away; use a similar weight."
  ],
  "tips": [
   "Run thread over beeswax or a candle stub and press it with a warm iron between paper; it stops tangling.",
   "A thimble on your middle finger lets you push a needle through denim without pain."
  ],
  "res": [
   "v:basic hand sewing stitches for beginners",
   "v:how to sew a button with a shank",
   "v:how to darn a sock",
   "w:sashiko visible mending tutorial",
   "w:Mend It Better Kristin Roach"
  ],
  "next": [
   "knots",
   "budgeting"
  ]
 },
 {
  "id": "first-aid",
  "name": "First Aid Basics",
  "cat": "practical",
  "pitch": "Know exactly what to do in the first minutes of an emergency, from CPR to choking and severe bleeding.",
  "what": "The actions that matter before professional help arrives: checking for danger and response, calling emergency services, CPR and using an AED, the recovery position, treating choking, controlling severe bleeding, cooling burns, and recognising shock, stroke and heart attack.",
  "why": "Immediate bystander CPR can double or triple the chance of surviving a cardiac arrest, and most arrests happen at home in front of family. It takes a few weeks to learn and you may never use it, but if you do, nothing else on this list will matter as much.",
  "time": "2 to 3 weeks, plus a certified course",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "A firm cushion or rolled towel for compression practice",
   "A friend to practise positions on",
   "A basic first-aid kit once you know what belongs in it"
  ],
  "safety": "This is a head start, not certification: take an in-person course with a manikin, because hands-on CPR practice is what holds up under stress. Never practise compressions, abdominal thrusts or back blows on a real person. In a real emergency call your local number first (112 across Europe, 911 in the US) or have someone else call.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You know the primary survey and can start an emergency response out loud.",
    "how": [
     "Learn DRSABCD: Danger (is it safe for you), Response (tap shoulders, shout), Send for help, Airway (head tilt, chin lift), Breathing (look, listen and feel for up to 10 seconds), CPR, Defibrillation.",
     "Save your local emergency number and check that you can call it from your locked phone.",
     "Walk through the sequence out loud on an imaginary casualty, saying and miming every step.",
     "Find the AED nearest your home, school and gym. Many countries have AED maps or apps."
    ],
    "checks": [
     "Recite DRSABCD and the action for each letter without notes",
     "Do a full spoken walkthrough of finding an unresponsive person",
     "Name where the nearest AED to your home is"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can do CPR at the right rate and depth and put someone in the recovery position.",
    "how": [
     "Compressions: heel of one hand on the centre of the chest (lower half of the breastbone), other hand on top, arms straight, shoulders directly over your hands. Push 5 to 6 cm deep at 100 to 120 per minute and let the chest come fully back up.",
     "Practise on a firm cushion on the floor to a 110 bpm metronome (Stayin' Alive is the classic) in 2-minute blocks. It is tiring; that is the point.",
     "Rescue breaths: 30 compressions to 2 breaths if you are trained and willing. Otherwise do hands-only CPR, which is far better than nothing.",
     "AED: switch it on and follow the voice prompts. One pad goes below the right collarbone, the other on the left side below the armpit. Nobody touches the person during a shock.",
     "Recovery position for someone unresponsive but breathing normally: practise rolling a friend until you can do it in under 30 seconds."
    ],
    "checks": [
     "Do 2 minutes of compressions at 100 to 120 per minute without slowing",
     "Describe where AED pads go and what to do when it says shock advised",
     "Put a friend in the recovery position in under 30 seconds"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can handle choking, severe bleeding, burns, stroke and heart attack calmly from memory.",
    "how": [
     "Choking adult: encourage coughing. If they cannot cough, speak or breathe, give up to 5 firm back blows between the shoulder blades, then up to 5 abdominal thrusts, and alternate. If they become unresponsive, call and start CPR. Infants get back blows and chest thrusts, never abdominal thrusts.",
     "Severe bleeding: firm, direct pressure on the wound with a pad or your hand, and keep it there. Add padding on top rather than lifting soaked dressings. A tourniquet is for life-threatening limb bleeding that pressure cannot control.",
     "Burns: cool under cool running water for 20 minutes, remove rings and watches early, then cover loosely with cling film. No ice, butter or creams.",
     "Stroke: FAST, meaning Face drooping, Arm weakness, Speech difficulty, Time to call. Note when symptoms started. Heart attack: chest pain or pressure that may spread to the arm, jaw or back, with sweating or breathlessness. Call, sit them down and follow the dispatcher.",
     "Run scenarios with a friend who reads out a situation and changes it as you respond."
    ],
    "checks": [
     "Talk and act through a choking adult scenario, including what to do if they collapse",
     "Show direct pressure and re-padding on a mock wound",
     "List the FAST signs and three heart attack signs from memory",
     "Complete three friend-led scenarios without notes"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You are certified and keep the skill current.",
    "how": [
     "Book an in-person first aid and CPR course (Red Cross, St John Ambulance or your country's equivalent).",
     "Do a 10-minute refresher every few months and recertify when your certificate expires.",
     "If you climb or hike, take a wilderness first aid course, where help can be hours away."
    ],
    "checks": [
     "Complete a certified first aid and CPR course",
     "Assemble or check a first-aid kit for home or your climbing bag"
    ]
   }
  ],
  "session": "Start with 2 minutes of compressions on a cushion to a metronome. Then take one topic (choking, bleeding, burns), read it once, and rehearse it physically and out loud. End by talking through one random scenario from start to finish, including the emergency call.",
  "mistakes": [
   "Compressing too shallow and too slowly is the most common CPR fault; push harder and faster than feels polite.",
   "Leaning on the chest between compressions so the heart cannot refill; take your weight fully off each time.",
   "Delaying the emergency call to start first aid; call immediately, on speaker, or point at someone to call.",
   "Stopping CPR repeatedly to check for signs of life; continue until help takes over, the AED tells you to pause, or the person starts breathing normally."
  ],
  "tips": [
   "Put the phone on speaker; the dispatcher will coach you through CPR, so you do not need to remember everything.",
   "Point at one specific person to call or fetch the AED; in a crowd everyone assumes someone else did it.",
   "Occasional gasping is not normal breathing. If someone is unresponsive and gasping, start CPR."
  ],
  "res": [
   "a:Red Cross First Aid app",
   "v:St John Ambulance CPR",
   "w:British Heart Foundation RevivR",
   "w:FAST stroke signs",
   "w:European Resuscitation Council guidelines summary"
  ],
  "next": [
   "knots",
   "survival-language"
  ]
 },
 {
  "id": "budgeting",
  "name": "Personal Finance Basics",
  "cat": "practical",
  "pitch": "Know where your money goes, keep a buffer for emergencies, and understand how index investing grows savings over decades.",
  "what": "Running your own money with a simple system: tracking what you actually spend, a budget that fits (50/30/20 or zero-based), automatic saving on payday, an emergency fund, a plan for any debt, and the basics of long-term investing in low-cost index funds. It is less about maths than about setting up defaults that keep working without willpower.",
  "why": "Most money stress comes from not knowing where money goes and having no buffer. A few weeks of setup gives you both, and habits set in your early twenties compound for decades: money invested at 20 has far longer to grow than the same amount at 35. You also learn to spot the expensive mistakes (high fees, high-interest debt) before you make them.",
  "time": "3 to 4 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "Your last 3 months of bank and card statements",
   "A spreadsheet such as Google Sheets, or a free budgeting app"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You know exactly what you spent in the last three months, by category.",
    "how": [
     "Export 3 months of transactions from every account and card into one spreadsheet.",
     "Add a category column and tag every line: rent, groceries, eating out, transport, subscriptions, fun, other. Keep it to about 8 categories.",
     "Build a summary table with SUMIFS per category per month. Look at it without judging; the goal is an accurate picture.",
     "List every subscription and recurring charge separately. This is usually where the easiest savings are."
    ],
    "checks": [
     "Have 3 months of spending categorised with nothing left uncategorised",
     "Know your average monthly spend in your top 3 categories",
     "Cancel or downgrade at least one subscription you do not use"
    ]
   },
   {
    "name": "Basics",
    "goal": "You have a written budget and savings that move automatically on payday.",
    "how": [
     "Choose a framework. 50/30/20 means 50% needs, 30% wants, 20% savings and debt repayment. Zero-based means giving every unit of income a job before the month starts, which suits irregular student income.",
     "Set the budget from your real numbers, then choose 2 or 3 specific cuts rather than a vague plan to spend less.",
     "Open a separate savings account and schedule an automatic transfer for the day after income arrives. Saving whatever is left at month end rarely works.",
     "Set an emergency fund target: one month of essential costs first, then build towards 3 to 6 months.",
     "Spend 10 minutes once a week comparing spending against the budget."
    ],
    "checks": [
     "Write a monthly budget with a number for every category",
     "Set up an automatic transfer to savings on payday",
     "Finish a month within 10% of budget in each main category"
    ]
   },
   {
    "name": "Solid",
    "goal": "You understand debt, compound growth and index funds well enough to write your own plan.",
    "how": [
     "List any debts with balance, interest rate and minimum payment. Avalanche (highest rate first) costs least; snowball (smallest balance first) is more motivating. Either beats spreading extra payments evenly.",
     "Build a compound growth sheet yourself: starting amount, monthly contribution, annual return, years. Change the inputs and notice that time matters more than anything else.",
     "Learn what an index fund is (one fund that holds a whole market, such as a global stock index), why fees matter (a 1% yearly fee can take roughly a quarter of the final balance over 30 years), and why diversification beats stock picking.",
     "Find the tax-advantaged accounts where you live, such as a Roth IRA or 401(k) in the US, an ISA in the UK, or an ISK in Sweden.",
     "Write a one-page money plan: budget, emergency fund target, debt order, investing approach, and goals at 1, 5 and 10 years."
    ],
    "checks": [
     "Build a working compound growth calculator in a spreadsheet",
     "Explain to a friend what an index fund is and why fees matter",
     "Have a starter emergency fund of one month of essentials",
     "Write and save a one-page money plan"
    ]
   },
   {
    "name": "Beyond",
    "goal": "Your system runs on autopilot and you review it a few times a year.",
    "how": [
     "Once the emergency fund is in place, automate a monthly investment into a low-cost, broad index fund.",
     "Review the plan every 3 to 6 months: income changes, goals, and whether to rebalance.",
     "Learn how your local tax return and pension system work so you use every free benefit, such as employer matches and tax breaks."
    ],
    "checks": [
     "Set up a monthly automatic investment into an index fund",
     "Do a quarterly money review against your plan"
    ]
   }
  ],
  "session": "Open the spreadsheet, import the week's transactions and categorise them. Compare against the budget and adjust one thing if a category is running over. Once setup is done, spend the rest of the session on one concept (compound growth, fees, a tax account) and update your plan.",
  "mistakes": [
   "Budgeting from guesses instead of real spending; track first, then budget.",
   "A budget so tight it fails in week two; include a fun category and a buffer.",
   "Investing before having an emergency fund, then selling at a loss when something breaks; build the buffer first.",
   "Ignoring fund fees; compare expense ratios and favour low-cost index funds.",
   "Trying to pick stocks or time the market with money you need; keep speculation to money you can afford to lose."
  ],
  "tips": [
   "Name savings accounts after their purpose (Emergency, Japan trip); people raid named accounts less.",
   "Convert big purchases into hours of your own work; the trade-off becomes concrete."
  ],
  "res": [
   "w:r/personalfinance wiki prime directive",
   "w:The Simple Path to Wealth JL Collins",
   "w:Bogleheads wiki getting started",
   "w:compound interest calculator",
   "a:Google Sheets"
  ],
  "next": [
   "spreadsheets",
   "negotiation"
  ]
 },
 {
  "id": "fermentation",
  "name": "Fermentation",
  "cat": "practical",
  "pitch": "Make sauerkraut, kimchi, fermented pickles and hot sauce safely with vegetables, salt and a jar.",
  "what": "Lacto-fermentation: salt draws water out of vegetables to make a brine in which lactic acid bacteria, already present on the vegetables, thrive and crowd out everything else. They turn sugars into lactic acid, which sours and preserves the food. The skill is controlling salt (usually 2% of the vegetable weight), keeping everything submerged, managing temperature, and judging by sight, smell and taste when a ferment is ready and when it has gone wrong.",
  "why": "Sauerkraut, kimchi, pickles and hot sauce cost a fraction of shop prices and usually taste better. The method is simple and forgiving once you know the few rules, and it is a hands-on microbiology experiment on your counter.",
  "time": "3 to 4 weeks",
  "daily": "15 min",
  "cost": 10,
  "gear": [
   "Glass jars, ideally 1 litre",
   "A kitchen scale that reads in grams",
   "Non-iodised salt (sea salt or kosher salt)",
   "A weight: a small jar, a zip bag of brine or glass fermentation weights",
   "Cabbage, carrots, garlic, chillies"
  ],
  "safety": "Weigh the salt and keep vegetables under the brine; that is what keeps harmful microbes out. Throw away any batch with fuzzy or coloured mould, a putrid smell or a slimy texture. Fermenting is not canning: never seal vegetables or garlic in oil, or try to make ferments shelf-stable, without a tested recipe, because of the botulism risk.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have a jar of sauerkraut packed correctly and fermenting.",
    "how": [
     "Remove the outer leaves and core of a cabbage and weigh it. Multiply by 0.02 for the salt: 1 kg of cabbage needs 20 g of salt.",
     "Shred it thinly, add the salt, and massage and squeeze for 5 to 10 minutes until it is limp and sitting in its own liquid.",
     "Pack it tightly into a clean jar, pressing down hard with your fist until brine rises above the cabbage. Leave 3 to 4 cm of headspace.",
     "Weigh it down so nothing floats: a folded outer leaf on top, then a small jar or a zip bag of brine.",
     "Cover loosely, or close the lid and open it daily to release gas, and leave it at 18 to 22 C on a plate to catch overflow."
    ],
    "checks": [
     "Weigh the vegetables and calculate the salt to the gram",
     "Pack a jar where every shred is under the brine",
     "See bubbles in the jar within 2 to 4 days"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can judge a ferment's progress and tell harmless surface yeast from mould.",
    "how": [
     "Taste the sauerkraut from day 3 or 4 with a clean fork. It moves from salty to tangy; move it to the fridge when you like it, usually after 1 to 3 weeks.",
     "Learn the difference: kahm yeast is a flat, white, often wrinkled film that is harmless and can be skimmed off. Mould is fuzzy and often coloured; discard the batch.",
     "Start a brine ferment: carrot sticks with garlic and dill covered in a 3% brine (30 g salt per litre of water).",
     "Keep a log for each jar: date, weight, salt percentage, room temperature and daily tasting notes."
    ],
    "checks": [
     "Move a sauerkraut to the fridge at the sourness you chose",
     "Correctly identify kahm yeast and mould in photos or your own jars",
     "Finish a jar of fermented carrots that are crunchy and sour"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can make kimchi and a fermented hot sauce and adjust recipes by ratio.",
    "how": [
     "Kimchi: salt napa cabbage pieces for 1 to 2 hours, rinse and drain, then mix with a paste of gochugaru, garlic, ginger, fish sauce or miso, a little sugar and spring onion. Pack, ferment 1 to 5 days at room temperature, then refrigerate.",
     "Hot sauce: chop chillies with garlic, add 2 to 3% salt by weight, ferment as a mash for 1 to 3 weeks, then blend with a splash of vinegar and strain.",
     "Change one variable between batches (salt percentage, temperature or time) and record the difference.",
     "Use temperature on purpose: warm rooms ferment fast and soft, cool rooms slower with better crunch and deeper flavour."
    ],
    "checks": [
     "Make a kimchi you would happily serve to guests",
     "Bottle a fermented hot sauce",
     "Run two batches that differ in one variable and describe the difference"
    ]
   },
   {
    "name": "Beyond",
    "goal": "Ferments are a regular habit and you branch into drinks and doughs.",
    "how": [
     "Kombucha and water kefir need a starter culture (a SCOBY or kefir grains) from a friend or a shop.",
     "A sourdough starter is fermentation applied to flour and water; your instincts for timing and temperature carry over.",
     "Read The Art of Fermentation by Sandor Katz for the reasoning behind hundreds of traditional ferments."
    ],
    "checks": [
     "Keep a kombucha or kefir going for a month",
     "Make a ferment from another cuisine using a trusted recipe"
    ]
   }
  ],
  "session": "Check every active jar: brine level, surface, smell, and a taste with a clean utensil. Press down anything floating and note what you see in the log. If starting a batch, weigh, salt and pack it, and label the jar with the date and salt percentage.",
  "mistakes": [
   "Guessing the salt; too little invites spoilage and too much stalls the ferment, so weigh it.",
   "Letting vegetables poke above the brine, which is where mould starts; weigh them down and press daily.",
   "Using iodised salt or salt with anti-caking agents, which can slow fermentation and cloud the brine; use pure salt.",
   "Sealing a jar tight and forgetting it; gas builds up, so release it daily or use an airlock lid.",
   "Throwing out a jar because the brine went cloudy; cloudiness and bubbles are signs of a healthy ferment."
  ],
  "tips": [
   "Heavily chlorinated tap water can slow a ferment; leave it out overnight or use filtered water for brines.",
   "Save the cabbage's outer leaves: one folded on top makes a neat lid under the weight."
  ],
  "res": [
   "w:The Art of Fermentation Sandor Katz",
   "v:Bon Appetit It's Alive Brad Leone sauerkraut",
   "v:Maangchi kimchi",
   "w:kahm yeast vs mold",
   "w:The Noma Guide to Fermentation"
  ],
  "next": [
   "bread",
   "fresh-pasta",
   "knife-skills"
  ]
 },
 {
  "id": "impromptu-speaking",
  "name": "Impromptu Speaking",
  "cat": "social",
  "pitch": "Answer any question on the spot with a clear, structured, calm one-minute response.",
  "what": "Speaking clearly without preparation. You learn a few simple structures that organise your thoughts in seconds, such as PREP (Point, Reason, Example, Point), past-present-future and problem-solution, plus the delivery basics: pausing instead of filling silence with um, keeping eye contact, slowing down, and ending on purpose instead of trailing off.",
  "why": "Most speaking is unprepared: interviews, seminars, meetings, being asked your opinion, a toast you did not expect to give. People judge your clarity in exactly those moments. Having a structure you reach for automatically removes most of the panic, and the skill transfers directly to job interviews.",
  "time": "3 to 4 weeks",
  "daily": "15 min",
  "cost": 0,
  "gear": [
   "A phone to record yourself",
   "A random question or topic generator"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have a recorded baseline and can answer with the PREP structure.",
    "how": [
     "Generate three random questions and answer each out loud for one minute, recording on your phone. Allow yourself only a 5-second pause before starting.",
     "Watch them back. Count fillers (um, uh, like, so yeah), note where you lost the thread, and how you ended.",
     "Learn PREP: state your Point in one sentence, give the Reason, give one concrete Example, then restate the Point. It fits almost any opinion question.",
     "Do three more one-minute answers with PREP, naming each step silently as you go."
    ],
    "checks": [
     "Record three baseline answers and write down the filler count for each",
     "Name the four parts of PREP without looking",
     "Give a one-minute PREP answer that ends by restating your point"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can choose a structure in under five seconds and use pauses instead of fillers.",
    "how": [
     "Add two more structures: past-present-future (how it was, how it is, where it is going) and problem-solution-benefit. Write each on a card.",
     "Drill: draw a random question, pick a structure within five seconds, speak for one minute. Five rounds a day.",
     "Filler fix: when you feel an um coming, close your mouth and pause. A one-second pause sounds thoughtful to listeners even though it feels long to you.",
     "Put your point in the first sentence. Do not warm up with background.",
     "Practise endings: finish on your point, stop, and hold eye contact (or the camera) for a beat."
    ],
    "checks": [
     "Give five one-minute answers in a row using three different structures",
     "Halve your filler count compared with the baseline",
     "End ten answers in a row cleanly without saying so yeah or that's it"
    ]
   },
   {
    "name": "Solid",
    "goal": "You speak clearly on the spot in real conversations, interviews and meetings.",
    "how": [
     "Use STAR (Situation, Task, Action, Result) for interview questions about past experience. Prepare five short stories you can bend to fit many questions.",
     "Buy time honestly by reframing the question ('So the question is really whether...'). It gives you a few seconds and makes clear what you are answering.",
     "Raise the stakes gradually: answer in front of one friend, then a small group, then speak first in a seminar or meeting.",
     "Each week, record three answers and compare them with your baseline."
    ],
    "checks": [
     "Answer five common interview questions in a mock interview with a friend",
     "Speak first on a topic in a real meeting, seminar or group conversation",
     "Record an answer with no more than two fillers per minute"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You can handle longer unprepared talks and hard questions.",
    "how": [
     "Join a Toastmasters club; its Table Topics segment is exactly this skill, practised weekly in front of people.",
     "Stretch to two and three minute answers, using a short story as your example.",
     "Practise tricky or hostile questions: acknowledge, answer the part you can, and bridge back to your point."
    ],
    "checks": [
     "Give a two-minute impromptu talk at a club or in class",
     "Handle three tricky questions from a friend without freezing"
    ]
   }
  ],
  "session": "Warm up your voice by reading a paragraph aloud for 30 seconds. Then do five rounds: random question, five seconds to pick a structure, one minute out loud, recorded. Watch back only the weakest one and choose one thing to fix next session.",
  "mistakes": [
   "Practising in your head; speaking out loud is a separate skill, so always say it.",
   "Opening with long background; start with your point and add context only if needed.",
   "Trying to sound clever instead of clear; one simple point with one real example beats a list of ideas.",
   "Rushing when nervous; deliberately speak at about 80% of your natural speed.",
   "Apologising before answering ('Sorry, this is probably wrong'); just give the answer."
  ],
  "tips": [
   "Listeners do not know what you planned to say, so a lost thread only shows if you announce it. Restate your point and carry on.",
   "One concrete detail (a name, a number, a place) makes an answer memorable.",
   "Breathe out fully before you start; it steadies the voice."
  ],
  "res": [
   "w:Toastmasters Table Topics",
   "w:Think Faster Talk Smarter Matt Abrahams",
   "v:Matt Abrahams Think Fast Talk Smart Stanford",
   "w:STAR interview method",
   "w:random impromptu speech topics list"
  ],
  "next": [
   "storytelling",
   "negotiation",
   "remember-names"
  ]
 },
 {
  "id": "storytelling",
  "name": "Storytelling",
  "cat": "social",
  "pitch": "Find stories in your own life and tell them so people lean in and remember them.",
  "what": "Telling true personal stories out loud so people listen to the end. Based largely on Matthew Dicks' Storyworthy method: you collect material daily (Homework for Life), build each story around a five-second moment of change, open in the middle of the action, raise the stakes so the listener wants to know what happens, and deliver it in two to five minutes without notes.",
  "why": "Stories are how people remember you, and they make conversation, presentations, interviews and dates easier. Most people have plenty of material but tell it in the wrong order or bury the point. Storytelling is learnable structure plus rehearsal, and the daily notes habit also makes you notice more of your own life.",
  "time": "4 to 6 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "A notes app or notebook",
   "A phone to record yourself",
   "Friends who will listen"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have started a daily story log and found the core of one story.",
    "how": [
     "Start Homework for Life: every evening, write one or two sentences about the most story-worthy moment of the day, however small.",
     "Brainstorm 10 memorable moments from your past: firsts, mistakes, embarrassments, times you changed your mind.",
     "For one of them, find the five-second moment, the instant something changed in you (you realised, decided, understood or gave up). The whole story exists to deliver that moment.",
     "Make the opening the opposite of the ending: if the story ends with you trusting someone, it starts with you not trusting them."
    ],
    "checks": [
     "Log a story-worthy moment for 7 days in a row",
     "Write the five-second moment of one story in a single sentence",
     "Write an opening for that story that is the opposite of its ending"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can structure and tell one two-minute story from memory.",
    "how": [
     "Open in the action and in a physical place: 'I am standing at the bus stop in the rain when...'. Cut 'so basically' and backstory.",
     "Use present tense where it fits; it puts the listener in the moment with you.",
     "Add stakes: what you wanted and what could go wrong. If a detail set up early can pay off later, plant it.",
     "Cut anything that does not move towards the five-second moment, including most names and side details.",
     "Tell it out loud and record it three times, trimming each time. Memorise the beats (opening, key turns, the moment, ending), not a script."
    ],
    "checks": [
     "Tell a two-minute story out loud without notes",
     "Cut at least 30 seconds from your first recording without losing the point",
     "Open a story with a sentence that puts the listener in a place"
    ]
   },
   {
    "name": "Solid",
    "goal": "You have three polished stories and can tell them naturally in conversation.",
    "how": [
     "Build suspense: hint at what is at stake without revealing the outcome, slow down before the turn, and pause just before the moment.",
     "Tell each story to at least three different people in normal conversation. Watch where they lean in and where attention drifts, and adjust.",
     "Prepare two lengths: a 30-second version for small talk and a three-minute version for when someone wants more.",
     "Let humour come from specific, true details and surprise rather than added jokes.",
     "Listen to The Moth and note how each storyteller opens and where they end."
    ],
    "checks": [
     "Tell each of three stories to someone in real conversation",
     "Tell the same story in a 30-second and a three-minute version",
     "Get a listener to ask what happened next before you reach the end"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You can tell a story to a room.",
    "how": [
     "Find a storytelling open mic or Moth-style night (many cities run English-language ones) and sign up for a five-minute slot.",
     "Use the same structure in presentations and interviews: start in a moment, build to the change.",
     "Write some stories down as short prose; writing tightens the spoken version."
    ],
    "checks": [
     "Tell a five-minute story at an open mic or to a group of five or more",
     "Open a presentation or answer an interview question with a story"
    ]
   }
  ],
  "session": "Write today's Homework for Life entry first. Then pick one story in progress, tell it out loud and record it, listen back once, and tighten one section. End by deciding who you will tell it to next.",
  "mistakes": [
   "Starting with background ('So this was in 2019 and I had this friend...'); start in the action and add context only where needed.",
   "Giving away the ending at the start; hold the turn back until it happens.",
   "Only choosing dramatic stories; small moments with a real change in you are often stronger.",
   "Making yourself the hero who was right all along; stories work when you change, often by being wrong first.",
   "Memorising a script word for word; memorise the beats so it sounds like talking, not reciting."
  ],
  "tips": [
   "Many good stories end with a short line about how you see things differently now. Say it, then stop.",
   "Specific details (the exact words someone said, the brand of the car) do more than adjectives.",
   "If you lose your place mid-story, jump to the moment of change; listeners rarely notice the skipped part."
  ],
  "res": [
   "w:Storyworthy Matthew Dicks",
   "w:Homework for Life Matthew Dicks",
   "v:The Moth stories",
   "w:The Moth podcast",
   "v:Matthew Dicks storytelling"
  ],
  "next": [
   "impromptu-speaking",
   "flash-fiction",
   "card-magic"
  ]
 },
 {
  "id": "remember-names",
  "name": "Remember Every Name",
  "cat": "social",
  "pitch": "Remember a new name after one introduction and still know it a week later.",
  "what": "Reliably remembering the name of someone you have just met. Names slip because they are arbitrary sounds heard once while you are busy thinking about something else. The method fixes that in four steps: pay attention at the moment of introduction, use the name straight away, turn it into a vivid image linked to something about the person, and review it later the same day.",
  "why": "Using someone's name a week after meeting them shows they mattered to you, and people notice it far more than most social effort. It helps in classes, jobs, networking, at the climbing gym and at parties, and it needs no talent: memory competitors use the same tricks anyone can learn in a few weeks.",
  "time": "2 to 3 weeks",
  "daily": "10 min",
  "cost": 0,
  "gear": [
   "Nothing; real introductions are the practice",
   "Photos of faces with names (class lists, team pages) for drills"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You catch and use every name at the moment of introduction.",
    "how": [
     "Decide in advance that the name is the one thing you will get. Most forgetting is not forgetting; the name never went in because you were planning what to say.",
     "Say it back immediately: 'Nice to meet you, Elin.' If you did not catch it, ask again right away; that is normal, not rude.",
     "Use it once more during the conversation, ideally in a question: 'Elin, how do you know Sam?'",
     "Say it again when you part: 'Good to meet you, Elin.'"
    ],
    "checks": [
     "Say the name back in your next five introductions",
     "Ask someone to repeat a name you missed, in the moment",
     "List the names of everyone you met today at the end of the day"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can turn any name into an image and link it to a face.",
    "how": [
     "Turn names into pictures: Elin becomes an eel, Mark a marker pen, Rosa a rose, Johan a yo-yo. Silly and concrete works better than logical.",
     "Prepare images in advance for the 30 most common names in your circles.",
     "Pick one distinctive feature (eyebrows, glasses, beard, hair, jacket) and picture the image interacting with it: an eel wrapped around Elin's glasses.",
     "Drill for 10 minutes a day with photos and names, making an image for each and testing yourself an hour later."
    ],
    "checks": [
     "Write images for 30 common names",
     "Learn 10 names from photos and recall all 10 an hour later",
     "Use the image method on three real people this week"
    ]
   },
   {
    "name": "Solid",
    "goal": "You remember most names at a group event and still know them days later.",
    "how": [
     "At events, take a second after each introduction to build the image, even if it means a tiny pause in the conversation.",
     "Link people who arrive together into one small scene (the eel and the marker pen arguing at the bar).",
     "Review before sleep: list everyone you met and their names. Review again two days later; spaced review moves names into long-term memory.",
     "Keep a contact note with the name, where you met and one detail, and glance at it before you next see them."
    ],
    "checks": [
     "Remember the names of at least 8 people met at one event",
     "Recall every name from an event 3 days later",
     "Learn 20 names from photos in one go and recall them all"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You remember names plus a few facts about each person.",
    "how": [
     "Attach one fact to each person's image (where they work, what they climb) so the next conversation has a starting point.",
     "Combine with the memory palace to learn a whole class or team at once, placing each person along a familiar route.",
     "Test yourself on group photos: cover the captions and name everyone in a team or class picture."
    ],
    "checks": [
     "Learn the full roster of a new class, team or office within a week",
     "Bring up a detail someone told you the last time you met"
    ]
   }
  ],
  "session": "Spend 10 minutes with a set of named photos: make an image for each name and link it to a feature, then test yourself and test again later in the day. On days with real introductions, the practice is the method used live plus the evening review.",
  "mistakes": [
   "Thinking about what to say next during the introduction; give the name your full attention for two seconds.",
   "Using a vague or logical association; it has to be a picture you can actually see.",
   "Never reviewing; without an evening recall most names are gone within a day.",
   "Waiting too long to ask again; within the first minute is fine, after an hour it gets awkward."
  ],
  "tips": [
   "Asking how an unusual name is spelt or where it comes from gives you two more repetitions and a better conversation.",
   "If someone seems to have forgotten your name, offer it first; it relaxes them and usually prompts them to repeat theirs."
  ],
  "res": [
   "w:names and faces memory training",
   "v:how to remember names memory champion",
   "w:Moonwalking with Einstein Joshua Foer",
   "w:Remember Every Name Every Time Benjamin Levy"
  ],
  "next": [
   "memory-palace",
   "storytelling",
   "impromptu-speaking"
  ]
 },
 {
  "id": "sign-language",
  "name": "Sign Language Basics",
  "cat": "social",
  "pitch": "Fingerspell, use around 150 everyday signs and hold a simple introductory conversation in your local sign language.",
  "what": "The basics of a real sign language. Sign languages are full languages with their own grammar, and they differ by country: ASL (American), BSL (British) and STS (Swedish) are not mutually intelligible. You learn the fingerspelling alphabet and numbers of one of them, around 150 everyday signs, how handshape, location, movement, palm orientation and facial expression carry meaning, and basic sentence structure, so you can hold a simple introductory conversation.",
  "why": "You can talk with Deaf and hard-of-hearing people in their own language, which is very different from passing notes. It changes how you think about language, since grammar lives in space and on the face. Practically, it works through glass, across loud rooms and underwater, and it is useful background if you ever build sign recognition software.",
  "time": "6 to 8 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "A front camera or mirror",
   "A free course and dictionary for the sign language you choose",
   "A flashcard app"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have chosen one sign language and can fingerspell its alphabet.",
    "how": [
     "Pick one language based on who you would sign with: ASL in North America, BSL in the UK, STS in Sweden. Use resources for that language only.",
     "Learn the fingerspelling alphabet in groups of five letters, checking each handshape against video rather than drawings.",
     "Fingerspell your name, your city and ten short words, watching yourself on camera.",
     "Keep the hand in one place near your shoulder and let letters flow into each other; do not bounce for each letter."
    ],
    "checks": [
     "Fingerspell the whole alphabet without looking anything up",
     "Fingerspell your full name smoothly",
     "Read 10 short fingerspelled words from a slow video"
    ]
   },
   {
    "name": "Basics",
    "goal": "You know about 60 core signs and the main question forms.",
    "how": [
     "Learn signs in themed phrases, not lists: greetings (hello, how are you, my name is, nice to meet you), politeness (thank you, sorry, please), then numbers 1 to 20.",
     "Learn the question words (who, what, where, when, why, how) together with their facial grammar. In ASL, wh-questions use lowered eyebrows and yes/no questions raised eyebrows.",
     "For each sign, check the parameters: handshape, location, movement and palm orientation. Most beginner errors are one parameter off.",
     "Review all earlier signs daily with flashcards: see the meaning, produce the sign, then check a video."
    ],
    "checks": [
     "Sign a full greeting exchange, including your name and asking someone's name",
     "Sign numbers 1 to 20 and your age",
     "Ask five different questions with the correct facial expression"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can hold a slow two-minute introductory conversation.",
    "how": [
     "Grow to around 150 signs: family, feelings, days and times, food, study, work and everyday verbs (eat, drink, go, want, like, need, learn, understand).",
     "Learn your language's basic structure; for example, time signs often come at the start of a sentence and the topic is often set up first.",
     "Watch native signers daily, especially Deaf teachers and creators, and copy short clips line by line.",
     "Record a 60-second introduction (name, where you are from, what you study, hobbies) and compare it with a native model.",
     "Spend as much time reading signs as producing them; most beginners can sign more than they understand."
    ],
    "checks": [
     "Record a 60-second signed self-introduction without stopping to look anything up",
     "Understand a slow native-signed introduction video without captions",
     "Have at least 150 signs in your flashcard deck"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You are using the language with people from the Deaf community.",
    "how": [
     "Take a class taught by a Deaf teacher, in person or online.",
     "Go to a Deaf community event or signing social; beginners are usually welcome if they make the effort and respect that it is a community space.",
     "Learn about Deaf culture and history, which shapes how the language is used."
    ],
    "checks": [
     "Complete a beginner class with a Deaf teacher",
     "Have a real conversation in sign with a fluent signer"
    ]
   }
  ],
  "session": "Warm up by fingerspelling five random words quickly. Learn 5 to 8 new signs from one theme, checking each against video. Review your flashcard deck, then watch a short native-signed clip and copy it.",
  "mistakes": [
   "Mixing resources from different sign languages; pick one and stick to it.",
   "Ignoring facial expression; it is grammar, so a question without the right face reads as a statement.",
   "Mouthing every English word in an exaggerated way; keep mouth movements natural.",
   "Reading fingerspelling letter by letter; read the overall shape and movement of the word.",
   "Only practising producing signs; spend half your time watching others."
  ],
  "tips": [
   "Watch your recordings from the viewer's side; that is what a conversation partner sees.",
   "Many signs have a visual origin; learning it makes the sign much easier to recall."
  ],
  "res": [
   "w:Lifeprint ASL University Bill Vicars",
   "v:Bill Vicars ASL lesson 1",
   "w:BSL SignBank",
   "w:Svenskt teckensprakslexikon",
   "a:Lingvano"
  ],
  "next": [
   "survival-language",
   "remember-names"
  ]
 },
 {
  "id": "survival-language",
  "name": "Survival Phrases in a New Language",
  "cat": "social",
  "pitch": "Get through cafes, shops, directions and small talk in a new language, with pronunciation people understand.",
  "what": "A focused starter kit for a language you do not speak: its sound system, roughly 150 high-frequency words and 50 ready-made phrases for food, directions, shopping, small talk and emergencies, drilled with spaced repetition and used out loud. The aim is not fluency but enough to get through daily life politely and hold a short, basic exchange. The examples use Swedish, but the method works for any language.",
  "why": "The first few hundred words cover a large share of everyday speech, so the return on the first weeks is higher than at any later point. People respond warmly when you try, even where everyone speaks English, and you start understanding signs, menus and announcements around you. It is also the cheapest way to find out whether you want to go further.",
  "time": "4 to 6 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "Anki or another spaced repetition app",
   "Native audio: Forvo, YouTube or a podcast",
   "A notebook for your phrase list"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can pronounce the language's tricky sounds and greet people.",
    "how": [
     "Learn the sound system before vocabulary: vowels, letters that differ from English, and stress or tone. For Swedish that means the extra vowels (a with a ring, a and o with dots), the sj-sound, soft k before e and i, and the sing-song pitch accent.",
     "Listen and repeat out loud with native audio, copying the melody of the phrase as well as the sounds.",
     "Learn greetings and politeness: hello, goodbye, please, thank you, excuse me, sorry, yes, no, I do not understand.",
     "Make an Anki deck with audio: phrase on one side, meaning on the other. Review it every day."
    ],
    "checks": [
     "Pronounce the language's non-English sounds so a native speaker confirms them",
     "Greet and thank someone in the language without hesitating",
     "Do 7 days of Anki reviews in a row"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can handle a cafe, a shop and directions in the language.",
    "how": [
     "Learn phrases as chunks: 'Can I have...', 'Where is...', 'How much does it cost', 'Do you have...'. One chunk plus a noun covers dozens of situations.",
     "Learn numbers 1 to 100, prices and times.",
     "Directions: left, right, straight ahead, near, far, the station, the toilet.",
     "Role-play each scenario out loud alone, playing both the customer and the person serving.",
     "Add 10 to 15 new cards a day; more than that and the reviews pile up."
    ],
    "checks": [
     "Order a drink and a snack and pay, entirely in the language",
     "Ask for and understand simple directions",
     "Say any price up to 100 without counting up to it"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can introduce yourself and keep a one-minute basic chat going.",
    "how": [
     "Write your personal script: name, where you are from, why you are here, what you study, what you like. Get it checked and drill it until it is automatic.",
     "Learn repair phrases: 'Can you speak more slowly', 'What does X mean', 'How do you say X', 'Can you repeat that'.",
     "Use the language every day in real situations. When people switch to English, ask politely if you can keep practising.",
     "Listen to slow podcasts or children's TV in the language for comprehension."
    ],
    "checks": [
     "Give your self-introduction to a native speaker",
     "Hold a one-minute conversation using at least two repair phrases",
     "Have 150 words and 50 phrases in your active deck"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You are on a path to real conversational ability.",
    "how": [
     "Start a structured course. In Sweden, SFI (Swedish for Immigrants) is free for many residents, and universities often run free courses for exchange students.",
     "Find a language exchange partner: you help with English, they help with their language.",
     "Read simplified news; 8 Sidor publishes easy-reading Swedish news."
    ],
    "checks": [
     "Do a weekly language exchange for a month",
     "Read a short easy news article understanding most of it without a dictionary"
    ]
   }
  ],
  "session": "Do your Anki reviews first, about 10 minutes. Learn one new situation's phrases out loud with native audio. Finish with a two-minute role-play of that situation, speaking both parts, and use one phrase for real that day if you can.",
  "mistakes": [
   "Learning only by reading so pronunciation and listening never develop; always use audio and speak out loud.",
   "Learning isolated word lists; learn whole phrases you can use immediately.",
   "Switching to English the moment the other person does; ask politely to continue.",
   "Skipping Anki for days and then facing a wall of reviews; a little every day is the whole point.",
   "Waiting to feel ready before using it; use it badly from the first week."
  ],
  "tips": [
   "Learn 'I am learning Swedish, can we speak slowly' first; it changes how people respond to you.",
   "Shadowing works: play a short native sentence and speak along with it at the same time.",
   "Each day, note the things you needed to say and could not. Those are your best next flashcards."
  ],
  "res": [
   "a:Anki",
   "w:Forvo pronunciation",
   "w:Fluent Forever Gabriel Wyner",
   "w:8 Sidor",
   "v:Swedish pronunciation guide for beginners"
  ],
  "next": [
   "sign-language",
   "remember-names",
   "impromptu-speaking"
  ]
 },
 {
  "id": "negotiation",
  "name": "Negotiation",
  "cat": "social",
  "pitch": "Prepare for and run negotiations calmly, from prices to salaries, and reach deals both sides accept.",
  "what": "Reaching better agreements without damaging relationships. You learn the core ideas of principled negotiation from Getting to Yes (separate the people from the problem, focus on interests rather than positions, know your BATNA or best alternative) and the tactics from Never Split the Difference (tactical empathy, mirroring, labelling, calibrated how and what questions), plus how anchors and first offers shape the outcome.",
  "why": "One salary negotiation early in your career can be worth more over time than almost anything else you spend an hour on, because later raises build on the starting number. The same skills settle rent, flatmate disputes, group project conflicts and purchases. Most people avoid negotiating out of awkwardness; a little preparation removes most of it.",
  "time": "4 to 6 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "Never Split the Difference or Getting to Yes (library copy is fine)",
   "A notebook for preparation and debriefs",
   "A friend for role-plays"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You understand interests, positions and BATNA and can apply them to something real.",
    "how": [
     "Positions are what someone says they want ('I want the big room'); interests are why ('I work from home and need space for a desk'). Deals are found at the level of interests.",
     "BATNA is what you will do if there is no agreement. A strong BATNA is your real leverage, so improve it before you negotiate.",
     "Take a recent disagreement and write down both sides' positions, interests and BATNAs.",
     "Before any real negotiation, write your target and your walk-away point (the worst deal you would accept)."
    ],
    "checks": [
     "Write interests and positions for both sides of a real disagreement",
     "Write your BATNA, target and walk-away for an upcoming decision",
     "Explain BATNA to a friend in one sentence"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can use mirroring, labelling and calibrated questions in normal conversation.",
    "how": [
     "Mirroring: repeat the last one to three words someone said, with a slightly questioning tone. People expand and explain.",
     "Labelling: name the emotion you notice ('It seems like the timing is a big concern'), then stop talking.",
     "Calibrated questions start with how or what: 'How am I supposed to do that?', 'What makes this difficult?'. They invite the other side to solve your problem.",
     "Try one technique a day in a low-stakes conversation and note what happened.",
     "Practise comfortable silence: after asking or stating a number, wait at least 4 seconds."
    ],
    "checks": [
     "Use a mirror and a label in a real conversation and note the response",
     "Write 10 calibrated questions for a situation you face",
     "Hold 5 seconds of silence after making an ask"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can prepare and run a real negotiation and debrief it afterwards.",
    "how": [
     "Anchoring: the first credible number tends to pull the result towards it. Anchor ambitiously but with a reason, backed by data such as market rates or other offers.",
     "Prepare a one-page plan: both sides' interests, both BATNAs, your target and walk-away, an opening anchor, three calibrated questions and things you could trade.",
     "Trade rather than concede: whenever you give something, ask for something ('If I sign for 12 months, can we do X?').",
     "Role-play a salary negotiation with a friend playing a firm manager, then swap roles.",
     "Negotiate something real (a market price, a phone or internet bill, rent, a deadline) and write a short debrief: what worked and what you would change."
    ],
    "checks": [
     "Write a one-page plan for a real negotiation",
     "Complete a role-played salary negotiation from both sides",
     "Make an ambitious first offer backed by a reason",
     "Negotiate one real thing using at least two techniques and write a debrief"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You handle higher-stakes and multi-issue negotiations.",
    "how": [
     "Read Bargaining for Advantage by Richard Shell for a deeper framework.",
     "Practise multi-issue deals such as salary, start date and remote days together; more issues create more room to trade.",
     "Before any job offer, research real pay data for the role and location (Levels.fyi for tech)."
    ],
    "checks": [
     "Negotiate a deal involving at least three issues",
     "Prepare pay data for your target role and location"
    ]
   }
  ],
  "session": "If you used a technique in real life since last time, write a short debrief first. Then read or watch one concept and write how it applies to something in your life this week. Practise it out loud at least three times, alone or with a friend.",
  "mistakes": [
   "Negotiating without a walk-away point; decide it beforehand so you neither cave nor overreach under pressure.",
   "Splitting the difference too early; ask questions to find interests before conceding anything.",
   "Filling silence with a lower offer; say your number and wait.",
   "Treating aggression as strength; be firm on the problem and warm with the person.",
   "Giving things away for nothing; attach a request to every concession."
  ],
  "tips": [
   "Phrase asks as questions with a reason: 'Is there any flexibility on price, since I am paying today?'",
   "Aim to hear the other side say 'That's right'; it means they feel understood, which is usually when deals move.",
   "Confirm what was agreed in writing afterwards, especially when several issues were involved."
  ],
  "res": [
   "w:Never Split the Difference Chris Voss",
   "w:Getting to Yes Fisher Ury",
   "w:Bargaining for Advantage Richard Shell",
   "v:Chris Voss negotiation tactics",
   "a:Levels.fyi"
  ],
  "next": [
   "budgeting",
   "impromptu-speaking",
   "storytelling"
  ]
 },
 {
  "id": "touch-typing",
  "name": "Touch Typing",
  "cat": "tech",
  "pitch": "Type 60 words per minute or more, accurately, without looking at the keyboard.",
  "what": "Typing with all ten fingers without looking. Each finger owns specific keys and returns to the home row (ASDF and JKL;) after every keystroke; the bumps on F and J let you find it by touch. Accuracy comes first and speed follows from it. The target is 50 to 70 words per minute at 97% accuracy or better, then numbers, symbols and the characters you use in code.",
  "why": "If you write code, essays and messages all day, typing speed and accuracy touch everything you do on a computer. More importantly, when typing is automatic your attention stays on what you are writing rather than on finding keys. The catch is a week or two of being slower before you get faster, which is the main reason people never switch.",
  "time": "4 to 6 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "A keyboard (a laptop keyboard is fine)",
   "keybr.com and Monkeytype (both free)"
  ],
  "safety": "If your wrists, forearms or fingers ache or tingle, stop for the day; repetitive strain builds slowly. Keep wrists straight and floating rather than bent on the desk, and take short breaks.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You know the home row position and which finger owns every letter key.",
    "how": [
     "Rest your index fingers on F and J (feel the bumps), the other fingers on A S D and K L ;, thumbs on the space bar.",
     "Learn the finger map: each finger covers its home key plus the keys diagonally above and below it. The index fingers also cover the middle columns (T, G, B and Y, H, N).",
     "Start keybr.com. It introduces letters gradually and only adds new ones once you are accurate.",
     "Stop looking at your hands. Cover them with a cloth if you must; every glance resets the learning."
    ],
    "checks": [
     "Place your hands on the home row with your eyes closed",
     "Say which finger types any letter you are given",
     "Reach 15 wpm on keybr without looking"
    ]
   },
   {
    "name": "Basics",
    "goal": "You type every letter without looking at 25 to 35 wpm.",
    "how": [
     "Practise 20 minutes a day, ideally as two short sessions. Daily practice beats long weekend sessions.",
     "Keep accuracy at 97% or above, and slow down whenever it drops.",
     "Switch completely: touch type for all real typing, even while slow. Falling back to your old method drags the change out.",
     "Take a 1-minute Monkeytype test once a week as your measure, and ignore day-to-day swings."
    ],
    "checks": [
     "Get keybr to introduce every letter of the alphabet",
     "Type 30 wpm at 96% accuracy on a 1-minute Monkeytype test",
     "Write a full message or assignment without looking down"
    ]
   },
   {
    "name": "Solid",
    "goal": "You type 50 to 60 wpm or more at 97% accuracy, punctuation included.",
    "how": [
     "Drill common words, then common letter pairs and triples (th, he, in, ing, tion).",
     "Add punctuation, capitals and numbers. Use the shift key on the opposite hand from the letter. Monkeytype has punctuation and numbers modes.",
     "Use occasional 15-second speed bursts, then return to accurate practice.",
     "If you program, practise code: brackets, semicolons, equals signs and underscores. Code-typing trainers use real snippets.",
     "Stay relaxed: light keystrokes, wrists floating, shoulders down."
    ],
    "checks": [
     "Hit 50 wpm at 97% accuracy on a 1-minute test",
     "Type numbers and common symbols without looking",
     "Hold 45 wpm over a 5-minute test"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You are fast and your hands rarely leave the keyboard.",
    "how": [
     "Learn keyboard shortcuts for your editor, browser and operating system so you stop reaching for the mouse.",
     "Push towards 80 wpm with targeted practice on your weakest keys (keybr shows them).",
     "If you type all day, consider Vim keybindings or a split ergonomic keyboard."
    ],
    "checks": [
     "Reach 70 wpm on a 1-minute test",
     "Learn 10 editor shortcuts and use them daily"
    ]
   }
  ],
  "session": "Warm up with 2 minutes of easy home-row words. Do 15 minutes on keybr or Monkeytype with the focus on accuracy, then one 1-minute test. Note speed and accuracy, and stop early if your hands feel tense.",
  "mistakes": [
   "Chasing speed and accepting errors; mistakes become habits, so keep accuracy at 97% or higher.",
   "Peeking at the keyboard; cover your hands if you cannot stop.",
   "Using the wrong finger for a key because it feels quicker; fix it now, because it caps your speed later.",
   "Practising for an hour once a week; 15 to 20 minutes daily works far better.",
   "Hammering the keys; a light touch is faster and easier on your hands."
  ],
  "tips": [
   "Expect to be slower than your old method in the first week. The dip is temporary.",
   "Type out text you care about (song lyrics, a favourite book passage) to keep practice interesting.",
   "keybr's per-key statistics tell you exactly which letters to drill."
  ],
  "res": [
   "w:keybr.com",
   "w:Monkeytype",
   "w:TypingClub",
   "w:typing.com",
   "w:speedcoder code typing practice"
  ],
  "next": [
   "linux-command-line",
   "regex",
   "spreadsheets"
  ]
 },
 {
  "id": "spreadsheets",
  "name": "Spreadsheet Power User",
  "cat": "tech",
  "pitch": "Turn raw data into answers with lookups, pivot tables, conditional sums and clear charts.",
  "what": "The 20% of spreadsheet features that does most of the work: relative and absolute references, IF and the conditional aggregates (SUMIFS, COUNTIFS, AVERAGEIFS), XLOOKUP and INDEX/MATCH, text and date functions, tables, pivot tables, conditional formatting, data validation and clear charts. In Google Sheets also FILTER, UNIQUE and QUERY. You finish by building a small dashboard from raw data that updates itself.",
  "why": "Spreadsheets are the most widely used programming tool in the world and show up in almost every job. Being the person who can clean a messy export and answer a question in ten minutes is a practical career skill. They also run budgets, training logs and trip plans, and many quick analyses are faster in a sheet than in code.",
  "time": "3 to 4 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "Google Sheets (free) or Excel",
   "A real dataset: your bank export, a Kaggle dataset or your own logs"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can lay data out properly and write formulas that fill down correctly.",
    "how": [
     "Set up a clean table: one header row, one row per record, one kind of value per column, no merged cells and no blank rows.",
     "Learn relative (A1), absolute ($A$1) and mixed ($A1) references. Press F4 in Excel, or type the dollar signs, to lock a reference before filling down.",
     "Practise SUM, AVERAGE, MIN, MAX, COUNT and ROUND on your dataset.",
     "Learn the navigation shortcuts: Ctrl plus arrow keys to jump, Ctrl plus Shift plus arrows to select, Ctrl plus D to fill down."
    ],
    "checks": [
     "Build a table with a calculated column that fills down correctly",
     "Write a formula that uses an absolute reference to a rate or total cell",
     "Select a 1000-row column using only the keyboard"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can answer conditional questions and look up data between tables.",
    "how": [
     "IF with AND and OR for simple decisions, IFS for several bands.",
     "SUMIFS and COUNTIFS: 'total spent on groceries in March' is one formula. Put the criteria in cells so the formula is reusable.",
     "XLOOKUP (or INDEX/MATCH in older Excel) to pull values from another table by a key. Decide what should happen when there is no match and handle it.",
     "Text and date functions: TRIM, LOWER, LEFT, SPLIT or TEXTSPLIT, TEXT, YEAR, MONTH, EOMONTH.",
     "Keep raw data on one sheet and calculations on another."
    ],
    "checks": [
     "Answer three category-and-month questions with SUMIFS",
     "Join two tables with XLOOKUP and handle missing keys",
     "Clean a messy column (extra spaces, mixed case) with formulas"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can build a dashboard from raw data that updates when the data changes.",
    "how": [
     "Pivot tables: summarise by category and month, add filters, and show values as a percentage of the total.",
     "Conditional formatting: highlight values above a threshold, use colour scales for heatmaps, and use formula rules to colour whole rows.",
     "Data validation: dropdown lists so input stays clean.",
     "Charts: line for change over time, bar for comparing categories. Label the axes, remove clutter and use one highlight colour.",
     "In Google Sheets, learn FILTER, SORT, UNIQUE and QUERY for formula-driven reports.",
     "Build a one-page dashboard for something real: a budget, training log or habit tracker."
    ],
    "checks": [
     "Build a pivot table that summarises data by two dimensions",
     "Make a chart that someone understands without explanation",
     "Build a dashboard that updates when you paste in new raw data",
     "Add a dropdown that controls what a summary shows"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You automate repetitive spreadsheet work.",
    "how": [
     "Learn LET and LAMBDA to name intermediate values and build reusable functions.",
     "Use Power Query (Excel) or Apps Script (Google Sheets) to import and clean data automatically.",
     "Move to SQL or Python when data gets too big or the logic too tangled for formulas."
    ],
    "checks": [
     "Rewrite a long formula using LET",
     "Automate one repeated task with Power Query or Apps Script"
    ]
   }
  ],
  "session": "Open a real dataset and write down one question you want answered. Learn the function or feature that answers it, then use it in two more variations. Save your best formulas on a notes tab for reuse.",
  "mistakes": [
   "Hard-coding numbers inside formulas; put inputs in their own cells and reference them.",
   "Merged cells and several tables on one sheet; they break sorting, filters and pivot tables.",
   "VLOOKUP with a column number that breaks when columns move; use XLOOKUP or INDEX/MATCH.",
   "Making a chart before knowing what question it answers; decide the message first."
  ],
  "tips": [
   "Format raw data as a table (Ctrl plus T in Excel) so formulas and ranges grow automatically.",
   "Ctrl plus backtick shows every formula at once, which makes debugging much easier.",
   "Name key cells (TaxRate) so formulas read like sentences."
  ],
  "res": [
   "v:Leila Gharani XLOOKUP",
   "v:Leila Gharani pivot tables",
   "w:Google Sheets function list",
   "w:Ben Collins Google Sheets tutorials",
   "w:Kaggle datasets"
  ],
  "next": [
   "sql",
   "budgeting",
   "regex"
  ]
 },
 {
  "id": "sql",
  "name": "SQL Basics",
  "cat": "tech",
  "pitch": "Query any relational database: filter, join, group and rank data with SQL you write yourself.",
  "what": "The language for querying relational databases. You learn to write SELECT queries with WHERE, ORDER BY and LIMIT; aggregate with COUNT, SUM, AVG, GROUP BY and HAVING; combine tables with inner and left JOINs; structure longer queries with subqueries and CTEs (WITH); and use window functions for rankings and running totals. Then INSERT, UPDATE, DELETE and designing your own tables.",
  "why": "Almost every application keeps its data in a relational database, and SQL is the shared language across PostgreSQL, MySQL, SQLite, BigQuery and the rest. It comes up in backend work, data analysis, internships and interviews. It is also small: a few dozen keywords cover most real queries, and thinking in sets rather than loops is a useful contrast to ordinary programming.",
  "time": "3 to 4 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "A browser for SQLBolt and SQL Murder Mystery",
   "SQLite plus DB Browser for SQLite (free) for your own data"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can select, filter and sort data from a single table.",
    "how": [
     "Work through SQLBolt lessons 1 to 5 in the browser: SELECT, WHERE with comparisons and LIKE, ORDER BY, LIMIT and OFFSET, DISTINCT.",
     "Type every query yourself; never paste solutions.",
     "Learn the logical order a query runs in: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. It explains why a column alias does not work in WHERE.",
     "Write queries over several lines, one clause per line."
    ],
    "checks": [
     "Complete SQLBolt lessons 1 to 5",
     "Write a query with WHERE, ORDER BY and LIMIT from memory",
     "Recite the logical order of the clauses"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can join tables and aggregate the results.",
    "how": [
     "Joins: INNER JOIN keeps only matching rows; LEFT JOIN keeps every row from the left table, with NULLs where nothing matches.",
     "Before writing a join, say what one row of the result represents (one order, one customer). That prevents duplicated rows.",
     "Aggregates: COUNT, SUM, AVG, MIN and MAX with GROUP BY. Every selected column that is not aggregated must appear in GROUP BY. Filter groups with HAVING.",
     "Learn NULL behaviour: NULL equals nothing, not even NULL, so use IS NULL. COUNT(column) skips NULLs while COUNT(*) counts every row.",
     "Solve SQL Murder Mystery, which forces you to combine joins and filters to find the culprit."
    ],
    "checks": [
     "Complete every SQLBolt lesson",
     "Solve SQL Murder Mystery",
     "Write a LEFT JOIN that finds rows with no match in the other table"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can answer real questions about your own data with readable queries.",
    "how": [
     "Load a CSV into SQLite, using DB Browser for SQLite or the sqlite3 command line with .import.",
     "Write 5 to 10 questions about the data before writing any SQL.",
     "Use CTEs (WITH clauses) to break complex queries into named steps.",
     "Window functions: ROW_NUMBER, RANK, LAG, and SUM() OVER for running totals. Use them for top-N per group.",
     "Practise on problem sets: SQLZoo, and the SQL sections of LeetCode or HackerRank."
    ],
    "checks": [
     "Load your own CSV into SQLite",
     "Answer 5 real questions about it with your own queries",
     "Write a top-3-per-category query with a window function",
     "Solve 10 medium practice problems"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You understand how databases are designed and why queries are fast or slow.",
    "how": [
     "Data modelling: primary and foreign keys, normalisation, one-to-many and many-to-many tables.",
     "Indexes and query plans: use EXPLAIN (EXPLAIN QUERY PLAN in SQLite) to see how a query runs.",
     "Use SQL from code, such as Python's sqlite3 module, always with parameterised queries to prevent SQL injection."
    ],
    "checks": [
     "Design a schema for a small app with at least 3 related tables",
     "Speed up a slow query with an index and confirm it in the query plan"
    ]
   }
  ],
  "session": "Spend 20 minutes on exercises at the edge of your ability, typing every query. Then spend 10 minutes answering one new question about your own dataset. Save good queries in a file with a comment saying what each one answers.",
  "mistakes": [
   "Joining without thinking about what one result row means, which duplicates rows and inflates sums; decide the grain first.",
   "Writing = NULL instead of IS NULL; it never matches anything.",
   "Building one enormous nested query; split it into CTEs.",
   "Using SELECT * in real queries; name the columns you need.",
   "Building queries by gluing strings together in code; always use parameters."
  ],
  "tips": [
   "Build queries in steps: run FROM and the joins first, inspect the rows, then add filters and grouping.",
   "Add LIMIT 10 while exploring so results come back instantly.",
   "Read your query aloud as an English sentence; mistakes often become obvious."
  ],
  "res": [
   "w:SQLBolt",
   "w:SQL Murder Mystery",
   "w:SQLZoo",
   "w:DB Browser for SQLite",
   "w:Mode SQL tutorial window functions"
  ],
  "next": [
   "spreadsheets",
   "regex",
   "linux-command-line"
  ]
 },
 {
  "id": "regex",
  "name": "Regular Expressions",
  "cat": "tech",
  "pitch": "Find, extract and rewrite text patterns in any editor or language with regular expressions.",
  "what": "A compact pattern language for finding and transforming text. You learn literals and the dot, character classes ([a-z], \\d, \\w, \\s), quantifiers (*, +, ?, {n,m}) and greedy versus lazy matching, anchors (^, $, \\b), groups, captures and backreferences, alternation, and lookarounds. Then you apply them in editor find and replace, grep, Python and JavaScript.",
  "why": "Text is everywhere: logs, CSVs, code, scraped pages. Renaming hundreds of identifiers, pulling every email out of a dump or reformatting dates takes seconds with a regex and an hour by hand. Every language and editor supports it, so the effort pays off everywhere, and it makes command-line tools like grep and sed far more useful.",
  "time": "2 to 3 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "regex101.com",
   "A code editor with regex find and replace, such as VS Code",
   "A messy text file to clean"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can match simple patterns with character classes and quantifiers.",
    "how": [
     "Open regex101, paste in sample text, and use its live highlighting and explanation panel for every attempt.",
     "Learn literal characters, the dot (any character), \\d (digit), \\w (word character), \\s (whitespace), and custom classes such as [aeiou] and [^0-9].",
     "Quantifiers: * (zero or more), + (one or more), ? (optional), {3} and {2,4} for exact counts.",
     "Work through RegexOne lessons 1 to 8."
    ],
    "checks": [
     "Match every 4-digit year in a paragraph",
     "Match every word that starts with a capital letter",
     "Finish the first 8 RegexOne lessons"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can anchor patterns, capture groups and use them in find and replace.",
    "how": [
     "Anchors: ^ and $ for the start and end of a line (with the multiline flag), \\b for word boundaries.",
     "Groups (...) and alternation (cat|dog). Captures are numbered from left to right by their opening bracket.",
     "Find and replace with captures: $1 in VS Code and JavaScript, \\1 in sed and Python. Turn 2026-12-11 into 11/12/2026 with one replace.",
     "Greedy versus lazy: .* takes as much as it can, .*? as little as it can. Compare both on HTML-like text.",
     "Escape special characters with a backslash when you mean them literally: . * + ? ( ) [ ] { } ^ $ | and the backslash itself."
    ],
    "checks": [
     "Reformat a column of dates with one find and replace",
     "Explain why <.*> and <.*?> match differently on the same line",
     "Write a pattern that matches whole words only"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can write readable, tested patterns for real extraction and validation tasks.",
    "how": [
     "Lookarounds match a position without consuming text: (?=...) lookahead and (?<=...) lookbehind, plus their negative forms for exclusions.",
     "Named groups such as (?<year>\\d{4}) make long patterns and the code that uses them readable.",
     "Use regex in code: re.findall and re.sub in Python, match, matchAll and replace with the g flag in JavaScript.",
     "Test both ways: list strings that should match and strings that should not, and check both. regex101 has a unit test panel.",
     "Know the limits: do not parse HTML or JSON with regex, use a parser, and keep email validation loose."
    ],
    "checks": [
     "Extract all emails, dates and phone numbers from a messy text file",
     "Write a password rule using lookaheads",
     "Test a regex with at least 5 should-match and 5 should-not-match strings",
     "Use a regex inside a Python or JavaScript script"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You use regex fluently on the command line and understand its costs.",
    "how": [
     "grep -E and sed -E for searching and editing files; ripgrep (rg) for whole codebases.",
     "Learn the differences between flavours: PCRE, JavaScript, Python and POSIX extended.",
     "Learn catastrophic backtracking: nested quantifiers such as (a+)+ can hang on certain input, a real security issue known as ReDoS."
    ],
    "checks": [
     "Do a search and replace across many files from the command line",
     "Solve 10 Regex Crossword puzzles"
    ]
   }
  ],
  "session": "Pick a real text problem or a puzzle. Build the pattern piece by piece on regex101 with test strings, checking both matches and non-matches. Then apply it in your editor or a script and save it with a comment explaining what it does.",
  "mistakes": [
   "Writing the whole pattern at once; build and test it in small pieces.",
   "Forgetting to escape the dot, so 1.5 also matches 105; use \\. for a literal dot.",
   "Letting a greedy .* swallow too much; use a lazy quantifier or a negated class such as [^,]*.",
   "Only testing strings that should match; always test some that should not.",
   "Using regex on nested formats like HTML; use a real parser."
  ],
  "tips": [
   "Negated classes ([^,]+ means everything up to the next comma) are often clearer and faster than lazy dots.",
   "Python's re.VERBOSE flag lets you spread a long pattern over several lines with comments.",
   "When a regex no longer fits on one line, two simpler steps are often clearer."
  ],
  "res": [
   "w:regex101",
   "w:RegexOne",
   "w:Regex Crossword",
   "w:regular-expressions.info tutorial",
   "w:MDN regular expressions guide"
  ],
  "next": [
   "linux-command-line",
   "sql",
   "web-page"
  ]
 },
 {
  "id": "blender",
  "name": "3D Modelling in Blender",
  "cat": "tech",
  "pitch": "Model, texture, light and render your own 3D objects in Blender, starting with the famous donut.",
  "what": "Blender is free, professional 3D software for modelling, sculpting, materials, lighting, animation and rendering. The standard way in is Blender Guru's donut tutorial, which covers navigation, mesh modelling with modifiers, basic sculpting, shader materials, scattering sprinkles with geometry nodes, lighting, cameras and rendering with Eevee and Cycles. Afterwards you model and render your own objects from reference photos.",
  "why": "3D skills feed into game art, 3D printing, product visuals, architecture, animation and motion graphics, and Blender costs nothing while being used professionally. For a programmer it also explains how meshes, normals, UVs and shaders actually work, which helps with game and graphics programming.",
  "time": "4 to 6 weeks",
  "daily": "45 min",
  "cost": 0,
  "gear": [
   "Blender (free from blender.org)",
   "A computer with a reasonable GPU",
   "A three-button mouse with a scroll wheel",
   "A number pad, or Emulate Numpad turned on in preferences"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can navigate the viewport and transform objects with shortcuts.",
    "how": [
     "Install the current Blender and pick the donut tutorial series made for the same major version; the interface changes between versions.",
     "Navigation: middle mouse to orbit, Shift plus middle mouse to pan, scroll to zoom, number pad keys for front, side and top views, and number pad period to frame the selection.",
     "Core shortcuts: G move, R rotate, S scale, then X, Y or Z to lock to an axis. Tab toggles edit mode; Shift plus A adds objects.",
     "Build a simple table and chair from cubes and cylinders using only shortcuts."
    ],
    "checks": [
     "Orbit, pan and zoom without thinking about it",
     "Move, rotate and scale objects along one axis by shortcut",
     "Build a table and chair from primitives"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can model a simple object in edit mode using modifiers.",
    "how": [
     "Edit mode: vertex, edge and face selection (1, 2, 3), extrude (E), inset (I), loop cut (Ctrl plus R) and bevel (Ctrl plus B).",
     "Modifiers: Subdivision Surface for smooth shapes, Mirror for symmetry, Solidify for thickness, Bevel for realistic edges.",
     "Follow the donut tutorial through modelling the donut and icing, pausing to do every step yourself.",
     "Apply scale (Ctrl plus A) before bevelling or adding modifiers, or they behave unevenly.",
     "Save numbered versions (donut_01, donut_02) often; Blender does crash."
    ],
    "checks": [
     "Model the donut and icing from the tutorial",
     "Use Subdivision Surface and Mirror on a model of your own",
     "Model a mug with a handle starting from a cylinder"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can produce a finished, lit and rendered image of your own design.",
    "how": [
     "Finish the donut: sculpted drips, shader materials, sprinkles with geometry nodes, lighting, camera and final render.",
     "Materials: learn the Principled BSDF, where base colour, roughness and metallic cover most surfaces. Add an image texture and learn basic UV unwrapping.",
     "Lighting: try a three-point setup and an HDRI environment. Most bad renders are bad lighting.",
     "Eevee is fast for previews; Cycles is slower and physically accurate. Turn on denoising.",
     "Model an object of your own from reference photos, such as a lamp, a climbing hold or a coffee setup, with the reference loaded in the viewport."
    ],
    "checks": [
     "Render the finished donut",
     "Render an original object with materials and lighting",
     "UV unwrap and texture one object",
     "Post a render for feedback, for example on r/blenderhelp"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You pick a direction: game assets, 3D printing, animation or full scenes.",
    "how": [
     "Game assets: low-poly modelling, clean topology and exporting to Godot, Unity or Roblox.",
     "Animation: keyframes, the graph editor and the classic bouncing ball.",
     "3D printing: watertight meshes, real-world scale and STL export."
    ],
    "checks": [
     "Animate a bouncing ball with squash and stretch",
     "Model and render a complete small room"
    ]
   }
  ],
  "session": "Spend most of the session doing rather than watching: play a short tutorial section, pause, and reproduce it. When stuck, rewind once, then search the exact problem. Save a numbered version at the end and render a quick preview to see progress.",
  "mistakes": [
   "Watching the tutorial without following along; pause every minute and do the step.",
   "Following a tutorial for an older version and getting lost in a changed interface; match versions or check the pinned comments for fixes.",
   "Not applying scale before bevels and modifiers, which gives uneven results; Ctrl plus A, then Scale.",
   "Too many subdivision levels slowing the computer to a crawl; keep the viewport level low.",
   "Flat, dull renders from the default light; add an HDRI or a proper light setup."
  ],
  "tips": [
   "Press F3 to search for any command by name when you forget a shortcut.",
   "Model at real-world scale (1 unit is 1 metre); lighting and physics behave more sensibly.",
   "Poly Haven has free HDRIs, textures and models for lighting and practice scenes."
  ],
  "res": [
   "v:Blender Guru donut tutorial",
   "v:Grant Abbitt Blender beginner",
   "w:Blender manual",
   "w:Poly Haven",
   "w:r/blenderhelp"
  ],
  "next": [
   "clay-sculpting",
   "perspective-drawing",
   "web-page"
  ]
 },
 {
  "id": "web-page",
  "name": "Build a Web Page",
  "cat": "tech",
  "pitch": "Write a responsive personal website in HTML and CSS by hand and publish it at a public URL.",
  "what": "Writing a website by hand with HTML for structure and CSS for presentation: semantic elements, the box model, typography, flexbox and grid layouts, responsive design with media queries, and accessible markup. Then putting it online for free with GitHub Pages, Netlify or Cloudflare Pages, so you have a real site at a public URL that you understand line by line.",
  "why": "The web is the most widespread platform there is, and nearly every software job touches it. Knowing HTML and CSS properly lets you build a portfolio, debug layouts inside any framework and make quick tools for yourself. A site you wrote yourself is also a good place to show projects to employers.",
  "time": "3 to 4 weeks",
  "daily": "45 min",
  "cost": 0,
  "gear": [
   "A code editor such as VS Code",
   "A modern browser with developer tools",
   "A free GitHub account for hosting"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have a well-structured HTML page open in your browser.",
    "how": [
     "Create index.html with the skeleton: doctype, html with a lang attribute, head (meta charset, viewport meta, title) and body.",
     "Add content with semantic elements: header, nav, main, section, footer, h1 to h3, p, a, ul and li, and img with alt text.",
     "Open it in the browser and inspect every element with developer tools (F12).",
     "Write the content first, without styling; good HTML is readable unstyled."
    ],
    "checks": [
     "Write a valid page skeleton from memory",
     "Build a page with a header, navigation, three sections and a footer",
     "Give every image meaningful alt text"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can style text and boxes and lay out a page with flexbox.",
    "how": [
     "Link a stylesheet. Learn selectors (element, class, descendant), specificity and the cascade.",
     "The box model: content, padding, border and margin. Set box-sizing: border-box on everything.",
     "Typography: a readable font, body text around 16 to 18 px, line height around 1.5, and lines no wider than about 65 characters.",
     "Flexbox for one-dimensional layouts: a nav bar, a row of cards, centring. Play Flexbox Froggy.",
     "Experiment with values live in developer tools, then copy what works back into your file."
    ],
    "checks": [
     "Finish Flexbox Froggy",
     "Build a navigation bar with flexbox",
     "Explain why an element is the width it is, using the box model view in developer tools"
    ]
   },
   {
    "name": "Solid",
    "goal": "Your site is responsive, accessible and live on the internet.",
    "how": [
     "CSS grid for two-dimensional layouts such as a project gallery. Play Grid Garden.",
     "Responsive design: style for a phone first, then add min-width media queries for larger screens. Test with the device toolbar in developer tools.",
     "Use CSS custom properties for colours and spacing so the design stays consistent.",
     "Check accessibility: enough colour contrast, a logical heading order, visible focus styles and full keyboard navigation.",
     "Deploy: push the folder to a GitHub repository and enable GitHub Pages, or drop it onto Netlify."
    ],
    "checks": [
     "Finish Grid Garden",
     "Make the layout work at both 360 px and 1440 px wide",
     "Score 90 or more for accessibility in Lighthouse",
     "Share the public URL of your site"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You add interactivity and a proper workflow.",
    "how": [
     "Add small JavaScript features: a menu toggle, a theme switch, data fetched from an API.",
     "Commit every change with git, and add a custom domain if you want one.",
     "Learn a framework only once the fundamentals feel solid."
    ],
    "checks": [
     "Add one JavaScript feature you wrote yourself",
     "Add a projects section with at least three entries"
    ]
   }
  ],
  "session": "Pick one section or feature to build. Write the HTML first, then style it, experimenting in developer tools and copying working values back into the file. Check it at phone width, then commit and push.",
  "mistakes": [
   "Using divs for everything; semantic elements make the page accessible and easier to style.",
   "Patching layouts with random margins and absolute positioning; use flexbox or grid.",
   "Designing only for a wide desktop screen; check phone width from the start.",
   "Pasting large blocks of CSS you do not understand; write it yourself and inspect it.",
   "Leaving deployment until the end; deploy on day one so every change is live."
  ],
  "tips": [
   "Temporarily add outline: 1px solid red to every element to see all the boxes on the page.",
   "Trust MDN as your reference over random tutorial sites.",
   "Limit yourself to two fonts and three or four colours; restraint looks professional."
  ],
  "res": [
   "w:MDN Learn web development",
   "w:Flexbox Froggy",
   "w:Grid Garden",
   "w:The Odin Project foundations",
   "w:Every Layout",
   "w:GitHub Pages quickstart"
  ],
  "next": [
   "linux-command-line",
   "regex",
   "blender"
  ]
 },
 {
  "id": "finger-whistle",
  "name": "Finger Whistle",
  "cat": "music",
  "pitch": "Produce the loud two-finger whistle that carries across a stadium, on demand.",
  "what": "A loud whistle made by folding the tip of your tongue back, holding it there with two fingers (or a thumb-and-index O), sealing your lips tightly around the fingers, and blowing a focused stream of air over the sharp edge of your lower lip. The volume comes from tongue position, a tight seal and the angle of the air, not from lung power.",
  "why": "It calls a dog, finds a friend across a festival, hails a taxi and cheers at games, and it costs nothing. Once the shape clicks you keep it for life. It is also a good lesson in patient, tiny adjustments: nothing happens for days, then at one exact angle a loud tone appears.",
  "time": "1 to 3 weeks",
  "daily": "10 min",
  "cost": 0,
  "gear": [
   "Clean hands",
   "A private spot, since early attempts are spit and later ones are very loud",
   "A glass of water"
  ],
  "safety": "A good finger whistle can pass 100 dB, so never do it right next to someone's ear, or a dog's. Stop if you feel light-headed; short sessions avoid it.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can hold the tongue fold and make a leak-free seal with your chosen grip.",
    "how": [
     "Tongue first: fold the tip back on itself so it sits about 1 cm behind your lower teeth. Check it in a mirror, 20 times without fingers.",
     "Try each grip for 3 minutes: index and middle fingers of both hands meeting at the tips, two index fingers, or the thumb and index finger of one hand pinched into an O. Pick the one where your lips seal best.",
     "Place the fingertips on the folded tongue just behind its tip, pushing it back. The fingers only go in to about the first knuckle.",
     "Pull your lips tight over your teeth and seal them hard around the fingers. Blow gently: air should leave only over the lower lip in one stream, not from the corners."
    ],
    "checks": [
     "Hold the folded tongue for 10 seconds without fingers",
     "Blow a steady hiss with no air escaping at the corners of your mouth",
     "Choose one grip and use it consistently"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can find a whistle, even a quiet one, and repeat it.",
    "how": [
     "Angle hunt: while blowing gently, tilt the fingers up and down and slide the jaw forward and back in tiny steps. Listen for any hint of a tone.",
     "When a squeak appears, freeze and repeat it 10 times. That exact shape is what you are chasing.",
     "Change one thing at a time: finger depth, tongue fold, lip tightness, air angle. If you only get air, the seal is leaking or the tongue is not far enough back.",
     "Practise in 3-minute bursts several times a day rather than one long session."
    ],
    "checks": [
     "Produce any whistle tone, however quiet",
     "Reproduce that tone 10 times in one session",
     "Get a tone on the first attempt at the start of a session"
    ]
   },
   {
    "name": "Solid",
    "goal": "You produce a loud, clear whistle on demand at least 3 times out of 5.",
    "how": [
     "Consistency drill: fingers out, reset the mouth, fingers in, whistle. Count successes out of five.",
     "Once the tone is reliable, add air pressure gradually for volume. Loudness comes from more pressure through the same shape, not a new shape.",
     "Practise outdoors, where you can be loud and hear how far it carries.",
     "Use it for real: call a friend or a dog across a park."
    ],
    "checks": [
     "Whistle 3 out of 5 attempts from a fresh start",
     "Get someone's attention from 50 m away",
     "Hold a loud whistle for 2 seconds"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You have variations and can whistle in more ways.",
    "how": [
     "Learn a second grip, such as the one-hand O, so you can whistle while holding something.",
     "Change pitch by moving the tongue slightly while blowing, for a rising call.",
     "Learn the no-fingers whistle or ordinary pucker whistling for melodies."
    ],
    "checks": [
     "Whistle loudly using one hand",
     "Whistle a two-note rising call"
    ]
   }
  ],
  "session": "Do three or four 3-minute bursts spread through the day. Each one: check the tongue fold, set the grip, check the seal with a gentle hiss, then hunt for the angle or do consistency reps. Stop at the first sign of light-headedness.",
  "mistakes": [
   "Blowing hard before you have a tone; blow gently until you find the angle, then add pressure.",
   "Pushing the fingers in too deep, which breaks the seal; the first knuckle is enough.",
   "Loose lips that leak air at the corners; pull them tight over the teeth.",
   "Changing grip every session; pick one and give it at least a week.",
   "Giving up after a few days; for some people it takes two weeks to click."
  ],
  "tips": [
   "A slightly wet lower lip seals better than a dry one.",
   "The air angle matters more than force: think of blowing down and slightly forward over the edge of the lower lip."
  ],
  "res": [
   "v:how to whistle with your fingers slow tutorial",
   "v:loud finger whistle one hand thumb index",
   "w:wikiHow whistle with fingers"
  ],
  "next": [
   "whistling",
   "beatboxing"
  ]
 },
 {
  "id": "beatboxing",
  "name": "Beatboxing",
  "cat": "music",
  "pitch": "Beatbox a steady groove with kick, hi-hat, snare and inward breath sounds at 90 bpm or faster.",
  "what": "Vocal percussion: making drum sounds with your mouth and combining them into rhythms. You start with the three core sounds, the kick drum (a punchy B with no vowel), the closed hi-hat (a crisp T) and the lip snare (PF), then learn inward sounds so you can breathe in while playing, and finally build patterns, variations and fills against a steady tempo.",
  "why": "It needs no equipment, trains rhythm and timing that carry over to every instrument and to producing beats, and builds breath control. You can practise it anywhere, on a walk or in the shower. For someone into music production it is also the quickest way to sketch a drum idea before opening the DAW.",
  "time": "4 to 6 weeks",
  "daily": "15 min",
  "cost": 0,
  "gear": [
   "A metronome app",
   "A phone to record yourself",
   "Headphones for playing along with tracks"
  ],
  "safety": "Stop if you feel dizzy, which usually means you are breathing out too much without inward sounds. Do not force harsh sounds from the throat; if your voice goes hoarse, rest it for a day.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can make a clean kick, hi-hat and lip snare.",
    "how": [
     "Kick: say B with no vowel. Close the lips, build a little air pressure, and release it in a short pop. Keep it short and punchy.",
     "Hi-hat: a crisp T with the tongue tip behind the top teeth. Add an S for a longer TS.",
     "Lip snare: a P that releases straight into an F, so PF. Firm the lips slightly so it cracks.",
     "Do each sound 50 times at a slow, even pace, and record a few to check they are clean."
    ],
    "checks": [
     "Make a kick that sounds like a drum, not a spoken B",
     "Make 20 even hi-hats in a row",
     "Make a lip snare that is clearly different from the kick"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can loop the basic beat to a metronome while breathing.",
    "how": [
     "Basic beat at 70 bpm: B T PF T, one sound per beat. The phrase 'boots and cats' carries the same rhythm.",
     "Always use a metronome. Add 5 bpm only after 2 clean minutes at the current tempo.",
     "Learn the inward K snare: pull air in sharply through a K shape at the back of the tongue. It sounds like a snare and refills your lungs.",
     "Swap one PF per bar for an inward K so you inhale as part of the beat."
    ],
    "checks": [
     "Loop B T PF T for 2 minutes at 70 bpm without losing time",
     "Make a clear inward K snare",
     "Loop a beat with inward snares for 2 minutes without running out of air"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can play a 30-second beat at 90 bpm or more with variations and a fill.",
    "how": [
     "Add variations: double kicks (B B PF T), an open hi-hat (TSS), and extra hi-hats between the beats.",
     "Build a 4-bar pattern where bar 4 is a fill, such as a run of kicks and snares.",
     "Map your breathing through the pattern: where you inhale (inward sounds) and where you exhale (kicks and outward snares).",
     "Record and listen back, since it sounds different inside your head. Hold the phone mic close without touching it for a deeper kick.",
     "Beatbox along to songs you like at their tempo, copying their drum patterns."
    ],
    "checks": [
     "Record a 30-second beat at 90 bpm with a fill",
     "Play the same beat cleanly at 100 bpm",
     "Copy the drum pattern of a song you like"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You add bass and melody and develop your own sound.",
    "how": [
     "Learn the lip roll and the inward bass, gently and without strain.",
     "Hum a simple melody or bassline over kicks and hi-hats.",
     "Watch tutorials and battles from Swissbeatbox for new sounds and ideas.",
     "Record beats into your DAW as the starting point for a track."
    ],
    "checks": [
     "Hold a lip roll for 4 beats",
     "Hum a simple melody over a kick and hi-hat pattern"
    ]
   }
  ],
  "session": "Warm up each sound for a minute. Loop your current pattern to the metronome at a comfortable tempo, then push 5 bpm faster. Learn or polish one new sound, then record 30 seconds and listen back.",
  "mistakes": [
   "Adding vowels so the sounds read as speech; make every sound short and clipped.",
   "Running out of breath because you only exhale; add inward sounds early.",
   "Practising without a metronome; tempo drift is the first thing listeners notice.",
   "Chasing new sounds before the basics are clean; a clean simple beat beats a messy complex one.",
   "Forcing volume from the throat; loudness comes from the mic and crisp articulation."
  ],
  "tips": [
   "Shorter sounds sound more like drums. Cut every sound a little shorter than feels natural.",
   "Practise over instrumental tracks in headphones to feel how your beat sits in real music."
  ],
  "res": [
   "v:Swissbeatbox beginner tutorial",
   "v:beatbox for beginners three basic sounds",
   "v:inward k snare tutorial",
   "w:online metronome"
  ],
  "next": [
   "produce-a-beat",
   "harmonica",
   "finger-whistle"
  ]
 },
 {
  "id": "harmonica",
  "name": "Blues Harmonica",
  "cat": "music",
  "pitch": "Play clean single notes, melodies from tab, a 12-bar blues in second position, and your first bends.",
  "what": "The 10-hole diatonic harmonica in C. You learn to play clean single notes, read harmonica tab (4 means blow hole 4, -4 means draw hole 4), play melodies in first position, chug train rhythms with chords, and play the blues in second position, where draw 2 is the home note and the harp sounds in G. Then the signature sound of the instrument: bending a draw note down in pitch by changing the shape inside your mouth.",
  "why": "It fits in a pocket, costs about as much as a meal out, and sounds musical within days. The blues sound is easy to get close to and deep enough for years. It trains your ear and breath, works around a campfire with a guitarist, and gives you a real melody instrument for sketching ideas.",
  "time": "6 to 8 weeks",
  "daily": "20 min",
  "cost": 25,
  "gear": [
   "A 10-hole diatonic harmonica in C, such as a Hohner Special 20",
   "A metronome app",
   "Slow blues backing tracks in G (free on YouTube)",
   "A tuner app for checking bends"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can play a clean single note on any hole, blowing and drawing.",
    "how": [
     "Hold the harp with the numbers on top, low notes on the left, cupped in your left hand.",
     "Pucker embouchure: relaxed lips, harp deep enough that the moist inner part of your lips touches the covers. Aim the air into one hole.",
     "Breathe gently from the belly through the harp. Never suck or blow hard; draw notes matter as much as blow notes.",
     "Play holes 4 to 7, blow and draw, one at a time, listening for a single clear tone."
    ],
    "checks": [
     "Play clean single notes on holes 4, 5 and 6, blow and draw",
     "Move between neighbouring holes without two notes sounding",
     "Read a line of harmonica tab and play it slowly"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can play simple melodies and a train rhythm.",
    "how": [
     "C major scale in the middle register: 4 -4 5 -5 6 -6 -7 7. Play it up and down evenly to a metronome.",
     "Learn tunes from tab: When the Saints Go Marching In, Ode to Joy, Happy Birthday.",
     "Train rhythm: chords on holes 1 to 3, alternating draw and blow while silently shaping 'too-ka-ta, too-ka-ta' into the harp.",
     "In long draw passages, breathe out through your nose so your lungs do not overfill."
    ],
    "checks": [
     "Play the C major scale up and down evenly",
     "Play two songs from tab start to finish",
     "Keep a train rhythm going for 1 minute"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can play a 12-bar blues in second position over a backing track, with bends.",
    "how": [
     "Second position: draw 2 is the root, so the harp plays in G. Learn the 12-bar form: 4 bars of chord I, 2 of IV, 2 of I, then V, IV, I and a turnaround on V.",
     "Learn a beginner 12-bar riff from tab and play it over a slow G blues backing track.",
     "First bend on draw 4: while drawing, shift your mouth shape from 'ee' to 'oo' and drop your jaw and tongue. The pitch dips. Then try draw 1 and draw 6.",
     "Move on to draw 2 and draw 3 once draw 4 works. Draw 3 has several bend steps; even a small bend counts at first.",
     "Improvise with a handful of notes (-2, -3, 4, -4, 5, 6) over the backing track."
    ],
    "checks": [
     "Play a full 12-bar riff over a backing track in time",
     "Bend draw 4 audibly, on demand",
     "Bend draw 2 or draw 3",
     "Improvise through one full chorus without stopping"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You have controlled bends and tone and play with other people.",
    "how": [
     "Bend accurately: check each bend's target pitch with a tuner app.",
     "Learn tongue blocking for a fuller tone and octave splits.",
     "Buy harps in A and D so you can play along with more songs.",
     "Play with a guitarist friend or at a blues jam."
    ],
    "checks": [
     "Hit the half-step bends on draw 1 and draw 4, confirmed with a tuner",
     "Play a song with another musician"
    ]
   }
  ],
  "session": "Warm up with slow single notes and the scale. Spend 10 minutes on technique (clean notes, then bends) and the rest on a song or a blues over a backing track. Finish with a short recording so you can hear your tone.",
  "mistakes": [
   "Lips too tight and the harp too shallow, giving thin, airy notes; relax and push the harp deeper.",
   "Sucking hard to force bends, which can damage reeds; bends come from mouth shape, not force.",
   "Only playing blow notes; the blues lives on draw notes.",
   "Learning from tab without listening; play along with recordings to learn rhythm and feel."
  ],
  "tips": [
   "Warm the harp in your hand before playing in a cold room to reduce condensation.",
   "Tap it holes-down against your palm after playing to clear moisture. Never rinse it with hot water.",
   "A very cheap harp with leaky reeds makes bending much harder; a decent one is worth it."
  ],
  "res": [
   "v:Adam Gussow beginner harmonica lessons",
   "v:Jason Ricci harmonica bending",
   "w:easy harmonica tabs for beginners",
   "v:slow blues backing track in G",
   "w:BluesHarmonica.com"
  ],
  "next": [
   "guitar-chords",
   "singing",
   "sheet-music"
  ]
 },
 {
  "id": "sheet-music",
  "name": "Read Sheet Music",
  "cat": "music",
  "pitch": "Read notes in both clefs and rhythms well enough to play or clap a simple melody at sight.",
  "what": "Standard music notation from zero: staves, treble and bass clefs, note names on lines, spaces and ledger lines, note and rest values, time signatures, dots and ties, sharps, flats and key signatures, and common markings such as repeats, dynamics and tempo. The goal is fluent recognition: you see a note or rhythm and know it without counting lines, then hear it in your head or on an instrument.",
  "why": "Notation is how most music is written down and taught, and it makes piano, guitar, choir and music theory far easier to learn. It also helps in a DAW: intervals, chords and rhythms in the piano roll make sense once you can read them. Because it is a recognition skill, short daily drills give steady, measurable progress.",
  "time": "4 to 6 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "musictheory.net exercises (free)",
   "A keyboard or free piano app to hear notes",
   "A metronome app",
   "Easy sight-reading material, such as free beginner scores"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can name every note on the treble clef staff.",
    "how": [
     "Learn the treble clef lines (E G B D F) and spaces (F A C E).",
     "Learn the landmark notes: treble G (the line the clef curls around), middle C (one ledger line below the staff) and top-line F. Read nearby notes by step from a landmark.",
     "Use the musictheory.net note identification exercise for 10 minutes, treble clef only.",
     "Play each note you name on a piano app so the symbol links to the sound and the key."
    ],
    "checks": [
     "Name every treble staff note without reciting a mnemonic",
     "Get 20 correct in a row on a treble note trainer",
     "Find any treble staff note on a keyboard"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can read both clefs and count basic rhythms.",
    "how": [
     "Bass clef: lines G B D F A, spaces A C E G. Landmarks: bass F (the line between the clef's two dots) and middle C (one ledger line above).",
     "Note values: whole (4 beats), half (2), quarter (1) and eighth (half a beat), plus the matching rests.",
     "Count out loud in 4/4: 1 and 2 and 3 and 4 and. Clap rhythms to a metronome at 60 bpm.",
     "Time signatures: the top number is beats per bar, the bottom says which note gets the beat. Practise 4/4, 3/4 and 2/4.",
     "Do a few minutes of timed note naming in both clefs every day."
    ],
    "checks": [
     "Name notes in both clefs at one every two seconds or faster",
     "Clap 10 one-line rhythms in 4/4 and 3/4 with a metronome",
     "Write the counts correctly under a bar of mixed rhythms"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can sight-read a simple melody, key signature and rhythm included.",
    "how": [
     "Dots and ties: a dot adds half the note's value. Learn the very common dotted quarter followed by an eighth.",
     "Accidentals and key signatures: learn G major (one sharp, F) and F major (one flat, B) first, then the circle of fifths.",
     "6/8 time: two groups of three eighth notes per bar. Clap a jig.",
     "Read by interval: see that the next note is a step, a skip or a leap up or down instead of naming every note.",
     "Sight-read one new easy melody a day, slowly, on a keyboard or app with a metronome, without stopping for mistakes."
    ],
    "checks": [
     "Name 30 notes in 60 seconds across both clefs",
     "Read key signatures up to two sharps and two flats",
     "Play or clap 3 unseen simple melodies in time",
     "Clap a rhythm with dots and ties correctly at first sight"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You read for an instrument and handle more complex music.",
    "how": [
     "Start an easy piano method book and read both hands together.",
     "Sight-sing with solfege (do re mi) to hear notation without an instrument.",
     "Use a sight-reading generator for fresh daily material."
    ],
    "checks": [
     "Play an easy hands-together piano piece from the score",
     "Sing a simple unseen melody using solfege"
    ]
   }
  ],
  "session": "Do 5 minutes of timed note naming across both clefs, then 5 minutes clapping rhythms to a metronome. Spend the rest sight-reading something new, slowly and without stopping. Log your trainer score to track progress.",
  "mistakes": [
   "Writing letter names under the notes; it stops you learning to read, so lean on landmarks instead.",
   "Counting lines up from the bottom for every note; learn the landmarks and read by step and skip.",
   "Reading pitch and ignoring rhythm; clap the rhythm first, then add the notes.",
   "Stopping to fix every mistake while sight-reading; keep the beat going and fix things on the next pass."
  ],
  "tips": [
   "Practise rhythm away from any instrument by tapping the rhythms in a score while commuting.",
   "Keep your eyes a beat or two ahead of what you are playing."
  ],
  "res": [
   "w:musictheory.net exercises",
   "a:Tenuto (musictheory.net app)",
   "w:Sight Reading Factory",
   "v:how to read sheet music in 15 minutes",
   "w:IMSLP free sheet music"
  ],
  "next": [
   "piano-chords",
   "singing",
   "guitar-chords"
  ]
 },
 {
  "id": "piano-chords",
  "name": "Piano Chords and Pop Songs",
  "cat": "music",
  "pitch": "Play songs from chord charts with smooth inversions and a simple two-hand pattern.",
  "what": "Playing songs from chord symbols rather than sheet music. You learn to build major and minor triads on any note from their formulas (major is the root, then 4 semitones up, then 3 more; minor is 3 then 4), use inversions so your hand barely moves between chords, play the progressions behind countless pop songs (I-V-vi-IV, vi-IV-I-V, I-vi-IV-V), and combine a left-hand bass with right-hand rhythm patterns. Then seventh chords for a richer sound.",
  "why": "Chords are the fastest route from not playing piano at all to accompanying real songs, singing along or playing with friends. They are also the foundation of producing: the progressions and voicings behind downtempo and electronic tracks are exactly what you program in a DAW, and understanding them makes writing your own much easier.",
  "time": "4 to 6 weeks",
  "daily": "20 min",
  "cost": 0,
  "gear": [
   "Any keyboard (61 keys is plenty) or a piano app",
   "A metronome app",
   "A chord chart site with a transpose tool"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can build and play the main major and minor triads.",
    "how": [
     "Find middle C and learn the names of the white keys.",
     "Major formula: start on the root, count up 4 semitones (every key, black and white), then 3 more. Build C, F and G major.",
     "Minor formula: root, up 3 semitones, then 4 more. Build A minor, D minor and E minor.",
     "Use right-hand fingers 1, 3 and 5, with a curved, relaxed hand."
    ],
    "checks": [
     "Play C, F, G, Am, Dm and Em without looking them up",
     "Build any major triad from its formula, such as D or E major",
     "Say the difference between major and minor in semitones"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can play the four-chord progression smoothly and in time.",
    "how": [
     "Play C-G-Am-F, four beats each, to a metronome at 60 to 70 bpm. Change exactly on the beat even if the new chord is late at first.",
     "Inversions: move the bottom note of a chord to the top. Play C as C-E-G, then G as B-D-G, Am as C-E-A and F as C-F-A. The hand barely moves.",
     "Add the left hand playing the root note of each chord, an octave or two lower.",
     "Drill troublesome changes in pairs, back and forth, 20 times."
    ],
    "checks": [
     "Play C-G-Am-F with inversions for 2 minutes at 70 bpm without stopping",
     "Play each of the six chords in root position and both inversions",
     "Play left-hand roots and right-hand chords together"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can play three full songs with both hands, in time.",
    "how": [
     "Right-hand rhythms: chords on every beat, then a pop pattern (beat 1, the and of 2, beat 4), then broken chords for ballads.",
     "Left-hand patterns: root on beat 1, then root and fifth, then octaves.",
     "Learn three songs you like from chord charts, such as Let It Be, Someone Like You (simplified) or Don't Stop Believin'. Transpose into easy keys if needed.",
     "Learn the other common progressions, vi-IV-I-V and I-vi-IV-V, and start spotting them in songs.",
     "Keep the rhythm going through wrong chords; stopping is the bigger mistake."
    ],
    "checks": [
     "Play three full songs from chord charts with both hands",
     "Play a song using a broken-chord pattern",
     "Transpose a song into C and play it",
     "Play a song while singing or humming the melody"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You voice chords with colour and play from lead sheets.",
    "how": [
     "Seventh chords (maj7, m7, 7) and add9 voicings, the lush sound of downtempo and neo-soul.",
     "Play from lead sheets: melody in the right hand, chords in the left.",
     "Learn the diatonic chords of a key so you can work songs out by ear.",
     "Write your own four-chord loop and record it into a DAW."
    ],
    "checks": [
     "Play a progression using only seventh chords",
     "Write and record a chord progression of your own"
    ]
   }
  ],
  "session": "Warm up by playing all your chords in root position and inversions. Spend 5 minutes drilling the hardest change, then work on a song, slowly with a metronome first and then at tempo. Finish by playing the song through once without stopping.",
  "mistakes": [
   "Jumping across the keyboard in root position; use inversions to stay close.",
   "Stopping to fix every wrong chord; keep time and fix it on the next pass.",
   "Practising without a metronome; uneven changes are the most audible problem.",
   "Choosing songs full of black-key chords too early; transpose them to C or G.",
   "Tense hands with flat fingers; keep the fingers curved and the wrists level."
  ],
  "tips": [
   "Learn each chord's number in the key (I, IV, V, vi) as well as its name; then every key works the same way.",
   "Drill chord changes away from songs: two chords, back and forth.",
   "A cheap sustain pedal makes simple patterns sound much fuller."
  ],
  "res": [
   "v:Pianote 4 chords beginners",
   "v:piano chord inversions explained",
   "v:Bill Hilton pop piano",
   "w:Ultimate Guitar chords transpose",
   "a:Simply Piano"
  ],
  "next": [
   "produce-a-beat",
   "sheet-music",
   "singing"
  ]
 },
 {
  "id": "singing",
  "name": "Sing in Tune",
  "cat": "music",
  "pitch": "Match pitch accurately, sing scales with good breath support, and perform one song in tune.",
  "what": "The foundations of singing in tune with a healthy voice: posture and breath support, warm-ups (lip trills, sirens, humming), pitch matching with real-time feedback from a pitch app, finding your comfortable range, scales and intervals, and applying it all to songs. True tone deafness is rare; most people who think they cannot sing have simply never trained pitch matching.",
  "why": "Singing in tune improves every other musical skill, because you understand melody by producing it. It is the one instrument you always carry, it lifts your mood, and it makes karaoke, campfires and birthdays more fun. If you produce music, being able to sing or hum an idea accurately is the fastest way to get it out of your head.",
  "time": "6 to 8 weeks",
  "daily": "15 min",
  "cost": 0,
  "gear": [
   "A free pitch monitor app, such as Vocal Pitch Monitor",
   "A piano app or keyboard for reference notes",
   "Headphones and a phone for recording"
  ],
  "safety": "Singing should never hurt. If you feel pain, strain or hoarseness, stop and rest your voice, and see a doctor if hoarseness lasts more than two weeks. Never squeeze the throat to reach high or loud notes.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can match a single note and know where your voice sits.",
    "how": [
     "Stand tall with shoulders relaxed and jaw loose. Breathe low: the belly and lower ribs expand while the shoulders stay still.",
     "Warm up with lip trills (relaxed closed lips fluttering while you make a sound) and gentle sirens from low to high and back.",
     "Play a comfortable note on the piano app, listen, hum it, then sing it on 'ah'. Watch the pitch app and adjust until your line sits on the target.",
     "Siren slowly down to your lowest comfortable note and up to your highest without strain, and find both on a keyboard."
    ],
    "checks": [
     "Do a 3-minute warm-up of lip trills and sirens",
     "Match 10 notes in your comfortable range within the app's target zone",
     "Write down your lowest and highest comfortable notes"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can sing steady notes and a scale in tune with breath support.",
    "how": [
     "Breath control: inhale for 4 counts, then hiss out slowly and evenly for 15 to 20 counts. Repeat 5 times.",
     "Sustain single notes for 5 to 8 seconds, keeping the line on the pitch app flat.",
     "Sing a major scale (do re mi fa sol la ti do) up and down slowly in the middle of your range, checking each note.",
     "Practise intervals: two notes a step apart, a third apart and a fifth apart, checked against the piano.",
     "Record 30 seconds a day; you hear yourself differently on a recording."
    ],
    "checks": [
     "Hold a note for 8 seconds without the pitch drifting",
     "Sing a major scale up and down in tune according to the app",
     "Hiss out steadily for 20 counts"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can sing a full song in tune and perform it for someone.",
    "how": [
     "Choose a song that sits inside your range. Change the key if needed; many karaoke tracks and apps can transpose.",
     "Learn the melody on 'la' line by line, checking hard spots on the pitch app, then add the words.",
     "Find the shaky lines on a recording and drill only those, slowly, then in context.",
     "Keep vowels open and consistent; many pitch problems on high notes are squeezed vowels.",
     "Sing along with the original, then with an instrumental, then alone."
    ],
    "checks": [
     "Sing the full melody on 'la' in tune with the app",
     "Record the song and fix the two weakest lines",
     "Sing the song for at least one other person or at karaoke",
     "Sing it unaccompanied and end in the same key you started in"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You develop range, tone and harmony.",
    "how": [
     "Learn harmony by singing a third above the melody along with a recording.",
     "Smooth out the break between chest and head voice with sirens and slides.",
     "Join a choir or take a few lessons for feedback an app cannot give."
    ],
    "checks": [
     "Sing a harmony line against a recording",
     "Siren across your break without a crack"
    ]
   }
  ],
  "session": "Warm up for 3 minutes with lip trills, sirens and humming. Spend 5 minutes on breath and pitch drills with the app, then the rest on your song: hard lines slowly, then the whole song once. Record the run-through and note one thing to improve.",
  "mistakes": [
   "Singing loudly to sound confident; sing at a comfortable volume where you can hear yourself accurately.",
   "Choosing songs outside your range; transpose or pick another song.",
   "Skipping the warm-up; a cold voice cracks and strains.",
   "Breathing high into the chest and shoulders; breathe low and keep the shoulders still.",
   "Relying on the app forever; sing a phrase without looking, then check it."
  ],
  "tips": [
   "Most pitch problems are listening problems: hear the note in your head before you sing it.",
   "Cup a hand lightly over one ear to hear your own voice more clearly.",
   "Stay hydrated through the day; a sip of water just before singing does little for the vocal folds."
  ],
  "res": [
   "a:Vocal Pitch Monitor",
   "v:Felicia Ricci singing for beginners",
   "v:lip trill warm up",
   "v:pitch matching exercise for beginners",
   "w:musictheory.net ear training"
  ],
  "next": [
   "piano-chords",
   "guitar-chords",
   "harmonica"
  ]
 },
 {
  "id": "backflip",
  "name": "Backflip",
  "cat": "body",
  "pitch": "Land a standing backflip on grass, built up safely on a trampoline and with a spotter first.",
  "what": "A standing back tuck: you jump straight up, drive your hips and knees overhead, grab your shins, rotate backward a full turn and land on your feet close to where you took off. Height comes from the jump and arm swing; rotation comes from a tight tuck, not from throwing your head back. It is learned in layers: strength on the floor, rotation on a trampoline or into a foam pit, then spotted on a sprung floor or grass, then alone.",
  "why": "It is a clear, binary goal that trains explosive leg power, core control and staying calm upside down. Climbers usually have the strength already; what holds most adults back is fear and technique, and both respond well to a structured progression. Most fit adults with a trampoline and a coach land one on the trampoline within a few sessions and on grass within a few months.",
  "time": "2 to 6 months",
  "daily": "30 to 45 min, 2 to 3 times a week",
  "cost": 25,
  "gear": [
   "Trampoline park, gymnastics gym or adult tumbling class",
   "A coach or trained spotter",
   "Soft, flat grass for the final stage",
   "Fitted clothes (nothing loose to grab or catch)"
  ],
  "safety": "A short or under-rotated backflip can land you on your head or neck, which can cause a serious spinal injury. Learn it with a coach or trained spotter, on a trampoline or into a foam pit first, and only move to grass once you land high with rotation to spare, every time. Never practise tired, on hard ground, or after drinking.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have the jump, core strength and backward-bending mobility the flip needs, and you can go upside down backward without panic.",
    "how": [
     "Bridge (wheel pose) from the floor: 3 holds of 10 to 20 s, arms straight, pushing your shoulders over your hands.",
     "Backward rolls on a mat with your chin tucked, until they are smooth and you finish on your feet.",
     "Tuck jumps: 3 sets of 8, jumping as high as you can and pulling your knees to your chest at the top.",
     "Arm-swing jumps: arms start behind your hips, drive them straight up past your ears and freeze them there at the top of the jump.",
     "Hollow body holds, 3 x 20 to 30 s, lower back pressed into the floor."
    ],
    "checks": [
     "Hold a straight-arm bridge for 20 s",
     "Do 10 tuck jumps in a row with knees above hip height",
     "Hold a hollow body position for 30 s",
     "Do 3 backward rolls in a row, ending on your feet"
    ]
   },
   {
    "name": "Basics",
    "goal": "You can rotate a back tuck on a trampoline or into a foam pit, feet first, with control.",
    "how": [
     "Start each trampoline session with 5 minutes of straight bounces, practising stopping dead by bending your knees on landing.",
     "Back drop drill: with a spotter, jump up and slightly back onto a hip-height stack of soft mats, landing flat on your back. This teaches you to jump up rather than throw back.",
     "Back tucks on the trampoline from 2 to 3 controlled bounces, spotted at first: jump up, chest up, eyes on the horizon until the peak, then pull knees to chest and grab your shins.",
     "Do 5 to 8 attempts per session in sets of 2 or 3, and stop as soon as the height or rotation drops."
    ],
    "checks": [
     "Land 5 trampoline back tucks in a row on your feet with no hands or knees touching",
     "Land a back tuck into a foam pit feet first from a standing jump"
    ]
   },
   {
    "name": "Solid",
    "goal": "You land a standing backflip on a sprung gym floor or grass, first spotted and then on your own.",
    "how": [
     "Move to the floor with your spotter: one hand on your lower back, the other under the back of your thighs. They start by helping a lot and gradually take their hands away.",
     "If you are short on height, flip off a low panel mat (20 to 30 cm) to buy time, then return to flat ground.",
     "Film every attempt from the side. Check that you reach the top of the jump before you tuck and that you land with your knees in front of your hips.",
     "Go unspotted only when your spotter says they barely touched you on 5 attempts in a row, and do your first solo ones on soft grass."
    ],
    "checks": [
     "Do 5 spotted floor backflips where the spotter reports giving almost no help",
     "Land your first unspotted backflip on grass",
     "Land 10 out of 10 on grass in a single session"
    ]
   },
   {
    "name": "Beyond",
    "goal": "Your backflip is clean and repeatable, and you use it as a base for other flips.",
    "how": [
     "Work on stuck landings: feet together, no step back, arms forward.",
     "Learn a back handspring and a side flip with a coach.",
     "Pick up the front flip, which uses the same tuck but a different take-off."
    ],
    "checks": [
     "Stick 3 backflips in a row with no step",
     "Land a spotted back handspring"
    ]
   }
  ],
  "session": "Warm up for 10 minutes: light jogging, wrist and neck circles, bridges and a few tuck jumps. Spend 10 minutes on drills, then 15 minutes on flip attempts in sets of 2 or 3 with a full minute of rest between sets. Finish while you still feel fresh with hollow holds and a couple of bridges.",
  "mistakes": [
   "Throwing your head back to start the rotation kills your height and lands you short: keep your eyes forward until you reach the top of the jump.",
   "Jumping backward instead of up makes the flip low and long: aim to land on your take-off spot.",
   "A loose tuck rotates slowly: pull your knees all the way to your chest and grab your shins.",
   "Moving to grass after one good attempt: wait until it is consistent with a spotter, and stop before you are tired."
  ],
  "tips": [
   "The arm block matters: swing your arms hard from behind you to above your head and stop them dead there; the stop transfers momentum into height.",
   "Bring your knees to your chest, not your chest to your knees; folding your upper body forward slows the rotation.",
   "Many trampoline parks run adult flip or tumbling classes; one coached session saves weeks of guessing."
  ],
  "res": [
   "v:backflip progression tutorial",
   "v:how to backflip on a trampoline",
   "v:Tapp Brothers how to backflip",
   "w:how to spot a back tuck",
   "w:adult tumbling class near me"
  ],
  "next": [
   "front-flip",
   "handstand",
   "cartwheel"
  ]
 },
 {
  "id": "front-flip",
  "name": "Front Flip",
  "cat": "body",
  "pitch": "Land a running front flip on grass, learned safely on a trampoline and with a spotter first.",
  "what": "A front tuck: from a short run and a two-foot punch take-off, you jump up, lift your hips over your head, tuck tight and rotate forward a full turn to land on your feet. Unlike the backflip you land blind: you only see the ground late in the rotation, so the timing has to be drilled. Most people learn the running version first because the run gives the height and rotation that a standing front flip lacks.",
  "why": "It trains the punch take-off used in tumbling, parkour and tricking, and it builds the same air awareness as the backflip from the other direction. The forward fall feels less scary to many people, but it is harder to land well, so the progression teaches you to control rotation instead of hoping for it. With trampoline access and a coach, most fit adults land one into a pit within a few sessions and on grass within a few months.",
  "time": "2 to 6 months",
  "daily": "30 to 45 min, 2 to 3 times a week",
  "cost": 25,
  "gear": [
   "Trampoline park, gymnastics gym or adult tumbling class",
   "A coach or trained spotter",
   "Soft, flat grass for the final stage",
   "Fitted clothes"
  ],
  "safety": "Under-rotating can land you on your back, your knees or your face, and landing with straight legs can hyperextend the knees. Learn it with a coach or trained spotter on a trampoline or into a foam pit first, and only take it to grass once you land with rotation to spare every time. Never practise on hard ground or when tired.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can roll forward safely, punch off two feet and jump straight up with power.",
    "how": [
     "Forward rolls on a mat: tuck your chin, put the back of your shoulders down first, never the top of your head.",
     "Dive rolls onto a soft mat, from a small jump to a bigger one, still rolling across the shoulders.",
     "Punch drill: 3 running steps, a small hurdle (one-foot hop), land on both feet slightly in front of your hips and rebound straight up with arms overhead. Do 10 reps.",
     "Tuck jumps, 3 sets of 8, knees to chest at the top."
    ],
    "checks": [
     "Do 5 forward rolls in a row, ending standing, with no weight on your head",
     "Do 10 punch jumps where you rebound straight up rather than forward"
    ]
   },
   {
    "name": "Basics",
    "goal": "You rotate a front tuck on a trampoline and into a foam pit, landing on your feet.",
    "how": [
     "On the trampoline, from 2 to 3 controlled bounces: arms reach up, drive your hips up and over, then tuck and grab your shins. Spotted at first.",
     "Look forward at take-off and keep your chin neutral; tuck the head only as the hips come over.",
     "Into a foam pit, do running front tucks off a sprung floor or springboard, using the punch from the drill.",
     "Do 5 to 8 quality attempts, then stop."
    ],
    "checks": [
     "Land 5 trampoline front tucks in a row on your feet",
     "Land a running front tuck into a foam pit feet first",
     "Spot the landing area before your feet touch on at least 3 attempts"
    ]
   },
   {
    "name": "Solid",
    "goal": "You land a running front flip on a sprung floor or grass, first spotted and then alone.",
    "how": [
     "Move to a sprung floor with a spotter, who supports your stomach and the back of your shoulders through the rotation.",
     "Add a thick landing mat for your first floor attempts so a short landing is soft.",
     "Film from the side and check that your hips rise above your shoulders before you tuck.",
     "Take it to soft grass alone only when your spotter says they are barely helping."
    ],
    "checks": [
     "Do 5 spotted floor front flips with almost no help from the spotter",
     "Land your first unspotted running front flip on grass",
     "Land 8 out of 10 on grass in a single session"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You refine the flip and branch into related skills.",
    "how": [
     "Shorten the run-up until you need only one or two steps.",
     "Work towards a standing front flip on a trampoline, then a sprung floor.",
     "Learn an aerial (no-handed cartwheel) or a front flip off a small ledge with a coach."
    ],
    "checks": [
     "Land a front flip from a single step on grass",
     "Land a standing front flip on a sprung floor"
    ]
   }
  ],
  "session": "Warm up for 10 minutes with jogging, joint circles and tuck jumps. Spend 10 minutes on rolls and punch drills, then 15 minutes of flip attempts in sets of 2 or 3 with full rest in between. Stop while the attempts are still getting better, not when they start getting worse.",
  "mistakes": [
   "Throwing the head and chest down at take-off makes you dive forward and land short: drive your hips up instead.",
   "Running fast and punching forward turns height into distance: the punch should send you up, not along.",
   "Landing with straight legs is hard on the knees: land with bent knees and arms forward.",
   "Opening the tuck too early because you cannot see the ground: hold the tuck until you spot it."
  ],
  "tips": [
   "The punch is most of the flip; time spent on the punch drill pays off more than extra attempts.",
   "If you keep landing on your bum, you are short on rotation: tuck tighter and faster rather than jumping harder.",
   "Learn the backflip and front flip in the same sessions; the drills overlap and the variety reduces fear."
  ],
  "res": [
   "v:front flip progression tutorial",
   "v:how to front flip on a trampoline",
   "v:front tuck punch drill",
   "w:how to spot a front tuck",
   "w:adult tumbling class near me"
  ],
  "next": [
   "backflip",
   "cartwheel",
   "handstand"
  ]
 },
 {
  "id": "whistling",
  "name": "Whistle a Tune",
  "cat": "music",
  "pitch": "Whistle a clear, in-tune melody with your lips, from a single note to a full song.",
  "what": "Pucker whistling: you round your lips into a small opening, rest the tip of your tongue behind your lower front teeth, and blow gently. The pitch is set mostly by the shape of your mouth, which is controlled by the tongue: raising the front of the tongue (as if saying 'ee') makes the note higher, lowering it ('oo') makes it lower. A typical whistler has a range of about one and a half to two octaves.",
  "why": "It is a free, always-available instrument that trains your ear: to whistle a tune in tune you have to hear the pitch before you make it, which is the same skill singers and guitarists need. It takes minutes a day, needs no gear, and the payoff is concrete: whistling the melody of a song you like, recognisably and on pitch.",
  "time": "1 to 4 weeks",
  "daily": "5 to 10 min",
  "cost": 0,
  "gear": [
   "A free chromatic tuner app (optional)"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can produce a clear whistled note on purpose, not just air.",
    "how": [
     "Wet your lips and form a small round opening, roughly the size of a drinking straw.",
     "Rest your tongue tip lightly behind your lower front teeth and blow gently; air speed matters less than the size of the hole.",
     "Adjust one thing at a time: the lip opening, then how far the lips push forward, then the tongue height, until you hear a tone.",
     "If nothing works, try whistling while breathing in; many people find the note that way first, then reverse it."
    ],
    "checks": [
     "Produce a clear note 5 times in a row on the first try",
     "Hold a single note steady for 5 s"
    ]
   },
   {
    "name": "Basics",
    "goal": "You control the pitch: up, down and to a target note.",
    "how": [
     "Slide slowly from your lowest to highest note and back, moving the tongue from an 'oo' to an 'ee' shape.",
     "Play a note on a piano app or tuner app and match it; check with the tuner.",
     "Whistle the first three notes of a major scale (do, re, mi), then the first five.",
     "Keep the lips still and let the tongue do the pitch work; it is more precise."
    ],
    "checks": [
     "Slide smoothly over at least one octave without the tone breaking",
     "Match 5 random notes from a piano app within the tuner's green zone",
     "Whistle a five-note scale up and down"
    ]
   },
   {
    "name": "Solid",
    "goal": "You can whistle a recognisable melody in tune and in rhythm.",
    "how": [
     "Whistle a full major scale up and down an octave, slowly, checking the top notes with a tuner.",
     "Pick simple melodies first (Happy Birthday, Ode to Joy), then a song you actually like.",
     "Separate notes with a light tongue touch ('too' or 'dee') instead of sliding between every note.",
     "Record yourself on your phone and compare with the original."
    ],
    "checks": [
     "Whistle a full one-octave major scale in tune",
     "Whistle a full song melody that someone else recognises",
     "Whistle along with a recording for 30 s without drifting off pitch"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You add expression and range.",
    "how": [
     "Add vibrato with a gentle pulse from the throat or jaw on long notes.",
     "Practise trills (fast alternation between two neighbouring notes) and jumps of a fifth or an octave.",
     "Whistle a harmony line over a recording, or learn the two-finger whistle for volume."
    ],
    "checks": [
     "Hold a note with even vibrato for 3 s",
     "Jump cleanly between two notes an octave apart"
    ]
   }
  ],
  "session": "Start with 1 minute of slow slides from low to high to warm up the mouth. Spend 3 minutes matching notes against a piano or tuner app, then 5 minutes on a melody, recording one take at the end to check pitch and rhythm.",
  "mistakes": [
   "Blowing hard to force a note just adds hiss: blow softly and change the lip opening instead.",
   "Opening the lips too wide gives a breathy sound: make the hole smaller than feels natural.",
   "Moving the lips to change pitch makes notes wobble: keep the lips fixed and use the tongue.",
   "Practising with dry lips: moisten them first, the tone is much clearer."
  ],
  "tips": [
   "Your easiest note is usually in the middle of your range; build the scale outward from it.",
   "Whistling quietly is easier to control than whistling loudly, so get it right quiet first.",
   "Hum the melody before you whistle it; if you cannot hum it, you do not know it well enough yet."
  ],
  "res": [
   "v:how to whistle for beginners",
   "w:pucker whistling tongue position pitch",
   "v:Geert Chatrou whistling",
   "a:Any free chromatic tuner app"
  ],
  "next": [
   "finger-whistle",
   "singing",
   "harmonica"
  ]
 },
 {
  "id": "guitar-chords",
  "name": "Guitar: Chords and Songs",
  "cat": "music",
  "pitch": "Play the common open chords, change between them in time, strum steady patterns and play full songs, including an F barre chord.",
  "what": "Rhythm guitar: holding chord shapes with the fretting hand and strumming with the other, so you can accompany yourself or others on songs. The core is about eight open chords (A, D, E, Am, Em, Dm, G, C), clean changes between them, a few strumming patterns, and eventually barre chords like F, where one finger presses all six strings. It follows the progression used by most good beginner courses, JustinGuitar in particular: a few chords at a time, daily change drills, then songs.",
  "why": "With eight chords and a couple of strumming patterns you can play a huge share of pop, folk and rock songs. It is the fastest way into making music with other people, and chord knowledge carries straight into piano, songwriting and producing: knowing how a I-V-vi-IV progression feels under your fingers makes chord programming in a DAW much quicker. Progress is very measurable, especially with timed chord changes.",
  "time": "3 to 6 months",
  "daily": "20 to 30 min",
  "cost": 150,
  "gear": [
   "An acoustic or classical guitar (a set-up from a shop helps a lot)",
   "A tuner app or clip-on tuner",
   "A few medium picks",
   "A capo (useful later)"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can tune the guitar and play D, A and E so every string rings clearly.",
    "how": [
     "Tune to standard E A D G B E with a tuner every time you pick the guitar up.",
     "Learn D, A and E one at a time. Press with the fingertips just behind the fret, thumb behind the neck, wrist relaxed.",
     "Check each chord by picking the strings one by one and fixing any that buzz or are muted.",
     "Strum each chord with four slow down-strums, counting 1, 2, 3, 4."
    ],
    "checks": [
     "Tune the guitar by ear-plus-tuner in under 2 minutes",
     "Play D, A and E with every string ringing"
    ]
   },
   {
    "name": "Basics",
    "goal": "You change between eight open chords in time and play your first songs.",
    "how": [
     "Add Am, Em, Dm, G and C, two at a time.",
     "Do one-minute changes daily: pick two chords, strum once per chord, switch back and forth for 60 s, count the changes and write the number down. Do three pairs per session.",
     "Practise with a metronome at 60 bpm, four down-strums per chord, never stopping the strumming hand even if the chord is not ready.",
     "Play your first two- and three-chord songs from a chord sheet."
    ],
    "checks": [
     "Reach 30 changes in one minute between A and D",
     "Play all eight open chords from memory",
     "Play one song start to finish without stopping"
    ]
   },
   {
    "name": "Solid",
    "goal": "You strum a steady pattern through chord changes and can play several full songs, plus an F chord.",
    "how": [
     "Learn the down, down-up, up-down-up pattern (JustinGuitar calls it Old Faithful); keep the hand moving down and up constantly and only hit the strings on the counted strums.",
     "Raise the metronome from 60 to 90 bpm in steps of 5 once a tempo feels easy.",
     "Build up to F in steps: Fmaj7 (no barre), then a small F on four strings, then the full barre. Practising the full barre shape higher up the neck first (at fret 5 it is an A) needs less pressure.",
     "Keep a list of songs you can play and add one every week."
    ],
    "checks": [
     "Play Old Faithful through a four-chord progression at 80 bpm without stopping",
     "Play 5 full songs start to finish",
     "Play a full F barre chord with all six strings ringing"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You move around the neck and add colour to your playing.",
    "how": [
     "Use E-shape and A-shape barre chords to play any major or minor chord.",
     "Learn basic fingerpicking (thumb on the bass, fingers on the top three strings).",
     "Work out simple songs by ear, starting with finding the root note of each chord."
    ],
    "checks": [
     "Play a song using only barre chords",
     "Figure out the chords of one song by ear"
    ]
   }
  ],
  "session": "Tune up, then 5 minutes of one-minute changes on your current weakest pairs and write the scores down. Spend 10 minutes on strumming with a metronome over a progression, then 10 minutes playing real songs all the way through.",
  "mistakes": [
   "Pressing far too hard causes pain and slows changes: press only until the buzz stops, just behind the fret.",
   "Stopping the strumming hand to wait for the chord hand ruins timing: keep strumming and let the chord catch up.",
   "Learning dozens of chords before playing songs: eight chords and real songs beat a chord chart you never use.",
   "Skipping the metronome: practise everything in time, slowly."
  ],
  "tips": [
   "Fingertips hurt for the first two weeks; short daily sessions build calluses faster than long weekly ones.",
   "Move all fingers to the next chord as a group; practise the shape in the air above the strings.",
   "A capo lets you play songs in the singer's key with the chords you already know."
  ],
  "res": [
   "a:JustinGuitar (free beginner course)",
   "v:JustinGuitar one minute changes",
   "v:JustinGuitar Old Faithful strumming pattern",
   "v:Marty Music how to play F chord",
   "a:Ultimate Guitar (chord sheets)"
  ],
  "next": [
   "piano-chords",
   "singing",
   "sheet-music"
  ]
 },
 {
  "id": "produce-a-beat",
  "name": "Produce a Beat",
  "cat": "music",
  "pitch": "Go from an empty project in Waveform to a finished, mixed two-minute downtempo track using Surge XT for the sounds.",
  "what": "Music production in a DAW (digital audio workstation): programming drums, writing chords, bass and a melody with MIDI, designing sounds on a synth, arranging a loop into a song with a beginning, middle and end, and mixing it so it sounds balanced on headphones and phone speakers. This guide uses Tracktion Waveform as the DAW and Surge XT, a free open-source synth, for pads, bass and leads, aimed at the slow, warm, textured downtempo and lo-fi style.",
  "why": "Producing is how most modern electronic music is made, and downtempo is a good first style: slow tempos forgive timing, the sounds are built from a few layers, and the arrangement is simple enough to finish. The main skill is finishing; people who complete many short rough tracks improve far faster than people who polish one loop forever. Waveform and Surge XT cost nothing, so the only investment is time.",
  "time": "2 to 4 months",
  "daily": "45 to 60 min",
  "cost": 0,
  "gear": [
   "A computer with Tracktion Waveform installed",
   "Surge XT synth (free)",
   "Headphones you know well",
   "Optional: a small MIDI keyboard"
  ],
  "safety": "Keep monitoring volume moderate and take breaks; long sessions at loud levels damage hearing permanently, and tired ears also make bad mix decisions.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can make a four-bar drum loop with a Surge XT part in Waveform and export it.",
    "how": [
     "Set your audio device in Waveform's settings and check you hear the metronome without crackles (raise the buffer size if you do).",
     "Set the tempo to around 80 to 90 bpm and program a four-bar beat: kick on 1 and the 'and' of 3, snare or clap on 2 and 4, eighth-note hi-hats. Use Waveform's step clip with its drum sampler.",
     "Add a track with Surge XT, browse its factory pads, and draw in one long chord per bar.",
     "Export the loop as a WAV and listen to it away from the computer."
    ],
    "checks": [
     "Export a four-bar loop with drums and one Surge XT part",
     "Save a project template with your drum kit and Surge XT already loaded"
    ]
   },
   {
    "name": "Basics",
    "goal": "You write a loop with chords, bass and a melody, and design simple sounds yourself.",
    "how": [
     "Use richer chords: minor 7ths, major 7ths and minor 9ths. A two- or four-chord loop such as Fmaj7, Em7, Dm7, Cmaj7 suits the style.",
     "Write a bassline that mostly plays the root of each chord, on a separate Surge XT patch.",
     "Learn Surge XT's core path: oscillator, filter (cutoff and resonance), amp envelope (attack, decay, sustain, release) and an LFO. Build a soft pad, a sub bass and a pluck from the Init patch.",
     "Loosen the drums: add swing, nudge hats slightly off-grid and vary their velocities."
    ],
    "checks": [
     "Make an eight-bar loop with drums, chords, bass and a melody",
     "Build three patches from scratch in Surge XT: pad, sub bass and pluck",
     "Explain what each knob you used actually changed"
    ]
   },
   {
    "name": "Solid",
    "goal": "You finish a mixed, arranged two-minute track.",
    "how": [
     "Arrange with markers: intro, section A, a breakdown, section B, outro. Add or remove one element every 4 to 8 bars so nothing loops unchanged for long.",
     "Automate a filter cutoff or reverb send to create movement in and out of the breakdown.",
     "Mix basics: keep track levels so the master peaks around -6 dB before any limiter, high-pass everything except kick and bass, pan hats and textures slightly, put reverb and delay on send tracks, and add light sidechain compression from kick to bass.",
     "Import a reference track (for example an Aloboi track you like) and compare at matched volume, switching back and forth.",
     "Check the mix on headphones, laptop speakers and a phone before exporting."
    ],
    "checks": [
     "Export a finished track of at least 2 minutes with a clear intro and ending",
     "Your track holds up next to a reference at the same volume, with no part masking another",
     "Finish two complete tracks"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You develop your own sound and finish tracks regularly.",
    "how": [
     "Add texture: field recordings, vinyl noise, resampled and pitched audio, chopped samples.",
     "Map a reference track's arrangement section by section with markers and copy its structure.",
     "Set a rhythm of one finished track every two weeks and share them."
    ],
    "checks": [
     "Release or share a track publicly (SoundCloud, Bandcamp or with friends)",
     "Finish 5 tracks within two months"
    ]
   }
  ],
  "session": "Open your template and spend 5 minutes on one deliberate skill (a Surge XT technique, a chord voicing, a mix move). Spend the rest of the session moving one track forward, ending with a quick bounce you listen to later on different speakers. Write one line on what to fix next time in the project notes.",
  "mistakes": [
   "Looping eight bars for hours instead of arranging: once the loop is decent, lay out the full structure and finish.",
   "Mixing loud makes everything sound good and hides problems: mix quietly and check loud only briefly.",
   "Stacking reverb directly on every track muddies the mix: use one or two shared send reverbs.",
   "Endless preset browsing: pick a patch in two minutes and shape it with the filter and envelope instead."
  ],
  "tips": [
   "Lower one fader before raising another; most beginner mixes are too loud overall.",
   "Lo-fi warmth often comes from low-passing the chords and drums slightly and adding gentle saturation.",
   "Bounce a version at the end of every session; listening the next morning with fresh ears is the best mixing tool you have."
  ],
  "res": [
   "v:Waveform Free beginner tutorial",
   "v:Surge XT synth tutorial beginner",
   "w:Surge XT user manual",
   "v:lofi beat tutorial chords drums",
   "w:mixing basics gain staging EQ compression beginners"
  ],
  "next": [
   "piano-chords",
   "beatboxing",
   "sheet-music"
  ]
 },
 {
  "id": "clay-sculpting",
  "name": "Sculpt with Clay",
  "cat": "creative",
  "pitch": "Hand-build a pinch pot, a coil pot, a slab box and a small figure from air-dry clay at home, then start on the pottery wheel.",
  "what": "Hand-building: shaping clay with your hands and simple tools rather than a wheel. The three classic methods are pinching (pressing a ball into a hollow form), coiling (stacking rolled ropes of clay) and slab building (cutting flat sheets and joining them). Air-dry clay lets you learn all three at home without a kiln. Throwing on a pottery wheel, firing and glazing come next, usually through a class at a community studio.",
  "why": "Clay is forgiving and quick: a finished piece takes an evening, mistakes can be squashed and restarted, and the hands-on work is a good counterweight to screen-heavy days. Hand-building teaches the basics every potter uses (even wall thickness, sound joins, slow drying), so you arrive at a wheel class already understanding the material instead of fighting it.",
  "time": "4 to 8 weeks",
  "daily": "45 to 60 min, 2 to 3 times a week",
  "cost": 20,
  "gear": [
   "Air-dry clay, about 1 kg",
   "Basic modelling tools (wooden tools, a needle tool, a sponge)",
   "A small bowl of water",
   "Plastic bag or cling film to keep clay moist",
   "A board or piece of canvas to work on",
   "Acrylic paint and varnish for finishing"
  ],
  "safety": "Air-dry clay pieces are not food-safe or waterproof, so do not eat or drink from them. In a pottery studio, clean dried clay with a wet sponge or mop rather than sweeping, because clay dust contains silica that is harmful to breathe.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can make a pinch pot with even, fairly thin walls.",
    "how": [
     "Wedge (knead) a tangerine-sized ball for a minute to even it out, then roll it smooth.",
     "Push your thumb into the centre to about 1 cm from the bottom, then pinch and rotate, working from the bottom up in small even squeezes.",
     "Aim for walls about 5 to 7 mm thick; check by feel between thumb and finger all the way round.",
     "Smooth cracks with a barely damp finger or sponge; too much water makes the clay slimy and weak."
    ],
    "checks": [
     "Make a pinch pot with walls of even thickness and no cracks",
     "Keep unused clay wrapped so it is still soft at the end of the session"
    ]
   },
   {
    "name": "Basics",
    "goal": "You build with coils and slabs and join pieces so they survive drying.",
    "how": [
     "Coil pot: roll coils about as thick as a pencil, stack them on a flat base, and blend each coil into the one below on the inside and outside.",
     "Slab box: roll a slab about 6 mm thick between two guide sticks, let it stiffen slightly (leather-hard), cut the sides with a template, then join.",
     "Every join gets score and slip: scratch both surfaces, brush on slip (clay mixed with water to a yoghurt consistency), press together and blend the seam.",
     "Dry slowly: cover loosely with plastic for the first day, then uncover, turning the piece over occasionally."
    ],
    "checks": [
     "Make a coil pot at least 10 cm tall",
     "Make a slab box with four sides and a base whose joins do not crack when dry",
     "Dry 3 pieces fully without cracks"
    ]
   },
   {
    "name": "Solid",
    "goal": "You sculpt a small, stable figure and finish it properly.",
    "how": [
     "Choose a simple animal or character and sketch it from front and side first.",
     "Bulk out thick parts around a core of scrunched aluminium foil so no part is thicker than about 2 cm.",
     "Attach limbs and details with score and slip, supporting thin parts while they dry.",
     "Sand lightly once fully dry, then paint with acrylics and seal with varnish."
    ],
    "checks": [
     "Finish a figure at least 8 cm tall with attached parts that stay on",
     "Paint and seal three finished pieces"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You start throwing on a wheel and working with fired clay.",
    "how": [
     "Find a beginner wheel course: search for pottery taster sessions at community art centres, adult education programmes, open-access studios or a university art society. Taster evenings are a cheap way to check you like it before booking a multi-week course.",
     "On the wheel, the first skill is centring; expect several sessions before your cylinders stand up straight.",
     "Learn the studio cycle: throwing, trimming at leather-hard, bisque firing, glazing, glaze firing."
    ],
    "checks": [
     "Book and attend a wheel class",
     "Centre clay and throw a cylinder at least 8 cm tall",
     "Glaze and fire one of your own pieces"
    ]
   }
  ],
  "session": "Wedge your clay and warm up by making one quick pinch pot. Spend most of the session on one project, keeping unused clay and the piece covered whenever you step away. End by cleaning tools, wrapping clay and setting work to dry somewhere away from heaters and direct sun.",
  "mistakes": [
   "Joining without scoring and slip, so parts fall off when dry: score and slip every join.",
   "Drying too fast near a radiator or in the sun causes cracks: dry slowly and evenly under loose plastic.",
   "Very uneven wall thickness makes pieces crack where thick meets thin: keep walls even.",
   "Using too much water makes clay soft and slumpy: use a damp sponge, not a wet hand."
  ],
  "tips": [
   "Small cracks in air-dry clay can be filled with a paste of the same clay and a drop of water before the piece is fully dry.",
   "A wooden spoon or a rolling pin with two identical strips of wood either side gives perfectly even slabs.",
   "Photograph pieces from several angles as you go; it shows lopsidedness you stop seeing up close."
  ],
  "res": [
   "v:air dry clay pinch pot tutorial",
   "v:coil pot hand building beginner",
   "v:slab building score and slip",
   "w:pottery wheel taster class near me",
   "a:The Great Pottery Throw Down (TV series, good for ideas)"
  ],
  "next": [
   "sketchbook",
   "origami",
   "watercolour"
  ]
 },
 {
  "id": "sketchbook",
  "name": "Draw From Life",
  "cat": "creative",
  "pitch": "Keep a daily sketchbook and draw objects, places and people from observation with confident lines and believable proportions.",
  "what": "Observational drawing: looking at something real and putting it on paper, plus the fundamentals that make that possible. It combines three tracks: drawing fundamentals in the style of Drawabox (confident lines, ellipses and boxes drawn from the shoulder, which train you to see form in 3D), gesture drawing (fast timed sketches of people that capture movement), and slow observational studies of objects around you. The sketchbook is where all of it accumulates.",
  "why": "Drawing from life trains you to see proportion, perspective and light, which feeds into everything visual: design, photography, painting, sculpture. A sketchbook habit is cheap, portable and shows clear progress when you flip back a month. Drawabox's fundamentals fix the wobbly, hesitant lines most self-taught beginners have, and gesture work stops figures looking stiff.",
  "time": "2 to 3 months",
  "daily": "20 to 30 min",
  "cost": 15,
  "gear": [
   "A5 sketchbook",
   "Black fineliner pens (0.5 mm is the Drawabox standard)",
   "A pencil",
   "Optional: a cheap ballpoint for gesture work"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have started the sketchbook and drawn your first ghosted lines and an object from life.",
    "how": [
     "Date every page and never tear pages out; the record of progress is the point.",
     "Ghosting method for lines: mark the start and end points, move your pen through the motion a few times without touching, then draw once from the shoulder with a confident stroke.",
     "Fill a page with lines drawn this way, accepting misses rather than correcting them.",
     "Draw a mug or a shoe in front of you for 10 minutes, looking at the object more than the paper."
    ],
    "checks": [
     "Fill 2 pages with ghosted straight lines",
     "Finish a 10-minute drawing of an object from life"
    ]
   },
   {
    "name": "Basics",
    "goal": "You have worked through the core line, ellipse and box exercises, plus regular gesture drawing.",
    "how": [
     "Work through Drawabox Lesson 1: superimposed lines, ghosted lines, ghosted planes, tables of ellipses, ellipses in planes, funnels, plotted perspective, rough perspective, rotated boxes and organic perspective.",
     "Follow the Drawabox 50% rule: half your drawing time on exercises, half on drawing whatever you want.",
     "Do gesture drawing on Line of Action or Quickposes: start with 2-minute poses, then 60 s and 30 s, drawing the line of action first.",
     "Draw one object from life in the sketchbook on most days."
    ],
    "checks": [
     "Complete every Drawabox Lesson 1 exercise",
     "Do 50 timed gesture drawings",
     "Sketch on 10 of the last 14 days"
    ]
   },
   {
    "name": "Solid",
    "goal": "You draw convincing objects and scenes from life with checked proportions.",
    "how": [
     "Draw boxes from the 250 Box Challenge, extending the edges to check your perspective.",
     "Measure: hold your pencil at arm's length to compare heights and widths, and look at negative spaces (the shapes between things).",
     "Draw a still life of three objects, starting with simple box and cylinder forms, then refining.",
     "Take the sketchbook out: a cafe, a station, a park. Draw people in 1 to 2 minutes and buildings in 15."
    ],
    "checks": [
     "Draw 100 boxes from the 250 Box Challenge",
     "Finish a still life of three objects where the proportions hold up when measured",
     "Fill 5 pages with sketches made in public places"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You push into form, value and the figure.",
    "how": [
     "Continue Drawabox lessons 2 to 7 (organic forms, plants, insects, animals, everyday objects, vehicles).",
     "Add value: shade three-tone studies with pencil or ink wash.",
     "Join a life drawing class for longer figure poses."
    ],
    "checks": [
     "Fill a full sketchbook",
     "Attend a life drawing session"
    ]
   }
  ],
  "session": "Warm up for 5 minutes with ghosted lines and ellipses. Spend 10 minutes on a fundamentals exercise or gesture drawing, then 10 to 15 minutes drawing something real in front of you, ending by dating the page.",
  "mistakes": [
   "Drawing from the wrist gives short, wobbly lines: lock the wrist and draw longer lines from the shoulder.",
   "Going back over lines to fix them makes drawings hairy: commit to one confident stroke and accept the miss.",
   "Drawing what you think an object looks like instead of what you see: look at the subject more than the page.",
   "Treating Drawabox as a wall you must finish before drawing for fun: keep the 50% rule."
  ],
  "tips": [
   "Use pen rather than pencil early on; not being able to erase forces you to plan the line.",
   "Small sketchbooks get used more; carry one everywhere.",
   "Turn your drawing and reference upside down, or check it in a mirror, to spot proportion errors."
  ],
  "res": [
   "a:Drawabox (free lessons)",
   "w:Drawabox lesson 1",
   "a:Line of Action (timed gesture references)",
   "v:Proko gesture drawing",
   "a:Drawing on the Right Side of the Brain (book by Betty Edwards)"
  ],
  "next": [
   "perspective-drawing",
   "draw-faces",
   "watercolour"
  ]
 },
 {
  "id": "watercolour",
  "name": "Watercolour",
  "cat": "creative",
  "pitch": "Control washes, edges and colour mixing well enough to paint small landscapes and objects from photos and from life.",
  "what": "Painting with transparent pigments diluted in water. Unlike acrylic or oil you work light to dark and keep the white of the paper for your highlights, since there is usually no white paint. The core skills are controlling how much water is on the brush versus the paper, laying flat and graded washes, getting hard and soft edges where you want them, glazing transparent layers, and mixing a full range of colours from a small palette.",
  "why": "It is portable, quick to set up and clean up, and pairs naturally with a sketchbook for drawing on location. The medium punishes overworking, so it teaches you to plan values and commit to strokes. A small, cheap kit is enough to make paintings worth keeping within a couple of months.",
  "time": "2 to 3 months",
  "daily": "30 to 45 min",
  "cost": 50,
  "gear": [
   "Student-grade paints in pans or tubes (a few colours is enough)",
   "Cotton watercolour paper, 300 gsm (cellulose paper is fine for drills)",
   "A round synthetic brush, size 8 to 12, and a small round",
   "Two water jars, paper towels and masking tape",
   "A white plate or palette for mixing"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You know your paints and can lay a flat wash and a graded wash.",
    "how": [
     "Tape the paper down on all four sides to a board to limit buckling.",
     "Make a swatch card: a stripe of each colour, from strong at one end to pale at the other.",
     "Flat wash: tilt the board slightly, load the brush fully and paint overlapping horizontal strokes, picking up the bead of paint at the bottom edge each time.",
     "Graded wash: same, adding water to the mix for each stroke so it fades from dark to light."
    ],
    "checks": [
     "Make a swatch card of every paint you own",
     "Paint a flat wash with no stripes or blooms"
    ]
   },
   {
    "name": "Basics",
    "goal": "You control wet-in-wet and wet-on-dry, glaze layers and mix colours deliberately.",
    "how": [
     "Paint wet-in-wet skies: wet the paper evenly, then drop in colour and watch how it spreads as the shine fades.",
     "Paint wet-on-dry shapes for crisp edges, and soften one edge with a damp brush.",
     "Think of paint consistency as tea, milk, cream and butter: thin for big light washes, thick for darks and late details.",
     "Make a mixing chart: every colour crossed with every other colour in a grid.",
     "Glazing exercise: three overlapping squares, each painted only after the previous one is fully dry."
    ],
    "checks": [
     "Fill a colour mixing chart for your palette",
     "Paint a wet-in-wet sky with soft clouds",
     "Glaze three layers without lifting or muddying the layer below"
    ]
   },
   {
    "name": "Solid",
    "goal": "You paint a small, finished landscape or still life with a clear light and dark structure.",
    "how": [
     "Before painting, do a 5-minute pencil value thumbnail with only three values: light, mid and dark.",
     "Use a limited palette, for example ultramarine, burnt sienna and a yellow, to keep colours harmonious.",
     "Paint in order: big light washes first, then mid-tones, then darks and small details last.",
     "Paint small (postcard size) and finish many rather than labouring over one."
    ],
    "checks": [
     "Finish 5 postcard-sized paintings from photos",
     "Finish one painting from life, outside or of a still life",
     "Keep at least one area of pure white paper as a highlight in a finished painting"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You develop a looser, more confident style and wider subjects.",
    "how": [
     "Try urban sketching: ink drawing with watercolour washes on location.",
     "Explore granulating pigments, salt and lifting textures.",
     "Paint the same scene three times with fewer strokes each time."
    ],
    "checks": [
     "Fill a sketchbook with ink and wash sketches",
     "Paint a scene in under 20 minutes that you are happy to keep"
    ]
   }
  ],
  "session": "Start with 5 minutes of a wash or edge drill on scrap paper. Do a quick value thumbnail, then spend 25 minutes on one small painting, stepping back between stages to let layers dry. Clean the palette and note what went wrong on the back of the sheet.",
  "mistakes": [
   "Touching a drying wash creates blooms and cauliflower marks: either work while it is fully wet or wait until it is completely dry.",
   "Muddy colour from mixing too many pigments: mix at most two or three colours at once.",
   "Paintings look washed out because the darks are too timid: make your darks darker than feels right, they dry lighter.",
   "Overworking the same spot: decide the stroke, make it, and leave it."
  ],
  "tips": [
   "Cotton paper matters more than expensive paint; it is the single biggest upgrade.",
   "Use two water jars, one for rinsing and one clean for mixing.",
   "Watercolour dries about 20 to 30 percent lighter than it looks when wet."
  ],
  "res": [
   "v:Steve Mitchell The Mind of Watercolor beginner",
   "v:watercolour flat and graded wash",
   "w:watercolour tea milk cream butter consistency",
   "v:Jenna Rainey watercolor beginner",
   "a:Watercolor for the Absolute Beginner (book by Mark and Mary Willenbrink)"
  ],
  "next": [
   "sketchbook",
   "perspective-drawing",
   "phone-photography"
  ]
 },
 {
  "id": "bouldering-technique",
  "name": "Bouldering Technique",
  "cat": "body",
  "pitch": "Climb more efficiently with precise footwork, good hip positioning, flags, drop knees and hooks, and move from V2-V3 to V5 and beyond without hurting your fingers.",
  "what": "Movement skill on the wall, as opposed to raw strength. Most climbers stuck around V2 to V4 pull with their arms and place their feet vaguely. Technique means putting the feet precisely and quietly, keeping the hips close to the wall and turned the right way, using flags and drop knees to stay in balance, hooking with heels and toes, reading the sequence before you start, and working hard problems (projecting) piece by piece.",
  "why": "Technique is the cheapest grade you will ever gain: better feet and hips take load off your fingers, so the same strength climbs harder problems and your tendons last longer. The jump from V3 to V5 is mostly movement, not strength, and reading a problem well is a puzzle you can study.",
  "time": "6 to 12 months",
  "daily": "90 to 120 min, 2 to 3 sessions a week",
  "cost": 20,
  "gear": [
   "Climbing shoes that fit snugly without pain",
   "Chalk and a chalk bag",
   "Gym membership or day passes",
   "Optional: a brush for cleaning holds"
  ],
  "safety": "Finger pulley injuries are the most common serious climbing injury: warm up gradually, avoid full-crimping at your limit, and stop immediately at any pop or sharp pain in a finger. Fall onto the mats with bent knees and roll backward rather than reaching out with straight arms. Leave at least one rest day between hard sessions.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have a warm-up routine and can see your own technique problems on video.",
    "how": [
     "Warm up for 15 to 20 minutes: easy traversing, then 4 to 6 problems climbing up through the grades to about two below your limit.",
     "Silent feet drill: climb V0 to V1 problems placing each foot so softly it makes no sound; watch the foot until it is on the hold.",
     "Film yourself on a problem at your limit and note where your arms bend, where your hips drift away from the wall and where feet slip.",
     "Climb with straight arms wherever possible, hanging from the skeleton and moving with the legs."
    ],
    "checks": [
     "Climb 5 easy problems in a row with completely silent feet",
     "Write down three specific technique problems from your own video"
    ]
   },
   {
    "name": "Basics",
    "goal": "You use backsteps, flags and drop knees on purpose, not by accident.",
    "how": [
     "Backstep: put the outside edge of your shoe on a hold and turn your hip into the wall; this extends your reach on the same side.",
     "Flagging: when you would swing off (barn-door), hold a leg out against the wall as a counterweight instead of placing it on a hold. Practise back flags and inside flags on easy problems.",
     "Drop knee: on steeper walls, place the foot and rotate the knee down and inward so the hip gets close to the wall.",
     "Hover hands drill: hold your hand above the next hold for 2 s before taking it, which forces you to be in balance.",
     "Downclimb easy problems instead of jumping off; it trains footwork and saves your knees."
    ],
    "checks": [
     "Climb 3 problems using a deliberate backstep on every move",
     "Stop a barn-door by flagging on 3 different problems",
     "Complete a V2 with hover hands on every move"
    ]
   },
   {
    "name": "Solid",
    "goal": "You read problems before climbing, use heel and toe hooks, and send V4 to V5 by projecting.",
    "how": [
     "Read every problem from the ground: start holds, hand sequence, where each foot goes, the crux and where you can shake out. Mime the moves before you pull on.",
     "Heel hook: place the heel on a hold at or above waist height and pull with the hamstring to take weight off the arms. Toe hook: pull the top of the shoe against a hold to stop your feet cutting loose on overhangs.",
     "Projecting: split a hard problem into sections, work the crux on its own, then link sections. Rest 3 to 5 minutes between hard attempts.",
     "Try to flash problems (send first go after reading them) at one grade below your limit every session."
    ],
    "checks": [
     "Flash 5 V3 problems",
     "Send a V4 using a heel or toe hook",
     "Send a V5 after working it over several sessions"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You climb V5 and above consistently and train sensibly for more.",
    "how": [
     "Climb outdoors with experienced partners, learning rock-specific footwork and pad placement.",
     "Add structured finger training (hangboard) only after a year or more of regular climbing, following a reputable programme at low intensity.",
     "Work on hip and hamstring mobility for high steps and heel hooks."
    ],
    "checks": [
     "Send 3 different V5 problems",
     "Climb a problem outdoors"
    ]
   }
  ],
  "session": "Warm up properly for 15 to 20 minutes, then do 15 minutes of a technique drill on easy problems. Spend 45 to 60 minutes on limit problems and projects with long rests. Finish with 10 minutes of easy volume or downclimbing and some antagonist work (push-ups, reverse wrist curls).",
  "mistakes": [
   "Looking at the next hand hold while feet scrape around: watch every foot onto its hold.",
   "Climbing square to the wall with bent arms: turn the hips, straighten the arms and push with the legs.",
   "Throwing yourself at a project for 20 attempts in a row: rest properly and change something between attempts.",
   "Full-crimping small holds when cold or tired: use an open hand or half crimp, and stop when fingers ache."
  ],
  "tips": [
   "Repeat problems you have already sent, climbing them more smoothly each time; efficiency is a skill on its own.",
   "Watch stronger climbers on your project and note their foot placements, not just their hands.",
   "If you can hear your feet land on a hold, the placement was not precise enough."
  ],
  "res": [
   "v:Movement for Climbers footwork",
   "v:Neil Gresham climbing masterclass drop knee flagging",
   "v:Hooper's Beta finger pulley injury",
   "v:Lattice Training finger strength",
   "a:The Self-Coached Climber (book by Dan Hague and Douglas Hunter)"
  ],
  "next": [
   "muscle-up",
   "flexibility",
   "pistol-squat"
  ]
 },
 {
  "id": "muscle-up",
  "name": "Bar Muscle-up",
  "cat": "body",
  "pitch": "Pull from a dead hang to above the bar in one movement, first with a controlled kip and then strict.",
  "what": "A muscle-up combines a powerful pull-up, a fast transition where your wrists and chest rotate over the bar, and a straight bar dip to lockout. The difference from a pull-up is the direction: you pull the bar towards your lower chest and hips, not your chin, while leaning slightly back so your body can get over it. On a bar, a small controlled kip (hollow-to-arch swing) is normal while learning.",
  "why": "It is a benchmark calisthenics skill that needs real pulling power, which carries over directly to climbing (dynamic moves, mantling) and general upper-body strength. The progression is concrete, needs only a bar in a park or gym, and the strength work behind it (high pull-ups, dips) is useful on its own.",
  "time": "2 to 6 months",
  "daily": "30 to 45 min, 3 times a week",
  "cost": 20,
  "gear": [
   "A sturdy bar with clearance above it (park or gym; doorway bars do not work)",
   "A long resistance band",
   "Chalk (optional)"
  ],
  "safety": "Elbow and shoulder strain usually come from rushing volume or chicken-winging (one arm getting over the bar before the other); if either joint aches, drop back to negatives and dips. Warm up the shoulders, elbows and wrists before explosive pulling and limit muscle-up attempts to 2 or 3 sessions a week.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You know your starting strength and can do a controlled kip swing.",
    "how": [
     "Test your max strict pull-ups (dead hang, chin over bar) and max straight bar dips (supporting yourself above the bar, lowering chest towards it and pressing back up).",
     "Learn the kip: from a dead hang, swing between a hollow body (legs in front) and an arch (chest forward) using the shoulders, without bending the arms.",
     "Hold the top support position on the bar, arms locked, for time."
    ],
    "checks": [
     "Record your max strict pull-ups and straight bar dips",
     "Do 10 controlled kip swings without the swing growing out of control",
     "Hold the top support position for 20 s"
    ]
   },
   {
    "name": "Basics",
    "goal": "You build the pull height and dip strength the muscle-up needs.",
    "how": [
     "Explosive pull-ups: pull as high and fast as possible, aiming the bar at your sternum. 4 sets of 3 to 5 with full rest.",
     "Straight bar dips: 3 sets of 5 to 10.",
     "Negative muscle-ups: jump or step to the top position, then lower slowly through the transition into a hang, taking 3 to 5 s.",
     "Keep building strict pull-ups to 10 or more with weekly volume."
    ],
    "checks": [
     "Do 10 strict pull-ups",
     "Do 10 straight bar dips",
     "Do 3 chest-to-bar pull-ups in a row"
    ]
   },
   {
    "name": "Solid",
    "goal": "You do your first muscle-up, then several in a row.",
    "how": [
     "Band-assisted muscle-ups: loop a band over the bar and under your knees, kip, pull towards your hips and lean the chest over.",
     "Cue the transition: pull the bar down to your hips, lean back slightly at the start, then snap the chest forward over the bar with both wrists turning together.",
     "Use a grip slightly narrower than shoulder width, with the thumbs over or around the bar as feels secure.",
     "Make 5 to 8 good attempts per session, filming from the side."
    ],
    "checks": [
     "Do one kipping muscle-up with both arms crossing the bar at the same time",
     "Do 3 muscle-ups in a row"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You clean the movement up and build further strength.",
    "how": [
     "Reduce the kip until you can muscle-up from a still dead hang.",
     "Slow the transition down for control, and learn ring muscle-ups with a false grip.",
     "Add weighted pull-ups and dips to keep progressing."
    ],
    "checks": [
     "Do a strict muscle-up with no kip",
     "Do 5 consecutive muscle-ups"
    ]
   }
  ],
  "session": "Warm up with arm circles, scapular pull-ups and a few easy pull-ups and dips. Do 15 minutes of muscle-up specific work (attempts or negatives) while fresh, then 15 minutes of strength (explosive pull-ups, dips). Finish with hollow body holds.",
  "mistakes": [
   "Pulling straight up to the chin like a normal pull-up: pull the bar towards your hips so your body can get over it.",
   "Chicken-winging one arm over first strains the elbow: practise with a band until both wrists turn over together.",
   "Skipping dips, then getting stuck in the bottom of the dip after the transition: train dips as much as pulls.",
   "An out-of-control swing instead of a kip: keep the kip small and tight, driven from the shoulders and hips."
  ],
  "tips": [
   "Think of the pull as 'pull the bar down to your pocket' rather than 'pull yourself up'.",
   "Chalk and a thin bar help a lot; thick or slippery bars make the transition much harder.",
   "Climbers often already have the pull; dips and the transition are usually the missing pieces."
  ],
  "res": [
   "v:FitnessFAQs muscle up tutorial",
   "v:Calisthenicmovement muscle up progression",
   "w:negative muscle up progression band",
   "a:r/bodyweightfitness Recommended Routine"
  ],
  "next": [
   "handstand",
   "bouldering-technique",
   "pistol-squat"
  ]
 },
 {
  "id": "skateboard-ollie",
  "name": "Skateboard: Ride and Ollie",
  "cat": "body",
  "pitch": "Push, turn and stop comfortably on a skateboard, and ollie over small obstacles while rolling.",
  "what": "Street skateboarding basics: finding your stance, pushing, balancing, turning by leaning and with kick turns, stopping safely, and then the ollie, the jump where the board seems to stick to your feet. In an ollie you snap the tail down with your back foot, drag your front foot up the grip tape to level the board in the air, lift your knees, then land with both feet over the bolts.",
  "why": "It is a fun, cheap way to get around and to practise balance and timing outdoors. The ollie is the foundation of almost every other trick, from curbs to kickflips, and learning it teaches you to break a movement into parts and drill each one. Progress is visible from week to week.",
  "time": "1 to 3 months",
  "daily": "30 to 60 min",
  "cost": 100,
  "gear": [
   "A complete skateboard from a skate shop (not a toy-store board)",
   "Flat-soled skate shoes",
   "A helmet",
   "Wrist guards while learning (recommended)"
  ],
  "safety": "Wrist fractures and head injuries are the common serious ones: wear a helmet and consider wrist guards while learning, and fall by running out or rolling rather than catching yourself on straight arms. Practise on smooth, traffic-free ground, because cracks and small stones stop the wheels and throw you forward.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You know your stance and can push, roll and stop on flat ground.",
    "how": [
     "Find your stance: whichever foot you put forward to catch yourself is usually your front foot. Left foot forward is regular, right foot forward is goofy.",
     "On grass or carpet, stand on the board with feet over the bolts and practise shifting weight.",
     "Push: front foot over the front bolts pointing forward, push with the back foot, then turn the front foot sideways and bring the back foot onto the tail.",
     "Stop with a foot brake: drag the sole of the back foot gently along the ground, or step off and run it out at low speed."
    ],
    "checks": [
     "Push and roll 20 m in a straight line without stepping off",
     "Stop from walking speed with a foot brake 5 times"
    ]
   },
   {
    "name": "Basics",
    "goal": "You ride confidently, turn both ways and pop the tail.",
    "how": [
     "Carve by leaning on your toes and heels; ride figure eights in an empty car park.",
     "Kick turns: press the tail to lift the front wheels and pivot a quarter turn, both directions.",
     "Stationary ollie pops on grass or carpet: back foot ball on the tail edge, front foot just behind the front bolts, crouch and snap the tail down.",
     "Add the front foot slide: as the tail pops, drag the outside of your front shoe up towards the nose."
    ],
    "checks": [
     "Ride a figure eight without putting a foot down",
     "Do 5 kick turns each way",
     "Do a stationary ollie on grass with the board leaving the ground"
    ]
   },
   {
    "name": "Solid",
    "goal": "You ollie while rolling and land with both feet on the bolts.",
    "how": [
     "Hold onto a rail or a friend's shoulder and ollie on flat ground at a standstill to learn the timing.",
     "Roll slowly and ollie, keeping your shoulders level and square to the board and your weight centred.",
     "Lift your knees towards your chest at the top; height comes from the knees, not the jump.",
     "Ollie over a chalk line, then a flat stick, then a small object."
    ],
    "checks": [
     "Land 5 rolling ollies in a row with both feet on the bolts",
     "Ollie over a stick or a 5 cm object while rolling"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You use the ollie on real obstacles and learn the next tricks.",
    "how": [
     "Ollie up and off curbs, approaching slightly angled at first.",
     "Learn a shove-it, a manual and a frontside 180.",
     "Drop in on a mini ramp at a skatepark, ideally with someone experienced nearby."
    ],
    "checks": [
     "Ollie up a curb while rolling",
     "Land a shove-it while rolling",
     "Drop in on a mini ramp"
    ]
   }
  ],
  "session": "Start with 10 minutes of cruising and carving to warm up. Spend 20 to 30 minutes on the current trick in short bursts with breaks, filming a few attempts. End with 5 minutes of riding something you can already do comfortably.",
  "mistakes": [
   "Leaning back on the ollie and shooting the board out ahead: keep shoulders over the board and weight centred.",
   "Not sliding the front foot, so the board pops but does not level: drag the outside of the shoe up the grip tape.",
   "Landing with feet on the tail and nose snaps boards and loses balance: aim to land on the bolts.",
   "Riding on rough or sloped ground too early: learn on smooth, flat surfaces."
  ],
  "tips": [
   "A standard 7.75 to 8.25 inch deck suits most adults; buy a complete from a skate shop and ask them to set it up.",
   "Slightly worn shoes grip better than brand-new ones; suede uppers last longer for ollies.",
   "Film from the side at ground level to see whether the board is levelling out."
  ],
  "res": [
   "v:Braille Skateboarding how to ollie",
   "v:how to push on a skateboard beginner",
   "w:regular or goofy stance test",
   "v:how to kick turn skateboard"
  ],
  "next": [
   "jump-rope",
   "backflip",
   "juggling"
  ]
 },
 {
  "id": "freestyle-swimming",
  "name": "Freestyle Swimming",
  "cat": "body",
  "pitch": "Swim continuous, relaxed front crawl with side breathing, building from one length to 400 m and beyond.",
  "what": "Front crawl: the fastest and most efficient stroke, with alternating arms, a flutter kick and the head turned to the side to breathe. Good freestyle depends far more on body position and breathing than on strength: a flat, streamlined body, a steady exhale underwater, a long reach and a catch with the elbow high, and rotation from the hips. Most adults who say they cannot swim freestyle are actually stuck on breathing.",
  "why": "It is a low-impact full-body workout that is kind to joints and complements climbing by working the back and shoulders through a full range. It is also a real safety skill. Because technique dominates, adults can improve quickly with the right drills, often going from struggling with one length to swimming 400 m in a couple of months.",
  "time": "2 to 4 months",
  "daily": "30 to 45 min, 2 to 3 times a week",
  "cost": 20,
  "gear": [
   "Goggles that seal",
   "A swimsuit (and a cap if your pool requires one)",
   "Pool access",
   "Optional: kickboard, pull buoy, short fins"
  ],
  "safety": "Learn in a lifeguarded pool and stay in your depth until you can swim 50 m and tread water calmly. Never swim open water alone; cold water and currents tire even strong pool swimmers quickly.",
  "stages": [
   {
    "name": "First steps",
    "goal": "You are relaxed with your face in the water and can float and glide in a streamline.",
    "how": [
     "Bobbing: hold the wall, breathe in through your mouth, sink and exhale steadily through nose and mouth, come up and repeat. Aim for a relaxed rhythm.",
     "Float face down with arms extended, then push off the wall in streamline: arms squeezed by the ears, hands stacked, legs together.",
     "Press your chest gently down to bring the legs up; looking at the pool floor rather than forward keeps the hips high."
    ],
    "checks": [
     "Do 10 bobs in a row exhaling fully underwater",
     "Push off and glide 5 m in streamline",
     "Float face down for 10 s"
    ]
   },
   {
    "name": "Basics",
    "goal": "You kick efficiently, breathe to the side and swim one length without stopping.",
    "how": [
     "Kick from the hips with nearly straight legs and loose ankles; small fast kicks, not big bicycle kicks.",
     "Side kicking: kick on your side with the lower arm extended, head resting on it, face turning down to exhale and up to breathe.",
     "Catch-up drill: one hand stays in front until the other arrives, which teaches the long reach.",
     "Breathe by rotating the head with the body, keeping one goggle in the water. Exhale fully underwater so you only need to inhale when you turn."
    ],
    "checks": [
     "Kick 25 m on your side with smooth breaths",
     "Swim 25 m freestyle breathing to one side without stopping"
    ]
   },
   {
    "name": "Solid",
    "goal": "You swim relaxed, continuous freestyle with bilateral breathing.",
    "how": [
     "Learn breathing every 3 strokes (alternate sides) to balance your stroke, falling back to every 2 if needed.",
     "Work the catch: enter in front of the shoulder, reach long, then bend at the elbow and pull back with the forearm vertical, keeping the elbow high.",
     "Fingertip drag drill for a relaxed, high-elbow recovery.",
     "Build distance gradually: 4 x 50 m, then 4 x 100 m with short rests, then continuous swims."
    ],
    "checks": [
     "Swim 100 m continuous with bilateral breathing",
     "Swim 400 m continuous freestyle",
     "Count your strokes per length and reduce it by 2 to 3 from your first count"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You train for distance and speed or take the stroke to open water.",
    "how": [
     "Use interval sets on the pace clock, such as 10 x 100 m with 20 s rest.",
     "Learn flip turns.",
     "Join an adult squad or masters session; coached group swims improve technique and consistency."
    ],
    "checks": [
     "Swim 1500 m continuous",
     "Do flip turns for 200 m continuous"
    ]
   }
  ],
  "session": "Swim 200 m easy as a warm-up, then 10 minutes of drills (side kick, catch-up, fingertip drag). Do a main set of repeats at a steady pace with short rests, then 100 m easy to cool down.",
  "mistakes": [
   "Holding your breath underwater, then trying to exhale and inhale in the short breathing window: exhale steadily the whole time your face is in.",
   "Lifting the head forward to breathe drops the hips: rotate to the side with one goggle staying in the water.",
   "Big, knee-driven kicks create drag and tire you: kick small and fast from the hips.",
   "Crossing the hand over the centre line on entry: enter in line with your shoulder."
  ],
  "tips": [
   "Short fins make drills much easier to learn early; drop them once the movement is automatic.",
   "Swim slower than you think; relaxation is what makes long distances possible.",
   "Get someone to film you from the side of the pool once a month and compare it with good technique videos."
  ],
  "res": [
   "a:Swim Smooth (website and Mr Smooth stroke animation)",
   "v:Effortless Swimming freestyle breathing",
   "v:Global Triathlon Network freestyle technique",
   "v:catch up drill freestyle",
   "w:adult swim lessons near me"
  ],
  "next": [
   "flexibility",
   "jump-rope",
   "first-aid"
  ]
 },
 {
  "id": "linux-command-line",
  "name": "The Linux Command Line",
  "cat": "tech",
  "pitch": "Work comfortably in a terminal: navigate, manage files and permissions, chain tools with pipes, write small scripts and administer a machine over SSH.",
  "what": "Using a shell (usually bash or zsh) to control a Linux system with typed commands instead of menus. That covers moving around the filesystem, creating and editing files, permissions, finding things, combining small tools with pipes and redirection, managing processes and packages, connecting to other machines with ssh, and automating repeated work with shell scripts.",
  "why": "Every server, cloud machine, container and most developer tooling runs through a terminal, so fluency here makes every CS task faster: debugging, deploying, data wrangling, running ML jobs on remote GPUs. Small pipelines like counting the most frequent errors in a log take one line instead of a script. The core set of commands has barely changed in decades, so the learning lasts.",
  "time": "4 to 8 weeks",
  "daily": "30 min",
  "cost": 0,
  "gear": [
   "A Linux machine, WSL, or a Mac terminal",
   "A text editor you can use in the terminal (nano, or vim later)"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You can move around the filesystem and read documentation without searching the web.",
    "how": [
     "Learn pwd, ls -la, cd (including cd -, cd .. and cd ~) and tree.",
     "Read files with cat, less, head and tail, and learn to quit less with q.",
     "Use man and --help for every new command, and install tldr for short examples.",
     "Use tab completion and Ctrl+R history search from day one."
    ],
    "checks": [
     "Navigate to 5 directories and back using only cd, ls and tab completion",
     "Find a command's option in its man page without searching online"
    ]
   },
   {
    "name": "Basics",
    "goal": "You manage files and permissions and combine tools with pipes and redirection.",
    "how": [
     "Files: mkdir -p, touch, cp -r, mv, rm (and rm -r with care), and globbing with * and ?.",
     "Permissions: read ls -l output, chmod with numbers and letters, chown, and what sudo actually does.",
     "Pipes and redirection: |, >, >>, 2>&1 and < . Build small chains with grep, sort, uniq -c, wc -l, cut and head.",
     "Find things: find with -name and -type, grep -rn, and ripgrep (rg) if available.",
     "Start OverTheWire Bandit, which teaches these through levels you solve over ssh."
    ],
    "checks": [
     "Count the 5 most common words in a text file with one pipeline",
     "Make a script executable and run it with ./script.sh",
     "Finish Bandit levels 0 to 10"
    ]
   },
   {
    "name": "Solid",
    "goal": "You write useful shell scripts, manage processes and work on remote machines.",
    "how": [
     "Processes: ps aux, top or htop, kill and kill -9, jobs, fg and bg, running things in the background, and nohup.",
     "Environment: variables, PATH, export, and your .bashrc with aliases and functions.",
     "Scripting: a shebang line, variables, quoting, if, for, exit codes, and set -euo pipefail. Run every script through shellcheck.",
     "Remote: ssh with keys, ~/.ssh/config host aliases, scp and rsync.",
     "Text tools: sed for substitutions, awk for column work, xargs to feed results into another command."
    ],
    "checks": [
     "Write a script that backs up a folder to a dated archive and passes shellcheck",
     "Log into a remote machine with an SSH key and a host alias",
     "Finish Bandit levels 11 to 20"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You customise and automate your environment.",
    "how": [
     "Use tmux to keep sessions alive on remote machines and split panes.",
     "Schedule jobs with cron or systemd timers, and read logs with journalctl.",
     "Keep your dotfiles in a git repo, and work through the MIT Missing Semester lectures."
    ],
    "checks": [
     "Run a scheduled job that writes to a log file every day",
     "Finish every Bandit level"
    ]
   }
  ],
  "session": "Spend 10 minutes learning one command or concept properly from its man page and trying every option you might use. Then spend 20 minutes on a Bandit level or a real task from your own work done entirely in the terminal.",
  "mistakes": [
   "Copying commands from the internet without understanding them: paste them into explainshell.com first.",
   "Running rm -r or sudo commands with globs you have not checked: run ls with the same glob first.",
   "Unquoted variables break on filenames with spaces: quote them as \"$var\".",
   "Learning dozens of commands from lists: learn the ones you need for real tasks and repeat them."
  ],
  "tips": [
   "Ctrl+R (reverse history search) and Alt+. (last argument) save a surprising amount of typing.",
   "Make a personal cheat sheet file and add every new trick you actually use.",
   "Do a week of tasks you normally do in a GUI (file moves, searches, git) only in the terminal."
  ],
  "res": [
   "a:The Linux Command Line (free book by William Shotts, linuxcommand.org)",
   "a:OverTheWire Bandit (wargame)",
   "a:MIT Missing Semester (free lectures)",
   "a:explainshell.com",
   "a:ShellCheck",
   "a:tldr pages"
  ],
  "next": [
   "regex",
   "touch-typing",
   "sql"
  ]
 },
 {
  "id": "neural-net-from-scratch",
  "name": "Build a Neural Network From Scratch",
  "cat": "tech",
  "pitch": "Write your own autograd engine, train an MLP with it, then build a character-level language model and a tiny GPT in PyTorch, understanding every line.",
  "what": "Implementing the core of deep learning yourself instead of calling a library: a scalar autograd engine (like Karpathy's micrograd) that computes gradients by backpropagation through a graph of operations; a small multilayer perceptron trained with gradient descent; then, in PyTorch, character-level language models of increasing power, from a bigram model to an MLP, and finally a small transformer (GPT) that generates text. Andrej Karpathy's free series Neural Networks: Zero to Hero follows this exact path.",
  "why": "Most people use neural networks as black boxes, and get stuck when training fails. Writing backprop yourself makes gradients, loss curves, initialisation and learning rates concrete, so you can debug real models later (including your own projects). The series ends at the architecture behind modern language models, so you finish understanding how they work in practice, not just in diagrams.",
  "time": "6 to 10 weeks",
  "daily": "60 to 90 min",
  "cost": 0,
  "gear": [
   "A computer with Python, NumPy and PyTorch",
   "Jupyter notebooks or Google Colab (free GPU for the GPT stage)",
   "Paper for drawing computation graphs"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You understand derivatives as sensitivity and can backpropagate through a tiny expression by hand and in code.",
    "how": [
     "Refresh the chain rule and estimate a derivative numerically: (f(x+h) - f(x)) / h with a small h.",
     "Watch the micrograd lecture with your own notebook open, pausing to type each piece before Karpathy does.",
     "Implement a Value class with data, grad, add, multiply and tanh, recording parents and the operation.",
     "Write backward() with a topological sort, and draw the computation graph for a small expression on paper."
    ],
    "checks": [
     "Your gradients for a 5-operation expression match a numerical estimate",
     "Your gradients match PyTorch's on the same expression to 1e-6"
    ]
   },
   {
    "name": "Basics",
    "goal": "You train a small MLP with your own engine and start on language models.",
    "how": [
     "Build Neuron, Layer and MLP classes on top of Value, with a parameters() method.",
     "Train on a tiny dataset (for example a few labelled points, or two interleaving half-moons): forward pass, loss, zero the gradients, backward, update.",
     "Plot the loss over steps and try different learning rates to see divergence and slow convergence.",
     "Follow the makemore part 1 lecture: a bigram character model by counting, then the same model as a neural net trained with gradient descent."
    ],
    "checks": [
     "Your micrograd MLP drives the loss on a small dataset close to zero",
     "Your bigram model samples new names from a names dataset",
     "Explain why gradients must be zeroed before each backward pass"
    ]
   },
   {
    "name": "Solid",
    "goal": "You build an MLP language model in PyTorch and understand how to make training work.",
    "how": [
     "Follow makemore parts 2 and 3: character embeddings, a hidden layer, mini-batches, train, dev and test splits, and finding a good learning rate.",
     "Study activation and gradient statistics, sensible initialisation and batch normalisation.",
     "Do the backprop ninja lecture: compute gradients through the network by hand at tensor level and check them against PyTorch.",
     "Sanity check every new model by overfitting a single small batch first."
    ],
    "checks": [
     "Your MLP name model reaches a dev loss around 2.2 or lower",
     "Your hand-written tensor gradients match PyTorch's",
     "Generated names look plausible to someone else"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You build a small GPT and apply what you learned to your own data.",
    "how": [
     "Follow Let's build GPT from scratch: self-attention, multi-head attention, feed-forward blocks, residual connections and layer norm, trained on Tiny Shakespeare.",
     "Read through nanoGPT and the tokenizer lecture to see how real models are trained and fed text.",
     "Train a small model on a text corpus of your own choosing and write up what changed results."
    ],
    "checks": [
     "Your GPT generates text with Shakespeare-like structure",
     "Train a model on your own dataset and compare two architectures"
    ]
   }
  ],
  "session": "Re-run yesterday's notebook to reload context, then watch 15 to 20 minutes of the current lecture while typing along. Spend the rest of the session changing something on your own (a hyperparameter, an extra layer, a different dataset) and writing a one-line note of what happened.",
  "mistakes": [
   "Watching the lectures without coding: pause and type everything yourself, then rebuild it from memory the next day.",
   "Forgetting to zero gradients, so they accumulate across steps: zero them before every backward pass.",
   "Silent broadcasting bugs in tensor maths: print shapes constantly and assert the ones you expect.",
   "Tuning on the test set: keep a separate dev split and look at the test loss only at the end."
  ],
  "tips": [
   "If a model will not learn, first check that it can overfit a single batch; if it cannot, the bug is in the code, not the data.",
   "Keep the 3Blue1Brown neural network videos for intuition alongside Karpathy for implementation.",
   "Log every run's settings and final loss in a simple table; patterns show up fast."
  ],
  "res": [
   "a:Andrej Karpathy: Neural Networks: Zero to Hero (free YouTube series)",
   "v:Karpathy spelled-out intro to neural networks and backpropagation micrograd",
   "v:Karpathy Let's build GPT from scratch",
   "a:3Blue1Brown neural networks series",
   "w:Karpathy nanoGPT GitHub",
   "a:Dive into Deep Learning (free book, d2l.ai)"
  ],
  "next": [
   "linux-command-line",
   "mental-math",
   "spreadsheets"
  ]
 },
 {
  "id": "speed-chess",
  "name": "Get Better at Chess",
  "cat": "mind",
  "pitch": "Raise your online rapid rating steadily with a simple plan: daily tactics, reviewed rapid games, core endgames and a small opening repertoire.",
  "what": "A structured improvement plan for an adult club-level player. Below about 1800, most games are decided by tactics and blunders, so the plan puts most time there: daily puzzles, a fixed checks-captures-threats routine every move, rapid games slow enough to think, and an honest review of each game. Around that sit the endgames every player needs and a compact opening repertoire built on principles rather than memorised lines.",
  "why": "Rating gives honest, quick feedback on whether your practice is working, which makes chess a good model for deliberate practice in general. A clear plan avoids the common trap of playing hundreds of blitz games and staying at the same rating. The calculation and pattern work also trains focus and patience.",
  "time": "3 to 6 months",
  "daily": "45 min",
  "cost": 0,
  "gear": [
   "A Lichess or Chess.com account",
   "A notebook or study for game notes"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You have a baseline rating and a thinking routine you use every move.",
    "how": [
     "Play 10 rapid games (15+10 or slower) to get a reliable baseline rating, and note your puzzle rating too.",
     "Before every move, check for your opponent's checks, captures and threats, then your own.",
     "Before you click, do a blunder check: what can my opponent do after this move?",
     "Stop playing bullet and fast blitz while working on the plan."
    ],
    "checks": [
     "Record your rapid and puzzle ratings after 10 games",
     "Play 3 games where you consciously do the blunder check every move"
    ]
   },
   {
    "name": "Basics",
    "goal": "Tactics, reviews and basic checkmates are part of your daily routine.",
    "how": [
     "Do 20 minutes of puzzles daily, solving each fully in your head before moving; use themed puzzles for weak patterns (forks, pins, skewers, back rank, discovered attacks).",
     "Review every rapid game yourself before turning on the engine: find the moment it turned and write one sentence on why.",
     "Learn the basic mates until automatic: king and queen against king, king and rook against king, and two rooks.",
     "Learn the main checkmate patterns: back rank, smothered mate, Anastasia's mate, Arabian mate."
    ],
    "checks": [
     "Mate with king and rook against king in under 30 moves against the computer",
     "Review 10 games with a written note on each",
     "Raise your puzzle rating by 100 points"
    ]
   },
   {
    "name": "Solid",
    "goal": "You have a simple repertoire, know key endgames and have gained a clear amount of rating.",
    "how": [
     "Build a repertoire on one page: one opening as White (for example 1.e4 with the Italian, or the London System), one reply to 1.e4 and one to 1.d4 as Black. Learn the plans and typical pawn structures, not 20 moves of theory.",
     "Learn king and pawn endgames (opposition, the square of the pawn), then rook endgames: the Lucena and Philidor positions.",
     "After each loss in the opening, look up only the move where you left your preparation and add it.",
     "Play 3 to 5 rapid games a week, all reviewed."
    ],
    "checks": [
     "Gain 150 to 200 rapid rating points over your baseline",
     "Win the Lucena position and hold the Philidor against the computer",
     "Write your repertoire on one page and play it in 10 games"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You train calculation and understanding beyond patterns.",
    "how": [
     "Work through a structured tactics book such as The Woodpecker Method, repeating the same set faster each cycle.",
     "Study annotated master games and play slower classical games, online or at a local club.",
     "Enter an over-the-board tournament."
    ],
    "checks": [
     "Play a rated over-the-board tournament",
     "Complete one full cycle of a tactics book"
    ]
   }
  ],
  "session": "Do 20 minutes of puzzles, then play one rapid game with full focus. Spend 10 to 15 minutes reviewing it, first alone and then with the engine, and add any lesson to your notes or repertoire.",
  "mistakes": [
   "Playing lots of fast games and calling it practice: play slower games and review them.",
   "Rushing puzzles for rating: calculate the full line before moving, even if slower.",
   "Memorising opening lines without plans: learn why the moves are played and what the middlegame is about.",
   "Turning on the engine immediately: find your own mistakes first, then check."
  ],
  "tips": [
   "Losing on time is often a thinking-routine problem, not a speed problem; spend time on critical moves and play obvious ones quickly.",
   "Track your rating weekly, not after every game; single results are noise.",
   "Lichess Practice has free interactive lessons for checkmates and basic endgames."
  ],
  "res": [
   "a:Lichess (puzzles, Practice section, studies)",
   "a:Chess.com (lessons and puzzles)",
   "v:Daniel Naroditsky speedrun",
   "a:Silman's Complete Endgame Course (book by Jeremy Silman)",
   "a:The Woodpecker Method (book by Axel Smith and Hans Tikkanen)"
  ],
  "next": [
   "chess-tactics",
   "memory-palace",
   "mental-math"
  ]
 },
 {
  "id": "lockpicking",
  "name": "Lockpicking",
  "cat": "practical",
  "pitch": "Open pin tumbler locks you own with a tension wrench and pick, progressing from a single pin to security-pinned locks.",
  "what": "Locksport: picking locks as a puzzle and a hobby. A pin tumbler lock has a rotating core held in place by stacks of pins; the right key lifts each stack so the gap lines up with the edge of the core. Picking does the same thing one pin at a time: light turning pressure from a tension wrench makes one pin bind, you lift it until it sets with a small click, then find the next. Locksport has two firm rules: never pick a lock you do not own or have explicit permission to pick, and never pick a lock that is in use, since you can damage it.",
  "why": "It is a tactile, absorbing puzzle that trains fine motor control and patience, and it shows you how easily many cheap locks open, which is useful knowledge for securing your own things. Progress is very clear: each new lock or added pin is a defined step. It costs little and fits into short sessions at a desk.",
  "time": "4 to 8 weeks",
  "daily": "15 to 20 min",
  "cost": 40,
  "gear": [
   "A beginner pick set with hooks and tension wrenches (top and bottom of keyway)",
   "A repinnable practice lock or progressive lock set",
   "A few cheap padlocks you own",
   "Optional: a clear acrylic lock for seeing the pins"
  ],
  "safety": "",
  "stages": [
   {
    "name": "First steps",
    "goal": "You understand how a pin tumbler lock works and open a simple lock by single-pin picking.",
    "how": [
     "Check the law where you live on owning and carrying picks, and follow the two locksport rules.",
     "Learn the parts: plug (core), shell, key pins, driver pins, springs and the shear line.",
     "Insert the tension wrench, apply very light turning pressure (about the weight of a pen pressing on a key), and gently probe each pin from back to front with a hook.",
     "Find the pin that feels stiff (binding), lift it until you feel a click and a tiny rotation of the core, then find the next binding pin."
    ],
    "checks": [
     "Explain the shear line and why only one pin binds at a time",
     "Open a clear practice lock or a cheap padlock by single-pin picking"
    ]
   },
   {
    "name": "Basics",
    "goal": "You pick progressively harder locks by feel, without needing to see the pins.",
    "how": [
     "Use a repinnable lock: start with 1 pin, open it 5 times, then add a pin and repeat up to 5 pins.",
     "Keep tension light; most failures come from too much pressure, which binds everything.",
     "Practise both bottom-of-keyway and top-of-keyway tension and use whichever leaves more room.",
     "Count and say the binding order out loud as you go."
    ],
    "checks": [
     "Open the 3-pin setting of your practice lock in under 1 minute",
     "Open the 5-pin practice lock 3 times in a row",
     "Name the binding order of the pins in your practice lock"
    ]
   },
   {
    "name": "Solid",
    "goal": "You reliably pick standard locks and handle security pins.",
    "how": [
     "Pick a variety of cheap padlocks and cylinders you own; each keyway feels different.",
     "Add a spool pin to your practice lock: when you get a false set (the core turns noticeably but does not open), find the pin that pushes back against the wrench, ease tension slightly and let the core counter-rotate as you lift it.",
     "Try raking (a fast scrubbing motion with a rake pick) to compare with single-pin picking.",
     "Time yourself and keep a log of every lock opened."
    ],
    "checks": [
     "Open a standard 5-pin padlock in under 2 minutes",
     "Open a lock containing at least one spool pin",
     "Recognise a false set and recover from it"
    ]
   },
   {
    "name": "Beyond",
    "goal": "You take on harder locks and the wider hobby.",
    "how": [
     "Work through the r/lockpicking belt ranking list, starting at the lower belts.",
     "Learn to disassemble and repin your own locks to create new challenges.",
     "Watch how experienced pickers approach high-security locks and talk with the locksport community."
    ],
    "checks": [
     "Earn the first belts on the r/lockpicking ranking list",
     "Disassemble, repin and reassemble a lock that still works with its key"
    ]
   }
  ],
  "session": "Warm up by opening a lock you already know. Spend 10 to 15 minutes on your current challenge lock, resetting tension fully after every failed attempt instead of grinding. End by writing the lock, time and binding order in your log.",
  "mistakes": [
   "Too much tension, so every pin binds and nothing sets: use far less force than feels natural.",
   "Lifting pins too high and oversetting them: lift until the click, then stop.",
   "Picking a lock you rely on and damaging it: practise only on locks bought for practice.",
   "Relying only on a clear lock: its feel is unusual, so move to normal locks early."
  ],
  "tips": [
   "Hold the pick like a pen and rest your hand against the lock for steadier movement.",
   "If you get stuck, release tension completely and start again; a fresh reset often beats persistence.",
   "Cheap locks with loose tolerances can actually be harder to feel than better-made ones."
  ],
  "res": [
   "v:LockPickingLawyer single pin picking",
   "v:BosnianBill lock picking basics",
   "w:r/lockpicking belt ranking",
   "w:how pin tumbler locks work",
   "w:locksport ethics rules"
  ],
  "next": [
   "knots",
   "card-magic",
   "rubiks-cube"
  ]
 }
];
