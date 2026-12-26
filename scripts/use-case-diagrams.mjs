// Builds one animated diagram per use case and a banner per industry page, then
// refreshes the picture blocks and the summary table in industries/*.md.
//   node scripts/use-case-diagrams.mjs
// Words, scene and illustration for each use case come from use-case-diagrams.txt.
// A page never repeats a scene, and no two use cases share a main illustration.
//
// As in industry-art.mjs: CSS motion only, and every file must read correctly at rest.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { A, C, P, R, S, balance, range, root, svg, text } from './svg-kit.mjs';
import { props, sourceProps } from './use-case-props.mjs';

const LOOP = 9; // seconds in one pass through sources, steps and decision
const CSS = `
@keyframes pop{0%,14%,100%{transform:scale(1)}5%{transform:scale(1.18)}}
@keyframes lit{0%,14%,100%{opacity:0}5%{opacity:1}}.lit{opacity:0}
@keyframes press{0%,20%,100%{transform:translateY(0)}7%,11%{transform:translateY(40px)}}
@keyframes seal{0%,7%,92%,100%{opacity:0}9%,88%{opacity:1}}
@keyframes ride{0%{transform:translateX(0)}88%{transform:translateX(var(--x));opacity:1}94%{transform:translateX(var(--x));opacity:0}95%{transform:translateX(0);opacity:0}100%{opacity:1}}
@keyframes fall{0%{transform:translateY(0);opacity:0}20%,75%{opacity:1}100%{transform:translateY(var(--y));opacity:0}}
.sb{stroke:#2f7fb8}.t{font:18px -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;fill:var(--ink)}.h{font-size:16px;fill:var(--soft)}.m{text-anchor:middle}.e{text-anchor:end}.k{font-weight:700;fill:var(--key)}.x{fill:#17384a}
.c{fill:var(--card)}.i{fill:none;stroke:#17384a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}`.replace(/\n/g, '');

const DARK = { ink: '#f2f7f7', key: '#f7c548', soft: '#a9cdd3' };
const LIGHT = { ink: '#17384a', key: '#a32c1c', soft: '#41626f' };
const HUES = ['#f7c548', '#5cc48d', '#6fbdf0', '#f58a7a'];
const SKIN = ['#8d5a3b', '#f0c39b', '#c98d62', '#5f3c28', '#e0a97c'], HAIR = ['#17384a', '#5a3524', '#2b2230'];

// 24 x 24 line icons for the steps, chosen by the first pattern that matches.
const stepIcon = (label) => [
  [/pull request/i, 'M7 3.5A2.5 2.5 0 1 0 7 8.5A2.5 2.5 0 1 0 7 3.5M17 15.5A2.5 2.5 0 1 0 17 20.5A2.5 2.5 0 1 0 17 15.5M7 8.5V20M7 12C7 18 11 18 14.5 18'],
  [/^(draft|write|fill|prepare|propose (redlines|edits)|leave|update|answer|suggest rewrites|generate|summar)/i, 'M4 20 5 15 16 4 20 8 9 19zM14 6 18 10'],
  [/^(calculate|compute|recompute|recalculate|size|estimate|score|price|quantify|normalize)/i, 'M5 3H19V21H5zM8 7H16M8.5 12H8.6M12 12H12.1M15.5 12H15.6M8.5 16.5H8.6M12 16.5H12.1M15.5 16.5H15.6'],
  [/^(track|schedule|monitor|report|forecast|compare versions|rebuild the timeline|build the timeline|build a news)/i, 'M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3M12 7V12L15.5 14'],
  [/^(flag|escalate|list the gap|list evidence|list the defect|hold|require|triage)/i, 'M6 21V4H18L15 8.5 18 13H6'],
  [/^(route|send|request|chase|message|ask|contact|open|queue|assign|create|follow|block)/i, 'M3 11 21 3 14 21 11 13z'],
  [/^(match|link|map|trace|reconcile|join|align|correlate|cluster|group|analyse the links|tie)/i, 'M10 8H7A4 4 0 0 0 7 16H10M14 8H17A4 4 0 0 1 17 16H14M8 12H16'],
  [/^(classify|sort|rank|order|split|parse|structure|list|separate|remove|pre-classify|form|index|scope|shortlist|code|apply redactions)/i, 'M4 6H20M4 12H15M4 18H10'],
  [/^(assemble|gather|collect|build|pull|package|combine|add|log|record|keep|rebuild)/i, 'M12 3 20 7.5V16.5L12 21 4 16.5V7.5zM4 7.5 12 12 20 7.5M12 12V21'],
  [/^(check|validate|verify|test|screen|confirm|audit|rerun|run|apply|cross|re-check|pre-check|patch|fix|cite)/i, 'M4 12.5 9.5 18 20 6.5'],
  [/^(find|search|look|detect|extract|read|scan|query|identify|enrich|locate|review|analyse|sample|investigate|drill|pick|select|compare|take)/i, 'M10.5 4A6.5 6.5 0 1 0 10.5 17A6.5 6.5 0 1 0 10.5 4M15.5 15.5 21 21'],
  [/./, 'M12 3 14 10 21 12 14 14 12 21 10 14 3 12 10 10z'],
].find(([re]) => re.test(label))[1];

const esc = (str) => str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const say = (str, x, y, cls = '') => `<text class="t ${cls}" x="${x}" y="${y}">${esc(str)}</text>`;
// Wrapped text, centred on y.
const para = (str, x, y, max, cls = '', lh = 21) => {
  const ls = balance(str, max);
  return ls.map((l, j) => say(l, x, y + 6 + (j - (ls.length - 1) / 2) * lh, cls)).join('');
};
const circle = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${more}/>`;
const box = (x, y, w, h, r, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${more}/>`;
const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more}/>`;
const line = (d, stroke, w, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
// Animation that starts f (0 to 1) of the way through the loop.
const cue = (f, k, origin, inner, v = {}) => A(k, origin, inner, { t: `${LOOP}s`, o: `${(f * LOOP - LOOP).toFixed(2)}s`, ...v });
const lit = (f, inner) => cue(f, 'lit', '', inner).replace('class="a"', 'class="a lit"');
const dots = (d, stroke) => `<path class="s a" style="--k:run;--v:-28;--t:1.4s;--e:linear" stroke="${stroke}" stroke-width="5" stroke-dasharray=".1 13.9" d="${d}"/>`;
const art = (name, cx, cy, size) => `<g transform="translate(${cx - size / 2} ${cy - size / 2}) scale(${+(size / 64).toFixed(3)})">${props[name]}</g>`;
const disc = (name, x, y, r, fill = '#8fc4cf') => circle(x, y, r, fill) + art(name, x, y, r * 1.24);
const chip = (label, x, y, r, fill, f) => cue(f, 'pop', `${x} ${y}`, `${circle(x, y, r, fill)}<path class="i" transform="translate(${x - r * 0.6} ${y - r * 0.6}) scale(${(r / 20).toFixed(2)})" d="${stepIcon(label)}"/>`);
const stepAt = (j) => 0.24 + j * 0.13;

const robot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${cue(0.17, 'pop', '0 0', circle(0, 0, 50, '#d8432f')
  + S('sw', 4, 'M0-37V-24') + C('y', 0, -38, 5.5) + R('w', -29, -25, 58, 46, 13) + R('y', -36, -12, 7, 18, 3) + R('y', 29, -12, 7, 18, 3)
  + A('blink', '', C('n', -12, -4, 5.5) + C('n', 12, -4, 5.5), { t: '3.5s' }) + S('sn', 3, 'M-9 9Q0 15 9 9'))}</g>`;

// The use case's own illustration: a main object with a smaller one beside it.
const hero = ([main, accent], x, y, size) => A('move', '', art(main, x, y, size), { y: '-5px', t: '4s' })
  + cue(0.1, 'pop', `${x + size * 0.48} ${y + size * 0.36}`, circle(x + size * 0.48, y + size * 0.36, size * 0.3, '#a9d8e0', ' stroke="#17384a" stroke-width="3"') + art(accent, x + size * 0.48, y + size * 0.36, size * 0.37));

const person = (px, py, i, who) => {
  const hue = /physician|clinic|nurse|pharmac|medical|scientist|coordinator and/i.test(who) ? '#fff8ec' : HUES[(i + 1) % 4];
  const hat = /engineer|planner|inspector|competent|examiner|safety lead|project manager|EHS|HSE/i.test(who);
  return circle(px, py, 62, '#7db3be') + shape(`M${px - 52} ${py + 33}C${px - 50} ${py + 4} ${px + 4} ${py + 4} ${px + 8} ${py + 33}L${px + 6} ${py + 61}A62 62 0 0 1 ${px - 52} ${py + 33}z`, hue)
    + circle(px - 22, py - 14, 19, SKIN[i % 5])
    + (hat ? shape(`M${px - 43} ${py - 18}A21 21 0 0 1 ${px - 1} ${py - 18}z`, '#f7c548') + R('n', px - 47, py - 20, 50, 5, 2)
      : shape(`M${px - 42} ${py - 14}A20 20 0 0 1 ${px - 2} ${py - 14}Q${px - 12} ${py - 26} ${px - 26} ${py - 25}Q${px - 38} ${py - 24} ${px - 42} ${py - 14}z`, HAIR[i % 3]))
    + R('w', px + 10, py - 8, 54, 64, 5) + S('sl', 4, `M${px + 19} ${py + 3}H${px + 55}M${px + 19} ${py + 13}H${px + 47}`)
    + cue(0.8, 'seal', '', C('g', px + 37, py + 36, 14) + S('sw', 3.5, `M${px + 30} ${py + 36} ${px + 35} ${py + 41} ${px + 44} ${py + 31}`))
    + cue(0.8, 'press', '', C('d', px + 37, py - 34, 8) + R('d', px + 33.5, py - 30, 7, 16) + R('n', px + 23, py - 17, 28, 9, 3));
};
// Right-hand column: the person, who they are and what they decide.
const decide = ({ who, what, i }, y = 40, x = 902) => {
  const names = balance(who, 23), does = balance(what[0].toUpperCase() + what.slice(1), 26);
  return say('A person decides', x, y, 'h m') + person(x, y + 80, i, who)
    + names.map((l, j) => say(l, x, y + 174 + j * 22, 'm k')).join('') + does.map((l, j) => say(l, x, y + 178 + (names.length + j) * 22, 'm')).join('');
};
const readsColumn = (d, ys, x = 22, fill) => say('Reads', x, ys[0] - 46, 'h')
  + d.reads.map((label, j) => cue(j * 0.05, 'pop', `${x + 28} ${ys[j]}`, disc(d.art[j], x + 28, ys[j], 28, fill)) + para(label, x + 66, ys[j], 15)).join('');
const readsRow = (d, xs, y, fill) => d.reads.map((label, j) => cue(j * 0.05, 'pop', `${xs[j]} ${y}`, disc(d.art[j], xs[j], y, 30, fill)) + para(label, xs[j], y + 55, 18, 'm')).join('');

// Each scene returns its height, colours and drawing.
const scenes = {
  // Work moves along a production line, one station per step.
  belt: (d) => {
    const n = d.steps.length, gap = 560 / n, y = 292;
    const xs = range(n).map((j) => 250 + gap * (j + 0.5));
    return [390, { ...LIGHT, bg: '#cfe5e8', card: '#fff8ec' }, readsColumn(d, [116, 206, 296])
      + range(n).map((j) => R('n', xs[j] - 5, 190, 10, 60) + box(xs[j] - 40, 128, 80, 76, 12, HUES[j % 4]) + R('n', xs[j] - 24, 204, 48, 12, 3)
        + chip(d.steps[j], xs[j], 166, 25, '#fff8ec', stepAt(j)) + para(d.steps[j], xs[j], 88, 13, 'm')).join('')
      + R('n', 232, y + 32, 580, 26, 13) + `<path class="s sl a" style="--k:run;--v:-28;--t:1.4s;--e:linear" stroke-width="4" stroke-dasharray="14 14" d="M248 ${y + 45}H796"/>`
      + range(8).map((j) => C('l', 252 + j * 77, y + 45, 5)).join('')
      + cue(0.15, 'ride', '', art(d.hero[0], 290, y, 74) + circle(334, y - 20, 19, '#8fc4cf', ' stroke="#17384a" stroke-width="2.5"') + art(d.hero[1], 334, y - 20, 23), { x: '455px', e: 'linear' })
      + decide(d)];
  },
  // A repeating cycle around the subject.
  orbit: (d) => {
    const cx = 492, cy = 206, r = 134, at = d.steps.length === 4 ? [-140, -40, 28, 152] : [-140, -40, 152];
    return [410, { ...DARK, bg: '#17384a', card: '#24526a' }, readsColumn(d, [110, 200, 290]) + circle(cx, cy, r, 'none', ' stroke="#2f6a85" stroke-width="16"') + dots(`M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}`, '#f7c548')
      + circle(cx, cy, 92, '#8fc4cf') + hero(d.hero, cx - 8, cy - 4, 100)
      + at.map((a, j) => { const x = cx + r * Math.cos(a * Math.PI / 180), y = cy + r * Math.sin(a * Math.PI / 180), s = Math.cos(a * Math.PI / 180) > 0; return chip(d.steps[j], +x.toFixed(1), +y.toFixed(1), 25, HUES[j % 4], stepAt(j)) + para(d.steps[j], +(x + (s ? 36 : -36)).toFixed(1), +(y - (a < 0 ? 12 : -10)).toFixed(1), 13, s ? '' : 'e'); }).join('')
      + robot(cx, cy + r + 6, 0.82) + decide(d)];
  },
  // Many items come in at the top; few come out.
  funnel: (d) => {
    const cx = 390, n = d.steps.length, h = 208 / n;
    const half = (y) => 300 - (y / 208) * 160;
    return [486, { ...DARK, bg: '#43284f', card: '#5a3968', soft: '#d5b9e0' }, readsRow(d, [170, 390, 610], 54, '#cfb3da')
      + [170, 390, 610].map((x, j) => A('fall', '', C('y', x, 138, 5), { y: '14px', t: '2s', o: `${-j * 0.6}s` })).join('')
      + d.steps.map((label, j) => { const y = 156 + j * h, a = half(j * h), b = half((j + 1) * h - 5); const form = `M${cx - a} ${y}H${cx + a}L${cx + b} ${y + h - 5}H${cx - b}z`;
        const w = label.length * 9.2 + 50, x = cx - w / 2 + 18;
        return shape(form, HUES[j % 4]) + lit(stepAt(j), shape(form, '#fff', ' fill-opacity=".35"')) + chip(label, x, y + (h - 5) / 2, 18, '#fff8ec', stepAt(j)) + say(label, x + 28, y + (h - 5) / 2 + 6, 'x'); }).join('')
      + A('fall', '', C('y', cx, 368, 6), { y: '22px', t: '1.6s' }) + circle(cx, 426, 50, '#8fc4cf') + hero(d.hero, cx - 5, 423, 58) + robot(150, 412, 0.9) + dots('M206 420H326', '#f7c548') + dots('M462 426C640 426 700 300 822 160', '#f7c548') + decide(d, 60)];
  },
  // Two records weighed against each other.
  scales: (d) => {
    const cx = 290;
    return [420, { ...LIGHT, bg: '#fbe6bd', card: '#fff8ec', soft: '#6b5a34' }, say('Reads', 22, 40, 'h')
      + R('n', cx - 6, 74, 12, 292) + R('n', cx - 90, 360, 180, 16, 8) + A('sway', `${cx} 84`, line(`M${cx - 180} 84H${cx + 180}`, '#17384a', 11)
        + [-180, 180].map((s, j) => { const x = cx + s; return S('sn', 3, `M${x} 84 ${x - 62} 184M${x} 84 ${x + 62} 184`) + art(d.art[j], x, 146, 66) + shape(`M${x - 76} 182H${x + 76}A76 34 0 0 1 ${x - 76} 182z`, j ? '#3f9b6b' : '#d8432f'); }).join(''), { v: '2.5deg', t: '5s' })
      + C('y', cx, 84, 14) + [0, 1].map((j) => para(d.reads[j], cx + (j ? 180 : -180), 248, 15, 'm')).join('')
      + circle(cx, 214, 70, '#8fc4cf') + hero(d.hero, cx - 7, 211, 82) + cue(0.1, 'pop', '66 330', disc(d.art[2], 66, 330, 30)) + para(d.reads[2], 106, 330, 11) + robot(438, 326, 0.88)
      + d.steps.map((label, j) => { const gap = 330 / d.steps.length, y = 48 + gap * (j + 0.5); return (j ? line(`M588 ${y - gap + 28}V${y - 28}`, '#b89a55', 4, ' stroke-dasharray=".1 9"') : '') + chip(label, 588, y, 24, HUES[j % 4], stepAt(j)) + para(label, 624, y, 16); }).join('')
      + decide(d)];
  },
  // A route with a sign at every step, ending at the subject.
  road: (d) => {
    const n = d.steps.length, gap = 520 / n;
    const road = 'M-10 262C100 262 130 300 230 300S380 254 480 254 620 296 750 290';
    return [440, { ...LIGHT, bg: '#bfe3c8', card: '#fff8ec', soft: '#2f5d43' }, shape('M0 210C160 150 300 230 470 190S800 150 1040 200V418A22 22 0 0 1 1018 440H22A22 22 0 0 1 0 418z', '#9fd3ad')
      + line(road, '#17384a', 52) + `<path class="s a" style="--k:run;--v:-56;--t:2s;--e:linear" stroke="#f7c548" stroke-width="4" stroke-dasharray="16 12" d="${road}"/>`
      + d.steps.map((label, j) => { const x = 40 + gap * (j + 0.5) + (n === 3 ? 6 : 0), y = 46 + (j % 2) * 34, w = Math.min(gap - 8, 150); return R('n', x - 4, y + 60, 8, 190 - y) + box(x - w / 2, y, w, 92, 10, '#fff8ec') + lit(stepAt(j), box(x - w / 2, y, w, 92, 10, HUES[j % 4], ' fill-opacity=".45"')) + chip(label, x, y + 2, 21, HUES[j % 4], stepAt(j)) + para(label, x, y + 56, n === 4 ? 14 : 16, 'm'); }).join('')
      + circle(684, 138, 82, '#8fc4cf') + hero(d.hero, 676, 134, 100)
      + cue(0.2, 'ride', '', robot(60, 262, 0.62), { x: '655px', e: 'linear' })
      + say('Reads', 22, 358, 'h') + d.reads.map((label, j) => cue(j * 0.05, 'pop', `${50 + j * 262} 398`, disc(d.art[j], 50 + j * 262, 398, 28)) + para(label, 88 + j * 262, 398, 19)).join('') + decide(d)];
  },
  // Linked records followed from one end to the other.
  chain: (d) => {
    const n = d.steps.length, gap = 580 / n, y = 116;
    const xs = range(n).map((j) => 240 + gap * (j + 0.5));
    return [406, { ...DARK, bg: '#1d4d40', card: '#2c6654', soft: '#a9d6c0' }, circle(108, y + 6, 84, '#8fc4cf') + hero(d.hero, 100, y + 2, 104)
      + range(n + 1).map((j) => { const x = j ? xs[j - 1] + gap / 2 : 218; return j === n ? '' : line(`M${x - 15} ${y}H${x + 15}`, '#f7c548', 13); }).join('')
      + xs.map((x, j) => box(x - gap / 2 + 20, y - 38, gap - 40, 76, 38, 'none', ` stroke="${HUES[j % 4]}" stroke-width="13"`) + lit(stepAt(j), box(x - gap / 2 + 20, y - 38, gap - 40, 76, 38, HUES[j % 4], ' fill-opacity=".5"')) + chip(d.steps[j], x, y, 24, HUES[j % 4], stepAt(j)) + para(d.steps[j], x, y + 72, n === 3 ? 20 : 14, 'm')).join('')
      + box(20, 244, 640, 142, 18, '#2c6654') + readsRow(d, [128, 340, 552], 294, '#a9d6c0') + dots('M664 316H696', '#f7c548') + robot(748, 316, 0.95) + dots('M108 214V240', '#f7c548') + decide(d)];
  },
  // An investigator's pinboard.
  board: (d) => {
    const pinned = (x, y, w, h, tilt, inner) => `<g transform="rotate(${tilt} ${x} ${y})">${box(x - w / 2 + 3, y - h / 2 + 5, w, h, 4, '#7d5230', ' fill-opacity=".45"')}${box(x - w / 2, y - h / 2, w, h, 4, '#fff8ec')}${inner}</g>`;
    const spots = [[108, 118, -4], [108, 330, 3], [312, 340, -3]], notes = [[518, 112, 2], [674, 118, -3], [522, 274, -2], [676, 280, 3]];
    const pinAt = (x, y) => C('d', x, y + 1, 7) + C('r', x, y - 1, 6);
    return [452, { ...LIGHT, bg: '#c99566', card: '#fff8ec', soft: '#4a2f1b' }, box(8, 8, 1024, 436, 16, '#d8a878')
      + spots.map(([x, y, t], j) => pinned(x, y, 164, 156, t, box(x - 70, y - 64, 140, 84, 2, '#8fc4cf') + art(d.art[j], x, y - 22, 66) + para(d.reads[j], x, y + 48, 16, 'm'))).join('')
      + pinned(320, 132, 190, 188, 2, box(238, 50, 164, 164, 2, '#8fc4cf') + hero(d.hero, 312, 128, 112))
      + notes.slice(0, d.steps.length).map(([x, y, t], j) => pinned(x, y, 144, 142, t, box(x - 72, y - 71, 144, 142, 4, HUES[j % 4]) + lit(stepAt(j), box(x - 72, y - 71, 144, 142, 4, '#fff8ec', ' fill-opacity=".5"')) + chip(d.steps[j], x, y - 26, 22, '#fff8ec', stepAt(j)) + para(d.steps[j], x, y + 32, 13, 'm x'))).join('')
      + `<path class="s sr a" style="--k:run;--v:-40;--t:3s;--e:linear" stroke-width="3" stroke-dasharray="14 6" d="M108 50 320 46M108 262 320 46M312 272 320 46M320 46 518 50 674 56"/>`
      + [[108, 50], [320, 46], [108, 262], [312, 272], [518, 50], [674, 56]].map(([x, y]) => pinAt(x, y)).join('')
      + robot(d.steps.length === 4 ? 598 : 676, d.steps.length === 4 ? 396 : 300, d.steps.length === 4 ? 0.7 : 1) + box(778, 24, 248, 404, 6, '#fff8ec') + decide(d, 62) + pinAt(902, 34)];
  },
  // Evidence that builds up step by step.
  stairs: (d) => {
    const n = d.steps.length, w = 548 / n, rise = 160 / (n - 1);
    return [430, { ...DARK, bg: '#1f5f8b', card: '#2f7fb8', soft: '#bfe0f2' }, readsColumn(d, [100, 190, 280], 22) + circle(330, 108, 82, '#8fc4cf') + hero(d.hero, 322, 104, 104)
      + d.steps.map((label, j) => { const x = 226 + j * w, y = 306 - j * rise; return shape(`M${x} ${y}H${x + w - 3}V430H${x}z`, HUES[j % 4]) + lit(stepAt(j), shape(`M${x} ${y}H${x + w - 3}V430H${x}z`, '#fff8ec', ' fill-opacity=".4"')) + chip(label, x + w / 2, y + 30, 22, '#fff8ec', stepAt(j)) + para(label, x + w / 2, y + 86, 13, 'm x'); }).join('')
      + robot(226 + w * (n - 0.5), 98, 0.86) + decide(d)];
  },
  // One document examined closely, with notes in the margin.
  scan: (d) => [430, { ...LIGHT, bg: '#a9d3dc', card: '#fff8ec', soft: '#2c5462' }, readsColumn(d, [116, 214, 312], 22, '#6fa9b8')
    + box(262, 34, 236, 362, 10, '#5f98a5') + box(254, 26, 236, 362, 10, '#fff8ec') + R('n', 276, 48, 120, 12, 4) + R('l', 276, 70, 186, 7, 3) + R('l', 276, 86, 150, 7, 3)
    + box(276, 106, 192, 184, 6, '#8fc4cf') + hero(d.hero, 360, 192, 132) + range(4).map((j) => R('l', 276, 306 + j * 18, [186, 160, 186, 100][j], 7, 3)).join('')
    + A('move', '', box(244, 104, 256, 34, 4, '#d8432f', ' fill-opacity=".16"') + R('r', 244, 136, 256, 5, 2), { y: '180px', t: '5s' }) + robot(262, 380, 0.7)
    + d.steps.map((label, j) => { const gap = 350 / d.steps.length, y = 34 + gap * (j + 0.5); return line(`M494 ${y}H556`, '#17384a', 2.5, ' stroke-dasharray="2 7"') + C('r', 490, y, 6) + chip(label, 582, y, 25, HUES[j % 4], stepAt(j)) + para(label, 618, y, 15); }).join('')
    + decide(d)],
  // A package put together from the ground up.
  blocks: (d) => {
    const n = d.steps.length, h = 236 / n;
    return [436, { ...LIGHT, bg: '#ffd98a', card: '#fff8ec', soft: '#6e5312' }, shape('M0 398H1040V414A22 22 0 0 1 1018 436H22A22 22 0 0 1 0 414z', '#d9a441')
      + d.reads.map((label, j) => { const y = 70 + j * 114; return box(22, y - 44, 208, 100, 8, '#c98d4e') + line(`M30 ${y - 20}H222M30 ${y + 32}H222`, '#a86f36', 3) + cue(j * 0.05, 'pop', `62 ${y + 6}`, disc(d.art[j], 62, y + 6, 31)) + para(label, 102, y + 6, 13, 'x'); }).join('')
      + d.steps.map((label, j) => { const y = 398 - h * (j + 1), x = 290 + (j % 2 ? 14 : -14); return box(x, y, 290, h - 4, 8, HUES[j % 4]) + [40, 250].map((k) => box(x + k - 17, y - 7, 34, 8, 3, HUES[j % 4])).join('') + lit(stepAt(j), box(x, y, 290, h - 4, 8, '#fff', ' fill-opacity=".4"')) + chip(label, x + 32, y + h / 2 - 2, 20, '#fff8ec', stepAt(j)) + say(label, x + 62, y + h / 2 + 4, 'x'); }).join('')
      + circle(436, 86, 68, '#8fc4cf') + hero(d.hero, 428, 83, 86) + S('sn', 6, 'M690 396V350') + robot(690, 316, 1.05) + dots('M640 300C612 280 640 150 524 98', '#a93020') + decide(d)];
  },
  // Separate lines that merge into one.
  metro: (d) => {
    const n = d.steps.length, gap = 500 / n, y = 200, hues = ['#d8432f', '#3f9b6b', '#2f7fb8'];
    return [420, { ...LIGHT, bg: '#fff3dc', card: '#f3dfb5', soft: '#6b5a34' }, say('Reads', 22, 36, 'h')
      + d.reads.map((label, j) => { const ry = 84 + j * 116; return line(`M54 ${ry}H212C250 ${ry} 240 ${y + (j - 1) * 9} 272 ${y + (j - 1) * 9}H782`, hues[j], 9); }).join('')
      + d.reads.map((label, j) => { const ry = 84 + j * 116; return cue(j * 0.05, 'pop', `54 ${ry}`, circle(54, ry, 34, hues[j]) + disc(d.art[j], 54, ry, 28)) + para(label, 94, ry + 34, 13); }).join('')
      + d.steps.map((label, j) => { const x = 300 + gap * (j + 0.5), up = j % 2 === 0; return box(x - 24, y - 28, 48, 56, 24, '#fff8ec', ' stroke="#17384a" stroke-width="5"') + chip(label, x, y, 19, HUES[j % 4], stepAt(j)) + para(label, x, y + (up ? -60 : 62), 16, 'm'); }).join('')
      + cue(0.2, 'ride', '', robot(268, y, 0.52), { x: '490px', e: 'linear' })
      + circle(n === 4 ? 612 : 380, 338, 70, '#8fc4cf') + hero(d.hero, n === 4 ? 604 : 372, 334, 88) + decide(d)];
  },
  // Constant watch, with signals picked up on the sweep.
  radar: (d) => {
    const cx = 404, cy = 210, r = 172, at = d.steps.length === 4 ? [-54, -18, 18, 54] : [-42, 0, 42];
    return [420, { ...DARK, bg: '#0f3a3a', card: '#1c5450', soft: '#9ad0c2' }, readsColumn(d, [120, 210, 300], 18, '#9ad0c2')
      + circle(cx, cy, r, '#1c5450', ' stroke="#5cc48d" stroke-width="4"') + [r * 0.76, r * 0.5].map((q) => circle(cx, cy, q, 'none', ' stroke="#3c8f78" stroke-width="2"')).join('') + line(`M${cx - r} ${cy}H${cx + r}M${cx} ${cy - r}V${cy + r}`, '#3c8f78', 2)
      + A('spin', `${cx} ${cy}`, shape(`M${cx} ${cy}V${cy - r}A${r} ${r} 0 0 1 ${cx + 110} ${cy - 132}z`, '#5cc48d', ' fill-opacity=".45"'), { t: '5s', e: 'linear' })
      + circle(cx, cy - 14, 84, '#8fc4cf') + hero(d.hero, cx - 8, cy - 18, 106) + robot(cx, cy + 126, 0.8)
      + at.map((a, j) => { const x = Math.round(cx + r * Math.cos(a * Math.PI / 180)), y = Math.round(cy + r * Math.sin(a * Math.PI / 180)); return A('halo', `${x} ${y}`, circle(x, y, 26, 'none', ` stroke="${HUES[j % 4]}" stroke-width="3"`), { t: '3s', o: `${-j * 0.7}s` }) + chip(d.steps[j], x, y, 24, HUES[j % 4], stepAt(j)) + para(d.steps[j], x + 36, y, x > 555 ? 14 : 18); }).join('')
      + decide(d)];
  },
};
const HALO = '@keyframes halo{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.5);opacity:0}}';

const slug = (h) => h.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
const sections = readFileSync(new URL('scripts/use-case-diagrams.txt', root), 'utf8').replace(/\r/g, '').split(/^## /m).slice(1);
const seen = new Set();
for (const section of sections) {
  const [page, ...rows] = section.trim().split('\n');
  const cases = rows.map((row, i) => {
    const [reads, steps, gate, look] = row.split(' | ');
    const [who, ...what] = gate.split(': '), [scene, pair] = look.split(' ');
    const d = { reads: reads.split(', '), steps: steps.split(', '), who, what: what.join(': '), scene, hero: pair.split('+'), i };
    if (!scenes[scene] || d.hero.some((name) => !props[name])) throw new Error(`${page} ${i + 1}: unknown scene or object in "${look}"`);
    const key = [...d.hero].sort().join('+');
    if (seen.has(key)) throw new Error(`${page} ${i + 1}: illustration ${pair} is already used`);
    seen.add(key);
    return { ...d, art: sourceProps(d.reads) };
  });
  if (new Set(cases.map((c) => c.scene)).size !== cases.length) throw new Error(`${page}: a scene is used twice`);
  const file = new URL(`industries/${page}.md`, root);
  let md = readFileSync(file, 'utf8').replace(/\r/g, '');
  const heads = [...md.matchAll(/^### (\d+\. .+)$/gm)].map((m) => m[1]);
  if (heads.length !== cases.length) throw new Error(`${page}: ${heads.length} use cases but ${cases.length} diagram rows`);
  const dir = `images/use-cases/${page}/`;
  mkdirSync(new URL(dir, root), { recursive: true });

  const title = md.match(/^# (.+)$/m)[1], count = `${cases.length} AI agent use cases`;
  const icon = md.match(/<!-- icon: ([\w-]+) -->/)[1];
  const drawing = readFileSync(new URL(`images/industries/${icon}.svg`, root), 'utf8').match(/<g transform="translate\(28 26\) scale\(.87\)">(.*)<\/g><\/svg>/s)[1];
  writeFileSync(new URL(`${dir}banner.svg`, root), svg(1040, 200, esc(`${title}: ${count}`),
    `<rect width="1040" height="200" rx="22" fill="#7db3be"/><path class="n" d="M250 0H1018A22 22 0 0 1 1040 22V178A22 22 0 0 1 1018 200H210z"/>`
    + `<g transform="translate(34 14) scale(1.42)">${drawing}</g>` + text(title, 282, 98, Math.min(54, 1500 / title.length), 'w', 0) + text(count, 282, 146, 30, 'y', 0)));

  // Drop the blocks written by the last run, then add fresh ones.
  const picture = (name, alt) => `<p align="center">\n  <img src="../${dir}${name}.svg" width="100%" alt="${esc(alt)}">\n</p>\n\n`;
  md = md.replace(/\n<p align="center">\n  <img src="\.\.\/images\/[^\n]+\n<\/p>\n\n/g, '').replace(/## Use cases at a glance\n[\s\S]*?\n(?=## )/, '')
    .replace(/^(# .+)\n+(?:<!-- icon: .+\n+)?/, (_, h) => `${h}\n\n<!-- icon: ${icon} -->\n\n${picture('banner', `${title}: ${count}`)}`)
    .replace('## Overview\n', () => `## Use cases at a glance\n\n| Use case | Who decides |\n| --- | --- |\n${heads.map((h, i) => `| [${h.replace(/\|/g, '\\|')}](#${slug(h)}) | ${cases[i].who} |`).join('\n')}\n\n## Overview\n`);
  heads.forEach((h, i) => {
    const c = cases[i], alt = `${h.replace(/^\d+\. /, '')}. The agent reads: ${c.reads.join(', ')}. It works through: ${c.steps.join(', ')}. ${c.who}: ${c.what}.`;
    const [height, { bg, ink, key, soft, card }, body] = scenes[c.scene](c);
    writeFileSync(new URL(`${dir}${i + 1}.svg`, root), svg(1040, height, esc(alt),
      `<style>${CSS}${c.scene === 'radar' ? HALO : ''}:root{--ink:${ink};--key:${key};--soft:${soft};--card:${card}}</style><rect width="1040" height="${height}" rx="22" fill="${bg}"/>${body}`));
    md = md.replace(`### ${h}\n`, () => `### ${h}\n\n${picture(i + 1, alt)}`);
  });
  writeFileSync(file, md);
}
console.log(`Wrote ${seen.size} use-case diagrams for ${sections.length} industry pages.`);
