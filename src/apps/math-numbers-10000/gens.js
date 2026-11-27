// Task generators: each one makes a fresh task of one skill, so every round and the mistake box bring new
// numbers. GENS[name](k) returns a multiple-choice item ({ q, o, a, x, hint, fig }) or an item of another kind
// (type, swipe, order, multi). k is the task's position in its level and picks the variant, so a task that
// comes back from the mistake box keeps its kind. The skills and wording follow the workbook pages.

const valueOf = d => d.T * 1000 + d.H * 100 + d.Z * 10 + d.E;
const partsText = d => ['T', 'H', 'Z', 'E'].filter(c => d[c]).map(c => `${d[c]}${c}`).join(' + ');
const sumText = d => ['T', 'H', 'Z', 'E'].map(c => d[c] * PLACE[c]).filter(Boolean).join(' + ');
const wordHtml = n => numberWord(n).replace(/(tausend|hundert)(?=.)/g, '$1&shy;');
const cards = ds => ds.map(d => `<span class="dcard">${d}</span>`).join('');
const NEIGHBOR = { T: 'Nachbartausender', H: 'Nachbarhunderter', Z: 'Nachbarzehner' };
const CMP_HINT = ['Vergleiche von links: zuerst die Tausender, dann die Hunderter, die Zehner und zum Schluss die Einer.', 'Die Spitze des Zeichens zeigt immer zur kleineren Zahl.'];
const relSign = (a, b) => a < b ? LT : a > b ? GT : '=';
const relWord = (a, b) => a < b ? 'ist kleiner als' : a > b ? 'ist größer als' : 'ist gleich';
// Durations of the time pages: phrase after "in"/"vor", minutes, and how the workbook explains it.
const DURS = [
  ['einer Viertelstunde', 15, 'Eine Viertelstunde hat 15 Minuten.'],
  ['einer halben Stunde', 30, 'Eine halbe Stunde hat 30 Minuten.'],
  ['einer Dreiviertelstunde', 45, 'Eine Dreiviertelstunde hat 45 Minuten.'],
  ['eineinhalb Stunden', 90, 'Eineinhalb Stunden sind 1 Stunde und 30 Minuten.'],
];
const DUR_HINT = 'Eine Viertelstunde = 15 min, eine halbe Stunde = 30 min, eine Dreiviertelstunde = 45 min, eineinhalb Stunden = 1 h 30 min.';

// Two numbers to compare, from the kinds that trip learners up: swapped digits, close numbers, equal numbers.
function cmpPair(k) {
  const T = rnd(1, 9), s = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  let x, y;
  switch (k % 6) {
    case 0: x = T * 1000 + s[0] * 100 + s[1] * 10 + s[2]; y = T * 1000 + s[1] * 100 + s[0] * 10 + s[2]; break;
    case 1: x = T * 1000 + s[0] * 100 + s[1] * 10 + s[2]; y = T * 1000 + s[0] * 100 + s[2] * 10 + s[1]; break;
    case 2: x = rnd(T * 1000, T * 1000 + 850); y = x + rnd(10, 150); break;
    case 3: x = y = rnd(1000, 9999); break;
    case 4: { const t = rnd(1, 8); x = t * 1000 + rnd(900, 999); y = (t + 1) * 1000 + rnd(0, 99); break; }
    default: x = rnd(800, 999); y = rnd(1000, 1300);
  }
  return Math.random() < .5 ? [x, y] : [y, x];
}
// Four numbers made of the same digits (3728, 7238, 3782, 7382), or with zeros (6003, 6030, 6300, 3006).
function digitPerms(k) {
  if (k % 4 === 3) {
    const [a, b] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    return [[a, 0, 0, b], [a, 0, b, 0], [a, b, 0, 0], [b, 0, 0, a]].map(p => +p.join(''));
  }
  const [a, b, c, d] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  return [[a, b, c, d], [b, a, c, d], [a, b, d, c], [b, a, d, c]].map(p => +p.join(''));
}
// Explains a column addition place by place, with the carries.
function addSteps(a, b) {
  const da = String(a).padStart(4, '0'), db = String(b).padStart(4, '0'), names = ['Tausender', 'Hunderter', 'Zehner', 'Einer'];
  const out = []; let c = 0;
  for (let i = 3; i >= 0; i--) {
    const s = +da[i] + +db[i] + c;
    if (s || i === 3) out.push(`${names[i]}: ${da[i]} + ${db[i]}${c ? ' + 1' : ''} = ${s}${s >= 10 ? `, schreibe ${s % 10}, Übertrag 1` : ''}`);
    c = s >= 10 ? 1 : 0;
  }
  return out.join('<br>');
}
const carries = (a, b) => { let c = 0, n = 0; for (let u = 1; u <= 1000; u *= 10) { c = (Math.floor(a / u) % 10 + Math.floor(b / u) % 10 + c) >= 10 ? 1 : 0; n += c; } return n; };
const borrows = (a, b) => { let n = 0; for (let u = 1; u <= 1000; u *= 10) if (Math.floor(a / u) % 10 < Math.floor(b / u) % 10) n++; return n; };

const GENS = {
  // ----- Zahlen bis 10 000 -----
  readTable(k) {
    const d = { T: rnd(1, 9), H: rnd(0, 9), Z: rnd(0, 9), E: rnd(0, 9) };
    if (k % 3 === 0) d[pick(['H', 'Z', 'E'])] = 0;
    if (k % 4 === 1) { d.H = 0; d.Z = 0; }
    const n = valueOf(d);
    return { ...typed('Zähle die Plättchen in der Stellentafel.', 'Welche Zahl ist das?', numField('Zahl', n), `${d.T}T + ${d.H}H + ${d.Z}Z + ${d.E}E = ${n}`,
      ['Zähle die Plättchen in jeder Spalte: T sind die Tausender, H die Hunderter, Z die Zehner und E die Einer.', 'Eine leere Spalte bekommt die Ziffer 0.']), fig: placeTable(d), figClass: 'ptfig' };
  },
  fromParts(k) {
    const d = { T: rnd(1, 9), H: rnd(0, 9), Z: rnd(1, 9), E: rnd(1, 9) };
    if (k % 3 === 2) d[pick(['H', 'Z', 'E'])] = 0;
    let keys = ['T', 'H', 'Z', 'E'].filter(c => d[c]);
    if (k % 3) keys = shuffle(keys);
    const n = valueOf(d);
    return typed('Wie heißt die Zahl?', keys.map(c => `${d[c]}${c}`).join(' + '), numField('Zahl', n), `${partsText(d)} = ${sumText(d)} = ${n}`,
      ['Sortiere zuerst: Tausender, Hunderter, Zehner, Einer.', 'Fehlt eine Stelle, schreibst du dort eine 0.']);
  },
  expand(k) {
    let n, d, parts;
    do { n = rnd(1000, 9999); d = digitsOf(n); parts = ['T', 'H', 'Z', 'E'].filter(c => d[c]).map(c => d[c] * PLACE[c]); } while (parts.length < 3);
    if (k % 2) return typed('Welche Zahl ist es?', shuffle(parts).join(' + '), numField('Zahl', n), `${parts.join(' + ')} = ${n}`,
      'Ordne die Summanden der Größe nach: erst die Tausender, dann Hunderter, Zehner und Einer.');
    const miss = shuffle(parts.map((_, i) => i)).slice(0, 2).sort((a, b) => a - b);
    return typed('Zerlege die Zahl. Was gehört in die Lücken?', `${n} = ${parts.map((p, i) => miss.includes(i) ? '▢' : p).join(' + ')}`,
      miss.map((i, j) => numField(`${j + 1}. Lücke`, parts[i])), `${n} = ${parts.join(' + ')}`,
      ['Zerlege die Zahl in Tausender, Hunderter, Zehner und Einer.', `${n} = ${d.T}T + ${d.H}H + ${d.Z}Z + ${d.E}E`]);
  },
  bundle(k) {
    const d = { T: rnd(1, 6), H: rnd(0, 9), Z: rnd(0, 9), E: rnd(0, 9) }, big = ['H', 'Z', 'E'][k % 3];
    d[big] = rnd(11, big === 'H' ? 29 : 79);
    const n = valueOf(d), up = { H: 'T', Z: 'H', E: 'Z' }[big];
    return typed('Bündle und schreibe die Zahl.', partsText(d), numField('Zahl', n), `${partsText(d)} = ${sumText(d)} = ${n}`,
      ['Bündle: 10 Einer sind 1 Zehner, 10 Zehner sind 1 Hunderter und 10 Hunderter sind 1 Tausender.', `${d[big]}${big} = ${Math.floor(d[big] / 10)}${up} + ${d[big] % 10}${big}`]);
  },
  words(k) {
    const nums = digitPerms(k), n = nums[0], v = k % 3;
    const hint = ['Lies das Wort in Teilen: erst die Tausender, dann die Hunderter und am Ende Zehner und Einer.', 'Bei „achtundzwanzig“ hörst du die Einer (8) vor den Zehnern (2), geschrieben wird aber 28.'];
    if (v === 0) return { q: `Welche Zahl ist <b>${wordHtml(n)}</b>?`, o: nums.map(String), a: 0, x: `${numberWord(n)} = ${n}`, hint };
    if (v === 1) return { q: `Wie schreibt man <b>${n}</b> als Wort?`, o: nums.map(wordHtml), a: 0, x: `${n} = ${numberWord(n)}`, hint };
    return typed('Schreibe als Zahl.', wordHtml(n), numField('Zahl', n), `${numberWord(n)} = ${n}`, hint);
  },
  thousands(k) {
    const v = k % 4;
    if (v === 0) { const a = rnd(1, 8), b = rnd(1, 10 - a); return typed('Rechne.', `${a * 1000} + ${b * 1000}`, numField('Ergebnis', (a + b) * 1000), `${a} Tausender + ${b} Tausender sind ${a + b} Tausender, also ${fmt((a + b) * 1000)}.`, 'Rechne mit Tausendern wie mit Einern: 2 Tausender + 3 Tausender sind 5 Tausender.'); }
    if (v === 1) { const a = rnd(2, 10), b = rnd(1, a - 1); return typed('Rechne.', `${fmt(a * 1000)} − ${b * 1000}`, numField('Ergebnis', (a - b) * 1000), `${a} Tausender − ${b} Tausender sind ${a - b} Tausender, also ${(a - b) * 1000}.`, 'Rechne mit Tausendern wie mit Einern: 10 Tausender − 6 Tausender sind 4 Tausender.'); }
    if (v === 2) {
      const t = rnd(2, 10), a = rnd(1, t - 1), r = (t - a) * 1000;
      const q = pick([`${a * 1000} + ▢ = ${fmt(t * 1000)}`, `▢ + ${a * 1000} = ${fmt(t * 1000)}`, `${fmt(t * 1000)} − ▢ = ${a * 1000}`]);
      return typed('Ergänze.', q, numField('▢', r), `${a * 1000} + ${r} = ${fmt(t * 1000)}`, `Wie viele Tausender fehlen von ${a * 1000} bis ${fmt(t * 1000)}?`);
    }
    const y = rnd(2, 8) * 1000, x = rnd(1, 4) * 1000, more = Math.random() < .5 && x + y <= 10000;
    const n = more ? x + y : y - x;
    if (n <= 0) return GENS.thousands(k + 4);
    return typed('Welche Zahl ist es?', `Die Zahl ist um ${x} ${more ? 'größer' : 'kleiner'} als ${y}.`, numField('Zahl', n), `${y} ${more ? '+' : '−'} ${x} = ${fmt(n)}`,
      more ? 'Um … größer heißt: Du rechnest plus.' : 'Um … kleiner heißt: Du rechnest minus.');
  },
  moveDot(k) {
    const MOVES = [['E', 'Z'], ['Z', 'H'], ['T', 'H'], ['H', 'T'], ['T', 'Z'], ['Z', 'E'], ['H', 'Z'], ['E', 'H']];
    const [from, to] = MOVES[k % MOVES.length];
    const d = { T: rnd(2, 8), H: rnd(1, 8), Z: rnd(1, 8), E: rnd(1, 8) }, n = valueOf(d), delta = PLACE[to] - PLACE[from], m = n + delta;
    const dir = delta > 0 ? 'größer' : 'kleiner', back = delta > 0 ? 'kleiner' : 'größer', abs = Math.abs(delta);
    const lead = `Ein Plättchen wandert von den ${PLACE_NAME[from]}n zu den ${PLACE_NAME[to]}n.`;
    const x = `Bei den ${PLACE_NAME[from]}n fällt ${PLACE[from]} weg und bei den ${PLACE_NAME[to]}n kommt ${PLACE[to]} dazu. Die Zahl wird um ${abs} ${dir}: ${n} → ${m}.`;
    const hint = [`Bei den ${PLACE_NAME[from]}n fällt ${PLACE[from]} weg.`, `Bei den ${PLACE_NAME[to]}n kommt ${PLACE[to]} dazu.`];
    const fig = placeTable(d, { hl: [from, to] });
    if (k % 2 === 0) return { ...typed(lead, 'Welche Zahl entsteht?', numField('Zahl', m), x, hint), fig, figClass: 'ptfig' };
    const big = Math.max(PLACE[to], PLACE[from]);
    return { q: `${lead} Wie verändert sich die Zahl?`, o: [`um ${abs} ${dir}`, `um ${big} ${dir}`, `um ${abs} ${back}`, `um ${PLACE[to] + PLACE[from]} ${dir}`], a: 0, x, hint, fig, figClass: 'ptfig' };
  },

  // ----- Zahlenstrahl und Nachbarzahlen -----
  lineRead(k) {
    const scales = [
      () => ({ start: 0, step: 1000 }), () => ({ start: rnd(0, 9) * 1000, step: 100 }), () => ({ start: rnd(0, 9) * 1000 + rnd(0, 9) * 100, step: 10 }),
      () => ({ start: rnd(0, 9) * 1000 + pick([0, 500]), step: 50 }), () => ({ start: 0, step: 500 }),
    ];
    const sc = scales[k % 5](), f = rnd(1, 9), n = sc.start + f * sc.step, end = sc.start + 10 * sc.step;
    return { ...typed('Schau auf den Zahlenstrahl.', 'Welche Zahl gehört zum Fähnchen?', numField('Zahl', n),
      `Von ${fmt(sc.start)} bis ${fmt(end)} sind es 10 Schritte, jeder ist ${sc.step} groß. Das Fähnchen steht am ${f}. Strich, also bei ${fmt(n)}.`,
      [`Von ${fmt(sc.start)} bis ${fmt(end)} sind es 10 gleich große Schritte.`, `Ein Schritt ist ${sc.step} groß. Zähle die Striche bis zum Fähnchen.`]), fig: numberLine({ ...sc, flag: f }), figClass: 'nlfig' };
  },
  predSucc(k) {
    const v = k % 5;
    const hint = ['Der Vorgänger ist um 1 kleiner, der Nachfolger um 1 größer.', 'Steht am Ende 99 oder 999, springt der Nachfolger zum nächsten vollen Hunderter oder Tausender: 7199 → 7200.'];
    if (v < 4) {
      const n = [() => rnd(1, 9) * 1000 + rnd(0, 9) * 100 + 99, () => rnd(1, 8) * 1000 + 999, () => pick([rnd(1, 9) * 1000, rnd(11, 99) * 100]), () => rnd(1001, 9998)][v]();
      return typed('Schreibe Vorgänger und Nachfolger.', fmt(n), [numField('Vorgänger', n - 1), numField('Nachfolger', n + 1)], `Vorgänger ${fmt(n - 1)}, Zahl ${fmt(n)}, Nachfolger ${fmt(n + 1)}.`, hint);
    }
    const m = pick([rnd(1, 9) * 1000, rnd(11, 99) * 100, rnd(101, 999) * 10]), succ = Math.random() < .5, n = succ ? m - 1 : m + 1;
    return typed(`${succ ? 'Der Nachfolger' : 'Der Vorgänger'} der Zahl ist ${fmt(m)}.`, 'Wie heißt die Zahl?', numField('Zahl', n),
      succ ? `Der Nachfolger ist um 1 größer als die Zahl. Die Zahl ist also ${fmt(m)} − 1 = ${fmt(n)}.` : `Der Vorgänger ist um 1 kleiner als die Zahl. Die Zahl ist also ${fmt(m)} + 1 = ${fmt(n)}.`,
      succ ? 'Der Nachfolger kommt nach der Zahl. Die Zahl ist also um 1 kleiner.' : 'Der Vorgänger kommt vor der Zahl. Die Zahl ist also um 1 größer.');
  },
  neighbors(k) {
    const c = ['T', 'H', 'Z'][k % 3], u = PLACE[c];
    let n; do n = rnd(1001, 9989); while (n % u === 0);
    const lo = Math.floor(n / u) * u, hi = lo + u;
    return typed(`Nenne die ${NEIGHBOR[c]} von`, fmt(n), [numField('kleinerer', lo), numField('größerer', hi)], `${fmt(lo)} ${LT} ${fmt(n)} ${LT} ${fmt(hi)}`,
      [`${NEIGHBOR[c]} sind volle ${PLACE_NAME[c]}.`, `Der kleinere ist ${fmt(lo)}. Der größere kommt ${u} später.`]);
  },
  nearer(k) {
    const c = ['T', 'H', 'Z'][k % 3], u = PLACE[c];
    let n; do n = rnd(1001, 9989); while (n % u === 0);
    const lo = Math.floor(n / u) * u, hi = lo + u;
    if (k % 5 === 4) n = lo + u / 2;
    const dl = n - lo, dh = hi - n, mid = 'genau in der Mitte';
    const right = dl < dh ? fmt(lo) : dl > dh ? fmt(hi) : mid;
    return { q: `Liegt <b>${fmt(n)}</b> näher an ${fmt(lo)} oder an ${fmt(hi)}?`, o: [right, ...[fmt(lo), fmt(hi), mid].filter(o => o !== right)], a: 0,
      x: `${fmt(n)} ist ${dl} von ${fmt(lo)} und ${dh} von ${fmt(hi)} entfernt.`, hint: [`Wie weit ist es von ${fmt(lo)} bis ${fmt(n)}?`, `Die Mitte zwischen den beiden ist ${fmt(lo + u / 2)}.`] };
  },
  jumps(k) {
    const c = ['T', 'H', 'Z'][k % 3], u = PLACE[c];
    const n = c === 'T' ? rnd(1, 9) * 1000 + rnd(1, 9) * 100 : c === 'H' ? rnd(10, 99) * 100 + rnd(1, 9) * 10 : rnd(100, 999) * 10 + rnd(1, 9);
    const lo = Math.floor(n / u) * u, hi = lo + u, up = Math.random() < .5, target = up ? hi : lo, r = Math.abs(target - n);
    return typed(`Springe zum ${NEIGHBOR[c]}.`, `${fmt(n)} ${up ? '+' : '−'} ▢ = ${fmt(target)}`, numField('▢', r), `${fmt(n)} ${up ? '+' : '−'} ${r} = ${fmt(target)}`,
      [`Der ${up ? 'größere' : 'kleinere'} ${NEIGHBOR[c]} ist ${fmt(target)}.`, `Wie viel fehlt von ${fmt(n)} bis ${fmt(target)}?`]);
  },
  backForth(k) {
    const d = { T: rnd(1, 9), H: rnd(1, 8), Z: rnd(1, 8), E: rnd(1, 9) }, n = valueOf(d);
    const hint = 'Der erste Sprung geht zum Nachbarzehner, der zweite zum Nachbarhunderter und der dritte zum Nachbartausender.';
    if (k % 2 === 0) {
      const nz = Math.ceil(n / 10) * 10, nh = Math.ceil(n / 100) * 100, nt = Math.ceil(n / 1000) * 1000, j = [nz - n, nh - nz, nt - nh];
      return typed('Springe vorwärts: erst zum Nachbarzehner, dann zum Nachbarhunderter und dann zum Nachbartausender.', `${n} + ▢ + ▢ + ▢ = ${fmt(nt)}`,
        [numField(`bis ${nz}`, j[0]), numField(`bis ${nh}`, j[1]), numField(`bis ${fmt(nt)}`, j[2])], `${n} + ${j[0]} + ${j[1]} + ${j[2]} = ${fmt(nt)}`, hint);
    }
    const lz = n - d.E, lh = lz - d.Z * 10, lt = lh - d.H * 100;
    return typed('Springe zurück: erst zum Nachbarzehner, dann zum Nachbarhunderter und dann zum Nachbartausender.', `${n} − ▢ − ▢ − ▢ = ${lt}`,
      [numField(`bis ${lz}`, d.E), numField(`bis ${lh}`, d.Z * 10), numField(`bis ${lt}`, d.H * 100)], `${n} − ${d.E} − ${d.Z * 10} − ${d.H * 100} = ${lt}`, hint);
  },
  middle(k) {
    let a, d;
    do {
      [() => { a = rnd(1, 7) * 1000; d = pick([2000, 3000, 4000, 6000]); }, () => { a = rnd(10, 95) * 100; d = pick([200, 400, 600, 800]); },
        () => { a = rnd(1, 7) * 1000 + pick([250, 750, 900, 950, 130]); d = pick([100, 200, 2000, 4000]); }][k % 3]();
    } while (a + d > 10000);
    const m = a + d / 2;
    return { ...typed('Welche Zahl liegt genau in der Mitte?', `${fmt(a)} und ${fmt(a + d)}`, numField('Mitte', m), `Der Abstand ist ${fmt(d)}, die Hälfte davon ${fmt(d / 2)}. ${fmt(a)} + ${fmt(d / 2)} = ${fmt(m)}.`,
      [`Der Abstand ist ${fmt(d)}.`, `Die Hälfte davon ist ${fmt(d / 2)}. Rechne ${fmt(a)} + ${fmt(d / 2)}.`]), fig: numberLine({ start: a, step: d / 10, flag: 5 }), figClass: 'nlfig' };
  },
  sequence(k) {
    const rules = [[50, () => rnd(20, 150) * 50], [-1111, () => pick([9999, 8888])], [-25, () => rnd(40, 380) * 25], [750, () => rnd(0, 6) * 250], [200, () => rnd(10, 90) * 100 + rnd(0, 9) * 10], [-500, () => rnd(14, 20) * 500], [125, () => rnd(0, 40) * 125]];
    const [r, start] = rules[k % rules.length], t = [start()];
    for (let i = 1; i < 5; i++) t.push(t[i - 1] + r);
    if (t.some(x => x < 0 || x > 10000)) return GENS.sequence(k);
    const op = r > 0 ? '+' : '−', abs = Math.abs(r);
    return typed('Finde die Regel und setze die Zahlenfolge fort.', `${t.slice(0, 4).map(fmt).join(', ')}, ▢`, numField('nächste Zahl', t[4]),
      `Die Regel heißt ${op}${abs}: ${fmt(t[3])} ${op} ${abs} = ${fmt(t[4])}.`, ['Rechne aus, wie viel von einer Zahl zur nächsten dazukommt oder wegfällt.', `Die Regel heißt ${op}${abs}.`]);
  },

  // ----- Vergleichen und ordnen -----
  cmpSign(k) {
    const [a, b] = cmpPair(k), o = [`${LT} (ist kleiner als)`, `${GT} (ist größer als)`, '= (ist gleich)'];
    return { kind: 'mc', q: `<span class="cmpq">${fmt(a)} <b>?</b> ${fmt(b)}</span>`, o, a: a < b ? 0 : a > b ? 1 : 2,
      x: a === b ? 'Beide Zahlen sind gleich.' : `${fmt(a)} ${relWord(a, b)} ${fmt(b)}, also ${fmt(a)} ${relSign(a, b)} ${fmt(b)}. Die Spitze zeigt zur kleineren Zahl.`, hint: CMP_HINT };
  },
  cmpTrue(k) {
    const [a, b] = cmpPair(k), ok = Math.random() < .5;
    const wrong = a === b ? pick([LT, GT]) : a < b ? pick([GT, '=']) : pick([LT, '=']);
    const words = { [LT]: 'ist kleiner als', [GT]: 'ist größer als', '=': 'ist gleich' };
    const sign = ok ? relSign(a, b) : wrong;
    return { kind: 'swipe', t: k % 2 ? `${fmt(a)} ${words[sign]} ${fmt(b)}` : `${fmt(a)} ${sign} ${fmt(b)}`, ok, prompt: 'Stimmt das?', yes: 'Richtig', no: 'Falsch',
      x: `Richtig ist: ${fmt(a)} ${relSign(a, b)} ${fmt(b)}, denn ${fmt(a)} ${relWord(a, b)} ${fmt(b)}.` };
  },
  cmpFill(k) {
    const v = k % 3, bad = { ok: false };
    if (v < 2) {
      const a = rnd(1000, 9000), less = v === 0;
      const check = x => isNaN(x) || x > 10000 ? bad : less ? (x > a ? { ok: true } : { ok: false, hint: `Deine Zahl ist nicht größer als ${a}. Die Spitze zeigt zur kleineren Zahl, rechts muss also eine größere stehen.` })
        : (x < a ? { ok: true } : { ok: false, hint: `Deine Zahl ist nicht kleiner als ${a}. Die offene Seite zeigt zur größeren Zahl, rechts muss also eine kleinere stehen.` });
      const ex = less ? Math.min(10000, a + rnd(1, 9) * 10) : a - rnd(1, 9) * 10;
      return typed('Schreibe eine passende Zahl.', `${a} ${less ? LT : GT} ▢`, numField('Zahl', ex, { check, sol: `zum Beispiel ${fmt(ex)}` }),
        less ? `${a} ${LT} ▢ heißt: ${a} ist kleiner als die Zahl. Rechts muss also eine größere Zahl stehen.` : `${a} ${GT} ▢ heißt: ${a} ist größer als die Zahl. Rechts muss also eine kleinere Zahl stehen.`,
        [less ? '&lt; heißt „ist kleiner als“.' : '&gt; heißt „ist größer als“.', 'Die Spitze zeigt immer zur kleineren Zahl.']);
    }
    const lo = rnd(10, 95) * 100 + pick([0, 30, 50]), hi = lo + pick([100, 70, 80, 50]), ex = lo + Math.floor((hi - lo) / 2);
    const check = x => ({ ok: x > lo && x < hi });
    const q = Math.random() < .5 ? `${lo} ${LT} ▢ ${LT} ${hi}` : `${hi} ${GT} ▢ ${GT} ${lo}`;
    return typed('Schreibe eine passende Zahl.', q, numField('Zahl', ex, { check, sol: `zum Beispiel ${ex}` }), `Die Zahl muss größer als ${lo} und kleiner als ${hi} sein.`,
      [`Die Zahl liegt zwischen ${lo} und ${hi}.`, `Probiere die Mitte: ${ex}.`]);
  },
  biggest(k) {
    const nums = digitPerms(k), big = k % 2 === 0, best = big ? Math.max(...nums) : Math.min(...nums);
    return { q: `Welche Zahl ist am <b>${big ? 'größten' : 'kleinsten'}</b>?`, o: [best, ...nums.filter(n => n !== best)].map(String), a: 0,
      x: `${nums.slice().sort((a, b) => a - b).join(` ${LT} `)}`, hint: CMP_HINT };
  },
  orderNums(k) {
    const base = rnd(1, 9) * 1000 + rnd(0, 6) * 100, set = new Set();
    while (set.size < 5) set.add(base + rnd(0, 3) * 100 + rnd(0, 9) * 10 + rnd(0, 9));
    const asc = [...set].sort((a, b) => a - b), up = k % 2 === 0, items = (up ? asc : asc.slice().reverse()).map(String);
    return { kind: 'order', q: `Ordne der Größe nach. Beginne mit der ${up ? 'kleinsten' : 'größten'} Zahl.`, items,
      x: items.join(` ${up ? LT : GT} `), hint: ['Die Tausender sind gleich. Vergleiche die Hunderter, dann die Zehner.', CMP_HINT[0]] };
  },
  between(k) {
    const lo = rnd(10, 95) * 100 + pick([0, 50]), hi = lo + pick([100, 80, 70]);
    const inside = new Set(); while (inside.size < 3) inside.add(rnd(lo + 1, hi - 1));
    const o = [...inside, lo, hi + rnd(1, 30), lo - rnd(1, 30)].map(String);
    const q = k % 2 ? `${hi} ${GT} ▢ ${GT} ${lo}` : `${lo} ${LT} ▢ ${LT} ${hi}`;
    return { kind: 'multi', q: `Welche Zahlen passen? <span class="cmpq">${q}</span>`, o, right: [0, 1, 2], x: `Es passen alle Zahlen, die größer als ${lo} und kleiner als ${hi} sind. ${lo} selbst passt nicht.`,
      hint: [`Die Zahl muss größer als ${lo} sein.`, `Und sie muss kleiner als ${hi} sein.`] };
  },
  digitCards(k) {
    let ds = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
    if (k % 3 === 2) ds[3] = 0;
    const big = k % 2 === 0, desc = ds.slice().sort((a, b) => b - a), asc = ds.slice().sort((a, b) => a - b);
    if (!big && asc[0] === 0) [asc[0], asc[1]] = [asc[1], asc[0]];
    const n = +(big ? desc : asc).join('');
    return typed(`Lege mit den Ziffernkarten ${cards(shuffle(ds))}`, `die ${big ? 'größte' : 'kleinste'} vierstellige Zahl.`, numField('Zahl', n), `Die ${big ? 'größte' : 'kleinste'} Zahl ist ${n}.`,
      big ? 'Die größte Ziffer kommt nach vorn zu den Tausendern, dann die nächstkleinere und so weiter.' : ['Die kleinste Ziffer kommt nach vorn zu den Tausendern, dann die nächstgrößere.', 'Eine vierstellige Zahl darf nicht mit 0 anfangen.']);
  },

  // ----- Rechnen bis 10 000 -----
  overT(k) {
    const T = rnd(0, 8), h = rnd(2, 9);
    if (k % 2 === 0) {
      const a = T * 1000 + h * 100, b = rnd(11 - h, 9) * 100, s = a + b, next = (T + 1) * 1000;
      return typed('Rechne über den Tausender.', `${a} + ${b}`, numField('Ergebnis', s), `${a} + ${next - a} = ${next}, ${next} + ${b - (next - a)} = ${s}`,
        [`Rechne erst bis ${next}: ${a} + ${next - a} = ${next}.`, `Dann noch ${b - (next - a)} dazu.`]);
    }
    const a = (T + 1) * 1000 + rnd(1, 8) * 100, hh = a % 1000 / 100, b = rnd(hh + 1, 9) * 100, full = a - a % 1000;
    return typed('Rechne über den Tausender.', `${a} − ${b}`, numField('Ergebnis', a - b), `${a} − ${a - full} = ${full}, ${full} − ${b - (a - full)} = ${a - b}`,
      [`Rechne erst bis ${full}: ${a} − ${a - full} = ${full}.`, `Dann noch ${b - (a - full)} weiter zurück.`]);
  },
  overH(k) {
    const a0 = rnd(10, 98) * 100, z = rnd(2, 9);
    if (k % 2 === 0) {
      const a = a0 + z * 10, b = rnd(11 - z, 9) * 10, next = a0 + 100;
      return typed('Rechne über den Hunderter.', `${a} + ${b}`, numField('Ergebnis', a + b), `${a} + ${next - a} = ${next}, ${next} + ${b - (next - a)} = ${a + b}`,
        [`Rechne erst bis ${next}: ${a} + ${next - a} = ${next}.`, `Dann noch ${b - (next - a)} dazu.`]);
    }
    const zz = rnd(1, 8), a = a0 + zz * 10, b = rnd(zz + 1, 9) * 10;
    return typed('Rechne über den Hunderter.', `${a} − ${b}`, numField('Ergebnis', a - b), `${a} − ${zz * 10} = ${a0}, ${a0} − ${b - zz * 10} = ${a - b}`,
      [`Rechne erst bis ${a0}: ${a} − ${zz * 10} = ${a0}.`, `Dann noch ${b - zz * 10} weiter zurück.`]);
  },
  ownWay(k) {
    const v = k % 4;
    if (v === 0) {
      let a, b; do { a = rnd(41, 98) * 10; b = rnd(41, 98) * 10; } while (a + b <= 1000 || a % 100 === 0 || b % 100 === 0);
      const h = b - b % 100;
      return typed('Rechne auf deinem Weg.', `${a} + ${b}`, numField('Ergebnis', a + b), `${a} + ${h} = ${a + h}, ${a + h} + ${b % 100} = ${a + b}`, [`Zerlege ${b} in ${h} und ${b % 100}.`, `${a} + ${h} = ${a + h}`]);
    }
    if (v === 1) {
      let a, b; do { a = rnd(110, 199) * 10; b = rnd(31, 98) * 10; } while (a - b < 100 || b % 100 === 0 || a % 100 >= b % 100);
      const h = b - b % 100;
      return typed('Rechne auf deinem Weg.', `${a} − ${b}`, numField('Ergebnis', a - b), `${a} − ${h} = ${a - h}, ${a - h} − ${b % 100} = ${a - b}`, [`Zerlege ${b} in ${h} und ${b % 100}.`, `${a} − ${h} = ${a - h}`]);
    }
    if (v === 2) {
      const a = rnd(1, 6) * 1000 + (Math.random() < .5 ? 0 : rnd(1, 5) * 100), b = rnd(1000, 9000 - a);
      if (digitsOf(b).H + a % 1000 / 100 >= 10) return GENS.ownWay(k);
      return typed('Rechne.', `${a} + ${b}`, numField('Ergebnis', a + b), `${a} + ${b} = ${a + b}`, 'Addiere Stelle für Stelle: Tausender zu Tausendern, Hunderter zu Hundertern.');
    }
    const a = rnd(3, 9) * 1000, b = rnd(1001, a - 100);
    return typed('Rechne.', `${a} − ${b}`, numField('Ergebnis', a - b), `${a} − ${b} = ${a - b}. Probe: ${a - b} + ${b} = ${a}.`,
      [`Ziehe erst die Tausender ab: ${a} − ${b - b % 1000} = ${a - (b - b % 1000)}.`, `Dann noch ${b % 1000} weniger.`]);
  },
  smart(k) {
    const c = rnd(2, 9), b = c * 100 - 10;
    if (k % 2 === 0) {
      const a = rnd(10, 90) * 100 + rnd(1, 9) * 10;
      if (a + b > 9999) return GENS.smart(k + 2);
      return typed('Rechne geschickt.', `${a} + ${b}`, numField('Ergebnis', a + b), `${a} + ${c * 100} = ${a + c * 100}, dann − 10 = ${a + b}`,
        [`${b} ist fast ${c * 100}.`, `Rechne erst + ${c * 100} und dann − 10.`]);
    }
    const a = rnd(Math.ceil((b + 200) / 10), 999) * 10;
    return typed('Rechne geschickt.', `${a} − ${b}`, numField('Ergebnis', a - b), `${a} − ${c * 100} = ${a - c * 100}, dann + 10 = ${a - b}`,
      [`${b} ist fast ${c * 100}.`, `Rechne erst − ${c * 100}. Du hast 10 zu viel abgezogen, also rechnest du danach + 10.`]);
  },
  writtenAdd(k) {
    let a, b;
    do { a = rnd(1000, 8500); b = k % 3 === 2 ? rnd(101, 999) : rnd(1000, 9999 - a); } while (a + b > 9999 || carries(a, b) < (k % 3 === 2 ? 1 : 2));
    return { ...typed('Rechne schriftlich.', 'Wie heißt die Summe?', numField('Summe', a + b), addSteps(a, b),
      ['Rechne von rechts nach links: erst die Einer, dann die Zehner, Hunderter und Tausender.', 'Ist eine Spalte 10 oder mehr, schreibst du nur die Einer hin und nimmst 1 als Übertrag in die nächste Spalte mit.']),
      fig: columnCalc(a, b, '+'), figClass: 'ccfig' };
  },
  writtenSub(k) {
    let a, b;
    do { a = rnd(2000, 9999); b = k % 3 === 2 ? rnd(101, 999) : rnd(1000, a - 100); } while (borrows(a, b) < 1);
    return { ...typed('Rechne schriftlich.', 'Wie heißt die Differenz?', numField('Differenz', a - b), `${a} − ${b} = ${a - b}. Probe: ${a - b} + ${b} = ${a}.`,
      ['Rechne von rechts nach links, Stelle für Stelle, so wie ihr es in der Schule gelernt habt.', `Mach die Probe: Dein Ergebnis + ${b} muss ${a} ergeben.`]),
      fig: columnCalc(a, b, '−'), figClass: 'ccfig' };
  },

  // ----- Zeit -----
  hToMin(k) {
    const v = k % 4, h = rnd(2, 9);
    if (v === 0) return typed('Wandle in Minuten um.', `${h} h`, numField('min', h * 60), `${h} · 60 min = ${h * 60} min`, '1 h = 60 min');
    if (v === 1) { const m = rnd(1, 59); return typed('Wandle in Minuten um.', `${h} h ${m} min`, numField('min', h * 60 + m), `${h} h = ${h * 60} min, dazu ${m} min ergibt ${h * 60 + m} min.`, ['1 h = 60 min', `${h} h = ${h * 60} min`]); }
    if (v === 2) { const [f, m] = pick([['¼', 15], ['½', 30], ['¾', 45]]), hh = rnd(1, 9); return typed('Wandle in Minuten um.', `${hh} ${f} h`, numField('min', hh * 60 + m), `${hh} h = ${hh * 60} min und ${f} h = ${m} min, zusammen ${hh * 60 + m} min.`, ['¼ h = 15 min, ½ h = 30 min, ¾ h = 45 min', `${hh} h = ${hh * 60} min`]); }
    const t = h * 60 + rnd(1, 59);
    return typed('Wandle in Stunden und Minuten um.', `${t} min`, durFields(t), `${t} min = ${durStr(t)}`, ['60 min sind 1 h.', `${h} · 60 min = ${h * 60} min`]);
  },
  minToS(k) {
    const v = k % 3, m = rnd(1, 9);
    if (v === 0) return typed('Wandle in Sekunden um.', `${m} min`, numField('s', m * 60), `${m} · 60 s = ${m * 60} s`, '1 min = 60 s');
    if (v === 1) { const s = rnd(1, 59); return typed('Wandle in Sekunden um.', `${m} min ${s} s`, numField('s', m * 60 + s), `${m} min = ${m * 60} s, dazu ${s} s ergibt ${m * 60 + s} s.`, ['1 min = 60 s', `${m} min = ${m * 60} s`]); }
    const mm = rnd(0, 9);
    return typed('Wandle in Sekunden um.', `${mm || ''} ½ min`.trim(), numField('s', mm * 60 + 30), `${mm ? `${mm} min = ${mm * 60} s und ` : ''}½ min = 30 s${mm ? `, zusammen ${mm * 60 + 30} s` : ''}.`, ['½ min = 30 s', '1 min = 60 s']);
  },
  sToMinS(k) {
    let t; do t = k % 2 ? rnd(61, 299) : rnd(300, 1000); while (t % 60 === 0);
    const m = Math.floor(t / 60), s = t % 60;
    return typed('Wandle in Minuten und Sekunden um.', `${t} s`, [numField('min', m), numField('s', s)], `${m} · 60 s = ${m * 60} s, es bleiben ${s} s übrig. ${t} s = ${m} min ${s} s.`,
      ['60 s = 1 min. Wie oft passt 60 in die Zahl?', `${m} · 60 s = ${m * 60} s, wie viele Sekunden bleiben übrig?`]);
  },
  later(k) {
    const v = k % 6;
    const [txt, d, say] = v < 4 ? DURS[v] : v === 4 ? (m => [`${m} min`, m, ''])(rnd(21, 59)) : (h => (m => [`${h} h ${m} min`, h * 60 + m, ''])(rnd(5, 55)))(rnd(1, 3));
    const dm = d % 60 || 60, h = rnd(6, 19), m = Math.random() < .75 ? rnd(Math.max(1, 61 - dm), 59) : rnd(0, 59);
    const end = h * 60 + m + d, eh = Math.floor(end / 60), em = end % 60;
    return typed(`Wie spät ist es in ${txt}?`, tstr(h, m), timeFields(eh, em), `${say ? say + ' ' : ''}${tstr(h, m)} + ${durStr(d)} = ${tstr(eh, em)}.`,
      [DUR_HINT, m ? `Rechne zuerst bis zur vollen Stunde: Bis ${tstr(h + 1, 0)} sind es ${60 - m} min.` : `Rechne ${durStr(d)} dazu.`]);
  },
  earlier(k) {
    const v = k % 5;
    const [txt, d, say] = v < 3 ? DURS[[1, 0, 2][v]] : v === 3 ? (m => [`${m} min`, m, ''])(rnd(21, 59)) : (m => [`1 h ${m} min`, 60 + m, ''])(rnd(5, 55));
    const dm = d % 60 || 30, h = rnd(7, 21), m = Math.random() < .75 ? rnd(0, dm - 1) : rnd(0, 59);
    const start = h * 60 + m - d, sh = Math.floor(start / 60), sm = start % 60;
    return typed(`Wie spät war es vor ${txt}?`, tstr(h, m), timeFields(sh, sm), `${say ? say + ' ' : ''}${tstr(h, m)} − ${durStr(d)} = ${tstr(sh, sm)}.`,
      [DUR_HINT, m ? `Rechne zuerst zurück bis zur vollen Stunde: Bis ${tstr(h, 0)} sind es ${m} min.` : `Rechne ${durStr(d)} zurück.`]);
  },
  span(k) {
    const h1 = rnd(6, 17), m1 = rnd(10, 59), d = rnd(70, 230), end = h1 * 60 + m1 + d, h2 = Math.floor(end / 60), m2 = end % 60;
    const a = 60 - m1, full = h2 - h1 - 1;
    const steps = [`${tstr(h1, m1)} → ${tstr(h1 + 1, 0)}: ${a} min`, full ? `${tstr(h1 + 1, 0)} → ${tstr(h2, 0)}: ${full} h` : '', m2 ? `${tstr(h2, 0)} → ${tstr(h2, m2)}: ${m2} min` : ''].filter(Boolean);
    return typed('Wie viel Zeit ist vergangen?', `${tstr(h1, m1)} bis ${tstr(h2, m2)}`, durFields(d), `${steps.join('<br>')}<br>Zusammen: ${durStr(d)}`,
      [`Springe zuerst zur nächsten vollen Stunde: Von ${tstr(h1, m1)} bis ${tstr(h1 + 1, 0)} sind es ${a} min.`, `Zähle dann die vollen Stunden bis ${tstr(h2, 0)} und zum Schluss die Minuten bis ${tstr(h2, m2)}.`]);
  },
  clock(k) {
    const [txt, d, say] = k % 2 === 0 ? DURS[2] : DURS[[0, 1, 3][(k >> 1) % 3]];
    const h = rnd(1, 12), m = rnd(0, 11) * 5, end = h * 60 + m + d, eh = Math.floor(end / 60) % 12 || 12, em = end % 60;
    return { ...typed(`Wie spät ist es in ${txt}?`, 'Lies die Uhr ab und rechne.', timeFields(eh, em, true), `Die Uhr zeigt ${tstr(h, m)}. ${say} Also ist es dann ${tstr(eh, em)}.`,
      ['Der kurze Zeiger zeigt die Stunde, der lange Zeiger die Minuten.', `Die Uhr zeigt ${tstr(h, m)}.`, say]), fig: clockFace(h, m), figClass: 'ckfig' };
  },
};

// The quiz type for generated levels: { type: 'gen', gen: 'name', n: tasks per round }.
const GEN_QUIZ = {
  keys: lv => [...Array(lv.n || 8).keys()],
  item: (lv, k, ref) => {
    const g = GENS[lv.gen]; if (!g) return null;
    const it = g(+k);
    return it.kind ? { ...it, ref } : mcFrom(it, ref, { fig: it.fig, figClass: it.figClass, hint: it.hint });
  },
};
