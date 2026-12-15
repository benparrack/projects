// Settings: look and feel, training defaults, and your data (backup, restore, reset).
import { S, save, replaceState, defaults } from '../store.js';
import { BOARDS, createBoard } from '../board.js';
import { esc, icon, toast, download, confirmBox } from '../util.js';
import { applySettings } from '../app.js';
import { sound } from '../sound.js';

export function render(root) {
  const st = S.settings;
  root.className = 'page';
  const draw = () => {
    root.innerHTML = `<header class="page-head"><div><div class="eyebrow">Tempo</div><h1>Settings</h1></div></header>
    <div class="lesson-grid"><div class="card"><div class="set-grid">
      <label>Theme</label><div class="seg" id="theme">${[['dark', 'Dark'], ['light', 'Light']].map(([k, l]) => `<button data-v="${k}" class="${st.theme === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <label>Board</label><div class="swatches">${Object.entries(BOARDS).map(([k, [l, d]]) => `<button class="swatch ${st.board === k ? 'on' : ''}" data-b="${k}" title="${k}"><i style="background:${l}"></i><i style="background:${d}"></i><i style="background:${d}"></i><i style="background:${l}"></i></button>`).join('')}</div>
      <label>Coordinates on the board</label><label class="check"><input type="checkbox" id="coords" ${st.coords ? 'checked' : ''}> Show</label>
      <label>Piece animation</label><div class="seg" id="anim">${[[0, 'Off'], [150, 'Fast'], [220, 'Normal'], [320, 'Slow']].map(([k, l]) => `<button data-v="${k}" class="${st.anim === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <label>Sounds</label><div class="row"><label class="check"><input type="checkbox" id="sound" ${st.sound ? 'checked' : ''}> On</label><input type="range" min="0" max="1" step="0.05" value="${st.volume}" id="vol" style="width:160px"><button class="btn small" id="test">${icon('sound')}Test</button></div>
      <label>Promotion</label><label class="check"><input type="checkbox" id="autoQueen" ${st.autoQueen ? 'checked' : ''}> Always promote to a queen (no picker)</label>
      <label>Coach in games</label><label class="check"><input type="checkbox" id="coach" ${st.coach ? 'checked' : ''}> Warn me before a mistake against the bot</label>
      <label>Hints in puzzles</label><label class="check"><input type="checkbox" id="hints" ${st.hints ? 'checked' : ''}> Show the Hint button</label>
      <label>Daily puzzle goal</label><input type="number" id="dailyPuzzles" min="1" max="200" value="${st.dailyPuzzles}" style="width:100px">
      <label>Blindfold look time</label><div class="row"><input type="number" id="blindPeek" min="2" max="30" value="${st.blindPeek}" style="width:100px"><span class="muted small">seconds before the pieces vanish</span></div>
      <label>Review depth</label><div class="row"><input type="range" min="10" max="18" value="${st.reviewDepth}" id="reviewDepth" style="width:160px"><span class="muted small" id="rd-l">${st.reviewDepth}: ${st.reviewDepth <= 11 ? 'quick' : st.reviewDepth <= 14 ? 'balanced' : 'thorough, slower'}</span></div>
      <label>Lichess username</label><input type="text" id="lichess" value="${esc(st.lichess)}" placeholder="for importing your games">
      <label>Chess.com username</label><input type="text" id="chesscom" value="${esc(st.chesscom)}" placeholder="for importing your games">
    </div></div>
    <aside class="lesson-board"><div id="set-prev" class="board-prev"></div>
      <div class="card"><h3>Your data</h3><p class="small muted" style="margin:6px 0 12px">Saved on this computer in ~/.local/share/tempo, with a daily backup for 30 days.</p>
        <div class="btn-row"><button class="btn" id="exp">${icon('download')}Export backup</button><button class="btn" id="imp">${icon('upload')}Restore backup</button><button class="btn danger" id="reset">${icon('trash')}Reset everything</button></div>
        <input type="file" id="file" accept="application/json" hidden></div>
      <div class="card small muted"><h3>Credits</h3><p style="margin-top:6px">Engine: Stockfish 19 (GPLv3) via stockfish.js. Board: chessground (GPLv3). Rules: chess.js (BSD). Puzzles and opening names: the Lichess databases (CC0). Pieces: cburnett (CC BY-SA 3.0).</p></div>
    </aside></div>`;
    const $ = s => root.querySelector(s);
    const prev = createBoard($('#set-prev'), { fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', user: 'both' });
    prev.shapes([{ orig: 'f3', dest: 'g5', brush: 'green' }]);
    const set = (k, v, redraw = false) => { st[k] = v; save(); applySettings(); if (redraw) { prev.destroy(); draw(); } };
    root.querySelectorAll('#theme button').forEach(b => b.onclick = () => set('theme', b.dataset.v, true));
    root.querySelectorAll('[data-b]').forEach(b => b.onclick = () => set('board', b.dataset.b, true));
    root.querySelectorAll('#anim button').forEach(b => b.onclick = () => set('anim', +b.dataset.v, true));
    for (const k of ['coords', 'sound', 'autoQueen', 'coach', 'hints']) $(`#${k}`).onchange = e => set(k, e.target.checked, k === 'coords');
    $('#vol').oninput = e => { st.volume = +e.target.value; save(); };
    $('#vol').onchange = () => sound('capture');
    $('#test').onclick = () => { sound('move'); setTimeout(() => sound('capture'), 250); setTimeout(() => sound('check'), 500); setTimeout(() => sound('good'), 800); };
    for (const k of ['dailyPuzzles', 'blindPeek']) $(`#${k}`).onchange = e => { const v = Math.max(+e.target.min, Math.min(+e.target.max, Math.round(+e.target.value) || +e.target.min)); e.target.value = v; set(k, v); };
    $('#reviewDepth').oninput = e => { st.reviewDepth = +e.target.value; $('#rd-l').textContent = `${st.reviewDepth}: ${st.reviewDepth <= 11 ? 'quick' : st.reviewDepth <= 14 ? 'balanced' : 'thorough, slower'}`; save(); };
    for (const k of ['lichess', 'chesscom']) $(`#${k}`).onchange = e => set(k, e.target.value.trim());
    $('#exp').onclick = () => download(`tempo-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(S, null, 1));
    $('#imp').onclick = () => $('#file').click();
    $('#file').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!data || typeof data !== 'object' || !data.puzzle || !data.settings) throw new Error('not a Tempo backup');
        if (!await confirmBox('Restore this backup?', 'It replaces everything Tempo has saved now.', 'Restore', true)) return;
        replaceState({ ...data, rev: S.rev });
        applySettings(); toast('Backup restored'); prev.destroy(); draw();
      } catch (err) { toast(`Could not restore: ${err.message}`); }
    };
    $('#reset').onclick = async () => {
      if (!await confirmBox('Reset everything?', 'Your ratings, games, repertoire progress and history are deleted. Export a backup first if you might want them.', 'Reset', true)) return;
      replaceState({ ...defaults(), rev: S.rev });
      applySettings(); toast('Everything reset'); prev.destroy(); draw();
    };
    cleanup = () => prev.destroy();
  };
  let cleanup = () => {};
  draw();
  return () => cleanup();
}
