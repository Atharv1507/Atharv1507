// Builds every visual in README.md, in a light and a dark version.
//   node scripts/build-svgs.mjs        (needs python3 with fonttools + brotli for font subsetting)
//
// Design system (see the "TOKENS" section):
//   colour  - neutral greys + ONE accent (signal orange), used only for the single most important
//             thing in each panel. Every text/background pair is contrast-checked at build time.
//   type    - Geist + Geist Mono (OFL, embedded + subset into each SVG); scale 12/14/16/20/28/56/80.
//   space   - 8px grid; panel padding 40, card padding 24.
//   motion  - 400ms ease-out entrances, short staggers, only status/flow elements loop,
//             everything respects prefers-reduced-motion.

import { readFileSync, writeFileSync, mkdirSync, rmSync, mkdtempSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const SCRIPTS = dirname(fileURLToPath(import.meta.url));
const OUT = join(SCRIPTS, '..', 'assets');
const METRICS = JSON.parse(readFileSync(join(SCRIPTS, 'fonts', 'metrics.json'), 'utf8'));

// ============================== TOKENS ==============================
const THEMES = {
  light: {
    surface: '#FAFAFB', inset: '#F3F4F6', border: '#E4E7EB', borderStrong: '#CDD2D9',
    text: '#0F1115', text2: '#4B5462', text3: '#646D7A', accent: '#C2410C', onAccent: '#FFFFFF',
  },
  dark: {
    surface: '#11161D', inset: '#0B0F14', border: '#252C36', borderStrong: '#36404C',
    text: '#E6EAF0', text2: '#A6AFBC', text3: '#7F8999', accent: '#FF8A5B', onAccent: '#1A0B04',
  },
};

const TYPE = {
  hero:    { f: 'sans', w: 600, size: 56, ls: -0.035 },
  metricL: { f: 'sans', w: 600, size: 80, ls: -0.04 },
  metric:  { f: 'sans', w: 600, size: 32, ls: -0.02 },
  h2:      { f: 'sans', w: 600, size: 28, ls: -0.02 },
  h3:      { f: 'sans', w: 600, size: 20, ls: -0.01 },
  lead:    { f: 'sans', w: 400, size: 20, ls: -0.01 },
  body:    { f: 'sans', w: 400, size: 16, ls: 0 },
  sm:      { f: 'sans', w: 400, size: 14, ls: 0 },
  smStrong:{ f: 'sans', w: 600, size: 14, ls: 0 },
  xs:      { f: 'sans', w: 400, size: 12, ls: 0 },
  caption: { f: 'mono', w: 400, size: 12, ls: 0.08, upper: true },
  captionStrong: { f: 'mono', w: 500, size: 12, ls: 0.08, upper: true },
  code:    { f: 'mono', w: 400, size: 13, ls: 0 },
  codeStrong: { f: 'mono', w: 500, size: 13, ls: 0 },
};

const EASE_OUT = 'cubic-bezier(0,0,.2,1)';
const PANEL_W = 880;
const PAD = 40;

// ============================== CONTENT ==============================
const HERO = {
  caption: 'AI full-stack engineer  ·  Bengaluru, India',
  status: 'Available for internships',
  name: 'Atharv Aggarwal',
  lead: ['I build LLM apps, AI agents and automation pipelines,', 'and ship them to people who use them every day.'],
  traceTitle: 'drape-ai  /  example agent run',
  traceMeta: 'streamed over SSE',
  prompt: 'drape-ai run "linen shirt, size M, under ₹2,000"',
  trace: [
    ['search_catalog', 'RAG over ChromaDB', '12 matches'],
    ['negotiate', 'size · colour · budget', '3 candidates'],
    ['guard.spend_limit', '₹1,799 ≤ ₹2,000', 'pass'],
    ['guard.live_stock', 'inventory check', 'in stock'],
    ['guard.idempotency', 'payment key is unique', 'pass'],
    ['create_payment', 'Razorpay order + link', 'ready'],
  ],
};

const IMPACT = {
  primary: { caption: 'Regulatory research, NexAssure AI', prefix: '~', value: 80, suffix: '%',
    label: 'less manual processing time', before: 'Manual lookups', after: 'With the AI dashboard', ratio: 0.2 },
  grid: [
    { value: 1000, suffix: '+', label: 'people using an app I helped ship', from: 'Acecard' },
    { value: 200, suffix: '+', label: 'issues fixed across Go, React Native and web', from: 'Acecard' },
    { value: 1000, suffix: '+', label: 'legal records scraped and structured', from: 'NexAssure AI' },
    { value: 20, suffix: '+', label: 'global regions in one LLM dashboard', from: 'NexAssure AI' },
  ],
};

const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
const NOW = 8 + 15 / 31; // months since 1 Apr 2026; update when you rebuild
const EXPERIENCE = {
  roles: [
    { name: 'NexAssure AI', role: 'Full Stack AI Intern', from: 0, to: NOW, current: true },
    { name: 'Acecard', role: 'Software Development Engineer', from: 2, to: 4 },
  ],
  builds: [
    { name: 'RAG PDF Assistant', at: 3.4, label: 'left' },
    { name: 'Drape AI', at: 5.3, label: 'below' },
    { name: 'ClipBord', at: 5.6, label: 'right' },
  ],
};

const PIPELINE = {
  caption: 'NexAssure AI  ·  regulatory research dashboard',
  stages: [
    ['Sources', 'legal portals'],
    ['Scrapers', 'Python'],
    ['Extraction', '1,000+ records'],
    ['LLM research', 'via OpenRouter'],
    ['Query engine', 'region · domain'],
    ['Reports', 'Excel, 20+ regions'],
  ],
  result: 'Manual compliance lookups became one filterable dashboard, used daily across the company.',
};

const CARDS = [
  { file: 'card-drape', kind: 'Multi-agent AI', link: 'Live', title: 'Drape AI',
    desc: 'Shopping agents that negotiate size, colour and budget.',
    points: ['Function-calling agents with RAG on ChromaDB', 'Razorpay orders, payment links and webhooks', 'Guardrails: spend limits, live stock, idempotency'],
    stack: ['React 19', 'FastAPI', 'SSE', 'ChromaDB', 'Razorpay'] },
  { file: 'card-clipbord', kind: 'Production e-commerce', link: 'clipbord.in', title: 'ClipBord',
    desc: 'A real store, built secure by default and layered to grow.',
    points: ['25+ REST endpoints on strict MVC layers', 'JWT auth with role-based access control', 'bcrypt, helmet, CSRF guards, validation'],
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'Vite'] },
  { file: 'card-rag', kind: 'Retrieval', link: 'Portfolio', title: 'Conversational PDF Assistant',
    desc: 'Ask your PDFs anything, get answers with sources.',
    points: ['FAISS semantic retrieval feeding GPT', 'Conversational memory across turns', 'Inline citations, deployed on Render + Vercel'],
    stack: ['React', 'FastAPI', 'FAISS', 'OpenAI'] },
  { file: 'card-auditor', kind: 'AI productivity', link: 'Live', title: 'Knowledge Auditor',
    desc: 'Files your saved links under the right project for you.',
    points: ['Gemini maps bookmarks to projects and tasks', 'Auto-fetched metadata, drag-and-drop linking', 'Supabase auth and storage'],
    stack: ['React', 'Supabase', 'Gemini', 'Vercel'] },
];

const STACK = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'Go', 'Java', 'SQL'] },
  { title: 'Frontend', items: ['React', 'React Native', 'Vite', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'JWT + RBAC'] },
  { title: 'AI / LLM', focus: true, items: ['LangChain', 'LangGraph', 'Multi-agent systems', 'Function calling', 'RAG pipelines', 'FAISS · ChromaDB', 'OpenRouter'] },
  { title: 'Data + infra', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Vercel', 'Render', 'Railway', 'Git'] },
];

const SECTIONS = [
  ['01', 'Impact', 'numbers from real work'],
  ['02', 'Experience', 'Apr 2026 to now'],
  ['03', 'How I build pipelines', 'NexAssure AI'],
  ['04', 'Selected work', '4 projects'],
  ['05', 'Stack', 'what I reach for'],
];

const CONTACT = {
  title: 'Looking for an SDE or AI internship.',
  body: 'Bengaluru in-office or hybrid, or remote. I can start immediately.',
  email: 'aggarwal.atharv15@gmail.com',
};

const BUTTONS = [
  { file: 'btn-portfolio', label: 'Portfolio', primary: true },
  { file: 'btn-linkedin', label: 'LinkedIn' },
  { file: 'btn-email', label: 'Email' },
];

// ============================== PRIMITIVES ==============================
const GLYPHS = new Set();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fontKey = (st) => `${st.f}${st.w}`;
const hasGlyph = (st, ch) => ch in METRICS[fontKey(st)];
const r = (n, d = 1) => Number(n.toFixed(d));
const delay = (ms) => `animation-delay:${Math.round(ms)}ms`;
const fmt = (n) => n.toLocaleString('en-US');

function measure(str, st) {
  const s = st.upper ? str.toUpperCase() : str;
  let w = 0;
  for (const ch of s) w += (METRICS[fontKey(st)][ch] ?? METRICS.sans400[ch] ?? 0.6) * st.size;
  return w + (st.ls || 0) * st.size * Math.max(0, [...s].length - 1);
}

function wrap(str, st, maxW) {
  const lines = [];
  let cur = '';
  for (const w of str.split(' ')) {
    const next = cur ? `${cur} ${w}` : w;
    if (measure(next, st) > maxW && cur) { lines.push(cur); cur = w; } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

const FAMILY = { sans: "Geist,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif", mono: "'Geist Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" };

// Glyphs missing from Geist Mono fall back to Geist Sans inside a tspan.
function runs(str, st) {
  const s = st.upper ? str.toUpperCase() : str;
  for (const ch of s) GLYPHS.add(ch);
  if (st.f !== 'mono') return esc(s);
  let out = '', buf = '';
  for (const ch of s) {
    if (hasGlyph(st, ch) || ch === ' ') buf += ch;
    else { out += esc(buf) + `<tspan font-family="${FAMILY.sans}" font-weight="400">${esc(ch)}</tspan>`; buf = ''; }
  }
  return out + esc(buf);
}

function text(x, y, str, st, fill, opt = {}) {
  const attrs = [
    `x="${r(x)}"`, `y="${r(y)}"`, `font-family="${FAMILY[st.f]}"`, `font-weight="${st.w}"`, `font-size="${st.size}"`,
    st.ls ? `letter-spacing="${r(st.ls * st.size, 2)}"` : '', `fill="${fill}"`,
    opt.anchor ? `text-anchor="${opt.anchor}"` : '', opt.cls ? `class="${opt.cls}"` : '',
    opt.style ? `style="${opt.style}"` : '',
  ].filter(Boolean).join(' ');
  return `<text ${attrs} xml:space="preserve">${runs(str, st)}</text>`;
}

// Count-up number: short ease-out run of frames; the final value stays. Reduced motion shows only the final value.
function countUp(x, y, n, st, fill, startMs, durMs = 600, anchor) {
  const frames = 14;
  let out = '';
  for (let i = 0; i < frames; i++) {
    const t = i / frames, v = Math.round(n.value * (1 - Math.pow(1 - t, 3)));
    out += text(x, y, `${n.prefix || ''}${fmt(v)}${n.suffix || ''}`, st, fill,
      { anchor, cls: 'f', style: `animation:on ${Math.round(durMs / frames)}ms linear ${Math.round(startMs + t * durMs)}ms` });
  }
  out += text(x, y, `${n.prefix || ''}${fmt(n.value)}${n.suffix || ''}`, st, fill,
    { anchor, style: `animation:show 1ms linear ${Math.round(startMs + durMs)}ms both` });
  return out;
}

const BASE_CSS = `
.in{animation:in 400ms ${EASE_OUT} both}
.fade{animation:fade 400ms ${EASE_OUT} both}
.grow{transform-box:fill-box;transform-origin:left center;animation:grow 700ms cubic-bezier(.2,0,0,1) both}
.pulse{animation:pulse 2.4s ease-in-out infinite}
.blink{animation:blink 1.1s steps(1) infinite}
.f{opacity:0}
@keyframes in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@keyframes grow{from{transform:scaleX(0)}to{transform:none}}
@keyframes pulse{50%{opacity:.3}}
@keyframes blink{50%{opacity:0}}
@keyframes on{from,to{opacity:1}}
@keyframes show{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.f{display:none}}`;

let FONT_CSS = '';
const svgDoc = (w, h, body, css = '', title = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img" aria-label="${esc(title)}">
<style>${FONT_CSS}${BASE_CSS}${css}</style>
${body}
</svg>
`;
const panel = (th, w, h) => `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="12" fill="${th.surface}" stroke="${th.border}"/>`;

// ============================== COMPONENTS ==============================
function hero(th) {
  const W = PANEL_W, H = 524;
  let b = panel(th, W, H);
  b += text(PAD, 56, HERO.caption, TYPE.caption, th.text3, { cls: 'fade' });
  const sx = W - PAD - measure(HERO.status, TYPE.smStrong);
  b += `<g class="fade" style="${delay(80)}"><circle cx="${r(sx - 14)}" cy="51.5" r="4" fill="${th.accent}" class="pulse"/>${text(sx, 56, HERO.status, TYPE.smStrong, th.text)}</g>`;
  b += text(PAD - 2, 128, HERO.name, TYPE.hero, th.text, { cls: 'in', style: delay(120) });
  HERO.lead.forEach((l, i) => { b += text(PAD, 170 + i * 28, l, TYPE.lead, th.text2, { cls: 'in', style: delay(200 + i * 40) }); });

  const wx = PAD, wy = 248, ww = W - 2 * PAD, wh = 236, lh = 22;
  b += `<g class="in" style="${delay(320)}">
    <rect x="${wx + .5}" y="${wy + .5}" width="${ww - 1}" height="${wh - 1}" rx="8" fill="${th.inset}" stroke="${th.border}"/>
    <line x1="${wx}" y1="${wy + 36}" x2="${wx + ww}" y2="${wy + 36}" stroke="${th.border}"/>
    ${text(wx + 20, wy + 23, HERO.traceTitle, TYPE.caption, th.text3)}
    ${text(wx + ww - 20, wy + 23, HERO.traceMeta, TYPE.caption, th.text3, { anchor: 'end' })}
  </g>`;
  const c1 = wx + 20, c2 = wx + 220, c3 = wx + ww - 20;
  let y = wy + 62;
  b += `<g class="fade" style="${delay(420)}">${text(c1, y, '$', TYPE.code, th.text3)}${text(c1 + 18, y, HERO.prompt, TYPE.code, th.text)}</g>`;
  HERO.trace.forEach(([step, detail, res], i) => {
    y += lh;
    const last = i === HERO.trace.length - 1;
    b += `<g class="fade" style="${delay(560 + i * 140)}">
      ${text(c1 + 18, y, step, TYPE.code, th.text)}
      ${text(c2, y, detail, TYPE.code, th.text3)}
      ${text(c3, y, res, last ? TYPE.codeStrong : TYPE.code, last ? th.accent : th.text2, { anchor: 'end' })}
    </g>`;
  });
  y += lh;
  b += `<g class="fade" style="${delay(560 + HERO.trace.length * 140)}">${text(c1, y, '$', TYPE.code, th.text3)}<rect x="${c1 + 18}" y="${y - 11}" width="8" height="14" fill="${th.text2}" class="blink"/></g>`;
  return { w: W, h: H, body: b, title: `${HERO.name}. ${HERO.lead.join(' ')}` };
}

function button(th, { label, primary }) {
  const st = TYPE.smStrong, arrow = '↗';
  const lw = measure(label, st);
  const W = Math.ceil(lw + 8 + measure(arrow, TYPE.sm) + 32), H = 40;
  const fg = primary ? th.onAccent : th.text;
  const bg = `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="8" fill="${primary ? th.accent : th.surface}" stroke="${primary ? th.accent : th.borderStrong}"/>`;
  return { w: W, h: H, body: `${bg}${text(16, 25, label, st, fg)}${text(16 + lw + 8, 25, arrow, TYPE.sm, primary ? fg : th.text3)}`, title: label };
}

function sectionHeader(th, [num, title, note]) {
  const W = PANEL_W, H = 56, tx = 32;
  const tw = measure(title, TYPE.h3), nw = measure(note, TYPE.caption);
  let b = text(0, 38, num, TYPE.captionStrong, th.accent);
  b += text(tx, 40, title, TYPE.h3, th.text);
  b += `<line x1="${r(tx + tw + 16)}" y1="34.5" x2="${r(W - nw - 16)}" y2="34.5" stroke="${th.border}" class="grow"/>`;
  b += text(W, 38, note, TYPE.caption, th.text3, { anchor: 'end' });
  return { w: W, h: H, body: b, title: `${num} ${title}` };
}

function impact(th) {
  const W = PANEL_W, H = 340, p = IMPACT.primary;
  let b = panel(th, W, H);
  b += text(PAD, 64, p.caption, TYPE.caption, th.text3, { cls: 'fade' });
  b += countUp(PAD - 3, 148, p, TYPE.metricL, th.accent, 150, 700);
  b += text(PAD, 182, p.label, TYPE.body, th.text, { cls: 'fade', style: delay(200) });
  const bw = 340, bx = PAD;
  b += `<g class="fade" style="${delay(300)}">${text(bx, 232, p.before, TYPE.sm, th.text2)}${text(bx + bw, 232, '100%', TYPE.code, th.text3, { anchor: 'end' })}</g>`;
  b += `<rect x="${bx}" y="242" width="${bw}" height="8" rx="4" fill="${th.borderStrong}" class="grow" style="${delay(300)}"/>`;
  b += `<g class="fade" style="${delay(400)}">${text(bx, 284, p.after, TYPE.sm, th.text2)}${text(bx + bw, 284, '~20%', TYPE.code, th.text3, { anchor: 'end' })}</g>`;
  b += `<rect x="${bx}" y="294" width="${bw}" height="8" rx="4" fill="${th.border}"/>`;
  b += `<rect x="${bx}" y="294" width="${bw * p.ratio}" height="8" rx="4" fill="${th.accent}" class="grow" style="${delay(500)}"/>`;

  const gx = 460, cw = (W - PAD - gx) / 2, ch = 130, gy = 40;
  b += `<line x1="${gx - 20}" y1="${PAD}" x2="${gx - 20}" y2="${H - PAD}" stroke="${th.border}"/>`;
  b += `<line x1="${gx}" y1="${gy + ch}" x2="${W - PAD}" y2="${gy + ch}" stroke="${th.border}"/>`;
  b += `<line x1="${gx + cw}" y1="${gy}" x2="${gx + cw}" y2="${gy + 2 * ch}" stroke="${th.border}"/>`;
  IMPACT.grid.forEach((m, i) => {
    const cx = gx + (i % 2) * cw + (i % 2 ? 24 : 0), cy = gy + Math.floor(i / 2) * ch;
    const d = 250 + i * 60;
    b += countUp(cx - 1, cy + 50, m, TYPE.metric, th.text, d, 600);
    const lines = wrap(m.label, TYPE.sm, cw - 32);
    b += `<g class="fade" style="${delay(d + 100)}">`;
    lines.forEach((l, j) => { b += text(cx, cy + 78 + j * 20, l, TYPE.sm, th.text2); });
    b += text(cx, cy + 78 + lines.length * 20 + 6, m.from, TYPE.caption, th.text3);
    b += '</g>';
  });
  return { w: W, h: H, body: b, title: `~80% less manual processing time; ${IMPACT.grid.map((m) => `${fmt(m.value)}${m.suffix} ${m.label}`).join('; ')}` };
}

function experience(th) {
  const W = PANEL_W, H = 300;
  const x0 = 272, x1 = W - PAD, step = (x1 - x0) / (MONTHS.length - 1);
  const X = (m) => x0 + m * step;
  const rows = [80, 148, 216], top = 44, bottom = 244;
  let b = panel(th, W, H);
  MONTHS.forEach((m, i) => {
    b += `<line x1="${r(X(i))}" y1="${top}" x2="${r(X(i))}" y2="${bottom}" stroke="${th.border}"${i ? ' stroke-dasharray="2 4"' : ''}/>`;
    b += text(X(i), 272, m, TYPE.caption, th.text3, { anchor: i === MONTHS.length - 1 ? 'end' : i ? 'middle' : 'start' });
  });
  EXPERIENCE.roles.forEach((ro, i) => {
    const y = rows[i];
    b += `<g class="fade" style="${delay(i * 80)}">${text(PAD, y, ro.name, TYPE.smStrong, th.text)}${text(PAD, y + 20, ro.role, TYPE.xs, th.text3)}</g>`;
    const bx = X(ro.from), bw = X(ro.to) - bx;
    b += `<rect x="${r(bx)}" y="${y + 2}" width="${r(bw)}" height="8" rx="4" fill="${ro.current ? th.accent : th.text3}" class="grow" style="${delay(150 + i * 120)}"/>`;
    if (ro.current) b += `<circle cx="${r(X(ro.to))}" cy="${y + 6}" r="8" fill="none" stroke="${th.accent}" class="pulse"/>`;
  });
  b += `<g class="fade" style="${delay(160)}">${text(PAD, rows[2], 'Builds', TYPE.smStrong, th.text)}${text(PAD, rows[2] + 20, 'Shipped side projects', TYPE.xs, th.text3)}</g>`;
  b += `<line x1="${x0}" y1="${rows[2] + 6}" x2="${r(X(NOW))}" y2="${rows[2] + 6}" stroke="${th.borderStrong}"/>`;
  EXPERIENCE.builds.forEach((bd, i) => {
    const x = X(bd.at), y = rows[2] + 6;
    b += `<g class="fade" style="${delay(450 + i * 80)}"><circle cx="${r(x)}" cy="${y}" r="5" fill="${th.surface}" stroke="${th.text2}" stroke-width="2"/>`;
    b += bd.label === 'below' ? text(x, y + 24, bd.name, TYPE.xs, th.text2, { anchor: 'middle' })
      : bd.label === 'left' ? text(x - 12, y + 4, bd.name, TYPE.xs, th.text2, { anchor: 'end' }) : text(x + 12, y + 4, bd.name, TYPE.xs, th.text2);
    b += '</g>';
  });
  b += `<g class="fade" style="${delay(700)}"><line x1="${r(X(NOW))}" y1="${top}" x2="${r(X(NOW))}" y2="${bottom}" stroke="${th.text3}"/>${text(X(NOW), top - 8, 'now', TYPE.caption, th.text3, { anchor: 'middle' })}</g>`;
  return { w: W, h: H, body: b, title: 'Timeline: NexAssure AI Apr 2026 to now; Acecard Jun to Jul 2026; RAG PDF Assistant Jul; Drape AI and ClipBord Sep' };
}

function pipeline(th) {
  const W = PANEL_W, H = 236, n = PIPELINE.stages.length, col = (W - 2 * PAD) / n;
  const cx = (i) => PAD + col * i + col / 2, ly = 108;
  let b = panel(th, W, H);
  b += text(PAD, 56, PIPELINE.caption, TYPE.caption, th.text3, { cls: 'fade' });
  b += `<line x1="${cx(0)}" y1="${ly}" x2="${cx(n - 1)}" y2="${ly}" stroke="${th.border}" stroke-width="2"/>`;
  b += `<line x1="${cx(0)}" y1="${ly}" x2="${cx(n - 1)}" y2="${ly}" stroke="${th.text3}" stroke-width="2" class="grow" style="${delay(100)}"/>`;
  const travel = cx(n - 1) - cx(0) - 24;
  b += `<rect x="${cx(0)}" y="${ly - 2}" width="24" height="4" rx="2" fill="${th.accent}" class="packet"/>`;
  PIPELINE.stages.forEach(([t, s], i) => {
    const x = cx(i);
    b += `<g class="in" style="${delay(150 + i * 60)}">
      ${text(x, 84, String(i + 1).padStart(2, '0'), TYPE.caption, th.text3, { anchor: 'middle' })}
      <circle cx="${r(x)}" cy="${ly}" r="6" fill="${th.surface}" stroke="${th.text2}" stroke-width="2"/>
      ${text(x, 144, t, TYPE.smStrong, th.text, { anchor: 'middle' })}
      ${text(x, 164, s, TYPE.xs, th.text3, { anchor: 'middle' })}
    </g>`;
  });
  b += `<line x1="${PAD}" y1="186" x2="${W - PAD}" y2="186" stroke="${th.border}"/>`;
  b += text(PAD, 212, PIPELINE.result, TYPE.sm, th.text2, { cls: 'fade', style: delay(600) });
  const css = `.packet{animation:travel 2.8s linear 800ms infinite;opacity:0}@keyframes travel{from{transform:translateX(0);opacity:0}8%{opacity:1}92%{opacity:1}to{transform:translateX(${r(travel)}px);opacity:0}}`;
  return { w: W, h: H, body: b, css, title: `Pipeline: ${PIPELINE.stages.map((s) => s.join(', ')).join(' to ')}. ${PIPELINE.result}` };
}

// Cards are drawn 428 wide inside a 440 canvas, so two images at width 50% leave a 12px gutter.
function card(th, c, i) {
  const W = 440, CW = 428, H = 264, ox = i % 2 ? 12 : 0, p = 24;
  const X = (x) => ox + x;
  let b = `<rect x="${ox + .5}" y=".5" width="${CW - 1}" height="${H - 1}" rx="12" fill="${th.surface}" stroke="${th.border}"/>`;
  b += text(X(p), 40, `${String(i + 1).padStart(2, '0')}  ·  ${c.kind}`, TYPE.caption, th.text3, { cls: 'fade' });
  b += `<g class="fade" style="${delay(60)}">${text(X(CW - p - 14), 40, c.link, TYPE.xs, th.text2, { anchor: 'end' })}${text(X(CW - p), 40, '↗', TYPE.xs, th.text3, { anchor: 'end' })}</g>`;
  b += text(X(p), 76, c.title, TYPE.h3, th.text, { cls: 'in', style: delay(80) });
  const dl = wrap(c.desc, TYPE.sm, CW - 2 * p);
  if (dl.length > 1) console.warn(`card ${c.title}: description wraps to ${dl.length} lines`);
  dl.forEach((l, j) => { b += text(X(p), 104 + j * 20, l, TYPE.sm, th.text2, { cls: 'in', style: delay(120) }); });
  const hr = 104 + dl.length * 20 + 6;
  b += `<line x1="${X(p)}" y1="${hr}" x2="${X(CW - p)}" y2="${hr}" stroke="${th.border}"/>`;
  c.points.forEach((pt, j) => {
    const y = hr + 30 + j * 24;
    b += `<g class="in" style="${delay(180 + j * 40)}"><rect x="${X(p)}" y="${y - 5}" width="6" height="2" rx="1" fill="${th.text3}"/>${text(X(p + 16), y, pt, TYPE.sm, th.text)}</g>`;
  });
  const stackLine = c.stack.join(' / ');
  if (measure(stackLine, TYPE.code) > CW - 2 * p) console.warn(`card ${c.title}: stack line too wide`);
  b += text(X(p), H - 26, stackLine, TYPE.code, th.text3, { cls: 'fade', style: delay(320) });
  return { w: W, h: H, body: b, title: `${c.title}: ${c.desc} ${c.points.join('. ')}. Built with ${c.stack.join(', ')}.` };
}

function stack(th) {
  const W = PANEL_W, H = 300, col = (W - 2 * PAD) / STACK.length;
  let b = panel(th, W, H);
  STACK.forEach((s, i) => {
    const x = PAD + i * col;
    if (i) b += `<line x1="${r(x - 16)}" y1="${PAD}" x2="${r(x - 16)}" y2="${H - PAD}" stroke="${th.border}"/>`;
    b += `<g class="in" style="${delay(i * 50)}">`;
    b += text(x, 60, s.title, s.focus ? TYPE.captionStrong : TYPE.caption, s.focus ? th.accent : th.text3);
    s.items.forEach((it, j) => { b += text(x, 98 + j * 26, it, TYPE.sm, s.focus ? th.text : th.text2); });
    b += '</g>';
  });
  return { w: W, h: H, body: b, title: STACK.map((s) => `${s.title}: ${s.items.join(', ')}`).join('. ') };
}

function contact(th) {
  const W = PANEL_W, H = 176;
  let b = panel(th, W, H);
  b += `<g class="fade"><circle cx="${PAD + 4}" cy="51.5" r="4" fill="${th.accent}" class="pulse"/>${text(PAD + 18, 56, 'Open to work', TYPE.caption, th.text3)}</g>`;
  b += text(PAD, 100, CONTACT.title, TYPE.h2, th.text, { cls: 'in', style: delay(80) });
  b += text(PAD, 132, CONTACT.body, TYPE.body, th.text2, { cls: 'in', style: delay(140) });
  b += text(W - PAD, 56, CONTACT.email, TYPE.code, th.text2, { anchor: 'end', cls: 'fade', style: delay(200) });
  return { w: W, h: H, body: b, title: `${CONTACT.title} ${CONTACT.body} ${CONTACT.email}` };
}

// ============================== CONTRAST CHECK ==============================
function lum(hex) {
  const [rr, g, bb] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * rr + 0.7152 * g + 0.0722 * bb;
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
for (const [name, th] of Object.entries(THEMES)) {
  const pairs = [['text', 'surface'], ['text2', 'surface'], ['text3', 'surface'], ['text3', 'inset'], ['accent', 'surface'], ['onAccent', 'accent']];
  console.log(`contrast ${name}: ${pairs.map(([f, bg]) => { const v = ratio(th[f], th[bg]); return `${f}/${bg} ${v.toFixed(2)}${v < 4.5 ? ' FAIL' : ''}`; }).join(' | ')}`);
}

// ============================== BUILD ==============================
const jobs = [
  ['hero', hero], ['impact', impact], ['experience', experience], ['pipeline', pipeline], ['stack', stack], ['contact', contact],
  ...SECTIONS.map((s, i) => [`section-${i + 1}`, (th) => sectionHeader(th, s)]),
  ...CARDS.map((c, i) => [c.file, (th) => card(th, c, i)]),
  ...BUTTONS.map((bt) => [bt.file, (th) => button(th, bt)]),
];

// pass 1: render (collects every glyph used)
const rendered = [];
for (const [name, fn] of jobs) for (const theme of Object.keys(THEMES)) rendered.push([`${name}-${theme}.svg`, fn(THEMES[theme])]);

// subset the fonts to those glyphs and embed them
const tmp = mkdtempSync(join(tmpdir(), 'svgfonts-'));
const chars = join(tmp, 'chars.txt');
writeFileSync(chars, [...GLYPHS].join('') + '0123456789,~%+');
const faces = [
  ['Geist', 400, 'geist-sans-latin-400-normal.woff2'], ['Geist', 600, 'geist-sans-latin-600-normal.woff2'],
  ['Geist Mono', 400, 'geist-mono-latin-400-normal.woff2'], ['Geist Mono', 500, 'geist-mono-latin-500-normal.woff2'],
];
FONT_CSS = faces.map(([fam, w, file]) => {
  const dest = join(tmp, file);
  execFileSync('python3', ['-I', join(SCRIPTS, 'fonttool.py'), 'subset', join(SCRIPTS, 'fonts', file), chars, dest], { stdio: 'ignore' });
  return `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(dest).toString('base64')}) format('woff2')}`;
}).join('');
rmSync(tmp, { recursive: true, force: true });

// pass 2: write
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let total = 0;
for (const [file, c] of rendered) {
  const svg = svgDoc(c.w, c.h, c.body, c.css, c.title);
  total += svg.length;
  writeFileSync(join(OUT, file), svg);
}
console.log(`wrote ${rendered.length} files to assets/ (${(total / 1024).toFixed(0)} KB total)`);
