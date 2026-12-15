// Board sounds, synthesised with Web Audio: a short wooden knock for moves, brighter for captures, chimes for results.
import { S } from './store.js';

let ctx = null, noise = null;
function ac() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    noise = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function out(c, vol) {
  const g = c.createGain();
  g.gain.value = vol * (S?.settings.volume ?? 0.7);
  g.connect(c.destination);
  return g;
}

// A wooden knock: a filtered noise click plus a short low body resonance.
function knock(t, { f = 1700, body = 150, vol = 0.55, len = 0.06 } = {}) {
  const c = ac(), o = out(c, vol);
  const n = c.createBufferSource(); n.buffer = noise;
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 1.4;
  const ng = c.createGain(); ng.gain.setValueAtTime(1, t); ng.gain.exponentialRampToValueAtTime(0.001, t + len);
  n.connect(bp).connect(ng).connect(o); n.start(t); n.stop(t + len + 0.02);
  const s = c.createOscillator(); s.type = 'sine';
  s.frequency.setValueAtTime(body * 1.6, t); s.frequency.exponentialRampToValueAtTime(body, t + 0.03);
  const sg = c.createGain(); sg.gain.setValueAtTime(0.7, t); sg.gain.exponentialRampToValueAtTime(0.001, t + len * 1.6);
  s.connect(sg).connect(o); s.start(t); s.stop(t + len * 2);
}

function tone(t, freq, { len = 0.18, vol = 0.18, type = 'triangle' } = {}) {
  const c = ac(), o = out(c, vol);
  const s = c.createOscillator(); s.type = type; s.frequency.value = freq;
  const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1, t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  s.connect(g).connect(o); s.start(t); s.stop(t + len + 0.02);
}

export function sound(kind) {
  if (!S?.settings.sound) return;
  if (!ctx && navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // browsers block audio before the first click
  try {
    const t = ac().currentTime + 0.005;
    switch (kind) {
      case 'move': knock(t); break;
      case 'capture': knock(t, { f: 1150, body: 115, vol: 0.75, len: 0.08 }); knock(t + 0.035, { f: 2300, body: 180, vol: 0.3, len: 0.04 }); break;
      case 'castle': knock(t); knock(t + 0.09, { f: 1900, vol: 0.45 }); break;
      case 'check': knock(t, { f: 1500, vol: 0.6 }); tone(t + 0.02, 988, { len: 0.16, vol: 0.09, type: 'sine' }); break;
      case 'promote': knock(t); tone(t + 0.03, 784, { len: 0.12, vol: 0.1 }); tone(t + 0.1, 1175, { len: 0.18, vol: 0.1 }); break;
      case 'good': tone(t, 659, { len: 0.16 }); tone(t + 0.09, 988, { len: 0.28 }); break;
      case 'bad': tone(t, 220, { len: 0.22, vol: 0.16, type: 'square' }); tone(t + 0.07, 196, { len: 0.26, vol: 0.12, type: 'square' }); break;
      case 'win': [523, 659, 784, 1047].forEach((f, i) => tone(t + i * 0.09, f, { len: 0.35, vol: 0.13 })); break;
      case 'lose': [392, 330, 262].forEach((f, i) => tone(t + i * 0.12, f, { len: 0.35, vol: 0.12 })); break;
      case 'draw': tone(t, 523, { len: 0.3, vol: 0.12 }); tone(t + 0.14, 523, { len: 0.3, vol: 0.12 }); break;
      case 'tick': tone(t, 1800, { len: 0.04, vol: 0.05, type: 'sine' }); break;
      case 'click': knock(t, { f: 2600, body: 300, vol: 0.2, len: 0.03 }); break;
    }
  } catch (e) { /* no audio device */ }
}

// The right sound for a chess.js move.
export function moveSound(mv, inCheck) {
  if (inCheck) return sound('check');
  if (mv.flags.includes('p')) return sound('promote');
  if (mv.flags.includes('k') || mv.flags.includes('q')) return sound('castle');
  if (mv.captured) return sound('capture');
  sound('move');
}
