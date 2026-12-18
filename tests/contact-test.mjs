// Functional test for ACT 4 — The Next Frame (Contact / local mailto draft)
// usage: node tests/contact-test.mjs   (dev server on :5173 must be running)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const EXEC = `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const URL_ = 'http://localhost:5173/';
const SHOTS = '.reeltest/shots';
fs.mkdirSync(SHOTS, { recursive: true });

const results = [];
const check = (name, ok, extra = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ` — ${extra}` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const EMAIL = 'vishnuofficial18@gmail.com';
const INTENTS = {
  Role: {
    subject: 'Role opportunity — Vishnu AS',
    sentence: "I'd like to talk about a role with your team.",
  },
  Research: {
    subject: 'Research collaboration — Vishnu AS',
    sentence: "I'd like to discuss a research collaboration.",
  },
  Build: {
    subject: 'Building something together — Vishnu AS',
    sentence: "I'd like to build something together.",
  },
  Hello: {
    subject: 'Hello Vishnu',
    sentence: 'Just reaching out to say hello.',
  },
};

function parseMailto(href) {
  if (!href || !href.startsWith(`mailto:${EMAIL}?`)) return null;
  const query = href.slice(href.indexOf('?') + 1);
  const params = new URLSearchParams(query);
  // URLSearchParams decodes '+' to space: our encoder uses %20, so this is exact.
  return { to: href.slice(7, href.indexOf('?')), subject: params.get('subject'), body: params.get('body') };
}

const browser = await puppeteer.launch({
  executablePath: EXEC,
  headless: 'new',
  args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
  defaultViewport: { width: 1440, height: 900 },
});
await browser.defaultBrowserContext().overridePermissions(URL_, [
  'clipboard-read',
  'clipboard-write',
  'clipboard-sanitized-write',
]);
const page = await browser.newPage();
const consoleErrors = [];
const failed404 = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));
page.on('response', (r) => { if (r.status() === 404 && r.url().startsWith(URL_)) failed404.push(r.url()); });

await page.goto(URL_, { waitUntil: 'networkidle0', timeout: 60000 });
await page.waitForSelector('#loader.hidden', { timeout: 30000 }).catch(() => {});
// Act 3.4 (The Pulse) fetches live GitHub data on first approach — keep this
// suite on the embedded snapshot: zero external requests, zero rate-limit burn.
await page.evaluate(() => { window.__GH_OFFLINE__ = true; });
await sleep(1000);

async function jumpTo(p, tol = 0.004) {
  for (let attempt = 0; attempt < 5; attempt++) {
    await page.evaluate((prog) => {
      window.dispatchEvent(new Event('resize'));
      const hero = document.getElementById('hero');
      const wrap = document.getElementById('scroll-wrapper');
      const max = wrap.offsetHeight - window.innerHeight;
      window.__lenis.scrollTo(hero.offsetHeight + max * prog, { immediate: true });
    }, p);
    await page.waitForFunction(
      ({ exp, t }) => {
        const pr = window.__progressProbe();
        return Math.abs(pr.current - pr.target) < 0.002 && Math.abs(pr.target - exp) < t;
      },
      { timeout: 3000, polling: 100 },
      { exp: p, t: tol }
    ).catch(() => {});
    const ok = await page.evaluate(({ exp, t }) => {
      const pr = window.__progressProbe();
      return Math.abs(pr.target - exp) < t && Math.abs(pr.current - pr.target) < 0.002;
    }, { exp: p, t: tol });
    if (ok) break;
    await sleep(350);
  }
  await sleep(650);
}

// ---------- 1. act activation ----------
await jumpTo(0.985);
const actOn = await page.evaluate(() => document.getElementById('stage-act4').classList.contains('stage-active'));
check('Next Frame stage activates at 0.985', actOn);

// ---------- 2. structure ----------
const structure = await page.evaluate(() => {
  const stage = document.getElementById('stage-act4');
  const stats = [...stage.querySelectorAll('.xr-stat')];
  const radios = [...stage.querySelectorAll('input[name="nf-intent"]')];
  const chips = [...stage.querySelectorAll('.nf-chip')];
  const open = document.getElementById('nf-open');
  const nextFrame = stage.querySelector('.next-frame');
  const idList = [...stage.querySelectorAll('[id]')].map((el) => el.id);
  return {
    emailChars: document.querySelectorAll('#xmit-email-chars .xmit-char').length,
    consoleLines: document.querySelectorAll('#console-lines, .console-line, .signal-console, .console-clock, .console-text').length,
    consoleIds: idList.filter((id) => /console|typed|clock/i.test(id)),
    words: document.querySelectorAll('#xmit-headline .xmit-word').length,
    magnets: stage.querySelectorAll('[data-magnetic]').length,
    socials: stage.querySelectorAll('.xmit-social').length,
    socialLabels: [...stage.querySelectorAll('.xmit-social')].map((a) => a.getAttribute('aria-label')),
    githubHref: stage.querySelector('.xmit-social[aria-label="GitHub"]')?.getAttribute('href'),
    linkedinHref: stage.querySelector('.xmit-social[aria-label="LinkedIn"]')?.getAttribute('href'),
    emailCopyTag: document.getElementById('copy-email-button')?.tagName,
    hadXrStats: stats.length,
    nextFrame: Boolean(nextFrame),
    crops: stage.querySelectorAll('.next-frame .nf-crop').length,
    title: document.getElementById('nf-title')?.textContent.trim(),
    kicker: stage.querySelector('.nf-kicker')?.textContent.trim(),
    radios: radios.map((r) => ({ value: r.value, checked: r.checked, type: r.type, name: r.name })),
    chips: chips.map((c) => c.tagName + ':' + c.textContent.trim()),
    line: (() => {
      const el = document.getElementById('nf-line');
      return el ? { tag: el.tagName, type: el.type, maxLength: el.maxLength, placeholder: el.placeholder } : null;
    })(),
    lineLabel: document.querySelector('label[for="nf-line"]')?.textContent.replace(/\s+/g, ' ').trim(),
    to: document.getElementById('nf-to')?.textContent.trim(),
    subject: document.getElementById('nf-subject')?.textContent.trim(),
    bodyParagraphs: document.querySelectorAll('#nf-body-lines > p').length,
    previewLocal: stage.querySelector('.nf-local')?.textContent.trim(),
    previewTitle: stage.querySelector('.nf-preview-title')?.textContent.trim(),
    open: open ? { tag: open.tagName, href: open.getAttribute('href'), text: open.textContent.replace(/\s+/g, ' ').trim(), minHeight: getComputedStyle(open).minHeight } : null,
    forms: stage.querySelectorAll('form').length,
    probeKeys: Object.keys(window.__connectProbe()).sort(),
    creditsLocation: stage.querySelector('.xmit-location')?.textContent.trim(),
    replay: Boolean(document.getElementById('xmit-replay')),
  };
});
check('email split into 26 chars', structure.emailChars === 26, `got ${structure.emailChars}`);
check('rejected Signal Console / typewriter / clock removed from DOM', structure.consoleLines === 0 && structure.consoleIds.length === 0, JSON.stringify({ lines: structure.consoleLines, ids: structure.consoleIds }));
check('headline has 7 words', structure.words === 7, `got ${structure.words}`);
check('magnetic elements wired (5)', structure.magnets === 5, `got ${structure.magnets}`);
check('GitHub + LinkedIn socials present', structure.socials === 2 && structure.socialLabels.join(',') === 'GitHub,LinkedIn' && structure.githubHref === 'https://github.com/vishnuas22' && structure.linkedinHref === '#', JSON.stringify(structure.socialLabels));
check('email copy target intact', structure.emailCopyTag === 'BUTTON');
check('Next Frame hairline aside + 4 crop marks + title', structure.nextFrame && structure.crops === 4 && structure.title === 'NEXT FRAME — YOURS' && structure.kicker === 'Local draft', `${structure.crops} crops / ${structure.title}`);
check('4 semantic intent radio chips (Role default)', structure.radios.length === 4 && structure.radios.map((r) => r.value).join(',') === 'Role,Research,Build,Hello' && structure.radios[0].checked && structure.radios.every((r) => r.type === 'radio' && r.name === 'nf-intent') && structure.chips.every((t) => t.startsWith('LABEL:')), JSON.stringify(structure.radios.map((r) => `${r.value}:${r.checked}`)));
check('optional "One line about it" input with maxlength=120', structure.line?.tag === 'INPUT' && structure.line.type === 'text' && structure.line.maxLength === 120 && structure.lineLabel.includes('One line about it') && structure.lineLabel.includes('optional'), `${structure.lineLabel} · ${JSON.stringify(structure.line)}`);
check('draft preview To/Subject/3 body paragraphs', structure.to === EMAIL && structure.subject === 'Role opportunity — Vishnu AS' && structure.bodyParagraphs === 3 && structure.previewLocal === 'Opens in your mail app' && structure.previewTitle === 'Draft preview', JSON.stringify({ to: structure.to, subj: structure.subject, ps: structure.bodyParagraphs }));
check('primary Open in mail is an encoded mailto anchor', structure.open?.tag === 'A' && Boolean(parseMailto(structure.open.href)) && structure.open.text.includes('Open in mail') && structure.forms === 0, structure.open?.href.slice(0, 70));
check('static location is KOCHI, IN · IST (UTC+5:30)', structure.creditsLocation === 'KOCHI, IN · IST (UTC+5:30)', structure.creditsLocation);
check('probe has no console/typewriter/clock fields', !structure.probeKeys.some((k) => /clock|typed|console/i.test(k)) && structure.probeKeys.includes('intent') && structure.probeKeys.includes('href'), structure.probeKeys.join(','));

// ---------- 3. no typewriter / clock chrome: DOM is idle + text static ----------
const idleMutations = await page.evaluate(() => new Promise((resolve) => {
  let n = 0;
  const obs = new MutationObserver((ms) => { n += ms.length; });
  obs.observe(document.getElementById('stage-act4'), { subtree: true, childList: true, characterData: true });
  setTimeout(() => { obs.disconnect(); resolve(n); }, 1300);
}));
check('Act 4 DOM is idle for 1.3s (no typewriter/clock mutations)', idleMutations === 0, `${idleMutations} mutations`);
const staticSnapshot = await page.evaluate(() => ({
  probe: window.__connectProbe(),
  location: document.querySelector('.xmit-location')?.textContent,
  hint: document.querySelector('#copy-email-button .xmit-hint-label')?.textContent,
  chars: document.querySelectorAll('#xmit-email-chars .xmit-char').length,
}));
const idleProbe = await page.evaluate(() => ({ ...window.__connectProbe() }));
check('static location + preview stay settled (no ticking values)', staticSnapshot.location === 'KOCHI, IN · IST (UTC+5:30)' && idleProbe.bodyText === staticSnapshot.probe.bodyText && idleProbe.href === staticSnapshot.probe.href && !JSON.stringify(idleProbe).includes('IST'), 'location stable');

// ---------- 4. default draft + encoded mailto contract ----------
const draft0 = await page.evaluate(() => window.__connectProbe());
const mail0 = parseMailto(draft0.href);
check('default Role draft subject + body text', draft0.intent === 'Role' && draft0.line === '' && draft0.subject === INTENTS.Role.subject && draft0.bodyText === `Hi Vishnu,\n\n${INTENTS.Role.sentence}\n\nBest,\n[Your name]`, JSON.stringify(draft0.bodyText.split('\n').slice(0, 3)));
check('default preview mirrors draft', draft0.previewSubject === INTENTS.Role.subject && draft0.previewLines.join('|') === `Hi Vishnu,|${INTENTS.Role.sentence}|Best,[Your name]`, draft0.previewLines.join(' / '));
check('mailto is encoded to subject + body exactly', mail0?.to === EMAIL && mail0.subject === draft0.subject && mail0.body === draft0.bodyText && draft0.href.includes('subject=' + encodeURIComponent(draft0.subject)) && draft0.href.includes('body=' + encodeURIComponent(draft0.bodyText)), mail0?.to);

// ---------- 5. live local draft builder (no backend) ----------
await page.type('#nf-line', '  Excited about retrieval systems.  ');
await sleep(180);
const withLine = await page.evaluate(() => window.__connectProbe());
const mailLine = parseMailto(withLine.href);
check('optional line updates preview + body (whitespace normalized)', withLine.line === 'Excited about retrieval systems.' && withLine.previewLines[1] === `${INTENTS.Role.sentence} Excited about retrieval systems.` && withLine.bodyText.includes(`\n\n${INTENTS.Role.sentence} Excited about retrieval systems.\n\n`) && mailLine?.body === withLine.bodyText, withLine.previewLines[1]);

const chipSel = ['.nf-chip:nth-child(1)', '.nf-chip:nth-child(2)', '.nf-chip:nth-child(3)', '.nf-chip:nth-child(4)'];
const order = ['Role', 'Research', 'Build', 'Hello'];
for (let i = 0; i < order.length; i++) {
  await page.click(chipSel[i]);
  await sleep(150);
  const probe = await page.evaluate(() => window.__connectProbe());
  const mail = parseMailto(probe.href);
  const spec = INTENTS[order[i]];
  const ok = probe.intent === order[i]
    && probe.subject === spec.subject
    && probe.previewSubject === spec.subject
    && probe.previewLines[0] === 'Hi Vishnu,'
    && probe.previewLines[1] === `${spec.sentence} Excited about retrieval systems.`
    && probe.previewLines[2] === 'Best,[Your name]'
    && probe.bodyText === `Hi Vishnu,\n\n${spec.sentence} Excited about retrieval systems.\n\nBest,\n[Your name]`
    && mail?.subject === spec.subject && mail?.body === probe.bodyText
    && probe.previewSubject === spec.subject;
  check(`intent chip ${order[i]} updates subject, preview and encoded mailto`, ok, JSON.stringify({ intent: probe.intent, subject: probe.subject }));
}

// clearing the optional line drops the trailing sentence cleanly
await page.evaluate(() => {
  const el = document.getElementById('nf-line');
  el.value = '';
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
await sleep(150);
const clearedLine = await page.evaluate(() => window.__connectProbe());
check('clearing optional line reverts to one-sentence draft', clearedLine.line === '' && clearedLine.previewLines[1] === INTENTS.Hello.sentence && parseMailto(clearedLine.href)?.body === clearedLine.bodyText, clearedLine.previewLines[1]);

// restore Role default
await page.click(chipSel[0]);
await sleep(150);
const restored = await page.evaluate(() => window.__connectProbe());
check('intent returns to Role default', restored.intent === 'Role' && restored.subject === INTENTS.Role.subject, restored.intent);

// ---------- 6. scroll choreography var ----------
const p4val = await page.evaluate(() => window.__connectProbe().p4);
check('--act4-p choreography var easing (0 < p4 <= 1)', p4val > 0 && p4val <= 1, `p4=${p4val}`);

// ---------- 7. spotlight follows pointer ----------
await page.mouse.move(720, 450);
await page.mouse.move(900, 300, { steps: 8 });
await sleep(300);
const spot = await page.evaluate(() => document.getElementById('stage-act4').style.getPropertyValue('--spot-x'));
check('pointer spotlight tracks cursor', Boolean(spot) && spot !== '50.00%', `--spot-x=${spot}`);

// ---------- 8. magnetic pull ----------
const magBefore = await page.evaluate(() => document.getElementById('copy-email-button').style.transform);
const emailBox = await (await page.$('#copy-email-button')).boundingBox();
await page.mouse.move(emailBox.x + emailBox.width / 2 + 30, emailBox.y + emailBox.height / 2, { steps: 6 });
await sleep(350);
const magAfter = await page.evaluate(() => document.getElementById('copy-email-button').style.transform);
check('magnetic spring engages on email', Boolean(magAfter) && magAfter !== magBefore, magAfter);

// ---------- 9. copy interaction + celebration + one-time handshake ----------
await page.click('#copy-email-button');
await sleep(500);
const clip = await page.evaluate(() => navigator.clipboard.readText());
const copiedState = await page.evaluate(() => ({
  on: document.getElementById('copy-email-button').classList.contains('copied'),
  hint: document.querySelector('#copy-email-button .xmit-hint-label').textContent,
  sparks: document.querySelectorAll('#fx-layer .fx-spark').length,
  probe: window.__connectProbe(),
  handshakeClass: document.getElementById('xmit-handshake').getAttribute('class'),
  handshakePath: document.getElementById('xmit-handshake-path').getAttribute('d'),
}));
check('clipboard contains email', clip === EMAIL, clip);
check('copied state + label morph', copiedState.on && copiedState.hint === 'Copied to clipboard', copiedState.hint);
check('spark burst on copy', copiedState.sparks > 0, `${copiedState.sparks} sparks`);
check('copy draws one-time handshake line toward Next Frame', copiedState.probe.handshake === true && copiedState.handshakeClass.includes('is-drawn') && /^M .* C /.test(copiedState.handshakePath || '') && copiedState.probe.handshakePath === copiedState.handshakePath, (copiedState.handshakePath || '').slice(0, 36));
await page.screenshot({ path: `${SHOTS}/10-contact-desktop.png` });
await sleep(2350);
const resetState = await page.evaluate(() => ({
  on: document.getElementById('copy-email-button').classList.contains('copied'),
  hint: document.querySelector('#copy-email-button .xmit-hint-label').textContent,
  handshake: document.getElementById('xmit-handshake').classList.contains('is-drawn'),
}));
check('copy label resets while handshake persists', !resetState.on && resetState.hint === 'Click to copy' && resetState.handshake === true, JSON.stringify(resetState));

// ---------- 10. end-of-scroll state ----------
await jumpTo(1.0, 0.002);
await sleep(700);
const p4end = await page.evaluate(() => window.__connectProbe().p4);
check('choreography settles to 1.0 at end', p4end > 0.95, `p4=${p4end}`);
await page.screenshot({ path: `${SHOTS}/11-contact-end.png` });

// ---------- 11. mobile 390x844 — stacked frame, 44px targets, tap builder ----------
await page.setViewport({ width: 390, height: 844 });
await sleep(650);
await jumpTo(0.985);
const mobile = await page.evaluate(() => {
  const stage = document.getElementById('stage-act4');
  const q = (sel) => stage.querySelector(sel);
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) };
  };
  const chips = [...stage.querySelectorAll('.nf-chip')].map((el) => ({ rect: rect(el), label: el.textContent.trim() }));
  const open = q('#nf-open');
  const input = q('#nf-line');
  const copy = q('#copy-email-button');
  const replay = q('#xmit-replay');
  return {
    active: stage.classList.contains('stage-active'),
    gridCols: getComputedStyle(q('.xmit-grid')).gridTemplateColumns.split(' ').length,
    frame: rect(q('.next-frame')),
    copy: rect(copy),
    open: rect(open),
    replay: rect(replay),
    input: rect(input),
    chips,
    credits: rect(q('.xmit-credits')),
    location: rect(q('.xmit-location')),
    sw: document.documentElement.scrollWidth,
    vh: window.innerHeight,
    frameOverflow: q('.next-frame').scrollWidth > q('.next-frame').clientWidth + 1,
  };
});
check('mobile layout stacks single column', mobile.gridCols === 1, `${mobile.gridCols} cols`);
check('mobile Next Frame frame inside viewport', mobile.active && mobile.frame && mobile.frame.l >= 0 && mobile.frame.r <= 390 && mobile.frame.t >= 0 && mobile.frame.b <= mobile.vh && !mobile.frameOverflow && mobile.sw <= 390, JSON.stringify({ frame: mobile.frame, sw: mobile.sw }));
check('mobile builder controls are ≥44px targets', mobile.chips.length === 4 && mobile.chips.every((c) => c.rect.h >= 44 && c.rect.l >= 0 && c.rect.r <= 390) && mobile.input.h >= 44 && mobile.open.h >= 44 && mobile.open.w > 0, JSON.stringify({ chips: mobile.chips.map((c) => [c.rect.w, c.rect.h]), input: mobile.input.h, open: mobile.open.h }));
check('mobile email copy + replay controls are touch-sized and visible', mobile.copy.h >= 44 && mobile.copy.l >= 0 && mobile.copy.r <= 390 && mobile.replay.h >= 44, JSON.stringify({ copy: mobile.copy.h, replay: mobile.replay.h }));
check('mobile credits + static location fit viewport', mobile.credits.l >= 0 && mobile.credits.r <= 390 && mobile.credits.b <= mobile.vh && mobile.location.l >= 0 && mobile.location.r <= 390, JSON.stringify({ credits: mobile.credits, loc: mobile.location }));

// tap an intent chip on mobile and verify live preview + href
await page.click(chipSel[2]);
await sleep(180);
const mobileDraft = await page.evaluate(() => ({ probe: window.__connectProbe(), checked: document.querySelector('input[name="nf-intent"]:checked')?.value }));
check('mobile tap switches intent + updates preview/mailto', mobileDraft.checked === 'Build' && mobileDraft.probe.intent === 'Build' && mobileDraft.probe.previewSubject === INTENTS.Build.subject && parseMailto(mobileDraft.probe.href)?.body === mobileDraft.probe.bodyText, JSON.stringify({ intent: mobileDraft.probe.intent, subj: mobileDraft.probe.previewSubject }));
await page.screenshot({ path: `${SHOTS}/12-contact-mobile.png` });

// ---------- 12. compact 360x800 — clean stacking + full frame fit ----------
await page.setViewport({ width: 360, height: 800 });
await sleep(650);
await jumpTo(0.985);
const compact = await page.evaluate(() => {
  const stage = document.getElementById('stage-act4');
  const r = (sel) => {
    const b = stage.querySelector(sel).getBoundingClientRect();
    return { l: Math.round(b.left), r: Math.round(b.right), t: Math.round(b.top), b: Math.round(b.bottom), h: Math.round(b.height) };
  };
  return {
    active: stage.classList.contains('stage-active'),
    cols: getComputedStyle(stage.querySelector('.xmit-grid')).gridTemplateColumns.split(' ').length,
    frame: r('.next-frame'),
    open: r('#nf-open'),
    credits: r('.xmit-credits'),
    chips: [...stage.querySelectorAll('.nf-chip')].map((el) => Math.round(el.getBoundingClientRect().height)),
    sw: document.documentElement.scrollWidth,
    vh: window.innerHeight,
  };
});
check('360 Next Frame fits viewport with clean single-column stacking', compact.active && compact.cols === 1 && compact.frame.l >= 0 && compact.frame.r <= 360 && compact.frame.t >= 0 && compact.frame.b <= compact.vh && compact.credits.b <= compact.vh && compact.sw <= 360, JSON.stringify({ frame: compact.frame, credits: compact.credits, sw: compact.sw }));
check('360 builder controls remain ≥44px + inside viewport', compact.chips.length === 4 && compact.chips.every((h) => h >= 44) && compact.open.h >= 44 && compact.open.l >= 0 && compact.open.r <= 360, JSON.stringify({ chips: compact.chips, open: compact.open }));
await page.screenshot({ path: `${SHOTS}/12b-contact-360.png` });

// ---------- 13. replay rewind label ----------
await page.setViewport({ width: 1440, height: 900 });
await sleep(600);
await jumpTo(0.985);
await page.click('#xmit-replay');
await sleep(250); // let the next rAF tick apply the rewind phase label
const phase = await page.evaluate(() => document.getElementById('telemetry-phase').textContent);
check('replay triggers rewind phase label', phase.includes('Rewinding'), phase);
await sleep(3000);

// ---------- hygiene ----------
check('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));
check('no same-origin 404s', failed404.length === 0, failed404.slice(0, 2).join(' | '));

const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
