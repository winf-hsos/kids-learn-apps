// Fraction helpers of the class 6 math app: exact arithmetic, stacked fractions in HTML, a fraction input
// board (whole number, numerator, denominator) with a strict judge, and the task generators for adding,
// subtracting and multiplying fractions. The rules and wording follow the textbook (3.1–3.4) and the workbook.

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const lcm = (a, b) => a / gcd(a, b) * b;
// A fraction is { n, d } with d > 0; fr() reduces it.
const fr = (n, d) => { const g = gcd(n, d); return { n: n / g, d: d / g }; };
const fAdd = (a, b) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const fSub = (a, b) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const fMul = (a, b) => fr(a.n * b.n, a.d * b.d);
const fEq = (a, b) => a.n * b.d === b.n * a.d;
const fVal = a => a.n / a.d;
const mixed = (w, n, d) => ({ n: w * d + n, d });
// Fractions that cannot be reduced, with numerator 1..d-1.
const properFr = d => { let n; do n = rnd(1, d - 1); while (gcd(n, d) !== 1); return { n, d }; };

// HTML: stacked fraction, mixed number, and a value written the way the book writes results.
const frH = (n, d) => `<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const fH = a => frH(a.n, a.d);
const mixH = (w, n, d) => `<span class="mx">${w}${n ? ' ' + frH(n, d) : ''}</span>`;
// Result form: whole number, proper fraction, or mixed number (the book writes results over one as mixed numbers).
function niceH(a, keepImproper = false) {
  if (a.n % a.d === 0) return String(a.n / a.d);
  if (a.n < a.d || keepImproper) return fH(a);
  return mixH(Math.floor(a.n / a.d), a.n % a.d, a.d);
}
const asMixedH = a => a.n > a.d && a.n % a.d ? mixH(Math.floor(a.n / a.d), a.n % a.d, a.d) : niceH(a);
// A plain-text version for result lists and hints: 3/4, 2 1/3.
const niceT = a => a.n % a.d === 0 ? String(a.n / a.d) : a.n < a.d ? `${a.n}/${a.d}` : `${Math.floor(a.n / a.d)} ${a.n % a.d}/${a.d}`;
const ex = (...parts) => `<span class="fx">${parts.join(' ')}</span>`;
const PLUS = '+', MINUS = '−', TIMES = '·';

// ---------------------------------------------------------------------------
// Fraction input board: [whole] [numerator over denominator] [unit]
// it.ans = exact value; it.form = 'value' (any reduced form, mixed preferred), 'mixed' (results over 1 as
// mixed numbers), 'improper' (no whole part), 'exact' (exactly it.ans.n / it.ans.d, e.g. after expanding).
// ---------------------------------------------------------------------------
function readFracInput() {
  const v = s => { const t = String(s).trim(); return t === '' ? null : /^\d+$/.test(t) ? +t : NaN; };
  return { w: v($('#fiW') ? $('#fiW').value : ''), n: v($('#fiN').value), d: v($('#fiD').value) };
}
function judgeFrac(it, inp) {
  const { w, n, d } = inp, ans = it.ans, form = it.form || 'value';
  if ([w, n, d].some(Number.isNaN)) return { ok: false, hint: 'Bitte nur Zahlen eintippen.' };
  if ((n === null) !== (d === null)) return { ok: false, hint: 'Ein Bruch braucht Zähler und Nenner.' };
  if (d === 0) return { ok: false, hint: 'Durch 0 kann man nicht teilen, der Nenner darf nie 0 sein.' };
  const whole = w || 0, val = n === null ? { n: whole, d: 1 } : { n: whole * d + n, d };
  if (form === 'exact') {
    if (w === null && n === ans.n && d === ans.d) return { ok: true };
    return { ok: false, hint: fEq(val, ans) ? 'Der Wert stimmt, aber hier ist genau dieser Nenner gefragt.' : '' };
  }
  if (!fEq(val, ans)) {
    for (const t of it.traps || []) if (fEq(val, t.v)) return { ok: false, hint: t.hint };
    return { ok: false, hint: '' };
  }
  if (n !== null && gcd(n, d) !== 1) return { ok: false, hint: 'Der Wert stimmt, aber du musst noch kürzen.' };
  if (n !== null && n >= d && w !== null) return { ok: false, hint: 'Bei einer gemischten Zahl ist der Bruch kleiner als 1.' };
  if (form === 'improper' && w !== null && n !== null) return { ok: false, hint: 'Gefragt ist ein Bruch ohne ganze Zahl davor.' };
  if (form === 'mixed' && n !== null && n > d) return { ok: false, hint: 'Der Wert stimmt, schreibe ihn aber als gemischte Zahl.' };
  if (n !== null && n > d && w === null && form === 'value') return { ok: true, note: `Als gemischte Zahl: ${asMixedH(ans)}.` };
  return { ok: true };
}
const FRAC_BOARD = {
  frac: {
    body: it => `<div class="frac-q">${it.e}${it.e ? ' <span class="eq">=</span>' : ''}
      <span class="fin">${it.form === 'exact' || it.form === 'improper' || it.noWhole ? '' : '<input id="fiW" class="fin-w" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="ganze Zahl">'}
      <span class="fin-f"><input id="fiN" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Zähler"><input id="fiD" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Nenner"></span>${it.unit ? `<span class="fin-u">${it.unit}</span>` : ''}</span></div>
      ${it.form === 'exact' || it.form === 'improper' || it.noWhole ? '' : '<p class="muted fin-help">Gemischte Zahl: die Ganzen ins linke Kästchen. Ganze Zahl: nur das linke Kästchen.</p>'}`,
    bind(it, ready) {
      const ids = ['fiW', 'fiN', 'fiD'].filter(id => $('#' + id));
      const els = ids.map(id => $('#' + id));
      const filled = () => { const v = readFracInput(); return v.w !== null || (v.n !== null && v.d !== null); };
      els.forEach((el, i) => {
        el.addEventListener('input', () => ready(filled()));
        el.addEventListener('keydown', e => {
          if (e.key !== 'Enter') return; e.preventDefault();
          // Stop the key here: the feedback sheet that the check opens listens for Enter on the window and
          // would otherwise close at once, before the learner sees the solution.
          e.stopPropagation();
          if (i < els.length - 1) els[i + 1].focus(); else if (filled()) $('#bdCheck').click();
        });
      });
      $('#fiN').focus({ preventScroll: true });
      it._x0 = it._x0 ?? it.x ?? '';
      return () => {
        const res = judgeFrac(it, readFracInput());
        els.forEach(el => { el.readOnly = true; el.classList.add(res.ok ? 'right' : 'wrong'); });
        it.x = [res.hint, res.note, it._x0].filter(Boolean).join(' ');
        return [res.ok];
      };
    },
    sol: it => it.form === 'exact' ? fH(it.ans) : it.form === 'improper' ? fH(it.ans) : it.form === 'mixed' ? asMixedH(it.ans) : niceH(it.ans),
  },
};
// A fraction task: q is the instruction, e the expression shown before "=".
const fq = (q, e, ans, x, hint, o = {}) => ({ kind: 'frac', q, e, ans, x, hint, ...o });

// Tasks copied from the book and workbook are written as text ("2 3/4 − 5/12 + 1") and computed here,
// so the solution never depends on a hand-typed result. Terms: whole numbers, fractions, mixed numbers.
const parseTerm = t => {
  const m = t.trim().match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);
  if (m) return { w: +(m[1] || 0), n: +m[2], d: +m[3], v: fr((+(m[1] || 0)) * +m[3] + +m[2], +m[3]), mixed: !!m[1] };
  return { w: +t, n: 0, d: 1, v: { n: +t, d: 1 }, whole: true };
};
const termH = t => t.whole ? String(t.w) : t.mixed ? mixH(t.w, t.n, t.d) : frH(t.n, t.d);
function parseCalc(src) {
  const parts = src.trim().split(/\s+([+\-−·])\s+/);
  const terms = [parseTerm(parts[0])], ops = [];
  for (let i = 1; i < parts.length; i += 2) { ops.push(parts[i].replace('-', '−')); terms.push(parseTerm(parts[i + 1])); }
  return { terms, ops };
}
function evalCalc({ terms, ops }) {
  let v = terms[0].v;
  ops.forEach((op, i) => { const b = terms[i + 1].v; v = op === '+' ? fAdd(v, b) : op === '·' ? fMul(v, b) : fSub(v, b); });
  return v;
}
const calcH = ({ terms, ops }, unit = '') => ex(...terms.flatMap((t, i) => [i ? ops[i - 1] : '', termH(t) + (unit ? ' ' + unit : '')]).filter(Boolean));
// The worked solution: same denominators → numerators; otherwise main denominator and expanded fractions.
function calcSteps(c, ans) {
  if (c.ops.includes('·')) {
    const imp = c.terms.map(t => t.whole ? String(t.w) : frH(t.v.n, t.v.d));
    return `${c.terms.some(t => t.mixed) ? 'In Brüche umwandeln: ' + ex(...imp.flatMap((h, i) => [i ? c.ops[i - 1] : '', h]).filter(Boolean)) + '. ' : ''}Zähler mal Zähler, Nenner mal Nenner, kürzen: ${niceH(ans)}.`;
  }
  const dens = c.terms.map(t => t.d), H = dens.reduce(lcm, 1);
  const nums = c.terms.map(t => t.v.n * H / t.v.d);
  const numText = nums.map((n, i) => (i ? ` ${c.ops[i - 1]} ` : '') + n).join('');
  const num = nums.reduce((s, n, i) => i ? (c.ops[i - 1] === '+' ? s + n : s - n) : n, 0);
  const lead = c.terms.some(t => t.mixed || t.whole) ? 'Alles in Brüche umwandeln' + (new Set(dens.filter(d => d > 1)).size > 1 ? `, Hauptnenner ${H}` : '') : new Set(dens).size > 1 ? `Hauptnenner ${H}` : 'Gleichnamig';
  return `${lead}: ${frH(numText, H)} = ${frH(num, H)}${num === ans.n && H === ans.d && ans.n < ans.d ? '' : ' = ' + niceH(ans)}.`;
}
// A book or workbook task: calc('5/7 + 3/7', { unit: 'kg', form: 'mixed', src: 'AH S. 16 Nr. 1b' }).
function calc(src, o = {}) {
  const c = parseCalc(src), ans = evalCalc(c);
  const unlike = new Set(c.terms.filter(t => !t.whole).map(t => t.d)).size > 1, hasMixed = c.terms.some(t => t.mixed || t.whole), mul = c.ops.includes('·');
  const hint = o.hint || (mul ? H_MUL : hasMixed ? H_MIXED : unlike ? H_UNLIKE : H_SAME);
  const q = o.q || (o.form === 'mixed' ? 'Berechne. Gib das Ergebnis als gemischte Zahl an.' : 'Berechne. Kürze, wenn möglich.');
  return fq(o.src ? `${q} <span class="src">${o.src}</span>` : q, calcH(c, o.unit), ans, calcSteps(c, ans) + (o.x ? ' ' + o.x : ''), hint, { unit: o.unit, form: o.form, traps: o.traps });
}

// ---------------------------------------------------------------------------
// Generators. GENS[name](k) returns an item; k is the position in the level and picks the variant.
// ---------------------------------------------------------------------------
const H_SAME = ['Gleichnamige Brüche haben denselben Nenner.', 'Zähler addieren (oder subtrahieren), Nenner beibehalten. Danach kürzen.'];
const H_UNLIKE = ['Mach die Brüche zuerst gleichnamig: Suche einen gemeinsamen Nenner, am besten den Hauptnenner.', 'Erweitere beide Brüche auf diesen Nenner, dann Zähler addieren oder subtrahieren und Nenner beibehalten.'];
const H_MIXED = ['Wandle die gemischten Zahlen in Brüche um: Ganze mal Nenner plus Zähler.', 'Oder rechne Ganze und Brüche getrennt und fasse am Ende zusammen.'];
const H_NAT = ['Bruch mal natürliche Zahl: Zähler mal Zahl, Nenner beibehalten.', 'Kürze, wenn möglich, am besten schon vor dem Ausrechnen.'];
const H_MUL = ['Zähler mal Zähler, Nenner mal Nenner.', 'Kürze vor dem Ausrechnen, auch über Kreuz.'];
const DEN_TRAP = (a, b, op) => op === PLUS
  ? [{ v: fr(a.n + b.n, a.d + b.d), hint: 'Die Nenner werden nicht addiert, nur die Zähler, nachdem die Brüche gleichnamig sind.' }]
  : a.d !== b.d && a.n >= b.n && a.d > b.d ? [{ v: fr(a.n - b.n, a.d - b.d), hint: 'Die Nenner werden nicht subtrahiert. Mach die Brüche zuerst gleichnamig.' }] : [];
const sameDenTrap = (a, b, op) => op === PLUS ? [{ v: fr(a.n + b.n, 2 * a.d), hint: 'Der Nenner bleibt gleich, er wird nicht addiert.' }] : [];
const UNITS = [['kg', 'Kilogramm'], ['m', 'Meter'], ['h', 'Stunden'], ['l', 'Liter'], ['km', 'Kilometer']];

// Two unlike denominators: one divides the other, coprime, or a common factor (main denominator < product).
function unlikeDens(k) {
  const pairs = [[[2, 4], [2, 6], [3, 6], [3, 9], [4, 8], [4, 12], [5, 10], [6, 12], [2, 8], [5, 15]],
    [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [5, 6], [2, 7]],
    [[4, 6], [6, 8], [6, 9], [8, 12], [6, 10], [9, 12], [10, 15], [4, 10], [12, 18], [8, 10]]];
  return shuffle(pick(pairs[k % 3]));
}

const GENS = {
  // 3.1 Gleichnamige Brüche
  addSame(k) {
    const d = pick([5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 20]);
    let a = rnd(1, d - 1), b = rnd(1, d - 1);
    if (k % 3 === 0) b = rnd(1, Math.max(1, d - a - 1)) || 1;
    const A = { n: a, d }, B = { n: b, d }, s = fr(a + b, d);
    return fq('Berechne. Kürze, wenn möglich.', ex(frH(a, d), PLUS, frH(b, d)), s, `${frH(a, d)} + ${frH(b, d)} = ${frH(a + b, d)}${(a + b) / gcd(a + b, d) !== a + b || a + b >= d ? ' = ' + niceH(s) : ''}`, H_SAME, { traps: sameDenTrap(A, B, PLUS) });
  },
  subSame(k) {
    const d = pick([5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18]);
    const big = k % 3 === 2 ? rnd(d + 1, 2 * d - 1) : rnd(2, d - 1), b = rnd(1, big - 1), s = fr(big - b, d);
    return fq('Berechne. Kürze, wenn möglich.', ex(frH(big, d), MINUS, frH(b, d)), s, `${frH(big, d)} − ${frH(b, d)} = ${frH(big - b, d)}${gcd(big - b, d) > 1 ? ' = ' + niceH(s) : ''}`, H_SAME);
  },
  sameThree(k) {
    const d = pick([6, 8, 9, 10, 12, 14, 15, 20]);
    const a = rnd(2, d), b = rnd(1, d - 1), c = rnd(1, Math.min(a + b - 1, d));
    const minus = k % 2 === 0, r = minus ? a + b - c : a + c + b;
    const e = minus ? ex(frH(a, d), PLUS, frH(b, d), MINUS, frH(c, d)) : ex(frH(a, d), PLUS, frH(b, d), PLUS, frH(c, d));
    const s = fr(r, d);
    return fq('Berechne. Kürze, wenn möglich.', e, s, `Zähler rechnen, Nenner ${d} beibehalten: ${frH(r, d)}${gcd(r, d) > 1 || r >= d ? ' = ' + niceH(s) : ''}`, H_SAME);
  },
  sameUnits(k) {
    const d = pick([4, 5, 8, 10, 12]), [u] = pick(UNITS);
    const a = rnd(1, d - 1), b = rnd(1, d - 1), plus = k % 2 === 0 || a <= b ? true : false;
    const r = plus ? a + b : a - b, s = fr(r, d);
    return fq('Berechne. Kürze, wenn möglich.', ex(frH(a, d) + ' ' + u, plus ? PLUS : MINUS, frH(b, d) + ' ' + u), s, `${frH(r, d)} ${u}${gcd(r, d) > 1 || r >= d ? ' = ' + niceH(s) + ' ' + u : ''}`, H_SAME, { unit: u });
  },
  moreThanOne() {
    const d = pick([3, 4, 5, 6, 8, 12, 20]), a = rnd(Math.ceil(d / 2), d - 1), b = rnd(d - a + 1, d - 1), s = fr(a + b, d);
    if (s.n % s.d === 0) return GENS.moreThanOne();
    return fq('Berechne und gib das Ergebnis als gemischte Zahl an. Kürze, wenn möglich.', ex(frH(a, d), PLUS, frH(b, d)), s, `${frH(a + b, d)} = ${asMixedH(s)}`, ['Mehr als ein Ganzes: Wie oft passt der Nenner in den Zähler?', `Zum Beispiel ${frH(7, 4)} = 1${frH(3, 4)}, denn 4 Viertel sind ein Ganzes.`], { form: 'mixed' });
  },
  missingSame(k) {
    const d = pick([7, 9, 11, 12, 13, 15, 17]), a = rnd(1, d - 2), x = rnd(1, d - a), plus = k % 2 === 0;
    const total = a + x, gap = '<b class="gap">?</b>';
    // The gap is written with the same denominator, as in the book's "Lücken füllen".
    return plus
      ? fq(`Welchen Bruch muss man zu ${frH(a, d)} addieren, um ${frH(total, d)} zu erhalten?`, ex(frH(a, d), PLUS, gap, '=', frH(total, d)) + ' <span class="eq">→</span> ?', { n: x, d }, `${frH(total, d)} − ${frH(a, d)} = ${frH(x, d)}`, ['Rechne rückwärts: Ergebnis minus den Bruch, den du kennst.', 'Der Nenner bleibt gleich.'], { form: 'exact' })
      : fq(`Welchen Bruch muss man von ${frH(total, d)} subtrahieren, um ${frH(a, d)} zu erhalten?`, ex(frH(total, d), MINUS, gap, '=', frH(a, d)) + ' <span class="eq">→</span> ?', { n: x, d }, `${frH(total, d)} − ${frH(a, d)} = ${frH(x, d)}`, [`Was fehlt von ${frH(a, d)} bis ${frH(total, d)}?`, 'Der Nenner bleibt gleich.'], { form: 'exact' });
  },
  between(k) {
    const d = pick([4, 5, 7, 8, 9, 18]), a = rnd(d, 3 * d), b = rnd(1, 2 * d), plus = k % 2 === 0 || a - b <= 0;
    const r = plus ? a + b : a - b; if (r % d === 0) return GENS.between(k);
    const lo = Math.floor(r / d);
    return { q: `Zwischen welchen benachbarten ganzen Zahlen liegt das Ergebnis? ${ex(frH(a, d), plus ? PLUS : MINUS, frH(b, d))}`, o: [`${lo} und ${lo + 1}`, `${lo + 1} und ${lo + 2}`, lo > 0 ? `${lo - 1} und ${lo}` : `${lo + 2} und ${lo + 3}`, `${lo + 3} und ${lo + 4}`], a: 0, x: `${ex(frH(a, d), plus ? PLUS : MINUS, frH(b, d))} = ${frH(r, d)} = ${asMixedH(fr(r, d))}, das liegt zwischen ${lo} und ${lo + 1}.`, hint: ['Rechne zuerst aus, dann wandle in eine gemischte Zahl um.', `${frH(d, d)} = 1, ${frH(2 * d, d)} = 2 usw.`] };
  },
  spotErrorSame(k) {
    const d = pick([5, 6, 7, 8, 9, 11, 13]), a = rnd(1, d - 1), b = rnd(1, d - 1), right = k % 2 === 0;
    const wrongR = pick([`${frH(a + b, 2 * d)}`, `${frH(a + b + 1, d)}`]);
    const t = `<span class="fx">${ex(frH(a, d), PLUS, frH(b, d))} = ${right ? frH(a + b, d) : wrongR}</span>`;
    return { kind: 'swipe', t, ok: right, x: `Richtig: ${ex(frH(a, d), PLUS, frH(b, d))} = ${frH(a + b, d)}${gcd(a + b, d) > 1 || a + b >= d ? ' = ' + niceH(fr(a + b, d)) : ''}.`, hint: ['Rechne selbst nach: Zähler addieren, Nenner beibehalten.'], prompt: 'Richtig gerechnet?', yes: 'Richtig', no: 'Falsch' };
  },

  // 3.2 Ungleichnamige Brüche
  expandTo() {
    const d = pick([2, 3, 4, 5, 6, 8]), f = rnd(2, 6), n = properFr(d).n;
    return fq(`Erweitere auf den Nenner ${d * f}.`, frH(n, d), { n: n * f, d: d * f }, `${d} · ${f} = ${d * f}, also Zähler und Nenner mal ${f}: ${frH(n, d)} = ${frH(n * f, d * f)}`, ['Womit musst du den Nenner multiplizieren, um auf ' + d * f + ' zu kommen?', 'Erweitern: Zähler und Nenner mit derselben Zahl multiplizieren.'], { form: 'exact' });
  },
  mainDen(k) {
    const [a, b] = unlikeDens(k + 2), h = lcm(a, b);
    return { kind: 'type', lead: `Brüche mit den Nennern ${a} und ${b}`, q: 'Wie heißt der Hauptnenner?', fields: [{ label: 'Hauptnenner', sol: String(h), numeric: true, judge: v => { const x = +String(v).trim(); return x === h ? { ok: true } : x && x % a === 0 && x % b === 0 ? { ok: false, hint: `${x} ist ein gemeinsamer Nenner, aber nicht der kleinste.` } : { ok: false }; } }], x: `Vielfache von ${b}: ${[1, 2, 3, 4, 5, 6].map(i => b * i).join(', ')} … Das erste, das auch durch ${a} teilbar ist: ${h}.`, hint: ['Der Hauptnenner ist das kleinste gemeinsame Vielfache (kgV) der Nenner.', `Schreibe die Vielfachen des größeren Nenners auf und nimm das erste, das auch durch den anderen Nenner teilbar ist.`] };
  },
  addUnlike(k) {
    const [d1, d2] = unlikeDens(k), A = properFr(d1), B = properFr(d2), h = lcm(d1, d2), s = fAdd(A, B);
    return fq('Berechne. Kürze, wenn möglich.', ex(fH(A), PLUS, fH(B)), s, `Hauptnenner ${h}: ${frH(A.n * h / d1, h)} + ${frH(B.n * h / d2, h)} = ${frH(A.n * h / d1 + B.n * h / d2, h)}${(A.n * h / d1 + B.n * h / d2) !== s.n ? ' = ' + niceH(s) : ''}`, H_UNLIKE, { traps: DEN_TRAP(A, B, PLUS) });
  },
  subUnlike(k) {
    const [d1, d2] = unlikeDens(k); let A = properFr(d1), B = properFr(d2);
    if (fVal(A) < fVal(B)) [A, B] = [B, A]; if (fEq(A, B)) return GENS.subUnlike(k);
    const h = lcm(A.d, B.d), s = fSub(A, B), z = A.n * h / A.d - B.n * h / B.d;
    return fq('Berechne. Kürze, wenn möglich.', ex(fH(A), MINUS, fH(B)), s, `Hauptnenner ${h}: ${frH(A.n * h / A.d, h)} − ${frH(B.n * h / B.d, h)} = ${frH(z, h)}${z !== s.n ? ' = ' + niceH(s) : ''}`, H_UNLIKE, { traps: DEN_TRAP(A, B, MINUS) });
  },
  threeUnlike(k) {
    const sets = [[2, 3, 6], [3, 4, 12], [2, 5, 10], [4, 6, 12], [3, 5, 15], [2, 3, 4], [6, 8, 24], [5, 10, 20], [9, 12, 36], [8, 6, 12]];
    const ds = shuffle(pick(sets)), [A, B, C] = ds.map(properFr);
    const minus = k % 2 === 1;
    let s = fAdd(A, B); s = minus ? fSub(s, C) : fAdd(s, C);
    if (s.n <= 0) return GENS.threeUnlike(k + 1);
    const h = ds.reduce(lcm);
    return fq('Berechne. Kürze, wenn möglich.', ex(fH(A), PLUS, fH(B), minus ? MINUS : PLUS, fH(C)), s, `Hauptnenner ${h}: ${frH(A.n * h / A.d, h)} + ${frH(B.n * h / B.d, h)} ${minus ? '−' : '+'} ${frH(C.n * h / C.d, h)} = ${niceH(s)}`, H_UNLIKE);
  },
  spotErrorUnlike(k) {
    const [d1, d2] = unlikeDens(k + 1), A = properFr(d1), B = properFr(d2), right = k % 3 === 1, s = fAdd(A, B);
    const shown = right ? niceH(s) : frH(A.n + B.n, A.d + B.d);
    return { kind: 'swipe', t: `<span class="fx">${ex(fH(A), PLUS, fH(B))} = ${shown}</span>`, ok: right, x: right ? `Stimmt: ${ex(fH(A), PLUS, fH(B))} = ${niceH(s)}.` : `Falsch: Hier wurden Zähler und Nenner einfach addiert. Richtig ist ${ex(fH(A), PLUS, fH(B))} = ${niceH(s)}.`, hint: ['Darf man die Nenner addieren?', 'Erst gleichnamig machen, dann nur die Zähler addieren.'], prompt: 'Richtig gerechnet?', yes: 'Richtig', no: 'Falsch' };
  },

  // Gemischte Zahlen
  toImproper() {
    const d = pick([2, 3, 4, 5, 6, 7, 8, 9, 10]), w = rnd(1, 6), n = properFr(d).n;
    return fq('Wandle in einen Bruch um.', mixH(w, n, d), { n: w * d + n, d }, `${w} Ganze = ${frH(w * d, d)}, dazu ${frH(n, d)}: ${frH(w * d + n, d)}`, ['Ganze mal Nenner plus Zähler ergibt den neuen Zähler.', `${w} · ${d} + ${n} = ?`], { form: 'improper' });
  },
  toMixed() {
    const d = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), w = rnd(1, 7), n = properFr(d).n;
    return fq('Wandle in eine gemischte Zahl um.', frH(w * d + n, d), { n: w * d + n, d }, `${w * d + n} : ${d} = ${w} Rest ${n}, also ${mixH(w, n, d)}`, ['Wie oft passt der Nenner in den Zähler? Das sind die Ganzen.', 'Der Rest bleibt als Zähler über dem Nenner stehen.'], { form: 'mixed' });
  },
  addMixed(k) {
    const [d1, d2] = k % 3 === 0 ? [pick([4, 5, 6, 8]), 0] : unlikeDens(k);
    const D2 = d2 || d1, w1 = rnd(1, 5), w2 = rnd(1, 4), A = properFr(d1), B = properFr(D2);
    const s = fAdd(mixed(w1, A.n, A.d), mixed(w2, B.n, B.d));
    return fq('Berechne. Gib das Ergebnis als gemischte Zahl an.', ex(mixH(w1, A.n, A.d), PLUS, mixH(w2, B.n, B.d)), s, `Ganze: ${w1} + ${w2} = ${w1 + w2}. Brüche: ${fH(A)} + ${fH(B)} = ${niceH(fAdd(A, B))}. Zusammen: ${asMixedH(s)}`, H_MIXED, { form: 'mixed' });
  },
  subMixed(k) {
    const [d1, d2] = k % 3 === 0 ? [pick([4, 5, 6, 8, 9]), 0] : unlikeDens(k);
    const D2 = d2 || d1, w1 = rnd(3, 8), w2 = rnd(1, w1 - 1), A = properFr(d1), B = properFr(D2);
    const s = fSub(mixed(w1, A.n, A.d), mixed(w2, B.n, B.d));
    const borrow = fVal(A) < fVal(B);
    return fq('Berechne. Gib das Ergebnis als gemischte Zahl an.', ex(mixH(w1, A.n, A.d), MINUS, mixH(w2, B.n, B.d)), s, borrow ? `Der zweite Bruch ist größer, also ein Ganzes umwandeln oder beide Zahlen in Brüche umwandeln: Ergebnis ${asMixedH(s)}` : `Ganze: ${w1} − ${w2} = ${w1 - w2}. Brüche: ${fH(A)} − ${fH(B)} = ${niceH(fSub(A, B))}. Zusammen: ${asMixedH(s)}`, H_MIXED, { form: 'mixed' });
  },
  wholeMinus(k) {
    const d = pick([3, 4, 5, 6, 7, 8, 9]), W = rnd(2, 9), n = properFr(d).n, w = k % 2 ? rnd(0, W - 1) : 0;
    const s = fSub({ n: W, d: 1 }, mixed(w, n, d));
    return fq('Berechne.', ex(String(W), MINUS, w ? mixH(w, n, d) : frH(n, d)), s, `${W} = ${W - 1}${frH(d, d)}, also ${W - 1}${frH(d, d)} − ${w ? mixH(w, n, d) : frH(n, d)} = ${asMixedH(s)}`, ['Schreibe ein Ganzes als Bruch mit demselben Nenner: 1 = ' + frH(d, d) + '.', `${W} = ${W - 1} + ${frH(d, d)}`], { form: 'mixed' });
  },

  // 3.3 Bruch mal natürliche Zahl
  fracTimesNat(k) {
    // Every other task lets the learner cancel before multiplying (5 · 3/20), as in the book's examples.
    const d = pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20]), A = properFr(d), divs = [2, 3, 4, 5, 6].filter(x => d % x === 0);
    const m = k % 2 === 0 && divs.length ? pick(divs) * pick([1, 1, 2]) : rnd(2, 8);
    const s = fr(A.n * m, d), natFirst = k % 2 === 1;
    return fq('Berechne. Kürze, wenn möglich.', natFirst ? ex(String(m), TIMES, fH(A)) : ex(fH(A), TIMES, String(m)), s, `Zähler mal Zahl: ${frH(A.n + ' · ' + m, d)} = ${frH(A.n * m, d)}${A.n * m !== s.n || s.n >= s.d ? ' = ' + niceH(s) : ''}`, H_NAT, { traps: [{ v: fr(A.n * m, d * m), hint: 'Nur der Zähler wird mit der Zahl multipliziert, der Nenner bleibt.' }] });
  },
  partOf(k) {
    const d = pick([2, 3, 4, 5, 8, 10]), A = properFr(d), m = d * rnd(2, k % 2 ? 6 : 12), [u, uw] = pick([['kg', 'kg'], ['m', 'm'], ['l', 'l'], ['€', '€'], ['', 'Kinder'], ['min', 'min']]);
    const r = A.n * m / d;
    return { kind: 'type', lead: 'Anteile berechnen: „von“ bedeutet „mal“.', q: `${fH(A)} von ${m} ${uw} = ?`, fields: [{ label: uw || 'Ergebnis', sol: `${r}${u ? ' ' + u : ''}`, numeric: true, judge: v => ({ ok: +String(v).replace(/[^\d]/g, '') === r && /\d/.test(v) }) }], x: `${m} : ${d} = ${m / d}, mal ${A.n} = ${r}. Oder: ${fH(A)} · ${m} = ${frH(A.n * m, d)} = ${r}.`, hint: ['Erst durch den Nenner teilen (ein Teil), dann mal den Zähler.', `${m} : ${d} = ?`] };
  },
  mixedTimesNat(k) {
    const d = pick([2, 3, 4, 5, 6, 8]), w = rnd(1, 5), n = properFr(d).n, m = rnd(2, 7), s = fMul(mixed(w, n, d), { n: m, d: 1 });
    return fq('Berechne. Gib das Ergebnis als gemischte Zahl an.', k % 2 ? ex(String(m), TIMES, mixH(w, n, d)) : ex(mixH(w, n, d), TIMES, String(m)), s, `${mixH(w, n, d)} = ${frH(w * d + n, d)}, mal ${m} = ${frH((w * d + n) * m, d)} = ${asMixedH(s)}. Oder: ${w} · ${m} + ${frH(n, d)} · ${m}.`, ['Wandle die gemischte Zahl in einen Bruch um, dann Zähler mal Zahl.', 'Oder: Ganze mal Zahl plus Bruch mal Zahl.'], { form: 'mixed' });
  },
  whichBigger(k) {
    const [A, B] = [properFr(pick([3, 4, 5, 6, 8])), properFr(pick([3, 4, 5, 6, 8]))], m1 = pick([4, 5, 6, 8, 10, 12]), m2 = pick([4, 6, 8, 9, 10, 12]);
    const u = pick(['kg', 'm', 'l']), v1 = fMul(A, { n: m1, d: 1 }), v2 = fMul(B, { n: m2, d: 1 });
    if (fEq(v1, v2)) return GENS.whichBigger(k + 1);
    const a = `${fH(A)} von ${m1} ${u}`, b = `${fH(B)} von ${m2} ${u}`;
    return { q: 'Was ist mehr?', o: fVal(v1) > fVal(v2) ? [a, b] : [b, a], a: 0, x: `${a} = ${niceH(v1)} ${u}, ${b} = ${niceH(v2)} ${u}.`, hint: ['Rechne beide Anteile aus: „von“ bedeutet „mal“.'] };
  },

  // 3.4 Bruch mal Bruch
  fracTimesFrac(k) {
    const A = properFr(pick([2, 3, 4, 5, 6, 7, 8, 9])), B = properFr(pick([2, 3, 4, 5, 6, 7, 8, 9, 10])), s = fMul(A, B);
    return fq('Berechne. Kürze, wenn möglich.', ex(fH(A), TIMES, fH(B)), s, `${frH(A.n + ' · ' + B.n, A.d + ' · ' + B.d)} = ${frH(A.n * B.n, A.d * B.d)}${A.n * B.n !== s.n ? ' = ' + fH(s) : ''}`, H_MUL, { traps: [{ v: fr(A.n * B.n, A.d), hint: 'Auch die Nenner werden multipliziert.' }] });
  },
  crossCancel(k) {
    // Built so that cancelling across works: (a·p)/(b·q) · (b·r)/(a·t)
    const a = pick([2, 3, 4, 5]), b = pick([2, 3, 5, 7]), p = pick([1, 2, 3]), q = pick([3, 5, 7]), r = pick([1, 2, 4]), t = pick([3, 5, 9]);
    if (gcd(a * p, b * q) > 1 || gcd(b * r, a * t) > 1 || a === b) return GENS.crossCancel(k + 1);
    const A = { n: a * p, d: b * q }, B = { n: b * r, d: a * t }, s = fMul(A, B);
    return fq('Kürze über Kreuz und berechne.', ex(fH(A), TIMES, fH(B)), s, `Kürze ${a * p} und ${a * t} durch ${a}, ${b * q} und ${b * r} durch ${b}: ${frH(p, q)} · ${frH(r, t)} = ${fH(s)}`, ['Suche Zahlen oben und unten, die einen gemeinsamen Teiler haben, auch über Kreuz.', 'Kürzen vor dem Multiplizieren spart große Zahlen.'], { traps: [] });
  },
  partOfPart() {
    const A = properFr(pick([2, 3, 4, 5])), B = properFr(pick([3, 4, 5, 6, 8])), s = fMul(A, B);
    return fq(`Berechne ${fH(A)} von ${fH(B)}.`, ex(fH(A), TIMES, fH(B)), s, `„von“ bedeutet „mal“: ${fH(A)} · ${fH(B)} = ${fH(s)}`, ['„von“ bedeutet „mal“.', ...H_MUL]);
  },
  rectArea() {
    const A = properFr(pick([2, 3, 4, 5, 8])), B = properFr(pick([3, 4, 5, 6, 10])), u = pick(['m', 'dm', 'cm']);
    return fq(`Ein Rechteck ist ${fH(A)} ${u} lang und ${fH(B)} ${u} breit. Wie groß ist der Flächeninhalt?`, ex(fH(A) + ' ' + u, TIMES, fH(B) + ' ' + u), fMul(A, B), `Länge mal Breite: ${fH(A)} · ${fH(B)} = ${fH(fMul(A, B))}, also ${fH(fMul(A, B))} ${u}².`, ['Flächeninhalt des Rechtecks = Länge · Breite.', ...H_MUL], { unit: u + '²', noWhole: true });
  },
  mixedTimesMixed() {
    const d1 = pick([2, 3, 4]), d2 = pick([2, 3, 5]), A = mixed(rnd(1, 3), properFr(d1).n, d1), B = mixed(rnd(1, 2), properFr(d2).n, d2), s = fMul(fr(A.n, A.d), fr(B.n, B.d));
    return fq('Wandle die gemischten Zahlen um und berechne. Gib das Ergebnis als gemischte Zahl an.', ex(asMixedH(A), TIMES, asMixedH(B)), s, `${fH(A)} · ${fH(B)} = ${niceH(s, true)}${s.n > s.d ? ' = ' + asMixedH(s) : ''}`, ['Erst die gemischten Zahlen in Brüche umwandeln.', ...H_MUL], { form: 'mixed' });
  },
  // Book 3.4 Nr. 16: with fractions below 1 the product is smaller than the factors.
  productSize(k) {
    const A = properFr(pick([3, 4, 5, 6, 8])), other = k % 2 ? fH(properFr(pick([3, 4, 5, 7]))) : String(rnd(2, 15));
    const claimSmaller = k % 4 < 2, s = `${ex(fH(A), TIMES, other)} ist ${claimSmaller ? 'kleiner' : 'größer'} als ${other}.`;
    return { kind: 'swipe', t: s, ok: claimSmaller, x: `Mal ${fH(A)} heißt: Du nimmst nur ${fH(A)} davon. Weil ${fH(A)} kleiner als 1 ist, wird das Produkt kleiner als ${other}.`, hint: [`Was bedeutet „mal ${fH(A)}“? Du nimmst ${fH(A)} davon.`, 'Ist ein Teil von etwas mehr oder weniger als das Ganze?'], prompt: 'Stimmt das?', yes: 'Stimmt', no: 'Stimmt nicht' };
  },
};

const GEN_QUIZ = {
  keys: lv => [...Array(lv.n || 8).keys()],
  item: (lv, k, ref) => {
    const g = GENS[lv.gen]; if (!g) return null;
    const it = g(+k);
    return it.kind && it.kind !== 'mc' ? { ...it, ref } : mcFrom(it, ref, { fig: it.fig, figClass: it.figClass, hint: it.hint });
  },
};
