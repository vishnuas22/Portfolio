// Functional test for ACT 3 — The Record Room (Experience & Education)
// usage: node tests/xp-test.mjs   (dev server on :5173 must be running)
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

const browser = await puppeteer.launch({
  executablePath: EXEC,
  headless: 'new',
  args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
  defaultViewport: { width: 1440, height: 900 },
});

function instrument(page) {
  const consoleErrors = [];
  const failed404 = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(String(e)));
  page.on('response', (r) => {
    if (r.status() === 404 && r.url().startsWith(URL_)) failed404.push(r.url());
  });
  page._errors = consoleErrors;
  page._failed404 = failed404;
}

async function boot(page) {
  await page.goto(URL_, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForSelector('#loader.hidden', { timeout: 30000 }).catch(() => {});
  // Act 3.4 (The Pulse) fetches live GitHub data on first approach — keep this
  // suite on the embedded snapshot: zero external requests, zero rate-limit burn.
  await page.evaluate(() => { window.__GH_OFFLINE__ = true; });
  await sleep(1000);
}

async function jumpTo(page, p, tol = 0.004) {
  for (let attempt = 0; attempt < 6; attempt++) {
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
  await sleep(600);
}

const page = await browser.newPage();
instrument(page);
await boot(page);

const stageOn = () => page.evaluate(() => document.getElementById('stage-act3').classList.contains('stage-active'));

// ---------- 1. act window gating ----------
await jumpTo(page, 0.5);
check('act3 stage inactive mid-reel (0.5)', !(await stageOn()));

await jumpTo(page, 0.915);
check('act3 stage activates at 0.915', await stageOn());

// ---------- 2. structure ----------
const structure = await page.evaluate(() => {
  const stage = document.getElementById('stage-act3');
  const stats = [...stage.querySelectorAll('.xr-stat')];
  const proofBullets = [...stage.querySelectorAll('.xr-bullets li[data-proof]')];
  return {
    entries: stage.querySelectorAll('.xr-entry').length,
    bullets: stage.querySelectorAll('.xr-bullets li').length,
    stats: stats.length,
    eduRows: stage.querySelectorAll('.xr-edu-row').length,
    words: stage.querySelectorAll('#xp-headline .xr-word').length,
    nodes: stage.querySelectorAll('.xr-node').length,
    magnets: stage.querySelectorAll('[data-magnetic]').length,
    proofBullets: proofBullets.length,
    statsAreButtons: stats.every((b) => b.tagName === 'BUTTON' && b.type === 'button'),
    statMap: stats.map((b) => ({
      proof: b.dataset.proof,
      record: b.dataset.record,
      value: b.querySelector('.xr-stat-val')?.textContent.trim(),
      label: b.dataset.label,
      pressed: b.getAttribute('aria-pressed'),
      magnetic: b.hasAttribute('data-magnetic'),
    })),
    mappingValid: stats.every((b) => {
      const li = stage.querySelector(`.xr-bullets li[data-proof="${b.dataset.proof}"]`);
      const rec = li ? li.closest('.xr-entry') : null;
      return Boolean(li && rec && rec.dataset.record === b.dataset.record);
    }),
    stamps: [...stage.querySelectorAll('.xr-stamp')].map((s) => s.textContent.trim()),
    tags: [...stage.querySelectorAll('.xr-tag')].map((s) => s.textContent.trim()),
    roles: [...stage.querySelectorAll('.xr-role')].map((s) => s.textContent.trim()),
    orgs: [...stage.querySelectorAll('.xr-org')].map((s) => s.textContent.trim()),
    degrees: [...stage.querySelectorAll('.xr-edu-degree')].map((s) => s.textContent.trim()),
    rulerYears: [...stage.querySelectorAll('.xr-ruler-year')].map((s) => s.textContent.trim()),
    playhead: Boolean(stage.querySelector('.xr-ruler-playhead')),
    status: (() => {
      const el = document.getElementById('proof-trace-status');
      return el ? { role: el.getAttribute('role'), live: el.getAttribute('aria-live'), cls: el.className } : null;
    })(),
    proofSvg: (() => {
      const svg = document.getElementById('xr-proof-line');
      const path = document.getElementById('xr-proof-path');
      return svg && path ? { hidden: svg.getAttribute('aria-hidden'), len: path.getAttribute('pathLength') } : null;
    })(),
    yearMarks: [...stage.querySelectorAll('.xr-year')].map((s) => s.textContent.trim()),
  };
});
check('2 career entries on the spine', structure.entries === 2, `${structure.entries}`);
check('6 achievement bullets total', structure.bullets === 6, `${structure.bullets}`);
check('4 static proof metric controls', structure.stats === 4, `${structure.stats}`);
check('metric controls are real <button type=button>', structure.statsAreButtons && structure.statMap.every((s) => s.pressed === 'false' && s.magnetic));
check('metric values + labels match approved copy', structure.statMap.map((s) => `${s.value} ${s.label}`).join('|') === '30+ 30+ Interns Mentored|100+ 100+ Sessions Delivered|20% 20% Faster Pipelines|15+ 15+ Reports Shipped', JSON.stringify(structure.statMap.map((s) => [s.proof, s.record, s.value])));
check('4 traceable evidence bullets map to their exact metric + record', structure.proofBullets === 4 && structure.mappingValid, `${structure.proofBullets}/${structure.mappingValid}`);
check('2 education credential rows', structure.eduRows === 2, `${structure.eduRows}`);
check('headline word split present', structure.words === 1, `${structure.words}`);
check('spine node per entry', structure.nodes === structure.entries, `${structure.nodes}`);
check('6 magnetic targets (4 metrics + 2 credentials)', structure.magnets === 6, `${structure.magnets}`);
check('CV dates in record stamps', structure.stamps.join('|').includes('REC 01 · 2026—PRESENT') && structure.stamps.join('|').includes('REC 02 · 2023—PRESENT'), structure.stamps.join(' / '));
check('status tags CURRENT + ONGOING', structure.tags.join(',') === 'CURRENT,ONGOING', structure.tags.join(','));
check('roles + orgs match CV', structure.roles.join('|') === 'Data Science / AI Mentor|AI Developer' && structure.orgs.join('|').includes('Futurix') && structure.orgs.join('|').includes('Freelance'), `${structure.roles.join(' / ')} · ${structure.orgs.join(' / ')}`);
check('CV degrees MCA + BCA', structure.degrees.join(',') === 'MCA,BCA', structure.degrees.join(','));
check('timecode ruler lists 2018 · 2021 · 2023 · 2026 · NOW', structure.rulerYears.join(',') === '2018,2021,2023,2026,NOW', structure.rulerYears.join(','));
check('ruler playhead + giant year markers present', structure.playhead && structure.yearMarks.includes('2026') && structure.yearMarks.includes('2023'), structure.yearMarks.join(','));
check('proof trace status is polite live region', structure.status?.role === 'status' && structure.status?.live === 'polite' && structure.status?.cls.includes('sr-only'), JSON.stringify(structure.status));
check('proof connector overlay is hidden + pathLength=1', structure.proofSvg?.hidden === 'true' && structure.proofSvg?.len === '1', JSON.stringify(structure.proofSvg));

// ---------- 3. static settled metrics: no count-up / timers ----------
const finals = await page.evaluate(() => [...document.querySelectorAll('.xr-stat-val')].map((el) => el.textContent.trim()));
const settled = await page.evaluate(() => window.__xpProbe());
check('metrics are settled static values immediately', finals.join(',') === '30+,100+,20%,15+' && settled.settled === true, `${finals.join(',')} settled=${settled.settled}`);
await sleep(750);
const stillFinals = await page.evaluate(() => [...document.querySelectorAll('.xr-stat-val')].map((el) => el.textContent.trim()));
check('metrics never tick or freeze at intermediate values', stillFinals.join(',') === finals.join(','), stillFinals.join(','));

// leave the act, re-enter: values remain the same static finals
await jumpTo(page, 0.5);
await jumpTo(page, 0.915);
const reentry = await page.evaluate(() => [...document.querySelectorAll('.xr-stat-val')].map((el) => el.textContent.trim()));
check('metrics unchanged on re-entry (no reset)', reentry.join(',') === '30+,100+,20%,15+', reentry.join(','));

// ---------- 4. choreography var + spine draw ----------
const p3val = await page.evaluate(() => parseFloat(document.getElementById('stage-act3').style.getPropertyValue('--act3-p')));
check('--act3-p eased toward 1.0 at scroll 0.915', p3val > 0.4 && p3val <= 1, `p3=${p3val}`);

const spineScale = await page.evaluate(() => {
  const m = getComputedStyle(document.querySelector('#stage-act3 .xr-spine'), '::before').transform;
  const match = m.match(/matrix\(([^)]+)\)/);
  return match ? parseFloat(match[1].split(',')[3]) : -1;
});
check('spine line draw follows --act3-p', Math.abs(spineScale - p3val) < 0.05, `scaleY=${spineScale}`);

// ---------- 5. ruler active year follows --act3-p ----------
await jumpTo(page, 0.9);
const midRuler = await page.evaluate(() => ({
  activeYear: window.__xpProbe().activeYear,
  current: [...document.querySelectorAll('#stage-act3 .xr-ruler-year.is-current')].map((e) => e.textContent.trim()),
  p3: parseFloat(document.getElementById('stage-act3').style.getPropertyValue('--act3-p')),
}));
check('ruler marks 2023 current at mid-act', midRuler.activeYear === '2023' && midRuler.current.join(',') === '2023', JSON.stringify(midRuler));

await jumpTo(page, 0.919, 0.003);
const endRuler = await page.evaluate(() => ({
  active: document.getElementById('stage-act3').classList.contains('stage-active'),
  activeYear: window.__xpProbe().activeYear,
  current: [...document.querySelectorAll('#stage-act3 .xr-ruler-year.is-current')].map((e) => e.textContent.trim()),
}));
check('ruler marks NOW current as playhead reaches the end', endRuler.active && endRuler.activeYear === 'NOW' && endRuler.current.join(',') === 'NOW', JSON.stringify(endRuler));

await jumpTo(page, 0.915);

// ---------- 6. reveal states while active ----------
const revealed = await page.evaluate(() => {
  const stage = document.getElementById('stage-act3');
  const op = (sel) => getComputedStyle(stage.querySelector(sel)).opacity;
  return { copy: op('.xr-copy'), entry: op('.xr-entry'), eduRow: op('.xr-edu-row'), bullet: op('.xr-bullets li'), stat: op('.xr-stat'), ruler: op('.xr-ruler') };
});
check('copy/entries/edu/metrics/ruler revealed when active', Object.values(revealed).every((v) => parseFloat(v) > 0.9), JSON.stringify(revealed));

// ---------- 7. pointer spotlight ----------
await page.mouse.move(400, 450);
await page.mouse.move(1000, 250, { steps: 8 });
await sleep(350);
const spot = await page.evaluate(() => document.getElementById('stage-act3').style.getPropertyValue('--xp-spot-x'));
check('pointer spotlight tracks cursor', Boolean(spot) && spot !== '30.00%', `--xp-spot-x=${spot}`);

// ---------- 8. trace the proof — hover metric → connector + evidence ----------
const statSel = '.xr-stat[data-proof="futurix-0"]';
const box = await (await page.$(statSel)).boundingBox();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 8 });
await sleep(420);
const hover = await page.evaluate(() => {
  const stage = document.getElementById('stage-act3');
  const source = stage.querySelector('.xr-stat[data-proof="futurix-0"]');
  const target = stage.querySelector('.xr-bullets li[data-proof="futurix-0"]');
  const record = stage.querySelector('.xr-entry[data-record="futurix"]');
  const other = stage.querySelector('.xr-entry[data-record="freelance"]');
  return {
    probe: window.__xpProbe(),
    sourceClass: source.className,
    sourcePressed: source.getAttribute('aria-pressed'),
    targetClass: target.className,
    recordClass: record.className,
    nodeClass: record.querySelector('.xr-node').className,
    otherClass: other.className,
    dimmedBullet: stage.querySelector('.xr-bullets li[data-proof="futurix-1"]').className,
    eduClass: stage.querySelector('.xr-edu').className,
    lineClass: document.getElementById('xr-proof-line').getAttribute('class'),
    d: document.getElementById('xr-proof-path').getAttribute('d'),
    status: document.getElementById('proof-trace-status').textContent,
  };
});
check('metric hover starts Trace the proof with connector path', hover.probe.tracing && hover.probe.traceSource === 'hover' && hover.probe.traceProof === 'futurix-0' && hover.lineClass.includes('is-tracing') && /^M .* C /.test(hover.d || '') && hover.probe.path === hover.d, JSON.stringify({ source: hover.probe.traceSource, d: (hover.d || '').slice(0, 32) }));
check('active metric highlighted + aria-pressed true', hover.sourceClass.includes('is-proof-source') && hover.sourcePressed === 'true', `${hover.sourceClass} / ${hover.sourcePressed}`);
check('exact evidence bullet + role/node highlighted', hover.targetClass.includes('is-proof-target') && hover.recordClass.includes('is-proof-record') && hover.nodeClass.includes('is-proof-node'), `${hover.targetClass} · ${hover.recordClass} · ${hover.nodeClass}`);
check('unrelated record, bullet and Foundations dimmed', hover.otherClass.includes('is-dimmed') && hover.dimmedBullet.includes('is-dimmed') && hover.eduClass.includes('is-dimmed'), `${hover.otherClass} · ${hover.dimmedBullet} · ${hover.eduClass}`);
check('live status announces metric → role → evidence', hover.status.includes('30+ Interns Mentored') && hover.status.includes('Data Science / AI Mentor') && hover.status.includes('Mentored 30+ interns'), hover.status.slice(0, 80));

await page.mouse.move(40, 110, { steps: 4 });
await sleep(320);
const cleared = await page.evaluate(() => {
  const stage = document.getElementById('stage-act3');
  return {
    tracing: stage.classList.contains('is-tracing'),
    probe: window.__xpProbe(),
    d: document.getElementById('xr-proof-path').getAttribute('d'),
    status: document.getElementById('proof-trace-status').textContent,
    anyTarget: Boolean(stage.querySelector('.is-proof-target, .is-proof-source, .is-proof-record, .is-dimmed')),
  };
});
check('pointer leave clears trace, connector and status', !cleared.tracing && !cleared.probe.tracing && cleared.probe.path === '' && cleared.d === '' && cleared.status === '' && !cleared.anyTarget, JSON.stringify({ tracing: cleared.tracing, d: cleared.d }));

// ---------- 9. trace the proof — reverse hover bullet → metric ----------
const bulletBox = await (await page.$('.xr-bullets li[data-proof="freelance-2"]')).boundingBox();
await page.mouse.move(bulletBox.x + bulletBox.width / 2, bulletBox.y + bulletBox.height / 2, { steps: 6 });
await sleep(380);
const reverse = await page.evaluate(() => ({
  probe: window.__xpProbe(),
  source: document.querySelector('.xr-stat[data-proof="freelance-2"]').className,
  pressed: document.querySelector('.xr-stat[data-proof="freelance-2"]').getAttribute('aria-pressed'),
  target: document.querySelector('.xr-bullets li[data-proof="freelance-2"]').className,
  record: document.querySelector('.xr-entry[data-record="freelance"]').className,
  other: document.querySelector('.xr-entry[data-record="futurix"]').className,
  status: document.getElementById('proof-trace-status').textContent,
}));
check('reverse hover bullet highlights its metric + record', reverse.probe.tracing && reverse.probe.traceSource === 'bullet-hover' && reverse.probe.traceProof === 'freelance-2' && reverse.source.includes('is-proof-source') && reverse.pressed === 'true' && reverse.target.includes('is-proof-target') && reverse.record.includes('is-proof-record') && reverse.other.includes('is-dimmed'), JSON.stringify({ proof: reverse.probe.traceProof, src: reverse.probe.traceSource }));
check('reverse hover status names 15+ Reports Shipped + AI Developer', reverse.status.includes('15+ Reports Shipped') && reverse.status.includes('AI Developer') && reverse.status.includes('Produced 15+ stakeholder reports'), reverse.status.slice(0, 90));
await page.mouse.move(40, 110, { steps: 4 });
await sleep(300);
check('reverse hover clears on leave', !(await page.evaluate(() => window.__xpProbe().tracing)));

// ---------- 10. trace the proof — keyboard focus, pin, Escape ----------
await page.evaluate(() => document.querySelector('.xr-stat[data-proof="futurix-1"]').focus());
await sleep(360);
const focused = await page.evaluate(() => ({
  probe: window.__xpProbe(),
  d: document.getElementById('xr-proof-path').getAttribute('d'),
  status: document.getElementById('proof-trace-status').textContent,
  near: document.querySelector('.xr-bullets li[data-proof="futurix-1"]').closest('.xr-entry').dataset.record,
}));
check('keyboard focus traces metric to evidence', focused.probe.tracing && focused.probe.traceSource === 'focus' && focused.probe.traceProof === 'futurix-1' && /^M .* C /.test(focused.d || '') && focused.status.includes('100+ Sessions Delivered') && focused.status.includes('Delivered 100+ training sessions'), focused.status.slice(0, 80));
await page.evaluate(() => document.querySelector('.xr-stat[data-proof="futurix-1"]').blur());
await sleep(280);
check('blur clears the trace', !(await page.evaluate(() => window.__xpProbe().tracing)));

await page.mouse.move(40, 110);
await page.click('.xr-stat[data-proof="freelance-0"]');
await sleep(360);
const pinned = await page.evaluate(() => ({
  probe: window.__xpProbe(),
  target: document.querySelector('.xr-bullets li[data-proof="freelance-0"]').className,
  record: document.querySelector('.xr-entry[data-record="freelance"]').className,
  source: document.querySelector('.xr-stat[data-proof="freelance-0"]').className,
  status: document.getElementById('proof-trace-status').textContent,
}));
check('click pins trace to 20% Faster Pipelines → freelance evidence', pinned.probe.tracing && pinned.probe.traceSource === 'pinned' && pinned.probe.pinned === 'freelance-0' && pinned.probe.traceProof === 'freelance-0' && pinned.target.includes('is-proof-target') && pinned.record.includes('is-proof-record') && pinned.source.includes('is-proof-source') && pinned.status.includes('AI Developer'), JSON.stringify({ pinned: pinned.probe.pinned, target: pinned.target }));
await page.mouse.move(40, 110, { steps: 3 });
await page.mouse.move(700, 160, { steps: 3 });
await sleep(320);
const held = await page.evaluate(() => window.__xpProbe());
check('pinned trace holds while pointer moves away', held.tracing && held.traceSource === 'pinned' && held.pinned === 'freelance-0', JSON.stringify({ source: held.traceSource, pinned: held.pinned }));
await page.keyboard.press('Escape');
await sleep(280);
const esc = await page.evaluate(() => ({
  probe: window.__xpProbe(),
  activeTag: document.activeElement?.className || '',
  tracingClass: document.getElementById('stage-act3').classList.contains('is-tracing'),
  status: document.getElementById('proof-trace-status').textContent,
}));
check('Escape clears pinned trace, status and focus ring', !esc.probe.tracing && !esc.probe.pinned && esc.probe.path === '' && !esc.tracingClass && esc.status === '' && !String(esc.activeTag).includes('xr-stat'), JSON.stringify({ tracing: esc.probe.tracing, active: esc.activeTag }));

// screenshot with trace active for visual archive
const traceBox = await (await page.$('.xr-stat[data-proof="futurix-0"]')).boundingBox();
await page.mouse.move(traceBox.x + traceBox.width / 2, traceBox.y + traceBox.height / 2, { steps: 5 });
await sleep(420);
await page.screenshot({ path: `${SHOTS}/13b-xp-proof-desktop.png` });
await page.mouse.move(40, 110, { steps: 3 });
await sleep(220);

// ---------- 11. magnetic pull on a metric button ----------
const magBefore = await page.evaluate((sel) => document.querySelector(sel).style.transform, statSel);
const magBox = await (await page.$(statSel)).boundingBox();
await page.mouse.move(magBox.x + magBox.width / 2 + 30, magBox.y + magBox.height / 2, { steps: 6 });
await sleep(350);
const magAfter = await page.evaluate((sel) => document.querySelector(sel).style.transform, statSel);
check('magnetic spring engages on metric button', Boolean(magAfter) && magAfter !== magBefore, magAfter);
await page.mouse.move(40, 110, { steps: 3 });

await page.screenshot({ path: `${SHOTS}/13-xp-desktop.png` });

// ---------- 12. desktop fits viewport (no clipped ledger) ----------
const desktopFit = await page.evaluate(() => {
  const rows = [...document.querySelectorAll('#stage-act3 .xr-edu-row')];
  const last = rows[rows.length - 1].getBoundingClientRect();
  const stats = [...document.querySelectorAll('#stage-act3 .xr-stat')];
  const statOk = stats.every((b) => { const r = b.getBoundingClientRect(); return r.height >= 24 && r.left >= 0 && r.right <= 1440; });
  return { inside: last.bottom <= window.innerHeight && last.top >= 0, statOk, sw: document.documentElement.scrollWidth };
});
check('desktop Record Room fully inside viewport', desktopFit.inside && desktopFit.statOk && desktopFit.sw <= 1440, JSON.stringify(desktopFit));

// ---------- 13. handoff to act 4 ----------
await jumpTo(page, 0.985);
const handoff = await page.evaluate(() => ({
  a3: document.getElementById('stage-act3').classList.contains('stage-active'),
  a34: document.getElementById('stage-act34').classList.contains('stage-active'),
  a35: document.getElementById('stage-act35').classList.contains('stage-active'),
  a4: document.getElementById('stage-act4').classList.contains('stage-active'),
}));
check('Record Room hands off to The Next Frame at 0.985', !handoff.a3 && !handoff.a34 && !handoff.a35 && handoff.a4, JSON.stringify(handoff));

// ---------- 14. mobile 390px — ledger fits + tap-to-trace ----------
await page.setViewport({ width: 390, height: 844 });
await sleep(700);
await jumpTo(page, 0.915);
const mobile = await page.evaluate(() => {
  const stage = document.getElementById('stage-act3');
  const grid = stage.querySelector('.xr-grid');
  const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  const rows = [...stage.querySelectorAll('.xr-edu-row')];
  const last = rows[rows.length - 1].getBoundingClientRect();
  const bullets = [...stage.querySelectorAll('.xr-bullets li')];
  const lastBullet = bullets[bullets.length - 1].getBoundingClientRect();
  const desc = stage.querySelector('.xr-desc');
  const descStyle = getComputedStyle(desc);
  const descRect = desc.getBoundingClientRect();
  const stats = [...stage.querySelectorAll('.xr-stat')];
  return {
    active: stage.classList.contains('stage-active'),
    cols,
    lastEduBottom: last.bottom,
    lastBulletBottom: lastBullet.bottom,
    vh: window.innerHeight,
    sw: document.documentElement.scrollWidth,
    statHeights: stats.map((b) => Math.round(b.getBoundingClientRect().height)),
    statWidths: stats.map((b) => Math.round(b.getBoundingClientRect().width)),
    descFoldedAccessible: descStyle.display !== 'none'
      && descStyle.visibility !== 'hidden'
      && descStyle.position === 'absolute'
      && descRect.width <= 1 && descRect.height <= 1
      && descStyle.overflow === 'hidden'
      && descStyle.clipPath !== 'none'
      && desc.textContent.trim().length > 0,
  };
});
check('mobile Record Room activates', mobile.active);
check('mobile grid collapses to single column', mobile.cols === 1, `${mobile.cols} cols`);
check('mobile intro copy visually folded but accessible', mobile.descFoldedAccessible);
check('mobile education rows inside viewport', mobile.lastEduBottom <= mobile.vh && mobile.lastEduBottom > 0, `bottom=${Math.round(mobile.lastEduBottom)}/${mobile.vh}`);
check('mobile last bullet inside viewport', mobile.lastBulletBottom <= mobile.vh && mobile.lastBulletBottom > 0, `bottom=${Math.round(mobile.lastBulletBottom)}/${mobile.vh}`);
check('mobile metric buttons ≥44px tall and inside width', mobile.statHeights.every((h) => h >= 44) && mobile.statWidths.every((w) => w > 0) && mobile.sw <= 390, JSON.stringify({ heights: mobile.statHeights, widths: mobile.statWidths, sw: mobile.sw }));

await page.click('.xr-stat[data-proof="futurix-0"]');
await sleep(350);
const tap = await page.evaluate(() => {
  const stage = document.getElementById('stage-act3');
  const source = stage.querySelector('.xr-stat[data-proof="futurix-0"]');
  const afterStyle = getComputedStyle(source, '::after');
  return {
    probe: window.__xpProbe(),
    lineDisplay: getComputedStyle(document.getElementById('xr-proof-line')).display,
    afterContent: afterStyle.content,
    afterOpacity: afterStyle.opacity,
    afterPos: afterStyle.position,
    sourcePressed: source.getAttribute('aria-pressed'),
    otherPressed: stage.querySelector('.xr-stat[data-proof="futurix-1"]').getAttribute('aria-pressed'),
    target: stage.querySelector('.xr-bullets li[data-proof="futurix-0"]').className,
    record: stage.querySelector('.xr-entry[data-record="futurix"]').className,
    status: document.getElementById('proof-trace-status').textContent,
  };
});
check('mobile tap pins trace with edge highlight', tap.probe.tracing && tap.probe.traceSource === 'pinned' && tap.probe.pinned === 'futurix-0' && tap.sourcePressed === 'true' && tap.otherPressed === 'false', JSON.stringify({ source: tap.probe.traceSource, pinned: tap.probe.pinned }));
check('mobile uses blue edge rule + PROOF flag instead of connector', tap.lineDisplay === 'none' && tap.afterContent.includes('PROOF') && parseFloat(tap.afterOpacity) > 0.9 && tap.afterPos === 'absolute' && tap.target.includes('is-proof-target') && tap.record.includes('is-proof-record'), JSON.stringify({ line: tap.lineDisplay, flag: tap.afterContent, op: tap.afterOpacity }));
check('mobile status announces trace after tap', tap.status.includes('30+ Interns Mentored') && tap.status.includes('Data Science / AI Mentor'), tap.status.slice(0, 80));
await page.click('.xr-stat[data-proof="futurix-0"]');
await sleep(280);
const untap = await page.evaluate(() => ({ probe: window.__xpProbe(), tracingClass: document.getElementById('stage-act3').classList.contains('is-tracing') }));
check('second tap clears pinned trace', !untap.probe.tracing && !untap.probe.pinned && !untap.tracingClass);
await page.screenshot({ path: `${SHOTS}/14-xp-mobile.png` });

// ---------- hygiene (desktop page) ----------
check('no console errors', page._errors.length === 0, page._errors.slice(0, 2).join(' | '));
check('no same-origin 404s', page._failed404.length === 0, page._failed404.slice(0, 2).join(' | '));
await page.close();

// ---------- 15. reduced-motion parity: instant state, static metrics ----------
const rm = await browser.newPage();
instrument(rm);
await rm.setViewport({ width: 1440, height: 900 });
await rm.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await boot(rm);
await jumpTo(rm, 0.915, 0.005);
await sleep(300);
const rmInfo = await rm.evaluate(() => {
  const stage = document.getElementById('stage-act3');
  const stat = stage.querySelector('.xr-stat');
  const view = getComputedStyle(stage);
  return {
    active: stage.classList.contains('stage-active'),
    statText: [...stage.querySelectorAll('.xr-stat-val')].map((e) => e.textContent.trim()),
    statOpacity: getComputedStyle(stat).opacity,
    statTransition: getComputedStyle(stat).transitionDuration,
    rulerOpacity: getComputedStyle(stage.querySelector('.xr-ruler')).opacity,
    viewTransform: view.transform,
    viewTransition: view.transitionDuration,
    p3: parseFloat(stage.style.getPropertyValue('--act3-p')),
    probe: window.__xpProbe(),
  };
});
check('reduced motion: metrics land instantly, no transitions', rmInfo.active && rmInfo.statText.join(',') === '30+,100+,20%,15+' && rmInfo.statOpacity === '1' && rmInfo.statTransition.split(',').every((d) => parseFloat(d) === 0) && rmInfo.probe.settled === true, JSON.stringify({ text: rmInfo.statText, op: rmInfo.statOpacity, tr: rmInfo.statTransition }));
check('reduced motion: room travel cut is instant', rmInfo.viewTransform === 'none' && rmInfo.viewTransition.split(',').every((d) => parseFloat(d) === 0) && rmInfo.rulerOpacity === '1', JSON.stringify({ t: rmInfo.viewTransform, tr: rmInfo.viewTransition }));
await rm.evaluate(() => document.querySelector('.xr-stat[data-proof="futurix-0"]').focus());
await sleep(150);
const rmTrace = await rm.evaluate(() => {
  const path = document.getElementById('xr-proof-path');
  const ps = getComputedStyle(path);
  const line = document.getElementById('xr-proof-line');
  return {
    probe: window.__xpProbe(),
    tracing: line.classList.contains('is-tracing'),
    d: path.getAttribute('d'),
    pathTransition: ps.transitionDuration,
    lineOpacity: getComputedStyle(line).opacity,
    strokeDashoffset: ps.strokeDashoffset,
  };
});
check('reduced motion: proof trace highlights instantly without draw animation', rmTrace.probe.tracing && rmTrace.probe.traceProof === 'futurix-0' && /^M .* C /.test(rmTrace.d || '') && rmTrace.tracing && rmTrace.lineOpacity === '1' && rmTrace.pathTransition.split(',').every((d) => parseFloat(d) === 0) && parseFloat(rmTrace.strokeDashoffset) === 0, JSON.stringify({ tr: rmTrace.pathTransition, off: rmTrace.strokeDashoffset }));
check('reduced-motion page no console errors or 404s', rm._errors.length === 0 && rm._failed404.length === 0, [...rm._errors, ...rm._failed404].slice(0, 2).join(' | '));
await rm.close();

const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
