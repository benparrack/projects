// The starting list, from Ben's to-do list (December 2026). Used once, when there is no saved state yet.
// every: target days between sessions (1 daily, 3.5 twice a week, 7 weekly, 0 no rhythm).
// kind: move | study | make | admin. Today picks one move, one study and one make, plus anything with a close deadline.
// tool: an app to open ({ app, path }); skill: a guide in the Skills catalog.
(function (root) {
  const step = (t, done = '') => ({ t, done });
  const g = (id, area, kind, every, title, next, extra = {}) => ({
    id, area, kind, every, title, next, why: '', due: '', tool: null, skill: '', status: 'active', steps: [], log: [], ...extra,
  });
  const AREAS = [
    { id: 'move', name: 'Movement' },
    { id: 'career', name: 'Career' },
    { id: 'school', name: 'School' },
    { id: 'mind', name: 'Mind' },
    { id: 'art', name: 'Art' },
    { id: 'music', name: 'Music' },
    { id: 'money', name: 'Money' },
  ];
  const GOALS = [
    g('backflip', 'move', 'move', 7, 'Learn a backflip', 'Find a trampoline park or gymnastics open gym and do back tuck jumps on a trampoline', {
      why: 'Front flip is fine too. Learn it somewhere soft first, with a spotter.', skill: 'backflip',
      steps: [step('Find a park, trampoline or gym with soft ground'), step('Back tuck jumps on a trampoline'), step('Backflip into a foam pit'),
        step('Backflip on grass with a spotter'), step('Clean backflip on grass, alone')] }),
    g('climbing', 'move', 'move', 3.5, 'Climb consistently and send black tags', 'Climb, then log the session in Crux', {
      tool: { app: 'crux' }, skill: 'bouldering-technique',
      steps: [step('Find a gym near home and go'), step('Find a gym near VT and go often'), step('Climb twice a week for four weeks straight'),
        step('Send a black tag'), step('Send three black tags')] }),
    g('internship', 'career', 'admin', 7, 'Get a summer internship', 'Email David to lock in the summer return offer', {
      due: '2026-12-14', tool: { app: 'internship' },
      why: 'The return offer is the biggest lever on this whole list. Career fairs and applications are the backup.',
      steps: [step('Email David about the summer return offer'), step('Look into the VT online career fair'), step('Go through the internship bot\'s dry runs'),
        step('Update the resume with this year\'s projects'), step('Practise five interview problems')] }),
    g('datavis', 'school', 'admin', 0, 'Finish the datavis maps assignment', 'Finish the maps assignment and submit it', {
      steps: [step('Finish the maps'), step('Submit')] }),
    g('homework', 'school', 'study', 1, 'Be consistent with homework', 'Do today\'s homework the day it is set', {
      tool: { app: 'backpack' },
      steps: [step('Deploy Backpack and connect the Canvas feed'), step('Homework done the day it is set, for two weeks')] }),
    g('plan', 'school', 'admin', 14, 'Plan classes, majors and minors', 'Run a degree audit and list what is left', {
      steps: [step('Run a degree audit'), step('Draft a four-year plan, majors and minors'), step('Pick spring classes before registration'),
        step('Find clubs that accept juniors')] }),
    g('llms', 'mind', 'study', 3.5, 'Understand how LLMs work', 'Watch the first Zero to Hero lecture and build micrograd along with it', {
      why: 'Part of actually learning the major. Building it yourself is how it sticks.', skill: 'neural-net-from-scratch',
      steps: [step('Build micrograd (Zero to Hero, lecture 1)'), step('Build makemore'), step('Build a tiny GPT from scratch'),
        step('Read "Attention Is All You Need"'), step('Write up how a transformer works, in your own words')] }),
    g('systems', 'mind', 'study', 0, 'Learn systems administration', 'Work through the first stage of the Linux command line guide', {
      status: 'later', skill: 'linux-command-line',
      steps: [step('Comfortable in the shell'), step('Set up a small server from scratch'), step('Decide which skills stay useful and go deep on them')] }),
    g('chess', 'mind', 'study', 1, 'Get good at chess', "Tempo: today's plan (puzzles, a line, an endgame, a game and its review)", {
      tool: { app: 'tempo', path: '#/' },
      skill: 'speed-chess',
      steps: [step('Set a rating baseline'), step('Puzzles every day for two weeks'), step('Review every loss for a month'), step('Gain 200 rating points')] }),
    g('geography', 'mind', 'study', 1, 'Countries, flags and capitals', 'Atlas: the next Flags lesson', {
      tool: { app: 'atlas', path: '#/deck/flags' },
      why: 'Countries are done. Keep them fresh now and then (Comoros and Mauritius).',
      steps: [step('All countries', '2026-12-01'), step('All 197 flags'), step('All 197 capitals')] }),
    g('greek', 'mind', 'study', 3.5, 'Learn the Greek alphabet', 'Atlas: the next Greek lesson', {
      tool: { app: 'atlas', path: '#/deck/greek' },
      steps: [step('All four lessons'), step('All 24 letters known')] }),
    g('elements', 'mind', 'study', 3.5, 'Learn the periodic table', 'Atlas: the next Elements lesson', {
      tool: { app: 'atlas', path: '#/deck/elements' },
      steps: [step('First 18 elements'), step('First 36'), step('All 118 known')] }),
    g('spelling', 'mind', 'study', 7, 'Learn to spell', 'A Spelling Bee round on Hard in Game Terminal', {
      tool: { app: 'gameterminal' },
      steps: [step('Clear Hard'), step('Clear Expert')] }),
    g('knowledge', 'mind', 'study', 1, 'General and niche knowledge', 'Read today\'s Daily Learning article', {
      tool: { app: 'daily' }, skill: 'memory-palace',
      why: 'Memory techniques make all of the Mind goals faster.',
      steps: [step('A 30-day Daily Learning streak'), step('Learn the memory palace')] }),
    g('history', 'mind', 'study', 7, 'Learn history', 'Pick one period and one good podcast or book on it', {
      steps: [step('Pick a first period'), step('Finish one book or series on it')] }),
    g('news', 'mind', 'study', 1, 'Follow world news', 'Read the day\'s top stories from a wire service and one outlet on each side', {
      why: 'Find unbiased sources and form your own opinions.',
      steps: [step('Pick sources: a wire service plus one left, one centre, one right'), step('Two weeks of reading daily'),
        step('Try a bias-comparison site such as Ground News')] }),
    g('walkpad', 'mind', 'admin', 0, 'Get a walking pad', 'Measure the space and set a budget', {
      status: 'later', steps: [step('Measure the space and set a budget'), step('Buy one')] }),
    g('drawing', 'art', 'make', 2, 'Learn to draw', 'Fifteen minutes in a sketchbook: draw something in front of you', {
      skill: 'sketchbook',
      steps: [step('Get a sketchbook and a fineliner'), step('Drawabox lesson 1'), step('Ten drawings from life'), step('Fill a sketchbook')] }),
    g('pottery', 'art', 'make', 0, 'Pottery', 'Buy air-dry clay and make a pinch pot', {
      status: 'later', skill: 'clay-sculpting',
      why: 'The wheel isn\'t easy to get to right now. Air-dry clay at home is the stand-in.',
      steps: [step('A pinch pot in air-dry clay'), step('Find a wheel class near VT')] }),
    g('production', 'music', 'make', 3.5, 'Produce music like Aloboi', 'Open Waveform and make a 60-second loop', {
      tool: { app: 'waveform' }, skill: 'produce-a-beat',
      steps: [step('A 60-second loop'), step('A finished two-minute track'), step('Four finished tracks')] }),
    g('guitar', 'music', 'make', 2, 'Guitar', 'Fifteen minutes: the first chords and switching between them', {
      skill: 'guitar-chords', why: 'One instrument at a time. Piano comes after.',
      steps: [step('First three chords'), step('Change chords in time'), step('Play a whole song'), step('The F barre chord')] }),
    g('piano', 'music', 'make', 0, 'Piano', 'Learn the four chords behind most pop songs', {
      status: 'later', skill: 'piano-chords', steps: [step('Four pop chords'), step('A song with both hands')] }),
    g('whistle', 'music', 'make', 1, 'Learn to whistle', 'Five minutes of pucker whistling, in the shower or on a walk', {
      skill: 'whistling', steps: [step('A steady note'), step('Change pitch'), step('Whistle a whole tune')] }),
    g('income', 'money', 'admin', 7, 'Build a side income', 'Pick one route: freelance work, tutoring or the trading experiments', {
      why: 'Sports betting loses money for almost everyone (the bookmaker\'s margin), so it is off the list. The internship is the biggest money move.',
      steps: [step('Pick one route and give it a month'), step('Look at the Kalshi weather results again (early January)'),
        step('Finish setting up the flip bot'), step('First $100 earned')] }),
  ];
  root.PURSUITS_SEED = {
    AREAS, GOALS,
    VALUES: ['Be kind.', 'Be patient.', 'Love.'],
  };
})(typeof window !== 'undefined' ? window : globalThis);
