// Task kinds of the Kita shell (modules/kita.js) for numbers, adding, letters and patterns.
//
// Each kind builds one task of a round from its level's parameters; the voice keys it uses
// must be in the app's VOICE: n<k> (number words), is-n<k>, where-n<k>, amount-<k>, next-<k>,
// count-<object>, count-along, sum-a-b / join-a-b / plus-a-b, pattern, pattern-gap, connect,
// shape-<id>, and for letters is-L<X>, where-L<X>, intro-L<X>, start-L<X> and w-<word>.

const kDigit = (v, cls = '') => `<span class="kdigit ${cls}">${v}</span>`;
const kRange = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const kRand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
// A number from a..b that this round has not asked yet, while there are such numbers.
function kFresh(run, a, b) {
  run.nums = run.nums || new Set();
  const free = kRange(a, b).filter(v => !run.nums.has(v));
  const v = free.length ? pick(free) : kRand(a, b);
  run.nums.add(v);
  return v;
}
const kObject = () => { const k = pick(Object.keys(APP.objects)); return { key: k, e: APP.objects[k].e }; };
const kCountAlong = n => ['count-along', ...kRange(1, n).map(i => 'n' + i)];
// Up to five in a row, like the five-frame used in Kita and school.
// e = 'dot' draws plain dots instead of a picture.
const kDots = (v, e) => `<span class="kdots">${kRange(1, v).map(() => e === 'dot' ? '<i class="c"></i>' : `<i>${e}</i>`).join('')}</span>`;
const kNumOpt = (v, answer) => ({ html: kDigit(v), ok: v === answer, say: 'is-n' + v, label: String(v) });
// Distinct numbers for recognising digits: any from the range, not only neighbours.
function kPickNumbers(answer, lo, hi, count = 3) {
  return shuffle([answer, ...shuffle(kRange(lo, hi).filter(v => v !== answer)).slice(0, count - 1)]);
}

Object.assign(KITA_TASKS, {
  // How many? Tap the things to count them aloud, then tap the number.
  count(lv, run) {
    const n = kFresh(run, lv.min || 1, lv.max), o = kObject();
    return {
      id: o.key + n, label: `Zählen: ${n} × ${o.e}`,
      say: 'count-' + o.key, scene: kCountable(Array(n).fill(o.e), n > 6 ? 'many' : ''),
      bind: kBindCounting,
      options: kNumberOptions(n, 1, Math.max(lv.max, 3)).map(v => kNumOpt(v, n)),
      right: 'n' + n, solve: kCountAlong(n),
    };
  },
  // Where is the 4? Recognise the digit.
  find(lv, run) {
    const k = kFresh(run, lv.min ?? 1, lv.max);
    return {
      id: 'f' + k, label: `Zahl finden: ${k}`, say: 'where-n' + k, scene: '', optClass: 'tall',
      options: kPickNumbers(k, lv.min ?? 1, lv.max).map(v => kNumOpt(v, k)),
      solve: 'is-n' + k,
    };
  },
  // Which picture has as many things as the number says?
  amount(lv, run) {
    const k = kFresh(run, lv.min || 1, lv.max), e = APP.amountSymbol || '⭐';
    return {
      id: 'a' + k, label: `Menge zur Zahl ${k}`, say: 'amount-' + k, scene: kDigit(k, 'huge'), optClass: 'cards',
      options: kNumberOptions(k, 1, Math.max(lv.max, 3)).map(v => ({ html: kDots(v, e), ok: v === k, say: 'n' + v, label: String(v) })),
      solve: ['amount-' + k, ...kCountAlong(k)],
    };
  },
  // What comes after 4?
  next(lv, run) {
    const k = kFresh(run, lv.min ?? 1, lv.max - 1);
    const row = kRange(Math.max(0, k - 2), k);
    return {
      id: 'x' + k, label: `Was kommt nach ${k}?`, say: 'next-' + k,
      scene: `<div class="krow">${row.map(v => kDigit(v)).join('')}<span class="kdigit q">?</span></div>`,
      options: kNumberOptions(k + 1, 0, lv.max).map(v => kNumOpt(v, k + 1)),
      right: 'n' + (k + 1), solve: [...row, k + 1].map(v => 'n' + v),
    };
  },
  // Adding with pictures: two groups, things that come along, or the written sum.
  sum(lv) {
    const total = kRand(lv.min || 2, lv.max), a = kRand(1, total - 1), b = total - a;
    const o = kObject(), mode = lv.mode || 'groups';
    const key = { groups: 'sum', join: 'join', plus: 'plus' }[mode] + `-${a}-${b}`;
    let scene;
    if (mode === 'plus') {
      const col = v => `<span class="kcol">${kDigit(v)}${kDots(v, 'dot')}</span>`;
      scene = `<div class="keq">${col(a)}<span class="kop">+</span>${col(b)}<span class="kop">=</span><span class="kcol"><span class="kdigit q">?</span></span></div>`;
    } else if (mode === 'join') {
      scene = `<div class="kjoin"><div class="kincoming">${kCountable(Array(b).fill(o.e))}</div><div class="kbasket">${kCountable(Array(a).fill(o.e))}</div></div>`;
    } else {
      scene = `<div class="kgroups"><div class="kbox">${kCountable(Array(a).fill(o.e))}</div><span class="kop">+</span><div class="kbox">${kCountable(Array(b).fill(o.e))}</div></div>`;
    }
    return {
      id: `${mode}${a}-${b}`, label: `${a} + ${b}`, say: key, scene, sceneClass: 'sum',
      bind: el => {
        kBindCounting(el);
        // The second group flies into the basket while the voice tells it.
        if (mode === 'join') setTimeout(() => {
          const inc = $('.kincoming', el), dest = $('.kbasket .kobjs', el);
          if (!inc || !dest) return;
          $$('.kobj', inc).forEach((o, i) => setTimeout(() => { dest.appendChild(o); o.classList.add('popin'); kSound.pop(); }, i * 220));
          setTimeout(() => inc.remove(), b * 220 + 60);
        }, 2000);
      },
      options: kNumberOptions(total, 1, Math.max(lv.max, 4)).map(v => kNumOpt(v, total)),
      right: 'n' + total, solve: kCountAlong(total),
    };
  },
  // Patterns: what comes next in the chain, or which one is missing?
  pattern(lv) {
    const type = pick(lv.types || ['AB']);
    const syms = shuffle(APP.patternSymbols || ['🌸', '⭐', '🦋', '🍓', '💎', '🌙', '🍄', '💗']);
    const unit = [...type].map(ch => syms[ch.charCodeAt(0) - 65]);
    // One row only: a wrapped chain would put the gap on a line of its own.
    const len = unit.length > 2 ? 8 : 7;
    const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
    const gapAt = lv.gap ? kRand(unit.length, len - 2) : len - 1;
    const answer = seq[gapAt];
    const others = [...new Set(unit.filter(s => s !== answer))];
    const extra = syms.find(s => !unit.includes(s));
    const opts = shuffle([answer, ...others.slice(0, 1), extra].slice(0, 3));
    return {
      id: type + unit.join('') + gapAt, label: `Muster ${type}${lv.gap ? ' (Lücke)' : ''}`, say: lv.gap ? 'pattern-gap' : 'pattern',
      scene: `<div class="kchain" style="--n:${len}">${seq.map((s, i) => i === gapAt ? '<span class="kbead q">?</span>' : `<span class="kbead">${s}</span>`).join('')}</div>`,
      options: opts.map(s => ({ html: `<span class="kemoji">${s}</span>`, ok: s === answer, label: s })),
      solve: lv.gap ? 'pattern-gap' : 'pattern',
    };
  },
  // Connect the dots in the order of the numbers; a shape appears.
  connect(lv) {
    const shapes = KITA_SHAPES.filter(s => s.pts.length >= (lv.min || 3) && s.pts.length <= lv.max);
    const s = pick(shapes);
    return { id: s.id, label: `Punkte verbinden bis ${s.pts.length}`, say: 'connect', mount: (el, done) => kConnect(el, s, done) };
  },

  // Letters ---------------------------------------------------------------------------
  // Meet the letters of a group one after another: the letter, its sound and a word.
  meet(lv, run) {
    const X = lv.letters[run.i % lv.letters.length], L = APP.letters[X], w = L.words && L.words[0];
    return {
      id: 'm' + X, label: `Kennenlernen: ${X}`, say: 'intro-L' + X, silentStart: true,
      mount(el, done) {
        el.innerHTML = `<div class="kmeet"><button class="kletter huge" id="kMeetL">${X}</button>
          ${w ? `<button class="kpic" id="kMeetW"><span class="kemoji">${w.e}</span></button>` : ''}</div>
          <div class="kopts"><button class="kbig go" id="kMeetGo" aria-label="Weiter" hidden>${KITA_ICON.next}</button></div>`;
        const go = $('#kMeetGo', el);
        $('#kMeetL', el).onclick = e => { kSparkleAt(e.currentTarget); Voice.say('is-L' + X); go.hidden = false; };
        if (w) $('#kMeetW', el).onclick = () => Voice.say('w-' + w.id);
        Voice.say('intro-L' + X).then(() => { go.hidden = false; go.classList.add('pulse'); });
        setTimeout(() => { go.hidden = false; }, 4000);
        go.onclick = () => { kSound.chime(); done(true); };
      },
    };
  },
  // Where is the M?
  letter(lv) {
    const X = pick(lv.letters);
    const pool = [...new Set([...lv.letters, ...(lv.pool || [])])].filter(Y => Y !== X);
    return {
      id: 'l' + X, label: `Buchstabe finden: ${X}`, say: 'where-L' + X, scene: '', optClass: 'tall',
      options: shuffle([X, ...shuffle(pool).slice(0, 2)]).map(Y => ({ html: `<span class="kletter">${Y}</span>`, ok: Y === X, say: 'is-L' + Y, label: Y })),
      solve: 'intro-L' + X,
    };
  },
  // What starts with M? Three pictures, one of them starts with the sound.
  anlaut(lv) {
    const X = pick(lv.letters.filter(Y => APP.letters[Y].words && APP.letters[Y].words.length));
    const word = pick(APP.letters[X].words);
    const avoid = new Set([X, ...(APP.sameSound && APP.sameSound[X] || [])]);
    const others = shuffle(Object.keys(APP.letters).filter(Y => !avoid.has(Y) && (APP.letters[Y].words || []).length))
      .slice(0, 2).map(Y => pick(APP.letters[Y].words));
    return {
      id: 'w' + word.id, label: `Was fängt mit ${X} an? (${word.id})`, say: 'start-L' + X,
      scene: `<span class="kletter huge">${X}</span>`,
      options: shuffle([word, ...others]).map(w => ({ html: `<span class="kemoji big">${w.e}</span>`, ok: w === word, say: 'w-' + w.id, label: w.id })),
      right: 'w-' + word.id, solve: ['w-' + word.id],
    };
  },
});

// ---------------------------------------------------------------------------
// Connect the dots
// ---------------------------------------------------------------------------
// Shapes in a 100 x 100 box; the dots are numbered in this order and the last one closes the shape.
const KITA_SHAPES = [
  { id: 'tent', fill: '#FFD84D', pts: [[15, 85], [50, 15], [85, 85]] },
  { id: 'diamond', fill: '#8FD3FF', pts: [[50, 8], [85, 45], [50, 92], [15, 45]] },
  { id: 'house', fill: '#F9A3CB', pts: [[20, 88], [20, 45], [50, 12], [80, 45], [80, 88]] },
  { id: 'honey', fill: '#FFC94D', pts: [[30, 12], [70, 12], [90, 50], [70, 88], [30, 88], [10, 50]] },
  { id: 'crown', fill: '#FFD84D', pts: [[12, 85], [12, 28], [31, 55], [50, 15], [69, 55], [88, 28], [88, 85]] },
  { id: 'heart', fill: '#F27AB0', pts: [[50, 30], [64, 12], [86, 16], [92, 40], [50, 90], [8, 40], [14, 16], [36, 12]] },
  { id: 'fish', fill: '#8FD3FF', pts: [[8, 50], [30, 28], [60, 24], [80, 40], [94, 22], [94, 78], [80, 60], [60, 76], [30, 72]] },
  { id: 'star', fill: '#FFD84D', pts: [[50, 5], [61, 37], [95, 37], [68, 57], [78, 92], [50, 71], [22, 92], [32, 57], [5, 37], [39, 37]] },
];


function kConnect(el, shape, done) {
  const pts = shape.pts, N = pts.length;
  let at = 0, mistakes = 0;
  el.innerHTML = `<div class="kconnect"><svg viewBox="-8 -8 116 116" id="kConnSvg">
    <polygon id="kConnFill" points="${pts.map(p => p.join(',')).join(' ')}" fill="${shape.fill}" opacity="0"/>
    <polyline id="kConnLine" points="" fill="none" stroke="#7A4FD6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.map((p, i) => `<g class="kdot" data-i="${i}" transform="translate(${p[0]} ${p[1]})"><circle r="7.5"/><text y="3.6">${i + 1}</text></g>`).join('')}
  </svg></div>`;
  const line = $('#kConnLine', el);
  const draw = () => line.setAttribute('points', pts.slice(0, at).map(p => p.join(',')).join(' '));
  $$('.kdot', el).forEach(g => g.addEventListener('click', () => {
    const i = +g.dataset.i;
    if (i < at) return;
    if (i !== at) {
      mistakes++; g.classList.add('wrong'); setTimeout(() => g.classList.remove('wrong'), 450);
      kSound.soft(); Voice.say('where-n' + (at + 1));
      return;
    }
    g.classList.add('on'); at++; draw(); kSound.pop();
    if (at < N) { Voice.say('n' + at); return; }
    line.setAttribute('points', [...pts, pts[0]].map(p => p.join(',')).join(' '));
    $('#kConnFill', el).setAttribute('opacity', '1');
    kSound.chime(); kSparkleAt($('#kConnSvg', el));
    Voice.say('n' + at, 'shape-' + shape.id, kPraise()).then(() => done(mistakes === 0));
  }));
  return null;
}
