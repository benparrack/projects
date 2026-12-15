// Play the bot: ten human-like levels, optional clock, coach mode that warns before you blunder, takebacks, hints.
import { S, save, bump } from '../store.js';
import { createBoard, cgColor, arrow, START, material, uciOf, Chess } from '../board.js';
import { botMove, engine, LEVELS, scoreCp, winPct, fmtScore } from '../engine.js';
import { boardPage, moveListHtml, keys, setEvalBar } from '../ui.js';
import { esc, icon, fmtClock, sleep, toast, confirmBox, pick } from '../util.js';
import { sound } from '../sound.js';
import { courses } from '../rep.js';
import { suggestedLevel } from './home.js';
import { refreshNav } from '../app.js';

const CLOCKS = { none: null, '5+3': [5, 3], '10+0': [10, 0], '15+10': [15, 10], '30+0': [30, 0] };
const PIECE_ORDER = 'qrbnp';

export function render(root, [sub, arg]) {
  if (S.playing && sub !== 'new') return game(root);
  return setup(root, sub === 'new' ? +arg : null);
}

// ---------- setup ----------
function setup(root, presetLevel) {
  const st = S.settings;
  let level = presetLevel || suggestedLevel(), color = st.playColor || 'w', clock = st.clock || 'none', start = 'standard', lineId = '', fen = '';
  const lines = courses().flatMap(c => c.lines.map(l => ({ id: l.id, name: `${c.name}: ${l.name}`, side: c.side })));
  const { host, side } = boardPage(root, { side: '<div class="panel" id="setup"></div>' });
  const board = createBoard(host, { fen: START, user: null });
  const draw = () => {
    const rec = S.bot[level] || { w: 0, d: 0, l: 0 };
    const L = LEVELS[level];
    side.querySelector('#setup').innerHTML = `
      <div class="panel-head"><div class="eyebrow">New game</div><h2>Play the bot</h2></div>
      <label class="field">Opponent: level ${level} · ${L.label} · about ${L.elo}
        <input type="range" min="1" max="10" value="${level}" id="lvl"></label>
      <div class="kv"><span>Your record at this level</span><b>${rec.w} W · ${rec.d} D · ${rec.l} L</b></div>
      ${level === suggestedLevel() ? '<p class="small muted">Suggested for you, from your recent results.</p>' : ''}
      <label class="field">You play<div class="seg" id="col">${[['w', 'White'], ['r', 'Random'], ['b', 'Black']].map(([k, l]) => `<button data-v="${k}" class="${color === k ? 'on' : ''}">${l}</button>`).join('')}</div></label>
      <label class="field">Clock<div class="seg" id="clk">${Object.keys(CLOCKS).map(k => `<button data-v="${k}" class="${clock === k ? 'on' : ''}">${k === 'none' ? 'None' : k}</button>`).join('')}</div></label>
      <label class="field">Start from<div class="seg" id="from">${[['standard', 'Start'], ['line', 'An opening line'], ['fen', 'A position']].map(([k, l]) => `<button data-v="${k}" class="${start === k ? 'on' : ''}">${l}</button>`).join('')}</div></label>
      ${start === 'line' ? `<select id="line"><option value="">Choose a line...</option>${lines.map(l => `<option value="${l.id}" ${l.id === lineId ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select>` : ''}
      ${start === 'fen' ? `<input type="text" id="fen" placeholder="Paste a FEN" value="${esc(fen)}">` : ''}
      <div class="set-checks">
        <label class="check"><input type="checkbox" id="coach" ${st.coach ? 'checked' : ''}> Coach: warn me before a mistake</label>
        <label class="check"><input type="checkbox" id="evalbar" ${st.showEval ? 'checked' : ''}> Show the evaluation bar</label>
        <label class="check"><input type="checkbox" id="blind" ${st.blindPlay ? 'checked' : ''}> Blindfold (pieces hidden)</label>
      </div>
      <button class="btn primary big" id="go">${icon('play')}Start game</button>
      <p class="small faint">Moves: drag or click. Right-click and drag to draw arrows. <kbd>f</kbd> flips the board.</p>`;
    const $ = s => side.querySelector(s);
    $('#lvl').oninput = e => { level = +e.target.value; draw(); };
    side.querySelectorAll('#col button').forEach(b => b.onclick = () => { color = b.dataset.v; draw(); });
    side.querySelectorAll('#clk button').forEach(b => b.onclick = () => { clock = b.dataset.v; draw(); });
    side.querySelectorAll('#from button').forEach(b => b.onclick = () => { start = b.dataset.v; draw(); preview(); });
    $('#line') && ($('#line').onchange = e => { lineId = e.target.value; preview(); });
    $('#fen') && ($('#fen').oninput = e => { fen = e.target.value.trim(); preview(); });
    $('#coach').onchange = e => { st.coach = e.target.checked; save(); };
    $('#evalbar').onchange = e => { st.showEval = e.target.checked; save(); };
    $('#blind').onchange = e => { st.blindPlay = e.target.checked; save(); };
    $('#go').onclick = begin;
  };
  function startFen() {
    if (start === 'line' && lineId) {
      const l = courses().flatMap(c => c.lines).find(x => x.id === lineId);
      const c = new Chess();
      l.steps.forEach(s => c.move(s.san));
      return { fen: c.fen(), moves: l.steps.map(s => s.san), side: l.side };
    }
    if (start === 'fen' && fen) { try { new Chess(fen); return { fen, moves: [] }; } catch (e) { return null; } }
    return { fen: START, moves: [] };
  }
  function preview() {
    const s = startFen();
    board.load(s ? s.fen : START);
    if (start === 'line' && s?.side) board.orient(cgColor(s.side));
  }
  function begin() {
    const s = startFen();
    if (!s) { toast(start === 'fen' ? 'That FEN is not a legal position.' : 'Choose a line first.'); return; }
    const you = color === 'r' ? pick(['w', 'b']) : color;
    st.botLevel = level; st.playColor = color; st.clock = clock;
    const tc = CLOCKS[clock];
    S.playing = {
      id: `g${Date.now().toString(36)}`, fen0: s.fen, pre: s.moves, moves: [], level, you, tc: clock,
      clocks: tc ? { w: tc[0] * 60000, b: tc[0] * 60000 } : null, started: Date.now(), takebacks: 0, hints: 0, coachSaves: 0, blind: !!st.blindPlay,
    };
    save();
    engine('main').newGame();
    location.hash = '#/play/game';
    if (location.hash === '#/play/game') dispatchEvent(new HashChangeEvent('hashchange'));
  }
  draw();
  const unkey = keys({ f: () => board.flip() });
  return () => { unkey(); board.destroy(); };
}

// ---------- the game ----------
function game(root) {
  const G = S.playing;
  const L = LEVELS[G.level];
  const you = G.you, bot = you === 'w' ? 'b' : 'w';
  const youName = 'You', botName = `Tempo bot · level ${G.level}`;
  const { host, side, bar } = boardPage(root, {
    evalBar: S.settings.showEval,
    top: `<div class="player"><span class="turn-chip ${bot}"></span><div><div class="who">${esc(botName)}</div><div class="sub">${L.label} · about ${L.elo}</div></div><div class="captured" id="cap-top"></div></div><div class="clock" id="clock-top" ${G.clocks ? '' : 'hidden'}></div>`,
    bottom: `<div class="player"><span class="turn-chip ${you}"></span><div><div class="who">${youName}</div><div class="sub">${you === 'w' ? 'White' : 'Black'}</div></div><div class="captured" id="cap-bottom"></div></div><div class="clock" id="clock-bottom" ${G.clocks ? '' : 'hidden'}></div>`,
    side: `${G.structure ? `<a class="back-link" href="#/middlegame/structure/${G.structure}">${icon('back')}Structure</a>` : G.convert ? `<a class="back-link" href="#/middlegame/convert">${icon('back')}Convert the advantage</a>` : ''}<div class="panel"><div class="row"><h2 class="grow" id="g-title">Your game</h2><span class="tag" id="g-opening"></span></div><div id="g-msg"></div><div id="g-moves"></div>
      <div class="btn-row" id="g-btns"></div></div><div class="panel subtle small muted" id="g-help"><p>Drag or click to move. You can premove while the bot thinks. <kbd>f</kbd> flip · <kbd>h</kbd> hint · <kbd>u</kbd> take back</p></div>`,
  });
  const $ = s => root.querySelector(s);
  const board = createBoard(host, { fen: G.fen0, orientation: cgColor(you), user: null, premove: true });
  board.blind(G.blind);
  G.moves.forEach(u => board.play(u, { quiet: true }));
  board.onMove = onYourMove;

  let over = null, thinking = false, coachPending = null, yourBest = null, tick = null, lastTick = Date.now(), alive = true, botBad = 0;
  const history = () => board.chess.history();

  function persist() { save(); }

  // ----- flow -----
  async function next() {
    if (!alive) return;
    render();
    if (checkEnd()) return;
    if (board.turn === bot) {
      board.setUser(you);
      thinking = true;
      render();
      const started = Date.now();
      const legal = board.chess.moves({ verbose: true }).map(uciOf);
      const r = await botMove(board.fen, G.level, legal);
      // A short pause so fast replies still feel like a move being played, more at low levels.
      const minWait = 350 + Math.random() * (G.level < 5 ? 600 : 300);
      if (Date.now() - started < minWait) await sleep(minWait - (Date.now() - started));
      if (!alive || over) return;
      thinking = false;
      // The bot resigns a hopeless position (not at the lowest levels, which play to the end).
      const ev = r.lines[0] ? (bot === 'w' ? 1 : -1) * scoreCp(r.lines[0]) : 0;
      botBad = ev < -800 ? botBad + 1 : 0;
      if (G.level >= 3 && botBad >= 3 && G.moves.length > (G.convert ? 4 : 20)) return end('win', 'resignation', 'The bot resigned.');
      if (G.clocks && G.tc !== 'none') G.clocks[bot] += (CLOCKS[G.tc][1] || 0) * 1000;
      const mv = board.play(r.uci);
      if (!mv) return;
      G.moves.push(uciOf(mv));
      persist();
      next();
    } else {
      board.setUser(you);
      yourBest = null;
      if (S.settings.coach || S.settings.showEval) analyseYourTurn();
    }
  }

  // Background analysis on your turn: the eval bar, hints, and the baseline for coach mode.
  let liveJob = null;
  function analyseYourTurn() {
    liveJob?.cancel();
    const fen = board.fen;
    liveJob = engine('live').analyse(fen, { depth: 13, onInfo: lines => { if (board.fen === fen) { yourBest = lines[0]; setEvalBar(bar, lines[0], board.orientation); } } });
    liveJob.promise.then(r => { if (r && board.fen === fen) { yourBest = r.lines[0]; setEvalBar(bar, r.lines[0], board.orientation); } });
  }

  async function onYourMove(mv) {
    if (over) return;
    board.setUser(null);
    if (G.clocks) G.clocks[you] += (CLOCKS[G.tc][1] || 0) * 1000;
    const before = yourBest;
    liveJob?.cancel();
    if (S.settings.coach && before && !board.chess.isGameOver()) {
      const r = await engine('live').analyse(board.fen, { depth: 11 }).promise;
      if (!alive) return;
      const sgn = you === 'w' ? 1 : -1;
      const wB = winPct(sgn * scoreCp(before)), wA = r?.lines[0] ? winPct(sgn * scoreCp(r.lines[0])) : wB;
      if (wB - wA >= 18 && wA < 70) {
        const reply = r.lines[0]?.pv[0];
        let replySan = '';
        if (reply) { const c = new Chess(board.fen); try { replySan = c.move({ from: reply.slice(0, 2), to: reply.slice(2, 4), promotion: reply[4] }).san; } catch (e) { /* */ } }
        coachPending = { mv, replySan, reply, best: before.pv[0], drop: Math.round(wB - wA) };
        sound('bad');
        board.shapes(reply ? [arrow(reply, 'red')] : []);
        render();
        return;
      }
    }
    accept(mv);
  }
  function accept(mv) {
    coachPending = null;
    board.shapes([]);
    G.moves.push(uciOf(mv));
    persist();
    next();
  }

  function takeback() {
    if (over || thinking) return;
    if (coachPending) { board.undo(); coachPending = null; G.coachSaves++; board.shapes([]); persist(); board.setUser(you); analyseYourTurn(); render(); return; }
    // Undo your last move and the bot's reply.
    let n = board.turn === you ? 2 : 1;
    if (G.moves.length < n) return;
    while (n--) { board.undo(); G.moves.pop(); }
    G.takebacks++;
    persist();
    next();
  }
  function hint() {
    if (over || board.turn !== you || coachPending) return;
    G.hints++;
    persist();
    const show = l => l && board.shapes([arrow(l.pv[0], 'green')]);
    if (yourBest) show(yourBest);
    else engine('live').analyse(board.fen, { depth: 12 }).promise.then(r => r && show(r.lines[0]));
  }
  async function resign() {
    if (over) return;
    if (await confirmBox('Resign this game?', 'It counts as a loss at this level.', 'Resign', true)) end('loss', 'resignation', 'You resigned.');
  }
  async function offerDraw() {
    if (over || thinking) return;
    const r = await engine('main').analyse(board.fen, { depth: 12 }).promise;
    const ev = (bot === 'w' ? 1 : -1) * scoreCp(r?.lines[0]);
    if ((Math.abs(ev) < 40 && history().length >= 40) || ev < -150) end('draw', 'agreement', 'The bot accepted your draw offer.');
    else toast('The bot declines the draw and plays on.');
  }

  function checkEnd() {
    const c = board.chess;
    if (c.isCheckmate()) { end(c.turn() === you ? 'loss' : 'win', 'checkmate', c.turn() === you ? 'Checkmate. The bot wins.' : 'Checkmate. You win!'); return true; }
    if (c.isStalemate()) { end('draw', 'stalemate', 'Stalemate.'); return true; }
    if (c.isInsufficientMaterial()) { end('draw', 'insufficient material', 'Draw: neither side can mate.'); return true; }
    if (c.isThreefoldRepetition()) { end('draw', 'repetition', 'Draw by threefold repetition.'); return true; }
    if (c.isDraw()) { end('draw', '50-move rule', 'Draw by the 50-move rule.'); return true; }
    return false;
  }

  function end(res, how, msg) {
    if (over) return;
    over = { res, how, msg };
    clearInterval(tick);
    liveJob?.cancel();
    board.setUser(null);
    board.cancelPremove();
    board.blind(false);
    sound(res === 'win' ? 'win' : res === 'loss' ? 'lose' : 'draw');
    const result = res === 'draw' ? '1/2-1/2' : (res === 'win') === (you === 'w') ? '1-0' : '0-1';
    const sans = board.chess.history();
    const g = {
      id: G.id, src: 'bot', date: G.started, white: you === 'w' ? 'You' : `Tempo level ${G.level}`, black: you === 'b' ? 'You' : `Tempo level ${G.level}`,
      you, level: G.level, result, how, fen0: G.fen0, pre: G.pre || [], sans, tc: G.tc, youWon: res === 'win', youLost: res === 'loss',
      assisted: G.takebacks + G.hints > 0, takebacks: G.takebacks, hints: G.hints, coachSaves: G.coachSaves,
      ...(G.structure ? { structure: G.structure } : {}), ...(G.convert ? { convert: true } : {}),
    };
    S.games.unshift(g);
    // Games from a structure or a won position count there, not toward your record against the level.
    if (G.structure) { const st = S.structures[G.structure] ||= { games: 0, wins: 0 }; st.games++; if (res === 'win') st.wins++; }
    else if (G.convert) { if (res === 'win') S.convert.wins++; }
    else { const rec = S.bot[G.level] ||= { w: 0, d: 0, l: 0 }; rec[res === 'win' ? 'w' : res === 'loss' ? 'l' : 'd']++; }
    S.playing = null;
    bump('games');
    save();
    refreshNav();
    G.done = g;
    render();
  }

  // ----- clocks -----
  if (G.clocks) {
    lastTick = Date.now();
    tick = setInterval(() => {
      if (over) return;
      const now = Date.now(), dt = now - lastTick; lastTick = now;
      const side = board.turn;
      if (G.moves.length < 2 && !(G.fen0 !== START)) { drawClocks(); return; } // the clock starts after both first moves
      G.clocks[side] -= dt;
      if (side === you && G.clocks[side] < 10000 && Math.floor(G.clocks[side] / 1000) !== Math.floor((G.clocks[side] + dt) / 1000)) sound('tick');
      if (G.clocks[side] <= 0) {
        G.clocks[side] = 0;
        const other = side === 'w' ? 'b' : 'w';
        const canMate = board.chess.board().flat().some(p => p && p.color === other && p.type !== 'k');
        if (!canMate) end('draw', 'timeout', 'Time ran out, but the other side cannot mate: draw.');
        else end(side === you ? 'loss' : 'win', 'timeout', side === you ? 'You ran out of time.' : 'The bot ran out of time.');
      }
      drawClocks();
    }, 100);
  }
  function drawClocks() {
    if (!G.clocks) return;
    const top = board.orientation === cgColor(you) ? bot : you;
    const set = (id, c) => { const el = $(id); el.textContent = fmtClock(G.clocks[c]); el.classList.toggle('on', !over && board.turn === c); el.classList.toggle('low', G.clocks[c] < 20000); };
    set('#clock-top', top === bot ? bot : you); set('#clock-bottom', top === bot ? you : bot);
  }

  // ----- drawing the panel -----
  const pcs = (list, color) => list.sort((a, b) => PIECE_ORDER.indexOf(a) - PIECE_ORDER.indexOf(b)).map(t => `<piece class="pc ${{ p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen' }[t]} ${color}"></piece>`).join('');
  function render() {
    if (!alive) return;
    const m = material(board.chess);
    // Pieces you captured show by your name.
    const youCaptured = you === 'w' ? m.lostB : m.lostW, botCaptured = you === 'w' ? m.lostW : m.lostB;
    const adv = you === 'w' ? m.diff : -m.diff;
    $('#cap-bottom').innerHTML = `<span class="cg-wrap caps">${pcs(youCaptured, cgColor(bot))}</span>${adv > 0 ? `<span class="adv">+${adv}</span>` : ''}`;
    $('#cap-top').innerHTML = `<span class="cg-wrap caps">${pcs(botCaptured, cgColor(you))}</span>${adv < 0 ? `<span class="adv">+${-adv}</span>` : ''}`;
    drawClocks();
    const sans = board.chess.history();
    const startTurn = G.fen0.split(' ')[1], startNo = +G.fen0.split(' ')[5] || 1;
    $('#g-moves').innerHTML = moveListHtml(sans, { cur: sans.length - 1, startTurn, startNo });
    const mvEl = $('#g-moves .moves'); if (mvEl) mvEl.scrollTop = mvEl.scrollHeight;
    const msg = $('#g-msg'), btns = $('#g-btns');
    if (over) {
      $('#g-title').textContent = over.res === 'win' ? 'You won' : over.res === 'loss' ? 'You lost' : 'Draw';
      msg.innerHTML = `<div class="st ${over.res === 'win' ? 'good' : over.res === 'loss' ? 'bad' : ''}">${icon(over.res === 'win' ? 'check' : over.res === 'loss' ? 'x' : 'target')}<div><b>${esc(over.msg)}</b><p>${G.done?.assisted ? `With ${[G.takebacks && `${G.takebacks} takeback${G.takebacks > 1 ? 's' : ''}`, G.hints && `${G.hints} hint${G.hints > 1 ? 's' : ''}`].filter(Boolean).join(' and ')}. ` : ''}Reviewing it now is the fastest way to improve.</p></div></div>`;
      btns.innerHTML = `<a class="btn primary" href="#/analysis/game/${G.id}">${icon('analysis')}Review this game</a><button class="btn" data-a="rematch">${icon('repeat')}Rematch</button><a class="btn" href="#/play/new/${G.level}">New game</a>`;
      btns.querySelector('[data-a=rematch]').onclick = rematch;
      return;
    }
    if (coachPending) {
      msg.innerHTML = `<div class="st bad">${icon('hint')}<div><b>Coach: are you sure?</b><p>${esc(coachPending.mv.san)} loses a lot (about ${coachPending.drop}% of your winning chances).${coachPending.replySan ? ` Look at <b>${esc(coachPending.replySan)}</b>, the red arrow.` : ''}</p></div></div>`;
      btns.innerHTML = `<button class="btn primary" data-a="undo">${icon('undo')}Take it back</button><button class="btn" data-a="keep">Play it anyway</button>`;
      btns.querySelector('[data-a=undo]').onclick = takeback;
      btns.querySelector('[data-a=keep]').onclick = () => accept(coachPending.mv);
      return;
    }
    $('#g-title').textContent = thinking ? 'Bot is thinking...' : board.turn === you ? 'Your move' : 'Your game';
    msg.innerHTML = board.chess.inCheck() && board.turn === you ? `<div class="st bad">${icon('x')}<div><b>Check</b></div></div>` : '';
    btns.innerHTML = `<button class="btn" data-a="undo" title="Take back (u)">${icon('undo')}Take back</button>
      <button class="btn" data-a="hint" title="Hint (h)">${icon('hint')}Hint</button>
      <button class="btn" data-a="draw">½ Draw</button>
      <button class="btn danger" data-a="resign">${icon('flag')}Resign</button>`;
    btns.querySelectorAll('[data-a]').forEach(b => b.onclick = { undo: takeback, hint, draw: offerDraw, resign }[b.dataset.a]);
  }
  function rematch() {
    const prev = G;
    S.playing = { ...prev, id: `g${Date.now().toString(36)}`, you: prev.you === 'w' ? 'b' : 'w', moves: [], started: Date.now(), takebacks: 0, hints: 0, coachSaves: 0, done: null,
      clocks: prev.tc !== 'none' ? { w: CLOCKS[prev.tc][0] * 60000, b: CLOCKS[prev.tc][0] * 60000 } : null };
    save();
    dispatchEvent(new HashChangeEvent('hashchange'));
  }

  // The opening name, once known.
  import('../data.js').then(async ({ getOpenings, openingOf }) => {
    const book = await getOpenings();
    const show = () => {
      const c = new Chess(G.fen0); const fens = board.chess.history().map(s => { c.move(s); return c.fen(); });
      const o = openingOf(fens, book);
      const el = $('#g-opening'); if (el) el.textContent = o ? o.name.split(':')[0] : '';
    };
    show();
    const orig = board.onMove;
    board.onMove = mv => { orig(mv); show(); };
    const play = board.play;
    board.play = (m, o) => { const r = play(m, o); show(); return r; };
  });

  const unkey = keys({ f: () => { board.flip(); render(); }, h: hint, u: takeback });
  render();
  next();
  return () => { alive = false; clearInterval(tick); liveJob?.cancel(); unkey(); board.destroy(); if (S.playing) save(); };
}
