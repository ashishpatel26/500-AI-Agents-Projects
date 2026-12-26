#!/usr/bin/env node
/**
 * Generate a star-history SVG from the GitHub API.
 *
 * star-history.com's public API started returning 404/500, which left a broken
 * image in the README. This renders the same chart from data we already own.
 *
 * Reconstructing the curve does not need all N stargazers: asking for
 * `per_page=1&page=N` returns exactly the Nth one, so a few dozen sampled
 * points describe the shape as well as tens of thousands would. That keeps this
 * to ~40 API calls instead of ~350.
 *
 * GitHub refuses to list stargazers past the 40,000th, so sampling only seeds
 * the curve. Each run then logs the exact current total in the history file,
 * which is what draws everything after that - at one API call per run.
 *
 *   GITHUB_TOKEN=... node scripts/star-history.mjs owner/repo star-history.svg history.json
 *   node scripts/star-history.mjs --self-check
 */

import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const API = 'https://api.github.com';
const SAMPLES = 40;
const MAX_LISTED = 40000; // stargazers beyond this return HTTP 422
const FRAMES = 60; // steps in the count-up
const W = 800, H = 400;
const STAR = 'M0-12 3.5-4 12-3.7 5.3 1.5 7.6 10 0 5.2-7.6 10-5.3 1.5-12-3.7-3.5-4z';
const LOOP_S = 12, DRAW_PCT = 55; // animation: loop length, share spent drawing
const PAD_L = 70, PAD_R = 30, PAD_T = 30, PAD_B = 50;

async function get(url, token, accept = 'application/vnd.github+json') {
  const headers = { Accept: accept, 'User-Agent': 'star-history-generator' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status} for ${url}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// Only the stargazers endpoint documents/needs this media type - it's what
// makes starred_at appear in the response. Sending it on other endpoints
// (like /repos/{repo}) is undocumented behaviour we shouldn't rely on.
const STAR_JSON = 'application/vnd.github.star+json';

export async function fetchPoints(repo, token, stars, samples = SAMPLES) {
  const total = Math.min(stars, MAX_LISTED);
  if (!total) return [];

  // Evenly spaced 1-based indices, always including the first and last star.
  let indices;
  if (total <= samples) {
    indices = Array.from({ length: total }, (_, i) => i + 1);
  } else {
    const step = (total - 1) / (samples - 1);
    indices = [...new Set(
      Array.from({ length: samples }, (_, i) => Math.round(1 + i * step))
    )].sort((a, b) => a - b);
  }

  const points = [];
  for (const n of indices) {
    let page;
    try {
      page = await get(`${API}/repos/${repo}/stargazers?per_page=1&page=${n}`, token, STAR_JSON);
    } catch (e) {
      // A gap mid-curve is survivable, so skip rather than abort the whole run.
      console.error(`  skip index ${n}: ${e.message}`);
      continue;
    }
    const at = page?.[0]?.starred_at;
    if (at) points.push([new Date(at), n]);
  }

  points.sort((a, b) => a[0] - b[0]);
  return points;
}

/** Log today's exact total, replacing any earlier reading from the same UTC day. */
export function record(points, total, now) {
  const day = (d) => d.toISOString().slice(0, 10);
  return [...points.filter(([d]) => day(d) !== day(now)), [now, total]];
}

/** Round the axis maximum up to a readable step (1/2/2.5/5 x 10^n). */
export function niceTicks(hi, count = 5) {
  if (hi <= 0) return { ticks: [0], top: 1 };
  const raw = hi / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  let step = 10 * mag;
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (m * mag >= raw) { step = m * mag; break; }
  }
  const top = Math.round(step * count);
  return { ticks: Array.from({ length: count + 1 }, (_, i) => Math.round(step * i)), top };
}

export function fmt(n) {
  if (n < 1000) return String(n);
  return n % 1000 === 0 ? `${n / 1000}k` : `${(n / 1000).toFixed(1)}k`;
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const monthYear = (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

export function renderSvg(points, repo) {
  if (!points.length) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"></svg>\n`;
  }

  const t0 = points[0][0], t1 = points[points.length - 1][0];
  const span = Math.max(t1 - t0, 1);
  const { ticks, top } = niceTicks(points[points.length - 1][1]);

  const px = (d) => PAD_L + ((d - t0) / span) * (W - PAD_L - PAD_R);
  const py = (v) => H - PAD_B - (v / top) * (H - PAD_T - PAD_B);

  const line = points.map(([d, v]) => `${px(d).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const area = `${PAD_L},${H - PAD_B} ${line} ${px(t1).toFixed(1)},${H - PAD_B}`;

  const grid = ticks.map((t) =>
    `<line x1="${PAD_L}" y1="${py(t).toFixed(1)}" x2="${W - PAD_R}" y2="${py(t).toFixed(1)}" class="grid"/>`
  ).join('\n');

  const ylab = ticks.map((t) =>
    `<text x="${PAD_L - 10}" y="${(py(t) + 4).toFixed(1)}" class="lbl" text-anchor="end">${fmt(t)}</text>`
  ).join('\n');

  const xlab = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(t0.getTime() + (t1 - t0) * (i / 4));
    return `<text x="${px(d).toFixed(1)}" y="${H - PAD_B + 22}" class="lbl" text-anchor="middle">${monthYear(d)}</text>`;
  }).join('\n');

  // One loop: the star climbs the curve while a clip uncovers the line behind
  // it, then the finished chart holds. Both run linearly on x so they stay in
  // step. Unanimated, the SVG is the complete chart (prefers-reduced-motion).
  const at = (d) => (((d - t0) / span) * DRAW_PCT).toFixed(2);
  const pos = ([d, v]) => `translate(${px(d).toFixed(1)}px,${py(v).toFixed(1)}px)`;
  const last = points[points.length - 1];
  const climb = points.map((p) => `${at(p[0])}%{transform:${pos(p)}}`).join('') + `100%{transform:${pos(last)}}`;

  // Each axis step the curve has passed pops in as the star reaches it.
  const passed = ticks.slice(1).map((t) => points.find(([, v]) => v >= t)).filter(Boolean);
  const pops = passed.map(([d], i) =>
    `@keyframes m${i}{0%,${at(d)}%{transform:scale(0)}${(+at(d) + 3).toFixed(2)}%{transform:scale(1.5)}${(+at(d) + 5).toFixed(2)}%,100%{transform:scale(1)}}`
  ).join('\n  ');
  const marks = passed.map(([d, v], i) => {
    const x = px(d).toFixed(1), y = py(v).toFixed(1);
    return `<g class="an" style="animation-name:m${i};transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="5" class="mk"/><text x="${(+x - 10).toFixed(1)}" y="${(+y - 8).toFixed(1)}" class="ttl" text-anchor="end">${fmt(ticks[i + 1])}</text></g>`;
  }).join('\n');

  const stars = last[1].toLocaleString('en-US');

  // The counter is a strip of numbers behind a one-line window. It steps in time
  // with the star, reading each value off the curve at the star's position.
  const valueAt = (t) => {
    const i = points.findIndex(([d]) => d >= t);
    if (i <= 0) return points[Math.max(i, 0)][1];
    const [[d0, v0], [d1, v1]] = [points[i - 1], points[i]];
    return Math.round(v0 + ((v1 - v0) * (t - d0)) / Math.max(d1 - d0, 1));
  };
  const counts = Array.from({ length: FRAMES }, (_, i) =>
    i === FRAMES - 1 ? last[1] : valueAt(new Date(t0.getTime() + (span * i) / (FRAMES - 1))));
  const strip = counts.map((n, i) => `<text x="126" y="${102 + i * 50}" class="cn">${n.toLocaleString('en-US')}</text>`).join('');
  const roll = counts.map((_, i) => `${((i / (FRAMES - 1)) * DRAW_PCT).toFixed(2)}%{transform:translateY(${-50 * i}px)}`).join('')
    + `100%{transform:translateY(${-50 * (FRAMES - 1)}px)}`;
  const updated = `${new Date().getUTCDate()} ${monthYear(new Date())}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Star history for ${repo}">
<style>
  .bg{fill:#ffffff} .grid{stroke:#d8dee4;stroke-width:1}
  .lbl{fill:#57606a;font:12px -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}
  .ttl{fill:#1f2328;font:600 14px -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}
  .ln{fill:none;stroke:#ffc107;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}
  .ar{fill:#ffc107;opacity:.15}
  .mk{fill:#ffffff;stroke:#ffc107;stroke-width:2.5} .st{fill:#ffc107;stroke:#ffffff;stroke-width:1.5;stroke-linejoin:round}
  .an{animation:${LOOP_S}s linear infinite}
  .rv{animation-name:reveal;transform-origin:${PAD_L}px 0} .cl{animation-name:climb}
  .cn{fill:#1f2328;font:700 38px -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}
  .ro{animation-name:roll;animation-timing-function:step-end}
  .pu{animation:pulse 1.5s ease-in-out infinite}
  @keyframes reveal{0%{transform:scaleX(0)}${DRAW_PCT}%,100%{transform:scaleX(1)}}
  @keyframes climb{${climb}}
  @keyframes roll{${roll}}
  @keyframes pulse{50%{transform:scale(1.25)}}
  ${pops}
  @media (prefers-color-scheme: dark){
    .bg{fill:#0d1117} .grid{stroke:#30363d} .lbl{fill:#8b949e} .ttl,.cn{fill:#e6edf3} .mk{fill:#0d1117} .st{stroke:#0d1117}
  }
  @media (prefers-reduced-motion: reduce){ .an,.pu{animation:none} }
</style>
<rect width="${W}" height="${H}" class="bg"/>
${grid}
<clipPath id="reveal"><rect x="${PAD_L}" y="0" width="${W - PAD_L - PAD_R}" height="${H}" class="an rv"/></clipPath>
<g clip-path="url(#reveal)">
<polygon points="${area}" class="ar"/>
<polyline points="${line}" class="ln"/>
</g>
${marks}
<clipPath id="window"><rect x="80" y="64" width="260" height="50"/></clipPath>
<path class="st" transform="translate(104 89) scale(1.3)" d="${STAR}"/>
<g clip-path="url(#window)"><g class="an ro" transform="translate(0 ${-50 * (FRAMES - 1)})">${strip}</g></g>
<g class="an cl" transform="translate(${px(t1).toFixed(1)} ${py(last[1]).toFixed(1)})"><path class="st pu" d="${STAR}"/></g>
${ylab}
${xlab}
<text x="${PAD_L}" y="20" class="ttl">${repo} &#183; ${stars} stars</text>
<text x="${W - PAD_R}" y="20" class="lbl" text-anchor="end">updated ${updated}</text>
</svg>
`;
}

/** Smallest thing that fails if the maths breaks. */
function selfCheck() {
  const pts = [
    [new Date('2024-01-01T00:00:00Z'), 1],
    [new Date('2024-06-01T00:00:00Z'), 500],
    [new Date('2025-01-01T00:00:00Z'), 1000],
  ];
  const svg = renderSvg(pts, 'owner/repo');
  const ok = (c, m) => { if (!c) throw new Error(`self-check failed: ${m}`); };

  ok(svg.startsWith('<svg'), 'must emit an svg root');
  ok(svg.includes('1,000 stars'), 'final count must be rendered');
  ok(svg.includes('polyline'), 'curve must be drawn');

  ok(svg.includes(`y="${102 + 50 * (FRAMES - 1)}" class="cn">1,000<`), 'counter must finish on the live total');
  const t1 = new Date('2025-01-01T09:00:00Z');
  ok(record(pts, 1005, t1).length === 3 && record(pts, 1005, t1)[2][1] === 1005, 'same-day reading is replaced');
  ok(record(pts, 1005, new Date('2025-01-02T00:00:00Z')).length === 4, 'new day is appended');

  // Animation: the star must finish on the last point, and be switch-off-able.
  const end = svg.match(/<polyline points="([^"]+)"/)[1].split(' ').pop().split(',');
  ok(svg.includes(`100%{transform:translate(${end[0]}px,${end[1]}px)}`), 'star must finish on the last point');
  ok(svg.includes('prefers-reduced-motion'), 'motion must be optional');
  ok(!svg.includes('NaN') && !renderSvg(pts.slice(0, 1), 'x/y').includes('NaN'), 'no NaN, even with one star');

  // Monotonic time must map to monotonic x, and stay inside the plot area.
  const xs = svg.match(/<polyline points="([^"]+)"/)[1]
    .split(' ').map((p) => parseFloat(p.split(',')[0]));
  ok(xs.every((x, i) => i === 0 || x >= xs[i - 1]), 'x must increase with time');
  ok(xs.every((x) => x >= PAD_L - 0.5 && x <= W - PAD_R + 0.5), 'curve must stay in frame');

  const ys = svg.match(/<polyline points="([^"]+)"/)[1]
    .split(' ').map((p) => parseFloat(p.split(',')[1]));
  ok(ys.every((y) => y >= PAD_T - 0.5 && y <= H - PAD_B + 0.5), 'curve must stay vertically in frame');

  const { ticks, top } = niceTicks(35133);
  ok(top >= 35133, 'axis must not clip the highest value');
  ok(ticks[0] === 0 && ticks.every((t, i) => i === 0 || t > ticks[i - 1]), 'ticks ascend from zero');

  ok(fmt(1000) === '1k' && fmt(1500) === '1.5k' && fmt(999) === '999', 'number formatting');
  ok(renderSvg([], 'x/y').startsWith('<svg'), 'zero stars must not crash');

  console.log('self-check OK');
}

async function main() {
  if (process.argv.includes('--self-check')) return selfCheck(), 0;

  const repo = process.argv[2] || process.env.GITHUB_REPOSITORY;
  const out = process.argv[3] || 'images/star-history.svg';
  if (!repo) {
    console.error('usage: star-history.mjs owner/repo [out.svg] [history.json]');
    return 2;
  }

  const token = process.env.GITHUB_TOKEN;
  const log = process.argv[4];
  const { stargazers_count: total } = await get(`${API}/repos/${repo}`, token);

  let points;
  if (log && existsSync(log)) {
    points = JSON.parse(readFileSync(log, 'utf8')).map(([d, n]) => [new Date(d), n]);
  } else {
    console.log(`sampling ${repo} ...`);
    points = await fetchPoints(repo, token, total);
  }
  if (!points.length) {
    console.error('no stargazer data returned');
    return 1;
  }
  points = record(points, total, new Date());
  if (log) writeFileSync(log, `${JSON.stringify(points)}\n`, 'utf8');

  mkdirSync(dirname(out) || '.', { recursive: true });
  writeFileSync(out, renderSvg(points, repo), 'utf8');
  console.log(`wrote ${out} from ${points.length} points, ${points[points.length - 1][1]} stars`);
  return 0;
}

// pathToFileURL handles the Windows drive-letter form (file:///d:/...) that
// naive string concatenation gets wrong.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(await main());
}
