// ==========================================================================
// PROJECTIONIST TIMELINE — the bottom scrub pill becomes a real slider
// ==========================================================================
// Pointer drag/click scrubs the film immediately (cancelling any auto-tour),
// keyboard supports single-frame stepping (arrows), coarse jumps (PageUp/Down)
// and Home/End. ARIA value text is kept in sync from the tick loop.

export function initTimeline({ pill, seekToProgress, cancelTour, totalFrames = 472 }) {
  if (!pill) return { update() {} };
  const track = pill.querySelector('.telemetry-bar-track');
  let current = 0;
  let dragging = false;
  let activePointer = null;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const frameStep = 1 / Math.max(1, totalFrames - 1);

  let lastNow = null;
  let lastText = '';
  let lastPct = null;

  function paint(p, phaseName, frameIndex) {
    const pct = Math.round(p * 100);
    if (pct !== lastPct) {
      lastPct = pct;
      pill.setAttribute('aria-valuenow', String(pct));
      pill.style.setProperty('--scrub-p', (p * 100).toFixed(2) + '%');
    }
    if (typeof phaseName === 'string') {
      const frame = Math.round((typeof frameIndex === 'number' ? frameIndex : p * (totalFrames - 1)) + 1);
      const text = `${phaseName} — frame ${frame} of ${totalFrames}`;
      if (text !== lastText) {
        lastText = text;
        pill.setAttribute('aria-valuetext', text);
      }
    }
  }

  function seek(p) {
    current = clamp01(p);
    cancelTour();
    seekToProgress(current, { immediate: true });
    paint(current);
  }

  function seekFromEvent(e) {
    if (!track) return;
    const r = track.getBoundingClientRect();
    if (!r.width) return;
    seek((e.clientX - r.left) / r.width);
  }

  pill.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    activePointer = e.pointerId;
    try { pill.setPointerCapture(e.pointerId); } catch (err) { /* fine */ }
    try { pill.focus({ preventScroll: true }); } catch (err) { pill.focus(); }
    seekFromEvent(e);
    e.preventDefault();
  });

  pill.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== activePointer) return;
    seekFromEvent(e);
    e.preventDefault();
  });

  function endDrag(e) {
    if (!dragging) return;
    if (e && e.pointerId !== undefined && e.pointerId !== activePointer) return;
    dragging = false;
    activePointer = null;
    try { pill.releasePointerCapture(e.pointerId); } catch (err) { /* fine */ }
  }
  pill.addEventListener('pointerup', endDrag);
  pill.addEventListener('pointercancel', endDrag);
  pill.addEventListener('lostpointercapture', () => { dragging = false; activePointer = null; });

  pill.addEventListener('keydown', (e) => {
    let next = null;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        next = current + (e.shiftKey ? frameStep * 10 : frameStep);
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        next = current - (e.shiftKey ? frameStep * 10 : frameStep);
        break;
      case 'PageUp':
        next = current + 0.1;
        break;
      case 'PageDown':
        next = current - 0.1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    e.stopPropagation();
    seek(next);
  });

  paint(0, 'Prologue', 0);

  window.__timelineProbe = () => ({
    current,
    dragging,
    valueNow: pill.getAttribute('aria-valuenow'),
    valueText: pill.getAttribute('aria-valuetext'),
  });

  return {
    update(progress, phaseName, frameIndex) {
      current = progress;
      paint(progress, phaseName, frameIndex);
    },
  };
}
