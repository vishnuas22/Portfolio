// ==========================================================================
// COMMAND PALETTE — ⌘K / Ctrl+K native modal dialog
// ==========================================================================
// Navigates acts and reel scenes, toggles sound/tour, enters the Reader's cut,
// copies the email, opens the résumé, and replays the journey. Fully keyboard
// operable: type to filter, ↑/↓ to pick, ↵ to run, Esc to close; focus returns
// to the trigger on close (native <dialog> behavior).

import { playSfx } from './sfx.js';

export function initCommandPalette({ acts = [], projects = [], email = '', actions, getState }) {
  const dialog = document.getElementById('command-palette');
  const input = document.getElementById('palette-input');
  const list = document.getElementById('palette-list');
  const empty = document.getElementById('palette-empty');
  const statusEl = document.getElementById('palette-status');
  const trigger = document.getElementById('palette-trigger');
  if (!dialog || !input || !list) return { open() {}, close() {}, isOpen: () => false };

  const state = () => (typeof getState === 'function' ? getState() : {});

  const actionItems = [
    {
      group: 'Action',
      get label() { return state().muted ? 'Turn sound on' : 'Turn sound off'; },
      hint: 'Audio',
      keywords: 'mute unmute sound music audio toggle',
      run: () => actions.toggleSound(),
    },
    {
      group: 'Action',
      get label() { return state().touring ? 'Stop auto tour' : 'Start auto tour'; },
      get hint() { return state().reducedMotion ? 'Reduced motion' : 'Guided scroll'; },
      get disabled() { return Boolean(state().reducedMotion); },
      keywords: 'tour autoplay guided film scroll start stop',
      run: () => actions.toggleTour(),
    },
    {
      group: 'Action',
      get label() { return state().readerActive ? 'Exit Reader’s cut' : 'Open Reader’s cut'; },
      hint: 'Static version',
      keywords: 'reader static accessible print no js cv resume text',
      run: () => actions.toggleReader(),
    },
    {
      group: 'Action',
      label: 'Copy email address',
      hint: email,
      keywords: 'mail contact copy clipboard email handshake',
      run: () => actions.copyEmail(),
    },
    {
      group: 'Action',
      label: 'Résumé (PDF)',
      get hint() { return state().resumePending ? 'Coming soon' : 'Download'; },
      keywords: 'resume cv pdf download',
      run: () => actions.openResume(),
    },
    {
      group: 'Action',
      label: 'Replay journey',
      hint: 'Rewind to frame 1',
      keywords: 'replay rewind restart beginning top',
      run: () => actions.replay(),
    },
  ];

  const navigateItems = [
    ...acts.map((a) => ({
      group: 'Act',
      label: a.label,
      hint: a.hint || '',
      keywords: `act section ${a.label} ${a.keywords || ''}`,
      run: () => actions.goToProgress(a.target),
    })),
    ...projects.map((p) => ({
      group: 'Project',
      label: p.label,
      hint: p.hint || '',
      keywords: `project reel work scene ${p.label} ${p.keywords || ''}`,
      run: () => actions.goToProgress(p.target),
    })),
  ];

  const allItems = () => [...navigateItems, ...actionItems];

  let filtered = [];
  let activeIndex = 0;
  let lastFocus = null;

  function normalize(s) {
    return String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  }

  function buildItemButton(item, index) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'palette-item';
    if (item.disabled) btn.disabled = true;

    const group = document.createElement('span');
    group.className = 'palette-item-group';
    group.textContent = item.group;
    const label = document.createElement('span');
    label.className = 'palette-item-label';
    label.textContent = item.label;
    const hint = document.createElement('span');
    hint.className = 'palette-item-hint';
    hint.textContent = typeof item.hint === 'function' ? item.hint() : (item.hint || '');

    btn.append(group, label, hint);
    btn.addEventListener('click', () => execute(item));
    btn.addEventListener('pointermove', () => {
      if (activeIndex !== index) {
        activeIndex = index;
        paintActive();
      }
    });
    li.appendChild(btn);
    return li;
  }

  function paintActive() {
    const buttons = [...list.querySelectorAll('.palette-item')];
    buttons.forEach((b, i) => {
      const on = i === activeIndex;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    if (buttons[activeIndex] && typeof buttons[activeIndex].scrollIntoView === 'function') {
      buttons[activeIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  function scoreItem(item, tokens, q) {
    const label = normalize(item.label);
    const rawHint = typeof item.hint === 'function' ? item.hint() : (item.hint || '');
    const hint = normalize(rawHint);
    const group = normalize(item.group);
    const keywords = normalize(item.keywords || '');
    let score = 0;
    if (label === q) score += 1200;
    else if (label.startsWith(q)) score += 520;
    else if (label.includes(q)) score += 260;
    let labelHits = 0;
    tokens.forEach((t) => {
      if (label.includes(t)) { score += 90; labelHits += 1; }
    });
    if (labelHits === tokens.length) score += 220;
    tokens.forEach((t) => {
      if (hint.includes(t)) score += 16;
      if (group.includes(t)) score += 12;
      if (keywords.includes(t)) score += 6;
    });
    return score;
  }

  function render() {
    const q = normalize(input.value).trim();
    const tokens = q.split(/\s+/).filter(Boolean);
    const candidates = [];
    allItems().forEach((item, order) => {
      if (!tokens.length) {
        candidates.push({ item, order, score: 0 });
        return;
      }
      const hay = normalize(`${item.group} ${item.label} ${typeof item.hint === 'function' ? item.hint() : (item.hint || '')} ${item.keywords || ''}`);
      if (!tokens.every((t) => hay.includes(t))) return;
      candidates.push({ item, order, score: scoreItem(item, tokens, q) });
    });
    candidates.sort((a, b) => (b.score - a.score) || (a.order - b.order));
    filtered = candidates.map((c) => c.item);
    list.textContent = '';
    filtered.forEach((item, i) => list.appendChild(buildItemButton(item, i)));
    activeIndex = filtered.length ? Math.max(0, filtered.findIndex((it) => !it.disabled)) : -1;
    if (activeIndex < 0 && filtered.length) activeIndex = 0;
    if (empty) empty.hidden = filtered.length > 0;
    paintActive();
  }

  function execute(item) {
    if (!item || item.disabled) return;
    close();
    const result = item.run();
    if (result && typeof result.catch === 'function') result.catch(() => {});
  }

  function stepActive(dir) {
    if (!filtered.length) return;
    let idx = activeIndex;
    for (let n = 0; n < filtered.length; n++) {
      idx = (idx + dir + filtered.length) % filtered.length;
      if (!filtered[idx].disabled) { activeIndex = idx; break; }
    }
    paintActive();
  }

  function onDialogKeydown(e) {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      stepActive(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      stepActive(-1);
    } else if (e.key === 'Enter') {
      if (document.activeElement === input) {
        e.preventDefault();
        e.stopPropagation();
        if (filtered[activeIndex]) execute(filtered[activeIndex]);
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      // Text caret movement inside the search field: let the input handle it
      // but never let the film's reel shortcut see it.
      e.stopPropagation();
    }
  }

  function open() {
    if (dialog.open) return;
    lastFocus = document.activeElement;
    input.value = '';
    if (statusEl) statusEl.textContent = '';
    render();
    try {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    } catch (err) {
      dialog.setAttribute('open', '');
    }
    document.documentElement.classList.add('palette-open');
    playSfx('open');
    requestAnimationFrame(() => {
      input.focus();
      paintActive();
    });
  }

  function close() {
    if (!dialog.open) return;
    if (typeof dialog.close === 'function') dialog.close();
    else { dialog.removeAttribute('open'); onClosed(); }
  }

  function onClosed() {
    document.documentElement.classList.remove('palette-open');
    playSfx('close');
    if (lastFocus && typeof lastFocus.focus === 'function' && document.contains(lastFocus)) {
      try { lastFocus.focus({ preventScroll: true }); } catch (err) { /* fine */ }
    }
  }

  dialog.addEventListener('close', onClosed);
  dialog.addEventListener('cancel', (e) => {
    // Native Esc/cancel: let close() fire; just keep state in sync.
    document.documentElement.classList.remove('palette-open');
  });
  dialog.addEventListener('keydown', onDialogKeydown);
  dialog.addEventListener('pointerdown', (e) => {
    if (e.target === dialog) close();
  });
  input.addEventListener('input', () => {
    if (statusEl) statusEl.textContent = '';
    render();
  });
  trigger?.addEventListener('click', open);

  // Global shortcut: ⌘K / Ctrl+K toggles. Capture phase so it works everywhere.
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.altKey && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      if (dialog.open) close();
      else open();
    }
  }, true);

  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusables = [...dialog.querySelectorAll('button:not(:disabled), input, [href], [tabindex]:not([tabindex="-1"])')]
      .filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  window.__paletteProbe = () => ({
    open: Boolean(dialog.open),
    count: filtered.length,
    active: activeIndex,
  });

  return {
    open,
    close,
    isOpen: () => Boolean(dialog.open),
  };
}
