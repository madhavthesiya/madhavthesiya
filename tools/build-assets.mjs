// Builds every SVG in ../assets, in a light and a dark version.
//
//   cd tools && npm install && node build-assets.mjs
//
// GitHub shows README SVGs as <img>, which cannot load web fonts, so each
// file carries a subset of Instrument Serif inside it as base64 WOFF2.
// To change a title, a number or a colour, edit the data below and rebuild.
import fs from 'node:fs';
import subsetFont from 'subset-font';

const OUT = new URL('../assets/', import.meta.url);
const FONT = new URL('./node_modules/@fontsource/instrument-serif/files/', import.meta.url);
const SERIF = fs.readFileSync(new URL('instrument-serif-latin-400-normal.woff2', FONT));
const SERIF_IT = fs.readFileSync(new URL('instrument-serif-latin-400-italic.woff2', FONT));

// Colours sit on GitHub's own page backgrounds (#ffffff and #0d1117).
// line and grey are the stall chart's two series; they passed the dataviz
// palette check (colour-blind separation, lightness, contrast) on both backgrounds.
const THEMES = {
  light: { ink: '#1f2328', muted: '#59636e', hair: '#d1d9e0', accent: '#c2410c', bg: '#ffffff', line: '#c2410c', grey: '#8c959f', wash: 0.07 },
  dark: { ink: '#e6edf3', muted: '#9198a1', hair: '#3d444d', accent: '#ff8a5b', bg: '#0d1117', line: '#f0763f', grey: '#6e7681', wash: 0.08 },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
async function face(family, font, text) {
  const sub = await subsetFont(font, text + ' ', { targetFormat: 'woff2' });
  return `@font-face{font-family:'${family}';src:url(data:font/woff2;base64,${sub.toString('base64')}) format('woff2');}`;
}
async function svg(name, w, h, label, { serif = '', italic = '' }, css, body) {
  const fonts = (serif ? await face('S', SERIF, serif) : '') + (italic ? await face('I', SERIF_IT, italic) : '');
  fs.writeFileSync(new URL(name, OUT),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">` +
    `<title>${esc(label)}</title><style>${fonts}${css}</style>${body}</svg>\n`);
}

// Instrument Serif advance widths are not available here, so lengths that
// depend on text width are measured once in a browser and recorded below.
const NAME_W = 560; // "Madhav Thesiya" at 104px, letter-spacing -1

const TITLES = [
  ['kosh', 'Kosh'],
  ['sevak', 'SEVAK'],
  ['aura', 'AURA'],
  ['rft', 'Resumable File Transfer'],
];
const CONTESTS = [
  ['1709', 'Codeforces', 'Expert, max rating'],
  ['2041', 'LeetCode', 'Knight, max rating'],
  ['1826', 'CodeChef', '4-star, max rating'],
  ['562', 'ICPC India 2026', 'of 4,055 teams'],
];

// Kosh's stall chart: latency by percentile while Redis was frozen for one
// second, measured by memtier and by kosh-loadgen, in milliseconds. Source:
// https://github.com/madhavthesiya/kosh/blob/main/bench/results/open-loop/README.md
// Each percentile sits at log10(1 / (1 - p)), as in an HdrHistogram plot; max is drawn one step on.
const TICKS = ['p50', 'p90', 'p99', 'p99.9', 'p99.99', 'max'];
const AT = [Math.log10(2), 1, 2, 3, 4, 5];
const MEMTIER = [0.823, 1.119, 1.431, 2.007, 10.18, 1003.5];
const KOSH_LOADGEN = [0.737, 1.13, 713, 981, 1010, 1010];
const Y_LABELS = [[1000, '1 s'], [100, '100 ms'], [10, '10 ms'], [1, '1 ms']];
const READINGS = [
  ['713 ms', 'kosh-loadgen, which I wrote'],
  ['1.43 ms', 'memtier, a popular tool'],
];

function stallChart(c) {
  const W = 880, X0 = 300, X1 = 788, TOP = 10, BOT = 142;
  const lo = Math.log10(0.5), hi = Math.log10(1500);
  const x = (i) => X0 + ((AT[i] - AT[0]) / (AT.at(-1) - AT[0])) * (X1 - X0);
  const y = (ms) => BOT - ((Math.log10(ms) - lo) / (hi - lo)) * (BOT - TOP);
  const f1 = (n) => n.toFixed(1);
  const pts = (series) => series.map((v, i) => [x(i), y(v)]);
  const path = (p) => p.map(([a, b], i) => `${i ? 'L' : 'M'}${f1(a)},${f1(b)}`).join('');
  const dot = ([a, b], fill) => `<circle cx="${f1(a)}" cy="${f1(b)}" r="4" fill="${fill}" stroke="${c.bg}" stroke-width="2"/>`;
  const k = pts(KOSH_LOADGEN), m = pts(MEMTIER);

  // The shaded band is what memtier did not count: between the lines, from p90 on.
  let body = `<path d="${path([...k.slice(1), ...m.slice(1).reverse()])}Z" fill="${c.line}" fill-opacity="${c.wash}"/>` +
    `<rect x="${X0 - 12}" y="${BOT + 2}" width="${X1 - X0 + 22}" height="1" fill="${c.hair}"/>`;
  TICKS.forEach((t, i) => { body += `<text class="a" x="${f1(x(i))}" y="${BOT + 24}" text-anchor="middle">${t}</text>`; });
  for (const [ms, label] of Y_LABELS) {
    body += `<rect x="${X1 + 12}" y="${f1(y(ms) - 0.5)}" width="6" height="1" fill="${c.hair}"/>` +
      `<text class="a" x="${W}" y="${f1(y(ms) + 7)}" text-anchor="end">${label}</text>`;
  }
  body += `<path d="${path(m)}" fill="none" stroke="${c.grey}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="${path(k)}" fill="none" stroke="${c.line}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` +
    m.map((p) => dot(p, c.grey)).join('') + k.map((p) => dot(p, c.line)).join('');

  // The two p99 readings, on the left, each keyed to its line by a stroke of its colour.
  const reading = ([num, note], cls, base, colour, weight) =>
    `<text class="${cls}" x="-2" y="${base}">${num}</text>` +
    `<rect x="0" y="${base + 18 - weight / 2}" width="22" height="${weight}" rx="${weight / 2}" fill="${colour}"/>` +
    `<text class="o" x="32" y="${base + 25}">${esc(note)}</text>`;
  body += reading(READINGS[0], 'v', 50, c.line, 3) + reading(READINGS[1], 'v2', 140, c.grey, 2);
  return body;
}

for (const [mode, c] of Object.entries(THEMES)) {
  // Hero: the name, and one rule that runs from it to the edge of the page.
  const tag = 'Systems, backend & applied AI';
  await svg(`hero-${mode}.svg`, 880, 176, 'Madhav Thesiya — systems, backend and applied AI',
    { serif: 'Madhav Thesiya', italic: tag },
    `.n{font:104px S;fill:${c.ink};letter-spacing:-1px}.t{font:italic 34px I;fill:${c.muted}}`,
    `<text class="n" x="-4" y="96">Madhav Thesiya</text>` +
    `<rect x="${NAME_W + 28}" y="90" width="${880 - NAME_W - 28}" height="5" fill="${c.accent}"/>` +
    `<text class="t" x="0" y="152">${esc(tag)}</text>`);

  // Section rule: a short accent bar on a hairline. Sits inside a heading.
  await svg(`rule-${mode}.svg`, 880, 6, '', {}, '',
    `<rect x="0" y="0" width="48" height="5" fill="${c.accent}"/><rect x="48" y="4" width="832" height="1" fill="${c.hair}"/>`);

  // Project titles, shown at their natural size so they stay legible on phones.
  for (const [key, name] of TITLES) {
    await svg(`title-${key}-${mode}.svg`, 440, 48, name, { serif: name },
      `.n{font:46px S;fill:${c.ink}}`,
      `<text class="n" x="-1" y="44">${esc(name)}</text>`);
  }

  // Kosh's stall chart, under the Kosh entry.
  await svg(`stall-${mode}.svg`, 880, 184,
    'Chart: Redis frozen for one second during a load test. kosh-loadgen, which I wrote, measured 713 ms at the 99th percentile, ' +
    'within 2% of the theoretical 700 ms; memtier, a popular tool, reported 1.43 ms for the same freeze.',
    { serif: READINGS.map((r) => r[0]).join('') + TICKS.join('') + Y_LABELS.map((l) => l[1]).join(''), italic: READINGS.map((r) => r[1]).join('') },
    `.v{font:54px S;fill:${c.ink}}.v2{font:54px S;fill:${c.muted}}.a{font:22px S;fill:${c.muted}}.o{font:italic 22px I;fill:${c.muted}}`,
    stallChart(c));

  // Contest numerals: four columns, the figures large and the labels short.
  const all = CONTESTS.map((r) => r.join('')).join('');
  let body = '';
  CONTESTS.forEach(([n, site, note], i) => {
    const x = i * 220;
    body += `<rect x="${x}" y="0" width="${i ? 1 : 0}" height="140" fill="${c.hair}"/>` +
      `<text class="s" x="${x + (i ? 22 : 0)}" y="32">${site}</text>` +
      `<text class="n" x="${x + (i ? 20 : -2)}" y="102">${n}</text>` +
      `<text class="o" x="${x + (i ? 22 : 0)}" y="134">${esc(note)}</text>`;
  });
  await svg(`contests-${mode}.svg`, 880, 142,
    'Codeforces Expert, max rating 1709. LeetCode Knight, max rating 2041. CodeChef 4-star, max rating 1826. ICPC India 2026 online preliminary, rank 562 of 4,055 teams.',
    { serif: all, italic: all },
    `.s{font:30px S;fill:${c.ink}}.n{font:76px S;fill:${c.ink}}.o{font:italic 25px I;fill:${c.muted}}`, body);
}
console.log('assets built');
