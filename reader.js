// ==========================================================================
// READER'S CUT — accessible static / print version of the portfolio
// ==========================================================================
// Toggling html.reader-mode hides the film chrome and reveals the expanded
// static #fallback-content section (the same content used for no-JS and boot
// failures). Supports ?reader=1 deep links and Esc to exit. Exiting after a
// boot directly into reader mode starts the film lazily.

export function initReader({ lenis, onEnter, onExit } = {}) {
  const root = document.documentElement;
  let active = false;

  function setReader(on, { updateUrl = true } = {}) {
    on = Boolean(on);
    if (on === active) return;
    active = on;
    root.classList.toggle('reader-mode', on);
    document.body.classList.toggle('reader-mode', on);

    if (updateUrl && window.history && typeof history.replaceState === 'function') {
      try {
        const url = new URL(window.location.href);
        if (on) url.searchParams.set('reader', '1');
        else url.searchParams.delete('reader');
        history.replaceState(null, '', url.pathname + (url.search || '') + (url.hash || ''));
      } catch (err) { /* file:// or restricted history — ignore */ }
    }

    if (on) {
      document.dispatchEvent(new CustomEvent('pb:cancel-tour'));
      const loader = document.getElementById('loader');
      if (loader) loader.classList.add('hidden');
      const toTop = () => {
        // Native reset first, then Lenis (force bypasses stop), then native
        // again in case Lenis clamped against the old film document height.
        try { window.scrollTo(0, 0); } catch (err) { /* fine */ }
        if (lenis && typeof lenis.scrollTo === 'function') {
          try { lenis.scrollTo(0, { immediate: true, force: true }); } catch (err) { /* fine */ }
        }
        try { window.scrollTo(0, 0); } catch (err) { /* fine */ }
      };
      if (lenis && typeof lenis.resize === 'function') {
        try { lenis.resize(); } catch (err) { /* fine */ }
      }
      if (lenis && typeof lenis.stop === 'function') {
        try { lenis.stop(); } catch (err) { /* fine */ }
      }
      toTop();
      // The static document can finish laying out a frame later; pin it top.
      requestAnimationFrame(toTop);
      if (typeof onEnter === 'function') onEnter();
      requestAnimationFrame(() => {
        const title = document.getElementById('fallback-title');
        if (title) {
          title.setAttribute('tabindex', '-1');
          try { title.focus({ preventScroll: true }); } catch (err) { /* fine */ }
        }
      });
    } else {
      if (typeof onExit === 'function') onExit();
      if (lenis && typeof lenis.start === 'function') {
        try { lenis.start(); } catch (err) { /* fine */ }
      }
      if (lenis && typeof lenis.resize === 'function') {
        try { lenis.resize(); } catch (err) { /* fine */ }
      }
      // Land the returning visitor at the film's opening frame.
      try { window.scrollTo(0, 0); } catch (err) { /* fine */ }
      if (lenis && typeof lenis.scrollTo === 'function') {
        try { lenis.scrollTo(0, { immediate: true, force: true }); } catch (err) { /* fine */ }
      }
      try { window.scrollTo(0, 0); } catch (err) { /* fine */ }
    }
  }

  document.querySelectorAll('#reader-exit, #reader-exit-bottom').forEach((btn) => {
    btn.addEventListener('click', () => setReader(false));
  });
  document.getElementById('reader-print')?.addEventListener('click', () => {
    try { window.print(); } catch (err) { /* fine */ }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !active) return;
    const palette = document.getElementById('command-palette');
    if (palette && palette.open) return;
    setReader(false);
  });

  // Deep link: ?reader=1 boots straight into the static version.
  let bootedInReader = false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('reader') === '1') {
      bootedInReader = true;
      setReader(true, { updateUrl: false });
    }
  } catch (err) { /* ignore */ }

  return {
    isActive: () => active,
    enteredAtBoot: () => bootedInReader,
    enter: () => setReader(true),
    exit: () => setReader(false),
    toggle: () => setReader(!active),
  };
}
