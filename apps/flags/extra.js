// Data for the newer decks: NATO alphabet, Morse code, Roman numerals, SI prefixes, currencies, languages and the
// solar system. Like decks.js, every item carries a continent (top-level group) and subregion (second level), the roles
// continents and regions play for countries, so lessons, quiz scopes, browsing and progress work the same way.
(function () {
  const byId = list => Object.fromEntries(list.map(x => [x.id, x]));
  const subsOf = (rows, conts) => rows.map(([id, name, continent]) => ({ id, name, ...(continent ? { continent } : {}) }));
  const named = (subs, id) => subs.find(s => s.id === id).name;

  // ---------- NATO phonetic alphabet ----------
  // [letter, word, theme, tip, aliases]
  const NATO_ROWS = [
    ['A', 'Alfa', 'nw', 'Spelled with an f in the official list, so speakers of every language say it the same way.', ['Alpha']],
    ['B', 'Bravo', 'nw', 'What you shout at the end of a good show.'],
    ['C', 'Charlie', 'nn', 'A first name, one of six in the alphabet (Charlie, Juliett, Mike, Oscar, Romeo, Victor).'],
    ['D', 'Delta', 'nw', 'The Greek letter D (Δ), and a river delta.'],
    ['E', 'Echo', 'nw', 'The nymph in Greek myth who could only repeat others.'],
    ['F', 'Foxtrot', 'nd', 'A ballroom dance, like Tango.'],
    ['G', 'Golf', 'nd', 'The sport.'],
    ['H', 'Hotel', 'nw', 'Said the same in almost every language.'],
    ['I', 'India', 'np', 'The country. One of three places in the alphabet, with Lima and Quebec.'],
    ['J', 'Juliett', 'nn', 'Officially spelled with two t\'s so French speakers say the final t. Romeo and Juliett are R and J.', ['Juliet']],
    ['K', 'Kilo', 'nw', 'As in kilogram.'],
    ['L', 'Lima', 'np', 'The capital of Peru, said LEE-ma.'],
    ['M', 'Mike', 'nn', 'A first name. "Mike" is also slang for microphone.'],
    ['N', 'November', 'nw', 'The month.'],
    ['O', 'Oscar', 'nn', 'A first name, and the film award.'],
    ['P', 'Papa', 'nw', 'Said pa-PA, stress on the second syllable.'],
    ['Q', 'Quebec', 'np', 'The Canadian province, said keh-BECK.'],
    ['R', 'Romeo', 'nn', 'Romeo and Juliett: R and J.'],
    ['S', 'Sierra', 'nw', 'Spanish for a mountain range.'],
    ['T', 'Tango', 'nd', 'A dance from Argentina, like Foxtrot.'],
    ['U', 'Uniform', 'nw', 'What a soldier wears.'],
    ['V', 'Victor', 'nn', 'A first name, and a winner.'],
    ['W', 'Whiskey', 'nw', 'Spelled with an e in the official list.', ['Whisky']],
    ['X', 'X-ray', 'nw', 'Written with a hyphen in the official list.', ['Xray', 'X ray']],
    ['Y', 'Yankee', 'np', 'A nickname for Americans.'],
    ['Z', 'Zulu', 'np', 'The South African people and language. Zulu time is UTC in military use.'],
  ];
  const NATO_CONTS = ['A to G', 'H to N', 'O to U', 'V to Z'];
  const NATO_SUBS = subsOf([['nn', 'First names'], ['np', 'Places and peoples'], ['nd', 'Sports and dances'], ['nw', 'Other words']]);
  const NATO = NATO_ROWS.map(([letter, name, sub, tip, aliases], i) => ({
    id: letter.toLowerCase(), letter, name, tip, aliases: aliases || [], n: i + 1,
    continent: NATO_CONTS[i < 7 ? 0 : i < 14 ? 1 : i < 21 ? 2 : 3], subregion: sub, subregionName: named(NATO_SUBS, sub) }));

  // ---------- Morse code ----------
  const MORSE_CODES = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-',
    L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--',
    X: '-..-', Y: '-.--', Z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....',
    7: '--...', 8: '---..', 9: '----.' };
  const MORSE_TIPS = {
    E: 'A single dot: the most common letter in English gets the shortest code.', T: 'A single dash: the second most common letter.',
    S: 'Three dots. SOS is ... --- ..., three dots, three dashes, three dots.', O: 'Three dashes. SOS is ... --- ...',
    H: 'Four dots, the most dots in any letter.', 5: 'Five dots. Numbers run from 1 (one dot, then dashes) to 5 (all dots), then dashes come back: 6 is a dash and four dots.',
    0: 'Five dashes.', 1: 'A dot then four dashes. The count of dots before the dashes is the number, up to 5.',
  };
  const MORSE_CONTS = ['Letters A to M', 'Letters N to Z', 'Numbers'];
  const MORSE_SUBS = subsOf([['m1', 'One or two signals'], ['m3', 'Three signals'], ['m4', 'Four signals'], ['m5', 'Five signals (numbers)']]);
  const MORSE = Object.entries(MORSE_CODES).sort(([a], [b]) => (/\d/.test(a) - /\d/.test(b)) || a.localeCompare(b)).map(([ch, code], i) => {
    const rev = Object.keys(MORSE_CODES).find(k => k !== ch && MORSE_CODES[k] === code.split('').reverse().join(''));
    const sub = code.length <= 2 ? 'm1' : code.length === 3 ? 'm3' : code.length === 4 ? 'm4' : 'm5';
    return { id: ch.toLowerCase(), name: ch, code, n: i + 1, aliases: [],
      tip: MORSE_TIPS[ch] || (rev ? `Backwards it is ${rev}.` : ''),
      continent: /\d/.test(ch) ? 'Numbers' : ch <= 'M' ? 'Letters A to M' : 'Letters N to Z', subregion: sub, subregionName: named(MORSE_SUBS, sub) };
  });
  // Pairs that are each other backwards.
  const MORSE_GROUPS = [['a', 'n'], ['d', 'u'], ['g', 'w'], ['k', 'r'], ['b', 'v'], ['f', 'l'], ['q', 'y'], ['e', 't', 'i', 'm', 's', 'o']]
    .map((codes, i) => ({ id: 'mo' + i, codes, title: codes.length > 2 ? 'Only dots or only dashes' : `${codes[0].toUpperCase()} and ${codes[1].toUpperCase()}`,
      tip: codes.length > 2 ? 'E, I, S are one, two, three dots. T, M, O are one, two, three dashes.'
        : `${codes[0].toUpperCase()} is ${MORSE_CODES[codes[0].toUpperCase()]} and ${codes[1].toUpperCase()} is ${MORSE_CODES[codes[1].toUpperCase()]}: the same signals in reverse order.` }));

  // ---------- Roman numerals ----------
  const ROMAN_PARTS = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  function toRoman(n) { let s = ''; for (const [v, r] of ROMAN_PARTS) while (n >= v) { s += r; n -= v; } return s; }
  // "XLIV is XL (40) + IV (4)": one chunk per place value.
  function romanBreakdown(n) {
    const chunks = [];
    for (const v of [Math.floor(n / 1000) * 1000, Math.floor(n % 1000 / 100) * 100, Math.floor(n % 100 / 10) * 10, n % 10]) if (v) chunks.push(`${toRoman(v)} (${v})`);
    return chunks.join(' + ');
  }
  const ROMAN_NOTES = { 1: 'I is a single stroke, like a finger.', 5: 'V is a hand: the thumb and fingers spread.', 10: 'X is two Vs, one on top of the other.',
    50: 'L is fifty.', 100: 'C for centum, Latin for a hundred (as in century).', 500: 'D is five hundred.', 1000: 'M for mille, Latin for a thousand.',
    4: 'One before five: I before V. Many clock faces write IIII instead.', 9: 'One before ten: I before X.', 40: 'Ten before fifty: X before L.',
    90: 'Ten before a hundred: X before C.', 400: 'A hundred before five hundred: C before D.', 900: 'A hundred before a thousand: C before M.',
    49: 'Not IL: you can only subtract I from V and X, X from L and C, and C from D and M.', 99: 'Not IC: I can only come before V or X.',
    1066: 'The Battle of Hastings.', 1776: 'The US Declaration of Independence.', 1999: 'Not MIM: subtraction only works one step down.', 2026: 'This year.' };
  const ROMAN_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 19, 20, 40, 44, 49, 50, 90, 99, 100, 400, 500, 900, 1000, 1066, 1776, 1999, 2026];
  const ROMAN_CONTS = ['1 to 12', '13 to 99', '100 and up', 'Years'];
  const ROMAN_SUBS = subsOf([['rb', 'Single symbols'], ['rs', 'Uses subtraction'], ['ra', 'Only adds']]);
  const ROMAN = ROMAN_VALUES.map((n, i) => {
    const r = toRoman(n), sub = r.length === 1 ? 'rb' : /IV|IX|XL|XC|CD|CM/.test(r) ? 'rs' : 'ra';
    const parts = romanBreakdown(n);
    return { id: 'r' + n, value: n, numeral: r, name: String(n), aliases: [], n: i + 1,
      tip: [ROMAN_NOTES[n], parts.includes('+') ? `${r} = ${parts}.` : ''].filter(Boolean).join(' '),
      continent: n > 1000 ? 'Years' : n >= 100 ? '100 and up' : n > 12 ? '13 to 99' : '1 to 12', subregion: sub, subregionName: named(ROMAN_SUBS, sub) };
  });

  // ---------- SI prefixes ----------
  // [name, symbol, power of ten, everyday?, tip, aliases]
  const SI_ROWS = [
    ['quetta', 'Q', 30, 0, 'The biggest prefix, added in 2022. Jupiter weighs about 1.9 quettagrams.'],
    ['ronna', 'R', 27, 0, 'Added in 2022 with quetta, ronto and quecto. Earth weighs about 6 ronnagrams.'],
    ['yotta', 'Y', 24, 0, 'From the Greek for eight (1000 to the 8th). A yottabyte is a trillion terabytes.'],
    ['zetta', 'Z', 21, 0, 'From the Latin for seven (1000 to the 7th). The world\'s yearly data is counted in zettabytes.'],
    ['exa', 'E', 18, 0, 'From the Greek for six (1000 to the 6th). Exascale supercomputers do a quintillion calculations a second.'],
    ['peta', 'P', 15, 0, 'From the Greek for five (1000 to the 5th). Big company data stores hold petabytes.'],
    ['tera', 'T', 12, 1, 'From the Greek for monster. A trillion: terabyte hard drives, terawatt-hours.'],
    ['giga', 'G', 9, 1, 'From the Greek for giant. A billion: gigabytes, gigahertz.'],
    ['mega', 'M', 6, 1, 'From the Greek for great. A million: megapixels, megawatts.'],
    ['kilo', 'k', 3, 1, 'A thousand: kilogram, kilometre. kilo, hecto and deca are the only multiples written with a small letter.'],
    ['hecto', 'h', 2, 0, 'A hundred: hectare, and hectopascals on weather maps.'],
    ['deca', 'da', 1, 0, 'Ten. The only two-letter symbol. A decathlon has ten events. US spelling: deka.', ['deka']],
    ['deci', 'd', -1, 0, 'A tenth: decilitre, and the decibel (a tenth of a bel).'],
    ['centi', 'c', -2, 1, 'A hundredth: centimetre. A cent is a hundredth of a dollar or euro.'],
    ['milli', 'm', -3, 1, 'A thousandth: millimetre, millilitre, milligram.'],
    ['micro', 'μ', -6, 1, 'A millionth, written with the Greek letter mu: micrometre (micron), microsecond.'],
    ['nano', 'n', -9, 1, 'A billionth: nanometre, nanosecond. Computer chips are measured in nanometres.'],
    ['pico', 'p', -12, 0, 'A trillionth: picosecond, picofarad.'],
    ['femto', 'f', -15, 0, 'An atomic nucleus is a few femtometres across.'],
    ['atto', 'a', -18, 0, 'Attosecond flashes of light, which won the 2023 Nobel Prize in Physics, can film electrons.'],
    ['zepto', 'z', -21, 0, 'From the Latin for seven, like zetta.'],
    ['yocto', 'y', -24, 0, 'From the Greek for eight, like yotta. A proton weighs about 1.7 yoctograms.'],
    ['ronto', 'r', -27, 0, 'Added in 2022. An electron weighs about 0.9 rontograms.'],
    ['quecto', 'q', -30, 0, 'The smallest prefix, added in 2022.'],
  ];
  const SI_CONTS = ['Multiples', 'Fractions'];
  const SI_SUBS = subsOf([['se', 'Everyday'], ['sr', 'Rarer']]);
  const SI = SI_ROWS.map(([name, sym, exp, everyday, tip, aliases], i) => ({
    id: name, name: name[0].toUpperCase() + name.slice(1), sym, exp, tip, aliases: aliases || [], n: i + 1,
    continent: exp > 0 ? 'Multiples' : 'Fractions', subregion: everyday ? 'se' : 'sr', subregionName: everyday ? 'Everyday' : 'Rarer' }));

  // ---------- currencies, by country ----------
  // [country code, currency, ISO 4217 code, other names]. Shared currencies use the same name everywhere.
  const CUR_ROWS = [
    ['dz', 'Algerian dinar', 'DZD'], ['eg', 'Egyptian pound', 'EGP'], ['ly', 'Libyan dinar', 'LYD'], ['ma', 'Moroccan dirham', 'MAD'],
    ['sd', 'Sudanese pound', 'SDG'], ['tn', 'Tunisian dinar', 'TND'],
    ['bj', 'CFA franc', 'XOF'], ['bf', 'CFA franc', 'XOF'], ['cv', 'Cape Verdean escudo', 'CVE'], ['ci', 'CFA franc', 'XOF'],
    ['gm', 'Gambian dalasi', 'GMD'], ['gh', 'Ghanaian cedi', 'GHS'], ['gn', 'Guinean franc', 'GNF'], ['gw', 'CFA franc', 'XOF'],
    ['lr', 'Liberian dollar', 'LRD'], ['ml', 'CFA franc', 'XOF'], ['mr', 'Mauritanian ouguiya', 'MRU'], ['ne', 'CFA franc', 'XOF'],
    ['ng', 'Nigerian naira', 'NGN'], ['sn', 'CFA franc', 'XOF'], ['sl', 'Sierra Leonean leone', 'SLE'], ['tg', 'CFA franc', 'XOF'],
    ['ao', 'Angolan kwanza', 'AOA'], ['cm', 'CFA franc', 'XAF'], ['cf', 'CFA franc', 'XAF'], ['td', 'CFA franc', 'XAF'],
    ['cg', 'CFA franc', 'XAF'], ['cd', 'Congolese franc', 'CDF'], ['gq', 'CFA franc', 'XAF'], ['ga', 'CFA franc', 'XAF'],
    ['st', 'São Tomé and Príncipe dobra', 'STN', ['Dobra']],
    ['bi', 'Burundian franc', 'BIF'], ['km', 'Comorian franc', 'KMF'], ['dj', 'Djiboutian franc', 'DJF'], ['er', 'Eritrean nakfa', 'ERN'],
    ['et', 'Ethiopian birr', 'ETB'], ['ke', 'Kenyan shilling', 'KES'], ['mg', 'Malagasy ariary', 'MGA'], ['mw', 'Malawian kwacha', 'MWK'],
    ['mu', 'Mauritian rupee', 'MUR'], ['mz', 'Mozambican metical', 'MZN'], ['rw', 'Rwandan franc', 'RWF'], ['sc', 'Seychellois rupee', 'SCR'],
    ['so', 'Somali shilling', 'SOS'], ['ss', 'South Sudanese pound', 'SSP'], ['tz', 'Tanzanian shilling', 'TZS'], ['ug', 'Ugandan shilling', 'UGX'],
    ['zm', 'Zambian kwacha', 'ZMW'], ['zw', 'Zimbabwe Gold', 'ZWG', ['ZiG']],
    ['bw', 'Botswana pula', 'BWP'], ['sz', 'Swazi lilangeni', 'SZL'], ['ls', 'Lesotho loti', 'LSL'], ['na', 'Namibian dollar', 'NAD'],
    ['za', 'South African rand', 'ZAR'],
    ['am', 'Armenian dram', 'AMD'], ['az', 'Azerbaijani manat', 'AZN'], ['bh', 'Bahraini dinar', 'BHD'], ['ge', 'Georgian lari', 'GEL'],
    ['iq', 'Iraqi dinar', 'IQD'], ['il', 'Israeli new shekel', 'ILS', ['Shekel', 'New shekel']], ['jo', 'Jordanian dinar', 'JOD'],
    ['kw', 'Kuwaiti dinar', 'KWD'], ['lb', 'Lebanese pound', 'LBP'], ['om', 'Omani rial', 'OMR'],
    ['ps', 'Israeli new shekel', 'ILS', ['Shekel', 'New shekel']], ['qa', 'Qatari riyal', 'QAR'], ['sa', 'Saudi riyal', 'SAR'],
    ['sy', 'Syrian pound', 'SYP'], ['tr', 'Turkish lira', 'TRY'], ['ae', 'UAE dirham', 'AED', ['Emirati dirham']], ['ye', 'Yemeni rial', 'YER'],
    ['ir', 'Iranian rial', 'IRR', ['Toman']],
    ['kz', 'Kazakhstani tenge', 'KZT'], ['kg', 'Kyrgyzstani som', 'KGS'], ['tj', 'Tajikistani somoni', 'TJS'], ['tm', 'Turkmen manat', 'TMT'],
    ['uz', 'Uzbekistani som', 'UZS'],
    ['af', 'Afghan afghani', 'AFN'], ['bd', 'Bangladeshi taka', 'BDT'], ['bt', 'Bhutanese ngultrum', 'BTN'], ['in', 'Indian rupee', 'INR'],
    ['mv', 'Maldivian rufiyaa', 'MVR'], ['np', 'Nepalese rupee', 'NPR'], ['pk', 'Pakistani rupee', 'PKR'], ['lk', 'Sri Lankan rupee', 'LKR'],
    ['cn', 'Renminbi', 'CNY', ['Yuan', 'Chinese yuan', 'RMB']], ['jp', 'Japanese yen', 'JPY'], ['mn', 'Mongolian tögrög', 'MNT', ['Tugrik']],
    ['kp', 'North Korean won', 'KPW'], ['kr', 'South Korean won', 'KRW'], ['tw', 'New Taiwan dollar', 'TWD', ['Taiwan dollar']],
    ['bn', 'Brunei dollar', 'BND'], ['kh', 'Cambodian riel', 'KHR'], ['id', 'Indonesian rupiah', 'IDR'], ['la', 'Lao kip', 'LAK'],
    ['my', 'Malaysian ringgit', 'MYR'], ['mm', 'Myanmar kyat', 'MMK'], ['ph', 'Philippine peso', 'PHP'], ['sg', 'Singapore dollar', 'SGD'],
    ['th', 'Thai baht', 'THB'], ['tl', 'US dollar', 'USD'], ['vn', 'Vietnamese đồng', 'VND'],
    ['dk', 'Danish krone', 'DKK'], ['ee', 'Euro', 'EUR'], ['fi', 'Euro', 'EUR'], ['is', 'Icelandic króna', 'ISK'], ['ie', 'Euro', 'EUR'],
    ['lv', 'Euro', 'EUR'], ['lt', 'Euro', 'EUR'], ['no', 'Norwegian krone', 'NOK'], ['se', 'Swedish krona', 'SEK'],
    ['gb', 'Pound sterling', 'GBP', ['Pound', 'British pound', 'Sterling']],
    ['at', 'Euro', 'EUR'], ['be', 'Euro', 'EUR'], ['fr', 'Euro', 'EUR'], ['de', 'Euro', 'EUR'], ['li', 'Swiss franc', 'CHF'],
    ['lu', 'Euro', 'EUR'], ['mc', 'Euro', 'EUR'], ['nl', 'Euro', 'EUR'], ['ch', 'Swiss franc', 'CHF'],
    ['al', 'Albanian lek', 'ALL'], ['ad', 'Euro', 'EUR'], ['ba', 'Convertible mark', 'BAM', ['Bosnian mark', 'Mark']], ['hr', 'Euro', 'EUR'],
    ['cy', 'Euro', 'EUR'], ['gr', 'Euro', 'EUR'], ['va', 'Euro', 'EUR'], ['it', 'Euro', 'EUR'], ['xk', 'Euro', 'EUR'], ['mt', 'Euro', 'EUR'],
    ['me', 'Euro', 'EUR'], ['mk', 'Macedonian denar', 'MKD'], ['pt', 'Euro', 'EUR'], ['sm', 'Euro', 'EUR'], ['rs', 'Serbian dinar', 'RSD'],
    ['si', 'Euro', 'EUR'], ['es', 'Euro', 'EUR'],
    ['by', 'Belarusian ruble', 'BYN'], ['bg', 'Euro', 'EUR'], ['cz', 'Czech koruna', 'CZK', ['Czech crown']], ['hu', 'Hungarian forint', 'HUF'],
    ['md', 'Moldovan leu', 'MDL'], ['pl', 'Polish złoty', 'PLN'], ['ro', 'Romanian leu', 'RON'], ['ru', 'Russian ruble', 'RUB', ['Russian rouble']],
    ['sk', 'Euro', 'EUR'], ['ua', 'Ukrainian hryvnia', 'UAH'],
    ['ca', 'Canadian dollar', 'CAD'], ['us', 'US dollar', 'USD'], ['mx', 'Mexican peso', 'MXN'],
    ['bz', 'Belize dollar', 'BZD'], ['cr', 'Costa Rican colón', 'CRC'], ['sv', 'US dollar', 'USD'], ['gt', 'Guatemalan quetzal', 'GTQ'],
    ['hn', 'Honduran lempira', 'HNL'], ['ni', 'Nicaraguan córdoba', 'NIO'], ['pa', 'Panamanian balboa', 'PAB', ['US dollar']],
    ['ag', 'East Caribbean dollar', 'XCD'], ['bs', 'Bahamian dollar', 'BSD'], ['bb', 'Barbadian dollar', 'BBD'], ['cu', 'Cuban peso', 'CUP'],
    ['dm', 'East Caribbean dollar', 'XCD'], ['do', 'Dominican peso', 'DOP'], ['gd', 'East Caribbean dollar', 'XCD'], ['ht', 'Haitian gourde', 'HTG'],
    ['jm', 'Jamaican dollar', 'JMD'], ['kn', 'East Caribbean dollar', 'XCD'], ['lc', 'East Caribbean dollar', 'XCD'],
    ['vc', 'East Caribbean dollar', 'XCD'], ['tt', 'Trinidad and Tobago dollar', 'TTD'],
    ['ar', 'Argentine peso', 'ARS'], ['bo', 'Bolivian boliviano', 'BOB'], ['br', 'Brazilian real', 'BRL'], ['cl', 'Chilean peso', 'CLP'],
    ['co', 'Colombian peso', 'COP'], ['ec', 'US dollar', 'USD'], ['gy', 'Guyanese dollar', 'GYD'], ['py', 'Paraguayan guaraní', 'PYG'],
    ['pe', 'Peruvian sol', 'PEN'], ['sr', 'Surinamese dollar', 'SRD'], ['uy', 'Uruguayan peso', 'UYU'], ['ve', 'Venezuelan bolívar', 'VES'],
    ['au', 'Australian dollar', 'AUD'], ['nz', 'New Zealand dollar', 'NZD'],
    ['fj', 'Fijian dollar', 'FJD'], ['pg', 'Papua New Guinean kina', 'PGK'], ['sb', 'Solomon Islands dollar', 'SBD'], ['vu', 'Vanuatu vatu', 'VUV'],
    ['ki', 'Australian dollar', 'AUD'], ['mh', 'US dollar', 'USD'], ['fm', 'US dollar', 'USD'], ['nr', 'Australian dollar', 'AUD'], ['pw', 'US dollar', 'USD'],
    ['ws', 'Samoan tālā', 'WST'], ['to', 'Tongan paʻanga', 'TOP'], ['tv', 'Australian dollar', 'AUD'],
  ];
  // Accepted answers: the name, its ISO code, any listed other names, and the last word on its own when no other
  // currency ends in that word ("yen", "rand", "baht", but never "dollar" or "peso").
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const lastWord = n => norm(n).split(/\s+/).pop();
  const names = [...new Set(CUR_ROWS.map(r => r[1]))];
  const lastCount = {}; for (const n of names) lastCount[lastWord(n)] = (lastCount[lastWord(n)] || 0) + 1;
  const CURRENCY = Object.fromEntries(CUR_ROWS.map(([code, name, iso, other]) => {
    const words = name.split(/\s+/), last = words[words.length - 1];
    const solo = words.length > 1 && lastCount[lastWord(name)] === 1 ? [last[0].toUpperCase() + last.slice(1)] : [];
    return [code, { name, iso, aliases: [...new Set([iso, ...solo, ...(other || [])])] }];
  }));

  // ---------- languages ----------
  // [id, English name, native name, hello, writing system, family, region, speakers, where, tip, aliases]
  const LANG_ROWS = [
    ['en', 'English', 'English', 'Hello', 'Latin', 'germanic', 'Europe', 'about 1.5 billion', 'UK, USA, India, Nigeria, Australia, Canada', 'The most widely learned language. More people speak it as a second language than as a first.'],
    ['de', 'German', 'Deutsch', 'Guten Tag', 'Latin', 'germanic', 'Europe', 'about 135 million', 'Germany, Austria, Switzerland', 'Every noun starts with a capital letter, and long compound words are normal.'],
    ['nl', 'Dutch', 'Nederlands', 'Goedendag', 'Latin', 'germanic', 'Europe', 'about 25 million', 'Netherlands, Belgium, Suriname', 'Afrikaans in South Africa grew out of it. New York was New Amsterdam.'],
    ['sv', 'Swedish', 'Svenska', 'Hej', 'Latin', 'germanic', 'Europe', 'about 13 million', 'Sweden, Finland', 'Has the letters å, ä and ö at the end of its alphabet.'],
    ['no', 'Norwegian', 'Norsk', 'Hei', 'Latin', 'germanic', 'Europe', 'about 5 million', 'Norway', 'Has two written standards, Bokmål and Nynorsk.'],
    ['da', 'Danish', 'Dansk', 'Goddag', 'Latin', 'germanic', 'Europe', 'about 6 million', 'Denmark, Greenland', 'Written much like Norwegian, but spoken with soft, swallowed sounds.'],
    ['is', 'Icelandic', 'Íslenska', 'Halló', 'Latin', 'germanic', 'Europe', 'about 400,000', 'Iceland', 'Still uses the old letters þ and ð. Icelanders can read the medieval sagas.'],
    ['es', 'Spanish', 'Español', 'Hola', 'Latin', 'romance', 'Europe', 'about 560 million', 'Spain, Mexico, most of Latin America', 'Official in 20 countries. Questions start with ¿ and exclamations with ¡.'],
    ['fr', 'French', 'Français', 'Bonjour', 'Latin', 'romance', 'Europe', 'about 310 million', 'France, Canada, Belgium, much of West Africa', 'Spoken on five continents; most of its speakers now live in Africa.'],
    ['it', 'Italian', 'Italiano', 'Ciao', 'Latin', 'romance', 'Europe', 'about 65 million', 'Italy, Switzerland, San Marino', 'The closest major language to Latin. Music terms like piano and allegro are Italian.'],
    ['pt', 'Portuguese', 'Português', 'Olá', 'Latin', 'romance', 'Europe', 'about 265 million', 'Brazil, Portugal, Angola, Mozambique', 'Most speakers live in Brazil, not Portugal.'],
    ['ro', 'Romanian', 'Română', 'Bună ziua', 'Latin', 'romance', 'Europe', 'about 24 million', 'Romania, Moldova', 'A Romance language surrounded by Slavic ones, the closest living relative of Latin grammar.'],
    ['la', 'Latin', 'Lingua Latina', 'Salve', 'Latin', 'romance', 'Europe', 'no native speakers today', 'Vatican City (official)', 'The language of ancient Rome, parent of Spanish, French, Italian, Portuguese and Romanian.'],
    ['ru', 'Russian', 'Русский', 'Здравствуйте', 'Cyrillic', 'slavic', 'Europe', 'about 255 million', 'Russia, Belarus, Kazakhstan, Kyrgyzstan', 'The most spoken Slavic language and a UN official language.'],
    ['uk', 'Ukrainian', 'Українська', 'Привіт', 'Cyrillic', 'slavic', 'Europe', 'about 35 million', 'Ukraine', 'Its Cyrillic has letters Russian lacks, such as і, ї and є.'],
    ['pl', 'Polish', 'Polski', 'Cześć', 'Latin', 'slavic', 'Europe', 'about 40 million', 'Poland', 'Known for clusters like szcz and letters like ł, ż and ś.'],
    ['cs', 'Czech', 'Čeština', 'Ahoj', 'Latin', 'slavic', 'Europe', 'about 11 million', 'Czechia', 'Uses háčeks (č, ř, š). The sound ř is famously hard; the word "robot" is Czech.'],
    ['ga', 'Irish', 'Gaeilge', 'Dia duit', 'Latin', 'celtic', 'Europe', 'about 2 million know some', 'Ireland', '"Dia duit" means "God be with you". An official EU language.'],
    ['cy', 'Welsh', 'Cymraeg', 'Shwmae', 'Latin', 'celtic', 'Europe', 'about 900,000', 'Wales', 'Its "ll" is a breathy sound with no English match, as in Llanelli.'],
    ['el', 'Greek', 'Ελληνικά', 'Γεια σας', 'Greek', 'other-ie', 'Europe', 'about 13 million', 'Greece, Cyprus', 'Written for over 3,000 years, the longest recorded history of any European language.'],
    ['hu', 'Hungarian', 'Magyar', 'Szia', 'Latin', 'uralic', 'Europe', 'about 13 million', 'Hungary', 'Not Indo-European: related to Finnish and Estonian, distantly. It has 18 grammatical cases.'],
    ['fi', 'Finnish', 'Suomi', 'Moi', 'Latin', 'uralic', 'Europe', 'about 5 million', 'Finland', 'Not Indo-European, and closely related to Estonian. Words get very long with endings.'],
    ['eu', 'Basque', 'Euskara', 'Kaixo', 'Latin', 'other', 'Europe', 'about 900,000', 'Spain, France', 'A language isolate, related to no other language on Earth. It predates the Indo-European languages around it.'],
    ['ar', 'Arabic', 'العربية', 'مرحبا', 'Arabic', 'afroasiatic', 'Middle East and Africa', 'about 400 million', 'Egypt, Saudi Arabia, Iraq, Morocco and 20 more', 'Written right to left. Official in over 20 countries; the language of the Quran.'],
    ['he', 'Hebrew', 'עברית', 'שלום', 'Hebrew', 'afroasiatic', 'Middle East and Africa', 'about 9 million', 'Israel', 'Revived as an everyday language in the 1800s and 1900s. Written right to left.'],
    ['am', 'Amharic', 'አማርኛ', 'ሰላም', 'Ge\'ez (Ethiopic)', 'afroasiatic', 'Middle East and Africa', 'about 60 million', 'Ethiopia', 'Each symbol is a consonant plus a vowel. A Semitic language, like Arabic and Hebrew.'],
    ['ha', 'Hausa', 'Harshen Hausa', 'Sannu', 'Latin', 'afroasiatic', 'Middle East and Africa', 'about 90 million', 'Nigeria, Niger, Ghana', 'A trade language across West Africa, also written in an Arabic-based script.'],
    ['fa', 'Persian', 'فارسی', 'سلام', 'Arabic', 'iranian', 'Middle East and Africa', 'about 80 million', 'Iran, Afghanistan (Dari), Tajikistan (Tajik)', 'Indo-European, so related to English, though written in Arabic script.', ['Farsi', 'Dari']],
    ['tr', 'Turkish', 'Türkçe', 'Merhaba', 'Latin', 'turkic', 'Middle East and Africa', 'about 90 million', 'Turkey, Cyprus', 'Switched from Arabic to Latin script in 1928. Has a dotted and a dotless i.'],
    ['sw', 'Swahili', 'Kiswahili', 'Jambo', 'Latin', 'nigercongo', 'Middle East and Africa', 'about 80 million', 'Tanzania, Kenya, Uganda, DR Congo', 'The lingua franca of East Africa. "Safari" means journey; "hakuna matata", no worries.', ['Kiswahili']],
    ['yo', 'Yoruba', 'Èdè Yorùbá', 'Báwo ni', 'Latin', 'nigercongo', 'Middle East and Africa', 'about 45 million', 'Nigeria, Benin', 'A tonal language: accents mark high and low tones.'],
    ['zu', 'Zulu', 'isiZulu', 'Sawubona', 'Latin', 'nigercongo', 'Middle East and Africa', 'about 28 million', 'South Africa', '"Sawubona" means "I see you". It has click consonants.', ['isiZulu']],
    ['hy', 'Armenian', 'Հայերեն', 'Բարեւ', 'Armenian', 'other-ie', 'Middle East and Africa', 'about 6 million', 'Armenia', 'Its own alphabet, created in 405 AD by Mesrop Mashtots.'],
    ['ka', 'Georgian', 'ქართული', 'გამარჯობა', 'Georgian', 'other', 'Middle East and Africa', 'about 4 million', 'Georgia', 'Its own round script with no capital letters. "Gamarjoba" means "victory".'],
    ['hi', 'Hindi', 'हिन्दी', 'नमस्ते', 'Devanagari', 'indoaryan', 'South Asia', 'about 600 million', 'India', 'Spoken nearly the same as Urdu, but written in Devanagari, with a line along the top.'],
    ['bn', 'Bengali', 'বাংলা', 'নমস্কার', 'Bengali', 'indoaryan', 'South Asia', 'about 280 million', 'Bangladesh, India', 'International Mother Language Day (21 February) honours it.', ['Bangla']],
    ['ur', 'Urdu', 'اردو', 'سلام', 'Arabic (Nastaliq)', 'indoaryan', 'South Asia', 'about 230 million', 'Pakistan, India', 'Spoken much like Hindi, but written right to left in a flowing Arabic-based script.'],
    ['pa', 'Punjabi', 'ਪੰਜਾਬੀ', 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', 'Gurmukhi', 'indoaryan', 'South Asia', 'about 150 million', 'Pakistan, India', 'Tonal, unusually for the region. Written in Gurmukhi in India and Shahmukhi in Pakistan.', ['Panjabi']],
    ['mr', 'Marathi', 'मराठी', 'नमस्कार', 'Devanagari', 'indoaryan', 'South Asia', 'about 100 million', 'India (Maharashtra)', 'The language of Mumbai\'s state, written in Devanagari like Hindi.'],
    ['gu', 'Gujarati', 'ગુજરાતી', 'નમસ્તે', 'Gujarati', 'indoaryan', 'South Asia', 'about 60 million', 'India (Gujarat)', 'Like Devanagari without the top line. Gandhi\'s mother tongue.'],
    ['ne', 'Nepali', 'नेपाली', 'नमस्ते', 'Devanagari', 'indoaryan', 'South Asia', 'about 32 million', 'Nepal, India, Bhutan', 'Shares Devanagari and "namaste" with Hindi.', ['Nepalese']],
    ['ta', 'Tamil', 'தமிழ்', 'வணக்கம்', 'Tamil', 'dravidian', 'South Asia', 'about 85 million', 'India (Tamil Nadu), Sri Lanka, Singapore', 'One of the oldest living classical languages, with poetry over 2,000 years old.'],
    ['te', 'Telugu', 'తెలుగు', 'నమస్కారం', 'Telugu', 'dravidian', 'South Asia', 'about 95 million', 'India (Andhra Pradesh, Telangana)', 'Round letters, and every word ends in a vowel.'],
    ['zh', 'Mandarin', '普通话', '你好 (nǐ hǎo)', 'Chinese characters', 'sinotibetan', 'East and Southeast Asia', 'about 1.2 billion', 'China, Taiwan, Singapore', 'The most native speakers of any language. Tonal, with four tones.', ['Chinese', 'Mandarin Chinese', 'Putonghua']],
    ['yue', 'Cantonese', '廣東話', '你好 (néih hóu)', 'Chinese characters', 'sinotibetan', 'East and Southeast Asia', 'about 85 million', 'Hong Kong, Macau, Guangdong', 'Six tones or more. Written in traditional characters in Hong Kong.'],
    ['my', 'Burmese', 'မြန်မာစာ', 'မင်္ဂလာပါ', 'Burmese', 'sinotibetan', 'East and Southeast Asia', 'about 43 million', 'Myanmar', 'Its letters are built from circles and curves, partly because it was written on palm leaves.', ['Myanmar']],
    ['ja', 'Japanese', '日本語', 'こんにちは', 'Kanji, hiragana and katakana', 'japonic', 'East and Southeast Asia', 'about 125 million', 'Japan', 'Mixes three scripts: Chinese characters plus two syllable alphabets.'],
    ['ko', 'Korean', '한국어', '안녕하세요', 'Hangul', 'japonic', 'East and Southeast Asia', 'about 82 million', 'South Korea, North Korea', 'Hangul was designed in 1443 under King Sejong: letters grouped into syllable blocks.'],
    ['vi', 'Vietnamese', 'Tiếng Việt', 'Xin chào', 'Latin', 'austroasiatic', 'East and Southeast Asia', 'about 86 million', 'Vietnam', 'Six tones, shown by marks stacked on the vowels, as in Việt.'],
    ['km', 'Khmer', 'ភាសាខ្មែរ', 'សួស្តី', 'Khmer', 'austroasiatic', 'East and Southeast Asia', 'about 18 million', 'Cambodia', 'Has the longest alphabet in the Guinness book, with 74 letters.', ['Cambodian']],
    ['th', 'Thai', 'ภาษาไทย', 'สวัสดี', 'Thai', 'austroasiatic', 'East and Southeast Asia', 'about 60 million', 'Thailand', 'No spaces between words, only between sentences. Five tones.'],
    ['id', 'Indonesian', 'Bahasa Indonesia', 'Halo', 'Latin', 'austronesian', 'East and Southeast Asia', 'about 200 million', 'Indonesia', 'A standard form of Malay, chosen to unite thousands of islands. Plurals just repeat the word: orang-orang.', ['Bahasa Indonesia', 'Bahasa']],
    ['ms', 'Malay', 'Bahasa Melayu', 'Apa khabar', 'Latin', 'austronesian', 'East and Southeast Asia', 'about 80 million', 'Malaysia, Brunei, Singapore', 'Nearly the same language as Indonesian.', ['Bahasa Melayu', 'Malaysian']],
    ['fil', 'Filipino', 'Wikang Filipino', 'Kumusta', 'Latin', 'austronesian', 'East and Southeast Asia', 'about 80 million', 'Philippines', 'Based on Tagalog, with many Spanish and English words.', ['Tagalog']],
    ['mn', 'Mongolian', 'Монгол хэл', 'Сайн байна уу', 'Cyrillic (and traditional Mongolian)', 'turkic', 'East and Southeast Asia', 'about 6 million', 'Mongolia, China', 'The traditional script runs top to bottom in columns.'],
    ['qu', 'Quechua', 'Runa Simi', 'Allillanchu', 'Latin', 'other', 'Americas and Pacific', 'about 8 million', 'Peru, Bolivia, Ecuador', 'The language of the Inca Empire. Words like llama and condor come from it.'],
    ['gn', 'Guarani', 'Avañe\'ẽ', 'Mba\'éichapa', 'Latin', 'other', 'Americas and Pacific', 'about 6.5 million', 'Paraguay', 'Most Paraguayans speak it, the only indigenous language in the Americas spoken by a majority.', ['Guaraní']],
    ['nv', 'Navajo', 'Diné bizaad', 'Yá\'át\'ééh', 'Latin', 'other', 'Americas and Pacific', 'about 170,000', 'USA (Arizona, New Mexico, Utah)', 'Navajo code talkers sent unbreakable radio messages in World War II.'],
    ['haw', 'Hawaiian', 'ʻŌlelo Hawaiʻi', 'Aloha', 'Latin', 'austronesian', 'Americas and Pacific', 'about 18,000, and many learners', 'USA (Hawaii)', 'Only 13 letters, including the ʻokina, a glottal stop.'],
    ['mi', 'Māori', 'Te reo Māori', 'Kia ora', 'Latin', 'austronesian', 'Americas and Pacific', 'about 185,000', 'New Zealand', 'An official language of New Zealand. "Kia ora" means "be well".', ['Maori', 'Te reo Maori']],
  ];
  const LANG_CONTS = ['Europe', 'Middle East and Africa', 'South Asia', 'East and Southeast Asia', 'Americas and Pacific'];
  const LANG_FAMILIES = subsOf([['germanic', 'Germanic'], ['romance', 'Latin and Romance'], ['slavic', 'Slavic'], ['celtic', 'Celtic'],
    ['other-ie', 'Greek and Armenian'], ['iranian', 'Iranian'], ['indoaryan', 'Indo-Aryan'], ['uralic', 'Uralic'], ['dravidian', 'Dravidian'],
    ['afroasiatic', 'Afro-Asiatic'], ['nigercongo', 'Niger-Congo'], ['turkic', 'Turkic and Mongolic'], ['sinotibetan', 'Sino-Tibetan'],
    ['japonic', 'Japanese and Korean'], ['austroasiatic', 'Southeast Asian (Austroasiatic, Tai)'], ['austronesian', 'Austronesian'],
    ['other', 'Isolates and others']]);
  // Countries where each language is official, national or the main language (for the country pages). Regional
  // languages list the country they're spoken in (Welsh: UK, Navajo and Hawaiian: USA, Cantonese: China).
  const LANG_COUNTRIES = {
    en: 'gb us ie ca au nz in pk ng gh ke ug tz za zm zw bw na mw sl lr gm cm rw bi ss sd sz ls mu sc sg ph mt jm bs bb tt gy bz ag dm gd kn lc vc fj pg sb vu ws to ki tv nr mh fm pw',
    de: 'de at ch li lu be', nl: 'nl be sr', sv: 'se fi', no: 'no', da: 'dk', is: 'is',
    es: 'es mx gt hn sv ni cr pa cu do co ve ec pe bo py cl ar uy gq',
    fr: 'fr be ch lu mc ca ht sn ml bf ne ci gn bj tg cm ga cg cd cf td mg dj km rw bi sc vu gq',
    it: 'it sm va ch', pt: 'pt br ao mz gw cv st tl gq', ro: 'ro md', la: 'va',
    ru: 'ru by kz kg', uk: 'ua', pl: 'pl', cs: 'cz', ga: 'ie', cy: 'gb', el: 'gr cy', hu: 'hu', fi: 'fi', eu: 'es',
    ar: 'eg sa iq ma dz tn ly sd sy jo lb ae qa bh kw om ye ps mr so dj km td', he: 'il', am: 'et', ha: 'ng ne',
    fa: 'ir af tj', tr: 'tr cy', sw: 'ke tz ug rw cd', yo: 'ng', zu: 'za', hy: 'am', ka: 'ge',
    hi: 'in', bn: 'bd in', ur: 'pk in', pa: 'pk in', mr: 'in', gu: 'in', ne: 'np', ta: 'in lk sg', te: 'in',
    zh: 'cn tw sg', yue: 'cn', my: 'mm', ja: 'jp', ko: 'kr kp', vi: 'vn', km: 'kh', th: 'th', id: 'id', ms: 'my bn sg',
    fil: 'ph', mn: 'mn', qu: 'pe bo ec', gn: 'py', nv: 'us', haw: 'us', mi: 'nz',
  };
  const LANGUAGES = LANG_ROWS.map(([id, name, native, hello, script, family, region, speakers, where, tip, aliases], i) => ({
    id, name, native, hello, script, speakers, where, tip, aliases: aliases || [], n: i + 1, countries: LANG_COUNTRIES[id].split(' '),
    continent: region, subregion: family, subregionName: named(LANG_FAMILIES, family) }));
  // Languages that are easy to confuse.
  const LANG_GROUPS = [
    [['hi', 'ur'], 'Hindi and Urdu', 'Spoken almost the same. Hindi is written in Devanagari (line along the top); Urdu in flowing Arabic script, right to left.'],
    [['hi', 'mr', 'ne'], 'Devanagari languages', 'Hindi, Marathi and Nepali all use Devanagari. Look at the name: हिन्दी, मराठी, नेपाली.'],
    [['sv', 'no', 'da'], 'Scandinavian', 'Svenska, Norsk, Dansk: mostly understandable to each other, especially in writing.'],
    [['id', 'ms'], 'Indonesian and Malay', 'Two standards of one language: Bahasa Indonesia and Bahasa Melayu.'],
    [['zh', 'yue', 'ja'], 'Chinese characters', 'Mandarin (普通话) and Cantonese (廣東話) share characters. Japanese mixes them with round hiragana like こんにちは.'],
    [['ar', 'fa', 'ur'], 'Arabic script', 'Arabic, Persian and Urdu all run right to left in Arabic-based scripts. Persian and Urdu add letters like پ and چ.'],
    [['ru', 'uk', 'mn'], 'Cyrillic', 'Russian, Ukrainian and Mongolian all use Cyrillic. Ukrainian has і and ї; Mongolian has ө and ү.'],
    [['th', 'km', 'my'], 'Southeast Asian scripts', 'Thai has loops at the start of letters, Khmer hangs letters below the line, Burmese is all circles.'],
    [['es', 'pt', 'it'], 'Romance neighbours', 'Español, Português, Italiano: Hola, Olá, Ciao.'],
    [['hu', 'fi'], 'Uralic', 'Not Indo-European. Magyar and Suomi are distant cousins.'],
  ].map(([codes, title, tip], i) => ({ id: 'lg' + i, codes, title, tip }));

  // ---------- solar system ----------
  // [id, name, group, diameter in km, colour, shadow colour, clue (never says the name), what it orbits]
  const SOL_ROWS = [
    ['sun', 'Sun', 'si', 1392700, '#ffd34d', '#ff8a1f', 'The star at the centre, holding 99.8% of all the mass in the Solar System.', ''],
    ['mercury', 'Mercury', 'si', 4879, '#bdbab4', '#6f6b66', 'The smallest planet and the closest to the Sun. A year there lasts 88 days.', 'Sun'],
    ['venus', 'Venus', 'si', 12104, '#eed7a1', '#b8935a', 'The hottest planet, about 465 °C under thick clouds of sulfuric acid. It spins backwards.', 'Sun'],
    ['earth', 'Earth', 'si', 12742, '#4f93dd', '#2c6a3c', 'The third planet from the Sun, and the only place known to have life.', 'Sun'],
    ['mars', 'Mars', 'si', 6779, '#d8673d', '#86361f', 'The red planet, covered in rusty dust, with Olympus Mons, the tallest volcano in the Solar System.', 'Sun'],
    ['jupiter', 'Jupiter', 'so', 139820, '#dcb892', '#a2714a', 'The biggest planet, over 300 times the mass of Earth, with the Great Red Spot storm.', 'Sun'],
    ['saturn', 'Saturn', 'so', 116460, '#ead39c', '#b4975a', 'The ringed giant. It is so light it would float in water.', 'Sun'],
    ['uranus', 'Uranus', 'so', 50724, '#a6e6ea', '#5bb4c4', 'An ice giant tipped on its side, so it rolls around the Sun.', 'Sun'],
    ['neptune', 'Neptune', 'so', 49244, '#5277e6', '#283c9c', 'The farthest planet, deep blue, with the fastest winds in the Solar System.', 'Sun'],
    ['ceres', 'Ceres', 'dw', 939, '#9c968e', '#5c5751', 'The biggest object in the asteroid belt between Mars and Jupiter.', 'Sun'],
    ['pluto', 'Pluto', 'dw', 2377, '#e3c8a8', '#987759', 'Called the ninth planet until 2006. It has a heart-shaped plain of nitrogen ice.', 'Sun'],
    ['eris', 'Eris', 'dw', 2326, '#ececec', '#a4a4a4', 'The most massive known dwarf planet. Its discovery in 2005 led to the 2006 definition of a planet.', 'Sun'],
    ['haumea', 'Haumea', 'dw', 1600, '#dedede', '#969696', 'An egg-shaped dwarf planet that spins once every 4 hours and has a ring.', 'Sun'],
    ['makemake', 'Makemake', 'dw', 1430, '#dca37c', '#96674a', 'A reddish dwarf planet in the Kuiper belt, named after the creator god of Easter Island.', 'Sun'],
    ['moon', 'Moon', 'mi', 3474, '#d2d2d2', '#868686', 'Earth\'s only natural satellite, always showing the same face. Twelve people have walked on it.', 'Earth'],
    ['phobos', 'Phobos', 'mi', 22, '#8c7c6b', '#57483a', 'The bigger, closer of Mars\'s two moons. It is slowly spiralling inwards and will break apart.', 'Mars'],
    ['deimos', 'Deimos', 'mi', 12, '#a3927f', '#685949', 'The smaller, farther of Mars\'s two moons, only about 12 km across.', 'Mars'],
    ['io', 'Io', 'mj', 3643, '#f3e36c', '#d39a30', 'Jupiter\'s innermost big moon and the most volcanic place in the Solar System.', 'Jupiter'],
    ['europa', 'Europa', 'mj', 3122, '#ebdfca', '#b09474', 'A moon of Jupiter with an ocean under its ice shell, a top place to look for life.', 'Jupiter'],
    ['ganymede', 'Ganymede', 'mj', 5268, '#aa9d8e', '#6b6155', 'The biggest moon in the Solar System, bigger than Mercury. It orbits Jupiter.', 'Jupiter'],
    ['callisto', 'Callisto', 'mj', 4821, '#7f705f', '#4a3f35', 'Jupiter\'s outermost big moon, with the most cratered surface known.', 'Jupiter'],
    ['titan', 'Titan', 'ms', 5150, '#e3a443', '#a5641d', 'Saturn\'s biggest moon, with a thick orange atmosphere and lakes of liquid methane.', 'Saturn'],
    ['enceladus', 'Enceladus', 'ms', 504, '#ffffff', '#c6e2ec', 'A small icy moon of Saturn that sprays geysers of water from its south pole.', 'Saturn'],
    ['mimas', 'Mimas', 'ms', 396, '#cbcbcb', '#888888', 'A small moon of Saturn with one giant crater, Herschel, a third as wide as the moon itself.', 'Saturn'],
    ['rhea', 'Rhea', 'ms', 1527, '#d1ccc4', '#8b867e', 'Saturn\'s second-biggest moon, a cold, cratered ball of ice and rock.', 'Saturn'],
    ['iapetus', 'Iapetus', 'ms', 1469, '#f1ede5', '#3b3129', 'A moon of Saturn with one bright side and one dark side, and a ridge around its equator.', 'Saturn'],
    ['dione', 'Dione', 'ms', 1123, '#dad6ce', '#96928a', 'A mid-sized moon of Saturn with bright ice cliffs on one side.', 'Saturn'],
    ['tethys', 'Tethys', 'ms', 1062, '#e6e4de', '#a09e98', 'A moon of Saturn made almost entirely of water ice, with a huge canyon, Ithaca Chasma.', 'Saturn'],
    ['miranda', 'Miranda', 'mu', 472, '#bababa', '#767676', 'The smallest of Uranus\'s five big moons, with cliffs up to 20 km high.', 'Uranus'],
    ['ariel', 'Ariel', 'mu', 1158, '#d2d2d2', '#8c8c8c', 'The brightest of Uranus\'s big moons, with the youngest surface.', 'Uranus'],
    ['umbriel', 'Umbriel', 'mu', 1169, '#707070', '#3c3c3c', 'The darkest of Uranus\'s big moons.', 'Uranus'],
    ['titania', 'Titania', 'mu', 1577, '#c1b5aa', '#7b7066', 'The biggest moon of Uranus, named after the fairy queen in A Midsummer Night\'s Dream.', 'Uranus'],
    ['oberon', 'Oberon', 'mu', 1523, '#a59689', '#62574d', 'The outermost of Uranus\'s big moons, named after the fairy king in A Midsummer Night\'s Dream.', 'Uranus'],
    ['triton', 'Triton', 'mn', 2707, '#e7d2ca', '#a68e88', 'Neptune\'s biggest moon. It orbits backwards, so it was probably captured from the Kuiper belt.', 'Neptune'],
    ['charon', 'Charon', 'mn', 1212, '#aaa49c', '#68625a', 'Pluto\'s biggest moon, half Pluto\'s width. The two circle a point in the space between them.', 'Pluto'],
  ];
  const SOL_CONTS = ['The Sun and planets', 'Dwarf planets', 'Moons'];
  const SOL_SUBS = subsOf([['si', 'Sun and rocky planets', 'The Sun and planets'], ['so', 'Giant planets', 'The Sun and planets'],
    ['dw', 'Dwarf planets', 'Dwarf planets'], ['mi', 'Moons of Earth and Mars', 'Moons'], ['mj', 'Moons of Jupiter', 'Moons'],
    ['ms', 'Moons of Saturn', 'Moons'], ['mu', 'Moons of Uranus', 'Moons'], ['mn', 'Moons of Neptune and Pluto', 'Moons']]);
  const SOLAR = SOL_ROWS.map(([id, name, sub, km, color, shade, tip, orbits], i) => ({
    id, name, km, color, shade, tip, orbits, aliases: id === 'moon' ? ['The Moon', 'Luna'] : id === 'sun' ? ['The Sun', 'Sol'] : [], n: i + 1,
    continent: SOL_SUBS.find(s => s.id === sub).continent, subregion: sub, subregionName: named(SOL_SUBS, sub) }));
  const SOL_GROUPS = [
    [['jupiter', 'saturn'], 'Gas giants', 'Jupiter is banded with a red spot; Saturn is paler and has the bright rings.'],
    [['uranus', 'neptune'], 'Ice giants', 'Uranus is pale cyan and tipped on its side. Neptune is deeper blue and farther out.'],
    [['ganymede', 'titan', 'callisto'], 'The biggest moons', 'Ganymede (Jupiter) is the biggest, then Titan (Saturn, orange haze), then Callisto (Jupiter, cratered).'],
    [['io', 'europa'], 'Jupiter\'s inner pair', 'Io is yellow with volcanoes. Europa is smooth white ice with cracks.'],
    [['titania', 'oberon'], 'Shakespeare\'s fairies', 'Titania, the queen, is the biggest moon of Uranus. Oberon, the king, is the farthest out.'],
    [['phobos', 'deimos'], 'Fear and dread', 'Phobos (fear) is bigger and closer to Mars. Deimos (dread) is smaller and farther.'],
    [['pluto', 'eris', 'charon'], 'Out past Neptune', 'Pluto is a little wider, Eris a little heavier. Charon is Pluto\'s moon.'],
  ].map(([codes, title, tip], i) => ({ id: 'so' + i, codes, title, tip }));

  window.EXTRA = {
    NATO, NATO_BY_ID: byId(NATO), NATO_CONTS, NATO_SUBS,
    MORSE, MORSE_BY_ID: byId(MORSE), MORSE_CONTS, MORSE_SUBS, MORSE_GROUPS,
    ROMAN, ROMAN_BY_ID: byId(ROMAN), ROMAN_CONTS, ROMAN_SUBS, toRoman,
    SI, SI_BY_ID: byId(SI), SI_CONTS, SI_SUBS,
    CURRENCY,
    LANGUAGES, LANGUAGE_BY_ID: byId(LANGUAGES), LANG_CONTS, LANG_FAMILIES, LANG_GROUPS,
    SOLAR, SOLAR_BY_ID: byId(SOLAR), SOL_CONTS, SOL_SUBS, SOL_GROUPS,
  };
})();
