// Builds the animated README poster, the industry mind map and the per-industry icons.
//   node scripts/industry-art.mjs
// Output: images/ai-agent-use-cases.svg, images/industry-mind-map.svg and
// images/industries/<id>.svg
//
// GitHub shows README SVGs as images: no scripts, no web fonts. So motion is CSS
// inside each file, and text is drawn as outlines (industry-art-glyphs.json).
// Every icon must also read correctly at rest, for prefers-reduced-motion.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const font = JSON.parse(readFileSync(new URL('scripts/industry-art-glyphs.json', root)));

const CSS = `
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
const A = (k, origin, inner, v = {}) => {
  const vars = Object.entries(v).map(([p, x]) => `--${p}:${x}`).join(';');
  const o = origin ? `;transform-origin:${origin.split(' ').map((n) => `${n}px`).join(' ')}` : '';
  return `<g class="a" style="--k:${k}${vars && `;${vars}`}${o}">${inner}</g>`;
};
const R = (c, x, y, w, h, r = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''}/>`;
const C = (c, x, y, r) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const P = (c, d) => `<path class="${c}" d="${d}"/>`;
const S = (c, w, d, extra = '') => `<path class="s ${c}" stroke-width="${w}" d="${d}"${extra}/>`;
const range = (n) => [...Array(n).keys()];

const wheel = (x, y, r) => C('n', x, y, r) + A('spin', `${x} ${y}`, S('sl', 2.5, `M${x - r + 4} ${y}H${x + r - 4}M${x} ${y - r + 4}V${y + r - 4}`), { t: '1.6s', e: 'linear' }) + C('l', x, y, 2.5);
const gear = (c, x, y, r, teeth, phase) => range(teeth).map((i) =>
  `<rect class="${c}" x="${x - 5}" y="${y - r - 5}" width="10" height="14" rx="2" transform="rotate(${phase + (i * 360) / teeth} ${x} ${y})"/>`).join('') + C(c, x, y, r - 1) + C('w', x, y, r * 0.42);
const heart = (x, y, s) => `<path class="r" transform="translate(${x} ${y}) scale(${s})" d="M0 8C-14-2-9-12-3.5-10Q-1-9 0-6Q1-9 3.5-10C9-12 14-2 0 8z"/>`;
const node = (c, x, y, o) => A('beat', `${x} ${y}`, C(c, x, y, 8), { t: '3s', o });

// Each icon is drawn in a 120 x 120 box, standing on y = 112.
const industries = [
  ['healthcare', 'Healthcare', () => R('n', 10, 16, 100, 74, 8) + R('w', 17, 23, 86, 60, 3) + R('n', 52, 88, 16, 14) + R('n', 34, 102, 52, 9, 4)
    + `<g class="a s sr" style="--k:draw" stroke-dasharray="100" stroke-width="4"><path pathLength="100" d="M22 62H40L47 46 56 76 64 54 69 62H98"/></g>`
    + A('beat', '86 38', heart(86, 39, 0.95), { t: '1.3s' })],
  ['finance', 'Finance', () => R('n', 8, 106, 104, 6, 3)
    + [[14, 62, 'r', 0], [38, 48, 'g', 1], [62, 56, 'r', 2], [86, 30, 'g', 3]].map(([x, y, c, i]) =>
      R('n', x + 8, y - 10, 3, 116 - y) + A('grow', `${x} 106`, R(c, x, y, 19, 106 - y - 8, 3), { v: 0.62, t: '3.2s', o: `${-i * 0.7}s` })).join('')
    + S('sy', 5, 'M12 46 40 30 62 36 100 10M84 9H101V26')],
  ['education', 'Education', () => P('b', 'M28 56V84C28 104 92 104 92 84V56L60 72z') + P('n', 'M60 18 116 45 60 72 4 45z')
    + A('sway', '102 48', R('y', 100, 47, 4, 34) + P('y', 'M98 78H106L110 100H94z'), { v: '11deg', t: '2.6s' }) + S('sy', 4, 'M60 45 102 49') + C('y', 60, 45, 4)],
  ['customer-service', 'Customer service', () => S('sn', 9, 'M20 68V60A40 40 0 0 1 100 60V68') + R('r', 9, 58, 21, 36, 9) + R('r', 90, 58, 21, 36, 9)
    + S('sn', 5, 'M100 92C100 106 86 108 70 108') + C('n', 66, 108, 6)
    + A('move', '', R('w', 36, 46, 48, 32, 10) + P('w', 'M46 74V88L60 76z') + [48, 60, 72].map((x, i) => A('blink', '', C('b', x, 62, 4), { t: '1.5s', o: `${i * 0.2}s` })).join(''), { y: '-4px', t: '3s' })],
  ['retail', 'Retail', () => R('w', 16, 40, 88, 72) + R('b', 66, 62, 28, 50) + C('y', 88, 88, 2.5) + R('l', 24, 62, 34, 28) + R('n', 24, 90, 34, 4)
    + range(5).map((i) => P(i % 2 ? 'w' : 'r', `M${10 + i * 20} 22H${30 + i * 20}V44A10 10 0 0 1 ${10 + i * 20} 44z`)).join('') + R('n', 10, 14, 100, 10, 3)
    + A('sway', '41 56', S('sn', 2, 'M41 56 33 66M41 56 49 66') + R('y', 28, 66, 26, 15, 3) + S('sn', 2.5, 'M33 73.5H49'), { v: '9deg', t: '2.4s' })],
  ['transportation', 'Transportation', () => A('move', '', R('r', 4, 36, 68, 58, 5) + R('w', 12, 52, 44, 6, 3) + R('w', 12, 64, 30, 6, 3) + P('b', 'M72 50H94L114 72V94H72z') + P('l', 'M79 57H91L103 72H79z') + R('y', 108, 78, 7, 7, 2), { y: '-2px', t: '.7s' })
    + wheel(26, 96, 12) + wheel(92, 96, 12) + `<path class="s sn a" style="--k:run;--v:24;--t:.8s;--e:linear" stroke-width="4" stroke-dasharray="12 12" d="M4 114H116"/>`],
  ['manufacturing', 'Manufacturing', () => A('spin', '44 48', gear('r', 44, 48, 29, 10, 135), { t: '10s', e: 'linear' })
    + A('back', '82 86', gear('n', 82, 86, 20, 7, 315 + 180 / 7), { t: '7s', e: 'linear' })],
  ['real-estate', 'Real estate', () => R('d', 80, 22, 13, 30) + [0, 1, 2].map((i) => A('rise', '', C('l', 86, 14, 5), { t: '3.6s', o: `${-i * 1.2}s` })).join('')
    + R('w', 22, 54, 76, 58) + P('r', 'M60 14 112 60H8z') + R('n', 50, 78, 20, 34, 2) + C('y', 65, 96, 2)
    + [[29, 72, 0], [76, 72, 1.3]].map(([x, y, o]) => R('n', x, y, 16, 18, 2) + A('blink', '', R('y', x, y, 16, 18, 2), { t: '4s', o: `${o}s` })).join('')],
  ['agriculture', 'Agriculture', () => A('spin', '88 30', range(8).map((i) => `<rect class="y" x="86" y="6" width="4" height="10" rx="2" transform="rotate(${i * 45} 88 30)"/>`).join(''), { t: '12s', e: 'linear' }) + C('y', 88, 30, 12)
    + [[28, 56], [60, 46], [92, 60]].map(([x, y], i) => A('sway', `${x} 100`, S('sg', 5, `M${x} 104V${y}`)
      + range(3).map((j) => { const h = y + 6 + j * 13; return P('g', `M${x} ${h + 10}C${x - 16} ${h + 8} ${x - 15} ${h - 4} ${x - 14} ${h - 6}C${x - 4} ${h - 6} ${x} ${h + 2} ${x} ${h + 10}C${x} ${h + 2} ${x + 4} ${h - 6} ${x + 14} ${h - 6}C${x + 15} ${h - 4} ${x + 16} ${h + 8} ${x} ${h + 10}z`); }).join(''), { v: '5deg', t: '3s', o: `${-i * 0.5}s` })).join('')
    + P('n', 'M4 112C8 96 112 96 116 112z')],
  ['energy', 'Energy', () => P('g', 'M4 112C20 92 100 92 116 112z') + P('w', 'M57 46H63L67 106H53z')
    + A('spin', '60 44', range(3).map((i) => `<path class="w" transform="rotate(${i * 120} 60 44)" d="M57 44C52 26 56 10 60 2C66 14 66 30 63 44z"/>`).join(''), { t: '5s', e: 'linear' }) + C('r', 60, 44, 6)
    + A('blink', '', P('y', 'M98 48 84 72H94L89 92 106 66H96z'), { t: '2.4s' })],
  ['entertainment', 'Entertainment', () => R('n', 12, 46, 96, 64, 6) + P('y', 'M50 62 76 78 50 94z')
    + A('clap', '16 44', R('n', 12, 26, 96, 18, 4) + range(4).map((i) => P('w', `M${22 + i * 23} 26H${34 + i * 23}L${26 + i * 23} 44H${14 + i * 23}z`)).join(''), { t: '3s' })],
  ['legal', 'Legal', () => R('n', 57, 18, 6, 88) + R('n', 34, 104, 52, 8, 4) + C('y', 60, 16, 7)
    + A('sway', '60 30', R('y', 14, 27, 92, 6, 3) + [17, 103].map((x) => A('sway', `${x} 30`, S('sn', 2.5, `M${x} 30 ${x - 15} 72M${x} 30 ${x + 15} 72`) + P('r', `M${x - 18} 71H${x + 18}C${x + 16} 90 ${x - 16} 90 ${x - 18} 71z`), { v: '-8deg' })).join(''), { v: '8deg' })],
  ['human-resources', 'Human resources', () => R('w', 18, 8, 72, 104, 6) + C('b', 42, 34, 9) + P('b', 'M26 58C26 42 58 42 58 58z') + [70, 82, 94].map((y, i) => R('l', 28, y, [52, 44, 50][i], 6, 3)).join('') + R('l', 64, 28, 18, 6, 3)
    + A('move', '', C('n', 78, 48, 22) + C('l', 78, 48, 15) + S('sn', 9, 'M95 65 108 78') + S('sg', 5, 'M71 48 77 54 86 42'), { y: '32px', t: '5s' })],
  ['hospitality', 'Hospitality', () => A('sway', '60 92', P('y', 'M18 90A42 42 0 0 1 102 90z') + S('sw', 5, 'M32 76A30 30 0 0 1 50 58') + A('move', '', R('n', 57, 40, 6, 10) + C('n', 60, 38, 8), { y: '4px', t: '.8s' }), { v: '2.5deg', t: '.8s' })
    + R('n', 10, 92, 100, 14, 6) + A('blink', '', S('sr', 4.5, 'M20 46 10 36M38 28 32 14M100 46 110 36M82 28 88 14'), { t: '1.6s' })],
  ['gaming', 'Gaming', () => A('sway', '60 66', P('b', 'M34 34H86C112 34 118 76 114 94C111 106 98 104 90 92L82 80H38L30 92C22 104 9 106 6 94C2 76 8 34 34 34z')
    + R('w', 24, 52, 24, 8, 2) + R('w', 32, 44, 8, 24, 2)
    + [[84, 46, 'y'], [84, 66, 'r'], [74, 56, 'g'], [94, 56, 'w']].map(([x, y, c], i) => A('blink', '', C(c, x, y, 5.5), { t: '2s', o: `${i * 0.5}s` })).join(''), { v: '5deg', t: '3s' })],
  ['cybersecurity', 'Cybersecurity', () => P('n', 'M60 6 108 22V56C108 86 88 104 60 114C32 104 12 86 12 56V22z') + P('b', 'M60 17 98 30V56C98 80 82 94 60 103C38 94 22 80 22 56V30z')
    + S('sw', 6, 'M48 56V46A12 12 0 0 1 72 46V56') + R('w', 40, 54, 40, 30, 5) + C('n', 60, 66, 4.5) + R('n', 58, 66, 4, 11, 2)
    + A('move', '', R('y', 24, 34, 72, 4, 2), { y: '46px', t: '3.4s' })],
  ['e-commerce', 'E-commerce', () => [[36, 28, 24, 'r', 0], [64, 34, 20, 'y', 0.35], [86, 24, 18, 'g', 0.7]].map(([x, y, s, c, o]) => A('drop', '', R(c, x, y, s, 54 - y, 3) + R('w', x + s / 2 - 2, y, 4, 10), { o: `${o}s` })).join('')
    + P('b', 'M24 46H114L102 82H36z') + S('sn', 6, 'M4 24H18L36 90H102') + S('sl', 3, 'M46 54 50 74M70 54V74M92 54 88 74') + wheel(46, 103, 9) + wheel(92, 103, 9)],
  ['supply-chain', 'Supply chain', () => `<clipPath id="belt"><path d="M4 0H116V90H4z"/></clipPath><g clip-path="url(#belt)">`
    + A('belt', '', [-46, 8, 62].map((x) => R('y', x, 48, 36, 36, 3) + R('d', x + 14, 48, 8, 14)).join(''), { t: '3s', e: 'linear' }) + '</g>'
    + P('b', 'M42 84V34C42 22 78 22 78 34V84H70V38H50V84z') + A('blink', '', C('r', 60, 31, 3.5), { t: '1.5s' })
    + R('n', 4, 84, 112, 22, 11) + [16, 38, 60, 82, 104].map((x) => A('spin', `${x} 95`, C('l', x, 95, 7) + S('sn', 2, `M${x - 5} 95H${x + 5}`), { t: '1.2s', e: 'linear' })).join('')],
  ['software-development', 'Software development', () => R('n', 6, 16, 108, 92, 8) + R('l', 6, 16, 108, 16, 8) + R('l', 6, 24, 108, 8) + C('r', 17, 24, 3.5) + C('y', 28, 24, 3.5) + C('g', 39, 24, 3.5)
    + [[16, 42, 34, 'r'], [26, 54, 56, 'y'], [26, 66, 40, 'l'], [36, 78, 48, 'g'], [16, 90, 24, 'r']].map(([x, y, w, c], i) => A('type', `${x} ${y}`, R(c, x, y, w, 6, 3), { t: '5s', o: `${i * 0.35}s` })).join('')
    + A('blink', '', R('w', 46, 88, 6, 10), { t: '1s' })],
  ['data-science', 'Data science', () => {
    const cols = [[16, [34, 62, 90]], [60, [20, 48, 76, 104]], [104, [44, 80]]];
    const link = (i) => cols[i][1].flatMap((a) => cols[i + 1][1].map((b) => `M${cols[i][0]} ${a}L${cols[i + 1][0]} ${b}`)).join('');
    return S('sn', 2, link(0) + link(1)) + cols.map(([x, ys], i) => ys.map((y, j) => node('rwy'[i], x, y, `${i * 0.4 + j * 0.12}s`)).join('')).join('');
  }],
  ['travel', 'Travel', () => C('b', 60, 62, 36) + P('g', 'M40 36C52 30 58 36 54 46C50 56 40 52 36 62C30 60 28 46 40 36zM66 58C80 52 92 58 90 70C86 82 76 92 70 86C68 76 60 70 66 58z')
    + `<circle class="s sl" cx="60" cy="62" r="48" stroke-width="2.5" stroke-dasharray="5 7"/>`
    + A('spin', '60 62', '<path class="w" stroke="#17384a" stroke-width="2" stroke-linejoin="round" d="M82 14C80 11 74 11 70 11L58-1H52L58 11H49L45 6H41L44 14 41 22H45L49 17H58L52 29H58L70 17C74 17 80 17 82 14z"/>', { t: '9s', e: 'linear' })],
  ['construction', 'Construction', () => R('w', 66, 74, 46, 38) + [[72, 80], [88, 80], [72, 96], [88, 96]].map(([x, y]) => R('b', x, y, 10, 10)).join('')
    + S('sy', 4, 'M24 110V14M40 110V14M24 110 40 94 24 78 40 62 24 46 40 30 24 14') + R('n', 14, 106, 36, 7, 2) + R('y', 6, 18, 108, 7, 2) + S('sn', 2.5, 'M32 4 8 19M32 4 110 19') + R('r', 6, 25, 14, 14, 2)
    + A('move', '', R('n', 58, 24, 14, 6, 2) + R('n', 64, 30, 2, 20) + R('r', 54, 50, 22, 11, 2), { x: '32px', t: '5s' })],
  ['devops', 'DevOps', () => {
    const d = 'M60 60C48 40 40 32 28 32A28 28 0 0 0 28 88C40 88 48 80 60 60C72 40 80 32 92 32A28 28 0 0 1 92 88C80 88 72 80 60 60z';
    return S('sn', 15, d) + S('sr', 6, d, ' pathLength="100"') + `<path class="s sy a" style="--k:run;--v:-100;--t:3s;--e:linear" stroke-width="7" pathLength="100" stroke-dasharray="14 86" d="${d}"/>`;
  }],
  ['social-media', 'Social media', () => R('n', 24, 6, 56, 106, 9) + R('w', 29, 14, 46, 86, 2) + R('b', 33, 32, 38, 34, 2) + P('g', 'M33 66 46 48 55 58 62 52 71 66z') + C('y', 62, 41, 4) + C('r', 38, 23, 5) + R('l', 47, 20, 22, 5, 2) + R('l', 33, 74, 38, 5, 2) + R('l', 33, 84, 26, 5, 2)
    + [[94, 76, 1.1, 0], [104, 64, 0.8, 1], [90, 56, 0.7, 2]].map(([x, y, s, o]) => A('rise', '', heart(x, y, s), { t: '3s', o: `${-o}s` })).join('')],
];

// Icons for the industry pages only; the poster and mind map keep to the 24 above.
const pageIcons = [
  ['accounting', 'Accounting', () => R('n', 24, 6, 72, 106, 9) + R('l', 33, 15, 54, 24, 3) + A('type', '39 24', R('b', 39, 24, 42, 6, 3), { t: '3s' })
    + range(12).map((i) => { const [x, y] = [33 + (i % 3) * 20, 48 + Math.floor(i / 3) * 15]; return A('blink', '', R(i === 11 ? 'r' : i % 3 === 2 ? 'y' : 'w', x, y, 14, 10, 2), { t: '3s', o: `${((i * 5) % 12) * 0.25}s` }); }).join('')],
  ['automotive', 'Automotive', () => A('move', '', '<path class="w" stroke="#17384a" stroke-width="2" stroke-linejoin="round" transform="translate(-24 9)" d="M82 14C80 11 74 11 70 11L58-1H52L58 11H49L45 6H41L44 14 41 22H45L49 17H58L52 29H58L70 17C74 17 80 17 82 14z"/>', { x: '42px', y: '-4px', t: '5s' })
    + A('move', '', P('b', 'M4 88C4 74 12 70 26 68L42 50H78L96 68C110 70 116 76 116 88V98H4z') + P('l', 'M35 68 46 56H58V68zM63 56H75L87 68H63z') + R('y', 109, 78, 7, 7, 2) + R('r', 4, 78, 6, 7, 2), { y: '-2px', t: '.7s' })
    + wheel(28, 98, 13) + wheel(92, 98, 13)],
  ['banking', 'Banking', () => P('n', 'M60 12 112 42H8z') + A('beat', '60 31', C('y', 60, 31, 7), { t: '2s' }) + R('n', 14, 44, 92, 7)
    + range(4).map((i) => A('grow', `0 98`, R('w', 20 + i * 23, 53, 12, 45, 2), { v: 0.9, t: '3s', o: `${-i * 0.4}s` })).join('') + R('n', 12, 98, 96, 6) + R('r', 6, 104, 108, 8, 2)],
  ['government', 'Government', () => S('sn', 3, 'M60 6V36') + A('sway', '61 14', P('r', 'M61 6H86L80 13.5 86 21H61z'), { v: '7deg', t: '1.8s' })
    + P('b', 'M32 64A28 30 0 0 1 88 64z') + R('n', 24, 62, 72, 6, 2) + R('w', 12, 68, 96, 34) + range(6).map((i) => R('b', 19 + i * 15, 74, 7, 28, 2)).join('') + R('n', 6, 102, 108, 9, 2)],
  ['insurance', 'Insurance', () => [[12, 22, 0], [30, 10, 0.7], [92, 12, 0.4], [109, 26, 1.1]].map(([x, y, o]) => A('drop', '', P('b', `M${x} ${y - 8}C${x + 8} ${y + 3} ${x + 5} ${y + 9} ${x} ${y + 9}C${x - 5} ${y + 9} ${x - 8} ${y + 3} ${x} ${y - 8}z`), { t: '1.8s', o: `${o}s` })).join('')
    + R('w', 70, 84, 34, 28) + P('n', 'M87 66 109 86H65z') + R('b', 82, 96, 10, 16)
    + A('sway', '56 104', S('sn', 5, 'M56 18V98C56 112 38 112 38 100') + P('r', 'M6 62A50 46 0 0 1 106 62Q97 53 89 62Q81 53 72 62Q64 53 56 62Q48 53 40 62Q31 53 23 62Q15 53 6 62z') + P('y', 'M40 62Q40 34 56 17Q72 34 72 62Q64 53 56 62Q48 53 40 62z'), { v: '2.5deg', t: '3s' })],
  ['nonprofit', 'Nonprofit', () => A('beat', '62 40', heart(62, 42, 2.5), { t: '1.6s' }) + [[24, 40, 0], [100, 34, 1.2]].map(([x, y, o]) => A('rise', '', heart(x, y, 0.8), { t: '3.6s', o: `${-o}s` })).join('')
    + R('b', 4, 74, 18, 36, 3) + P('w', 'M22 78C36 72 48 80 58 84H76C86 84 86 95 76 95H60L78 96 100 80C110 74 116 84 108 91L84 109C80 112 76 112 70 112H22z') + S('sn', 3, 'M54 95H76')],
  ['oil-gas', 'Oil and gas', () => R('n', 4, 105, 112, 7, 2) + S('sn', 7, 'M60 42 40 104M60 42 80 104M50 78H70') + R('n', 88, 78, 24, 28, 3)
    + A('sway', '60 42', S('sn', 3, 'M15 58V88M98 42V84') + R('y', 18, 37, 88, 10, 3) + P('r', 'M28 26C10 30 6 50 10 64L30 58z'), { v: '7deg', t: '2.6s' })
    + C('n', 60, 42, 6) + A('spin', '98 88', C('r', 98, 88, 12) + R('w', 96, 78, 4, 10, 2), { t: '2.6s', e: 'linear' }) + R('n', 9, 84, 12, 22, 2)],
  ['pharma', 'Pharma', () => P('w', 'M46 14H74V46L104 98C108 106 102 112 95 112H25C18 112 12 106 16 98L46 46z') + P('g', 'M36 72H84L98 97C101 103 98 107 93 107H27C22 107 19 103 22 97z') + R('n', 40, 6, 40, 10, 4)
    + [[46, 96, 4, 0], [62, 100, 5.5, 1], [74, 94, 3.5, 2]].map(([x, y, q, o]) => A('rise', '', C('w', x, y, q), { t: '3s', o: `${-o}s` })).join('') + S('sr', 4, 'M64 54H72M64 64H76')],
  ['telecom', 'Telecom', () => S('sn', 6, 'M60 40 34 110M60 40 86 110') + S('sn', 4, 'M51 64 75 80M69 64 45 80M45 80 81 96M75 80 39 96') + A('beat', '60 34', C('r', 60, 34, 8), { t: '1.6s' })
    + ['M44 20A21 21 0 0 0 44 48M76 20A21 21 0 0 1 76 48', 'M32 10A36 36 0 0 0 32 58M88 10A36 36 0 0 1 88 58', 'M20 0A52 52 0 0 0 20 68M100 0A52 52 0 0 1 100 68'].map((d, i) => A('blink', '', S('sy', 5, d), { t: '1.8s', o: `${i * 0.25}s` })).join('') + R('n', 26, 107, 68, 6, 2)],
];

// align: 0 starts at x, .5 centres on it, 1 ends at it.
const text = (str, cx, y, size, cls, align = 0.5) => {
  const k = size / font.unitsPerEm;
  let x = 0;
  const glyphs = [...str].map((c) => { const [w, d] = font.glyphs[c]; const g = d && `<path transform="translate(${x})" d="${d}"/>`; x += w; return g; }).join('');
  return `<g class="${cls}" transform="translate(${(cx - x * k * align).toFixed(1)} ${y}) scale(${k.toFixed(4)} ${(-k).toFixed(4)})">${glyphs}</g>`;
};
const svg = (w, h, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title><style>${CSS}</style>${body}</svg>\n`;

// Single icons sit on a disc so they stay legible on GitHub's light and dark themes.
mkdirSync(new URL('images/industries/', root), { recursive: true });
for (const [id, name, draw] of [...industries, ...pageIcons]) {
  writeFileSync(new URL(`images/industries/${id}.svg`, root),
    svg(160, 160, `${name}, animated icon`, `<circle cx="80" cy="80" r="80" fill="#7db3be"/><g transform="translate(28 26) scale(.87)">${draw()}</g>`));
}

// Poster: four industries flank the ribbon, then rows of seven, seven and six.
const COL = 232, ROW = 226, W = 1680, H = 960, ICON = 1.12, HALF = 60 * ICON;
const spot = (i) => {
  if (i < 4) return [[0, 1, 5, 6][i], 0];
  if (i < 18) return [(i - 4) % 7, 1 + Math.floor((i - 4) / 7)];
  return [i - 18 + 0.5, 3];
};
const at = ([c, r]) => [28 + COL * (c + 0.5), 112 + ROW * r];
const [L, X] = [at([0, 0])[0], at([6, 0])[0]];
const y = range(4).map((r) => at([0, r])[1]);
const turn = (x, a, b, s) => `C${x + s * 172} ${a} ${x + s * 172} ${b} ${x} ${b}`;
const circuit = `M${L} ${y[0]}H${X}${turn(X, y[0], y[1], 1)}H${L}${turn(L, y[1], y[2], -1)}H${X}${turn(X, y[2], y[3], 1)}H${at([0.5, 3])[0]}`;

const cells = industries.map(([, name, draw], i) => {
  const [cx, cy] = at(spot(i));
  return `<ellipse cx="${cx}" cy="${cy + 60}" rx="66" ry="8" fill="#5f9aa7"/><g transform="translate(${cx - HALF} ${cy - HALF}) scale(${ICON})">${draw()}</g>${text(name, cx, cy + 97, 25, 'n')}`;
}).join('');
const dots = range(4).flatMap((r) => range(r === 3 ? 5 : 6).filter((c) => r || c === 0 || c === 5).map((c) => { const [cx, cy] = at([c + (r === 3 ? 1 : 0.5), r]); return C('w', cx, cy, 5); })).join('');
const ribbon = P('d', 'M508 92H596V212H508L540 152zM1172 92H1084V212H1172L1140 152z') + P('n', 'M560 188H596V212zM1120 188H1084V212z') + R('r', 560, 40, 560, 148)
  + text('AWESOME AI AGENT', 840, 105, 53, 'w') + text('USE CASES', 840, 165, 53, 'w');

writeFileSync(new URL('images/ai-agent-use-cases.svg', root), svg(W, H, 'Awesome AI agent use cases across 24 industries, animated poster',
  `<rect width="${W}" height="${H}" fill="#7db3be"/>${S('sl', 3, circuit)}${dots}`
  + `<path class="s sy a" style="--k:run;--v:-100;--t:14s;--e:linear" stroke-width="6" pathLength="100" stroke-dasharray="1.5 23.5" d="${circuit}"/>`
  + ribbon + cells));

const MAP_CSS = `
@keyframes send{0%{stroke-dashoffset:16}8%,100%{stroke-dashoffset:-101}}
@keyframes land{0%,6%,14%,100%{transform:scale(1)}9%{transform:scale(1.12)}}
@keyframes ping{0%,7%{transform:scale(1);opacity:0}8%{opacity:.9}18%,100%{transform:scale(1.24);opacity:0}}
.pg{opacity:0}@keyframes halo{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.3);opacity:0}}
.bd{font:17px -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;fill:#d5e6ea}.ex{font-weight:700;fill:#f7c548}`.replace(/\n/g, '');

// Mind map: what agents do in each industry, plus one project from the README table.
const info = {
  healthcare: ['Medical diagnosis, patient care and health monitoring', 'AI Health Assistant'],
  finance: ['Trading, fraud detection and automated financial advising', 'Automated Trading Bot'],
  education: ['Personalized learning experiences and virtual tutors', 'Virtual AI Tutor'],
  'customer-service': ['Chatbots and virtual assistants that handle customer queries efficiently', '24/7 AI Chatbot'],
  retail: ['Personalized shopping, inventory management and recommendations', 'Product Recommendation Agent'],
  transportation: ['Route optimization, autonomous driving and logistics', 'Self-Driving Delivery Agent'],
  manufacturing: ['Predictive maintenance, quality assurance and robotics', 'Factory Process Monitoring Agent'],
  'real-estate': ['Property search, pricing analysis and virtual tours', 'Property Pricing Agent'],
  agriculture: ['Precision farming, crop monitoring and yield prediction', 'Smart Farming Assistant'],
  energy: ['Grid management, renewable energy optimization and consumption analysis', 'Energy Demand Forecasting Agent'],
  entertainment: ['Content creation, recommendations and personalized media experiences', 'Content Personalization Agent'],
  legal: ['Legal research, document review and contract analysis', 'Legal Document Review Assistant'],
  'human-resources': ['Talent acquisition, employee training and workforce management', 'Recruitment Recommendation Agent'],
  hospitality: ['Booking management, personalized travel suggestions and customer experience', 'Virtual Travel Assistant'],
  gaming: ['NPC behavior, game design and real-time player assistance', 'AI Game Companion Agent'],
  cybersecurity: ['Threat detection, incident response and vulnerability management', 'Real-Time Threat Detection Agent'],
  'e-commerce': ['Dynamic pricing, product recommendations and customer insights', 'E-commerce Personal Shopper Agent'],
  'supply-chain': ['Inventory optimization, demand forecasting and route planning', 'Logistics Optimization Agent'],
  'software-development': ['Coding agent fleets, orchestration and shared agent memory', 'Citadel'],
  'data-science': ['Data cleaning, feature engineering, modeling and visualization', 'AI Data Science Team'],
  travel: ['Trip planning, and flight and hotel search and booking', 'Azure AI Travel Agents'],
  construction: ['Measuring and quantity takeoff from PDF plans', 'OpenTakeoff'],
  devops: ['Incident investigation and CI/CD reliability', 'OpenSRE'],
  'social-media': ['Sourcing, curating and scheduling posts with human approval', 'Social Media Agent'],
};
const wrap = (str, max) => str.split(' ').reduce((ls, word) => {
  if (`${ls.at(-1)} ${word}`.length <= max) ls.push(`${ls.pop()} ${word}`); else ls.push(word);
  return ls;
}, ['']).map((l) => l.trim()).filter(Boolean);

// Narrowest wrap that needs no extra line, so no word is left on its own.
const balance = (str, max) => {
  const n = wrap(str, max).length;
  while (wrap(str, max - 1).length === n) max -= 1;
  return wrap(str, max);
};

// The hub signals one industry at a time, clockwise: down the right side, up the left.
const MW = 1400, STEP = 116, MH = STEP * 12 + 40, MX = MW / 2, MY = MH / 2, SIDE = industries.length / 2, BEAT = 0.7;
const cycle = industries.length * BEAT;
const branches = industries.map(([id, name, draw], i) => {
  const s = i < SIDE ? 1 : -1;
  const row = i < SIDE ? i : industries.length - 1 - i;
  const cy = 20 + STEP * (row + 0.5), ix = MX + s * 238, tx = MX + s * 300;
  const from = MX + s * (112 - Math.abs(row - (SIDE - 1) / 2) * 16);
  const d = `M${from} ${MY}C${from} ${cy} ${MX + s * 130} ${cy} ${ix - s * 42} ${cy}`;
  const v = { t: `${cycle.toFixed(1)}s`, o: `${(i * BEAT - cycle).toFixed(1)}s`, e: 'linear' };
  const [what, example] = info[id];
  const lines = balance(what, 42);
  const top = cy - (lines.length * 21 + 21) / 2 + 2;
  const anchor = s > 0 ? 'start' : 'end';
  const hue = ['#f0624d', '#f7c548', '#5cc48d', '#5fb3e6'][i % 4];
  const ring = (fill) => `<circle cx="${ix}" cy="${cy}" r="46" fill="${fill}" stroke="${hue}" stroke-width="5"/>`;
  return {
    line: `<path class="s" stroke="${hue}" stroke-width="5" d="${d}"/><path class="s sw a" style="--k:send;--t:${v.t};--o:${v.o};--e:linear" stroke-width="8" pathLength="100" stroke-dasharray="15 300" stroke-dashoffset="16" d="${d}"/>`,
    node: A('ping', `${ix} ${cy}`, ring('none'), v).replace('class="a"', 'class="a pg"')
      + A('land', `${ix} ${cy}`, `${ring('#7db3be')}<g transform="translate(${ix - 30} ${cy - 31}) scale(.5)">${draw()}</g>`, v)
      + text(name, tx, top, 25, 'w', s > 0 ? 0 : 1)
      + lines.map((l, j) => `<text class="bd" x="${tx}" y="${top + 22 + j * 21}" text-anchor="${anchor}">${l}</text>`).join('')
      + `<text class="bd ex" x="${tx}" y="${top + 23 + lines.length * 21}" text-anchor="${anchor}">Example: ${example}</text>`,
  };
});
const HUB = 148;
const hub = [0, 1].map((i) => A('halo', `${MX} ${MY}`, C('r', MX, MY, HUB), { t: '4s', e: 'ease-out', o: `${-i * 2}s` }).replace('class="a"', 'class="a pg"')).join('')
  + C('w', MX, MY, HUB + 7) + C('r', MX, MY, HUB)
  + S('sw', 5, `M${MX} ${MY - 106}V${MY - 88}`) + A('beat', `${MX} ${MY - 110}`, C('y', MX, MY - 110, 8), { t: '1.4s' })
  + R('w', MX - 46, MY - 90, 92, 68, 20) + R('y', MX - 57, MY - 69, 11, 26, 4) + R('y', MX + 46, MY - 69, 11, 26, 4)
  + A('blink', '', C('n', MX - 19, MY - 60, 8.5) + C('n', MX + 19, MY - 60, 8.5), { t: '3.5s' }) + S('sn', 4, `M${MX - 14} ${MY - 40}Q${MX} ${MY - 31} ${MX + 14} ${MY - 40}`)
  + text('Industry', MX, MY + 20, 34, 'w') + text('applications of', MX, MY + 57, 34, 'w') + text('AI agents', MX, MY + 94, 34, 'w');
const orbits = [230, 330, 430, 530, 630].map((q) => `<circle cx="${MX}" cy="${MY}" r="${q}" fill="none" stroke="#21495e" stroke-width="2" stroke-dasharray="2 12" stroke-linecap="round"/>`).join('');
writeFileSync(new URL('images/industry-mind-map.svg', root), svg(MW, MH, 'Mind map of AI agent applications in 24 industries, with an example project for each',
  `<rect width="${MW}" height="${MH}" rx="32" fill="#17384a"/><style>${MAP_CSS}</style>${orbits}${branches.map((b) => b.line).join('')}${branches.map((b) => b.node).join('')}${hub}`));

console.log(`Wrote poster, mind map and ${industries.length + pageIcons.length} icons.`);
