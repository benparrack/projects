// Data for the non-geography decks: the Greek alphabet and the periodic table.
// Each deck has top-level groups (conts) and second-level groups (subs), the same roles continents and
// regions play for countries, so lessons, browsing, quiz scopes and progress work the same way.
(function () {
  // ---------- Greek alphabet ----------
  // [id, name, upper, lower, sounds like, tip, aliases]
  const LETTERS = [
    ['alpha', 'Alpha', 'Α', 'α', 'a, as in father', 'Looks like a Latin a. Alpha particles, alpha versions, and the angle α in geometry.', []],
    ['beta', 'Beta', 'Β', 'β', 'b (v in modern Greek)', 'β has a tall loop that drops below the line. Beta versions, beta decay, a stock\'s β.', []],
    ['gamma', 'Gamma', 'Γ', 'γ', 'g, as in go', 'Γ is an upside-down L. γ looks like a y with a loop: gamma rays.', []],
    ['delta', 'Delta', 'Δ', 'δ', 'd', 'Δ is a triangle and means "change in" (Δt). River deltas are named after its shape.', []],
    ['epsilon', 'Epsilon', 'Ε', 'ε', 'e, as in pet', 'ε is a backwards 3. In calculus it means a tiny positive amount.', []],
    ['zeta', 'Zeta', 'Ζ', 'ζ', 'z (dz in ancient Greek)', 'ζ has one bend and a tail, like a z with a hook. Riemann\'s zeta function.', []],
    ['eta', 'Eta', 'Η', 'η', 'e, a long ay', 'Η looks like H but is eta. η is an n with a long right leg. Efficiency in engineering.', []],
    ['theta', 'Theta', 'Θ', 'θ', 'th, as in thin', 'An O with a bar across it. θ is the usual symbol for an unknown angle.', []],
    ['iota', 'Iota', 'Ι', 'ι', 'i, as in machine', 'The smallest letter, a plain stroke: "not one iota" means not the smallest bit.', []],
    ['kappa', 'Kappa', 'Κ', 'κ', 'k', 'Looks like a Latin k. Used for curvature and thermal conductivity.', []],
    ['lambda', 'Lambda', 'Λ', 'λ', 'l', 'Λ is a tent with no bar. λ is wavelength in physics and an anonymous function in code.', []],
    ['mu', 'Mu', 'Μ', 'μ', 'm', 'μ looks like a u with a tail on the left. It means micro (μm, μs) and the mean in statistics.', ['mi']],
    ['nu', 'Nu', 'Ν', 'ν', 'n', 'ν looks like a v but sounds like n. Frequency in physics.', ['ni']],
    ['xi', 'Xi', 'Ξ', 'ξ', 'ks, as in box', 'Ξ is three stacked bars. ξ has two bends, one more than zeta.', ['ksi']],
    ['omicron', 'Omicron', 'Ο', 'ο', 'o, short, as in pot', 'Omicron means "little o". Plain O shape, short sound.', []],
    ['pi', 'Pi', 'Π', 'π', 'p', 'π is about 3.14159, a circle\'s circumference over its diameter. Π means a product.', []],
    ['rho', 'Rho', 'Ρ', 'ρ', 'r, rolled', 'Ρ looks like P but is rho, an r sound. ρ is density.', []],
    ['sigma', 'Sigma', 'Σ', 'σ', 's', 'Σ means "add these up". σ is standard deviation. At the end of a word it is written ς.', []],
    ['tau', 'Tau', 'Τ', 'τ', 't', 'Looks like T. τ is torque and time constants; some argue τ = 2π should replace π.', []],
    ['upsilon', 'Upsilon', 'Υ', 'υ', 'u (French u), later i', 'Υ looks like Y. υ is a rounded u, unlike nu\'s pointed v.', ['ypsilon']],
    ['phi', 'Phi', 'Φ', 'φ', 'f (ph)', 'A circle with a vertical stroke through it. φ is the golden ratio, about 1.618.', ['fi']],
    ['chi', 'Chi', 'Χ', 'χ', 'kh, as in loch', 'Χ looks like X but sounds like kh. The chi-squared test. "Xmas" comes from Χ, the first letter of Christ in Greek.', ['khi']],
    ['psi', 'Psi', 'Ψ', 'ψ', 'ps, as in lapse', 'A trident. Ψ stands for psychology and the wave function in quantum mechanics.', []],
    ['omega', 'Omega', 'Ω', 'ω', 'o, long, as in bone', 'Omega means "big o" and is the last letter. Ω is ohms; ω looks like a rounded w.', []],
  ];
  const VOWELS = new Set(['alpha', 'epsilon', 'eta', 'iota', 'omicron', 'upsilon', 'omega']);
  const GREEK_CONTS = ['Letters 1 to 6', 'Letters 7 to 12', 'Letters 13 to 18', 'Letters 19 to 24'];
  const GREEK_SUBS = [
    { id: 'gv', name: 'Vowels' },
    { id: 'gc', name: 'Consonants' },
  ];
  const GREEK = LETTERS.map(([id, name, upper, lower, sound, tip, aliases], i) => ({
    id, name, upper, lower, sound, tip, aliases, n: i + 1,
    continent: GREEK_CONTS[Math.floor(i / 6)], subregion: VOWELS.has(id) ? 'gv' : 'gc',
    subregionName: VOWELS.has(id) ? 'Vowel' : 'Consonant',
  }));
  const GREEK_GROUPS = [
    [['eta', 'nu', 'upsilon', 'mu'], 'Not the Latin letter', 'Lowercase η looks like n, ν like v, υ like u and μ like a u with a tail. Read the shape, not the letter it resembles: η has a long right leg, ν is pointed, υ is round, μ\'s tail is on the left.'],
    [['rho', 'pi', 'phi'], 'P, R and F sounds', 'Ρ looks like P but is rho, an r. The p sound is Π, pi. The f sound is Φ, phi: a circle with a line through it.'],
    [['chi', 'xi', 'psi'], 'The two-sound letters', 'Χ (chi) looks like X but sounds kh. The ks sound is Ξ (xi). Ψ (psi) is ps.'],
    [['zeta', 'xi'], 'The squiggles', 'ζ (zeta) has one bend before its tail. ξ (xi) has two. Uppercase they look nothing alike: Ζ and Ξ.'],
    [['omicron', 'omega'], 'The two O\'s', 'Omicron is "little o", the short sound, shaped like O. Omega is "big o", the long sound: Ω upper, ω lower.'],
    [['theta', 'phi', 'psi'], 'Circles and strokes', 'θ has a bar across the middle. φ has a stroke through it, top to bottom. ψ is a trident with no circle.'],
    [['epsilon', 'eta', 'iota'], 'The e and i sounds', 'Epsilon (ε) is the short e, eta (η) the long one. Iota (ι) is the i: a plain stroke with no dot.'],
    [['gamma', 'lambda', 'delta'], 'Triangles and corners', 'Γ is a corner (an upside-down L). Λ is a tent with no bar. Δ is the closed triangle.'],
  ].map(([codes, title, tip], i) => ({ id: 'gr' + i, codes, title, tip }));

  // ---------- periodic table ----------
  // Z order. [symbol, name, tip]
  const EL = [
    ['H', 'Hydrogen', 'The lightest element, and about three quarters of the ordinary matter in the universe. It fuels the Sun.'],
    ['He', 'Helium', 'Party balloons and MRI coolant. Named after the Sun (helios), where it was found before anyone found it on Earth.'],
    ['Li', 'Lithium', 'The lightest metal. In nearly every rechargeable battery.'],
    ['Be', 'Beryllium', 'A light, stiff metal. The James Webb telescope\'s mirrors are made of it.'],
    ['B', 'Boron', 'In borax and the heat-proof borosilicate glass used for lab and oven ware.'],
    ['C', 'Carbon', 'The basis of all known life. Diamond, graphite and coal are all carbon.'],
    ['N', 'Nitrogen', 'About 78% of the air.'],
    ['O', 'Oxygen', 'About 21% of the air, and the most common element in Earth\'s crust.'],
    ['F', 'Fluorine', 'The most reactive element. The fluoride in toothpaste.'],
    ['Ne', 'Neon', 'Glows red-orange in neon signs.'],
    ['Na', 'Sodium', 'Symbol from the Latin natrium. Half of table salt (NaCl); fizzes on water.'],
    ['Mg', 'Magnesium', 'Burns with a blinding white flame. At the centre of chlorophyll.'],
    ['Al', 'Aluminium', 'Cans and foil. The most common metal in Earth\'s crust. Aluminum in American spelling.'],
    ['Si', 'Silicon', 'Computer chips, and sand (silica).'],
    ['P', 'Phosphorus', 'Match heads. Part of DNA and bones.'],
    ['S', 'Sulfur', 'Yellow, and its compounds smell of rotten eggs. In gunpowder. Also spelled sulphur.'],
    ['Cl', 'Chlorine', 'Pool disinfectant, and the other half of table salt.'],
    ['Ar', 'Argon', 'Almost 1% of the air. Used as a shield gas in welding.'],
    ['K', 'Potassium', 'Symbol from the Latin kalium. Bananas; reacts violently with water.'],
    ['Ca', 'Calcium', 'Bones, teeth, chalk and limestone.'],
    ['Sc', 'Scandium', 'Light, strong aluminium alloys for bike frames and aircraft parts.'],
    ['Ti', 'Titanium', 'Strong, light and corrosion-proof: aircraft, implants, white paint.'],
    ['V', 'Vanadium', 'Toughens steel tools. Named after Vanadís, a name of the Norse goddess Freyja.'],
    ['Cr', 'Chromium', 'Shiny chrome plating, and what makes steel stainless.'],
    ['Mn', 'Manganese', 'Essential in steel. Not magnesium (Mg) and not molybdenum (Mo).'],
    ['Fe', 'Iron', 'Symbol from the Latin ferrum. Steel, the haemoglobin in blood, and Earth\'s core.'],
    ['Co', 'Cobalt', 'Deep blue glass and pigment; battery cathodes.'],
    ['Ni', 'Nickel', 'Coins and stainless steel. Magnetic.'],
    ['Cu', 'Copper', 'Symbol from the Latin cuprum. Wiring; weathers green, like the Statue of Liberty.'],
    ['Zn', 'Zinc', 'Coats steel against rust (galvanising). Copper plus zinc is brass.'],
    ['Ga', 'Gallium', 'Melts in your hand, at about 30 °C.'],
    ['Ge', 'Germanium', 'The semiconductor in the first transistors.'],
    ['As', 'Arsenic', 'The classic poison.'],
    ['Se', 'Selenium', 'Needed in tiny amounts by the body. Named after the Moon (selene).'],
    ['Br', 'Bromine', 'A red-brown liquid. With mercury, one of only two elements liquid at room temperature.'],
    ['Kr', 'Krypton', 'A noble gas; the name means "hidden". Superman\'s planet borrowed it.'],
    ['Rb', 'Rubidium', 'Atomic clocks. Catches fire in air.'],
    ['Sr', 'Strontium', 'Makes fireworks red.'],
    ['Y', 'Yttrium', 'Named after Ytterby, a village near Stockholm whose mine gave names to four elements.'],
    ['Zr', 'Zirconium', 'Nuclear fuel rod cladding. Cubic zirconia is its oxide.'],
    ['Nb', 'Niobium', 'Superconducting magnets in MRI scanners and particle accelerators.'],
    ['Mo', 'Molybdenum', 'Hardens steel. Easy to mix up with manganese (Mn) and magnesium (Mg).'],
    ['Tc', 'Technetium', 'The lightest element with no stable form, and the first made artificially. Used in medical scans.'],
    ['Ru', 'Ruthenium', 'A hard platinum-group metal, named after Russia (Ruthenia).'],
    ['Rh', 'Rhodium', 'One of the most expensive metals. Catalytic converters.'],
    ['Pd', 'Palladium', 'Catalytic converters. Soaks up huge amounts of hydrogen.'],
    ['Ag', 'Silver', 'Symbol from the Latin argentum. Conducts electricity better than any other element.'],
    ['Cd', 'Cadmium', 'Toxic. Once common in NiCd batteries and bright yellow paint.'],
    ['In', 'Indium', 'Indium tin oxide makes touchscreens both transparent and conductive.'],
    ['Sn', 'Tin', 'Symbol from the Latin stannum. Solder and tin plating.'],
    ['Sb', 'Antimony', 'Symbol from the Latin stibium. Flame retardants; ancient eye make-up.'],
    ['Te', 'Tellurium', 'Rare. In cadmium telluride solar panels.'],
    ['I', 'Iodine', 'The thyroid needs it, so it is added to salt. Also an antiseptic.'],
    ['Xe', 'Xenon', 'Bright car headlights and spacecraft ion thrusters.'],
    ['Cs', 'Caesium', 'Defines the second, in atomic clocks. Cesium in American spelling.'],
    ['Ba', 'Barium', 'Barium meals show the gut on X-rays. Makes fireworks green.'],
    ['La', 'Lanthanum', 'Gives the lanthanides their name. Used in camera lens glass.'],
    ['Ce', 'Cerium', 'The most common rare earth. Lighter flints and glass polish.'],
    ['Pr', 'Praseodymium', 'Tints glass yellow; in welders\' goggles.'],
    ['Nd', 'Neodymium', 'The strongest permanent magnets: headphones, motors, hard drives.'],
    ['Pm', 'Promethium', 'Radioactive, with no stable form; almost none exists naturally.'],
    ['Sm', 'Samarium', 'Samarium-cobalt magnets, which keep working when hot.'],
    ['Eu', 'Europium', 'Glows red under UV; used in the anti-forgery marks on euro banknotes.'],
    ['Gd', 'Gadolinium', 'MRI contrast agent.'],
    ['Tb', 'Terbium', 'Green phosphors. Another element named after Ytterby.'],
    ['Dy', 'Dysprosium', 'Keeps neodymium magnets strong when hot, as in electric car motors.'],
    ['Ho', 'Holmium', 'Named after Stockholm (Holmia). The strongest magnetic moment of any element.'],
    ['Er', 'Erbium', 'Boosts the light signals in fibre-optic cables. Named after Ytterby.'],
    ['Tm', 'Thulium', 'One of the rarest rare earths. Named after Thule, the far north.'],
    ['Yb', 'Ytterbium', 'Some of the most precise atomic clocks. The fourth element named after Ytterby.'],
    ['Lu', 'Lutetium', 'The last lanthanide. Named after Paris (Lutetia).'],
    ['Hf', 'Hafnium', 'Nuclear reactor control rods. Named after Copenhagen (Hafnia).'],
    ['Ta', 'Tantalum', 'Tiny capacitors in phones and laptops.'],
    ['W', 'Tungsten', 'Symbol from its other name, wolfram. The highest melting point of any metal: old light bulb filaments.'],
    ['Re', 'Rhenium', 'Jet engine turbine blades. The last stable element to be discovered, in 1925.'],
    ['Os', 'Osmium', 'The densest element.'],
    ['Ir', 'Iridium', 'The most corrosion-resistant metal. A thin layer of it marks the asteroid impact that ended the dinosaurs.'],
    ['Pt', 'Platinum', 'Jewellery, lab equipment and catalytic converters.'],
    ['Au', 'Gold', 'Symbol from the Latin aurum. Never tarnishes.'],
    ['Hg', 'Mercury', 'Symbol from the Latin hydrargyrum, "liquid silver". The metal that is liquid at room temperature.'],
    ['Tl', 'Thallium', 'Extremely toxic; once used in rat poison.'],
    ['Pb', 'Lead', 'Symbol from the Latin plumbum, hence "plumbing". Dense, soft and toxic.'],
    ['Bi', 'Bismuth', 'Grows rainbow-coloured stair-step crystals. The bismuth in Pepto-Bismol.'],
    ['Po', 'Polonium', 'Discovered by Marie Curie and named after Poland. Fiercely radioactive.'],
    ['At', 'Astatine', 'The rarest natural element: well under a gram exists in Earth\'s crust at any moment.'],
    ['Rn', 'Radon', 'A radioactive gas that can build up in basements.'],
    ['Fr', 'Francium', 'Extremely rare and radioactive. Named after France.'],
    ['Ra', 'Radium', 'Painted on glow-in-the-dark watch dials, which poisoned the "Radium Girls" who painted them.'],
    ['Ac', 'Actinium', 'Gives the actinides their name. Glows pale blue in the dark.'],
    ['Th', 'Thorium', 'A possible nuclear fuel. Named after Thor.'],
    ['Pa', 'Protactinium', 'Rare, radioactive and toxic.'],
    ['U', 'Uranium', 'Nuclear power and weapons. Named after the planet Uranus.'],
    ['Np', 'Neptunium', 'The first element made beyond uranium. Named after Neptune, the next planet out.'],
    ['Pu', 'Plutonium', 'Nuclear weapons, and the power source of deep-space probes. Named after Pluto.'],
    ['Am', 'Americium', 'Sits inside most household smoke detectors.'],
    ['Cm', 'Curium', 'Named after Marie and Pierre Curie.'],
    ['Bk', 'Berkelium', 'Named after Berkeley, California, where it was made.'],
    ['Cf', 'Californium', 'A strong neutron source, used to start up reactors.'],
    ['Es', 'Einsteinium', 'Found in the debris of the first hydrogen bomb test. Named after Einstein.'],
    ['Fm', 'Fermium', 'Also found in that hydrogen bomb debris. Named after Enrico Fermi.'],
    ['Md', 'Mendelevium', 'Named after Dmitri Mendeleev, who drew up the periodic table.'],
    ['No', 'Nobelium', 'Named after Alfred Nobel. Its symbol is No, not N.'],
    ['Lr', 'Lawrencium', 'Named after Ernest Lawrence, inventor of the cyclotron.'],
    ['Rf', 'Rutherfordium', 'Synthetic. Named after Ernest Rutherford, who found the atomic nucleus.'],
    ['Db', 'Dubnium', 'Synthetic. Named after Dubna, the Russian town with a heavy-element lab.'],
    ['Sg', 'Seaborgium', 'Synthetic. Named after Glenn Seaborg while he was still alive.'],
    ['Bh', 'Bohrium', 'Synthetic. Named after Niels Bohr.'],
    ['Hs', 'Hassium', 'Synthetic. Named after Hesse, the German state where it was made.'],
    ['Mt', 'Meitnerium', 'Synthetic. Named after Lise Meitner, who helped explain nuclear fission.'],
    ['Ds', 'Darmstadtium', 'Synthetic. Named after Darmstadt, Germany.'],
    ['Rg', 'Roentgenium', 'Synthetic. Named after Wilhelm Röntgen, who discovered X-rays.'],
    ['Cn', 'Copernicium', 'Synthetic. Named after Copernicus.'],
    ['Nh', 'Nihonium', 'Synthetic. The first element discovered in Asia; Nihon means Japan.'],
    ['Fl', 'Flerovium', 'Synthetic. Named after the Flerov lab in Dubna.'],
    ['Mc', 'Moscovium', 'Synthetic. Named after the Moscow region.'],
    ['Lv', 'Livermorium', 'Synthetic. Named after Lawrence Livermore National Laboratory.'],
    ['Ts', 'Tennessine', 'Synthetic. Named after Tennessee.'],
    ['Og', 'Oganesson', 'The heaviest element known. Named after Yuri Oganessian, who led its discovery.'],
  ];
  const ALIASES = { Al: ['Aluminum'], S: ['Sulphur'], Cs: ['Cesium'] };
  const FAMILIES = [
    { id: 'alkali', name: 'Alkali metals', one: 'Alkali metal' },
    { id: 'alkaline', name: 'Alkaline earth metals', one: 'Alkaline earth metal' },
    { id: 'transition', name: 'Transition metals', one: 'Transition metal' },
    { id: 'post', name: 'Post-transition metals', one: 'Post-transition metal' },
    { id: 'metalloid', name: 'Metalloids', one: 'Metalloid' },
    { id: 'nonmetal', name: 'Other nonmetals', one: 'Nonmetal' },
    { id: 'halogen', name: 'Halogens', one: 'Halogen' },
    { id: 'noble', name: 'Noble gases', one: 'Noble gas' },
    { id: 'lanthanide', name: 'Lanthanides', one: 'Lanthanide' },
    { id: 'actinide', name: 'Actinides', one: 'Actinide' },
  ];
  const FAMILY_OF = {};
  const put = (fam, syms) => syms.split(' ').forEach(s => { FAMILY_OF[s] = fam; });
  put('alkali', 'Li Na K Rb Cs Fr');
  put('alkaline', 'Be Mg Ca Sr Ba Ra');
  put('post', 'Al Ga In Sn Tl Pb Bi Po Nh Fl Mc Lv');
  put('metalloid', 'B Si Ge As Sb Te');
  put('nonmetal', 'H C N O P S Se');
  put('halogen', 'F Cl Br I At Ts');
  put('noble', 'He Ne Ar Kr Xe Rn Og');
  const PERIOD_ENDS = [2, 10, 18, 36, 54, 86, 118];
  const EL_CONTS = ['Periods 1 to 3', 'Period 4', 'Period 5', 'Period 6', 'Period 7'];
  const ELEMENTS = EL.map(([sym, name, tip], i) => {
    const z = i + 1, period = PERIOD_ENDS.findIndex(e => z <= e) + 1, start = (PERIOD_ENDS[period - 2] || 0) + 1, k = z - start;
    // Column (1-18) in the standard 18-column table; f-block elements sit in rows 9-10 (fRow), columns 3-17.
    let group = null, fRow = 0;
    if (period === 1) group = z === 1 ? 1 : 18;
    else if (period <= 3) group = k < 2 ? k + 1 : k + 11;
    else if (period <= 5) group = k + 1;
    else if (k < 2) group = k + 1;
    else if (k < 17) fRow = period - 5; // La-Lu, Ac-Lr
    else group = k - 13;
    const family = FAMILY_OF[sym] || (fRow === 1 ? 'lanthanide' : fRow === 2 ? 'actinide' : 'transition');
    return { id: sym, sym, name, tip, z, period, group, fRow, family, aliases: ALIASES[sym] || [],
      continent: EL_CONTS[Math.max(0, period - 3)], subregion: family, subregionName: FAMILIES.find(f => f.id === family).one };
  });
  const EL_GROUPS = [
    [['Na', 'K', 'Fe', 'Cu', 'Ag', 'Sn', 'Sb', 'W', 'Au', 'Hg', 'Pb'], 'Symbols from other names', 'These symbols come from Latin (or German, for W) names: natrium, kalium, ferrum, cuprum, argentum, stannum, stibium, wolfram, aurum, hydrargyrum, plumbum. Learn the old name and the symbol follows.'],
    [['Mg', 'Mn', 'Mo'], 'Mg, Mn, Mo', 'Magnesium is Mg, manganese is Mn, molybdenum is Mo. Manganese and magnesium are the classic mix-up: manGanese does not get the G.'],
    [['Ag', 'Au', 'Al', 'Ar', 'As'], 'The A symbols', 'Ag is silver (argentum), Au is gold (aurum). Al is aluminium, Ar argon, As arsenic.'],
    [['Ca', 'Cd', 'Cl', 'Co', 'Cr', 'Cs', 'Cu'], 'The C symbols', 'Ca calcium, Cd cadmium, Cl chlorine, Co cobalt, Cr chromium, Cs caesium, Cu copper (cuprum).'],
    [['N', 'Ne', 'Na', 'Ni', 'Nb', 'No'], 'The N symbols', 'N nitrogen, Ne neon, Ni nickel, Nb niobium, No nobelium. Na is sodium (natrium), not nitrogen.'],
    [['P', 'Pb', 'Pd', 'Pt', 'Po', 'Pu'], 'The P symbols', 'P phosphorus, Pd palladium, Pt platinum, Po polonium, Pu plutonium. Pb is lead (plumbum).'],
    [['S', 'Si', 'Sc', 'Se', 'Sn', 'Sb', 'Sr'], 'The S symbols', 'S sulfur, Si silicon, Sc scandium, Se selenium, Sr strontium. Sn is tin (stannum) and Sb antimony (stibium).'],
    [['Ti', 'Tl', 'Tb', 'Tm', 'Te'], 'The T symbols', 'Ti titanium, Tl thallium, Tb terbium, Tm thulium, Te tellurium.'],
    [['Cl', 'Cr'], 'Chlorine or chromium', 'Chlorine is the green gas, Cl. Chromium is the shiny metal, Cr.'],
    [['Y', 'Yb', 'Tb', 'Er'], 'Named after Ytterby', 'One Swedish quarry gave its name to yttrium, ytterbium, terbium and erbium.'],
  ].map(([codes, title, tip], i) => ({ id: 'el' + i, codes, title, tip }));

  const byId = list => Object.fromEntries(list.map(x => [x.id, x]));
  window.MOREDATA = {
    GREEK, GREEK_BY_ID: byId(GREEK), GREEK_CONTS, GREEK_SUBS, GREEK_GROUPS,
    ELEMENTS, ELEMENT_BY_ID: byId(ELEMENTS), EL_CONTS, FAMILIES, EL_GROUPS,
  };
})();
