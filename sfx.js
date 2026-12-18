// ==========================================================================
// UI SFX — tiny synthesized WebAudio cues under the existing Sound toggle
// ==========================================================================
// Lazily creates one AudioContext on the first real gesture and stays silent
// whenever the Sound toggle is muted (or unavailable). Never touches the
// background-music element or window.__audioProbe. Every call is wrapped so a
// blocked/unsupported AudioContext can never throw into the app.

let ctx = null;
let master = null;

function isMuted() {
  const toggle = document.getElementById('sound-toggle');
  if (!toggle) return false;
  return toggle.classList.contains('is-muted') || toggle.getAttribute('aria-pressed') === 'false';
}

function ensureContext() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(ctx.destination);
  return ctx;
}

function tone(c, { freq, to, dur = 0.08, type = 'sine', gain = 0.035, delay = 0 }) {
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

const CUES = {
  open: (c) => tone(c, { freq: 392, to: 587, dur: 0.09, gain: 0.03 }),
  close: (c) => tone(c, { freq: 587, to: 392, dur: 0.07, gain: 0.026 }),
  select: (c) => {
    tone(c, { freq: 523, to: 784, dur: 0.085, gain: 0.032 });
    tone(c, { freq: 784, dur: 0.07, gain: 0.016, delay: 0.06 });
  },
  nav: (c) => tone(c, { freq: 660, to: 880, dur: 0.06, gain: 0.026 }),
  tap: (c) => tone(c, { freq: 540, to: 640, dur: 0.045, type: 'triangle', gain: 0.02 }),
  tick: (c) => tone(c, { freq: 340, to: 400, dur: 0.04, gain: 0.018 }),
  copied: (c) => {
    tone(c, { freq: 659.25, dur: 0.09, gain: 0.03 });
    tone(c, { freq: 987.77, dur: 0.12, gain: 0.028, delay: 0.07 });
  },
  discover: (c) => {
    tone(c, { freq: 523.25, dur: 0.08, gain: 0.028 });
    tone(c, { freq: 659.25, dur: 0.08, gain: 0.026, delay: 0.055 });
    tone(c, { freq: 783.99, dur: 0.11, gain: 0.024, delay: 0.11 });
  },
  tour: (c) => {
    tone(c, { freq: 440, dur: 0.08, gain: 0.026 });
    tone(c, { freq: 554.37, dur: 0.08, gain: 0.026, delay: 0.06 });
    tone(c, { freq: 659.25, dur: 0.12, gain: 0.026, delay: 0.12 });
  },
  rewind: (c) => tone(c, { freq: 523, to: 220, dur: 0.24, type: 'triangle', gain: 0.028 }),
  on: (c) => tone(c, { freq: 523.25, to: 659.25, dur: 0.07, gain: 0.024 }),
};

export function playSfx(kind) {
  try {
    if (isMuted()) return;
    const cue = CUES[kind];
    if (!cue) return;
    const c = ensureContext();
    if (!c) return;
    if (c.state === 'suspended') {
      c.resume().catch(() => {});
    }
    cue(c);
  } catch (err) {
    // Audio is a progressive enhancement — never surface a failure.
  }
}

export function initSfx() {
  try {
    document.addEventListener('click', (event) => {
      const target = event.target && event.target.closest ? event.target.closest(
        '#sound-toggle, #hero-tour, #hero-resume, .nav-item-pill, #copy-email-button, .kp-cite, #xmit-replay, .reel-arrow, .reel-dot, .filter-chip, .action-toggle-pill, .reader-btn'
      ) : null;
      if (!target) return;
      if (target.id === 'sound-toggle') playSfx('on');
      else if (target.id === 'hero-tour') playSfx('tour');
      else if (target.id === 'copy-email-button' || target.classList.contains('kp-cite')) playSfx('copied');
      else if (target.id === 'xmit-replay') playSfx('rewind');
      else if (target.classList.contains('nav-item-pill')) playSfx('nav');
      else if (target.classList.contains('reel-arrow') || target.classList.contains('reel-dot')) playSfx('tick');
      else if (target.classList.contains('filter-chip') || target.classList.contains('action-toggle-pill')) playSfx('tap');
      else playSfx('tap');
    }, true);
  } catch (err) {
    // no-op
  }
}
