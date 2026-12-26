// Shared drawing helpers for industry-art.mjs and use-case-diagrams.mjs.
import { readFileSync } from 'node:fs';

export const root = new URL('..', import.meta.url);
const font = JSON.parse(readFileSync(new URL('scripts/industry-art-glyphs.json', root)));
// The font subset has no comma, so draw one.
font.glyphs[','] ??= [font.unitsPerEm * 0.24, 'M50 130H190V20L110 -130H50L90 0H50z'];

export const CSS = `
.n{fill:#17384a}.r{fill:#d8432f}.y{fill:#f7c548}.g{fill:#3f9b6b}.w{fill:#fff8ec}.b{fill:#2f7fb8}.l{fill:#cfe5e8}.d{fill:#a93020}
.s{fill:none;stroke-linecap:round;stroke-linejoin:round}
.sn{stroke:#17384a}.sr{stroke:#d8432f}.sy{stroke:#f7c548}.sg{stroke:#3f9b6b}.sw{stroke:#fff8ec}.sl{stroke:#cfe5e8}
.a{animation:var(--k) var(--t,4s) var(--e,ease-in-out) var(--o,0s) infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes back{to{transform:rotate(-360deg)}}
@keyframes sway{0%,100%{transform:rotate(calc(var(--v)*-1))}50%{transform:rotate(var(--v))}}
@keyframes move{0%,100%{transform:translate(0,0)}50%{transform:translate(var(--x,0px),var(--y,0px))}}
@keyframes belt{to{transform:translateX(54px)}}
@keyframes grow{0%,100%{transform:scaleY(1)}50%{transform:scaleY(var(--v))}}
@keyframes type{0%{transform:scaleX(0)}45%,100%{transform:scaleX(1)}}
@keyframes blink{0%,55%,100%{opacity:1}75%{opacity:.15}}
@keyframes beat{0%,40%,100%{transform:scale(1)}20%{transform:scale(1.25)}}
@keyframes draw{0%{stroke-dashoffset:100}65%,100%{stroke-dashoffset:0}}
@keyframes run{to{stroke-dashoffset:var(--v)}}
@keyframes clap{0%,60%,100%{transform:rotate(0)}30%{transform:rotate(-24deg)}42%{transform:rotate(2deg)}}
@keyframes rise{0%{transform:translateY(8px);opacity:0}25%{opacity:1}100%{transform:translateY(-34px);opacity:0}}
@keyframes drop{0%{transform:translateY(-30px);opacity:0}30%,85%{transform:translateY(0);opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.a{animation:none}}
`.replace(/\n/g, '');

// Animated group: keyframe name, transform origin "x y", and optional variables.
export const A = (k, origin, inner, v = {}) => {
  const vars = Object.entries(v).map(([p, x]) => `--${p}:${x}`).join(';');
  const o = origin ? `;transform-origin:${origin.split(' ').map((n) => `${n}px`).join(' ')}` : '';
  return `<g class="a" style="--k:${k}${vars && `;${vars}`}${o}">${inner}</g>`;
};
export const R = (c, x, y, w, h, r = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''}/>`;
export const C = (c, x, y, r) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
export const P = (c, d) => `<path class="${c}" d="${d}"/>`;
export const S = (c, w, d, extra = '') => `<path class="s ${c}" stroke-width="${w}" d="${d}"${extra}/>`;
export const range = (n) => [...Array(n).keys()];

// align: 0 starts at x, .5 centres on it, 1 ends at it.
export const text = (str, cx, y, size, cls, align = 0.5) => {
  const k = size / font.unitsPerEm;
  let x = 0;
  const glyphs = [...str].map((c) => { const [w, d] = font.glyphs[c]; const g = d && `<path transform="translate(${x})" d="${d}"/>`; x += w; return g; }).join('');
  return `<g class="${cls}" transform="translate(${(cx - x * k * align).toFixed(1)} ${y}) scale(${k.toFixed(4)} ${(-k).toFixed(4)})">${glyphs}</g>`;
};
export const svg = (w, h, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title><style>${CSS}</style>${body}</svg>\n`;

export const wrap = (str, max) => str.split(' ').reduce((ls, word) => {
  if (`${ls.at(-1)} ${word}`.length <= max) ls.push(`${ls.pop()} ${word}`); else ls.push(word);
  return ls;
}, ['']).map((l) => l.trim()).filter(Boolean);

// Narrowest wrap that needs no extra line, so no word is left on its own.
export const balance = (str, max) => {
  const n = wrap(str, max).length;
  while (max > 1 && wrap(str, max - 1).length === n) max -= 1;
  return wrap(str, max);
};
