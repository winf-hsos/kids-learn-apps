// Tracing digits and capital letters with a finger (Kita shell, modules/kita.js).
//
// Each glyph is a list of strokes in the order and direction children learn them, as SVG
// path data in a box 100 high (digits 60 wide, letters 80 wide). A glowing dot first shows
// the way; then the child drags along the grey track from the green start dot, and the
// track fills with color as far as the finger has followed it. Leaving the track does not
// undo anything, so small hands cannot fail, they only have to get to the end.

const GLYPHS = {
  0: ['M30 4 C 4 4, 4 96, 30 96 C 56 96, 56 4, 30 4'],
  1: ['M14 26 L36 4 L36 96'],
  2: ['M8 26 C 10 -2, 56 0, 50 32 C 46 52, 22 72, 8 96 L 54 96'],
  3: ['M10 14 C 24 -4, 58 4, 48 30 C 44 42, 34 46, 24 47 C 64 46, 62 104, 28 96 C 18 94, 12 90, 8 84'],
  4: ['M38 4 L6 66 L56 66', 'M42 34 L42 96'],
  5: ['M16 4 L13 46 C 30 34, 58 42, 54 68 C 50 100, 14 100, 8 86', 'M16 4 L52 4'],
  6: ['M48 8 C 34 -4, 8 14, 8 58 C 8 100, 54 100, 52 66 C 50 38, 12 40, 9 62'],
  7: ['M8 4 L54 4 L22 96'],
  8: ['M50 22 C 50 2, 10 2, 10 24 C 10 46, 52 50, 52 74 C 52 100, 8 100, 8 74 C 8 50, 50 46, 50 22'],
  9: ['M52 30 C 52 4, 8 4, 8 30 C 8 56, 52 56, 52 30 L 48 96'],
  A: ['M40 4 L8 96', 'M40 4 L72 96', 'M20 62 L60 62'],
  B: ['M14 4 L14 96', 'M14 4 L44 4 C 70 4, 70 48, 44 48 L14 48', 'M14 48 L50 48 C 78 48, 78 96, 50 96 L14 96'],
  C: ['M68 20 C 56 0, 10 0, 10 50 C 10 100, 56 100, 68 80'],
  D: ['M14 4 L14 96', 'M14 4 L36 4 C 80 4, 80 96, 36 96 L14 96'],
  E: ['M16 4 L16 96', 'M16 4 L64 4', 'M16 50 L56 50', 'M16 96 L64 96'],
  F: ['M16 4 L16 96', 'M16 4 L64 4', 'M16 50 L56 50'],
  G: ['M68 20 C 56 0, 10 0, 10 50 C 10 100, 62 100, 68 72 L68 56 L44 56'],
  H: ['M14 4 L14 96', 'M66 4 L66 96', 'M14 50 L66 50'],
  I: ['M40 4 L40 96'],
  J: ['M56 4 L56 70 C 56 100, 16 100, 12 76'],
  K: ['M16 4 L16 96', 'M64 4 L16 58', 'M30 44 L68 96'],
  L: ['M18 4 L18 96 L64 96'],
  M: ['M8 96 L8 4 L40 62 L72 4 L72 96'],
  N: ['M14 96 L14 4 L66 96 L66 4'],
  O: ['M40 4 C 2 4, 2 96, 40 96 C 78 96, 78 4, 40 4'],
  P: ['M16 4 L16 96', 'M16 4 L42 4 C 72 4, 72 52, 42 52 L16 52'],
  Q: ['M40 4 C 2 4, 2 96, 40 96 C 78 96, 78 4, 40 4', 'M48 70 L74 98'],
  R: ['M16 4 L16 96', 'M16 4 L42 4 C 72 4, 72 52, 42 52 L16 52', 'M40 52 L68 96'],
  S: ['M66 18 C 56 0, 14 2, 16 26 C 18 48, 66 46, 66 72 C 66 100, 18 100, 10 80'],
  T: ['M8 4 L72 4', 'M40 4 L40 96'],
  U: ['M14 4 L14 64 C 14 100, 66 100, 66 64 L66 4'],
  V: ['M8 4 L40 96 L72 4'],
  W: ['M4 4 L22 96 L40 28 L58 96 L76 4'],
  X: ['M10 4 L70 96', 'M70 4 L10 96'],
  Y: ['M10 4 L40 50', 'M70 4 L40 50 L40 96'],
  Z: ['M10 4 L70 4 L10 96 L70 96'],
};
const glyphWidth = g => /\d/.test(g) ? 60 : 80;
const glyphSay = g => /\d/.test(g) ? 'trace-n' + g : 'trace-L' + g;

KITA_TASKS.trace = (lv, run) => {
  if (!run.order) run.order = lv.ordered ? lv.glyphs.slice() : shuffle(lv.glyphs);
  const g = run.order[run.i % run.order.length];
  const task = { id: 't' + g + run.i, label: `Nachspuren: ${g}`, say: glyphSay(g) };
  task.mount = (el, done) => kTrace(el, g, done, task);
  return task;
};

function kTrace(el, g, done, task) {
  const w = glyphWidth(g), R = 14, STEP = 1.5, WIN = 24;
  el.innerHTML = `<div class="ktrace"><svg viewBox="-16 -16 ${w + 32} 132" id="kTraceSvg">
    <defs><linearGradient id="kInk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F27AB0"/><stop offset=".5" stop-color="#B99CFF"/><stop offset="1" stop-color="#6EC6FF"/></linearGradient></defs>
    ${GLYPHS[g].map((d, i) => `<path class="kg-guide" d="${d}"/><path class="kg-mid" d="${d}"/><path class="kg-ink" data-s="${i}" d="${d}"/>`).join('')}
    <g id="kStart"><circle r="7.5" class="kg-start"/><path id="kArrow" d="M-3 -4 L4 0 L-3 4" class="kg-arrow"/></g>
    <circle id="kDust" r="5" class="kg-dust" opacity="0"/>
  </svg></div>`;
  const svg = $('#kTraceSvg', el);
  const inks = $$('.kg-ink', el);
  const strokes = inks.map(p => {
    const L = p.getTotalLength(), pts = [];
    for (let s = 0; s <= L; s += STEP) pts.push(p.getPointAtLength(s));
    pts.push(p.getPointAtLength(L));
    p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
    return { p, L, pts, idx: 0 };
  });
  let cur = 0, tracking = false, finished = false, demoRaf = 0;
  const start = $('#kStart', el), arrow = $('#kArrow', el), dust = $('#kDust', el);

  function placeStart() {
    const s = strokes[cur], a = s.pts[0], b = s.pts[Math.min(6, s.pts.length - 1)];
    const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    start.setAttribute('transform', `translate(${a.x} ${a.y})`);
    arrow.setAttribute('transform', `rotate(${ang}) translate(13 0)`);
  }
  function show(s) { s.p.style.strokeDashoffset = Math.max(0, s.L - s.idx * STEP); }

  // The fairy dust runs along all strokes once.
  function demo() {
    cancelAnimationFrame(demoRaf);
    const total = strokes.reduce((a, s) => a + s.L, 0), dur = Math.min(4200, total * 14), t0 = performance.now();
    dust.setAttribute('opacity', '1');
    const tick = now => {
      let d = (now - t0) / dur * total;
      if (d >= total) { dust.setAttribute('opacity', '0'); return; }
      let i = 0; while (i < strokes.length - 1 && d > strokes[i].L) { d -= strokes[i].L; i++; }
      const pt = strokes[i].p.getPointAtLength(Math.min(d, strokes[i].L));
      dust.setAttribute('cx', pt.x); dust.setAttribute('cy', pt.y);
      demoRaf = requestAnimationFrame(tick);
    };
    demoRaf = requestAnimationFrame(tick);
  }
  task.onRepeat = demo;

  function toSvg(e) {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }
  function follow(e) {
    if (finished) return;
    const q = toSvg(e), s = strokes[cur];
    let best = s.idx;
    const end = Math.min(s.pts.length - 1, s.idx + Math.round(WIN / STEP));
    for (let j = s.idx; j <= end; j++) {
      const p = s.pts[j];
      if ((p.x - q.x) ** 2 + (p.y - q.y) ** 2 < R * R) best = j;
    }
    if (best <= s.idx) return;
    s.idx = best; show(s);
    if (s.idx >= s.pts.length - 3) {
      s.idx = s.pts.length; show(s); kSound.pop();
      cur++;
      if (cur >= strokes.length) return finish();
      placeStart();
    }
  }
  function finish() {
    finished = true; tracking = false;
    start.style.display = 'none';
    kSound.chime(); kSparkleAt(svg); svg.classList.add('done');
    Voice.say(kPraise()).then(() => done(true));
  }
  svg.addEventListener('pointerdown', e => { e.preventDefault(); cancelAnimationFrame(demoRaf); dust.setAttribute('opacity', '0'); tracking = true; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* old browsers */ } follow(e); });
  svg.addEventListener('pointermove', e => { if (tracking) follow(e); });
  const stop = () => { tracking = false; };
  svg.addEventListener('pointerup', stop); svg.addEventListener('pointercancel', stop);
  placeStart();
  setTimeout(demo, 500);
  return () => cancelAnimationFrame(demoRaf);
}
