// Geometry drawings and generators of the class 6 math app: angles with arc and Greek letter, a protractor
// (Geodreieck) to read with its inner and outer scale, triangles with marked sides and angles, two crossing
// lines and a clock. Angle types, ranges and wording follow the textbook (2.3 Winkel, 2.4 Winkelgrößen
// schätzen und messen, 2.5 Besondere Dreiecke) and the class notes.

const RAD = Math.PI / 180;
const pt = (r, deg) => [r * Math.cos(deg * RAD), -r * Math.sin(deg * RAD)];
const P = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const GREEK = ['α', 'β', 'γ', 'δ', 'ε'];
const GREEK_NAME = { 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'epsilon', 'φ': 'phi' };

// Angle types with their ranges, as in the book's overview (Winkeltypen und besondere Winkel in Grad).
const ANGLE_TYPES = [
  ['spitzer Winkel', d => d > 0 && d < 90, '0° < α < 90°'],
  ['rechter Winkel', d => d === 90, 'α = 90°'],
  ['stumpfer Winkel', d => d > 90 && d < 180, '90° < α < 180°'],
  ['gestreckter Winkel', d => d === 180, 'α = 180°'],
  ['überstumpfer Winkel', d => d > 180 && d < 360, '180° < α < 360°'],
  ['Vollwinkel', d => d === 360, 'α = 360°'],
];
const typeOf = d => ANGLE_TYPES.find(t => t[1](d));
const typeName = d => typeOf(d)[0];
const typeIndex = d => ANGLE_TYPES.findIndex(t => t[1](d));
const H_TYPES = ['Vergleiche mit dem rechten Winkel (90°) und dem gestreckten Winkel (180°).', 'spitz < 90° < stumpf < 180° < überstumpf < 360°'];

// An angle at vertex S: first leg in direction rot, second leg turned counter-clockwise by deg.
function angleSvg(deg, rot = 0, o = {}) {
  const L = 92, r = deg > 180 ? 22 : 30, a1 = rot, a2 = rot + deg, mid = rot + deg / 2;
  const p1 = pt(L, a1), p2 = pt(L, a2), s1 = pt(r, a1), s2 = pt(r, a2);
  let arc;
  if (deg === 90) { const c1 = pt(18, a1), c2 = pt(18, a2), cc = pt(18 * Math.SQRT2, mid), dot = pt(9, mid); arc = `<path d="M${P(c1)} L${P(cc)} L${P(c2)}" class="g-arc" fill="none"/><circle cx="${dot[0].toFixed(1)}" cy="${dot[1].toFixed(1)}" r="2.2" class="g-dot"/>`; }
  else if (deg === 360) arc = `<circle cx="0" cy="0" r="${r}" class="g-arc" fill="none"/>`;
  else arc = `<path d="M${P(s1)} A${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${P(s2)}" class="g-arc" fill="none"/>`;
  const lab = o.label === false ? '' : (() => { const q = pt(deg > 180 ? 36 : r + 14, mid); return `<text x="${q[0].toFixed(1)}" y="${(q[1] + 5).toFixed(1)}" class="g-lab" text-anchor="middle">${o.label || 'α'}</text>`; })();
  const val = o.value ? (() => { const q = pt(deg > 180 ? 54 : r + 32, mid); return `<text x="${q[0].toFixed(1)}" y="${(q[1] + 4).toFixed(1)}" class="g-val" text-anchor="middle">${o.value}</text>`; })() : '';
  const names = o.names ? `<text x="${(p1[0] * 1.06).toFixed(1)}" y="${(p1[1] * 1.06 + 4).toFixed(1)}" class="g-small" text-anchor="middle">${o.names[0]}</text><text x="${(p2[0] * 1.06).toFixed(1)}" y="${(p2[1] * 1.06 + 4).toFixed(1)}" class="g-small" text-anchor="middle">${o.names[1]}</text>` : '';
  return `<svg viewBox="-112 -112 224 224" class="geo" role="img" aria-label="Winkel">
    <path d="M${P(p1)} L0 0 L${P(p2)}" class="g-leg" fill="none"/>${arc}${lab}${val}${names}
    <circle cx="0" cy="0" r="3.2" class="g-vertex"/><text x="-6" y="16" class="g-small" text-anchor="end">S</text></svg>`;
}
const angleFig = (deg, rot, o) => ({ fig: angleSvg(deg, rot, o), figClass: 'gfig' });
// A random drawing direction that keeps the picture readable.
const anyRot = () => pick([0, 0, 15, 30, 200, 160, 340, 100, 250]);

// Protractor with both scales; the angle has one leg on the base line, to the right (outer scale from 0)
// or to the left (inner scale from 0).
function protractorSvg(deg, left = false) {
  const R = 100, ticks = [], labs = [];
  for (let t = 0; t <= 180; t += 5) {
    const long = t % 10 === 0, a = pt(R, t), b = pt(R - (long ? 9 : 5), t);
    ticks.push(`M${P(a)} L${P(b)}`);
    if (long && t % 20 === 0 || t === 90 || t === 180 || t === 0) {
      const o = pt(R - 17, t), i = pt(R - 31, t);
      labs.push(`<text x="${o[0].toFixed(1)}" y="${(o[1] + 3).toFixed(1)}" class="pr-o" text-anchor="middle">${t}</text><text x="${i[0].toFixed(1)}" y="${(i[1] + 3).toFixed(1)}" class="pr-i" text-anchor="middle">${180 - t}</text>`);
    }
  }
  const legDir = left ? 180 - deg : deg, base = left ? 180 : 0;
  const e1 = pt(118, base), e2 = pt(118, legDir), arc1 = pt(24, base), arc2 = pt(24, legDir);
  return `<svg viewBox="-122 -124 244 136" class="geo prot" role="img" aria-label="Geodreieck mit Winkel">
    <path d="M-${R} 0 A${R} ${R} 0 0 1 ${R} 0 Z" class="pr-body"/><path d="${ticks.join(' ')}" class="pr-tick"/>${labs.join('')}
    <path d="M-${R + 6} 0 H${R + 6}" class="pr-tick"/>
    <path d="M${P(e1)} L0 0 L${P(e2)}" class="g-leg pr-leg" fill="none"/>
    <path d="M${P(arc1)} A24 24 0 0 ${left ? 1 : 0} ${P(arc2)}" class="g-arc" fill="none"/>
    <circle cx="0" cy="0" r="3" class="g-vertex"/></svg>`;
}

// Triangle from its angles at A and B (base AB horizontal), with angle arcs, values and side ticks.
function triangleSvg(al, be, o = {}) {
  const c = 100, ga = 180 - al - be;
  const b = c * Math.sin(be * RAD) / Math.sin(ga * RAD);
  const A = [0, 0], B = [c, 0], C = [b * Math.cos(al * RAD), -b * Math.sin(al * RAD)];
  const xs = [A[0], B[0], C[0]], ys = [A[1], B[1], C[1]];
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), w = maxX - minX, h = -minY;
  const sc = Math.min(180 / w, 120 / Math.max(h, 30)), tx = x => 20 + (x - minX) * sc, ty = y => 140 + y * sc;
  const V = [A, B, C].map(([x, y]) => [tx(x), ty(y)]), vb = `0 ${ty(minY) - 22} 220 ${140 - ty(minY) + 40}`;
  const angs = [al, be, ga], names = ['A', 'B', 'C'];
  const marks = V.map((v, i) => {
    const p = V[(i + 1) % 3], q = V[(i + 2) % 3];
    const d1 = Math.atan2(-(p[1] - v[1]), p[0] - v[0]) / RAD, d2 = Math.atan2(-(q[1] - v[1]), q[0] - v[0]) / RAD;
    let s = d1, e = d2; if (((e - s) % 360 + 360) % 360 > 180) [s, e] = [e, s];
    const mid = s + (((e - s) % 360 + 360) % 360) / 2, r = 15;
    const a = pt(r, s), bb = pt(r, e), lp = pt(r + 11, mid), np = pt(-13, mid);
    const arc = angs[i] === 90
      ? `<path d="M${(v[0] + pt(11, s)[0]).toFixed(1)} ${(v[1] + pt(11, s)[1]).toFixed(1)} L${(v[0] + pt(15.5, mid)[0]).toFixed(1)} ${(v[1] + pt(15.5, mid)[1]).toFixed(1)} L${(v[0] + pt(11, e)[0]).toFixed(1)} ${(v[1] + pt(11, e)[1]).toFixed(1)}" class="g-arc" fill="none"/>`
      : `<path d="M${(v[0] + a[0]).toFixed(1)} ${(v[1] + a[1]).toFixed(1)} A${r} ${r} 0 0 0 ${(v[0] + bb[0]).toFixed(1)} ${(v[1] + bb[1]).toFixed(1)}" class="g-arc" fill="none"/>`;
    const lab = o.values && o.values[i] ? `<text x="${(v[0] + lp[0]).toFixed(1)}" y="${(v[1] + lp[1] + 3).toFixed(1)}" class="g-val small" text-anchor="middle">${o.values[i]}</text>` : '';
    const nm = o.names === false ? '' : `<text x="${(v[0] + np[0]).toFixed(1)}" y="${(v[1] + np[1] + 4).toFixed(1)}" class="g-small" text-anchor="middle">${names[i]}</text>`;
    return (o.arcs === false ? '' : arc) + lab + nm;
  }).join('');
  const ticks = (o.ticks || []).map(([i, n]) => {
    const p = V[i], q = V[(i + 1) % 3], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const nx = -Math.sin(ang), ny = Math.cos(ang), dx = Math.cos(ang), dy = Math.sin(ang);
    return Array.from({ length: n }, (_, k) => { const off = (k - (n - 1) / 2) * 4.5; return `<path d="M${(mx + dx * off - nx * 5).toFixed(1)} ${(my + dy * off - ny * 5).toFixed(1)} L${(mx + dx * off + nx * 5).toFixed(1)} ${(my + dy * off + ny * 5).toFixed(1)}" class="g-tick"/>`; }).join('');
  }).join('');
  return `<svg viewBox="${vb}" class="geo tri" role="img" aria-label="Dreieck"><path d="M${V.map(v => v.map(n => n.toFixed(1)).join(' ')).join(' L')} Z" class="g-tri"/>${marks}${ticks}</svg>`;
}
// Which sides are equal: side i runs from vertex i to vertex i+1 (0 = AB = c, 1 = BC = a, 2 = CA = b).
function sideTicks(al, be) {
  const ga = 180 - al - be;
  if (al === be && be === ga) return [[0, 1], [1, 1], [2, 1]];
  if (al === be) return [[1, 1], [2, 1]];
  if (be === ga) return [[0, 1], [2, 1]];
  if (al === ga) return [[0, 1], [1, 1]];
  return [];
}

// Two crossing lines with the four angles α, β, γ, δ (α and γ opposite).
function crossSvg(al, o = {}) {
  const L = 100, d1 = 0, d2 = al, lab = (txt, dir, cls = 'g-lab') => { const q = pt(30, dir); return `<text x="${q[0].toFixed(1)}" y="${(q[1] + 5).toFixed(1)}" class="${cls}" text-anchor="middle">${txt}</text>`; };
  const shown = o.shown || ['α'];
  const vals = { 'α': al, 'β': 180 - al, 'γ': al, 'δ': 180 - al };
  const dirs = { 'α': al / 2, 'β': al + (180 - al) / 2, 'γ': 180 + al / 2, 'δ': 180 + al + (180 - al) / 2 };
  return `<svg viewBox="-112 -100 224 200" class="geo" role="img" aria-label="Geradenkreuzung">
    <path d="M${P(pt(L, d1 + 180))} L${P(pt(L, d1))} M${P(pt(L, d2 + 180))} L${P(pt(L, d2))}" class="g-leg" fill="none"/>
    ${Object.keys(dirs).map(g => lab(shown.includes(g) && o.values ? `${g} = ${vals[g]}°` : g, dirs[g], shown.includes(g) ? 'g-lab' : 'g-lab soft')).join('')}
    <circle cx="0" cy="0" r="3" class="g-vertex"/></svg>`;
}

function clockSvg(h, m = 0) {
  const hd = 90 - (h % 12) * 30 - m / 2, md = 90 - m * 6, hp = pt(28, hd), mp = pt(40, md);
  const marks = Array.from({ length: 12 }, (_, i) => { const a = pt(46, 90 - i * 30), b = pt(i % 3 ? 42 : 38, 90 - i * 30); return `M${P(a)} L${P(b)}`; }).join(' ');
  return `<svg viewBox="-54 -54 108 108" class="geo clk" role="img" aria-label="Uhr"><circle r="50" class="ck-face"/><path d="${marks}" class="ck-mark"/><path d="M0 0 L${P(hp)}" class="ck-h"/><path d="M0 0 L${P(mp)}" class="ck-m"/><circle r="3" class="g-vertex"/></svg>`;
}

// Numbers typed as degrees: "35", "35°" and "35 Grad" all count.
const degField = (label, n) => ({ label, sol: `${n}°`, numeric: true, judge: v => { const x = String(v).replace(/grad|°|\s/gi, ''); return { ok: /^\d+$/.test(x) && +x === n }; } });
const degTyped = (lead, q, fields, x, hint, extra = {}) => ({ kind: 'type', lead, q, fields: [].concat(fields), x, hint, ...extra });

// Random angle of a given type index.
function angleOfType(i) {
  return [() => pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85]), () => 90, () => pick([95, 100, 110, 115, 120, 130, 135, 140, 150, 160, 170]), () => 180,
    () => pick([190, 200, 210, 225, 240, 250, 270, 290, 300, 315, 330, 345]), () => 360][i]();
}

Object.assign(GENS, {
  // 2.3 Winkeltyp am Bild erkennen
  typeFromPic(k) {
    const d = angleOfType([0, 2, 4, 1, 0, 2, 4, 3, 5, 4][k % 10]);
    return { q: 'Welcher Winkeltyp ist das?', o: [typeName(d), ...shuffle(ANGLE_TYPES.map(t => t[0]).filter(t => t !== typeName(d))).slice(0, 3)], a: 0, x: `${typeName(d)}: ${typeOf(d)[2]}. Achte darauf, welche Seite der Bogen markiert.`, hint: ['Schau auf den Bogen: Er zeigt, welcher Winkel gemeint ist.', ...H_TYPES], ...angleFig(d, anyRot(), { label: 'α' }) };
  },
  typeFromDeg(k) {
    const d = angleOfType(k % 6 === 5 ? rnd(0, 5) : [0, 2, 4, 2, 4][k % 5]);
    return { q: `Ein Winkel ist ${d}° groß. Welcher Winkeltyp ist das?`, o: [typeName(d), ...shuffle(ANGLE_TYPES.map(t => t[0]).filter(t => t !== typeName(d))).slice(0, 3)], a: 0, x: `${d}° ist ein ${typeName(d)} (${typeOf(d)[2]}).`, hint: H_TYPES };
  },
  rangeOfType(k) {
    const t = ANGLE_TYPES[[0, 2, 4, 1, 3, 5][k % 6]];
    return { q: `Welche Größe hat ein ${t[0].replace('Winkel', 'Winkel')}?`, o: [t[2], ...shuffle(ANGLE_TYPES.filter(u => u !== t).map(u => u[2])).slice(0, 3)], a: 0, x: `${t[0]}: ${t[2]}.`, hint: H_TYPES };
  },
  // 2.4 Schätzen
  estimate(k) {
    const d = pick([30, 45, 60, 75, 100, 120, 135, 150, 165, 200, 240, 270, 300]);
    const opts = shuffle([20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 190, 210, 230, 250, 270, 290, 310, 330].filter(x => Math.abs(x - d) >= 30)).slice(0, 3);
    return { q: 'Schätze: Wie groß ist der Winkel α ungefähr?', o: [`${d}°`, ...opts.map(x => `${x}°`)], a: 0, x: `α ist etwa ${d}° groß, ein ${typeName(d)}.`, hint: ['Vergleiche mit 90° (Ecke eines Blatts) und 180° (gerade Linie).', 'Halbiere den rechten Winkel im Kopf: 45°.'], ...angleFig(d, anyRot(), { label: 'α' }) };
  },
  // 2.4 Messen: am Geodreieck ablesen
  readProtractor(k) {
    const d = pick([20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150, 160]), left = k % 2 === 1;
    return { q: 'Wie groß ist der Winkel? Lies am Geodreieck ab.', o: [`${d}°`, `${180 - d}°`, `${d + 10}°`, `${d - 10}°`], a: 0, x: `Der eine Schenkel liegt ${left ? 'links' : 'rechts'} auf der 0. Lies die Skala ab, die dort mit 0 beginnt: ${d}°. Der Winkel ist ${d < 90 ? 'spitz, also kleiner als 90°' : 'stumpf, also größer als 90°'}.`, hint: ['Auf welcher Seite liegt ein Schenkel genau auf 0°? Auf dieser Skala zählst du weiter.', `Kontrolle: Ist der Winkel spitz oder stumpf? Dann muss die Zahl ${d < 90 ? 'kleiner' : 'größer'} als 90 sein.`], fig: protractorSvg(d, left), figClass: 'gfig wide' };
  },
  // Überstumpfe Winkel: zwei Lösungswege aus dem Buch
  reflexSplit(k) {
    const d = pick([190, 200, 210, 220, 235, 250, 260, 280, 290, 300, 310, 320, 340]), way = k % 2;
    return way
      ? degTyped(`Einen überstumpfen Winkel von ${d}° zeichnest du mit einem gestreckten Winkel und einem zweiten Winkel.`, `${d}° = 180° + ?`, degField('zweiter Winkel', d - 180), `${d}° − 180° = ${d - 180}°: Zeichne einen gestreckten Winkel (180°) und ergänze ihn um ${d - 180}°.`, ['Ein gestreckter Winkel hat 180°.', `${d} − 180 = ?`])
      : degTyped(`Du kannst auch den Vollwinkel nehmen und den Rest abziehen.`, `${d}° = 360° − ?`, degField('kleiner Winkel', 360 - d), `360° − ${d}° = ${360 - d}°: Zeichne ${360 - d}° und markiere den großen Winkel außen herum.`, ['Ein Vollwinkel hat 360°.', `360 − ${d} = ?`]);
  },
  // Winkel zwischen den Uhrzeigern zu vollen Stunden
  clockAngle(k) {
    const h = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), d = Math.min(h, 12 - h) * 30;
    return degTyped('Zwischen zwei Zahlen auf dem Ziffernblatt liegen 360° : 12 = 30°.', `Wie groß ist der kleinere Winkel zwischen den Zeigern um ${h} Uhr?`, degField('Winkel', d), `${Math.min(h, 12 - h)} Abschnitte · 30° = ${d}°.`, ['Zähle die Stundenabschnitte zwischen den Zeigern.', 'Ein Abschnitt hat 30°.'], { fig: clockSvg(h), figClass: 'gfig small' });
  },
  // Geradenkreuzung (Check-up S. 67 Nr. 14): Scheitelwinkel gleich groß, Nebenwinkel zusammen 180°
  crossing(k) {
    const al = pick([25, 35, 40, 50, 55, 65, 70, 75, 80]);
    return degTyped(`Zwei Geraden schneiden sich. α = ${al}°.`, 'Wie groß sind β, γ und δ?', [degField('β', 180 - al), degField('γ', al), degField('δ', 180 - al)], `Gegenüberliegende Winkel sind gleich groß: γ = α = ${al}°. Nebeneinanderliegende Winkel ergeben zusammen einen gestreckten Winkel: β = δ = 180° − ${al}° = ${180 - al}°.`, ['Gegenüberliegende Winkel an einer Kreuzung sind gleich groß.', 'α und β liegen an einer Geraden nebeneinander, zusammen also 180°.'], { fig: crossSvg(al, { shown: ['α'], values: true }), figClass: 'gfig' });
  },
  // Viereck: Winkelsumme 360° (Raute aus dem Check-up)
  quadAngles(k) {
    const a = pick([40, 50, 55, 60, 65, 70, 75, 80]);
    return k % 2
      ? degTyped(`Eine Raute hat zwei gegenüberliegende Winkel von ${a}°.`, 'Wie groß ist jeder der beiden anderen Winkel?', degField('Winkel', 180 - a), `Im Viereck ergeben alle Winkel zusammen 360°. 360° − 2 · ${a}° = ${360 - 2 * a}°, das teilt sich auf zwei gleich große Winkel auf: ${180 - a}°.`, ['Die Winkelsumme im Viereck ist 360°.', 'In der Raute sind gegenüberliegende Winkel gleich groß.'])
      : (() => { const b = pick([70, 85, 95, 100, 110, 120]), c = pick([60, 75, 90, 105]), d = 360 - a - b - c; return degTyped(`Ein Viereck hat die Winkel α = ${a}°, β = ${b}° und γ = ${c}°.`, 'Wie groß ist δ?', degField('δ', d), `360° − ${a}° − ${b}° − ${c}° = ${d}°.`, ['Die Winkelsumme im Viereck ist 360°.']); })();
  },
  // 2.5 Dreiecke
  triThird(k) {
    const al = pick([30, 35, 40, 45, 50, 55, 60, 65, 70, 80, 90, 100, 110]), be = pick([20, 30, 35, 40, 45, 50, 60].filter(x => al + x < 170)), ga = 180 - al - be;
    return degTyped(`In einem Dreieck ist α = ${al}° und β = ${be}°.`, 'Wie groß ist γ?', degField('γ', ga), `Die Winkelsumme im Dreieck ist 180°: γ = 180° − ${al}° − ${be}° = ${ga}°.`, ['Die drei Winkel eines Dreiecks ergeben zusammen 180°.', 'Reiße die Ecken ab und lege sie aneinander: ein gestreckter Winkel.'], { fig: triangleSvg(al, be, { values: [`${al}°`, `${be}°`, 'γ'] }), figClass: 'gfig wide' });
  },
  isoAngles(k) {
    if (k % 2) {
      const base = pick([40, 50, 55, 65, 70, 75, 80]), top = 180 - 2 * base;
      return degTyped(`Ein gleichschenkliges Dreieck hat Basiswinkel von ${base}°.`, 'Wie groß ist der dritte Winkel an der Spitze?', degField('Winkel an der Spitze', top), `Beide Basiswinkel sind ${base}° groß: 180° − 2 · ${base}° = ${top}°.`, ['Im gleichschenkligen Dreieck sind die beiden Basiswinkel gleich groß.', 'Winkelsumme 180°.'], { fig: triangleSvg(base, base, { values: [`${base}°`, `${base}°`, '?'], ticks: sideTicks(base, base) }), figClass: 'gfig wide' });
    }
    const top = pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 120]), base = (180 - top) / 2;
    return degTyped(`Ein gleichschenkliges Dreieck hat an der Spitze einen Winkel von ${top}°.`, 'Wie groß ist jeder Basiswinkel?', degField('Basiswinkel', base), `180° − ${top}° = ${180 - top}°, auf zwei gleich große Basiswinkel verteilt: ${base}°.`, ['Die beiden Basiswinkel sind gleich groß.', 'Ziehe den Winkel an der Spitze von 180° ab und halbiere.'], { fig: triangleSvg(base, base, { values: ['?', '?', `${top}°`], ticks: sideTicks(base, base) }), figClass: 'gfig wide' });
  },
  triByAngles(k) {
    const sets = [[60, 70], [50, 65], [45, 75], [90, 35], [90, 50], [30, 110], [25, 120], [40, 40], [35, 105], [90, 45]];
    const [al, be] = pick(sets), ga = 180 - al - be, mx = Math.max(al, be, ga);
    const right = mx === 90 ? 'rechtwinklig' : mx > 90 ? 'stumpfwinklig' : 'spitzwinklig';
    return { q: `Ein Dreieck hat die Winkel ${al}°, ${be}° und ${ga}°. Wie heißt es nach seinen Winkeln?`, o: [right, ...['spitzwinklig', 'rechtwinklig', 'stumpfwinklig'].filter(x => x !== right)], a: 0, x: mx === 90 ? 'Ein Winkel ist 90° groß: rechtwinklig.' : mx > 90 ? `Ein Winkel ist größer als 90° (${mx}°): stumpfwinklig.` : 'Alle Winkel sind spitze Winkel: spitzwinklig.', hint: ['Schau auf den größten Winkel.', 'Genau 90°: rechtwinklig. Mehr als 90°: stumpfwinklig. Alle unter 90°: spitzwinklig.'] };
  },
  triPicture(k) {
    const sets = [[60, 60, 'gleichseitig', 'spitzwinklig'], [70, 70, 'gleichschenklig', 'spitzwinklig'], [45, 45, 'gleichschenklig', 'rechtwinklig'], [30, 30, 'gleichschenklig', 'stumpfwinklig'], [50, 70, 'allgemein', 'spitzwinklig'], [90, 30, 'allgemein', 'rechtwinklig'], [25, 40, 'allgemein', 'stumpfwinklig'], [75, 75, 'gleichschenklig', 'spitzwinklig']];
    const [al, be, side, ang] = sets[k % sets.length], byAngle = k % 2 === 1;
    const name = byAngle ? ang : side === 'allgemein' ? 'allgemeines Dreieck (keine gleich langen Seiten)' : side;
    const opts = byAngle ? ['spitzwinklig', 'rechtwinklig', 'stumpfwinklig'] : ['gleichseitig', 'gleichschenklig', 'allgemeines Dreieck (keine gleich langen Seiten)'];
    const ga = 180 - al - be;
    return { q: byAngle ? 'Wie heißt das Dreieck nach seinen Winkeln?' : 'Wie heißt das Dreieck nach seinen Seiten? Gleiche Striche bedeuten gleich lange Seiten.', o: [name, ...opts.filter(o => o !== name)], a: 0, x: byAngle ? `Winkel ${al}°, ${be}° und ${ga}°: ${ang}.` : side === 'gleichseitig' ? 'Alle drei Seiten sind gleich lang, alle Winkel 60°: gleichseitig.' : side === 'gleichschenklig' ? 'Zwei Seiten (die Schenkel) sind gleich lang: gleichschenklig.' : 'Keine zwei Seiten sind gleich lang.', hint: byAngle ? ['Schau auf den größten Winkel.'] : ['Zähle die Striche auf den Seiten.', 'Mindestens zwei gleich lange Seiten: gleichschenklig. Alle drei: gleichseitig.'], fig: triangleSvg(al, be, byAngle ? { values: [`${al}°`, `${be}°`, `${ga}°`] } : { ticks: sideTicks(al, be), arcs: false }), figClass: 'gfig wide' };
  },
  triPossible(k) {
    const cases = [[[100, 90], false, 'Schon 100° + 90° sind mehr als 180°.'], [[90, 90], false, '90° + 90° = 180°, für den dritten Winkel bleibt nichts.'], [[120, 70], false, '120° + 70° = 190°, mehr als 180°.'], [[30, 60], true, 'γ = 90°, ein rechtwinkliges Dreieck.'], [[100, 40], true, 'γ = 40°, ein stumpfwinkliges (sogar gleichschenkliges) Dreieck.'], [[60, 60], true, 'γ = 60°, ein gleichseitiges Dreieck.'], [[45, 45], true, 'γ = 90°, rechtwinklig und gleichschenklig.'], [[95, 95], false, 'Zwei stumpfe Winkel passen nie in ein Dreieck.']];
    const [[a, b], ok, x] = cases[k % cases.length];
    return { kind: 'swipe', t: `Es gibt ein Dreieck mit α = ${a}° und β = ${b}°.`, ok, x, hint: ['Die Winkelsumme im Dreieck ist 180°.', 'Bleibt für den dritten Winkel noch etwas übrig?'], prompt: 'Geht das?', yes: 'Geht', no: 'Geht nicht' };
  },
});
