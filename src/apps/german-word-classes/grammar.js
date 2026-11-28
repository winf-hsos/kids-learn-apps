// German grammar helpers for the year 6 test on word classes and tenses: a small verb engine that
// conjugates the verbs from the class material in all six tenses, strict answer judges, a "tap the
// words" board kind for the "Markiere …" tasks, and the generators behind the endless levels.
// UI text is German on purpose.

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const others = (all, right, n = 3) => shuffle(all.filter(x => x !== right)).slice(0, n);

// ---------------------------------------------------------------------------
// Verbs: [infinitive, preterite (1st/3rd sg), participle II, auxiliary h|s, class w|s|m, overrides]
// Classes follow the folder: w = schwach (-te), s = stark (vowel change), m = gemischt (both).
// Overrides: du/er = present forms with vowel change, pdu = preterite "du" form.
// ---------------------------------------------------------------------------
const VERB_ROWS = [
  ['lachen', 'lachte', 'gelacht', 'h', 'w'], ['spielen', 'spielte', 'gespielt', 'h', 'w'], ['erzählen', 'erzählte', 'erzählt', 'h', 'w'],
  ['gucken', 'guckte', 'geguckt', 'h', 'w'], ['verstecken', 'versteckte', 'versteckt', 'h', 'w'], ['weinen', 'weinte', 'geweint', 'h', 'w'],
  ['kochen', 'kochte', 'gekocht', 'h', 'w'], ['üben', 'übte', 'geübt', 'h', 'w'], ['kaufen', 'kaufte', 'gekauft', 'h', 'w'],
  ['hören', 'hörte', 'gehört', 'h', 'w'], ['antworten', 'antwortete', 'geantwortet', 'h', 'w'], ['landen', 'landete', 'gelandet', 's', 'w'],
  ['entdecken', 'entdeckte', 'entdeckt', 'h', 'w'], ['erleben', 'erlebte', 'erlebt', 'h', 'w'], ['schminken', 'schminkte', 'geschminkt', 'h', 'w'],
  ['reisen', 'reiste', 'gereist', 's', 'w'], ['lernen', 'lernte', 'gelernt', 'h', 'w'], ['sagen', 'sagte', 'gesagt', 'h', 'w'],
  ['träumen', 'träumte', 'geträumt', 'h', 'w'], ['erklären', 'erklärte', 'erklärt', 'h', 'w'], ['siegen', 'siegte', 'gesiegt', 'h', 'w'],
  ['schauen', 'schaute', 'geschaut', 'h', 'w'], ['machen', 'machte', 'gemacht', 'h', 'w'], ['mustern', 'musterte', 'gemustert', 'h', 'w'],
  ['gewinnen', 'gewann', 'gewonnen', 'h', 's'], ['sehen', 'sah', 'gesehen', 'h', 's', { du: 'siehst', er: 'sieht' }],
  ['schlafen', 'schlief', 'geschlafen', 'h', 's', { du: 'schläfst', er: 'schläft' }], ['laufen', 'lief', 'gelaufen', 's', 's', { du: 'läufst', er: 'läuft' }],
  ['schreiben', 'schrieb', 'geschrieben', 'h', 's'], ['kommen', 'kam', 'gekommen', 's', 's'], ['singen', 'sang', 'gesungen', 'h', 's'],
  ['vergessen', 'vergaß', 'vergessen', 'h', 's', { du: 'vergisst', er: 'vergisst' }], ['fallen', 'fiel', 'gefallen', 's', 's', { du: 'fällst', er: 'fällt' }],
  ['springen', 'sprang', 'gesprungen', 's', 's'], ['lesen', 'las', 'gelesen', 'h', 's', { du: 'liest', er: 'liest' }],
  ['schwimmen', 'schwamm', 'geschwommen', 's', 's'], ['helfen', 'half', 'geholfen', 'h', 's', { du: 'hilfst', er: 'hilft' }],
  ['befehlen', 'befahl', 'befohlen', 'h', 's', { du: 'befiehlst', er: 'befiehlt' }], ['verlieren', 'verlor', 'verloren', 'h', 's'],
  ['kriechen', 'kroch', 'gekrochen', 's', 's'], ['sitzen', 'saß', 'gesessen', 'h', 's'], ['fliegen', 'flog', 'geflogen', 's', 's'],
  ['trinken', 'trank', 'getrunken', 'h', 's'], ['finden', 'fand', 'gefunden', 'h', 's'], ['essen', 'aß', 'gegessen', 'h', 's', { du: 'isst', er: 'isst' }],
  ['wachsen', 'wuchs', 'gewachsen', 's', 's', { du: 'wächst', er: 'wächst' }], ['treffen', 'traf', 'getroffen', 'h', 's', { du: 'triffst', er: 'trifft' }],
  ['sprechen', 'sprach', 'gesprochen', 'h', 's', { du: 'sprichst', er: 'spricht' }], ['gehen', 'ging', 'gegangen', 's', 's'],
  ['erziehen', 'erzog', 'erzogen', 'h', 's'], ['schreien', 'schrie', 'geschrien', 'h', 's'], ['rufen', 'rief', 'gerufen', 'h', 's'],
  ['denken', 'dachte', 'gedacht', 'h', 'm'], ['bringen', 'brachte', 'gebracht', 'h', 'm'], ['kennen', 'kannte', 'gekannt', 'h', 'm'],
  ['rennen', 'rannte', 'gerannt', 's', 'm'], ['brennen', 'brannte', 'gebrannt', 'h', 'm'], ['nennen', 'nannte', 'genannt', 'h', 'm'],
  ['sein', 'war', 'gewesen', 's', 's'], ['haben', 'hatte', 'gehabt', 'h', 'w'], ['werden', 'wurde', 'geworden', 's', 's'],
];
const VERBS = Object.fromEntries(VERB_ROWS.map(([inf, pret, p2, aux, cls, o = {}]) => [inf, { inf, pret, p2, aux, cls, ...o }]));
// Verbs that the generators ask about (sein, haben and werden only appear as helpers or on purpose).
const GEN_VERBS = VERB_ROWS.map(r => r[0]).filter(v => !['haben', 'werden'].includes(v));

const PERSONS = [
  { p: 'ich', name: '1. Person Singular' }, { p: 'du', name: '2. Person Singular' }, { p: 'er', name: '3. Person Singular' },
  { p: 'wir', name: '1. Person Plural' }, { p: 'ihr', name: '2. Person Plural' }, { p: 'sie', name: '3. Person Plural' },
];
const TENSES = ['Präsens', 'Präteritum', 'Perfekt', 'Plusquamperfekt', 'Futur I', 'Futur II'];
// Order on the timeline in the folder: Plusquamperfekt, Präteritum, Perfekt, Präsens, Futur II, Futur I.
const TIMELINE = ['Plusquamperfekt', 'Präteritum', 'Perfekt', 'Präsens', 'Futur II', 'Futur I'];
const CLASS_NAME = { w: 'schwach', s: 'stark', m: 'gemischt' };

const IRREG_PRES = {
  sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
  haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
  werden: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'],
};
const stemOf = inf => inf.endsWith('en') ? inf.slice(0, -2) : inf.slice(0, -1);
const sibilant = s => /(s|ß|z|x)$/.test(s);

function present(inf, pi) {
  if (IRREG_PRES[inf]) return IRREG_PRES[inf][pi];
  const v = VERBS[inf], st = stemOf(inf), td = /[td]$/.test(st);
  const reg = [st + 'e', st + (td ? 'est' : sibilant(st) ? 't' : 'st'), st + (td ? 'et' : 't'), inf, st + (td ? 'et' : 't'), inf][pi];
  if (pi === 1 && v.du) return v.du;
  if (pi === 2 && v.er) return v.er;
  return reg;
}
function preterite(inf, pi) {
  const v = VERBS[inf], P = v.pret, e = P.endsWith('e');
  if (pi === 0 || pi === 2) return P;
  if (pi === 1) return v.pdu || (e ? P + 'st' : /(s|ß|z|t|d)$/.test(P) ? P + 'est' : P + 'st');
  if (pi === 4) return e ? P + 't' : /[td]$/.test(P) ? P + 'et' : P + 't';
  return e ? P + 'n' : P + 'en';
}
const AUX_INF = { h: 'haben', s: 'sein' };
// The finite verb form in a tense, without the pronoun.
function verbForm(inf, pi, tense) {
  const v = VERBS[inf], aux = AUX_INF[v.aux];
  switch (tense) {
    case 'Präsens': return present(inf, pi);
    case 'Präteritum': return preterite(inf, pi);
    case 'Perfekt': return `${present(aux, pi)} ${v.p2}`;
    case 'Plusquamperfekt': return `${preterite(aux, pi)} ${v.p2}`;
    case 'Futur I': return `${present('werden', pi)} ${inf}`;
    case 'Futur II': return `${present('werden', pi)} ${v.p2} ${aux}`;
  }
}
const withPron = (pi, form) => `${PERSONS[pi].p} ${form}`;

// How each tense is built, as in the folder ("Das Tempus des Verbs").
const BUILD = {
  'Präsens': 'Verbstamm + Personalendung',
  'Präteritum': 'schwach: Stamm + „-te“ · stark: neuer Stammvokal · gemischt: beides',
  'Perfekt': 'Personalform von „haben“/„sein“ im Präsens + Partizip II',
  'Plusquamperfekt': 'Personalform von „haben“/„sein“ im Präteritum + Partizip II',
  'Futur I': 'Personalform von „werden“ + Infinitiv',
  'Futur II': 'Personalform von „werden“ + Partizip II + Infinitiv von „haben“/„sein“',
};

// ---------------------------------------------------------------------------
// Strict answer judges. Verb forms and spellings must be exact (no typo tolerance, ß counts);
// a typed pronoun in front is ignored.
// ---------------------------------------------------------------------------
const clean = s => String(s).trim().replace(/[„“"!.?]/g, '').replace(/\s+/g, ' ');
function formJudge(accepts, { pron = '', caseSensitive = false } = {}) {
  const norm1 = s => { let t = clean(s); if (!caseSensitive) t = t.toLowerCase(); return t; };
  const acc = accepts.map(norm1);
  return text => {
    let t = norm1(text);
    if (pron) for (const p of [].concat(pron)) if (t.toLowerCase().startsWith(p.toLowerCase() + ' ')) t = t.slice(p.length + 1);
    if (acc.includes(t)) return { ok: true };
    const loose = x => x.toLowerCase().replace(/ß/g, 'ss');
    if (acc.some(a => loose(a) === loose(t))) return { ok: false, hint: caseSensitive && acc.some(a => a.toLowerCase() === t.toLowerCase()) ? 'Achte auf die Groß- und Kleinschreibung.' : 'Achte auf ß und ss.' };
    return { ok: false };
  };
}
// A typed field for a verb form: label "du …", answer without the pronoun.
function formField(label, sol, pron, alts = []) {
  return { label, sol, judge: formJudge([sol, ...alts], { pron }) };
}

// ---------------------------------------------------------------------------
// Board kind "tap": tap every word of a kind in a sentence. Targets are written in [brackets];
// a target may span several words ([nachdem er]). Punctuation stays outside the buttons.
// ---------------------------------------------------------------------------
function tapTokens(s) {
  const out = [];
  for (const m of s.matchAll(/\[([^\]]+)\]([^\s\[]*)|([^\s\[]+)/g)) {
    if (m[1] !== undefined) out.push({ w: m[1], tail: m[2] || '', hit: true });
    else { const t = m[3].match(/^([„"(]*)(.*?)([.,!?;:“")]*)$/); out.push({ head: t[1], w: t[2], tail: t[3], hit: false }); }
  }
  return out.filter(t => t.w);
}
const TAP_BOARD = {
  tap: {
    body: it => {
      it._tok = tapTokens(it.s);
      return `<p class="muted" style="margin:0 0 8px">${it.how || 'Tippe alle passenden Wörter an.'}</p><div class="tap-sent">${it._tok.map((t, i) =>
        `${t.head || ''}<button class="tapw" data-i="${i}" type="button">${t.w}</button>${t.tail ? `<span class="tail">${t.tail}</span>` : ''}`).join(' ')}</div>`;
    },
    bind(it, ready) {
      const on = new Set();
      $$('.tapw').forEach(b => b.onclick = () => {
        const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i);
        b.classList.toggle('on', on.has(i)); Sound.click(); ready(on.size > 0);
      });
      return () => {
        const hits = it._tok.map((t, i) => on.has(i) === t.hit);
        $$('.tapw').forEach(b => { const i = +b.dataset.i, t = it._tok[i]; if (t.hit) b.classList.add(on.has(i) ? 'right' : 'missed'); else if (on.has(i)) b.classList.add('wrong'); });
        return hits;
      };
    },
    sol: it => tapTokens(it.s).filter(t => t.hit).map(t => t.w).join(', '),
  },
};

// ---------------------------------------------------------------------------
// Word classes for "Welche Wortart?": sentences with one tag per word.
// N Nomen, V Verb, A Adjektiv, R Artikel, P Pronomen, Pr Präposition, K Konjunktion, Ad Adverb.
// The first three come from the test page in the workbook (S. 40), the rest follow its style.
// ---------------------------------------------------------------------------
const WC = { N: 'Nomen', V: 'Verb', A: 'Adjektiv', R: 'Artikel', P: 'Pronomen', Pr: 'Präposition', K: 'Konjunktion', Ad: 'Adverb' };
const WC_HINT = {
  N: ['Kannst du einen Artikel davorsetzen? Wird es großgeschrieben?'],
  V: ['Kannst du das Wort konjugieren (ich …, du …)?'],
  A: ['Sagt das Wort, <b>wie</b> etwas ist? Kannst du es steigern?'],
  R: ['der, die, das, ein, eine und ihre gebeugten Formen sind Begleiter des Nomens.'],
  P: ['Steht das Wort <b>für</b> ein Nomen oder zeigt es, wem etwas gehört?'],
  Pr: ['Unveränderbar und steht vor einem Nomen oder Pronomen: in, auf, mit, wegen, nach …'],
  K: ['Unveränderbar und verbindet Wörter oder Sätze: und, aber, weil, dass …'],
  Ad: ['Unveränderbar und sagt, wann, wo, warum oder wie etwas geschieht, kann allein vor dem Verb stehen.'],
};
const WC_SENTENCES = [
  'Ein/R Vogel/N fliegt/V auf/Pr den/R Baum/N',
  'Max/N bekam/V einen/R riesigen/A Ärger/N',
  'Zu/Pr Mitternacht/N erschreckte/V er/P die/R Mädchen/N der/R Parallelklasse/N',
  'Lasst/V uns/P in/Pr Ruhe/N mit/Pr euren/P kindischen/A Scherzen/N',
  'Gestern/Ad spielten/V wir/P lange/A im/Pr Garten/N',
  'Die/R Kinder/N kriechen/V in/Pr den/R alten/A Schrank/N',
  'Lucy/N trifft/V dort/Ad einen/R freundlichen/A Faun/N',
  'Er/P lacht/V laut/A, weil/K der/R Film/N lustig/A ist/V',
  'Heute/Ad gehen/V wir/P mit/Pr unserer/P Klasse/N ins/Pr Museum/N',
  'Maxi/N trainiert/V oft/Ad, denn/K sie/P liebt/V Judo/N',
  'Wegen/Pr des/R Regens/N bleiben/V die/R Kinder/N drinnen/Ad',
  'Mein/P Bruder/N schwimmt/V schneller/A als/K ich/P',
  'Nach/Pr dem/R Essen/N spielten/V die/R Geschwister/N draußen/Ad',
  'Die/R Hexe/N verschwand/V plötzlich/A mit/Pr ihrem/P Schlitten/N',
  'Leider/Ad hat/V der/R Fänger/N den/R Ball/N nicht/Ad gefangen/V',
  'Wir/P warten/V, bis/K der/R Bus/N endlich/Ad kommt/V',
];
const WC_WORDS = WC_SENTENCES.flatMap((s, si) => s.split(' ').map((w, wi) => ({ si, wi, tag: w.split('/')[1].replace(/,$/, '') })))
  // "lange", "plötzlich", "laut" are adjectives used as adverbial; ask only clear cases.
  .filter(x => !['lange', 'plötzlich', 'nicht', 'laut', 'als'].includes(WC_SENTENCES[x.si].split(' ')[x.wi].split('/')[0]));
function wcSentence(si, mark) {
  return WC_SENTENCES[si].split(' ').map((w, wi) => { const [word, tag] = w.split('/'); const comma = tag.endsWith(',') ? ',' : ''; return wi === mark ? `<mark>${word}</mark>${comma}` : word + comma; }).join(' ') + '.';
}

// ---------------------------------------------------------------------------
// Generators: each returns one complete quiz item (mc via o/a, or with kind).
// ---------------------------------------------------------------------------
const tenseHint = t => [`So wird das ${t} gebildet: ${BUILD[t]}.`];
const verbAt = () => pickOne(GEN_VERBS);

const GENS = {
  // "Welche Wortart ist das markierte Wort?"
  wordclass: () => {
    const w = pickOne(WC_WORDS), right = WC[w.tag];
    const pool = Object.values(WC).filter(x => x !== right);
    return { q: `Welche Wortart ist das markierte Wort?<br><span class="sent">${wcSentence(w.si, w.wi)}</span>`, o: [right, ...shuffle(pool).slice(0, 3)], a: 0,
      hint: WC_HINT[w.tag], x: `Das markierte Wort ist ein${right === 'Präposition' || right === 'Konjunktion' ? 'e' : ''} ${right}.` };
  },
  // Person and number of a finite form.
  person: () => {
    const v = verbAt(), pi = rnd(0, 5), t = pickOne(TENSES), right = PERSONS[pi].name;
    const form = withPron(pi, verbForm(v, pi, t));
    return { q: `Bestimme Person und Numerus: <b class="vf">${form}</b>`, o: [right, ...others(PERSONS.map(p => p.name), right)], a: 0,
      hint: ['ich/wir = 1. Person, du/ihr = 2. Person, er/sie/es und sie (mehrere) = 3. Person.', 'Singular = eine Person, Plural = mehrere.'],
      x: `„${PERSONS[pi].p}“ steht für die ${right}.` };
  },
  // Which tense is this form in?
  tense: () => {
    const v = verbAt(), pi = rnd(0, 5), t = pickOne(TENSES);
    return { q: `In welcher Zeitform steht <b class="vf">${withPron(pi, verbForm(v, pi, t))}</b>?`, o: [t, ...others(TENSES, t)], a: 0,
      hint: ['Zähle die Verbteile: Ein Wort ist Präsens oder Präteritum, zwei Wörter Perfekt, Plusquamperfekt oder Futur I, drei Wörter Futur II.', 'Steht „werden“ dabei, ist es Futur. Steht „hatte“ oder „war“ dabei, ist es Plusquamperfekt.'],
      x: `${t}: ${BUILD[t]}.` };
  },
  // Person, number and tense together (workbook S. 46, task 3).
  full: () => {
    const v = verbAt(), pi = rnd(0, 5), t = pickOne(TENSES);
    const right = `${PERSONS[pi].name}, ${t}`;
    const wrong = new Set();
    while (wrong.size < 3) { const p2 = Math.random() < .5 ? pi : rnd(0, 5), t2 = Math.random() < .5 ? t : pickOne(TENSES); const w = `${PERSONS[p2].name}, ${t2}`; if (w !== right) wrong.add(w); }
    return { q: `Bestimme Person, Numerus und Zeitform: <b class="vf">${withPron(pi, verbForm(v, pi, t))}</b>`, o: [right, ...wrong], a: 0,
      hint: ['Erst die Person am Pronomen, dann die Zeitform an den Verbteilen.'], x: `${right}.` };
  },
  // Build a form (workbook S. 47, task 4).
  build: () => {
    const v = verbAt(), pi = rnd(0, 5), t = pickOne(TENSES), sol = verbForm(v, pi, t), pr = PERSONS[pi].p;
    const prs = pr === 'er' ? ['er', 'sie', 'es'] : [pr];
    return { kind: 'type', lead: `Setze <b>${v}</b> in die ${PERSONS[pi].name}, ${t}.`, q: `${pr} …`,
      fields: [formField(pr, sol, prs)], hint: [...tenseHint(t), VERBS[v].aux === 's' ? 'Dieses Verb bildet das Perfekt mit „sein“.' : 'Dieses Verb bildet das Perfekt mit „haben“.', `Partizip II: ${VERBS[v].p2}, Präteritum: ${VERBS[v].pret}`].slice(0, 3),
      x: `${withPron(pi, sol)} (${t}: ${BUILD[t]}).` };
  },
  // haben or sein?
  aux: () => {
    const v = pickOne(GEN_VERBS.filter(x => x !== 'sein')), V = VERBS[v], pi = rnd(0, 5), plus = Math.random() < .4;
    const right = plus ? preterite(AUX_INF[V.aux], pi) : present(AUX_INF[V.aux], pi);
    const wrong = plus ? preterite(V.aux === 'h' ? 'sein' : 'haben', pi) : present(V.aux === 'h' ? 'sein' : 'haben', pi);
    return { q: `${plus ? 'Plusquamperfekt' : 'Perfekt'} von <b>${v}</b>: ${PERSONS[pi].p} ___ ${V.p2}`, o: [right, wrong], a: 0,
      hint: ['Verben der Bewegung oder Veränderung (laufen, kommen, fallen, wachsen) nehmen meist „sein“, die anderen „haben“.'],
      x: `${withPron(pi, right)} ${V.p2}.` };
  },
  // Principal parts (workbook S. 46, task 2).
  stems: () => {
    const v = verbAt(), V = VERBS[v];
    return { kind: 'type', lead: 'Ergänze die Stammformen.', q: `${v}`,
      fields: [formField('Präteritum (er …)', V.pret, ['er', 'sie', 'es']), formField('Partizip II', V.p2)],
      hint: [`Das Verb ist ${CLASS_NAME[V.cls]}.`, V.cls === 'w' ? 'Schwache Verben: Stamm + „-te“, Partizip mit „ge-…-t“.' : 'Sprich laut: „heute …, gestern …, ich habe …“.'],
      x: `${v} – ${V.pret} – ${V.p2}` };
  },
  // Infinitive from a preterite form (worksheet S. 49, task 2).
  backInf: () => {
    const v = pickOne(GEN_VERBS.filter(x => VERBS[x].cls !== 'w')), pi = rnd(0, 5), f = withPron(pi, preterite(v, pi));
    return { kind: 'type', lead: 'Wie heißt der Infinitiv?', q: f, fields: [formField('Infinitiv', v)],
      hint: ['Der Infinitiv ist die Grundform, die im Wörterbuch steht, z. B. „gehen“.', 'Frag dich: Heute …, gestern ' + f + '.'], x: `${f} → ${v}` };
  },
  // Strong, weak or mixed (folder; worksheet S. 49, task 3; workbook S. 47, task 5).
  vclass: () => {
    const v = pickOne(VERB_ROWS.filter(r => !['haben', 'werden', 'sein'].includes(r[0]))).at(0), V = VERBS[v];
    return { q: `Ist <b>${v}</b> ein schwaches, starkes oder gemischtes Verb?`, o: ['schwach', 'stark', 'gemischt'], a: ['w', 's', 'm'].indexOf(V.cls),
      hint: ['Bilde das Präteritum: er …', 'Endung „-te“ = schwach, neuer Vokal = stark, neuer Vokal und „-te“ = gemischt.'],
      x: `er ${V.pret}: ${V.cls === 'w' ? 'Endung „-te“, der Vokal bleibt, also schwach' : V.cls === 's' ? 'der Stammvokal ändert sich, also stark' : 'neuer Vokal und Endung „-te“, also gemischt'}.` };
  },
  // One tense back on the folder's timeline (workbook S. 47, task 6).
  back: () => {
    const from = pickOne(['Futur I', 'Präsens', 'Perfekt', 'Präteritum']), to = TIMELINE[TIMELINE.indexOf(from) - 1];
    const v = verbAt(), pi = rnd(0, 5), pr = PERSONS[pi].p, sol = verbForm(v, pi, to);
    return { kind: 'type', lead: `Setze in die Zeitform, die auf dem Zeitstrahl <b>davor</b> liegt.`, q: withPron(pi, verbForm(v, pi, from)),
      fields: [formField(`${to}: ${pr}`, sol, pr === 'er' ? ['er', 'sie', 'es'] : [pr])],
      hint: ['Zeitstrahl aus der Mappe: Plusquamperfekt – Präteritum – Perfekt – Präsens – Futur II – Futur I.', `Gesucht ist das ${to}: ${BUILD[to]}.`],
      x: `${from} → ${to}: ${withPron(pi, sol)}.` };
  },
  // Right preterite form (worksheet S. 50, Emma's letter).
  pretRight: () => {
    const v = pickOne(GEN_VERBS.filter(x => VERBS[x].cls !== 'w' && x !== 'sein')), V = VERBS[v];
    const weak = stemOf(v) + 'te', wrong = [weak, stemOf(v) + 'ete', V.p2.replace(/^ge/, '')].filter((x, i, a) => x !== V.pret && a.indexOf(x) === i);
    return { q: `Welche Präteritumform von <b>${v}</b> ist richtig? Gestern …`, o: [`er ${V.pret}`, ...wrong.slice(0, 2).map(w => 'er ' + w)], a: 0,
      hint: ['Das ist ein starkes oder gemischtes Verb, es bekommt nicht einfach „-te“.'], x: `${v} → er ${V.pret}.` };
  },
};

const GEN_QUIZ = {
  keys: lv => [...Array(lv.n || 8).keys()],
  item: (lv, k, ref) => {
    const g = GENS[lv.gen]; if (!g) return null;
    const it = g(+k);
    return it.kind && it.kind !== 'mc' ? { ...it, ref } : mcFrom(it, ref, { hint: it.hint });
  },
};
