// Drawings of the fairy land: the painting-by-numbers pictures and the unicorn to dress up.

// ---------------------------------------------------------------------------
// Painting by numbers (box 200 x 200). A region is [number, svg element, label x, label y, size].
// Each picture maps its numbers to color names; the easy ones come first.
// ---------------------------------------------------------------------------
const PAINT_COLORS = {
  rot: '#F25C6E', orange: '#FF9F43', gelb: '#FFD23F', gruen: '#5CCB7A', blau: '#4FA3F7',
  lila: '#A77BEA', rosa: '#F8A5C9', braun: '#9A6B4B', hellbraun: '#E2B98A',
};
const COLOR_WORDS = { rot: 'Rot', orange: 'Orange', gelb: 'Gelb', gruen: 'Grün', blau: 'Blau', lila: 'Lila', rosa: 'Rosa', braun: 'Braun', hellbraun: 'Hellbraun' };
Object.entries(COLOR_WORDS).forEach(([k, w]) => { VOICE['col-' + k] = w + '.'; });

const ell = (cx, cy, rx, ry, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const circ = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const path = d => `<path d="${d}"/>`;
const band = (r1, r2) => path(`M${100 - r2} 150 A${r2} ${r2} 0 0 1 ${100 + r2} 150 L${100 + r1} 150 A${r1} ${r1} 0 0 0 ${100 - r1} 150 Z`);
const DECO = 'fill="none" stroke="#5B4A7A" stroke-width="1.6" stroke-linecap="round"';

const PAINTINGS = [
  {
    id: 'butterfly', vb: '0 0 200 200', colors: { 1: 'rosa', 2: 'lila', 3: 'gelb', 4: 'braun' },
    regions: [
      [1, ell(62, 72, 40, 30, -25), 82, 80], [1, ell(138, 72, 40, 30, 25), 118, 80],
      [2, ell(70, 130, 30, 22, 30), 82, 121], [2, ell(130, 130, 30, 22, -30), 118, 121],
      [3, circ(55, 68, 11), 55, 68, 10], [3, circ(145, 68, 11), 145, 68, 10],
      [3, circ(64, 136, 8), 64, 136, 9], [3, circ(136, 136, 8), 136, 136, 9],
      [4, ell(100, 112, 9, 38), 100, 118, 10], [4, circ(100, 68, 11), 100, 68, 10],
    ],
    deco: `<path d="M95 59 C 90 42, 82 36, 74 32 M105 59 C 110 42, 118 36, 126 32" ${DECO}/><circle cx="73" cy="31" r="3.5" fill="#5B4A7A"/><circle cx="127" cy="31" r="3.5" fill="#5B4A7A"/>`,
  },
  {
    id: 'unicorn', vb: '0 0 200 200', colors: { 1: 'rosa', 2: 'gelb', 3: 'lila', 4: 'rot' },
    regions: [
      [1, path('M62 178 C 52 140, 56 100, 82 76 C 98 62, 122 60, 140 72 L176 104 C 186 114, 180 132, 166 131 L142 127 C 132 142, 128 160, 132 178 Z'), 100, 150, 13],
      [1, path('M104 68 L100 36 L121 63 Z'), 107, 56, 9],
      [2, path('M118 66 L152 16 L135 73 Z'), 134, 54, 9],
      [3, path('M84 76 C 62 64, 38 84, 44 110 C 32 126, 38 152, 60 176 C 56 146, 60 116, 76 94 C 82 86, 88 80, 84 76 Z'), 52, 132, 11],
      [4, circ(60, 98, 9), 60, 98, 9],
    ],
    deco: `<ellipse cx="128" cy="92" rx="4" ry="5" fill="#4B3A6B"/><circle cx="129.5" cy="90" r="1.4" fill="#fff"/><circle cx="168" cy="118" r="2" fill="#4B3A6B"/><path d="M150 124 Q 156 128 162 124" ${DECO}/><path d="M127 40 L 143 48 M123 50 L 140 58" ${DECO} stroke-width="1.2"/>`,
  },
  {
    id: 'icecream', vb: '0 0 200 200', colors: { 1: 'hellbraun', 2: 'rosa', 3: 'gruen', 4: 'lila', 5: 'rot' },
    regions: [
      [1, path('M68 112 L132 112 L100 192 Z'), 100, 136, 13],
      [2, circ(78, 102, 25), 66, 112, 11], [3, circ(122, 102, 25), 134, 112, 11],
      [4, circ(100, 72, 27), 100, 64, 12],
      [5, circ(100, 38, 9), 100, 38, 9],
    ],
    deco: `<path d="M80 126 L 108 170 M95 116 L 117 150 M120 126 L 92 170 M105 116 L 83 150" ${DECO} stroke-width="1.2"/><path d="M101 30 C 104 22, 110 18, 116 17" ${DECO}/>
      <path d="M88 76 l4 -3 M108 82 l4 2 M96 88 l-3 3 M114 68 l3 -3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
  },
  {
    id: 'mushroom', vb: '0 0 200 200', colors: { 1: 'rot', 2: 'gelb', 3: 'hellbraun', 4: 'braun', 5: 'blau', 6: 'gruen' },
    regions: [
      [6, path('M0 170 L200 170 L200 200 L0 200 Z'), 30, 185, 12],
      [3, path('M62 100 L138 100 L134 170 L66 170 Z'), 100, 107, 10],
      [1, path('M28 102 C 28 38, 172 38, 172 102 Z'), 100, 90, 12],
      [2, circ(64, 76, 9), 64, 76, 9], [2, circ(100, 58, 10), 100, 58, 9], [2, circ(136, 78, 9), 136, 78, 9],
      [4, path('M88 170 L88 136 C 88 120, 112 120, 112 136 L112 170 Z'), 100, 152, 11],
      [5, circ(76, 128, 8), 76, 128, 8], [5, circ(124, 128, 8), 124, 128, 8],
    ],
    deco: `<circle cx="107" cy="152" r="2" fill="#5B4A7A"/><path d="M16 170 l4 -10 l3 10 M170 170 l3 -9 l4 9 M186 170 l3 -12 l3 12" ${DECO}/>`,
  },
  {
    id: 'rainbow', vb: '0 0 200 200', colors: { 1: 'rot', 2: 'orange', 3: 'gelb', 4: 'gruen', 5: 'blau', 6: 'lila' },
    regions: [
      [3, circ(34, 34, 18), 34, 34, 12],
      [1, band(78, 90), 100, 66, 9], [2, band(66, 78), 100, 78, 9], [3, band(54, 66), 100, 90, 9],
      [4, band(42, 54), 100, 102, 9], [5, band(30, 42), 100, 114, 9], [6, band(18, 30), 100, 126, 9],
      [4, path('M0 150 L200 150 L200 200 L0 200 Z'), 100, 178, 13],
    ],
    deco: `<g fill="#fff" stroke="#5B4A7A" stroke-width="1.4"><path d="M2 152 C 0 138, 14 132, 22 140 C 28 130, 44 134, 42 146 C 50 146, 50 156, 42 156 L6 156 C 0 156, 0 152, 2 152 Z"/><path d="M198 152 C 200 138, 186 132, 178 140 C 172 130, 156 134, 158 146 C 150 146, 150 156, 158 156 L194 156 C 200 156, 200 152, 198 152 Z"/></g>`,
  },
  {
    id: 'castle', vb: '0 0 200 200', colors: { 1: 'rosa', 2: 'lila', 3: 'blau', 4: 'braun', 5: 'gelb', 6: 'rot', 7: 'gruen' },
    regions: [
      [1, path('M50 90 L150 90 L150 180 L50 180 Z'), 68, 160, 12],
      [3, path('M60 90 L100 56 L140 90 Z'), 100, 78, 11],
      [2, path('M25 60 L60 60 L60 180 L25 180 Z'), 42, 140, 12], [2, path('M140 60 L175 60 L175 180 L140 180 Z'), 158, 140, 12],
      [3, path('M20 60 L42.5 20 L65 60 Z'), 42.5, 48, 11], [3, path('M135 60 L157.5 20 L180 60 Z'), 157.5, 48, 11],
      [4, path('M85 180 L85 146 C 85 128, 115 128, 115 146 L115 180 Z'), 100, 162, 11],
      [5, circ(42, 100, 8), 42, 100, 8], [5, circ(158, 100, 8), 158, 100, 8], [5, circ(100, 110, 10), 100, 110, 9],
      [6, path('M42.5 2 L66 9 L42.5 16 Z'), 50, 9, 7], [6, path('M157.5 2 L181 9 L157.5 16 Z'), 165, 9, 7],
      [7, path('M0 180 L200 180 L200 200 L0 200 Z'), 100, 191, 11],
    ],
    deco: `<path d="M42.5 20 V2 M157.5 20 V2" ${DECO}/>`,
  },
];

// ---------------------------------------------------------------------------
// The unicorn to dress up (box 300 x 300), drawn in layers from back to front.
// ---------------------------------------------------------------------------
const COATS = {
  white: ['#FFFFFF', '#E9E3F5'], pink: ['#FFD9EA', '#F4B8D3'], lilac: ['#E6DAFF', '#CDB9F5'],
  mint: ['#D5F5E6', '#A9E3C8'], sky: ['#D6ECFF', '#A9D2F5'], golden: ['#FFEBB0', '#F5D27A'],
};
const MANES = { rainbow: 'url(#uRainbow)', pink: '#F48BBE', lilac: '#A77BEA', blue: '#5AA9F0', gold: '#F5B92E', mint: '#4FCB9A' };
const HORNS = { gold: ['#FFD54A', '#D9A400'], silver: ['#E8EDF5', '#9AA8BD'], rainbow: ['url(#uRainbow)', '#B78BD8'], crystal: ['#C9F1FF', '#6BBFE0'] };
const LINE = 'stroke="#5B4A7A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';

const UNICORN_BG = {
  none: '',
  meadow: `<rect width="300" height="300" fill="#DDF1FF"/><path d="M0 230 C 70 200, 140 215, 300 205 L300 300 L0 300 Z" fill="#9BE0A7"/><circle cx="40" cy="250" r="5" fill="#F8A5C9"/><circle cx="260" cy="262" r="5" fill="#FFD23F"/><circle cx="150" cy="280" r="5" fill="#A77BEA"/>`,
  night: `<rect width="300" height="300" fill="#34306B"/><path d="M0 240 C 90 220, 200 230, 300 220 L300 300 L0 300 Z" fill="#4D4A8F"/><path d="M58 40 a22 22 0 1 0 22 30 a17 17 0 1 1 -22 -30 Z" fill="#FFE58A"/>${[[120, 30], [180, 60], [250, 35], [30, 120], [270, 140], [140, 90]].map(([x, y]) => `<path d="M${x} ${y - 6} L${x + 2} ${y - 2} L${x + 6} ${y} L${x + 2} ${y + 2} L${x} ${y + 6} L${x - 2} ${y + 2} L${x - 6} ${y} L${x - 2} ${y - 2} Z" fill="#FFF4C2"/>`).join('')}`,
  castle: `<rect width="300" height="300" fill="#FBE3F1"/><g fill="#F3C6E2"><rect x="20" y="120" width="70" height="120"/><path d="M14 120 L55 70 L96 120 Z"/><rect x="230" y="140" width="50" height="100"/><path d="M224 140 L255 100 L286 140 Z"/></g><path d="M0 240 C 60 225, 240 230, 300 238 L300 300 L0 300 Z" fill="#FFFFFF"/>`,
  rainbow: `<rect width="300" height="300" fill="#E9F6FF"/>${['#F25C6E', '#FF9F43', '#FFD23F', '#5CCB7A', '#4FA3F7', '#A77BEA'].map((c, i) => `<path d="M${10 + i * 12} 250 A${140 - i * 12} ${140 - i * 12} 0 0 1 ${290 - i * 12} 250" fill="none" stroke="${c}" stroke-width="12" opacity=".75"/>`).join('')}<path d="M0 250 L300 250 L300 300 L0 300 Z" fill="#B8ECC3"/>`,
};
const UNICORN_WINGS = {
  none: '',
  feather: `<g fill="#FFFFFF" ${LINE}><path d="M150 140 C 120 80, 70 58, 34 68 C 54 82, 50 92, 66 102 C 50 108, 56 120, 78 124 C 66 132, 84 142, 108 144 Z"/><path d="M76 92 C 96 100, 116 112, 134 130 M70 112 C 92 116, 112 124, 128 136" fill="none"/></g>`,
  fairy: `<g ${LINE} stroke-width="1.6"><ellipse cx="112" cy="98" rx="46" ry="28" transform="rotate(-30 112 98)" fill="#E3D4FF" opacity=".85"/><ellipse cx="104" cy="138" rx="34" ry="20" transform="rotate(14 104 138)" fill="#FFD3EA" opacity=".85"/><circle cx="96" cy="94" r="6" fill="#fff"/><circle cx="92" cy="138" r="4" fill="#fff"/></g>`,
  rainbow: `<g fill="url(#uRainbow)" ${LINE}><path d="M150 140 C 120 80, 70 58, 34 68 C 54 82, 50 92, 66 102 C 50 108, 56 120, 78 124 C 66 132, 84 142, 108 144 Z"/></g>`,
};
const UNICORN_HAT = {
  none: '',
  bow: `<g ${LINE} fill="#F48BBE"><path d="M226 62 L208 52 L210 72 Z"/><path d="M226 62 L240 50 L242 70 Z"/><circle cx="226" cy="62" r="5" fill="#F25C6E"/></g>`,
  flowers: `<g ${LINE} stroke-width="1.4">${[[214, 64, '#F8A5C9'], [224, 58, '#FFD23F'], [236, 60, '#A77BEA'], [246, 66, '#4FA3F7']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/><circle cx="${x}" cy="${y}" r="2" fill="#fff" stroke="none"/>`).join('')}</g>`,
  crown: `<g ${LINE} fill="#FFD54A"><path d="M212 66 L209 42 L220 54 L228 36 L236 54 L247 42 L244 66 Z"/><circle cx="228" cy="56" r="3.5" fill="#F25C6E"/><circle cx="218" cy="60" r="2.5" fill="#4FA3F7"/><circle cx="238" cy="60" r="2.5" fill="#5CCB7A"/></g>`,
  tiara: `<g ${LINE} stroke-width="1.6" fill="#E8EDF5"><path d="M212 66 C 218 50, 238 50, 246 66 L240 66 C 234 58, 224 58, 218 66 Z"/><path d="M229 52 L232 44 L235 52 L243 53 L237 58 L239 66 L232 61 L225 66 L227 58 L221 53 Z" fill="#C9F1FF"/></g>`,
  party: `<g ${LINE} fill="#A77BEA"><path d="M214 66 L230 24 L244 64 Z"/><path d="M220 52 L238 48 M224 40 L234 38" stroke="#FFD23F" stroke-width="3"/><circle cx="230" cy="22" r="5" fill="#FFD23F"/></g>`,
};
const UNICORN_NECK = {
  none: '',
  pearls: `<g fill="#FFFFFF" stroke="#C9B8F2" stroke-width="1.2">${[[196, 132], [202, 140], [209, 146], [217, 150], [225, 152], [233, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}<circle cx="217" cy="160" r="7" fill="#F8A5C9"/></g>`,
  bowtie: `<g ${LINE} fill="#4FA3F7"><path d="M216 150 L198 140 L200 162 Z"/><path d="M216 150 L234 140 L232 162 Z"/><circle cx="216" cy="151" r="5" fill="#2F86D0"/></g>`,
  scarf: `<g ${LINE} fill="#F25C6E"><path d="M192 128 C 205 142, 224 148, 238 142 L240 154 C 222 162, 202 156, 188 142 Z"/><path d="M228 150 L232 178 L244 176 L238 150 Z"/><path d="M196 136 l-2 8 M206 143 l-2 9 M218 148 l-1 9" stroke="#fff" stroke-width="2.4"/></g>`,
  heart: `<g ${LINE}><path d="M196 132 C 206 146, 226 150, 238 142" fill="none" stroke="#FFD54A" stroke-width="3"/><path d="M218 150 C 210 142, 202 150, 210 158 L218 166 L226 158 C 234 150, 226 142, 218 150 Z" fill="#F25C6E"/></g>`,
};
const UNICORN_MAGIC = {
  none: '',
  sparkles: [[40, 60], [270, 40], [60, 200], [280, 190], [150, 40]].map(([x, y], i) => `<path d="M${x} ${y - 10} L${x + 3} ${y - 3} L${x + 10} ${y} L${x + 3} ${y + 3} L${x} ${y + 10} L${x - 3} ${y + 3} L${x - 10} ${y} L${x - 3} ${y - 3} Z" fill="${['#FFD23F', '#F8A5C9', '#8FD3FF', '#B99CFF', '#FFD23F'][i]}"/>`).join(''),
  hearts: [[46, 70, '#F25C6E'], [268, 50, '#F8A5C9'], [58, 190, '#A77BEA'], [276, 186, '#F48BBE']].map(([x, y, c]) => `<path d="M${x} ${y} C ${x - 8} ${y - 9}, ${x - 16} ${y}, ${x} ${y + 12} C ${x + 16} ${y}, ${x + 8} ${y - 9}, ${x} ${y} Z" fill="${c}"/>`).join(''),
  butterflies: [[50, 70, '#A77BEA'], [262, 46, '#F48BBE'], [270, 180, '#4FA3F7']].map(([x, y, c]) => `<g fill="${c}" stroke="#5B4A7A" stroke-width="1.2"><ellipse cx="${x - 7}" cy="${y}" rx="8" ry="6"/><ellipse cx="${x + 7}" cy="${y}" rx="8" ry="6"/><rect x="${x - 1.5}" y="${y - 7}" width="3" height="14" rx="1.5" fill="#5B4A7A"/></g>`).join(''),
};

function unicornSvg(cfg, viewBox = '0 0 300 300') {
  const [coat, shade] = COATS[cfg.coat] || COATS.white;
  const mane = MANES[cfg.mane] || MANES.rainbow;
  const [horn, hornLine] = HORNS[cfg.horn] || HORNS.gold;
  const hoof = cfg.coat === 'golden' ? '#E0A100' : '#C9B8F2';
  const leg = (d, c) => `<path d="${d}" fill="${c}" ${LINE}/>`;
  return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="uRainbow" x1="0" y1="0" x2="1" y2="1">${['#F48BBE', '#FF9F43', '#FFD23F', '#5CCB7A', '#5AA9F0', '#A77BEA'].map((c, i) => `<stop offset="${i / 5}" stop-color="${c}"/>`).join('')}</linearGradient></defs>
    ${UNICORN_BG[cfg.bg] || ''}
    ${UNICORN_MAGIC[cfg.magic] || ''}
    ${UNICORN_WINGS[cfg.wings] || ''}
    <path d="M86 160 C 50 150, 38 190, 54 214 C 60 226, 50 240, 38 246 C 70 252, 86 226, 82 206 C 78 190, 86 176, 94 170 Z" fill="${mane}" ${LINE}/>
    ${leg('M204 190 L214 258 L228 256 L218 186 Z', shade)}${leg('M94 194 L86 256 L100 258 L110 196 Z', shade)}
    <rect x="212" y="250" width="17" height="10" rx="3" fill="${hoof}" ${LINE}/><rect x="84" y="250" width="17" height="10" rx="3" fill="${hoof}" ${LINE}/>
    <path d="M190 162 C 200 130, 204 110, 214 92 L242 104 C 234 126, 230 150, 222 178 Z" fill="${coat}" ${LINE}/>
    <ellipse cx="150" cy="178" rx="72" ry="42" fill="${coat}" ${LINE}/>
    ${leg('M188 198 L186 262 L204 262 L206 196 Z', coat)}${leg('M112 202 L106 262 L124 262 L130 200 Z', coat)}
    <rect x="185" y="254" width="20" height="10" rx="3" fill="${hoof}" ${LINE}/><rect x="105" y="254" width="20" height="10" rx="3" fill="${hoof}" ${LINE}/>
    <path d="M212 80 C 222 62, 250 58, 262 72 L282 98 C 290 108, 284 122, 272 121 L246 117 C 232 116, 214 104, 212 80 Z" fill="${coat}" ${LINE}/>
    <path d="M222 72 L225 48 L238 66 Z" fill="${coat}" ${LINE}/><path d="M225 56 L227 50 L233 63 Z" fill="#F8C6DC"/>
    <path d="M236 64 L262 20 L248 70 Z" fill="${horn}" stroke="${hornLine}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M241 56 L252 52 M245 44 L256 40" stroke="${hornLine}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M216 74 C 200 80, 196 100, 190 120 C 184 140, 176 150, 168 160 C 186 158, 196 148, 202 134 C 208 120, 214 106, 222 98 C 226 92, 226 80, 216 74 Z" fill="${mane}" ${LINE}/>
    <path d="M228 64 C 240 58, 250 66, 246 78 C 240 72, 233 72, 228 64 Z" fill="${mane}" ${LINE}/>
    ${UNICORN_HAT[cfg.hat] || ''}
    <ellipse cx="252" cy="88" rx="4.5" ry="6" fill="#4B3A6B"/><circle cx="253.6" cy="85.6" r="1.6" fill="#fff"/>
    <path d="M244 82 l-5 -3 M246 79 l-3 -5" stroke="#4B3A6B" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="262" cy="104" r="6" fill="#F8A5C9" opacity=".55"/>
    <circle cx="279" cy="106" r="2" fill="#5B4A7A"/><path d="M264 114 Q 270 118 276 113" fill="none" ${LINE} stroke-width="1.8"/>
    ${UNICORN_NECK[cfg.neck] || ''}
  </svg>`;
}

// Swatches: a color dot, or the item drawn alone in a cut-out of the unicorn's box.
const dot = (fill, line = '#5B4A7A') => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="${fill}" stroke="${line}" stroke-width="2"/></svg>`;
const RAINBOW_DOT = `<svg viewBox="0 0 40 40">${['#F48BBE', '#FF9F43', '#FFD23F', '#5CCB7A', '#5AA9F0', '#A77BEA'].map((c, i) => `<path d="M20 20 L${20 + 16 * Math.cos(i * Math.PI / 3)} ${20 + 16 * Math.sin(i * Math.PI / 3)} A16 16 0 0 1 ${20 + 16 * Math.cos((i + 1) * Math.PI / 3)} ${20 + 16 * Math.sin((i + 1) * Math.PI / 3)} Z" fill="${c}"/>`).join('')}<circle cx="20" cy="20" r="16" fill="none" stroke="#5B4A7A" stroke-width="2"/></svg>`;
const cut = (vb, inner) => `<svg viewBox="${vb}"><defs><linearGradient id="uRainbow" x1="0" y1="0" x2="1" y2="1">${['#F48BBE', '#FF9F43', '#FFD23F', '#5CCB7A', '#5AA9F0', '#A77BEA'].map((c, i) => `<stop offset="${i / 5}" stop-color="${c}"/>`).join('')}</linearGradient></defs>${inner}</svg>`;
const NONE = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="none" stroke="#C9B8F2" stroke-width="3"/><path d="M10 30 L30 10" stroke="#C9B8F2" stroke-width="3"/></svg>`;
const hornSwatch = ([c, l]) => cut('224 14 50 62', `<path d="M236 64 L262 20 L248 70 Z" fill="${c}" stroke="${l}" stroke-width="2.4" stroke-linejoin="round"/>`);

const DRESSUP = {
  render: cfg => unicornSvg(cfg),
  icon: unicornSvg({ coat: 'white', mane: 'rainbow', horn: 'gold' }, '196 14 98 116'),
  defaults: { coat: 'white', mane: 'rainbow', horn: 'gold', wings: 'none', hat: 'none', neck: 'none', magic: 'none', bg: 'none' },
  slots: [
    { id: 'coat', items: [['white', 0], ['pink', 0], ['lilac', 3], ['mint', 6], ['sky', 9], ['golden', 30]].map(([id, stars]) => ({ id, stars, swatch: dot(COATS[id][0]) })) },
    { id: 'mane', items: [['rainbow', 0], ['pink', 0], ['lilac', 2], ['blue', 5], ['gold', 12], ['mint', 18]].map(([id, stars]) => ({ id, stars, swatch: id === 'rainbow' ? RAINBOW_DOT : dot(MANES[id]) })) },
    { id: 'horn', items: [['gold', 0], ['silver', 4], ['rainbow', 10], ['crystal', 20]].map(([id, stars]) => ({ id, stars, swatch: hornSwatch(HORNS[id]) })) },
    { id: 'wings', items: [['none', 0], ['feather', 8], ['fairy', 15], ['rainbow', 25]].map(([id, stars]) => ({ id, stars, swatch: id === 'none' ? NONE : cut('26 52 136 100', UNICORN_WINGS[id]) })) },
    { id: 'hat', items: [['none', 0], ['bow', 3], ['flowers', 7], ['crown', 14], ['tiara', 22], ['party', 28]].map(([id, stars]) => ({ id, stars, swatch: id === 'none' ? NONE : cut('202 16 52 56', UNICORN_HAT[id]) })) },
    { id: 'neck', items: [['none', 0], ['pearls', 5], ['bowtie', 11], ['scarf', 16], ['heart', 24]].map(([id, stars]) => ({ id, stars, swatch: id === 'none' ? NONE : cut('184 122 64 60', UNICORN_NECK[id]) })) },
    { id: 'magic', items: [['none', 0], ['sparkles', 6], ['hearts', 13], ['butterflies', 20]].map(([id, stars]) => ({ id, stars, swatch: id === 'none' ? NONE : cut('24 44 46 42', UNICORN_MAGIC[id]) })) },
    { id: 'bg', items: [['none', 0], ['meadow', 1], ['night', 9], ['castle', 17], ['rainbow', 27]].map(([id, stars]) => ({ id, stars, swatch: id === 'none' ? NONE : cut('0 0 300 300', UNICORN_BG[id]) })) },
  ],
};
// The tab of each slot shows one of its items.
const SLOT_ICON = { coat: 'pink', mane: 'rainbow', horn: 'gold', wings: 'feather', hat: 'crown', neck: 'pearls', magic: 'sparkles', bg: 'meadow' };
DRESSUP.slots.forEach(s => { s.icon = s.items.find(it => it.id === SLOT_ICON[s.id]).swatch; });
