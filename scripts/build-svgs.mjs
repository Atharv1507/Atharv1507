// Generates the animated SVGs used by README.md.
// Run: node scripts/build-svgs.mjs   (from the github-profile folder)
// Edit the DATA section below when your numbers or projects change, then re-run.

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
mkdirSync(OUT, { recursive: true });

// ---------- DATA ----------
const STATS = [
  { prefix: '~', value: 80, suffix: '%', label: 'less manual research time', from: 'AI regulatory dashboard · NexAssure AI' },
  { value: 1000, suffix: '+', label: 'people using software I shipped', from: 'Mobile app + web · Acecard' },
  { value: 200, suffix: '+', label: 'issues fixed across the stack', from: 'Go backend · React Native · web · Acecard' },
  { value: 1000, suffix: '+', label: 'legal records scraped + extracted', from: 'Python pipelines · NexAssure AI' },
  { value: 20, suffix: '+', label: 'global regions in one AI dashboard', from: 'LLM via OpenRouter · NexAssure AI' },
  { value: 25, suffix: '+', label: 'REST endpoints, JWT + RBAC', from: 'Production e-commerce · ClipBord' },
];

const CARDS = [
  {
    file: 'card-drape.svg', kicker: 'MULTI-AGENT AI', title: 'Drape AI · Agentic Commerce',
    tagline: 'AI shopping agents that negotiate budget, size and colour live',
    bullets: [
      'LLM function-calling agents + RAG product search (ChromaDB)',
      'Razorpay orders, payment links, webhook-based settlement',
      'Guardrails: spend limits, live stock, idempotent payments',
    ],
    chips: ['React 19', 'FastAPI', 'SSE', 'ChromaDB', 'OpenAI', 'Razorpay'],
    status: 'LIVE',
  },
  {
    file: 'card-clipbord.svg', kicker: 'PRODUCTION E-COMMERCE', title: 'ClipBord',
    tagline: 'A real store, built like one: clipbord.in',
    bullets: [
      '25+ REST endpoints on strict MVC: routes → services → models',
      'JWT auth + role-based access control',
      'bcrypt, helmet, CSRF guards, validation middleware',
    ],
    chips: ['Node.js', 'Express', 'MongoDB', 'React', 'Vite', 'JWT'],
    status: 'LIVE',
  },
  {
    file: 'card-rag.svg', kicker: 'RAG', title: 'Conversational PDF Assistant',
    tagline: 'Upload PDFs, ask questions, get answers with citations',
    bullets: [
      'FAISS semantic retrieval feeding OpenAI GPT',
      'Chat-history-aware prompting (conversational memory)',
      'Inline source citations; deployed on Render + Vercel',
    ],
    chips: ['React', 'FastAPI', 'FAISS', 'OpenAI GPT'],
    status: 'DEPLOYED',
  },
  {
    file: 'card-auditor.svg', kicker: 'AI PRODUCTIVITY', title: 'Knowledge Auditor',
    tagline: 'AI that files your bookmarks under the right project',
    bullets: [
      'Gemini auto-maps saved links to projects and tasks',
      'Auto-fetched metadata, drag-and-drop linking',
      'Supabase auth + storage, onboarding tutorial',
    ],
    chips: ['React', 'Supabase', 'Gemini', 'Vercel'],
    status: 'LIVE',
  },
];

// ---------- THEME ----------
const C = {
  bg: '#0B0D12', card: '#11141B', line: '#232838', text: '#E8EAF2', muted: '#8A90A6', dim: '#565C72',
  blue: '#0368FF', purple: '#8D30FF', pink: '#FF4FBA', red: '#FF2B6E', green: '#2BD576',
};
const SANS = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Helvetica,Arial,sans-serif";
const MONO = "font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const gradDefs = (id = 'g') => `
  <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${C.blue}"/><stop offset=".35" stop-color="${C.purple}"/>
    <stop offset=".7" stop-color="${C.pink}"/><stop offset="1" stop-color="${C.red}"/>
  </linearGradient>`;

const shell = (w, h, defs, body, css = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<defs>${defs}
  <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
    <path d="M28 0H0V28" fill="none" stroke="#ffffff" stroke-opacity=".035"/>
  </pattern>
</defs>
<style>
  .sans{${SANS}} .mono{${MONO}}
  .up{animation:up .8s cubic-bezier(.2,.8,.2,1) both}
  @keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
  ${css}
</style>
<rect width="${w}" height="${h}" rx="18" fill="${C.bg}"/>
<rect width="${w}" height="${h}" rx="18" fill="url(#grid)"/>
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="17.5" fill="none" stroke="${C.line}"/>
${body}
</svg>
`;

const write = (name, svg) => { writeFileSync(join(OUT, name), svg); console.log('wrote assets/' + name); };

// ---------- HERO ----------
function hero() {
  const W = 1200, H = 340, cx = 930, cy = 170;
  const nodes = [
    ['agents', 930, 48], ['RAG', 1052, 108], ['tools', 1052, 232],
    ['APIs', 930, 292], ['UI', 808, 232], ['data', 808, 108],
  ];
  const edges = nodes.map(([, x, y]) =>
    `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${C.line}" stroke-width="1.5"/>`).join('');
  const ring = nodes.map(([, x, y], i) => {
    const [, nx, ny] = nodes[(i + 1) % nodes.length];
    return `<line x1="${x}" y1="${y}" x2="${nx}" y2="${ny}" stroke="${C.line}" stroke-dasharray="3 6"/>`;
  }).join('');
  const pulses = nodes.map(([, x, y], i) => {
    const out = i % 2 === 0;
    const path = out ? `M${cx},${cy} L${x},${y}` : `M${x},${y} L${cx},${cy}`;
    const col = [C.blue, C.purple, C.pink, C.red, C.purple, C.blue][i];
    return `<circle r="4" fill="${col}" filter="url(#glow)">
      <animateMotion dur="2.4s" begin="${(i * 0.4).toFixed(1)}s" repeatCount="indefinite" path="${path}"/>
      <animate attributeName="opacity" values="0;1;1;0" dur="2.4s" begin="${(i * 0.4).toFixed(1)}s" repeatCount="indefinite"/>
    </circle>`;
  }).join('');
  const nodeEls = nodes.map(([label, x, y], i) => `
    <g class="node" style="animation-delay:${0.6 + i * 0.12}s">
      <rect x="${x - 40}" y="${y - 15}" width="80" height="30" rx="15" fill="${C.card}" stroke="${C.line}"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle" class="mono" font-size="13" fill="${C.text}">${label}</text>
    </g>`).join('');

  const defs = `${gradDefs()}
  <radialGradient id="blobA"><stop offset="0" stop-color="${C.purple}" stop-opacity=".35"/><stop offset="1" stop-color="${C.purple}" stop-opacity="0"/></radialGradient>
  <radialGradient id="blobB"><stop offset="0" stop-color="${C.blue}" stop-opacity=".30"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
  <filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

  const css = `
  .node{animation:pop .6s cubic-bezier(.2,.8,.2,1) both; transform-box:fill-box; transform-origin:center}
  @keyframes pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
  .cursor{animation:blink 1s steps(1) infinite} @keyframes blink{50%{opacity:0}}
  .dot{animation:ping 1.8s ease-out infinite; transform-box:fill-box; transform-origin:center}
  @keyframes ping{0%{transform:scale(1);opacity:.8}100%{transform:scale(3.2);opacity:0}}`;

  const body = `
  <circle cx="300" cy="60" r="260" fill="url(#blobA)"><animate attributeName="cx" values="300;380;300" dur="14s" repeatCount="indefinite"/></circle>
  <circle cx="900" cy="300" r="280" fill="url(#blobB)"><animate attributeName="cy" values="300;240;300" dur="12s" repeatCount="indefinite"/></circle>

  <clipPath id="typeclip"><rect x="56" y="44" height="28" width="0"><animate attributeName="width" from="0" to="250" begin=".2s" dur="1.2s" fill="freeze"/></rect></clipPath>
  <text x="56" y="64" class="mono" font-size="16" fill="${C.muted}" clip-path="url(#typeclip)">~/atharv <tspan fill="${C.pink}">$</tspan> whoami</text>

  <text x="54" y="134" class="sans up" style="animation-delay:.9s" font-size="60" font-weight="800" fill="${C.text}" letter-spacing="-1.5">Atharv Aggarwal</text>
  <text x="56" y="178" class="sans up" style="animation-delay:1.1s" font-size="24" font-weight="600" fill="url(#g)">AI-integrated full-stack developer</text>
  <text x="56" y="212" class="sans up" style="animation-delay:1.3s" font-size="17" fill="${C.muted}">LLM apps · AI agents · automation pipelines that ship</text>

  <g class="up" style="animation-delay:1.6s">
    <rect x="56" y="246" width="404" height="40" rx="20" fill="${C.card}" stroke="${C.line}"/>
    <circle class="dot" cx="80" cy="266" r="5" fill="${C.green}"/>
    <circle cx="80" cy="266" r="5" fill="${C.green}"/>
    <text x="96" y="271" class="mono" font-size="14" fill="${C.text}">open to SDE / AI internships<tspan fill="${C.muted}"> · Bengaluru</tspan></text>
  </g>
  <rect class="cursor" x="468" y="252" width="10" height="28" rx="2" fill="${C.pink}"/>

  <g>
    <circle cx="${cx}" cy="${cy}" r="150" fill="none" stroke="${C.line}" stroke-dasharray="2 10">
      <animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="40s" repeatCount="indefinite"/>
    </circle>
    ${ring}${edges}${pulses}
    <circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="url(#g)" stroke-width="2" opacity=".6">
      <animate attributeName="r" values="44;60;44" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values=".6;0;.6" dur="3s" repeatCount="indefinite"/>
    </circle>
    <circle cx="${cx}" cy="${cy}" r="40" fill="${C.card}" stroke="url(#g)" stroke-width="2.5"/>
    <text x="${cx}" y="${cy + 6}" text-anchor="middle" class="mono" font-size="17" font-weight="700" fill="${C.text}">LLM</text>
    ${nodeEls}
  </g>`;
  write('hero.svg', shell(W, H, defs, body, css));
}

// ---------- STATS (count-up numbers) ----------
function fmt(n) { return n.toLocaleString('en-US'); }
function counter(x, y, s, startDelay) {
  const frames = 18, dur = 1.4;
  const out = [];
  for (let i = 0; i <= frames; i++) {
    const t = i / frames;
    const eased = 1 - Math.pow(1 - t, 3);
    const v = i === frames ? s.value : Math.round(s.value * eased);
    const text = `${s.prefix || ''}${fmt(v)}${s.suffix || ''}`;
    const on = (startDelay + dur * t).toFixed(3);
    const off = (startDelay + dur * ((i + 1) / frames)).toFixed(3);
    const last = i === frames;
    out.push(`<text x="${x}" y="${y}" class="sans" font-size="46" font-weight="800" fill="url(#g)" opacity="0" letter-spacing="-1">${esc(text)}<set attributeName="opacity" to="1" begin="${on}s" fill="freeze"/>${last ? '' : `<set attributeName="opacity" to="0" begin="${off}s" fill="freeze"/>`}</text>`);
  }
  return out.join('\n');
}
function stats() {
  const W = 1200, cols = 3, tw = 373, th = 132, gap = 16, pad = 24, top = 64;
  const H = top + 2 * th + gap + pad;
  const tiles = STATS.map((s, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const x = pad + col * (tw + gap), y = top + row * (th + gap);
    const d = 0.3 + i * 0.18;
    return `
    <g class="up" style="animation-delay:${d}s">
      <rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="14" fill="${C.card}" stroke="${C.line}"/>
      ${counter(x + 22, y + 58, s, d + 0.2)}
      <text x="${x + 22}" y="${y + 88}" class="sans" font-size="16" font-weight="600" fill="${C.text}">${esc(s.label)}</text>
      <text x="${x + 22}" y="${y + 112}" class="mono" font-size="12" fill="${C.muted}">${esc(s.from)}</text>
      <rect x="${x + 22}" y="${y + th - 8}" width="0" height="3" rx="1.5" fill="url(#g)">
        <animate attributeName="width" from="0" to="${tw - 44}" begin="${(d + 0.2).toFixed(2)}s" dur="1.4s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1"/>
      </rect>
    </g>`;
  }).join('');
  const body = `
  <text x="${pad}" y="40" class="mono" font-size="14" fill="${C.muted}"><tspan fill="${C.pink}">$</tspan> atharv --impact <tspan fill="${C.dim}"># numbers from real internships + shipped products</tspan></text>
  ${tiles}`;
  write('stats.svg', shell(W, H, gradDefs(), body));
}

// ---------- TIMELINE ----------
function timeline() {
  const W = 1200, H = 290, x0 = 150, x1 = 1150, months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
  const step = (x1 - x0) / (months.length - 1);
  const X = (m) => x0 + m * step; // m = months since 1 Apr 2026
  const now = X(8 + 13 / 31);
  const axisY = 236;
  const ticks = months.map((m, i) => `
    <line x1="${X(i)}" y1="${axisY - 4}" x2="${X(i)}" y2="${axisY + 4}" stroke="${C.dim}"/>
    <text x="${X(i)}" y="${axisY + 24}" text-anchor="middle" class="mono" font-size="12" fill="${C.muted}">${m}</text>`).join('');
  const bar = (label, sub, a, b, y, fill, d, live) => `
    <g class="up" style="animation-delay:${d}s">
      <rect x="${X(a)}" y="${y}" width="0" height="40" rx="10" fill="${fill}" opacity=".9">
        <animate attributeName="width" from="0" to="${(X(b) - X(a)).toFixed(1)}" begin="${d}s" dur="1.1s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1"/>
      </rect>
      <text x="${X(a) + 14}" y="${y + 25}" class="sans" font-size="15" font-weight="700" fill="#fff">${esc(label)}<tspan font-weight="400" fill="#ffffffcc"> ${esc(sub)}</tspan></text>
      ${live ? `<circle cx="${X(b)}" cy="${y + 20}" r="6" fill="${C.green}"><animate attributeName="r" values="6;10;6" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.4;1" dur="1.6s" repeatCount="indefinite"/></circle>` : ''}
    </g>`;
  const ms = (m, label, y, d, col) => `
    <g class="up" style="animation-delay:${d}s">
      <line x1="${X(m)}" y1="${y + 8}" x2="${X(m)}" y2="${axisY}" stroke="${col}" stroke-dasharray="2 4"/>
      <circle cx="${X(m)}" cy="${y}" r="7" fill="${C.bg}" stroke="${col}" stroke-width="3"/>
      <text x="${X(m) + 14}" y="${y + 5}" class="sans" font-size="14" fill="${C.text}">${esc(label)}</text>
    </g>`;
  const body = `
  <text x="28" y="40" class="mono" font-size="14" fill="${C.muted}"><tspan fill="${C.pink}">$</tspan> git log --since=2026-04 --author=atharv --oneline</text>
  <text x="28" y="94" class="mono" font-size="12" fill="${C.dim}">WORK</text>
  <text x="28" y="188" class="mono" font-size="12" fill="${C.dim}">BUILDS</text>
  <line x1="${x0}" y1="${axisY}" x2="${x1}" y2="${axisY}" stroke="${C.line}" stroke-width="2"/>
  ${ticks}
  ${bar('NexAssure AI', '· Full Stack AI Intern', 0, 8 + 13 / 31, 70, 'url(#g)', 0.2, true)}
  ${bar('Acecard', '· SDE', 2, 4, 120, C.blue, 0.6, false)}
  ${ms(3.4, 'RAG PDF Assistant', 182, 1.0, C.purple)}
  ${ms(5.3, 'Drape AI', 170, 1.2, C.pink)}
  ${ms(5.6, 'ClipBord', 200, 1.4, C.red)}
  <g class="up" style="animation-delay:1.8s">
    <line x1="${now}" y1="56" x2="${now}" y2="${axisY}" stroke="${C.green}" stroke-dasharray="4 4"/>
    <text x="${now - 8}" y="182" text-anchor="end" class="mono" font-size="13" fill="${C.green}">now: open to internships →</text>
  </g>`;
  write('timeline.svg', shell(W, H, gradDefs(), body));
}

// ---------- PIPELINE ----------
function pipeline() {
  const W = 1200, H = 230, bw = 170, bh = 74, gap = 25, y = 92, x0 = 28;
  const steps = [
    ['Legal portals', 'source data'],
    ['Python scrapers', 'crawl + fetch'],
    ['Extraction', '1,000+ records'],
    ['LLM research', 'via OpenRouter'],
    ['Query engine', 'filter by region/domain'],
    ['Excel reports', 'for 20+ regions'],
  ];
  const cols = [C.blue, C.blue, C.purple, C.purple, C.pink, C.red];
  const boxes = steps.map(([t, s], i) => {
    const x = x0 + i * (bw + gap);
    return `
    <g class="up" style="animation-delay:${0.2 + i * 0.15}s">
      <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="${C.card}" stroke="${cols[i]}" stroke-opacity=".7"/>
      <text x="${x + bw / 2}" y="${y + 32}" text-anchor="middle" class="sans" font-size="16" font-weight="700" fill="${C.text}">${esc(t)}</text>
      <text x="${x + bw / 2}" y="${y + 54}" text-anchor="middle" class="mono" font-size="11" fill="${C.muted}">${esc(s)}</text>
    </g>`;
  }).join('');
  const midY = y + bh / 2;
  const path = `M${x0 + bw},${midY} H${x0 + 5 * (bw + gap)}`;
  const arrows = steps.slice(0, -1).map((_, i) => {
    const xa = x0 + i * (bw + gap) + bw, xb = xa + gap;
    return `<line x1="${xa}" y1="${midY}" x2="${xb - 4}" y2="${midY}" stroke="${C.dim}" stroke-width="2"/><path d="M${xb - 8},${midY - 4} L${xb - 2},${midY} L${xb - 8},${midY + 4}" fill="none" stroke="${C.dim}" stroke-width="2"/>`;
  }).join('');
  // packets that travel the whole pipeline, hidden behind boxes (boxes drawn after)
  const packets = [0, 1.1, 2.2].map((b) => `
    <circle r="5" fill="url(#g)" filter="url(#glow)">
      <animateMotion dur="3.3s" begin="${b}s" repeatCount="indefinite" path="${path}"/>
    </circle>`).join('');
  const defs = `${gradDefs()}<filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  const body = `
  <text x="28" y="40" class="mono" font-size="14" fill="${C.muted}"><tspan fill="${C.pink}">$</tspan> cat pipeline.yml <tspan fill="${C.dim}"># AI regulatory research dashboard · NexAssure AI</tspan></text>
  ${arrows}${packets}${boxes}
  <text x="${W / 2}" y="${H - 26}" text-anchor="middle" class="sans up" style="animation-delay:1.4s" font-size="15" fill="${C.text}">Manual compliance lookups → one filterable dashboard · <tspan font-weight="700" fill="${C.green}">~80% less processing time</tspan>, used daily across the company</text>`;
  write('pipeline.svg', shell(W, H, defs, body));
}

// ---------- PROJECT CARDS ----------
function card(c) {
  const W = 580, H = 236;
  let cx = 24;
  const chips = c.chips.map((t) => {
    const w = Math.round(t.length * 7.4 + 20);
    const el = `<rect x="${cx}" y="188" width="${w}" height="26" rx="13" fill="${C.bg}" stroke="${C.line}"/><text x="${cx + w / 2}" y="205" text-anchor="middle" class="mono" font-size="12" fill="${C.muted}">${esc(t)}</text>`;
    cx += w + 8;
    return el;
  }).join('');
  const bullets = c.bullets.map((b, i) => `
    <g class="up" style="animation-delay:${0.5 + i * 0.15}s">
      <text x="24" y="${112 + i * 24}" class="mono" font-size="14" fill="${C.pink}">›</text>
      <text x="42" y="${112 + i * 24}" class="sans" font-size="14" fill="${C.text}">${esc(b)}</text>
    </g>`).join('');
  const sw = c.status.length * 8.4 + 34;
  const defs = `
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${C.blue}"/><stop offset=".35" stop-color="${C.purple}"/><stop offset=".7" stop-color="${C.pink}"/><stop offset="1" stop-color="${C.red}"/>
  </linearGradient>
  <clipPath id="cardclip"><rect width="${W}" height="${H}" rx="18"/></clipPath>
  <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    <animateTransform attributeName="gradientTransform" type="translate" from="-600 0" to="700 0" dur="4s" repeatCount="indefinite"/>
  </linearGradient>`;
  const body = `
  <g clip-path="url(#cardclip)">
    <rect x="0" y="0" width="${W}" height="4" fill="url(#g)"/>
    <rect x="0" y="0" width="${W}" height="4" fill="url(#sheen)" opacity=".7"/>
  </g>
  <text x="24" y="40" class="mono up" font-size="12" letter-spacing="1.5" fill="${C.pink}">${esc(c.kicker)}</text>
  <g class="up" style="animation-delay:.1s">
    <rect x="${W - 24 - sw}" y="22" width="${sw}" height="24" rx="12" fill="${C.green}" fill-opacity=".12" stroke="${C.green}" stroke-opacity=".5"/>
    <circle cx="${W - 24 - sw + 14}" cy="34" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite"/></circle>
    <text x="${W - 24 - sw + 24}" y="39" class="mono" font-size="12" font-weight="700" fill="${C.green}">${esc(c.status)}</text>
  </g>
  <text x="24" y="70" class="sans up" style="animation-delay:.2s" font-size="24" font-weight="800" fill="${C.text}">${esc(c.title)}</text>
  <text x="24" y="90" class="sans up" style="animation-delay:.3s" font-size="14" fill="${C.muted}">${esc(c.tagline)}</text>
  ${bullets}
  <g class="up" style="animation-delay:1s">${chips}</g>`;
  write(c.file, shell(W, H, defs, body));
}

// ---------- FOOTER ----------
function footer() {
  const W = 1200, H = 150;
  const wave = (amp, y, dur, col, op) => {
    const d1 = `M0,${y} C200,${y - amp} 400,${y + amp} 600,${y} S1000,${y - amp} 1200,${y} V${H} H0 Z`;
    const d2 = `M0,${y} C200,${y + amp} 400,${y - amp} 600,${y} S1000,${y + amp} 1200,${y} V${H} H0 Z`;
    return `<path d="${d1}" fill="${col}" opacity="${op}"><animate attributeName="d" values="${d1};${d2};${d1}" dur="${dur}s" repeatCount="indefinite"/></path>`;
  };
  const defs = gradDefs() + `<clipPath id="r"><rect width="${W}" height="${H}" rx="18"/></clipPath>`;
  const body = `
  <g clip-path="url(#r)">
    ${wave(22, 96, 7, C.blue, 0.25)}${wave(18, 108, 9, C.purple, 0.3)}${wave(14, 120, 6, C.pink, 0.35)}
  </g>
  <text x="${W / 2}" y="58" text-anchor="middle" class="sans up" font-size="26" font-weight="800" fill="${C.text}">Let's build something that ships.</text>
  <text x="${W / 2}" y="86" text-anchor="middle" class="mono up" style="animation-delay:.3s" font-size="14" fill="${C.muted}">immediate start · Bengaluru in-office / hybrid · remote</text>`;
  write('footer.svg', shell(W, H, defs, body));
}

hero(); stats(); timeline(); pipeline(); CARDS.forEach(card); footer();
