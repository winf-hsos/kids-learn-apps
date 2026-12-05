// ---------------------------------------------------------------------------
// Vector racing on squared paper. Every car moves from grid point to grid point.
// The last move, repeated once more, gives the predicted point; the player picks
// that point or one of its eight neighbours, so speed and direction change by at
// most one square per move. A car that stands still may only move one square.
// Leaving the track resets the car at the crash site with no speed, and it sits
// out one turn. One lap; whoever needs the fewest moves (counted to the fraction
// of the move that crosses the line) wins. Up to four drivers, each a person on
// this device or a computer of three strengths. Tracks may be larger than the
// screen: the view follows the car and can be dragged and zoomed. Optional oil
// spots at random grid points: a car standing exactly on one cannot shorten its
// vector in the next move, so it cannot brake.
// ---------------------------------------------------------------------------

// Tracks are rounded polygons: corner points [x, y, radius] in squares, driven in
// the order given. Every radius must be at least half the width plus a little,
// and separate parts of a track keep a strip of grass between them.
const VR_TRACKS = [
  { id: 'oval', name: 'Ovalkurs', level: 'leicht', w: 5, pts: [[6, 5, 8], [34, 5, 8], [34, 21, 8], [6, 21, 8]] },
  { id: 'bean', name: 'Bohne', level: 'mittel', w: 5, pts: [[5, 5, 4], [35, 5, 5], [35, 25, 5], [26, 25, 3.5], [20, 17, 3.5], [14, 25, 3.5], [5, 25, 5]] },
  { id: 'city', name: 'Stadtkurs', level: 'mittel', w: 5, pts: [[4, 4], [30, 4], [30, 14], [20, 14], [20, 25], [36, 25], [36, 36], [4, 36]] },
  { id: 'hairpin', name: 'Haarnadel', level: 'schwer', w: 5, pts: [[4, 4], [38, 4], [38, 17], [18, 17], [18, 27], [38, 27], [38, 38], [4, 38]] },
  { id: 'long', name: 'Langstrecke', level: 'mittel, groß', w: 6, pts: [[6, 6, 8], [70, 6, 10], [80, 30, 8], [62, 46, 8], [42, 34, 6], [22, 48, 8], [6, 32, 8]] },
  { id: 'grandprix', name: 'Großer Preis', level: 'schwer, groß', w: 5, pts: [[5, 5, 5], [60, 5, 5], [76, 12, 5], [76, 30, 4], [62, 30, 3.5], [62, 20, 3.5], [48, 20, 3.5], [48, 40, 3.5], [82, 40, 4], [82, 56, 5], [5, 56, 6]] },
];
// Who sits in the four seats (person, computer strength or empty); kept while the page is open.
const VR_SEAT_LABEL = { human: 'Mensch', easy: 'Computer: Anfänger', normal: 'Computer: Mittel', hard: 'Computer: Profi', off: 'frei' };
const VR_COLOR_NAMES = ['Blau', 'Pink', 'Grün', 'Gelb'];
let vrSeats = ['human', 'easy', 'off', 'off'];
let vrOil = true;   // random oil spots on or off
// Best result per track (fewest moves). The server keeps the larger of two numbers when it merges
// devices, so the best is stored negated under vectorbest_<track>.
const vrBest = id => -(state.games['vectorbest_' + id] || 0);
// Computer drivers: look-ahead in moves, top speed per axis and the share of random (but safe) moves.
const VR_SKILL = { easy: { H: 3, vmax: 3, rand: .3 }, normal: { H: 5, vmax: 5, rand: .08 }, hard: { H: 7, vmax: 9, rand: 0 } };
// The first car is blue, so red stays the colour for moves that leave the track.
const VR_COLORS = ['#1F6FEB', '#C2185B', '#1E9E5A', '#E8A317'];

const VR_CACHE = {};
function vrTrack(def) {
  if (VR_CACHE[def.id]) return VR_CACHE[def.id];
  const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; };
  const P = def.pts.map(p => ({ x: p[0], y: p[1], r: p[2] || 3.5 })), n = P.length, corners = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[(i + n - 1) % n], p1 = P[i], p2 = P[(i + 1) % n];
    const a = unit(p0.x - p1.x, p0.y - p1.y), b = unit(p2.x - p1.x, p2.y - p1.y);
    const th = Math.acos(clamp(a.x * b.x + a.y * b.y, -1, 1)), d = p1.r / Math.tan(th / 2);
    const t1 = { x: p1.x + a.x * d, y: p1.y + a.y * d }, t2 = { x: p1.x + b.x * d, y: p1.y + b.y * d };
    const bis = unit(a.x + b.x, a.y + b.y), h = p1.r / Math.sin(th / 2), c = { x: p1.x + bis.x * h, y: p1.y + bis.y * h };
    const a1 = Math.atan2(t1.y - c.y, t1.x - c.x); let da = Math.atan2(t2.y - c.y, t2.x - c.x) - a1;
    while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    const steps = Math.max(2, Math.ceil(Math.abs(da) / .12)), arc = [];
    for (let k = 0; k <= steps; k++) { const an = a1 + da * k / steps; arc.push({ x: c.x + Math.cos(an) * p1.r, y: c.y + Math.sin(an) * p1.r }); }
    corners.push(arc);
  }
  // The centre line starts on the start/finish line in the middle of the first straight.
  const e0 = corners[0][corners[0].length - 1], s1 = corners[1][0];
  const line = [{ x: (e0.x + s1.x) / 2, y: (e0.y + s1.y) / 2 }];
  for (let i = 1; i <= n; i++) corners[i % n].forEach(p => { const q = line[line.length - 1]; if (Math.hypot(p.x - q.x, p.y - q.y) > 1e-6) line.push(p); });
  const m = line.length, cum = [0];
  for (let i = 0; i < m; i++) { const a = line[i], b = line[(i + 1) % m]; cum.push(cum[i] + Math.hypot(b.x - a.x, b.y - a.y)); }
  const L = cum[m], hw = def.w / 2;
  // Segments by bucket of 4×4 squares, so a point is only compared with the segments near it.
  const BK = 4, buckets = new Map(), reach = hw + 1;
  for (let i = 0; i < m; i++) {
    const a = line[i], b = line[(i + 1) % m];
    for (let bx = Math.floor((Math.min(a.x, b.x) - reach) / BK); bx <= Math.floor((Math.max(a.x, b.x) + reach) / BK); bx++)
      for (let by = Math.floor((Math.min(a.y, b.y) - reach) / BK); by <= Math.floor((Math.max(a.y, b.y) + reach) / BK); by++) {
        const k = bx + ',' + by; if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(i);
      }
  }
  // Distance to the centre line and the position along it; points far off the track get d = Infinity.
  const project = (x, y) => {
    let bd = Infinity, bs = 0;
    for (const i of buckets.get(Math.floor(x / BK) + ',' + Math.floor(y / BK)) || []) {
      const a = line[i], b = line[(i + 1) % m], dx = b.x - a.x, dy = b.y - a.y, ll = dx * dx + dy * dy;
      const t = ll ? clamp(((x - a.x) * dx + (y - a.y) * dy) / ll, 0, 1) : 0;
      const ex = a.x + dx * t - x, ey = a.y + dy * t - y, dd = ex * ex + ey * ey;
      if (dd < bd) { bd = dd; bs = cum[i] + t * Math.sqrt(ll); }
    }
    return { d: Math.sqrt(bd), s: bs % L };
  };
  const xs = line.map(p => p.x), ys = line.map(p => p.y);
  const box = { x0: Math.floor(Math.min(...xs) - hw - 1), y0: Math.floor(Math.min(...ys) - hw - 1), x1: Math.ceil(Math.max(...xs) + hw + 1), y1: Math.ceil(Math.max(...ys) + hw + 1) };
  // Fine bitmap (4 cells per square) for fast checks along a move, exact values at grid points.
  const R = 4, bw = (box.x1 - box.x0) * R, bh = (box.y1 - box.y0) * R, bits = new Uint8Array(bw * bh);
  for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) bits[j * bw + i] = project(box.x0 + (i + .5) / R, box.y0 + (j + .5) / R).d <= hw ? 1 : 0;
  const sAt = new Map();
  for (let y = box.y0; y <= box.y1; y++) for (let x = box.x0; x <= box.x1; x++) { const p = project(x, y); if (p.d <= hw) sAt.set(x + ',' + y, p.s); }
  const onF = (x, y) => { const i = Math.floor((x - box.x0) * R), j = Math.floor((y - box.y0) * R); return i >= 0 && j >= 0 && i < bw && j < bh && bits[j * bw + i] === 1; };
  const on = (x, y) => sAt.has(x + ',' + y);
  const segOk = (ax, ay, bx, by) => {
    if (!on(bx, by)) return false;
    const steps = Math.ceil(Math.hypot(bx - ax, by - ay) * R * 1.5);
    for (let k = 1; k < steps; k++) if (!onF(ax + (bx - ax) * k / steps, ay + (by - ay) * k / steps)) return false;
    return true;
  };
  const unwrap = ds => ds > L / 2 ? ds - L : ds < -L / 2 ? ds + L : ds;
  const dprog = (ax, ay, bx, by) => unwrap(sAt.get(bx + ',' + by) - sAt.get(ax + ',' + ay));
  // Offset lines for the pencil borders.
  const edge = side => line.map((p, i) => {
    const a = line[(i + m - 1) % m], b = line[(i + 1) % m], t = unit(b.x - a.x, b.y - a.y);
    return { x: p.x - t.y * hw * side, y: p.y + t.x * hw * side };
  });
  const dir0 = unit(line[1].x - line[0].x, line[1].y - line[0].y);
  // Starting grid: a front row on the first grid points behind the line, a second row behind it.
  const starts = n => {
    const pts = [...sAt].map(([k, s]) => { const [x, y] = k.split(',').map(Number); return { x, y, s, back: L - s, lat: (x - line[0].x) * -dir0.y + (y - line[0].y) * dir0.x }; });
    const row = (a, b) => pts.filter(p => p.back > a && p.back <= b).sort((p, q) => p.lat - q.lat);
    const front = row(.3, 1.3), second = row(1.3, 2.3), even = (arr, k) => { const m = k === 2 ? (arr.length - 1) / 4 : 0; return Array.from({ length: k }, (_, i) => arr[Math.round(k === 1 ? (arr.length - 1) / 2 : m + i * (arr.length - 1 - 2 * m) / (k - 1))]); };
    const nf = Math.min(n, 3);
    return [...even(front, nf), ...even(second, n - nf)];
  };
  // Points along the centre line every `step` units (from `first` on) with the driving direction there.
  const along = (step, first) => {
    const out = []; let acc = 0, next = first;
    for (let i = 0; i < m; i++) {
      const a = line[i], b = line[(i + 1) % m], len = Math.hypot(b.x - a.x, b.y - a.y);
      while (len && next <= acc + len) { const t = (next - acc) / len; out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, dx: (b.x - a.x) / len, dy: (b.y - a.y) / len, s: next }); next += step; }
      acc += len;
    }
    return out;
  };
  // Chevrons that show the driving direction, kept clear of the start line.
  const arrows = along(5, 2.5).filter(a => a.s < L - 2.5);
  // oil: the grid points ("x,y") with an oil spot in the current race, set when a race starts.
  return (VR_CACHE[def.id] = { def, line, L, hw, box, on, onF, segOk, dprog, sAt, edges: [edge(1), edge(-1)], dir0, starts, along, arrows, oil: new Set(), oilSpots: [] });
}

const vrOccupied = (cars, x, y, self) => cars.some(c => c !== self && c.x === x && c.y === y);
// On an oil spot the next vector must not be shorter than the last one.
const vrOily = (T, x, y) => !!(T.oil && T.oil.has(x + ',' + y));
const vrTooSlow = (vx0, vy0, vx, vy) => Math.hypot(vx, vy) < Math.hypot(vx0, vy0) - 1e-9;
// The nine choices around the predicted point (k as on a number pad, 5 = keep the vector).
function vrOptions(T, cars, car) {
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => {
    const ax = (k - 1) % 3 - 1, ay = 1 - Math.floor((k - 1) / 3), vx = car.vx + ax, vy = car.vy + ay;
    const x = car.x + vx, y = car.y + vy, still = !vx && !vy, slick = vrOily(T, car.x, car.y) && vrTooSlow(car.vx, car.vy, vx, vy);
    return { k, x, y, vx, vy, slick, blocked: still && !car.vx && !car.vy || slick || vrOccupied(cars, x, y, car), crash: !T.segOk(car.x, car.y, x, y) };
  });
}
function vrCanBrake(T, x, y, vx, vy) {
  for (let i = 0; i < 14; i++) {
    if (!vx && !vy) return true;
    if (!vrOily(T, x, y)) { vx -= Math.sign(vx); vy -= Math.sign(vy); }
    if (!T.segOk(x, y, x + vx, y + vy)) return false;
    x += vx; y += vy;
  }
  return true;
}
// Computer driver: breadth-first search over (position, velocity) for H moves,
// keeping the best progress per state; a leaf must still be able to brake.
function vrPlan(T, cars, car) {
  const sk = VR_SKILL[car.skill], opts = vrOptions(T, cars, car).filter(o => !o.blocked);
  let layer = [{ x: car.x, y: car.y, vx: car.vx, vy: car.vy, p: car.prog, first: null }], best = null, bestScore = -Infinity;
  for (let d = 0; d < sk.H; d++) {
    const next = new Map();
    for (const nd of layer) for (let ax = -1; ax <= 1; ax++) for (let ay = -1; ay <= 1; ay++) {
      const vx = nd.vx + ax, vy = nd.vy + ay;
      if (!vx && !vy && !nd.vx && !nd.vy) continue;
      if (Math.max(Math.abs(vx), Math.abs(vy)) > sk.vmax) continue;
      if (vrOily(T, nd.x, nd.y) && vrTooSlow(nd.vx, nd.vy, vx, vy)) continue;
      const x = nd.x + vx, y = nd.y + vy;
      if (!T.segOk(nd.x, nd.y, x, y) || (d === 0 && vrOccupied(cars, x, y, car))) continue;
      const p = nd.p + T.dprog(nd.x, nd.y, x, y), first = nd.first || { x, y };
      if (p >= T.L) { const sc = 1e6 - d * 1e4 + (p - T.L); if (sc > bestScore) { bestScore = sc; best = first; } continue; }
      const key = x + ',' + y + ',' + vx + ',' + vy, old = next.get(key);
      if (!old || old.p < p) next.set(key, { x, y, vx, vy, p, first });
    }
    if (!next.size) break;
    layer = [...next.values()].sort((a, b) => b.p - a.p).slice(0, 2500);
  }
  if (!best) for (const nd of layer.filter(nd => nd.first)) { const sc = nd.p - (vrCanBrake(T, nd.x, nd.y, nd.vx, nd.vy) ? 0 : 500); if (sc > bestScore) { bestScore = sc; best = nd.first; } }
  const safe = opts.filter(o => !o.crash && vrCanBrake(T, o.x, o.y, o.vx, o.vy) && Math.max(Math.abs(o.vx), Math.abs(o.vy)) <= sk.vmax);
  // Random moves only go forward, so a computer car never shows the wrong way.
  const ahead = safe.filter(o => T.dprog(car.x, car.y, o.x, o.y) > 0);
  if (ahead.length && Math.random() < sk.rand) best = pick(ahead);
  if (!best) { const b = opts.sort((a, c) => Math.hypot(a.vx, a.vy) - Math.hypot(c.vx, c.vy))[0]; best = b || { x: car.x, y: car.y }; }
  return best;
}

function vectorGame(area, hud) {
  let T = null, cars = [], turn = 0, moveNo = 0, busy = false, over = false, overview = false, raf = 0, pending = 0, trackIdx = 0;
  const box = document.createElement('div'); box.className = 'vr'; area.appendChild(box);
  box.innerHTML = `<div class="vr-view" id="vrView"><canvas id="vrCv"></canvas><div class="vr-ctl"><button id="vrHome" hidden>Zum Auto</button><button id="vrFit">Ganze Strecke</button><button id="vrZout" aria-label="Kleiner">−</button><button id="vrZin" aria-label="Größer">+</button></div></div>
    <div class="vr-panel"><div class="vr-status" id="vrStatus"></div><div class="vr-pad" id="vrPad">${[7, 8, 9, 4, 5, 6, 1, 2, 3].map(k => `<button data-k="${k}">${{ 7: '↖', 8: '↑', 9: '↗', 4: '←', 5: '●', 6: '→', 1: '↙', 2: '↓', 3: '↘' }[k]}</button>`).join('')}</div></div>`;
  const el = id => $('#' + id, box), cv = el('vrCv'), ctx = cv.getContext('2d');
  // follow: the view moves with the car; manual: the player has dragged it; zoom: a cell size the player chose.
  const view = { W: 0, H: 0, cell: 26, cx: 0, cy: 0, tx: 0, ty: 0, follow: true, manual: false, zoom: 0 };
  const fitCv = () => {
    const r = el('vrView').getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    view.W = r.width; view.H = r.height; cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!T) return;
    const bw = T.box.x1 - T.box.x0 + 1, bh = T.box.y1 - T.box.y0 + 1, fit = Math.min(view.W / bw, view.H / bh);
    const base = fit < 20 ? clamp(Math.min(view.W, view.H) / 13, 24, 34) : fit;
    view.cell = overview ? fit : view.zoom || base;
    view.follow = !overview && (bw * view.cell > view.W + 1 || bh * view.cell > view.H + 1);
    el('vrFit').hidden = !overview && !view.follow;
    el('vrFit').textContent = overview ? 'Heranzoomen' : 'Ganze Strecke';
    el('vrHome').hidden = !view.manual;
  };
  const zoomBy = f => { overview = false; view.zoom = clamp(view.cell * f, 8, 64); fitCv(); };
  const release = () => { view.manual = false; el('vrHome').hidden = true; };
  const toPx = (x, y) => [(x - view.cx) * view.cell + view.W / 2, (y - view.cy) * view.cell + view.H / 2];
  const toWorld = (px, py) => [(px - view.W / 2) / view.cell + view.cx, (py - view.H / 2) / view.cell + view.cy];
  const active = () => cars[turn];

  const occupied = (x, y, self) => vrOccupied(cars, x, y, self);
  const options = car => vrOptions(T, cars, car);
  const plan = car => vrPlan(T, cars, car);

  // Moving, crashing, finishing.
  const anim = { car: null, fx: 0, fy: 0, t0: 0, dur: 0, puff: null };
  const move = (car, x, y) => {
    busy = true; car.moves++; updatePad();
    const vx = x - car.x, vy = y - car.y, ok = T.segOk(car.x, car.y, x, y);
    anim.car = car; anim.fx = car.x; anim.fy = car.y; anim.t0 = performance.now();
    if (ok) {
      const before = car.prog; car.prog += T.dprog(car.x, car.y, x, y); car.best = Math.max(car.best, car.prog);
      car.x = x; car.y = y; car.vx = vx; car.vy = vy; car.trail.push({ x, y });
      if (car.prog >= T.L && !car.done) { car.done = true; car.score = car.moves - 1 + (T.L - before) / (car.prog - before); }
      anim.dur = 260 + Math.hypot(vx, vy) * 40;
      Sound.tone(180 + Math.hypot(vx, vy) * 40, .16, 'sawtooth', .04, 0, 60);
      if (vrOily(T, x, y)) Sound.tone(420, .35, 'sine', .07, .12, 90);
    } else {
      // Back on the track where the car left it, with no speed, and one turn out.
      const steps = Math.ceil(Math.hypot(vx, vy) * 6); let lx = car.x, ly = car.y;
      for (let k = 1; k <= steps; k++) { const px = car.x + vx * k / steps, py = car.y + vy * k / steps; if (!T.onF(px, py)) break; lx = px; ly = py; }
      let spot = null;
      for (let r = 0; r <= 4 && !spot; r++) {
        const ring = [];
        for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) if (Math.max(Math.abs(dx), Math.abs(dy)) === r) ring.push({ x: Math.round(lx) + dx, y: Math.round(ly) + dy });
        spot = ring.filter(p => T.on(p.x, p.y) && !occupied(p.x, p.y, car)).sort((a, b) => Math.hypot(a.x - lx, a.y - ly) - Math.hypot(b.x - lx, b.y - ly))[0];
      }
      spot = spot || { x: car.x, y: car.y };
      car.prog += T.dprog(car.x, car.y, spot.x, spot.y);
      car.x = spot.x; car.y = spot.y; car.vx = 0; car.vy = 0; car.skip = true; car.crashes++;
      car.trail.push({ x: spot.x, y: spot.y, crash: true });
      anim.dur = 420; anim.puff = { x: lx, y: ly, t0: performance.now() };
      Sound.wrong();
    }
    say(ok ? '' : `<b style="color:${car.color}">${car.name}</b> ${car.name === 'Du' ? 'bist' : 'ist'} von der Strecke abgekommen und ${car.name === 'Du' ? 'musst' : 'muss'} eine Runde aussetzen.`);
    clearTimeout(pending); pending = setTimeout(() => { anim.car = null; busy = false; if (car.done) Sound.fanfare(); nextTurn(); }, anim.dur + (ok ? 120 : 900));
  };

  const humanLeft = () => cars.some(c => c.human && !c.done);
  const nextTurn = () => {
    if (over) return;
    // A full round is over when the turn comes back to the first car.
    let i = turn, guard = 0;
    do {
      i = (i + 1) % cars.length; guard++;
      if (i === 0) { moveNo++; if (cars.some(c => c.done) && (!humanLeft() || cars.every(c => c.done))) return finish(); }
    } while (cars[i].done && guard < 20);
    turn = i; startTurn();
  };
  const startTurn = () => {
    const car = active(); updatePad(); hud(`Runde ${moveNo + 1}`); release();
    if (car.skip) {
      car.skip = false; busy = true; updatePad();
      say(`<b style="color:${car.color}">${car.name}</b> setzt diese Runde aus.`);
      clearTimeout(pending); pending = setTimeout(() => { busy = false; nextTurn(); }, 1100);
      return;
    }
    if (options(car).every(o => o.blocked)) {
      busy = true; updatePad();
      say(`<b style="color:${car.color}">${car.name}</b> ${car.name === 'Du' ? 'kannst' : 'kann'} gerade nirgends hin und setzt diesen Zug aus.`);
      clearTimeout(pending); pending = setTimeout(() => { busy = false; nextTurn(); }, 1100);
      return;
    }
    if (car.human) {
      busy = false; updatePad();
      const who = cars.filter(c => c.human).length > 1 ? `<b style="color:${car.color}">${car.name}</b> ist dran` : 'Du bist dran';
      const wrong = car.prog < car.best - .5 ? '<b style="color:#D7263D">Falsche Richtung!</b> Die Pfeile auf der Strecke zeigen, wohin es geht. ' : '';
      const oil = vrOily(T, car.x, car.y) ? `<b style="color:#B7791F">Ölfleck!</b> In diesem Zug ${who === 'Du bist dran' ? 'kannst du' : 'kann ' + car.name} nicht bremsen, der Vektor darf nicht kürzer werden. ` : '';
      const first = car.moves === 0 ? ' Gefahren wird in Pfeilrichtung eine Runde bis zur karierten Ziellinie.' : '';
      say(`${wrong}${oil}${who}: Wähle einen der Punkte um das Ende des gestrichelten Vektors.${car.vx || car.vy ? '' : ' Ohne Tempo geht es genau ein Kästchen weit.'}${first}`);
      return;
    }
    busy = true; say(`<b style="color:${car.color}">${car.name}</b> überlegt …`);
    clearTimeout(pending); pending = setTimeout(() => { const t = plan(car); move(car, t.x, t.y); }, 550);
  };
  const choose = k => {
    const car = active(); if (over || busy || !car || !car.human) return;
    const o = options(car).find(o => o.k === k); if (!o || o.blocked) return;
    Sound.click(); move(car, o.x, o.y);
  };
  const say = html => { if (html) el('vrStatus').innerHTML = html; };
  const updatePad = () => {
    const car = active(), human = car && car.human && !over && !busy;
    const os = car ? options(car) : [];
    $$('#vrPad button', box).forEach(b => {
      const o = os.find(o => o.k === +b.dataset.k);
      b.disabled = !human || !o || o.blocked;
      b.classList.toggle('crash', !!(human && o && o.crash && !o.blocked));
      b.style.setProperty('--car', car ? car.color : '#fff');
    });
  };

  const finish = () => {
    over = true; busy = true; updatePad();
    const ranked = cars.filter(c => c.done).sort((a, b) => a.score - b.score).concat(cars.filter(c => !c.done).sort((a, b) => b.prog - a.prog));
    const humans = cars.filter(c => c.human), comps = cars.filter(c => !c.human), first = ranked[0];
    // A win counts when a person beats every computer in the race.
    const won = comps.length > 0 && first.human;
    let note = '';
    const fin = humans.filter(c => c.done);
    if (fin.length) {
      const prev = vrBest(T.def.id), bestNow = Math.min(...fin.map(c => c.moves));
      if (!prev || bestNow < prev) { state.games['vectorbest_' + T.def.id] = -bestNow; note = `Neue Bestleistung auf dieser Strecke: ${bestNow} Züge!`; } else note = `Bestleistung hier: ${prev} Züge.`;
    }
    if (won) { state.games.vector = (state.games.vector || 0) + 1; if (comps.some(c => c.skill === 'hard')) award('vectorwin'); Confetti.burst(140); Sound.fanfare(); }
    save();
    const head = cars.length === 1 ? (first.done ? 'Im Ziel!' : 'Rennen beendet') : humans.length === 1 && comps.length ? (won ? 'Sieg!' : `Platz ${ranked.indexOf(humans[0]) + 1}`) : `${first.name} ${first.name === 'Du' ? 'gewinnst' : 'gewinnt'}!`;
    overlay(area, `<p class="hand" style="color:#FFC21A">${T.def.name}</p><h2>${head}</h2>
      <ol class="vr-rank">${ranked.map(c => `<li><i style="background:${c.color}"></i><b>${c.name}</b>${c.human ? '' : `<small>${VR_SEAT_LABEL[c.skill].replace('Computer: ', '')}</small>`}<span>${c.done ? `${c.moves} Züge` : 'nicht im Ziel'}${c.crashes ? ` · ${c.crashes}× Crash` : ''}</span></li>`).join('')}</ol>
      ${note ? `<p>${note}</p>` : ''}${won ? `<p>Siege gegen den Computer insgesamt: ${state.games.vector}</p>` : ''}
      <div class="actions" style="margin-top:12px"><button class="btn go" id="vrAgain">Nochmal</button><button class="btn" id="vrMenu">Andere Strecke</button><button class="btn" id="vrBack">Zurück zur Arcade</button></div>`);
    $('#vrAgain').onclick = () => start(trackIdx);
    $('#vrMenu').onclick = menu;
    $('#vrBack').onclick = () => { closeGame(); tab = 'arcade'; render(); };
  };

  const start = ti => {
    trackIdx = ti; T = vrTrack(VR_TRACKS[ti]); over = false; busy = false; moveNo = 0; overview = false; view.zoom = 0;
    // People are "Du" when alone and numbered otherwise; computers are named after their colour.
    const nHuman = vrSeats.filter(k => k === 'human').length; let h = 0;
    const field = vrSeats.map((k, seat) => ({ k, seat })).filter(f => f.k !== 'off').map(f => f.k === 'human'
      ? { name: nHuman === 1 ? 'Du' : `Spieler ${++h}`, human: true, seat: f.seat }
      : { name: VR_COLOR_NAMES[f.seat], skill: f.k, seat: f.seat });
    const grid = T.starts(field.length);
    cars = field.map((f, i) => ({ ...f, color: VR_COLORS[f.seat], x: grid[i].x, y: grid[i].y, vx: 0, vy: 0, prog: grid[i].s > T.L / 2 ? grid[i].s - T.L : grid[i].s, trail: [{ x: grid[i].x, y: grid[i].y }], moves: 0, crashes: 0, skip: false, done: false }));
    cars.forEach(c => { c.best = c.prog; });
    placeOil();
    turn = 0; hideOverlay(area); fitCv();
    view.cx = view.tx = cars[0].x; view.cy = view.ty = cars[0].y;
    Sound.whistle(); startTurn();
  };

  // Random oil spots on the track, away from the start and at least 6 squares apart.
  const placeOil = () => {
    const spots = [];
    if (vrOil) {
      const want = Math.max(3, Math.round(T.L / 26));
      for (const [k, s] of shuffle([...T.sAt])) {
        if (s < 8 || s > T.L - 6) continue;
        const [x, y] = k.split(',').map(Number);
        if (spots.every(p => Math.hypot(p.x - x, p.y - y) >= 6)) spots.push({ x, y, blobs: Array.from({ length: 5 }, (_, i) => ({ dx: i ? (Math.random() - .5) * .6 : 0, dy: i ? (Math.random() - .5) * .6 : 0, rx: i ? .2 + Math.random() * .16 : .42, ry: i ? .16 + Math.random() * .14 : .34, a: Math.random() * 3 })) });
        if (spots.length >= want) break;
      }
    }
    T.oilSpots = spots; T.oil = new Set(spots.map(p => p.x + ',' + p.y));
  };
  const trackSvg = t => {
    const tr = vrTrack(t), b = tr.box, d = tr.line.map((p, i) => `${i ? 'L' : 'M'}${(p.x - b.x0).toFixed(1)} ${(p.y - b.y0).toFixed(1)}`).join('') + 'Z';
    const X = x => (x - b.x0).toFixed(1), Y = y => (y - b.y0).toFixed(1), p0 = tr.line[0], hw = tr.hw;
    const tri = a => { const k = 2.2; return `<path d="M${X(a.x + a.dx * k)} ${Y(a.y + a.dy * k)}L${X(a.x - a.dx * k - a.dy * k)} ${Y(a.y - a.dy * k + a.dx * k)}L${X(a.x - a.dx * k + a.dy * k)} ${Y(a.y - a.dy * k - a.dx * k)}Z" fill="#2A5C9A"/>`; };
    return `<svg viewBox="0 0 ${b.x1 - b.x0} ${b.y1 - b.y0}"><path d="${d}" fill="none" stroke="#FFF7E0" stroke-width="${t.w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#2A5C9A" stroke-width=".6" stroke-dasharray="1.5 1.5"/>
      <path d="M${X(p0.x + tr.dir0.y * hw)} ${Y(p0.y - tr.dir0.x * hw)}L${X(p0.x - tr.dir0.y * hw)} ${Y(p0.y + tr.dir0.x * hw)}" stroke="#222" stroke-width="1.2" stroke-dasharray=".8 .8"/>${tr.along(tr.L / 4, 4).map(tri).join('')}</svg>`;
  };
  const menu = () => {
    over = true; clearTimeout(pending);
    overlay(area, `<h2>Vektor-Rennen</h2>
      <p>Dein Auto fährt auf Karopapier mit Vektoren. Der letzte Zug wird einmal verlängert, und du darfst den Punkt an dessen Ende oder einen der acht Punkte darum wählen. So wirst du pro Zug höchstens ein Kästchen schneller, langsamer oder lenkst um ein Kästchen. Gefahren wird eine Runde in Richtung der Pfeile, von der karierten Start-Ziel-Linie einmal herum bis wieder dorthin. Wer von der Strecke fliegt, fängt mit Tempo 1 neu an und setzt eine Runde aus. Wer genau auf einem Ölfleck landet, kann im nächsten Zug nicht bremsen, weil der Vektor dann nicht kürzer werden darf.</p>
      <p class="vr-lbl">Strecke</p><div class="vr-tracks">${VR_TRACKS.map((t, i) => `<button class="vr-track${i === trackIdx ? ' on' : ''}" data-i="${i}">${trackSvg(t)}<b>${t.name}</b><span>${t.level}${vrBest(t.id) ? ` · Bestleistung ${vrBest(t.id)} Züge` : ''}</span></button>`).join('')}</div>
      <p class="vr-lbl">Fahrer</p><div class="vr-seats">${vrSeats.map((k, i) => `<button class="vr-seat" data-s="${i}"><i style="background:${VR_COLORS[i]}"></i><span></span></button>`).join('')}</div>
      <p class="vr-hint">Tippe auf einen Platz, um zwischen Mensch, Computer (Anfänger, Mittel, Profi) und frei zu wechseln. Alle Menschen spielen abwechselnd an diesem Gerät.</p>
      <p class="vr-lbl">Extras</p><button class="vr-seat vr-oil" id="vrOil"><i></i><span></span></button>
      <button class="btn go" id="vrGo" style="margin-top:10px">Start!</button>`);
    const oilUi = () => { $('#vrOil span').textContent = vrOil ? 'Ölflecken: an' : 'Ölflecken: aus'; $('#vrOil').classList.toggle('off', !vrOil); };
    $('#vrOil').onclick = () => { vrOil = !vrOil; Sound.click(); oilUi(); };
    oilUi();
    // The first seat is never empty, and at least one person has to drive.
    const kinds = ['human', 'easy', 'normal', 'hard', 'off'];
    const seatsUi = () => {
      $$('.vr-seat[data-s]').forEach(b => { const k = vrSeats[+b.dataset.s]; $('span', b).textContent = VR_SEAT_LABEL[k]; b.classList.toggle('off', k === 'off'); });
      const ok = vrSeats.includes('human');
      $('#vrGo').disabled = !ok; $('#vrGo').textContent = ok ? 'Start!' : 'Mindestens ein Mensch muss mitfahren';
    };
    $$('.vr-seat[data-s]').forEach(b => b.onclick = () => {
      const i = +b.dataset.s, list = i === 0 ? kinds.slice(0, 4) : kinds;
      vrSeats[i] = list[(list.indexOf(vrSeats[i]) + 1) % list.length]; Sound.click(); seatsUi();
    });
    seatsUi();
    $$('.vr-track').forEach(b => b.onclick = () => { trackIdx = +b.dataset.i; $$('.vr-track').forEach(x => x.classList.toggle('on', x === b)); Sound.click(); });
    $('#vrGo').onclick = () => start(trackIdx);
  };

  // Drawing: squared paper, the track in pencil, trails, cars and the choices.
  const draw = now => {
    raf = requestAnimationFrame(draw);
    const { W, H } = view; if (!W) return;
    ctx.fillStyle = '#FBFAF4'; ctx.fillRect(0, 0, W, H);
    if (!T) return;
    if (view.manual) { /* the player is looking around */ }
    else if (view.follow) {
      const c = anim.car || active();
      if (c) { view.tx = clamp(c.x + c.vx * .6, T.box.x0 + W / view.cell / 2 - 1, T.box.x1 - W / view.cell / 2 + 1); view.ty = clamp(c.y + c.vy * .6, T.box.y0 + H / view.cell / 2 - 1, T.box.y1 - H / view.cell / 2 + 1); }
      if (W / view.cell > T.box.x1 - T.box.x0) view.tx = (T.box.x0 + T.box.x1) / 2;
      if (H / view.cell > T.box.y1 - T.box.y0) view.ty = (T.box.y0 + T.box.y1) / 2;
      view.cx += (view.tx - view.cx) * .12; view.cy += (view.ty - view.cy) * .12;
    } else { view.cx = (T.box.x0 + T.box.x1) / 2; view.cy = (T.box.y0 + T.box.y1) / 2; }
    const cell = view.cell, path = pts => { ctx.beginPath(); pts.forEach((p, i) => { const [x, y] = toPx(p.x, p.y); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); };
    // Grass: a light pencil wash outside the track.
    ctx.fillStyle = 'rgba(120, 170, 90, .16)'; ctx.fillRect(0, 0, W, H);
    path(T.line); ctx.closePath(); ctx.strokeStyle = '#FBFAF4'; ctx.lineWidth = T.def.w * cell; ctx.lineJoin = 'round'; ctx.stroke();
    // Squares.
    const [wx0, wy0] = toWorld(0, 0), [wx1, wy1] = toWorld(W, H);
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(70, 120, 190, .28)'; ctx.beginPath();
    for (let x = Math.floor(wx0); x <= wx1; x++) { const [px] = toPx(x, 0); ctx.moveTo(Math.round(px) + .5, 0); ctx.lineTo(Math.round(px) + .5, H); }
    for (let y = Math.floor(wy0); y <= wy1; y++) { const [, py] = toPx(0, y); ctx.moveTo(0, Math.round(py) + .5); ctx.lineTo(W, Math.round(py) + .5); }
    ctx.stroke();
    const [mx] = toPx(T.box.x0 - .5, 0); ctx.strokeStyle = 'rgba(215, 38, 61, .55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx, 0); ctx.lineTo(mx, H); ctx.stroke();
    // Pencil borders.
    ctx.strokeStyle = '#3A3F4A'; ctx.lineWidth = Math.max(2, cell * .09); ctx.lineCap = 'round';
    T.edges.forEach(e => { path(e); ctx.closePath(); ctx.stroke(); });
    // Start/finish line, chequered.
    const p0 = T.line[0], nx = -T.dir0.y, ny = T.dir0.x, sq = .5, cnt = Math.round(T.def.w / sq);
    for (let i = 0; i < cnt; i++) for (let r = 0; r < 2; r++) {
      const off = -T.hw + i * sq, bx = p0.x + nx * off + T.dir0.x * (r - 1) * sq, by = p0.y + ny * off + T.dir0.y * (r - 1) * sq;
      const [x, y] = toPx(bx, by); ctx.fillStyle = (i + r) % 2 ? '#222' : '#FBFAF4';
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(T.dir0.y, T.dir0.x)); ctx.fillRect(0, 0, sq * cell + .5, sq * cell + .5); ctx.restore();
    }
    // Oil spots: dark puddles with a faint sheen, centred on their grid point.
    T.oilSpots.forEach(o => {
      ctx.fillStyle = 'rgba(28, 24, 20, .82)';
      o.blobs.forEach(b => { const [x, y] = toPx(o.x + b.dx, o.y + b.dy); ctx.beginPath(); ctx.ellipse(x, y, b.rx * cell, b.ry * cell, b.a, 0, 7); ctx.fill(); });
      const [x, y] = toPx(o.x, o.y);
      // A rainbow sheen, as oil shows on a wet road.
      ['rgba(255, 90, 160, .45)', 'rgba(255, 210, 80, .45)', 'rgba(90, 200, 255, .5)'].forEach((col, i) => {
        ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.2, cell * .045);
        ctx.beginPath(); ctx.ellipse(x - cell * .05, y - cell * .04, cell * (.26 - i * .06), cell * (.17 - i * .04), -.4, 3.5, 5.6); ctx.stroke();
      });
    });
    // Driving direction: pencil chevrons along the middle of the track.
    ctx.strokeStyle = 'rgba(58, 63, 74, .3)'; ctx.lineWidth = Math.max(2, cell * .13); ctx.lineJoin = 'round';
    T.arrows.forEach(a => {
      const k = .55, [tx, ty] = toPx(a.x + a.dx * k, a.y + a.dy * k), [lx, ly] = toPx(a.x - a.dx * k - a.dy * k * 1.2, a.y - a.dy * k + a.dx * k * 1.2), [rx, ry] = toPx(a.x - a.dx * k + a.dy * k * 1.2, a.y - a.dy * k - a.dx * k * 1.2);
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(tx, ty); ctx.lineTo(rx, ry); ctx.stroke();
    });
    // Trails: the moves so far, as in pencil on paper.
    cars.forEach(c => {
      ctx.strokeStyle = c.color; ctx.globalAlpha = .75; ctx.lineWidth = Math.max(1.5, cell * .07);
      let vis = c.trail; if (anim.car === c) vis = c.trail.slice(0, -1);
      for (let i = 1; i < vis.length; i++) {
        const [ax, ay] = toPx(vis[i - 1].x, vis[i - 1].y), [bx, by] = toPx(vis[i].x, vis[i].y);
        ctx.setLineDash(vis[i].crash ? [4, 4] : []); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      }
      ctx.setLineDash([]); ctx.fillStyle = c.color;
      vis.forEach(p => { const [x, y] = toPx(p.x, p.y); ctx.beginPath(); ctx.arc(x, y, Math.max(2, cell * .09), 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1;
    });
    // Choices for the player whose turn it is.
    const car = active();
    if (car && car.human && !busy && !over) {
      const [ax, ay] = toPx(car.x, car.y), [px, py] = toPx(car.x + car.vx, car.y + car.vy);
      if (car.vx || car.vy) { ctx.strokeStyle = car.color; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(px, py); ctx.stroke(); ctx.setLineDash([]); }
      const pulse = .85 + .15 * Math.sin(now / 180);
      options(car).forEach(o => {
        if (o.blocked) return;
        const [x, y] = toPx(o.x, o.y), r = cell * .3 * pulse;
        if (o.crash) { ctx.strokeStyle = '#D7263D'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - r * .7, y - r * .7); ctx.lineTo(x + r * .7, y + r * .7); ctx.moveTo(x + r * .7, y - r * .7); ctx.lineTo(x - r * .7, y + r * .7); ctx.stroke(); return; }
        ctx.fillStyle = 'rgba(255, 255, 255, .9)'; ctx.strokeStyle = car.color; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
        if (o.k === 5) { ctx.fillStyle = car.color; ctx.beginPath(); ctx.arc(x, y, r * .35, 0, 7); ctx.fill(); }
      });
    }
    // Cars.
    cars.forEach(c => {
      let x = c.x, y = c.y;
      if (anim.car === c) { const t = clamp((now - anim.t0) / anim.dur, 0, 1), e = 1 - (1 - t) * (1 - t); x = anim.fx + (c.x - anim.fx) * e; y = anim.fy + (c.y - anim.fy) * e; }
      const last = c.trail.length > 1 ? c.trail[c.trail.length - 2] : null;
      let hx = c.vx || c.vy ? c.vx : last ? c.x - last.x : 0, hy = c.vx || c.vy ? c.vy : last ? c.y - last.y : 0;
      if (!hx && !hy) { hx = T.dir0.x; hy = T.dir0.y; }
      const [px, py] = toPx(x, y), L = cell * .95, Wd = cell * .55;
      ctx.save(); ctx.translate(px, py); ctx.rotate(Math.atan2(hy, hx));
      if (c === car && !over) { ctx.strokeStyle = c.color; ctx.globalAlpha = .35 + .25 * Math.sin(now / 200); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, cell * .75, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
      ctx.fillStyle = '#1A1A1A'; [[-.3, -.5], [.25, -.5], [-.3, .5], [.25, .5]].forEach(([wx, wy]) => ctx.fillRect(wx * L - L * .1, wy * Wd - Wd * .12, L * .22, Wd * .24));
      ctx.fillStyle = c.color; rrect(ctx, -L / 2, -Wd / 2, L, Wd, Wd * .35); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(-L * .42, -Wd * .08, L * .84, Wd * .16);
      ctx.fillStyle = '#20283A'; rrect(ctx, L * .02, -Wd * .34, L * .2, Wd * .68, 2); ctx.fill();
      ctx.restore();
    });
    if (anim.puff) {
      const t = (now - anim.puff.t0) / 700;
      if (t > 1) anim.puff = null;
      else { const [x, y] = toPx(anim.puff.x, anim.puff.y); ctx.fillStyle = `rgba(90, 90, 90, ${.5 * (1 - t)})`; for (let i = 0; i < 6; i++) { const a = i * 1.05; ctx.beginPath(); ctx.arc(x + Math.cos(a) * cell * t, y + Math.sin(a) * cell * t, cell * (.25 + t * .3), 0, 7); ctx.fill(); } }
    }
  };

  // Input: the pad, a tap on a point, or the number keys like a number pad.
  el('vrPad').addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.disabled) choose(+b.dataset.k); });
  // Dragging with the mouse or a finger moves the view; a drag is not a tap on a point.
  let drag = null, dragged = false;
  cv.addEventListener('pointerdown', e => { if (!T) return; drag = { x: e.clientX, y: e.clientY, cx: view.cx, cy: view.cy }; dragged = false; try { cv.setPointerCapture(e.pointerId); } catch (err) { /* not supported */ } });
  cv.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    if (!dragged) { dragged = true; view.manual = true; el('vrHome').hidden = false; cv.classList.add('drag'); }
    view.cx = clamp(drag.cx - dx / view.cell, T.box.x0, T.box.x1); view.cy = clamp(drag.cy - dy / view.cell, T.box.y0, T.box.y1);
  });
  const dragEnd = () => { drag = null; cv.classList.remove('drag'); };
  cv.addEventListener('pointerup', dragEnd); cv.addEventListener('pointercancel', dragEnd);
  cv.addEventListener('wheel', e => { if (!T) return; e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
  cv.addEventListener('click', e => {
    if (dragged) { dragged = false; return; }
    const car = active(); if (!car || !car.human || busy || over) return;
    const r = cv.getBoundingClientRect(), [wx, wy] = toWorld(e.clientX - r.left, e.clientY - r.top);
    const o = options(car).filter(o => !o.blocked).sort((a, b) => Math.hypot(a.x - wx, a.y - wy) - Math.hypot(b.x - wx, b.y - wy))[0];
    if (o && Math.hypot(o.x - wx, o.y - wy) < .55) choose(o.k);
  });
  const key = e => { if (/^[1-9]$/.test(e.key)) { e.preventDefault(); choose(+e.key); } };
  addEventListener('keydown', key);
  el('vrFit').onclick = () => { overview = !overview; view.zoom = 0; release(); fitCv(); };
  el('vrHome').onclick = () => { release(); fitCv(); };
  el('vrZin').onclick = () => zoomBy(1.25);
  el('vrZout').onclick = () => zoomBy(1 / 1.25);
  addEventListener('resize', fitCv);
  fitCv(); hud('Start'); raf = requestAnimationFrame(draw);
  menu();
  return () => { cancelAnimationFrame(raf); clearTimeout(pending); removeEventListener('keydown', key); removeEventListener('resize', fitCv); };
}
