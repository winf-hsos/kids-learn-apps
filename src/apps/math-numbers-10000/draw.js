// Number helpers and drawings of the math app: number words, judges for typed numbers and clock times,
// the place value chart with counters, the number line, an analog clock, solids, their nets and column sums.

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const LT = '&lt;', GT = '&gt;';
// 10 000 is written with a narrow space as in the workbook; four-digit numbers stay without one.
const fmt = n => n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n);
// Typed numbers: spaces, dots and apostrophes as thousands separators are fine.
const parseNum = v => { const s = String(v).trim().replace(/[\s.'’ ]/g, ''); return /^\d+$/.test(s) ? +s : NaN; };
// A typed number field; check(n) replaces the exact comparison when several answers are right.
const numField = (label, n, o = {}) => ({
  label, sol: o.sol || fmt(n), numeric: true,
  judge: v => { const x = parseNum(v); return o.check ? o.check(x) : { ok: x === n }; },
});
// A typed item with one or more number fields (kind 'type' of the core quiz engine).
const typed = (lead, q, fields, x, hint) => ({ kind: 'type', lead, q, fields: [].concat(fields), x, hint });

// ---------------------------------------------------------------------------
// Number words up to 10 000, written as one word like in class
// ---------------------------------------------------------------------------
const W_ONES = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
const W_TEENS = ['zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const W_TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const wordHead = d => d === 1 ? 'ein' : W_ONES[d];
function wordUnder100(n) {
  if (n < 10) return W_ONES[n];
  if (n < 20) return W_TEENS[n - 10];
  const e = n % 10;
  return (e ? wordHead(e) + 'und' : '') + W_TENS[Math.floor(n / 10)];
}
function numberWord(n) {
  if (n === 0) return 'null';
  if (n === 10000) return 'zehntausend';
  const t = Math.floor(n / 1000), h = Math.floor(n / 100) % 10;
  return (t ? wordHead(t) + 'tausend' : '') + (h ? wordHead(h) + 'hundert' : '') + wordUnder100(n % 100);
}
const digitsOf = n => ({ T: Math.floor(n / 1000) % 10, H: Math.floor(n / 100) % 10, Z: Math.floor(n / 10) % 10, E: n % 10 });
const PLACE = { ZT: 10000, T: 1000, H: 100, Z: 10, E: 1 };
const PLACE_NAME = { T: 'Tausender', H: 'Hunderter', Z: 'Zehner', E: 'Einer' };

// ---------------------------------------------------------------------------
// Clock times and durations
// ---------------------------------------------------------------------------
const pad2 = m => String(m).padStart(2, '0');
const tstr = (h, m) => `${h}.${pad2(m)} Uhr`;
const durStr = d => d < 60 ? `${d} min` : `${Math.floor(d / 60)} h${d % 60 ? ` ${d % 60} min` : ''}`;
// Two fields for a clock time; on an analog clock 3 and 15 o'clock are both right.
const timeFields = (h, m, twelve = false) => [
  { label: 'Stunde', sol: String(h), numeric: true, judge: v => { const x = parseNum(v); return { ok: twelve ? x % 12 === h % 12 && x <= 24 : x % 24 === h % 24 && x <= 24 }; } },
  { label: 'Minute', sol: pad2(m), numeric: true, judge: v => ({ ok: parseNum(v) === m }) },
];
const durFields = d => [numField('Stunden (h)', Math.floor(d / 60)), numField('Minuten (min)', d % 60)];

// ---------------------------------------------------------------------------
// Drawings (inline SVG, colors from the theme)
// ---------------------------------------------------------------------------
const r1 = x => Math.round(x * 10) / 10;

// Place value chart with counters (d: { T, H, Z, E } counts); hl marks one column.
function placeTable(d, o = {}) {
  const cols = o.cols || ['T', 'H', 'Z', 'E'], w = 56, W = cols.length * w;
  let s = `<rect x="1.5" y="1.5" width="${W}" height="130" rx="8" fill="var(--card)" stroke="currentColor" stroke-width="3"/>
    <path d="M1.5 30 H${W + 1.5}" stroke="currentColor" stroke-width="2.5"/>`;
  cols.forEach((c, i) => {
    const x = 1.5 + i * w;
    if (i) s += `<path d="M${x} 1.5 V131.5" stroke="currentColor" stroke-width="2.5"/>`;
    if (o.hl && o.hl.includes(c)) s += `<rect x="${x + 2}" y="32" width="${w - 4}" height="97" rx="5" class="pt-hl"/>`;
    s += `<text x="${x + w / 2}" y="22" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">${c}</text>`;
    for (let k = 0; k < (d[c] || 0); k++) s += `<circle cx="${x + 14 + (k % 3) * 14}" cy="${44 + Math.floor(k / 3) * 22}" r="6.5" class="pt-dot"/>`;
  });
  return svg(s, `0 0 ${W + 3} 133`);
}
// Place value chart with digits, as on the learn card (3428 → T H Z E).
function digitTable(n, cols = ['ZT', 'T', 'H', 'Z', 'E']) {
  const w = 46, W = cols.length * w, ds = String(n).padStart(cols.length, ' ');
  let s = `<rect x="1.5" y="1.5" width="${W}" height="70" rx="8" fill="var(--card)" stroke="currentColor" stroke-width="3"/><path d="M1.5 30 H${W + 1.5}" stroke="currentColor" stroke-width="2.5"/>`;
  cols.forEach((c, i) => {
    const x = 1.5 + i * w;
    if (i) s += `<path d="M${x} 1.5 V71.5" stroke="currentColor" stroke-width="2.5"/>`;
    s += `<text x="${x + w / 2}" y="22" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${c}</text>`;
    if (ds[i].trim()) s += `<text x="${x + w / 2}" y="60" text-anchor="middle" font-size="26" font-weight="700" class="pt-digit">${ds[i]}</text>`;
  });
  return svg(s, `0 0 ${W + 3} 74`);
}

// Number line from start in n equal steps; flag marks one tick, labels lists the labelled ticks.
function numberLine(o) {
  const n = o.n || 10, x0 = 24, x1 = 316, dx = (x1 - x0) / n, y = 58;
  let s = `<path d="M${x0 - 12} ${y} H${x1 + 14}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M${x1 + 8} ${y - 6} L${x1 + 16} ${y} L${x1 + 8} ${y + 6}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (let i = 0; i <= n; i++) {
    const x = r1(x0 + i * dx), big = i === 0 || i === n || i * 2 === n;
    s += `<path d="M${x} ${y - (big ? 11 : 7)} V${y + (big ? 11 : 7)}" stroke="currentColor" stroke-width="${big ? 3 : 2}"/>`;
  }
  (o.labels || [0, n]).forEach(i => { s += `<text x="${r1(x0 + i * dx)}" y="${y + 36}" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">${fmt(o.start + i * o.step)}</text>`; });
  if (o.flag !== undefined) {
    const x = r1(x0 + o.flag * dx);
    s += `<path d="M${x} ${y - 8} V${y - 46}" stroke="currentColor" stroke-width="2.5"/><path d="M${x} ${y - 46} L${x + 22} ${y - 38} L${x} ${y - 30} Z" class="nl-flag" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`;
  }
  return svg(s, '0 0 340 102');
}

// Analog clock showing h:m.
function clockFace(h, m) {
  let s = '<circle cx="50" cy="50" r="46" fill="var(--card)" stroke="currentColor" stroke-width="4"/>';
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI / 30, ri = i % 5 ? 40 : 36.5;
    s += `<path d="M${r1(50 + ri * Math.sin(a))} ${r1(50 - ri * Math.cos(a))} L${r1(50 + 42.5 * Math.sin(a))} ${r1(50 - 42.5 * Math.cos(a))}" stroke="currentColor" stroke-width="${i % 5 ? 1 : 2.6}"/>`;
  }
  for (let i = 1; i <= 12; i++) {
    const a = i * Math.PI / 6;
    s += `<text x="${r1(50 + 28.5 * Math.sin(a))}" y="${r1(54.5 - 28.5 * Math.cos(a))}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${i}</text>`;
  }
  const hand = (a, len, w, cls) => `<path d="M50 50 L${r1(50 + len * Math.sin(a))} ${r1(50 - len * Math.cos(a))}" stroke-width="${w}" stroke-linecap="round" class="${cls}"/>`;
  s += hand(((h % 12) + m / 60) * Math.PI / 6, 21, 5.5, 'ck-h') + hand(m * Math.PI / 30, 34, 3.2, 'ck-m') + '<circle cx="50" cy="50" r="3.6" fill="currentColor"/>';
  return svg(s);
}

// Solids as drawn in the workbook: visible edges solid, hidden edges dashed.
const poly = (pts, cls) => `<path d="M${pts.join(' L')} Z" class="${cls}"/>`;
const edge = (a, b) => `M${a} L${b}`;
const hidden = d => `<path d="${d}" class="sd-hid"/>`;
const lines = d => `<path d="${d}" class="sd-line"/>`;
function box([A, B, C, D, E, F, G, H]) {
  return poly([A, B, C, D], 'sd-a') + poly([A, E, F, B], 'sd-b') + poly([B, F, G, C], 'sd-c')
    + hidden(`${edge(E, H)} ${edge(H, D)} ${edge(H, G)}`)
    + lines(`M${A} L${B} L${C} L${D} Z ${edge(A, E)} L${F} L${B} ${edge(F, G)} L${C}`);
}
const SOLID_ART = {
  cube: () => box(['22,42', '62,42', '62,82', '22,82', '40,26', '80,26', '80,66', '40,66']),
  cuboid: () => box(['8,48', '70,48', '70,80', '8,80', '28,32', '90,32', '90,64', '28,64']),
  pyramid: () => {
    const [P1, P2, P3, P4, S] = ['14,82', '62,82', '88,62', '40,62', '50,12'];
    return poly([S, P1, P2], 'sd-a') + poly([S, P2, P3], 'sd-c') + hidden(`${edge(P1, P4)} L${P3} ${edge(S, P4)}`)
      + lines(`M${P1} L${P2} L${P3} L${S} Z ${edge(S, P2)}`);
  },
  prism: () => {
    const [T1, T2, T3, U1, U2, U3] = ['10,82', '52,82', '31,46', '44,64', '86,64', '65,28'];
    return poly([T1, T2, T3], 'sd-a') + poly([T2, U2, U3, T3], 'sd-c') + poly([T1, T3, U3, U1], 'sd-b')
      + hidden(`${edge(T1, U1)} L${U2} ${edge(U1, U3)}`) + lines(`M${T1} L${T2} L${T3} Z ${edge(T3, U3)} L${U2} L${T2}`);
  },
  cylinder: () => `<path d="M20 24 V76 A30 10 0 0 0 80 76 V24 Z" class="sd-a"/><ellipse cx="50" cy="24" rx="30" ry="10" class="sd-b"/>`
    + hidden('M20 76 A30 10 0 0 1 80 76') + lines('M20 24 V76 A30 10 0 0 0 80 76 V24 M20 24 A30 10 0 0 1 80 24 A30 10 0 0 1 20 24'),
  cone: () => `<path d="M50 12 L20 78 A30 10 0 0 0 80 78 Z" class="sd-a"/>` + hidden('M20 78 A30 10 0 0 1 80 78')
    + lines('M50 12 L20 78 A30 10 0 0 0 80 78 Z'),
  sphere: () => `<circle cx="50" cy="50" r="37" class="sd-a"/>` + hidden('M13 50 A37 11 0 0 1 87 50')
    + `<path d="M13 50 A37 11 0 0 0 87 50" class="sd-line" stroke-width="2"/><circle cx="50" cy="50" r="37" class="sd-line"/><ellipse cx="37" cy="34" rx="8" ry="5" class="sd-shine"/>`,
};
const NET_ART = {
  net_cube: () => [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]].map(([c, r]) => `<rect x="${6 + c * 22}" y="${17 + r * 22}" width="22" height="22" class="sd-a sd-line"/>`).join(''),
  net_cuboid: () => [[6, 40, 14, 20], [20, 40, 30, 20], [50, 40, 14, 20], [64, 40, 30, 20], [20, 26, 30, 14], [20, 60, 30, 14]]
    .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="sd-a sd-line"/>`).join(''),
  net_pyramid: () => `<rect x="35" y="35" width="30" height="30" class="sd-b sd-line"/>`
    + [['35,35', '65,35', '50,8'], ['35,65', '65,65', '50,92'], ['35,35', '35,65', '8,50'], ['65,35', '65,65', '92,50']].map(p => poly(p, 'sd-a sd-line')).join(''),
  net_prism: () => [20, 40, 60].map(y => `<rect x="28" y="${y}" width="44" height="20" class="sd-a sd-line"/>`).join('')
    + poly(['28,40', '28,60', '10.7,50'], 'sd-b sd-line') + poly(['72,40', '72,60', '89.3,50'], 'sd-b sd-line'),
  net_cylinder: () => `<rect x="19" y="36" width="62" height="28" class="sd-a sd-line"/><circle cx="50" cy="25" r="10" class="sd-b sd-line"/><circle cx="50" cy="75" r="10" class="sd-b sd-line"/>`,
  net_cone: () => `<path d="M50 8 L84.1 44.6 A50 50 0 0 1 15.9 44.6 Z" class="sd-a sd-line"/><circle cx="50" cy="71" r="12" class="sd-b sd-line"/>`,
};
const solidSvg = key => svg(`<g class="solid">${(SOLID_ART[key] || NET_ART[key])()}</g>`);

// Column sum as written in the notebook; rows are numbers or strings (a trailing space shifts a row to the left).
function columnCalc(a, b, op, res = '', carry = '') {
  const cells = (s, first = '') => [first, ...String(s).padStart(4, ' ')].map(c => `<span>${c === ' ' ? '' : c}</span>`).join('');
  return `<div class="ccalc">${cells(a)}${cells(b, op)}${carry ? `<div class="cc-carry">${cells(carry)}</div>` : ''}<i></i>${cells(res)}</div>`;
}
