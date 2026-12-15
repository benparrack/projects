// My games: everything you played here, plus imports from Lichess, Chess.com or PGN. Stats by colour and opening,
// batch review with Stockfish, and the mistakes that feed your personal puzzles.
import { S, save } from '../store.js';
import { Chess, START } from '../board.js';
import { esc, icon, pct, ago, toast, confirmBox, plural } from '../util.js';
import { getOpenings, openingOf } from '../data.js';
import { classify, accuracy, reviewGame, harvestMistakes } from './analysis.js';

const SRC = { bot: 'Tempo bot', lichess: 'Lichess', chesscom: 'Chess.com', pgn: 'PGN' };

export function importPgn(text, src, extra = {}) {
  const c = new Chess();
  try { c.loadPgn(text.trim()); } catch (e) { return null; }
  const h = c.getHeaders();
  const sans = c.history();
  if (!sans.length) return null;
  const fen0 = h.FEN || START;
  const d = (h.UTCDate || h.Date || '').replace(/\./g, '-');
  const date = Date.parse(`${d}T${h.UTCTime || '12:00:00'}Z`) || Date.now();
  return {
    id: extra.id || `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, src, date,
    white: h.White || 'White', black: h.Black || 'Black', whiteElo: +h.WhiteElo || null, blackElo: +h.BlackElo || null,
    result: h.Result || '*', how: h.Termination || '', fen0, sans, tc: h.TimeControl || '', url: h.Link || h.Site || '', ...extra,
  };
}

function markYou(g, name) {
  if (!name) return g;
  const n = name.toLowerCase();
  g.you = g.white.toLowerCase() === n ? 'w' : g.black.toLowerCase() === n ? 'b' : null;
  if (g.you) {
    g.youWon = (g.result === '1-0' && g.you === 'w') || (g.result === '0-1' && g.you === 'b');
    g.youLost = (g.result === '0-1' && g.you === 'w') || (g.result === '1-0' && g.you === 'b');
  }
  return g;
}

async function fromLichess(user, max) {
  const r = await fetch(`https://lichess.org/api/games/user/${encodeURIComponent(user)}?max=${max}&moves=true&opening=false&clocks=false&evals=false&perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence`, { headers: { Accept: 'application/x-ndjson' } });
  if (r.status === 404) throw new Error(`No Lichess user called ${user}.`);
  if (!r.ok) throw new Error(`Lichess answered ${r.status}. Try again in a minute.`);
  const out = [];
  for (const line of (await r.text()).split('\n').filter(Boolean)) {
    const j = JSON.parse(line);
    if (j.variant !== 'standard' && j.variant !== 'fromPosition') continue;
    const sans = (j.moves || '').split(' ').filter(Boolean);
    if (sans.length < 2) continue;
    const name = p => p.user?.name || (p.aiLevel ? `Stockfish level ${p.aiLevel}` : 'Anonymous');
    const g = {
      id: `li-${j.id}`, src: 'lichess', date: j.createdAt, white: name(j.players.white), black: name(j.players.black),
      whiteElo: j.players.white.rating || null, blackElo: j.players.black.rating || null,
      result: j.winner === 'white' ? '1-0' : j.winner === 'black' ? '0-1' : '1/2-1/2', how: j.status, fen0: j.initialFen || START, sans,
      tc: j.speed, url: `https://lichess.org/${j.id}`,
    };
    try { const c = new Chess(g.fen0); sans.forEach(s => c.move(s)); } catch (e) { continue; }
    out.push(markYou(g, user));
  }
  return out;
}

async function fromChessCom(user, max) {
  const r = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(user.toLowerCase())}/games/archives`);
  if (r.status === 404) throw new Error(`No Chess.com user called ${user}.`);
  if (!r.ok) throw new Error(`Chess.com answered ${r.status}. Try again in a minute.`);
  const months = (await r.json()).archives.reverse();
  const out = [];
  for (const m of months) {
    if (out.length >= max) break;
    const games = (await (await fetch(m)).json()).games.filter(g => g.rules === 'chess' && g.pgn).reverse();
    for (const cg of games) {
      if (out.length >= max) break;
      const g = importPgn(cg.pgn, 'chesscom', { id: `cc-${cg.uuid || cg.end_time}`, tc: cg.time_class, url: cg.url });
      if (g) { g.date = cg.end_time * 1000; out.push(markYou(g, user)); }
    }
  }
  return out;
}

export async function render(root) {
  const book = await getOpenings();
  let filter = 'all', busy = false, batch = null;
  root.className = 'page';

  const draw = () => {
    const games = S.games.filter(g => filter === 'all' || g.src === filter);
    const mine = S.games.filter(g => g.you);
    const wdl = side => { const gs = mine.filter(g => g.you === side); return { n: gs.length, w: gs.filter(g => g.youWon).length, l: gs.filter(g => g.youLost).length }; };
    const W = wdl('w'), B = wdl('b');
    const reviewed = mine.filter(g => g.an);
    const accs = reviewed.map(g => accuracy(classify(g, g.an.evals, book), g.you)).filter(a => a != null);
    const avgAcc = accs.length ? accs.reduce((a, b) => a + b, 0) / accs.length : null;
    // Openings you actually get, with your score in them.
    const byOpening = {};
    for (const g of mine) {
      const c = new Chess(g.fen0); const fens = [];
      for (const s of g.sans.slice(0, 24)) { try { c.move(s); fens.push(c.fen()); } catch (e) { break; } }
      const o = g.fen0 === START ? openingOf(fens, book) : null;
      const k = `${g.you === 'w' ? 'White' : 'Black'} · ${o ? o.name.split(':')[0] : 'Other'}`;
      const x = byOpening[k] ||= { n: 0, pts: 0 };
      x.n++; x.pts += g.youWon ? 1 : g.youLost ? 0 : 0.5;
    }
    const ops = Object.entries(byOpening).sort((a, b) => b[1].n - a[1].n).slice(0, 10);
    // Where your mistakes happen.
    const phase = { opening: 0, middlegame: 0, endgame: 0 };
    for (const g of reviewed) {
      classify(g, g.an.evals, book).forEach((c, i) => {
        if (!c || c.mover !== g.you || !['mistake', 'blunder'].includes(c.cls)) return;
        phase[i < 20 ? 'opening' : (endgameAt(g, i) ? 'endgame' : 'middlegame')]++;
      });
    }
    const pTot = phase.opening + phase.middlegame + phase.endgame;
    const unreviewed = mine.filter(g => !g.an);

    root.innerHTML = `
      <header class="page-head"><div><div class="eyebrow">Your games</div><h1>My games</h1>
        <p class="muted">Games you play here are saved automatically. Import your online games to find your real weaknesses: every reviewed game turns your mistakes into puzzles.</p></div></header>
      <div class="cards cards-2">
        <div class="card"><h3>Import from Lichess</h3><div class="row" style="margin-top:10px"><input type="text" id="li-user" placeholder="Lichess username" value="${esc(S.settings.lichess)}" class="grow">
          <select id="li-n"><option>20</option><option selected>50</option><option>100</option></select><button class="btn primary" id="li-go">${icon('download')}Import</button></div></div>
        <div class="card"><h3>Import from Chess.com</h3><div class="row" style="margin-top:10px"><input type="text" id="cc-user" placeholder="Chess.com username" value="${esc(S.settings.chesscom)}" class="grow">
          <select id="cc-n"><option>20</option><option selected>50</option><option>100</option></select><button class="btn primary" id="cc-go">${icon('download')}Import</button></div></div>
      </div>
      <p class="small faint" style="margin-top:8px">Imports use the sites' public game archives; only the username is sent. Or <a href="#" id="pgn-go" class="good">paste a PGN</a>.</p>
      ${mine.length ? `<section class="section"><div class="stat-tiles">
        <div class="tile"><div class="lbl">As White</div><div class="val">${pct(W.w + (W.n - W.w - W.l) / 2, W.n)}%<small>score</small></div><div class="note">${W.w} W · ${W.n - W.w - W.l} D · ${W.l} L</div></div>
        <div class="tile"><div class="lbl">As Black</div><div class="val">${pct(B.w + (B.n - B.w - B.l) / 2, B.n)}%<small>score</small></div><div class="note">${B.w} W · ${B.n - B.w - B.l} D · ${B.l} L</div></div>
        <div class="tile"><div class="lbl">Average accuracy</div><div class="val">${avgAcc != null ? avgAcc.toFixed(1) : '-'}</div><div class="note">${plural(reviewed.length, 'reviewed game')}</div></div>
        <div class="tile"><div class="lbl">Mistakes to train</div><div class="val">${Object.keys(S.mistakes).length}</div><div class="note"><a href="#/puzzles/mine" class="good">Train them</a></div></div>
      </div></section>
      <div class="cards cards-2 section">
        <div class="card"><h3>Your openings</h3><p class="small muted" style="margin:4px 0 12px">Most played, with your score.</p>
          ${ops.length ? `<div class="bars">${ops.map(([k, v]) => `<div class="bar-row"><span class="bar-label" title="${esc(k)}">${esc(k)}</span><span class="bar"><i style="width:${pct(v.pts, v.n)}%;background:${v.pts / v.n >= .55 ? 'var(--good)' : v.pts / v.n < .45 ? 'var(--bad)' : 'var(--warn)'}"></i></span><span class="bar-note">${pct(v.pts, v.n)}% · ${v.n}</span></div>`).join('')}</div>` : '<p class="empty">No games yet.</p>'}
        </div>
        <div class="card"><h3>Where you go wrong</h3><p class="small muted" style="margin:4px 0 12px">Your mistakes and blunders by game phase, in reviewed games.</p>
          ${pTot ? `<div class="bars">${Object.entries(phase).map(([k, v]) => `<a class="bar-row" href="${k === 'opening' ? '#/openings' : k === 'endgame' ? '#/endgames' : '#/puzzles/theme/middlegame'}"><span class="bar-label">${k[0].toUpperCase() + k.slice(1)}</span><span class="bar"><i style="width:${pct(v, pTot)}%;background:var(--bad)"></i></span><span class="bar-note">${v}</span></a>`).join('')}</div>
            <p class="small muted" style="margin-top:12px">${adviceFor(phase)}</p>` : '<p class="empty">Review some games to see this.</p>'}
        </div>
      </div>` : ''}
      <section class="section"><div class="section-head"><h2>Games</h2>
        <div class="row">${unreviewed.length ? `<button class="btn small" id="batch">${icon('analysis')}${batch ? `Reviewing ${batch.done + 1} of ${batch.total}...` : `Review ${plural(unreviewed.length, 'game')}`}</button>` : ''}
        <div class="seg" id="flt">${['all', 'bot', 'lichess', 'chesscom', 'pgn'].map(k => `<button data-v="${k}" class="${filter === k ? 'on' : ''}">${k === 'all' ? 'All' : SRC[k]}</button>`).join('')}</div></div></div>
        ${games.length ? `<div class="list">${games.slice(0, 300).map(g => {
          const r = g.you ? (g.youWon ? 'win' : g.youLost ? 'loss' : 'draw') : 'draw';
          const acc = g.an && g.you ? accuracy(classify(g, g.an.evals, book), g.you) : null;
          const opp = g.you === 'w' ? g.black : g.you === 'b' ? g.white : null;
          const oppElo = g.you === 'w' ? g.blackElo : g.whiteElo;
          return `<a class="list-row" href="#/analysis/game/${g.id}"><span class="res ${r}">${g.you ? (r === 'win' ? 'W' : r === 'loss' ? 'L' : 'D') : g.result === '1/2-1/2' ? '½' : g.result}</span>
            <div class="grow"><div class="title">${opp ? `vs ${esc(opp)}${oppElo ? ` <span class="faint">(${oppElo})</span>` : ''}` : `${esc(g.white)} vs ${esc(g.black)}`}</div>
            <div class="meta">${SRC[g.src]}${g.tc ? ` · ${esc(g.tc)}` : ''} · ${Math.ceil(g.sans.length / 2)} moves${g.how ? ` · ${esc(g.how)}` : ''} · ${ago(g.date)}</div></div>
            ${acc != null ? `<span class="tag acc">${acc.toFixed(0)}% accuracy</span>` : g.an ? '<span class="tag">reviewed</span>' : ''}
            ${g.you ? `<span class="tag ${g.you}">${g.you === 'w' ? 'White' : 'Black'}</span>` : ''}
            <button class="btn icon ghost del" data-id="${g.id}" title="Delete game">${icon('trash')}</button></a>`;
        }).join('')}</div>` : '<p class="empty">No games here yet. Play the bot or import your online games.</p>'}
      </section>`;

    const $ = s => root.querySelector(s);
    $('#li-go').onclick = () => doImport('lichess', $('#li-user').value.trim(), +$('#li-n').value);
    $('#cc-go').onclick = () => doImport('chesscom', $('#cc-user').value.trim(), +$('#cc-n').value);
    $('#pgn-go').onclick = e => { e.preventDefault(); import('../util.js').then(({ dialog }) => dialog(`<h3>Paste a PGN</h3><p class="small muted">One game. It is saved here so you can review it.</p><textarea id="pg"></textarea>
      <label class="field">Your name in this game (optional, so mistakes count as yours)<input type="text" id="pg-me" value="${esc(S.settings.lichess || S.settings.chesscom || '')}"></label>
      <div class="row end gap"><button class="btn" data-close="">Cancel</button><button class="btn primary" id="pg-go">Add game</button></div>`, (m, close) => {
      m.querySelector('#pg-go').onclick = () => {
        const g = importPgn(m.querySelector('#pg').value, 'pgn');
        if (!g) { toast('Could not read that PGN.'); return; }
        markYou(g, m.querySelector('#pg-me').value.trim());
        S.games.unshift(g); save(); close(g.id);
      };
    })).then(id => { if (id) location.hash = `#/analysis/game/${id}`; }); };
    root.querySelectorAll('#flt button').forEach(x => x.onclick = () => { filter = x.dataset.v; draw(); });
    root.querySelectorAll('.del').forEach(x => x.onclick = async e => {
      e.preventDefault(); e.stopPropagation();
      if (!await confirmBox('Delete this game?', 'Its review and any mistakes taken from it are deleted too.', 'Delete', true)) return;
      S.games = S.games.filter(g => g.id !== x.dataset.id);
      for (const k of Object.keys(S.mistakes)) if (S.mistakes[k].gameId === x.dataset.id) delete S.mistakes[k];
      save(); draw();
    });
    $('#batch') && ($('#batch').onclick = () => batch ? (batch.stop = true) : runBatch());
  };

  async function doImport(src, user, n) {
    if (busy) return;
    if (!user) { toast('Enter your username first.'); return; }
    busy = true;
    toast(`Importing from ${SRC[src]}...`, 10000);
    try {
      const got = src === 'lichess' ? await fromLichess(user, n) : await fromChessCom(user, n);
      S.settings[src] = user;
      const have = new Set(S.games.map(g => g.id));
      const fresh = got.filter(g => !have.has(g.id));
      S.games.push(...fresh);
      S.games.sort((a, b) => b.date - a.date);
      save();
      toast(fresh.length ? `${plural(fresh.length, 'new game')} imported${got.some(g => !g.you) ? '' : ''}.` : 'No new games.');
    } catch (e) { toast(e.message || 'Import failed. Check the username and your connection.', 5000); }
    busy = false;
    draw();
  }

  async function runBatch() {
    const todo = S.games.filter(g => g.you && !g.an);
    batch = { total: todo.length, done: 0, stop: false };
    draw();
    let added = 0;
    for (const g of todo) {
      if (batch.stop || !root.isConnected) break;
      // Quicker than a single review: depth 11 is enough to find real mistakes.
      const ev = await reviewGame(g, { depth: Math.min(11, S.settings.reviewDepth), cancelled: () => batch.stop || !root.isConnected });
      if (!ev) break;
      added += harvestMistakes(g, classify(g, ev, book));
      batch.done++;
      save();
      if (root.isConnected) draw();
    }
    batch = null;
    if (added) toast(`${plural(added, 'mistake')} added to your training.`);
    if (root.isConnected) draw();
  }

  draw();
  return () => { if (batch) batch.stop = true; };
}

function endgameAt(g, ply) {
  const c = new Chess(g.fen0);
  for (const s of g.sans.slice(0, ply)) { try { c.move(s); } catch (e) { break; } }
  const pieces = c.board().flat().filter(p => p && p.type !== 'k' && p.type !== 'p');
  return pieces.length <= 4 || !pieces.some(p => p.type === 'q') && pieces.length <= 6;
}

function adviceFor(p) {
  const [top] = Object.entries(p).sort((a, b) => b[1] - a[1]);
  if (top[0] === 'opening') return 'Most of your errors come early. Learn the ideas of your openings and drill your lines in Openings.';
  if (top[0] === 'endgame') return 'Endgames cost you the most. The Endgames course has the positions that matter.';
  return 'Middlegame tactics cost you the most. Daily puzzles and the blunder check (Tips) will help most.';
}
