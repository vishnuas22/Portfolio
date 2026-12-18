// ==========================================================================
// ACT 1 INTERACTIVE EXHIBIT — illustrative latency budget
// ==========================================================================
// A transparent queueing sketch, clearly labelled "illustrative model — not a
// benchmark". Sliders (cache hit, batch size, concurrency) drive a small
// deterministic model and update p50/p95/throughput/cost plus the SVG flow.
// Pure UI math: no network, no invented benchmark claims.

export function initLatencyLab() {
  const root = document.getElementById('latency-lab');
  if (!root) return { update() {} };

  const cache = document.getElementById('lab-cache');
  const batch = document.getElementById('lab-batch');
  const conc = document.getElementById('lab-conc');
  const cacheOut = document.getElementById('lab-cache-out');
  const batchOut = document.getElementById('lab-batch-out');
  const concOut = document.getElementById('lab-conc-out');
  const p50El = document.getElementById('lab-p50');
  const p95El = document.getElementById('lab-p95');
  const tputEl = document.getElementById('lab-tput');
  const costEl = document.getElementById('lab-cost');
  const stateEl = document.getElementById('lab-state');
  const stageCache = document.getElementById('lab-stage-cache');
  const stageBatch = document.getElementById('lab-stage-batch');
  const stageStream = document.getElementById('lab-stage-stream');
  const summaryEl = document.getElementById('lab-summary');
  const flowEl = document.getElementById('lab-pipe-flow');
  if (!cache || !batch || !conc) return { update() {} };

  const fmtMs = (ms) => (ms >= 1000 ? `${(ms / 1000).toFixed(1)} s` : `${Math.round(ms)} ms`);
  const fmtTput = (n) => `${n < 10 ? n.toFixed(1) : Math.round(n)} req/s`;
  const fmtCost = (n) => `$${n >= 0.1 ? n.toFixed(2) : n >= 0.01 ? n.toFixed(3) : n.toFixed(4)}`;

  let last = null;
  let summaryTimer = 0;

  function compute() {
    const h = Number(cache.value) / 100;
    const B = Number(batch.value);
    const C = Number(conc.value);

    // Illustrative component costs (ms) and service capacity (req/s).
    const retrieval = (1 - h) * 180;
    const computeMs = 240 / Math.pow(B, 0.3) + 110;
    const service = retrieval + computeMs;
    const capacity = 16 * Math.pow(B, 0.62) * (1 + 0.35 * h);
    const offered = C * 1.35;
    const rho = offered / capacity;
    const queue =
      rho >= 0.999
        ? (rho - 0.999) * 2200 + 850
        : (rho / (1 - rho)) * service * 0.35;
    const p50 = service + queue * 0.45;
    const p95 = service * 1.35 + queue * 1.85;
    const tput = Math.min(offered, capacity);
    const cost = (2.4 / 3600 / Math.max(0.01, tput)) * 1000; // $ per 1K req
    let state = 'Healthy';
    let tone = 'healthy';
    if (rho >= 1) { state = 'Overloaded'; tone = 'bad'; }
    else if (rho >= 0.9) { state = 'Near saturation'; tone = 'warn'; }
    else if (rho >= 0.6) { state = 'Busy'; tone = 'busy'; }

    return { h, B, C, service, capacity, offered, rho, queue, p50, p95, tput, cost, state, tone };
  }

  function paint() {
    const m = compute();
    last = m;
    if (cacheOut) cacheOut.textContent = `${Math.round(m.h * 100)}%`;
    if (batchOut) batchOut.textContent = String(m.B);
    if (concOut) concOut.textContent = String(m.C);

    if (p50El) p50El.textContent = fmtMs(m.p50);
    if (p95El) p95El.textContent = fmtMs(m.p95);
    if (tputEl) tputEl.textContent = fmtTput(m.tput);
    if (costEl) costEl.textContent = fmtCost(m.cost);

    if (stateEl) {
      stateEl.textContent = m.state;
      stateEl.dataset.state = m.tone;
    }
    [cache, batch, conc].forEach((el) => {
      const min = Number(el.min);
      const max = Number(el.max);
      const pct = max > min ? ((Number(el.value) - min) / (max - min)) * 100 : 0;
      el.style.setProperty('--fill', `${pct.toFixed(1)}%`);
    });
    if (stageCache) stageCache.textContent = `${Math.round(m.h * 100)}% hit`;
    if (stageBatch) stageBatch.textContent = `batch ${m.B}`;
    if (stageStream) stageStream.textContent = `p95 ${fmtMs(m.p95)}`;

    // Visual flow speed follows throughput; saturation tints the rail.
    root.style.setProperty('--lab-flow', `${Math.max(0.35, Math.min(1.8, 2.2 - m.tput / 45)).toFixed(2)}s`);
    root.style.setProperty('--lab-rho', Math.max(0, Math.min(1, m.rho)).toFixed(3));
    root.dataset.tone = m.tone;
    if (flowEl) {
      flowEl.style.strokeDasharray = '4 10';
      flowEl.style.strokeDashoffset = '0';
    }

    clearTimeout(summaryTimer);
    summaryTimer = setTimeout(() => {
      if (summaryEl) {
        summaryEl.textContent = `${m.state}. p50 ${fmtMs(m.p50)}, p95 ${fmtMs(m.p95)}, throughput ${fmtTput(m.tput)}, estimated GPU cost ${fmtCost(m.cost)} per thousand requests. Illustrative model, not a benchmark.`;
      }
    }, 260);
  }

  [cache, batch, conc].forEach((el) => {
    el.addEventListener('input', paint);
    el.addEventListener('change', paint);
  });

  paint();

  window.__latencyProbe = () => ({
    ...last,
    values: {
      cache: Number(cache.value),
      batch: Number(batch.value),
      conc: Number(conc.value),
    },
    p50: p50El ? p50El.textContent : '',
    p95: p95El ? p95El.textContent : '',
    tput: tputEl ? tputEl.textContent : '',
    cost: costEl ? costEl.textContent : '',
    state: stateEl ? stateEl.textContent : '',
  });

  return { update: paint };
}
