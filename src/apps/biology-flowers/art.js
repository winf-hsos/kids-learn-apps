// Inline SVG artwork for the biology app: a longitudinal section of a cherry blossom that the
// questions mark part by part, plus a few small icons. Outlines use currentColor so they follow the theme.

const FL = 'stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
const FL_COL = { petal: '#F9C9D8', sepal: '#6DBE4B', cup: '#CDEBB0', pistil: '#9FD3EE', anther: '#F5C518', ovule: '#FFFFFF', egg: '#E0457B' };

// Where each part sits: the marker position (mx, my) at the edge and the point it points at (x, y).
const FLOWER_MARKS = {
  krone:   { mx: 14,  my: 26,  x: 42,  y: 60 },
  kelch:   { mx: 14,  my: 156, x: 62,  y: 120 },
  boden:   { mx: 226, my: 150, x: 140, y: 133 },
  beutel:  { mx: 226, my: 34,  x: 160, y: 60 },
  faden:   { mx: 226, my: 70,  x: 153, y: 84 },
  narbe:   { mx: 120, my: 12,  x: 120, y: 42 },
  griffel: { mx: 14,  my: 92,  x: 117, y: 80 },
  knoten:  { mx: 226, my: 112, x: 133, y: 112 },
  anlage:  { mx: 64,  my: 168, x: 116, y: 123 },
  staubblatt: { mx: 226, my: 70, x: 153, y: 84 },
  stempel: { mx: 14, my: 92, x: 117, y: 80 },
};
// Parts that light up when a question asks for a whole organ.
const FLOWER_GROUPS = { staubblatt: ['beutel', 'faden'], stempel: ['narbe', 'griffel', 'knoten', 'anlage'] };
// Numbers on the labelling task, in the order of the worksheet text.
const FLOWER_NUMBERS = ['kelch', 'boden', 'krone', 'beutel', 'faden', 'narbe', 'griffel', 'knoten', 'anlage'];

function flowerMarker(m, label, ask) {
  return `<line x1="${m.mx}" y1="${m.my}" x2="${m.x}" y2="${m.y}" stroke="${ask ? 'var(--accent)' : 'currentColor'}" stroke-width="${ask ? 2.4 : 1.2}" ${ask ? '' : 'stroke-dasharray="3 2"'}/>
    <circle cx="${m.x}" cy="${m.y}" r="2.6" fill="${ask ? 'var(--accent)' : 'currentColor'}"/>
    <circle cx="${m.mx}" cy="${m.my}" r="10" fill="${ask ? 'var(--accent)' : '#fff'}" stroke="currentColor" stroke-width="1.8"/>
    <text x="${m.mx}" y="${m.my + 4.5}" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui, sans-serif" fill="${ask ? '#fff' : 'currentColor'}">${label}</text>`;
}

// opt.ask marks one part (or a whole organ) with a "?"; opt.numbers numbers all parts.
function flowerSvg(opt = {}) {
  const hl = opt.ask ? (FLOWER_GROUPS[opt.ask] || [opt.ask]) : [];
  const c = p => hl.includes(p) ? ' class="hl"' : '';
  const stamen = (x1, y1, x2, y2) => `<g data-s><path d="M${x1} ${y1} L${x2} ${y2 + 6}" fill="none" stroke-width="3"${c('faden')} stroke="#C9A227"/>
    <ellipse cx="${x2}" cy="${y2}" rx="4.5" ry="7" fill="${FL_COL.anther}" ${FL}${c('beutel')}/></g>`;
  const marks = opt.numbers ? FLOWER_NUMBERS.map((k, i) => flowerMarker(FLOWER_MARKS[k], i + 1, false)).join('')
    : opt.ask ? flowerMarker(FLOWER_MARKS[opt.ask], '?', true) : '';
  return `<svg class="flower" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Längsschnitt einer Kirschblüte">
    <path d="M120 178 V136" stroke="#4E9A33" stroke-width="5" stroke-linecap="round"/>
    <path d="M86 100 Q62 106 50 128 Q72 124 90 110 Z" fill="${FL_COL.sepal}" ${FL}${c('kelch')}/>
    <path d="M154 100 Q178 106 190 128 Q168 124 150 110 Z" fill="${FL_COL.sepal}" ${FL}${c('kelch')}/>
    <path d="M88 98 Q40 94 26 56 Q62 38 94 94 Z" fill="${FL_COL.petal}" ${FL}${c('krone')}/>
    <path d="M152 98 Q200 94 214 56 Q178 38 146 94 Z" fill="${FL_COL.petal}" ${FL}${c('krone')}/>
    <path d="M82 96 Q84 138 120 138 Q156 138 158 96 L150 96 Q148 128 120 128 Q92 128 90 96 Z" fill="${FL_COL.cup}" ${FL}${c('boden')}/>
    ${stamen(92, 100, 82, 62)}${stamen(96, 104, 100, 54)}${stamen(148, 100, 158, 62)}${stamen(144, 104, 140, 54)}
    <ellipse cx="120" cy="116" rx="15" ry="13" fill="${FL_COL.pistil}" ${FL}${c('knoten')}/>
    <rect x="116.5" y="46" width="7" height="58" rx="3" fill="${FL_COL.pistil}" ${FL}${c('griffel')}/>
    <ellipse cx="120" cy="44" rx="10" ry="5" fill="${FL_COL.pistil}" ${FL}${c('narbe')}/>
    <ellipse cx="120" cy="119" rx="6" ry="7.5" fill="${FL_COL.ovule}" ${FL}${c('anlage')}/>
    <circle cx="120" cy="120" r="2.6" fill="${FL_COL.egg}"/>
    ${marks}
  </svg>`;
}

const ART = {
  flower: svg(`<g transform="translate(50 50)">${[0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-22" rx="15" ry="22" transform="rotate(${r})" fill="${FL_COL.petal}" stroke="currentColor" stroke-width="3"/>`).join('')}
    <circle r="12" fill="${FL_COL.anther}" stroke="currentColor" stroke-width="3"/><circle r="4" fill="${FL_COL.pistil}" stroke="currentColor" stroke-width="2"/></g>`),
  pencil: svg(`<rect x="16" y="14" width="56" height="74" rx="6" fill="var(--card)" stroke="currentColor" stroke-width="3.2"/>
    <path d="M26 32 H62 M26 44 H56 M26 56 H62 M26 68 H48" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
    <path d="M58 90 L88 34 L94 38 L64 94 Z" fill="${FL_COL.anther}" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`),
};
