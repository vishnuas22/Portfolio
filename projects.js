// ==========================================================================
// THE PROJECT REEL — data, scene builder & controller (scroll-driven)
// ==========================================================================
// To add a project: append an object here. Scenes, dots, counter, keyboard nav
// and drag physics all derive automatically. Visuals are generated as bespoke
// editorial evidence plates from the project data, so a new project gets a
// designed plate with zero image assets (its `image` field stays optional).
// Skill chips: `icon` = file in /public/icons, or `glyph` + `tint` for
// technologies with no official brand mark.

export const REEL_RANGE = { start: 0.48, end: 0.86 };

const PROJECTS_DATA = [
  {
    id: 'cogni',
    title: 'Cogni',
    subtitle: 'The Second Brain',
    period: 'Aug 2026 — Sep 2026',
    hue: '#2997ff',
    blurb: 'Cogni shows you what you already knew but forgot you knew — a personal knowledge engine that captures what you read, think, and create, then uses AI to surface the connections you\'d miss.',
    problem: 'What you read, think, and create is scattered across tools — so the connections between ideas go missing.',
    system: 'A local-first knowledge engine: capture notes and sources, store embeddings, and let AI surface non-obvious links. Next.js 16, Prisma, SQLite/PostgreSQL and NextAuth.',
    highlights: [
      'Captures everything you read, think and create',
      'AI surfaces connections you\'d miss on your own',
      'Local-first capture, privacy by design',
    ],
    metrics: [],
    skills: [
      { name: 'Next.js 16', icon: 'nextjs.svg' },
      { name: 'Turbopack', glyph: '⬢', tint: '#fdd663' },
      { name: 'Tailwind CSS', icon: 'tailwind.svg' },
      { name: 'shadcn/ui', icon: 'shadcn.svg' },
      { name: 'Prisma', icon: 'prisma-tint.svg' },
      { name: 'SQLite', icon: 'sqlite-tint.svg' },
      { name: 'PostgreSQL', icon: 'postgresql.svg' },
      { name: 'NextAuth.js', glyph: '✪', tint: '#8ab4f8' },
    ],
  },
  {
    id: 'masterx',
    title: 'MasterX',
    subtitle: 'Adaptive Personalized Learning AI Engine',
    period: 'Emotion-Aware · RAG · Multi-Agent',
    hue: '#2997ff',
    image: 'masterx.jpeg',
    blurb: 'A sophisticated emotion-aware learning platform with custom ML models — real-time cognitive-load detection prevents overwhelm while adaptive difficulty keeps every learner in flow.',
    problem: 'One-size-fits-all curricula overwhelm learners instead of keeping them in flow.',
    system: 'Real-time cognitive-load detection feeds semantic memory and RAG; multi-provider LLM routing and a synthetic classroom of autonomous agents adapt difficulty per learner.',
    highlights: [
      'Real-time emotion & cognitive-load detection',
      'Semantic memory, RAG engine & dual-process reasoning',
      'Multi-AI provider routing that intelligently cuts costs',
      'Synthetic Classroom of autonomous AI agents',
    ],
    metrics: [],
    skills: [
      { name: 'RAG', glyph: '⌘', tint: '#8ab4f8' },
      { name: 'LangGraph', icon: 'langgraph.svg' },
      { name: 'Qdrant', icon: 'qdrant.svg' },
      { name: 'LLMs', icon: 'googlegemini.svg' },
      { name: 'Docker', icon: 'docker.svg' },
      { name: 'MongoDB', icon: 'mongodb.svg' },
      { name: 'React', icon: 'react-brand.svg' },
      { name: 'FastAPI', icon: 'fastapi.svg' },
      { name: 'TypeScript', icon: 'typescript.svg' },
      { name: 'WebSocket', glyph: '⇌', tint: '#78d9ec' },
      { name: 'Vite', icon: 'vite.svg' },
      { name: 'BERT', icon: 'huggingface.svg' },
      { name: 'Redis', icon: 'redis.svg' },
      { name: 'PyTorch', icon: 'pytorch.svg' },
      { name: 'Scikit-learn', icon: 'scikitlearn.svg' },
    ],
  },
  {
    id: 'visible',
    title: 'VISIBLE',
    subtitle: 'Expert-Persona Candidate Evaluation',
    period: 'Jun 2024 — Aug 2024',
    hue: '#2997ff',
    blurb: 'Candidate evaluations based on their social profiles, conducted through expert personas — deployed Fireworks models for predictive analysis and documentation.',
    problem: 'Screening candidates from public professional signals is slow and inconsistent.',
    system: 'Expert-persona evaluation turns profiles into structured evidence — RAG with BERT, Llama-3-8B and Fireworks for predictive analysis and documentation.',
    highlights: [
      'Cut execution latency by up to 20% via optimized code',
      'Deployed Fireworks models for predictive analysis',
      '20% lift in decision-making efficiency with cross-functional teams',
    ],
    metrics: [
      { value: 20, suffix: '%', label: 'Faster execution' },
      { value: 20, suffix: '%', label: 'Decision efficiency' },
    ],
    skills: [
      { name: 'Fireworks Models', glyph: '✸', tint: '#fdd663' },
      { name: 'RAG', glyph: '⌘', tint: '#8ab4f8' },
      { name: 'BERT', icon: 'huggingface.svg' },
      { name: 'GPT', icon: 'openai.svg' },
      { name: 'Llama-3-8B', icon: 'meta-white.svg' },
      { name: 'Vector DBs', glyph: '▤', tint: '#f28b82' },
      { name: 'PostgreSQL', icon: 'postgresql.svg' },
      { name: 'Prisma', icon: 'prisma-tint.svg' },
      { name: 'Google Colab A100', icon: 'googlecolab.svg' },
      { name: 'Python', icon: 'python.svg' },
    ],
  },
  {
    id: 'radgen',
    title: 'RAD-GEN1',
    subtitle: 'AI-Powered Art Generation Platform',
    period: 'Jun 2024 — Jul 2024',
    hue: '#2997ff',
    image: 'radgen.jpeg',
    blurb: 'A Stable Diffusion art platform built on PyTorch, Hugging Face and Transformers — text-to-image, image-to-image and inpainting, with encoder-decoder and UNet pipelines for image quality.',
    problem: 'Turning a prompt or an existing image into usable artwork needs an approachable control surface.',
    system: 'Stable Diffusion on PyTorch, Hugging Face and Transformers — text-to-image, image-to-image and inpainting, with encoder-decoder + UNet pipelines behind Flask.',
    highlights: [
      '95% user satisfaction across generation modes',
      'Encoder-decoder + UNet pipelines, +20% model performance',
      'Flask front-end integration, +50% user engagement',
    ],
    metrics: [
      { value: 95, suffix: '%', label: 'User satisfaction' },
      { value: 50, suffix: '%', label: 'Engagement lift' },
      { value: 20, suffix: '%', label: 'Model performance' },
    ],
    skills: [
      { name: 'PyTorch', icon: 'pytorch.svg' },
      { name: 'Transformers', icon: 'huggingface.svg' },
      { name: 'Stable Diffusion', glyph: '✫', tint: '#fdd663' },
      { name: 'HTML5', icon: 'html5.svg' },
      { name: 'CSS', icon: 'css.svg' },
      { name: 'Flask', icon: 'flask-white.svg' },
    ],
  },
  {
    id: 'trends',
    title: 'Google Trends Analysis',
    subtitle: 'Strategic Market Intelligence',
    period: 'May 2024 — Jun 2024',
    hue: '#2997ff',
    image: 'trends.jpeg',
    blurb: 'Real-time and historical search behavior from 2004 to today — 80+ keywords across 60+ countries, turned into dashboards that drive strategic business decisions.',
    problem: 'Search demand shifts faster than teams can read it — strategy needs history and live signal in one view.',
    system: 'Google Trends APIs pull 2004–today search behavior for 80+ keywords across 60+ countries, shaped into interactive Power BI dashboards designed in Figma.',
    highlights: [
      '80+ keywords, 60+ countries, two decades of Trends data',
      'Interactive Power BI dashboards designed in Figma',
      'Competitive assessments defending market share',
    ],
    metrics: [
      { value: 80, suffix: '+', label: 'Keywords tracked' },
      { value: 60, suffix: '+', label: 'Countries' },
      { value: 40, suffix: '%', label: 'Engagement lift' },
      { value: 30, suffix: '%', label: 'Market-share impact' },
    ],
    skills: [
      { name: 'Google Trends APIs', glyph: '∿', tint: '#81c995' },
      { name: 'Power BI', icon: 'powerbi.svg' },
      { name: 'Figma', icon: 'figma.svg' },
      { name: 'Data Visualization', glyph: '▦', tint: '#78d9ec' },
      { name: 'REST APIs', glyph: '⇄', tint: '#8ab4f8' },
    ],
  },
  {
    id: 'segmentation',
    title: 'Customer Segmentation & CLV',
    subtitle: 'E-commerce Intelligence at Scale',
    period: 'Feb 2024 — Apr 2024',
    hue: '#2997ff',
    image: 'segmentation.jpeg',
    blurb: 'A million synthetic e-commerce shoppers, segmented with RFM, PCA and K-Means — then valued with an ensemble that lifted prediction accuracy to 94.6%.',
    problem: 'A million-shopper dataset has no obvious structure until behavior and lifetime value are modeled together.',
    system: 'Curated 1,000,000 synthetic shoppers, applied RFM, PCA and K-Means for behavioral segments, then tuned an ensemble (Random Forest, Naive Bayes, AdaBoost, KNN) for CLV.',
    highlights: [
      '1,000,000-user dataset curated from GPT, Kaggle & public sources',
      'RFM + PCA + K-Means behavioral segmentation, +30% customer experience',
      '94.6% prediction accuracy after rigorous hyperparameter tuning',
    ],
    metrics: [
      { value: 1, suffix: 'M', label: 'Users analyzed' },
      { value: 94.6, suffix: '%', label: 'Prediction accuracy' },
      { value: 40, suffix: '%', label: 'CLV prediction lift' },
    ],
    skills: [
      { name: 'K-Means Clustering', glyph: '◉', tint: '#4ec9d4' },
      { name: 'RFM', glyph: '▤', tint: '#8ab4f8' },
      { name: 'PCA', glyph: '⊹', tint: '#c58af9' },
      { name: 'Naive Bayes', glyph: '∷', tint: '#81c995' },
      { name: 'Random Forest', glyph: '⧉', tint: '#34a853' },
      { name: 'KNN', glyph: '⌖', tint: '#f28b82' },
      { name: 'AdaBoost', glyph: '⚡', tint: '#fdd663' },
      { name: 'GPT', icon: 'openai.svg' },
      { name: 'Kaggle', icon: 'kaggle.svg' },
      { name: 'Python', icon: 'python.svg' },
    ],
  },
];

function monogram(name) {
  const words = String(name || '')
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return '·';
  if (words.length > 1) return words.slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return words[0].slice(0, 2).replace(/^./, (c) => c.toUpperCase());
}

function skillChip(skill, j) {
  const delay = `--d:${(0.5 + j * 0.05).toFixed(2)}s`;
  if (skill.icon) {
    return `<span class="mini-bead" style="${delay}" title="${skill.name}" aria-label="${skill.name}"><img src="/icons/${skill.icon}" alt="${skill.name}" loading="lazy" draggable="false" onerror="this.parentNode.style.opacity='0.25';this.onerror=null;"></span>`;
  }
  return `<span class="mini-bead mini-glyph" style="${delay}" title="${skill.name}" aria-label="${skill.name}">${monogram(skill.name)}</span>`;
}

// ---------------------------------------------------------------------------
// EVIDENCE PLATES — code-generated editorial artwork (1200×750, single accent)
// ---------------------------------------------------------------------------
const escXml = (value) =>
  String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function plateShell(p, i, n, body, caption) {
  const num = String(i + 1).padStart(2, '0');
  const total = String(n).padStart(2, '0');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" role="img" aria-label="${escXml(p.title)} evidence plate">
  <defs>
    <radialGradient id="glow" cx="72%" cy="22%" r="82%">
      <stop offset="0%" stop-color="#2997ff" stop-opacity="0.20"/>
      <stop offset="52%" stop-color="#2997ff" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#2997ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="plateBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#111318"/>
      <stop offset="100%" stop-color="#08090c"/>
    </linearGradient>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1.5 1.5L8.5 5L1.5 8.5" fill="none" stroke="#2997ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <rect width="1200" height="750" fill="url(#plateBg)"/>
  <rect width="1200" height="750" fill="url(#grid)"/>
  <rect width="1200" height="750" fill="url(#glow)"/>
  <g font-family="'Helvetica Neue', Helvetica, Arial, sans-serif">
    <text x="64" y="70" fill="#8e8e93" font-size="15" font-weight="600" letter-spacing="3">FIG. ${num} / ${total}</text>
    <text x="1136" y="70" text-anchor="end" fill="#8e8e93" font-size="15" font-weight="600" letter-spacing="3">EVIDENCE PLATE</text>
    <line x1="64" y1="96" x2="1136" y2="96" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1"/>
    ${body}
    <line x1="64" y1="664" x2="1136" y2="664" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1"/>
    <text x="64" y="704" fill="#8e8e93" font-size="18" font-weight="500">${escXml(caption)}</text>
    <text x="1136" y="704" text-anchor="end" fill="#5a5a60" font-size="14" font-weight="600" letter-spacing="2.5">${escXml(String(p.title || '').toUpperCase())}</text>
  </g>
</svg>`;
}

const PLATE_BODIES = {
  cogni() {
    const cx = 600;
    const cy = 372;
    const nodes = [
      { x: 240, y: 270, label: 'sources', lx: 240, ly: 306, anchor: 'middle' },
      { x: 330, y: 500, label: 'notes', lx: 330, ly: 537, anchor: 'middle' },
      { x: 560, y: 575, label: 'ideas', lx: 560, ly: 612, anchor: 'middle' },
      { x: 830, y: 520, label: 'embed', lx: 830, ly: 557, anchor: 'middle' },
      { x: 950, y: 290, label: 'recall', lx: 950, ly: 327, anchor: 'middle' },
      { x: 620, y: 150, label: 'capture', lx: 620, ly: 124, anchor: 'middle' },
    ];
    let out = `<circle cx="${cx}" cy="${cy}" r="124" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1" stroke-dasharray="2 9"/>`;
    nodes.forEach((nd) => {
      out += `<line x1="${cx}" y1="${cy}" x2="${nd.x}" y2="${nd.y}" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1"/>`;
    });
    out += `<path d="M 240 270 Q 600 210 950 290" fill="none" stroke="#2997ff" stroke-opacity="0.7" stroke-width="1.6" stroke-dasharray="7 9"/>`;
    out += `<circle cx="597" cy="253" r="5" fill="#2997ff"/>`;
    out += `<circle cx="${cx}" cy="${cy}" r="78" fill="#2997ff" fill-opacity="0.07" stroke="#2997ff" stroke-opacity="0.55" stroke-width="1.5"/>`;
    out += `<circle cx="${cx}" cy="${cy}" r="12" fill="#2997ff"/>`;
    out += `<text x="${cx}" y="${cy + 44}" text-anchor="middle" fill="#f5f5f7" font-size="13" font-weight="600" letter-spacing="2.4">AI-SURFACED</text>`;
    nodes.forEach((nd) => {
      out += `<circle cx="${nd.x}" cy="${nd.y}" r="10" fill="#0b0d11" stroke="#2997ff" stroke-width="1.7"/>`;
      out += `<circle cx="${nd.x}" cy="${nd.y}" r="3" fill="#2997ff"/>`;
      out += `<text x="${nd.lx}" y="${nd.ly}" text-anchor="${nd.anchor}" fill="#a1a1a6" font-size="17" font-weight="500">${nd.label}</text>`;
    });
    return out;
  },

  masterx() {
    const nodes = [
      { x: 600, y: 195, l1: 'EMOTION', l2: 'SIGNAL' },
      { x: 855, y: 360, l1: 'RAG', l2: 'MEMORY' },
      { x: 600, y: 525, l1: 'ADAPTIVE', l2: 'PATH' },
      { x: 345, y: 360, l1: 'ROUTING', l2: 'POLICY' },
    ];
    let out = `<circle cx="600" cy="360" r="78" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="3 8"/>`;
    out += `<text x="600" y="352" text-anchor="middle" fill="#8e8e93" font-size="13" font-weight="600" letter-spacing="3">ADAPTIVE</text>`;
    out += `<text x="600" y="378" text-anchor="middle" fill="#8e8e93" font-size="13" font-weight="600" letter-spacing="3">LOOP</text>`;
    const arcs = [
      'M 658 214 Q 764 246 818 314',
      'M 826 406 Q 772 486 662 512',
      'M 540 512 Q 434 486 389 412',
      'M 378 313 Q 430 246 536 214',
    ];
    arcs.forEach((d) => {
      out += `<path d="${d}" fill="none" stroke="#2997ff" stroke-width="1.8" stroke-linecap="round" marker-end="url(#arrow)"/>`;
    });
    nodes.forEach((nd) => {
      out += `<circle cx="${nd.x}" cy="${nd.y}" r="62" fill="#101216" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.2"/>`;
      out += `<text x="${nd.x}" y="${nd.y - 4}" text-anchor="middle" fill="#f5f5f7" font-size="13" font-weight="600" letter-spacing="1.2">${nd.l1}</text>`;
      out += `<text x="${nd.x}" y="${nd.y + 16}" text-anchor="middle" fill="#a1a1a6" font-size="13" font-weight="500" letter-spacing="1.2">${nd.l2}</text>`;
    });
    return out;
  },

  visible() {
    let out = `<text x="112" y="164" fill="#8e8e93" font-size="13" font-weight="600" letter-spacing="2.6">PUBLIC SIGNALS</text>`;
    const rows = [
      [300, 180, 0],
      [220, 260, 0],
      [340, 140, 1],
      [180, 220, 0],
      [260, 160, 0],
    ];
    rows.forEach((row, i) => {
      const y = 236 + i * 72;
      const accent = row[2] === 1;
      out += `<circle cx="134" cy="${y}" r="16" fill="none" stroke="${accent ? '#2997ff' : '#ffffff'}" stroke-opacity="${accent ? 0.8 : 0.22}" stroke-width="1.4"/>`;
      out += `<circle cx="134" cy="${y - 4}" r="4.5" fill="#ffffff" fill-opacity="${accent ? 0.55 : 0.24}"/>`;
      out += `<rect x="170" y="${y - 9}" width="${row[0]}" height="6" rx="3" fill="${accent ? '#2997ff' : '#ffffff'}" fill-opacity="${accent ? 0.72 : 0.2}"/>`;
      out += `<rect x="170" y="${y + 4}" width="${row[1]}" height="4" rx="2" fill="#ffffff" fill-opacity="0.09"/>`;
    });
    out += `<text x="112" y="606" fill="#8e8e93" font-size="15" font-weight="500">Public profiles mapped into structured evidence</text>`;
    out += `<line x1="600" y1="136" x2="600" y2="628" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1"/>`;

    out += `<text x="660" y="164" fill="#8e8e93" font-size="13" font-weight="600" letter-spacing="2.6">EXPERT PERSONAS</text>`;
    const cols = [712, 832, 952, 1072];
    const heights = [132, 168, 104, 190];
    cols.forEach((cx, i) => {
      const h = heights[i];
      const accent = i === 3;
      out += `<rect x="${cx - 11}" y="232" width="22" height="208" rx="11" fill="#ffffff" fill-opacity="0.06"/>`;
      out += `<rect x="${cx - 11}" y="${440 - h}" width="22" height="${h}" rx="11" fill="${accent ? '#2997ff' : '#ffffff'}" fill-opacity="${accent ? 0.86 : 0.24}"/>`;
      out += `<text x="${cx}" y="474" text-anchor="middle" fill="#8e8e93" font-size="13" font-weight="600">P${i + 1}</text>`;
    });
    out += `<text x="660" y="548" fill="#f5f5f7" font-size="40" font-weight="700">20%</text>`;
    out += `<text x="660" y="576" fill="#8e8e93" font-size="14" font-weight="500">faster execution</text>`;
    out += `<text x="892" y="548" fill="#f5f5f7" font-size="40" font-weight="700">20%</text>`;
    out += `<text x="892" y="576" fill="#8e8e93" font-size="14" font-weight="500">decision efficiency</text>`;
    return out;
  },

  radgen() {
    const xs = [112, 326, 540, 754, 968];
    const y = 200;
    const s = 168;
    const tile = (x, inner, rx) =>
      `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${rx || 18}" fill="#0d1017"/>${inner}<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${rx || 18}" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1"/>`;

    let out = `<defs><linearGradient id="artSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0a1220"/><stop offset="100%" stop-color="#05070b"/></linearGradient></defs>`;

    // 0 — noise
    let noise = '';
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const px = xs[0] + 20 + c * 16;
        const py = y + 20 + r * 16;
        const k = (r * 7 + c * 11) % 9;
        noise += `<circle cx="${px}" cy="${py}" r="${1.4 + (k % 3) * 0.9}" fill="#ffffff" opacity="${(0.08 + k * 0.045).toFixed(2)}"/>`;
      }
    }
    out += tile(xs[0], noise);

    // 1 — denoise
    let denoise = '';
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const px = xs[1] + 26 + c * 23 + ((r * 5) % 3) * 3;
        const py = y + 26 + r * 23 + ((c * 3) % 4) * 2;
        const k = (r * 5 + c * 9) % 7;
        denoise += `<circle cx="${px}" cy="${py}" r="${3 + (k % 4) * 1.6}" fill="${k % 3 === 0 ? '#2997ff' : '#ffffff'}" opacity="${(0.06 + k * 0.035).toFixed(2)}"/>`;
      }
    }
    out += tile(xs[1], denoise, 26);

    // 2 — latent
    let latent = `<circle cx="${xs[2] + 78}" cy="${y + 92}" r="52" fill="#2997ff" opacity="0.22"/>`;
    latent += `<circle cx="${xs[2] + 104}" cy="${y + 74}" r="30" fill="#2997ff" opacity="0.3"/>`;
    latent += `<circle cx="${xs[2] + 56}" cy="${y + 116}" r="24" fill="#ffffff" opacity="0.12"/>`;
    latent += `<rect x="${xs[2] + 24}" y="${y + 128}" width="120" height="16" rx="8" fill="#ffffff" opacity="0.08"/>`;
    out += tile(xs[2], latent, 30);

    // 3 — structure
    let structure = `<rect x="${xs[3]}" y="${y}" width="${s}" height="${s}" rx="20" fill="url(#artSky)"/>`;
    structure += `<circle cx="${xs[3] + 116}" cy="${y + 52}" r="21" fill="#2997ff" opacity="0.9"/>`;
    structure += `<polygon points="${xs[3] + 8},${y + 160} ${xs[3] + 58},${y + 84} ${xs[3] + 98},${y + 138} ${xs[3] + 126},${y + 104} ${xs[3] + 162},${y + 160}" fill="#ffffff" opacity="0.14"/>`;
    structure += `<path d="M ${xs[3] + 16} ${y + 152} Q ${xs[3] + 84} ${y + 136} ${xs[3] + 154} ${y + 150}" fill="none" stroke="#ffffff" stroke-opacity="0.32" stroke-width="2"/>`;
    out += tile(xs[3], structure, 20);

    // 4 — image
    let image = `<rect x="${xs[4]}" y="${y}" width="${s}" height="${s}" rx="18" fill="url(#artSky)"/>`;
    image += `<circle cx="${xs[4] + 114}" cy="${y + 54}" r="24" fill="#2997ff"/>`;
    image += `<circle cx="${xs[4] + 114}" cy="${y + 54}" r="42" fill="#2997ff" opacity="0.18"/>`;
    image += `<polygon points="${xs[4] + 2},${y + 164} ${xs[4] + 56},${y + 76} ${xs[4] + 94},${y + 126} ${xs[4] + 126},${y + 96} ${xs[4] + 168},${y + 164}" fill="#0a0d13"/>`;
    image += `<polygon points="${xs[4] + 56},${y + 76} ${xs[4] + 76},${y + 106} ${xs[4] + 48},${y + 116}" fill="#2997ff" opacity="0.5"/>`;
    image += `<path d="M ${xs[4] + 18} ${y + 150} Q ${xs[4] + 84} ${y + 128} ${xs[4] + 152} ${y + 148}" fill="none" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2"/>`;
    out += tile(xs[4], image, 18);

    const labels = ['noise', 'denoise', 'latent', 'structure', 'image'];
    xs.forEach((x, i) => {
      out += `<text x="${x + s / 2}" y="404" text-anchor="middle" fill="${i === 4 ? '#f5f5f7' : '#8e8e93'}" font-size="15" font-weight="500">${labels[i]}</text>`;
    });
    for (let i = 0; i < 4; i++) {
      out += `<line x1="${xs[i] + s + 6}" y1="${y + s / 2}" x2="${xs[i + 1] - 10}" y2="${y + s / 2}" stroke="#2997ff" stroke-opacity="0.75" stroke-width="1.6" marker-end="url(#arrow)"/>`;
    }
    const modes = [
      [112, 'TEXT → IMAGE', 'prompt to pixels'],
      [440, 'IMAGE → IMAGE', 'guided variation'],
      [790, 'INPAINT', 'masked edits'],
    ];
    modes.forEach(([x, title, sub]) => {
      out += `<circle cx="${x + 6}" cy="512" r="4" fill="#2997ff"/>`;
      out += `<text x="${x + 22}" y="518" fill="#f5f5f7" font-size="15" font-weight="600" letter-spacing="2">${title}</text>`;
      out += `<text x="${x + 22}" y="544" fill="#8e8e93" font-size="14" font-weight="500">${sub}</text>`;
    });
    out += `<line x1="398" y1="500" x2="398" y2="548" stroke="#ffffff" stroke-opacity="0.1"/>`;
    out += `<line x1="748" y1="500" x2="748" y2="548" stroke="#ffffff" stroke-opacity="0.1"/>`;
    return out;
  },

  trends() {
    let out = `<text x="112" y="150" fill="#8e8e93" font-size="14" font-weight="500">relative search interest</text>`;
    out += `<text x="1088" y="150" text-anchor="end" fill="#f5f5f7" font-size="17" font-weight="600">80+ keywords · 60+ countries</text>`;
    out += `<text x="1088" y="176" text-anchor="end" fill="#5a5a60" font-size="13" font-weight="500">illustrative shape</text>`;
    [235, 310, 385, 460, 535].forEach((y) => {
      out += `<line x1="112" y1="${y}" x2="1088" y2="${y}" stroke="#ffffff" stroke-opacity="0.06"/>`;
    });
    const main = 'M 112 500 C 220 480 280 430 380 442 S 560 340 660 372 S 860 250 950 268 S 1050 220 1088 232';
    out += `<path d="${main} L 1088 560 L 112 560 Z" fill="#2997ff" fill-opacity="0.09"/>`;
    out += `<path d="M 112 452 C 240 500 320 380 430 400 S 620 430 720 330 S 900 330 990 300 S 1060 260 1088 272" fill="none" stroke="#f5f5f7" stroke-opacity="0.26" stroke-width="2"/>`;
    out += `<path d="M 112 520 C 250 500 360 500 470 480 S 690 500 790 430 S 960 420 1088 390" fill="none" stroke="#f5f5f7" stroke-opacity="0.15" stroke-width="1.8"/>`;
    out += `<path d="${main}" fill="none" stroke="#2997ff" stroke-width="3" stroke-linecap="round"/>`;
    out += `<line x1="742" y1="208" x2="742" y2="560" stroke="#2997ff" stroke-opacity="0.35" stroke-dasharray="4 7"/>`;
    out += `<circle cx="742" cy="338" r="14" fill="none" stroke="#2997ff" stroke-opacity="0.4"/>`;
    out += `<circle cx="742" cy="338" r="6" fill="#2997ff" stroke="#0b0d11" stroke-width="2"/>`;
    out += `<text x="762" y="330" fill="#2997ff" font-size="13" font-weight="600" letter-spacing="1.5">TODAY</text>`;
    [['2004', 112, 'start'], ['2012', 430, 'middle'], ['2020', 740, 'middle'], ['TODAY', 1088, 'end']].forEach(([label, x, anchor]) => {
      out += `<text x="${x}" y="594" text-anchor="${anchor}" fill="#8e8e93" font-size="14" font-weight="500" letter-spacing="1">${label}</text>`;
    });
    return out;
  },

  segmentation() {
    let out = '';
    [270, 350, 430, 510].forEach((y) => {
      out += `<line x1="112" y1="${y}" x2="800" y2="${y}" stroke="#ffffff" stroke-opacity="0.06"/>`;
    });
    [250, 390, 530, 670].forEach((x) => {
      out += `<line x1="${x}" y1="190" x2="${x}" y2="580" stroke="#ffffff" stroke-opacity="0.05"/>`;
    });
    const clusters = [
      [235, 300, 58, '#2997ff'],
      [365, 480, 54, '#2997ff'],
      [545, 270, 56, '#2997ff'],
      [690, 455, 52, '#f5f5f7'],
      [455, 365, 48, '#2997ff'],
    ];
    clusters.forEach(([cx, cy, rad, col], ci) => {
      out += `<circle cx="${cx}" cy="${cy}" r="${rad + 18}" fill="${col}" opacity="0.05"/>`;
      for (let k = 0; k < 18; k++) {
        const ang = k * 2.399963 + ci * 0.7;
        const rr = Math.sqrt((k + 1) / 18) * rad;
        const px = (cx + Math.cos(ang) * rr).toFixed(1);
        const py = (cy + Math.sin(ang) * rr * 0.86).toFixed(1);
        const op = col === '#2997ff'
          ? (0.32 + ((k * 7 + ci * 3) % 10) / 16).toFixed(2)
          : (0.2 + ((k * 5 + ci) % 8) / 22).toFixed(2);
        out += `<circle cx="${px}" cy="${py}" r="${3 + ((k + ci) % 3)}" fill="${col}" opacity="${op}"/>`;
      }
    });
    out += `<text x="860" y="188" fill="#8e8e93" font-size="13" font-weight="600" letter-spacing="2.6">SEGMENTS</text>`;
    const legend = [
      ['RFM', 'behavioural features'],
      ['PCA', 'dimensionality'],
      ['K-Means', 'customer clusters'],
      ['Ensemble', 'CLV model'],
    ];
    legend.forEach(([title, sub], i) => {
      const y = 248 + i * 64;
      out += `<circle cx="868" cy="${y - 6}" r="5" fill="#2997ff" opacity="${(1 - i * 0.18).toFixed(2)}"/>`;
      out += `<text x="890" y="${y}" fill="#f5f5f7" font-size="19" font-weight="600">${title}</text>`;
      out += `<text x="890" y="${y + 22}" fill="#8e8e93" font-size="14" font-weight="500">${sub}</text>`;
    });
    out += `<text x="860" y="540" fill="#f5f5f7" font-size="46" font-weight="700">94.6%</text>`;
    out += `<text x="860" y="568" fill="#8e8e93" font-size="15" font-weight="500">prediction accuracy</text>`;
    out += `<text x="1088" y="150" text-anchor="end" fill="#f5f5f7" font-size="17" font-weight="600">1,000,000 shoppers</text>`;
    out += `<text x="1088" y="176" text-anchor="end" fill="#5a5a60" font-size="13" font-weight="500">synthetic dataset</text>`;
    return out;
  },

  default(p) {
    const initials = monogram(p.title);
    return `<circle cx="600" cy="350" r="118" fill="#2997ff" fill-opacity="0.07" stroke="#2997ff" stroke-opacity="0.5" stroke-width="1.5"/>
      <text x="600" y="384" text-anchor="middle" fill="#f5f5f7" font-size="76" font-weight="600" letter-spacing="-2">${escXml(initials)}</text>
      <line x1="240" y1="560" x2="960" y2="560" stroke="#ffffff" stroke-opacity="0.12"/>
      <text x="600" y="612" text-anchor="middle" fill="#8e8e93" font-size="16" font-weight="500">${escXml(p.subtitle || 'Project evidence plate')}</text>`;
  },
};

function buildEvidencePlate(p, i, n) {
  const maker = PLATE_BODIES[p.id] || PLATE_BODIES.default;
  let body = '';
  try {
    body = maker(p);
  } catch (err) {
    body = PLATE_BODIES.default(p);
  }
  const caption = (p.skills || []).slice(0, 4).map((s) => s.name).join(' · ') || p.subtitle || '';
  const svg = plateShell(p, i, n, body, caption);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function sceneBriefHTML(p) {
  const problem = p.problem || p.blurb || '';
  const system = p.system || (p.problem ? p.blurb : '') || '';
  return `
        <div class="scene-brief">
          <p class="scene-problem"><span class="scene-label">Problem</span>${problem}</p>
          ${system ? `<p class="scene-blurb"><span class="scene-label">System</span>${system}</p>` : `<p class="scene-blurb">${p.blurb}</p>`}
          <div class="scene-evidence">
            <span class="scene-label">Evidence</span>
            <ul class="scene-highlights">${(p.highlights || []).map((h) => `<li>${h}</li>`).join('')}</ul>
          </div>
        </div>`;
}

export function initProjectReel({ stage, scrollToProgress }) {
  if (!stage) return { update() {}, setActive() {} };

  const track = stage.querySelector('.reel-track');
  const dotsWrap = stage.querySelector('.reel-dots');
  const counterCur = stage.querySelector('.reel-counter-cur');
  const counterTotal = stage.querySelector('.reel-counter-total');
  const progressFill = stage.querySelector('.reel-progress-fill');
  const hint = stage.querySelector('.reel-hint');
  const prevBtn = stage.querySelector('.reel-arrow.prev');
  const nextBtn = stage.querySelector('.reel-arrow.next');

  const N = PROJECTS_DATA.length;
  if (counterTotal) counterTotal.textContent = String(N).padStart(2, '0');

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // ----- build scenes -----
  const scenes = PROJECTS_DATA.map((p, i) => {
    const el = document.createElement('article');
    el.className = 'reel-scene';
    el.style.setProperty('--sc-hue', p.hue);
    el.style.left = '0'; // all scenes share one stage; crossfade replaces the pan

    const num = String(i + 1).padStart(2, '0');
    const poster = `/projects/${p.id}.svg`;
    // Bespoke code-generated evidence plate — deterministic, self-contained,
    // sharp at any DPR, and zero image payloads to download.
    const stillSrc = buildEvidencePlate(p, i, N);

    const metricsHTML = p.metrics && p.metrics.length
      ? `<div class="scene-metrics">${p.metrics.map((m, j) => `
          <div class="scene-metric" style="--d:${(0.42 + j * 0.07).toFixed(2)}s">
            <span class="metric-count" data-val="${m.value}" data-suffix="${m.suffix || ''}">0${m.suffix || ''}</span>
            <span class="metric-lbl">${m.label}</span>
          </div>`).join('')}</div>`
      : '';

    el.innerHTML = `
      <div class="scene-copy">
        <div class="scene-eyebrow"><span class="scene-num">SCENE ${num}</span><span class="scene-period">${p.period}</span></div>
        <h3 class="scene-title">${p.title}</h3>
        <p class="scene-subtitle">${p.subtitle}</p>
        ${sceneBriefHTML(p)}
        ${metricsHTML}
        <div class="scene-skills" aria-label="${p.title} stack and tools">${p.skills.map((s, j) => skillChip(s, j)).join('')}</div>
      </div>
      <div class="scene-visual">
        <div class="still-wrap">
          <div class="still-tilt">
            <div class="still-frame">
              <img class="still-img" src="${stillSrc}" alt="${p.title} — evidence plate" loading="lazy" decoding="async" draggable="false"
                onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='${poster}';}else{const f=document.createElement('div');f.className='still-fallback';f.textContent='${p.title.charAt(0)}';f.style.background='radial-gradient(circle at 40% 30%, color-mix(in srgb, var(--sc-hue, #2997ff) 30%, #0b0d12), #0b0d12)';this.replaceWith(f);}">
              <span class="still-glare" aria-hidden="true"></span>
            </div>
            <span class="still-glow" style="background: radial-gradient(circle at 50% 50%, ${p.hue}, transparent 70%)"></span>
          </div>
          <div class="still-caption"><span>${p.title} · Evidence plate</span><span class="still-frame-tag">SCENE ${num}</span></div>
        </div>
      </div>`;

    const copy = el.querySelector('.scene-copy');
    if (copy) {
      copy.tabIndex = 0;
      copy.setAttribute('role', 'region');
      copy.setAttribute('aria-label', `${p.title} project details`);
    }

    track.appendChild(el);
    return { el, tiltEl: el.querySelector('.still-tilt'), stillWrap: el.querySelector('.still-wrap') };
  });

  // ----- dots -----
  const dots = PROJECTS_DATA.map((p, i) => {
    const d = document.createElement('button');
    d.className = 'reel-dot';
    d.setAttribute('aria-label', `Go to ${p.title}`);
    d.addEventListener('click', () => goToScene(i));
    dotsWrap.appendChild(d);
    return d;
  });

  // ----- state -----
  let active = false;
  let sub = 0;
  let displayPos = 0;
  let curIdx = -1;
  let dragPx = 0;
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  let tiltRaf = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileReelQuery = window.matchMedia('(max-width: 900px)');

  function goToScene(i) {
    const c = clamp(i, 0, N - 1);
    const span = Math.max(1, N - 1); // guard: never divide by zero
    scrollToProgress(REEL_RANGE.start + (c / span) * (REEL_RANGE.end - REEL_RANGE.start));
    if (hint) hint.classList.add('seen');
  }

  function runCountUp(root) {
    root.querySelectorAll('.metric-count').forEach((el) => {
      const val = parseFloat(el.dataset.val);
      const suffix = el.dataset.suffix || '';
      const decimals = (String(el.dataset.val).split('.')[1] || '').length;
      const t0 = performance.now();
      const dur = 900;
      function step(t) {
        const k = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - k, 3);
        el.textContent = (val * e).toFixed(decimals) + suffix;
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function setActiveScene(i) {
    if (i === curIdx) return;
    curIdx = i;
    scenes.forEach(({ el }, j) => el.classList.toggle('is-active', j === i));
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
    if (counterCur) counterCur.textContent = String(i + 1).padStart(2, '0');
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === N - 1;
    runCountUp(scenes[i].el);
  }

  // ----- render: reel pan + per-scene fade/parallax -----
  function render() {
    if (mobileReelQuery.matches) {
      // Phone layout: stick the nearest scene to the viewport centre instead
      // of translating the whole track. No scene is ever half-offscreen.
      const idx = clamp(Math.round(displayPos), 0, N - 1);
      track.style.transform = 'translate3d(0,0,0)';
      scenes.forEach(({ el, stillWrap }, i) => {
        const on = i === idx;
        el.style.left = '0';
        el.style.transform = 'none';
        el.style.visibility = on ? 'visible' : 'hidden';
        el.style.opacity = on ? '1' : '0';
        stillWrap.style.transform = 'none';
      });
      setActiveScene(idx);
      return;
    }

    // Desktop: all scenes share the stage and crossfade with a short (28px)
    // editorial drift. The old full-width horizontal pan pushed the active
    // scene's copy past the viewport edge mid-scrub, clipping text and stills.
    track.style.transform = 'translate3d(0,0,0)';
    scenes.forEach(({ el, stillWrap }, i) => {
      const d = i - displayPos;
      const ad = Math.abs(d);
      const vis = ad < 0.999;
      el.style.left = '0';
      el.style.visibility = vis ? 'visible' : 'hidden';
      if (vis) {
        el.style.opacity = String(clamp(1 - ad, 0, 1));
        el.style.transform = `translate3d(${(d * 28).toFixed(2)}px, 0, 0)`;
        stillWrap.style.transform = `translateX(${(d * -14).toFixed(2)}px)`;
      } else {
        el.style.opacity = '0';
      }
    });
    setActiveScene(clamp(Math.round(displayPos), 0, N - 1));
  }

  function update(s) {
    sub = clamp(s, 0, 1);
    const stageW = track.clientWidth || stage.clientWidth || window.innerWidth;
    const target = sub * (N - 1) + dragPx / stageW;
    if (reduceMotion) {
      // Reduced motion: cut between scenes instead of crossfading; the active
      // scene is always fully opaque and settled on the nearest projector gate.
      displayPos = clamp(Math.round(target), 0, N - 1);
    } else {
      displayPos += (target - displayPos) * 0.16;
      if (Math.abs(target - displayPos) < 0.0004) displayPos = target;
    }
    render();
    if (progressFill) progressFill.style.width = `${(sub * 100).toFixed(2)}%`;
  }

  function setActive(on) {
    if (on === active) return;
    active = on;
    stage.classList.toggle('reel-live', on);
    if (on) {
      displayPos = sub * (N - 1);
      render();
      startTilt();
    } else {
      stopTilt();
    }
  }

  // ----- tilt physics on THE STILL (spring-damped 3D + pointer glare) -----
  function tiltLoop() {
    tilt.x += (tilt.tx - tilt.x) * 0.08;
    tilt.y += (tilt.ty - tilt.y) * 0.08;
    const s = scenes[curIdx];
    if (s && s.tiltEl && !reduceMotion) {
      s.tiltEl.style.transform = `rotateX(${(tilt.y * -5).toFixed(3)}deg) rotateY(${(tilt.x * 6).toFixed(3)}deg)`;
      s.tiltEl.style.setProperty('--glare-x', `${(50 + tilt.x * 42).toFixed(2)}%`);
      s.tiltEl.style.setProperty('--glare-y', `${(30 + tilt.y * 34).toFixed(2)}%`);
    }
    tiltRaf = requestAnimationFrame(tiltLoop);
  }

  function startTilt() {
    if (!tiltRaf) tiltRaf = requestAnimationFrame(tiltLoop);
  }

  function stopTilt() {
    if (tiltRaf) { cancelAnimationFrame(tiltRaf); tiltRaf = null; }
  }

  // ----- drag-to-scrub with momentum snap -----
  let pointerId = null;
  let startX = 0;
  let lastX = 0;
  let lastT = 0;
  let vel = 0;

  track.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !active) return;
    // On phones the card copy is the scroll surface. Let vertical touch
    // scrolling reach the browser; navigation stays on the 44px arrows/dots.
    if (mobileReelQuery.matches) return;
    pointerId = e.pointerId;
    startX = lastX = e.clientX;
    lastT = performance.now();
    vel = 0;
    track.setPointerCapture(pointerId);
    if (hint) hint.classList.add('seen');
  });

  track.addEventListener('pointermove', (e) => {
    if (pointerId !== e.pointerId) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastT);
    vel = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastT = now;
    dragPx = clamp(e.clientX - startX, -180, 180);
  });

  function endDrag(e) {
    if (pointerId !== e.pointerId) return;
    pointerId = null;
    const flung = Math.abs(vel) > 0.55;
    if (dragPx < -70 || (flung && vel < 0)) goToScene(curIdx + 1);
    else if (dragPx > 70 || (flung && vel > 0)) goToScene(curIdx - 1);
    dragPx = 0; // lerp springs the reel back
  }

  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  // ----- keyboard navigation (while the reel is live) -----
  window.addEventListener('keydown', (e) => {
    if (!active) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); goToScene(curIdx + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goToScene(curIdx - 1); }
  });

  // ----- arrows + magnetic pull + tilt targets -----
  prevBtn.addEventListener('click', () => goToScene(curIdx - 1));
  nextBtn.addEventListener('click', () => goToScene(curIdx + 1));

  stage.addEventListener('pointermove', (e) => {
    const s = scenes[curIdx];
    if (s && s.tiltEl) {
      const r = s.tiltEl.getBoundingClientRect();
      if (r.width && r.height) {
        tilt.tx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
        tilt.ty = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
        s.tiltEl.style.setProperty('--glare-o', '1');
      }
    }
    [prevBtn, nextBtn].forEach((btn) => {
      const r = btn.getBoundingClientRect();
      if (!r.width) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);
      const pull = dist < 90 ? (1 - dist / 90) * 8 : 0;
      btn.style.transform = dist ? `translate(${(dx / dist) * pull}px, ${(dy / dist) * pull}px)` : '';
    });
  });

  stage.addEventListener('pointerleave', () => {
    tilt.tx = 0;
    tilt.ty = 0;
    scenes.forEach(({ tiltEl }) => tiltEl?.style.setProperty('--glare-o', '0'));
    [prevBtn, nextBtn].forEach((b) => { b.style.transform = ''; });
  });

  render();

  window.__reelProbe = () => ({ pos: displayPos, sub, n: N });
  return { update, setActive };
}