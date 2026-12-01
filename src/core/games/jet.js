// ---------------------------------------------------------------------------
// Sky hunter: a small 3D dogfight seen from the cockpit of a jet. The player shoots
// down AI drone jets in growing waves with the cannon and lock-on missiles.
// Drawn with an own flat-shaded renderer on the 2D canvas (no 3D library):
// camera-space transform, near-plane clipping, painter's sort, distance fog.
// World: y is up, the ground is the plane y = 0, units are metres. One ticket = 3 sorties.
// ---------------------------------------------------------------------------

const V3 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]),
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  // Rotates a around the unit axis k by angle t (Rodrigues).
  rot: (a, k, t) => {
    const c = Math.cos(t), s = Math.sin(t), d = (k[0] * a[0] + k[1] * a[1] + k[2] * a[2]) * (1 - c), x = V3.cross(k, a);
    return [a[0] * c + x[0] * s + k[0] * d, a[1] * c + x[1] * s + k[1] * d, a[2] * c + x[2] * s + k[2] * d];
  },
};
const Y_UP = [0, 1, 0];

// A flying body has a position p, the unit vectors f (nose), u (up) and r (right wing) and a speed v.
const Flight = {
  make: (p, f, v) => { const b = { p, f: V3.norm(f), u: Y_UP, r: [1, 0, 0], v }; Flight.level(b, 0); return b; },
  // Rebuilds u and r from f with a bank angle (positive = right wing down).
  level(b, bank) {
    const r0 = Math.abs(b.f[1]) > .97 ? b.r : V3.norm(V3.cross(Y_UP, b.f)), u0 = V3.cross(b.f, r0);
    const c = Math.cos(bank), s = Math.sin(bank);
    b.r = [r0[0] * c - u0[0] * s, r0[1] * c - u0[1] * s, r0[2] * c - u0[2] * s];
    b.u = [u0[0] * c + r0[0] * s, u0[1] * c + r0[1] * s, u0[2] * c + r0[2] * s];
  },
  pitch(b, a) { const c = Math.cos(a), s = Math.sin(a), f = b.f, u = b.u; b.f = V3.add(V3.mul(f, c), V3.mul(u, s)); b.u = V3.sub(V3.mul(u, c), V3.mul(f, s)); },
  roll(b, a) { const c = Math.cos(a), s = Math.sin(a), r = b.r, u = b.u; b.r = V3.sub(V3.mul(r, c), V3.mul(u, s)); b.u = V3.add(V3.mul(u, c), V3.mul(r, s)); },
  yaw(b, a) { b.f = V3.rot(b.f, Y_UP, a); b.u = V3.rot(b.u, Y_UP, a); b.r = V3.rot(b.r, Y_UP, a); },
  ortho(b) { b.f = V3.norm(b.f); b.r = V3.norm(V3.cross(b.u, b.f)); b.u = V3.cross(b.f, b.r); },
  bank: b => Math.atan2(-b.r[1], b.u[1]),
  // Turns the nose towards the unit direction d by at most maxTurn radians.
  turnTo(b, d, maxTurn) {
    const ang = Math.acos(clamp(V3.dot(b.f, d), -1, 1));
    if (ang < 1e-4) return;
    const k = V3.norm(V3.cross(b.f, d));
    b.f = V3.norm(V3.rot(b.f, k, Math.min(ang, maxTurn)));
  },
};

// The drone jet in local coordinates (x right, y up, z forward), about 15 m long; it is drawn twice that size so it stays visible.
const DRONE_SCALE = 2;
const DRONE_MESH = {
  v: [[0, 0, 8], [0, 1.1, 2.5], [-1.2, 0, 0], [1.2, 0, 0], [0, -.9, 0], [0, .2, -7], [-7.5, 0, -3.5], [7.5, 0, -3.5], [-1, 0, -4.5], [1, 0, -4.5],
    [0, 3.4, -7.5], [0, .6, -3.5], [-3.2, 0, -7.6], [3.2, 0, -7.6], [-.8, .1, -5.2], [.8, .1, -5.2]],
  t: [[0, 1, 2, 'eye'], [0, 3, 1, 'eye'], [0, 2, 4, 'body'], [0, 4, 3, 'body'], [2, 1, 5, 'body'], [1, 3, 5, 'body'], [2, 5, 4, 'belly'], [4, 5, 3, 'belly'],
    [2, 6, 8, 'wing'], [3, 9, 7, 'wing'], [11, 10, 5, 'wing'], [14, 12, 5, 'body'], [5, 13, 15, 'body']],
  c: { eye: [40, 44, 70], body: [176, 184, 198], belly: [120, 128, 146], wing: [215, 38, 61] },
};
const JET_LIGHT = V3.norm([.4, 1, .3]);
const JET_FIELDS = [[94, 158, 70], [111, 174, 79], [134, 184, 90], [169, 196, 106], [201, 184, 101], [79, 138, 62], [118, 150, 70]];
const JET_FOG = [158, 190, 214];
const JET_TILE = 600, JET_TILES = 14, JET_CLOUD = 2600;
const jetHash = (a, b, s = 0) => { let h = (a * 73856093) ^ (b * 19349663) ^ (s * 83492791); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const rgbMix = (c, f, k) => `rgb(${c[0] + (f[0] - c[0]) * k | 0},${c[1] + (f[1] - c[1]) * k | 0},${c[2] + (f[2] - c[2]) * k | 0})`;

function jetGame(area, hud) {
  const { cv, ctx, size, dispose } = setupCanvas(area);
  let invert = false;
  try { invert = localStorage.getItem('kla:jet-invert') === '1'; } catch (e) { /* storage unavailable */ }
  let tries = 3, raf = 0, last = 0, g = null, flying = false;
  const keys = new Set(), pointers = new Map();
  const stick = { x: 0, y: 0 };
  let fireHeld = false;

  // ---- game state ---------------------------------------------------------
  const newSortie = () => {
    g = { t: 0, P: Flight.make([0, 1500, 0], [0, 0, 1], 230), hp: 100, missiles: 4, score: 0, kills: 0, wave: 0, waveT: .6,
      enemies: [], bullets: [], missilesOut: [], parts: [], gunCd: 0, gunSide: 1, lock: null, lockT: 0, beepT: 0, hitFlash: 0, banner: '', bannerT: 0, crashed: false };
  };
  const startWave = () => {
    g.wave++; g.hp = Math.min(100, g.hp + (g.wave > 1 ? 25 : 0)); g.missiles = 4;
    const n = Math.min(g.wave, 4), P = g.P;
    for (let i = 0; i < n; i++) {
      const a = Math.atan2(P.f[0], P.f[2]) + (Math.random() - .5) * 2.2, dist = 3000 + Math.random() * 1200;
      const p = [P.p[0] + Math.sin(a) * dist, clamp(P.p[1] + (Math.random() - .3) * 900, 700, 4200), P.p[2] + Math.cos(a) * dist];
      const e = Flight.make(p, V3.sub(P.p, p), 200 + g.wave * 6);
      Object.assign(e, { hp: 5, state: 'attack', stT: 0, fireCd: 2 + Math.random() * 2, burst: 0, bank: 0, turn: Math.min(.55 + g.wave * .1, 1.15), spread: Math.max(.05 - g.wave * .006, .018), alive: true, smokeT: 0, spin: 0 });
      g.enemies.push(e);
    }
    g.banner = `Welle ${g.wave}`; g.bannerT = 2.2;
    Sound.tone(660, .12, 'square', .05); Sound.tone(880, .2, 'square', .05, .14);
  };

  const puff = (p, v, life, r0, r1, kind) => g.parts.push({ p, v, life, max: life, r0, r1, kind });
  const explode = (p, big) => {
    for (let i = 0; i < (big ? 18 : 6); i++) puff(p.slice(), [(Math.random() - .5) * 60, (Math.random() - .3) * 50, (Math.random() - .5) * 60], .7 + Math.random() * .7, big ? 6 : 2, big ? 28 : 8, 'fire');
    for (let i = 0; i < (big ? 10 : 0); i++) puff(p.slice(), [(Math.random() - .5) * 30, 10 + Math.random() * 20, (Math.random() - .5) * 30], 2 + Math.random() * 1.5, 8, 40, 'smoke');
    if (big) { Sound.tone(90, .7, 'sawtooth', .14, 0, 30); Sound.tone(60, .9, 'square', .06, .05, 25); }
  };
  const kill = e => {
    if (!e.alive) return;
    e.alive = false; e.state = 'down'; e.spin = (Math.random() < .5 ? -1 : 1) * (2 + Math.random() * 2);
    g.kills++; g.score += 100 + 25 * (g.wave - 1);
    explode(e.p, true);
    if (g.kills === 5) award('jetace');
  };

  // ---- update -------------------------------------------------------------
  const steerInput = () => {
    let sx = stick.x, sy = stick.y;
    if (keys.has('ArrowLeft') || keys.has('a')) sx = -1;
    if (keys.has('ArrowRight') || keys.has('d')) sx = 1;
    if (keys.has('ArrowUp') || keys.has('w')) sy = 1;
    if (keys.has('ArrowDown') || keys.has('s')) sy = -1;
    return { sx, sy: invert ? -sy : sy, fire: fireHeld || keys.has(' ') };
  };
  const updatePlayer = (dt, inp) => {
    const P = g.P;
    Flight.pitch(P, inp.sy * 1.15 * dt);
    Flight.roll(P, inp.sx * 2.3 * dt);
    // Without stick input the jet rolls back to level, which keeps it easy to fly.
    if (Math.abs(inp.sx) < .15 && P.u[1] > .2) Flight.roll(P, -Flight.bank(P) * 1.1 * dt);
    // A banked jet turns towards the lower wing.
    Flight.yaw(P, -P.r[1] * .6 * dt);
    Flight.ortho(P);
    P.v = clamp(P.v + (-P.f[1] * 70 + (235 - P.v) * .5) * dt, 150, 360);
    P.p = V3.add(P.p, V3.mul(P.f, P.v * dt));
    if (P.p[1] > 6500) P.p[1] = 6500;
    if (P.p[1] < 8) { g.crashed = true; explode(P.p, true); return endSortie(); }
    // cannon
    g.gunCd -= dt;
    if (inp.fire && g.gunCd <= 0) {
      g.gunCd = .085; g.gunSide = -g.gunSide;
      const from = V3.add(V3.add(P.p, V3.mul(P.r, 2.2 * g.gunSide)), V3.mul(P.u, -1.2));
      g.bullets.push({ p: from, prev: from, v: V3.add(V3.mul(P.f, 950), V3.mul(P.f, P.v)), life: 1.6, mine: true });
      if (g.gunSide > 0) Sound.tone(160, .04, 'square', .025, 0, 70);
    }
    // missile lock: the enemy closest to the nose within 11 degrees and 3.2 km
    let best = null, bestDot = Math.cos(11 * Math.PI / 180);
    for (const e of g.enemies) {
      if (!e.alive) continue;
      const d = V3.sub(e.p, P.p), dist = V3.len(d), c = V3.dot(V3.mul(d, 1 / dist), P.f);
      if (dist < 3200 && c > bestDot) { best = e; bestDot = c; }
    }
    if (best && best === g.lock) g.lockT += dt; else { g.lock = best; g.lockT = 0; }
    g.beepT -= dt;
    if (g.lock && g.beepT <= 0) { const locked = g.lockT > .7; Sound.tone(locked ? 1500 : 1000, .05, 'square', .025); g.beepT = locked ? .12 : .3; }
  };
  const fireMissile = () => {
    if (!flying || !g.lock || g.lockT < .7 || g.missiles <= 0) { if (flying) Sound.tone(220, .08, 'square', .03); return; }
    g.missiles--;
    const P = g.P;
    g.missilesOut.push({ ...Flight.make(V3.add(P.p, V3.mul(P.u, -2.5)), P.f, P.v + 80), target: g.lock, life: 8, smokeT: 0 });
    Sound.tone(300, .5, 'sawtooth', .07, 0, 900);
  };
  const updateEnemy = (e, dt) => {
    const P = g.P;
    if (e.state === 'down') {
      e.v = Math.max(120, e.v - 30 * dt);
      e.f = V3.norm(V3.add(e.f, [0, -.6 * dt, 0]));
      e.bank += e.spin * dt; Flight.level(e, e.bank);
      e.p = V3.add(e.p, V3.mul(e.f, e.v * dt));
      e.smokeT -= dt;
      if (e.smokeT <= 0) { e.smokeT = .05; puff(e.p.slice(), [0, 8, 0], 2.2, 5, 22, 'smoke'); }
      if (e.p[1] < 5) { explode([e.p[0], 5, e.p[2]], true); e.gone = true; }
      return;
    }
    const rel = V3.sub(P.p, e.p), dist = V3.len(rel), relN = V3.mul(rel, 1 / dist);
    e.stT -= dt;
    // The drone breaks away when the player sits on its tail.
    if (e.state === 'attack' && dist < 1000 && V3.dot(relN, e.f) < -.6 && Math.random() < dt * .9) {
      e.state = 'evade'; e.stT = 1.8 + Math.random() * 1.4;
      e.evade = V3.norm(V3.add(V3.add(V3.mul(e.r, Math.random() < .5 ? -1 : 1), [0, Math.random() * 1.2 - .4, 0]), V3.mul(e.f, .4)));
    }
    if (e.state === 'evade' && e.stT <= 0) e.state = 'attack';
    let d;
    if (e.state === 'evade') d = e.evade;
    else {
      const lead = clamp(dist / (e.v + 700), 0, 1.4);
      d = V3.norm(V3.sub(V3.add(P.p, V3.mul(P.f, P.v * lead)), e.p));
    }
    if (e.p[1] < 450) d = V3.norm(V3.add(d, [0, 1.6, 0]));
    const lateral = V3.dot(d, e.r);
    Flight.turnTo(e, d, e.turn * dt);
    e.bank += (clamp(lateral * 2.4, -1.25, 1.25) - e.bank) * Math.min(1, dt * 3);
    Flight.level(e, e.bank);
    e.p = V3.add(e.p, V3.mul(e.f, e.v * dt));
    // shooting in short bursts when the player is in front
    e.fireCd -= dt;
    if (e.fireCd <= 0 && dist < 1100 && V3.dot(e.f, relN) > Math.cos(7 * Math.PI / 180)) {
      const s = e.spread, dir = V3.norm(V3.add(relN, [(Math.random() - .5) * s, (Math.random() - .5) * s, (Math.random() - .5) * s]));
      g.bullets.push({ p: e.p.slice(), prev: e.p.slice(), v: V3.add(V3.mul(dir, 760), V3.mul(e.f, e.v * .3)), life: 2, mine: false });
      e.burst++;
      e.fireCd = e.burst % 5 ? .14 : 1.4 + Math.random();
    }
  };
  const segDist = (a, b, c) => {
    const ab = V3.sub(b, a), t = clamp(V3.dot(V3.sub(c, a), ab) / (V3.dot(ab, ab) || 1), 0, 1);
    return V3.len(V3.sub(V3.add(a, V3.mul(ab, t)), c));
  };
  const updateShots = dt => {
    for (const b of g.bullets) {
      b.prev = b.p; b.p = V3.add(b.p, V3.mul(b.v, dt)); b.life -= dt;
      if (b.mine) {
        for (const e of g.enemies) if (e.alive && segDist(b.prev, b.p, e.p) < 16) {
          b.life = 0; e.hp--; puff(e.p.slice(), [0, 0, 0], .25, 2, 6, 'spark'); Sound.tone(700, .03, 'square', .03);
          if (e.hp <= 0) kill(e);
          break;
        }
      } else if (segDist(b.prev, b.p, g.P.p) < 9) {
        b.life = 0; g.hp -= 6; g.hitFlash = .25; Sound.tone(260, .08, 'sawtooth', .06);
        if (g.hp <= 0) { explode(g.P.p, true); return endSortie(); }
      }
      if (b.p[1] < 0) b.life = 0;
    }
    g.bullets = g.bullets.filter(b => b.life > 0);
    for (const m of g.missilesOut) {
      m.life -= dt; m.v = Math.min(680, m.v + 230 * dt);
      if (m.target.alive) Flight.turnTo(m, V3.norm(V3.sub(m.target.p, m.p)), 2.8 * dt);
      m.p = V3.add(m.p, V3.mul(m.f, m.v * dt));
      m.smokeT -= dt; if (m.smokeT <= 0) { m.smokeT = .03; puff(m.p.slice(), [0, 2, 0], 1.1, 1.5, 7, 'smoke'); }
      if (m.target.alive && V3.len(V3.sub(m.target.p, m.p)) < 28) { kill(m.target); m.life = 0; }
      if (m.p[1] < 0) { explode(m.p, false); m.life = 0; }
    }
    g.missilesOut = g.missilesOut.filter(m => m.life > 0);
  };
  const updateParts = dt => {
    for (const q of g.parts) { q.life -= dt; q.p = V3.add(q.p, V3.mul(q.v, dt)); q.v = V3.mul(q.v, 1 - dt * .8); }
    g.parts = g.parts.filter(q => q.life > 0);
  };

  // ---- rendering ----------------------------------------------------------
  const cam = { p: [0, 0, 0], f: [0, 0, 1], u: Y_UP, r: [1, 0, 0], k: 400, cx: 0, cy: 0 };
  const NEAR = 1;
  const toCam = p => { const d = V3.sub(p, cam.p); return [V3.dot(d, cam.r), V3.dot(d, cam.u), V3.dot(d, cam.f)]; };
  const toScreen = c => [cam.cx + c[0] / c[2] * cam.k, cam.cy - c[1] / c[2] * cam.k];
  // Clips a polygon in camera space against the near plane, then projects it.
  const clipProject = pts => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], ia = a[2] >= NEAR, ib = b[2] >= NEAR;
      if (ia) out.push(a);
      if (ia !== ib) { const t = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]); }
    }
    return out.length >= 3 ? out.map(toScreen) : null;
  };
  const fillPoly = (s, color) => { ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.fillStyle = color; ctx.fill(); };

  const drawWorld = () => {
    const { W, H } = size, P = g.P;
    cam.p = V3.add(P.p, V3.mul(P.u, 1.3)); cam.f = P.f; cam.u = P.u; cam.r = P.r;
    cam.k = Math.max(W, H) * .55; cam.cx = W / 2; cam.cy = H * .46;
    // sky: brighter towards the horizon, which follows the bank
    const bank = Flight.bank(P), pitchA = Math.asin(clamp(P.f[1], -1, 1));
    ctx.fillStyle = '#4E8FD0'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(cam.cx, cam.cy); ctx.rotate(-bank);
    const hy = Math.tan(clamp(pitchA, -1.4, 1.4)) * cam.k, R = Math.hypot(W, H);
    const sky = ctx.createLinearGradient(0, hy - H * .7, 0, hy);
    sky.addColorStop(0, '#2F6DB5'); sky.addColorStop(1, `rgb(${JET_FOG})`);
    ctx.fillStyle = sky; ctx.fillRect(-R, hy - R * 2, R * 2, R * 2);
    // below the horizon the hazy far ground, so there is no gap before the ground polygon
    ctx.fillStyle = rgbMix(rgbMixBase, JET_FOG, .35); ctx.fillRect(-R, hy, R * 2, R * 2);
    ctx.restore();
    // ground far away, then field tiles near the jet
    const gx = cam.p[0], gz = cam.p[2], FAR = 60000;
    const base = clipProject([[gx - FAR, 0, gz - FAR], [gx + FAR, 0, gz - FAR], [gx + FAR, 0, gz + FAR], [gx - FAR, 0, gz + FAR]].map(toCam));
    if (base) fillPoly(base, rgbMix(rgbMixBase, rgbMixBase, 0));
    const ti = Math.floor(gx / JET_TILE), tk = Math.floor(gz / JET_TILE), fogEnd = JET_TILES * JET_TILE, tiles = [];
    for (let i = ti - JET_TILES; i <= ti + JET_TILES; i++) for (let k = tk - JET_TILES; k <= tk + JET_TILES; k++) {
      const x0 = i * JET_TILE, z0 = k * JET_TILE, cx = x0 + JET_TILE / 2 - gx, cz = z0 + JET_TILE / 2 - gz, dist = Math.hypot(cx, cz, cam.p[1] * .5);
      if (dist > fogEnd) continue;
      const c = [[x0, 0, z0], [x0 + JET_TILE, 0, z0], [x0 + JET_TILE, 0, z0 + JET_TILE], [x0, 0, z0 + JET_TILE]].map(toCam);
      if (c.every(q => q[2] < NEAR)) continue;
      const h = jetHash(i, k), col = h < .05 ? [62, 127, 184] : JET_FIELDS[Math.floor(h * 997) % JET_FIELDS.length];
      tiles.push({ c, col, dist });
    }
    tiles.sort((a, b) => b.dist - a.dist);
    for (const t of tiles) { const s = clipProject(t.c); if (s) fillPoly(s, rgbMix(t.col, rgbMixBase, clamp((t.dist - 1500) / (fogEnd - 1500), 0, 1))); }
    // objects in the air, sorted far to near
    const items = [];
    const cc = Math.floor(gx / JET_CLOUD), ck = Math.floor(gz / JET_CLOUD);
    for (let i = cc - 6; i <= cc + 6; i++) for (let k = ck - 6; k <= ck + 6; k++) {
      if (jetHash(i, k, 7) > .45) continue;
      const p = [(i + jetHash(i, k, 1)) * JET_CLOUD, 1700 + jetHash(i, k, 2) * 1700, (k + jetHash(i, k, 3)) * JET_CLOUD], c = toCam(p);
      if (c[2] > NEAR && c[2] < 16000) items.push({ z: c[2], kind: 'cloud', c, size: 260 + jetHash(i, k, 4) * 420, seed: i * 31 + k });
    }
    for (const e of g.enemies) {
      if (e.gone) continue;
      for (const tr of DRONE_MESH.t) {
        const w = tr.slice(0, 3).map(n => { const v = V3.mul(DRONE_MESH.v[n], DRONE_SCALE); return V3.add(e.p, V3.add(V3.add(V3.mul(e.r, v[0]), V3.mul(e.u, v[1])), V3.mul(e.f, v[2]))); });
        const c = w.map(toCam), z = (c[0][2] + c[1][2] + c[2][2]) / 3;
        if (z < NEAR || z > 14000) continue;
        const n = V3.norm(V3.cross(V3.sub(w[1], w[0]), V3.sub(w[2], w[0]))), shade = .5 + .5 * Math.abs(V3.dot(n, JET_LIGHT));
        const col = DRONE_MESH.c[tr[3]].map(x => x * shade * (e.alive ? 1 : .55));
        items.push({ z, kind: 'tri', c, color: rgbMix(col, JET_FOG, clamp(z / 14000, 0, 1) * .7) });
      }
    }
    for (const m of g.missilesOut) { const c = toCam(m.p); if (c[2] > NEAR) items.push({ z: c[2], kind: 'flare', c, r: 2.2 }); }
    // Puffs right in front of the camera (the own missile's smoke) would cover the view.
    for (const q of g.parts) { const c = toCam(q.p); if (c[2] > 25) items.push({ z: c[2], kind: 'part', c, q }); }
    items.sort((a, b) => b.z - a.z);
    for (const it of items) {
      if (it.kind === 'tri') { const s = clipProject(it.c); if (s) fillPoly(s, it.color); }
      else if (it.kind === 'cloud') {
        const [x, y] = toScreen(it.c), r = it.size / it.c[2] * cam.k, a = clamp((16000 - it.c[2]) / 5000, 0, 1) * .85;
        if (r < 1.5 || x < -r * 3 || x > W + r * 3 || y < -r * 2 || y > H + r * 2) continue;
        ctx.globalAlpha = a; ctx.fillStyle = '#fff';
        for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(x + (j - 1.5) * r * .55, y + (j % 2 ? -r * .22 : r * .08), r * (j % 3 ? .6 : .75), 0, Math.PI * 2); ctx.fill(); }
        ctx.globalAlpha = 1;
      } else if (it.kind === 'flare') {
        const [x, y] = toScreen(it.c), r = clamp(it.r / it.c[2] * cam.k, 2, 7);
        ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.arc(x, y, r * 1.6, 0, Math.PI * 2); ctx.fill();
      } else {
        const q = it.q, k = 1 - q.life / q.max, [x, y] = toScreen(it.c), r = Math.max(1, (q.r0 + (q.r1 - q.r0) * k) / it.c[2] * cam.k);
        ctx.globalAlpha = (1 - k) * (q.kind === 'smoke' ? .55 : .95);
        ctx.fillStyle = q.kind === 'smoke' ? '#5B6270' : q.kind === 'spark' ? '#FFE08A' : k < .3 ? '#FFE08A' : k < .6 ? '#FF8A1F' : '#C0392B';
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      }
    }
    // tracers
    ctx.lineCap = 'round';
    for (const b of g.bullets) {
      const a = toCam(b.p), c = toCam(V3.sub(b.p, V3.mul(b.v, .025)));
      if (a[2] < NEAR || c[2] < NEAR) continue;
      const s1 = toScreen(a), s2 = toScreen(c);
      ctx.strokeStyle = b.mine ? '#FFE08A' : '#FF5A5A'; ctx.lineWidth = Math.max(1.5, 3 * cam.k / a[2]);
      ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke();
    }
  };
  const rgbMixBase = rgbMix(JET_FIELDS[1], JET_FOG, .62).match(/\d+/g).map(Number);

  // ---- cockpit, HUD and touch controls -------------------------------------
  const HUD_C = '#7CFF9A';
  const controls = () => {
    const { W, H } = size, r = clamp(Math.min(W, H) * .11, 34, 56);
    // On a narrow portrait screen the missile button sits above the fire button, clear of the radar.
    const missile = W < 560 ? { x: W - r * 1.5, y: H - r * 3.9, r: r * .78 } : { x: W - r * 3.6, y: H - r * 1.1, r: r * .78 };
    return { fire: { x: W - r * 1.5, y: H - r * 1.5, r }, missile, dash: H - clamp(H * .14, 54, 96) };
  };
  const drawCockpit = () => {
    const { W, H } = size, C = controls(), P = g.P;
    // canopy frame
    ctx.fillStyle = '#151A24';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * .1, 0); ctx.lineTo(0, H * .35); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W * .9, 0); ctx.lineTo(W, H * .35); ctx.closePath(); ctx.fill();
    ctx.fillRect(0, 0, W, 6);
    // dashboard with a hump in the middle for the radar
    const dy = C.dash, hw = Math.min(W * .2, 120);
    ctx.fillStyle = '#1C2230';
    ctx.beginPath(); ctx.moveTo(0, dy + 12); ctx.lineTo(W / 2 - hw - 30, dy + 12); ctx.quadraticCurveTo(W / 2 - hw, dy - 22, W / 2, dy - 26);
    ctx.quadraticCurveTo(W / 2 + hw, dy - 22, W / 2 + hw + 30, dy + 12); ctx.lineTo(W, dy + 12); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2E3648'; ctx.lineWidth = 2; ctx.stroke();
    // radar: enemies top-down, nose up
    const rr = clamp((H - dy) * .55, 24, 46), rx = W / 2, ry = dy + (H - dy) * .38, RANGE = 5000;
    ctx.fillStyle = '#0B1A12'; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(124,255,154,.5)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.arc(rx, ry, rr / 2, 0, Math.PI * 2); ctx.stroke();
    const fl = Math.hypot(P.f[0], P.f[2]) || 1, fx = P.f[0] / fl, fz = P.f[2] / fl;
    for (const e of g.enemies) {
      if (!e.alive) continue;
      // Enemies beyond the range sit on the rim.
      const dx = e.p[0] - P.p[0], dz = e.p[2] - P.p[2], ex = dx * fz - dz * fx, ez = dx * fx + dz * fz, dd = Math.hypot(ex, ez) || 1, s = Math.min(dd, RANGE) / dd / RANGE * rr;
      ctx.fillStyle = '#FF5A5A'; ctx.beginPath(); ctx.arc(rx + ex * s, ry - ez * s, 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = HUD_C; ctx.beginPath(); ctx.moveTo(rx, ry - 4); ctx.lineTo(rx + 3, ry + 3); ctx.lineTo(rx - 3, ry + 3); ctx.fill();
    // hull and missiles on the left side of the dash
    ctx.font = '700 12px "Atkinson Hyperlegible", system-ui, sans-serif'; ctx.textAlign = 'left';
    const lx = 12, ly = dy + 26, bw = Math.min(110, W * .22);
    ctx.fillStyle = '#9DAED2'; ctx.fillText('HÜLLE', lx, ly - 4);
    ctx.fillStyle = '#2E3648'; ctx.fillRect(lx, ly, bw, 9);
    ctx.fillStyle = g.hp > 50 ? '#7CF29A' : g.hp > 25 ? '#FFC21A' : '#FF5A5A'; ctx.fillRect(lx, ly, bw * Math.max(0, g.hp) / 100, 9);
    ctx.fillStyle = '#9DAED2'; ctx.fillText(`RAKETEN ${g.missiles}`, lx, ly + 24);
  };
  const drawHud = () => {
    const { W, H } = size, P = g.P, C = controls();
    ctx.save();
    ctx.strokeStyle = HUD_C; ctx.fillStyle = HUD_C; ctx.lineWidth = 1.6; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 3;
    ctx.font = '700 13px "Atkinson Hyperlegible", system-ui, sans-serif';
    // pitch ladder around the gun cross
    const bank = Flight.bank(P), pitchA = Math.asin(clamp(P.f[1], -1, 1));
    ctx.save(); ctx.translate(cam.cx, cam.cy); ctx.rotate(-bank);
    for (let a = -60; a <= 60; a += 10) {
      const y = Math.tan(pitchA - a * Math.PI / 180) * cam.k;
      if (Math.abs(pitchA - a * Math.PI / 180) > .5) continue;
      const w = a === 0 ? 120 : 46;
      ctx.setLineDash(a < 0 ? [6, 5] : []);
      ctx.beginPath(); ctx.moveTo(-w - 30, y); ctx.lineTo(-30, y); ctx.moveTo(30, y); ctx.lineTo(w + 30, y); ctx.stroke();
      if (a) { ctx.textAlign = 'left'; ctx.fillText(Math.abs(a), w + 36, y + 4); }
    }
    ctx.setLineDash([]); ctx.restore();
    // gun cross
    const gx = cam.cx, gy = cam.cy;
    ctx.beginPath(); ctx.arc(gx, gy, 14, 0, Math.PI * 2); ctx.moveTo(gx - 26, gy); ctx.lineTo(gx - 8, gy); ctx.moveTo(gx + 8, gy); ctx.lineTo(gx + 26, gy); ctx.moveTo(gx, gy - 26); ctx.lineTo(gx, gy - 8); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx, gy, 1.8, 0, Math.PI * 2); ctx.fill();
    // speed, altitude, heading
    // clear of the canopy struts, which reach W * .1 at the top and end at H * .35
    const sx = W * .1 * (1 - .2 / .35) + 12;
    ctx.textAlign = 'left'; ctx.fillText(`${Math.round(P.v * 3.6)} km/h`, sx, H * .2);
    ctx.textAlign = 'right'; ctx.fillText(`${Math.round(P.p[1])} m`, W - sx, H * .2);
    if (P.p[1] < 350) { ctx.fillStyle = '#FF5A5A'; ctx.textAlign = 'center'; ctx.font = '800 18px "Atkinson Hyperlegible", system-ui, sans-serif'; ctx.fillText('ZU TIEF! HOCHZIEHEN!', W / 2, H * .24); ctx.fillStyle = HUD_C; ctx.font = '700 13px "Atkinson Hyperlegible", system-ui, sans-serif'; }
    const hdg = (Math.atan2(P.f[0], P.f[2]) * 180 / Math.PI + 360) % 360;
    ctx.textAlign = 'center'; ctx.fillText(`Kurs ${String(Math.round(hdg) % 360).padStart(3, '0')}°`, W / 2, 26);
    ctx.fillText(`Welle ${g.wave} · ${g.kills} Treffer`, W / 2, 44);
    // target boxes, lead marker and arrows to enemies off screen
    for (const e of g.enemies) {
      if (!e.alive) continue;
      const c = toCam(e.p), dist = V3.len(V3.sub(e.p, P.p)), locked = e === g.lock && g.lockT > .7, locking = e === g.lock;
      const on = c[2] > NEAR && Math.abs(c[0] / c[2] * cam.k) < W / 2 - 10 && Math.abs(c[1] / c[2] * cam.k) < H / 2 - 10;
      if (on) {
        const [x, y] = toScreen(c), s = clamp(400 / c[2] * cam.k * .05, 12, 40);
        ctx.strokeStyle = locked ? '#FF5A5A' : HUD_C; ctx.lineWidth = locked ? 2.6 : 1.6;
        ctx.strokeRect(x - s, y - s, s * 2, s * 2);
        if (locking && !locked) { ctx.beginPath(); ctx.arc(x, y, s * (1.8 - g.lockT), 0, Math.PI * 2); ctx.stroke(); }
        ctx.fillStyle = locked ? '#FF5A5A' : HUD_C; ctx.textAlign = 'center';
        ctx.fillText(locked ? 'LOCK' : `${(dist / 1000).toFixed(1)} km`, x, y + s + 15);
        // lead marker: where to aim the cannon
        if (dist < 1500) {
          const t = dist / (950 + P.v), lp = toCam(V3.add(e.p, V3.mul(e.f, e.v * t)));
          if (lp[2] > NEAR) { const [lx, ly] = toScreen(lp); ctx.strokeStyle = HUD_C; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(lx, ly, 6, 0, Math.PI * 2); ctx.stroke(); }
        }
      } else {
        let ax = c[0], ay = c[1];
        if (c[2] < 0 && Math.hypot(ax, ay) < 1) ay = -1;
        const ang = Math.atan2(-ay, ax), ex = W / 2 - 34, ey = H * .32;
        const x = cam.cx + Math.cos(ang) * ex, y = cam.cy + Math.sin(ang) * ey;
        ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = '#FF5A5A';
        ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-6, -9); ctx.lineTo(-6, 9); ctx.closePath(); ctx.fill(); ctx.restore();
      }
    }
    ctx.restore();
    if (g.bannerT > 0) {
      ctx.globalAlpha = Math.min(1, g.bannerT); ctx.fillStyle = '#FFC21A'; ctx.textAlign = 'center';
      ctx.font = '800 34px "Atkinson Hyperlegible", system-ui, sans-serif'; ctx.fillText(g.banner, W / 2, H * .34); ctx.globalAlpha = 1;
    }
    if (g.hitFlash > 0) { ctx.fillStyle = `rgba(255,40,40,${g.hitFlash})`; ctx.fillRect(0, 0, W, H); }
    // touch controls
    const btn = (b, label, sub, on, active) => {
      ctx.globalAlpha = active ? .95 : .45;
      ctx.fillStyle = on ? '#FF5A5A' : 'rgba(255,255,255,.16)'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = `800 ${Math.round(b.r * .3)}px "Atkinson Hyperlegible", system-ui, sans-serif`;
      ctx.fillText(label, b.x, b.y + (sub ? -1 : b.r * .1)); if (sub) { ctx.font = `700 ${Math.round(b.r * .26)}px system-ui, sans-serif`; ctx.fillText(sub, b.x, b.y + b.r * .36); }
      ctx.globalAlpha = 1;
    };
    btn(C.fire, 'FEUER', '', fireHeld || keys.has(' '), true);
    btn(C.missile, 'RAKETE', `${g.missiles} · R`, false, g.lock && g.lockT > .7 && g.missiles > 0);
    for (const pt of pointers.values()) if (pt.role === 'stick') {
      ctx.globalAlpha = .5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(pt.x0, pt.y0, 56, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(pt.x0 + stick.x * 56, pt.y0 - stick.y * 56, 22, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    }
  };

  // ---- loop and input -----------------------------------------------------
  const loop = now => {
    const dt = clamp((now - last) / 1000 || 0, 0, .033); last = now;
    if (g) {
      if (flying) {
        g.t += dt; g.hitFlash = Math.max(0, g.hitFlash - dt); g.bannerT -= dt;
        updatePlayer(dt, steerInput());
        if (flying) {
          for (const e of g.enemies) updateEnemy(e, dt);
          g.enemies = g.enemies.filter(e => !e.gone);
          updateShots(dt);
          if (flying && !g.enemies.some(e => e.alive)) { g.waveT -= dt; if (g.waveT <= 0) { if (g.wave) g.score += 50 * g.wave; startWave(); g.waveT = 3; } }
        }
      }
      updateParts(dt);
      drawWorld(); drawCockpit(); if (flying) drawHud();
      hud(`${g.score} Punkte`);
    }
    raf = requestAnimationFrame(loop);
  };
  const endSortie = () => {
    flying = false; fireHeld = false; pointers.clear(); stick.x = stick.y = 0; Sound.stopRoar();
    const isNew = recordGame('jet', g.score);
    tries--;
    setTimeout(() => {
      if (!area.isConnected) return;
      overlay(area, `<p class="hand" style="color:#FFC21A">${isNew && g.score ? 'Neuer Rekord!' : g.crashed ? 'Bodenkontakt!' : 'Abgeschossen!'}</p><h2>${g.score} Punkte</h2>
        <p>${g.kills} ${g.kills === 1 ? 'Drohne' : 'Drohnen'} abgeschossen${g.wave ? `, bis Welle ${g.wave} gekommen` : ''} · Rekord: ${state.games.jet || 0}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">${tries > 0 ? `<button class="btn go" id="jAgain">Nochmal starten (${tries} übrig)</button>` : ''}<button class="btn" id="jBack">Zurück</button></div>
        ${tries <= 0 ? '<p>Für weitere Flüge brauchst du ein neues Ticket.</p>' : ''}`);
      if (isNew && g.score) Confetti.burst(100);
      const again = $('#jAgain'); if (again) again.onclick = start;
      $('#jBack').onclick = () => { closeGame(); render(); };
    }, 900);
  };
  const start = () => { hideOverlay(area); newSortie(); flying = true; last = performance.now(); Sound.setRoar(.018); };

  const intro = () => {
    overlay(area, `<p class="hand" style="color:#FFC21A">Ab ins Cockpit!</p><h2>Himmelsjäger</h2>
      <p>KI-Drohnen greifen an. Hol sie mit der Bordkanone und mit Raketen vom Himmel, bevor sie dich erwischen, und flieg nicht zu tief. Jede Welle bringt mehr und schlauere Drohnen.</p>
      <p style="text-align:left;max-width:440px;margin:12px auto"><b>Handy</b> (am besten quer halten): links auf den Bildschirm drücken und ziehen zum Steuern, <b>FEUER</b> gedrückt halten für die Kanone, <b>RAKETE</b>, sobald das Ziel rot eingerahmt ist und LOCK zeigt.<br>
      <b>Tastatur:</b> Pfeiltasten oder WASD steuern, Leertaste schießt, R feuert eine Rakete.<br>
      <b>Tipp:</b> Der kleine Kreis vor dem Ziel zeigt, wohin du zielen musst.</p>
      <p><button class="btn small" id="jInv" type="button"></button></p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px"><button class="btn go" id="jGo">Starten (${tries} Flüge)</button><button class="btn" id="jBack">Zurück</button></div>`);
    const inv = $('#jInv');
    const label = () => { inv.textContent = invert ? 'Steuerung: nach unten ziehen = Nase hoch (wie im echten Jet)' : 'Steuerung: nach oben ziehen = Nase hoch'; };
    label();
    inv.onclick = () => { invert = !invert; try { localStorage.setItem('kla:jet-invert', invert ? '1' : '0'); } catch (e) { /* storage unavailable */ } label(); Sound.click(); };
    $('#jGo').onclick = start;
    $('#jBack').onclick = () => { closeGame(); render(); };
  };

  const inside = (b, x, y) => Math.hypot(x - b.x, y - b.y) < b.r * 1.15;
  const local = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const down = e => {
    if (!flying) return;
    e.preventDefault();
    const [x, y] = local(e), C = controls();
    if (inside(C.fire, x, y)) { pointers.set(e.pointerId, { role: 'fire' }); fireHeld = true; }
    else if (inside(C.missile, x, y)) { pointers.set(e.pointerId, { role: 'missile' }); fireMissile(); }
    else if (![...pointers.values()].some(p => p.role === 'stick')) pointers.set(e.pointerId, { role: 'stick', x0: x, y0: y });
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* not capturable */ }
  };
  const move = e => {
    const pt = pointers.get(e.pointerId); if (!pt || pt.role !== 'stick') return;
    const [x, y] = local(e);
    stick.x = clamp((x - pt.x0) / 56, -1, 1); stick.y = clamp((pt.y0 - y) / 56, -1, 1);
  };
  const up = e => {
    const pt = pointers.get(e.pointerId); if (!pt) return;
    pointers.delete(e.pointerId);
    if (pt.role === 'stick') stick.x = stick.y = 0;
    if (pt.role === 'fire') fireHeld = [...pointers.values()].some(p => p.role === 'fire');
  };
  const keyDown = e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(k)) e.preventDefault();
    if (k === 'r' && !keys.has('r')) fireMissile();
    keys.add(k);
  };
  const keyUp = e => keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key);
  cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move);
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  addEventListener('keydown', keyDown); addEventListener('keyup', keyUp);

  newSortie(); intro();
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf); Sound.stopRoar(); dispose();
    removeEventListener('keydown', keyDown); removeEventListener('keyup', keyUp);
  };
}
