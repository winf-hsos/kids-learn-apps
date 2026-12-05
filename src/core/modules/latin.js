// Latin module (opt in with "modules": ["latin"]): present tense forms, German
// forms with pronouns, accepted answers, quiz types, the match level and the
// tables on learn cards. The app defines NOUNS, VERBS and WORDS (looked up by id),
// CONJ, CONJ_ORDER and CONJ_VERBS in its content.js. A verb may set mid, the
// person of the book's middle column (default 0, the 1st person singular from
// lesson 3 on; 2 for the 3rd person singular of earlier lessons). Quiz prompts
// show Latin without length marks, like a test sheet might; learn cards show them
// as in the book.

Object.assign(TYPE_ICON, {
  vmc: TYPE_ICON.mc, vmatch: TYPE_ICON.match, vswipe: TYPE_ICON.swipe, vwho: TYPE_ICON.mc,
  vacc: TYPE_ICON.write, vnom: TYPE_ICON.write, vtest: TYPE_ICON.write, vfirst: TYPE_ICON.write,
  vbuild: TYPE_ICON.write, vtable: TYPE_ICON.write, vtrans: TYPE_ICON.write, conj: TYPE_ICON.sort,
  vpn: TYPE_ICON.mc, vend: TYPE_ICON.write, vsplit: TYPE_ICON.mc, vvowel: TYPE_ICON.mc, vpron: TYPE_ICON.mc,
  vgen: TYPE_ICON.mc, nplural: TYPE_ICON.write, nform: TYPE_ICON.mc, ndecl: TYPE_ICON.mc, nnum: TYPE_ICON.write,
  ntable: TYPE_ICON.write, nvoc: TYPE_ICON.write, vpred: TYPE_ICON.write, vpform: TYPE_ICON.write, vnum: TYPE_ICON.write,
});

const plain = s => s.normalize('NFD').replace(/[̄̆]/g, '').normalize('NFC');

// The six persons of the present tense, in the order of a conjugation table.
const PERSONS = [
  { key: '1sg', name: '1. Person Singular', short: '1. Sg.', ps: '1. P. Sg.', pron: 'ich' },
  { key: '2sg', name: '2. Person Singular', short: '2. Sg.', ps: '2. P. Sg.', pron: 'du' },
  { key: '3sg', name: '3. Person Singular', short: '3. Sg.', ps: '3. P. Sg.', pron: 'er/sie/es' },
  { key: '1pl', name: '1. Person Plural', short: '1. Pl.', ps: '1. P. Pl.', pron: 'wir' },
  { key: '2pl', name: '2. Person Plural', short: '2. Pl.', ps: '2. P. Pl.', pron: 'ihr' },
  { key: '3pl', name: '3. Person Plural', short: '3. Pl.', ps: '3. P. Pl.', pron: 'sie' },
];
const ENDINGS = ['-ō / -m', '-s', '-t', '-mus', '-tis', '-nt'];
const PRON_3SG = ['er', 'sie', 'es', 'er/sie/es', 'er/sie', 'er/es', 'sie/er'];

// Latin present tense from the infinitive and the conjugation class.
const LATIN_ENDINGS = {
  a: ['ō', 'ās', 'at', 'āmus', 'ātis', 'ant'],
  e: ['eō', 'ēs', 'et', 'ēmus', 'ētis', 'ent'],
  i: ['iō', 'īs', 'it', 'īmus', 'ītis', 'iunt'],
  cons: ['ō', 'is', 'it', 'imus', 'itis', 'unt'],
  mixed: ['iō', 'is', 'it', 'imus', 'itis', 'iunt'],
};
function formsOf(id) {
  const v = VERBS[id];
  if (v.forms) return v.forms;
  const base = v.inf.slice(0, -3);
  return LATIN_ENDINGS[v.conj].map(e => base + e);
}
const formOf = (id, p) => formsOf(id)[p];

// German forms [ich, du, er, wir, ihr, sie] of a regular verb, e.g. "grüßen" or "erwarten".
function germanForms(inf) {
  const stem = inf.slice(0, -2);
  const e = /(t|d|chn|ffn|gn)$/.test(stem) ? 'e' : '';
  const du = /[sßzx]$/.test(stem) ? 't' : e + 'st';
  return [stem + 'e', stem + du, stem + e + 't', inf, stem + e + 't', inf];
}
// A meaning is either a regular infinitive or [infinitive, ich, du, er, wir, ihr, sie].
const meaningInf = m => Array.isArray(m) ? m[0] : m;
const meaningForms = m => Array.isArray(m) ? m.slice(1) : germanForms(m);

const laOf = id => VERBS[id] ? VERBS[id].inf : (NOUNS[id] || WORDS[id]).la;

// German translation as shown to the learner: the infinitive, or one person with its pronoun.
function deOf(id, p = null) {
  const v = VERBS[id];
  if (!v) return (NOUNS[id] || WORDS[id]).de.join(', ');
  if (p === null) return v.de.map(meaningInf).join(', ');
  return v.de.map(m => `${PERSONS[p].pron} ${meaningForms(m)[p]}`).join(', ');
}
const deFirst = (id, p) => `${PERSONS[p].pron} ${meaningForms(VERBS[id].de[0])[p]}`;

// Plain meanings used to keep look-alike answers out of the same question.
const meaningsOf = id => VERBS[id] ? VERBS[id].de.map(meaningInf) : (NOUNS[id] || WORDS[id]).de;
const overlaps = (a, b) => meaningsOf(a).some(m => meaningsOf(b).includes(m));

// "etw. weiter tun" also counts as "etwas weiter tun" and "weiter tun".
const variants = s => s.includes('etw.') ? [s, s.replace('etw.', 'etwas'), s.replace('etw. ', '')] : [s];
const allMeanings = v => [...v.de, ...(v.alt || [])];
const bareForms = (v, p) => allMeanings(v).flatMap(m => variants(p === null ? meaningInf(m) : meaningForms(m)[p]));
function verbAnswers(v, p) {
  const bare = bareForms(v, p);
  if (p === null) return bare;
  const prons = p === 2 ? PRON_3SG : [PERSONS[p].pron];
  return bare.flatMap(s => prons.map(pr => `${pr} ${s}`));
}

// Answer field for translating one form, with hints for mixed-up persons.
function formField(id, p) {
  const v = VERBS[id], la = plain(formOf(id, p));
  const traps = [{ answers: bareForms(v, p), hint: `Das Pronomen gehört dazu: „${deFirst(id, p)}“.` }];
  PERSONS.forEach((q, i) => {
    if (i !== p) traps.push({ answers: verbAnswers(v, i), hint: `Das wäre die ${q.name} (${plain(formOf(id, i))}). ${la} ist die ${PERSONS[p].name}: „${deFirst(id, p)}“.` });
  });
  traps.push({ answers: bareForms(v, null), hint: `Das ist der Infinitiv. ${la} ist die ${PERSONS[p].name}: „${deFirst(id, p)}“.` });
  return { label: 'Deutsch', accept: verbAnswers(v, p), traps, sol: deOf(id, p) };
}
function infField(id) {
  const v = VERBS[id];
  return { label: 'Deutsch', accept: verbAnswers(v, null), traps: [{ answers: verbAnswers(v, 0), hint: `${plain(v.inf)} ist der Infinitiv, also nur „${meaningInf(v.de[0])}“.` }], sol: deOf(id) };
}
// The middle column of a verb: the 1st person singular.
function firstField(id) {
  const v = VERBS[id], first = formOf(id, 0);
  return {
    label: '1. Person Singular', accept: [first], strict: true, sol: first,
    traps: [
      { answers: [formOf(id, 2)], hint: `Das ist die 3. Person. In der mittleren Spalte steht ab Lektion 3 die 1. Person Singular, sie endet auf -ō.` },
      { answers: [v.inf], hint: 'Das ist der Infinitiv. Gesucht ist die Form für „ich“.' },
    ],
  };
}

// The middle column of the book: the 1st person singular, or the 3rd for verbs from lesson 2 and earlier.
const midOf = id => VERBS[id].mid || 0;
function midField(id) {
  const p = midOf(id);
  if (p === 0) return firstField(id);
  const v = VERBS[id], f = formOf(id, p);
  return {
    label: `${PERSONS[p].name} (mittlere Spalte)`, accept: [f], strict: true, sol: f,
    traps: [{ answers: [formOf(id, 0)], hint: `Das ist die 1. Person. Bei ${plain(v.inf)} steht im Buch noch die ${PERSONS[p].name} in der mittleren Spalte.` }, { answers: [v.inf], hint: 'Das ist der Infinitiv.' }],
  };
}

const ARTICLES = ['', 'der ', 'die ', 'das ', 'ein ', 'eine '];
// Nouns from "Salve" (midG) have only the gender in the book's middle column.
const GENDER_WORDS = { 'm.': ['m', 'maskulin', 'maskulinum', 'männlich'], 'f.': ['f', 'feminin', 'femininum', 'weiblich'], 'n.': ['n', 'neutrum', 'sächlich'] };
function genderField(id) {
  const g = NOUNS[id].g.replace(' Pl.', '');
  return { label: 'Geschlecht (m., f. oder n.)', accept: GENDER_WORDS[g], strict: true, sol: g };
}
function accField(id) {
  const n = NOUNS[id];
  return {
    label: n.g.includes('Pl.') ? 'Akkusativ Plural' : 'Akkusativ Singular', accept: [n.acc], strict: true, sol: `${n.acc} (${n.g})`,
    traps: n.acc === n.la ? [] : [{ answers: [n.la], hint: 'Das ist der Nominativ. Gesucht ist die Form aus der mittleren Spalte.' }],
  };
}
function meaningField(id) {
  const e = NOUNS[id] || WORDS[id];
  const accept = [...e.de, ...(e.alt || [])].flatMap(d => NOUNS[id] ? ARTICLES.map(a => a + d) : [d]);
  return { label: 'Deutsch', accept, traps: e.traps || [], sol: e.de.join(', ') };
}

function explain(id) {
  if (NOUNS[id]) { const n = NOUNS[id]; return `<b>${n.midG ? n.la : `${n.la}, ${n.acc}`}</b> ${n.g}: ${n.de.join(', ')}${n.note ? ` (${n.note})` : ''}.`; }
  if (VERBS[id]) { const v = VERBS[id]; return `<b>${v.inf}, ${formOf(id, midOf(id))}</b>: ${deOf(id)}. ${CONJ[v.conj] ? CONJ[v.conj].name : 'unregelmäßig'}.`; }
  const w = WORDS[id]; return `<b>${w.la}</b>${w.kind ? ` (${w.kind})` : ''}: ${w.de.join(', ')}.`;
}
const explainForm = (id, p) => `<b>${formOf(id, p)}</b> von ${VERBS[id].inf}: ${PERSONS[p].name}, „${deOf(id, p)}“.`;

// ---------------------------------------------------------------------------
// Hints: up to three per question, from a nudge to nearly the answer, so new
// material can be learned through questions instead of reading cards first.
// ---------------------------------------------------------------------------
const startsWith = s => `Die Bedeutung fängt mit „${s[0]}“ an.`;
const firstMeaning = id => VERBS[id] ? meaningInf(VERBS[id].de[0]) : (NOUNS[id] || WORDS[id]).de[0];
const tipOf = id => (VERBS[id] || NOUNS[id] || WORDS[id]).tip;
function meaningHints(id) {
  return [tipOf(id), startsWith(firstMeaning(id))].filter(Boolean);
}
// Infinitive and 1st person split as in class: dēlectā-re, dēlectō · al-e-re, al-ō.
function splitOf(id) {
  const v = VERBS[id], first = formOf(id, 0), base = v.inf.slice(0, -3);
  return {
    a: `${v.inf.slice(0, -2)}-re, ${first}`, e: `${v.inf.slice(0, -2)}-re, ${first.slice(0, -1)}-ō`, i: `${v.inf.slice(0, -2)}-re, ${first.slice(0, -1)}-ō`,
    cons: `${base}-e-re, ${base}-ō`, mixed: `${v.inf}, ${first.slice(0, -1)}-ō`,
  }[v.conj] || `${v.inf}, ${first}`;
}
const classOf = id => CONJ[VERBS[id].conj] ? CONJ[VERBS[id].conj].name : 'unregelmäßig';
// Dative for 'zur … Konjugation': gemischte -> gemischten, konsonantische -> konsonantischen.
const classDat = id => classOf(id).replace(/e Konjugation$/, 'en Konjugation');
// Another verb of the same class as a model, if there is one.
const modelOf = id => CONJ_VERBS.find(o => o !== id && VERBS[o].conj === VERBS[id].conj);
function firstHints(id) {
  const v = VERBS[id];
  if (!CONJ[v.conj]) return ['Die Form für „ich“ endet sonst auf -ō, esse ist aber unregelmäßig.', 'ich bin heißt …m.'];
  const m = modelOf(id);
  return ['Die 1. Person Singular ist die Form für „ich“ und endet auf -ō.', `${CONJ[v.conj].name}: ${CONJ[v.conj].first}`, m ? `So geht es bei ${VERBS[m].inf}: ${formOf(m, 0)}.` : null].filter(Boolean);
}
const conjHints = id => [
  'Zerlege den Infinitiv: Welcher Buchstabe steht vor dem -re, und ist er lang?',
  'Schau auf die 1. Person Singular: Steht vor dem -ō ein Vokal (a, e oder i) oder ein Konsonant?',
  `So zerlegt: ${splitOf(id)}.`,
];
const endingHint = 'Die Endungen der Reihe nach: -ō (bei esse -m) für ich, -s für du, -t für er/sie/es, -mus für wir, -tis für ihr, -nt für sie.';
function formHints(id, p) {
  const end = ['-ō', '-s', '-t', '-mus', '-tis', '-nt'][p];
  return [endingHint, `${plain(formOf(id, p))} endet auf ${p === 0 && VERBS[id].forms ? '-m' : end}, das ist ${PERSONS[p].pron}.`, `${plain(formOf(id, p))} kommt von ${VERBS[id].inf}: ${deOf(id)}.`];
}
function buildHints(id, p) {
  const v = VERBS[id], m = modelOf(id);
  if (!CONJ[v.conj]) return ['esse ist unregelmäßig, die Formen musst du auswendig wissen.', 'Sie fangen mit s oder e an: sum, es, est, …', `Die ganze Reihe: ${formsOf(id).join(', ')}.`];
  return [endingHint, `${classOf(id)}: Hier lautet die Endung ${LATIN_ENDINGS[v.conj][p].replace(/^/, '-')}.`, m ? `So geht es bei ${VERBS[m].inf}: ${formOf(m, p)}.` : null].filter(Boolean);
}
function tableHints(id) {
  const v = VERBS[id], m = modelOf(id);
  if (!CONJ[v.conj]) return ['esse ist unregelmäßig, die Formen musst du auswendig wissen.', 'Sie fangen so an: sum, es, est, …'];
  return [`${plain(v.inf)} gehört zur ${classDat(id)} (${splitOf(id)}).`, `Endungen der ${classDat(id)}: ${LATIN_ENDINGS[v.conj].map(e => '-' + e).join(', ')}.`, m ? `So geht es bei ${VERBS[m].inf}: ${formsOf(m).join(', ')}.` : null].filter(Boolean);
}
function accHints(id) {
  const n = NOUNS[id];
  return [n.accTip, `Der Akkusativ fängt mit „${plain(n.acc).slice(0, 3)}“ an.`].filter(Boolean);
}

const sample = (lv, keys) => shuffle(keys).slice(0, lv.n || keys.length);
// Form keys are "verbId.person"; lv.persons limits the persons (default all six).
const formKeys = lv => lv.forms || lv.words.flatMap(id => (lv.persons || [0, 1, 2, 3, 4, 5]).map(p => `${id}.${p}`));
const splitForm = key => { const [id, p] = key.split('.'); return { id, p: +p }; };

// Like the test: nouns with accusative and meaning, verbs with 1st person and meaning.
function typedItem(lv, id, ref) {
  if (VERBS[id]) return { kind: 'type', q: plain(VERBS[id].inf), lead: 'Mittlere Spalte und Bedeutung, wie im Test.', fields: [midField(id), infField(id)], x: explain(id), ref, hint: [midOf(id) ? `Im Buch steht hier die ${PERSONS[midOf(id)].name}, die Form für „${PERSONS[midOf(id)].pron}“.` : firstHints(id)[1] || firstHints(id)[0], ...meaningHints(id)].slice(0, 3) };
  if (NOUNS[id] && NOUNS[id].midG) return { kind: 'type', q: plain(NOUNS[id].la), lead: 'Geschlecht und Bedeutung, wie in der mittleren Spalte.', fields: [genderField(id), meaningField(id)], x: explain(id), ref, hint: [GENDER_HINT, ...meaningHints(id)].slice(0, 3) };
  if (NOUNS[id]) return { kind: 'type', q: plain(NOUNS[id].la), lead: 'Akkusativ und Bedeutung, wie im Test.', fields: [accField(id), meaningField(id)], x: explain(id), ref, hint: [accHints(id)[0], ...meaningHints(id)].filter(Boolean).slice(0, 3) };
  if (WORDS[id]) return { kind: 'type', q: plain(WORDS[id].la), lead: 'Was heißt das?', fields: [meaningField(id)], x: explain(id), ref, hint: meaningHints(id) };
  return null;
}

function mcItem(lv, id, ref) {
  if (!VERBS[id] && !NOUNS[id] && !WORDS[id]) return null;
  const pool = shuffle(lv.words.filter(o => o !== id && !overlaps(o, id)));
  const lead = lv.lead ? `<div class="type-lead">${lv.lead}</div>` : '';
  return mcFrom({ q: `${lead}Was heißt <b>${plain(laOf(id))}</b>?`, o: [deOf(id), ...pool.slice(0, 3).map(o => deOf(o))], a: 0, x: explain(id) }, ref, { hint: meaningHints(id) });
}

// Which person? The options are four German forms of the same verb.
function whoItem(lv, key, ref) {
  const { id, p } = splitForm(key); if (!VERBS[id]) return null;
  const others = shuffle([0, 1, 2, 3, 4, 5].filter(q => q !== p)).slice(0, 3);
  return mcFrom({ q: `<div class="type-lead">Achte auf die Endung.</div>Was heißt <b>${plain(formOf(id, p))}</b>?`, o: [p, ...others].map(q => deFirst(id, q)), a: 0, x: explainForm(id, p) }, ref, { hint: formHints(id, p).slice(0, 2) });
}
function transItem(lv, key, ref) {
  const { id, p } = splitForm(key); if (!VERBS[id]) return null;
  return { kind: 'type', q: plain(formOf(id, p)), lead: 'Übersetze genau diese Form, mit Person und Numerus.', fields: [formField(id, p)], x: explainForm(id, p), ref, hint: formHints(id, p) };
}
// Build one form: "salutare, 2. Person Plural" -> salutatis.
function buildItem(lv, key, ref) {
  const { id, p } = splitForm(key); if (!VERBS[id]) return null;
  const v = VERBS[id], f = formOf(id, p);
  const traps = PERSONS.map((q, i) => ({ answers: i === p ? [] : [formOf(id, i)], hint: `Das ist die ${q.name}.` })).filter(t => t.answers.length);
  return { kind: 'type', q: `${plain(v.inf)}, ${plain(formOf(id, 0))}`, lead: `Bilde die <b>${PERSONS[p].name}</b> (${PERSONS[p].pron}).`, fields: [{ label: PERSONS[p].name, accept: [f], strict: true, sol: f, traps }], x: explainForm(id, p), ref, hint: buildHints(id, p) };
}
// The whole present tense of one verb, as in the homework.
function tableItem(lv, id, ref) {
  const v = VERBS[id]; if (!v) return null;
  const cls = CONJ[v.conj] ? CONJ[v.conj].name : 'unregelmäßig';
  return {
    kind: 'type', q: plain(v.inf), lead: CONJ[v.conj] ? 'Konjugiere im Präsens. Überlege vorher, zu welcher Konjugation das Verb gehört.' : 'Konjugiere im Präsens. Das Verb ist unregelmäßig, die Formen musst du auswendig können.', ref, hint: tableHints(id),
    fields: PERSONS.map((q, i) => ({ label: `${q.pron} (${q.short})`, accept: [formOf(id, i)], strict: true, sol: formOf(id, i) })),
    x: `<b>${v.inf}</b> (${cls}): ${formsOf(id).join(', ')}.`,
  };
}
function conjItem(lv, id, ref) {
  const v = VERBS[id]; if (!v || !CONJ[v.conj]) return null;
  return { kind: 'mc', q: `Zu welcher Konjugation gehört <b>${plain(v.inf)}, ${plain(formOf(id, 0))}</b>?`, o: CONJ_ORDER.map(k => CONJ[k].name), a: CONJ_ORDER.indexOf(v.conj), x: `<b>${splitOf(id)}</b>: ${CONJ[v.conj].name}, weil ${CONJ[v.conj].why}.`, ref, hint: conjHints(id) };
}
function firstItem(lv, id, ref) {
  const v = VERBS[id]; if (!v) return null;
  return { kind: 'type', q: plain(v.inf), lead: 'Wie lautet die 1. Person Singular (die mittlere Spalte)?', fields: [firstField(id)], x: explain(id), ref, hint: firstHints(id) };
}
// Accusative -> nominative and meaning.
function nomItem(lv, id, ref) {
  const n = NOUNS[id]; if (!n) return null;
  return { kind: 'type', q: plain(n.acc), lead: 'Das ist ein Akkusativ. Wie heißt das Wort im Nominativ, und was bedeutet es?', ref, x: explain(id), hint: [`Der Nominativ fängt mit „${plain(n.la).slice(0, 2)}“ an.`, ...meaningHints(id)].slice(0, 3),
    fields: [{ label: 'Nominativ', accept: [n.la], strict: true, sol: n.la }, meaningField(id)] };
}

// Swipe keys: "verbId.shownPerson.claimedPerson"; half of the cards are right.
function swipeKeys(lv) {
  return shuffle(formKeys(lv)).slice(0, lv.n).map((key, i) => {
    const { id, p } = splitForm(key);
    return `${id}.${p}.${i % 2 === 0 ? p : pick([0, 1, 2, 3, 4, 5].filter(q => q !== p))}`;
  });
}
function swipeItem(lv, key, ref) {
  const [id, p, c] = key.split('.'); if (!VERBS[id]) return null;
  return {
    kind: 'swipe', ref, prompt: 'Stimmt die Übersetzung?', yes: 'Richtig', no: 'Falsch', ok: p === c,
    t: `<span class="swipe-la">${plain(formOf(id, +p))}</span><span class="swipe-de">${deFirst(id, +c)}</span>`,
    x: `${plain(formOf(id, +p))} ist die ${PERSONS[+p].name}: „${deOf(id, +p)}“.`,
  };
}

// ---------------------------------------------------------------------------
// Building blocks of a verb form: stem, Aussprechvokal (if any) and personal
// ending, as in the grammar book and the worksheets ("geteilt oder gedrittelt"):
// audi-u-nt, lūd-i-t, gaude-ō, adiuvā-mus, capi-s. Some class notes call the
// vowel Bindevokal. In the a-conjugation 1st person the ending "swallows" the a
// of the stem: rog-ō. esse is left out.
// ---------------------------------------------------------------------------
const PERS_END = ['ō', 's', 't', 'mus', 'tis', 'nt'];
const MERKSPRUCH = 'Nach Osten muss tis Entchen: -ō, -s, -t, -mus, -tis, -nt.';
function partsOf(id, p) {
  const v = VERBS[id], base = plain(v.inf).slice(0, -3), e = plain(PERS_END[p]);
  return {
    a: [p === 0 ? base : base + 'a', '', e],
    e: [base + 'e', '', e],
    i: [base + 'i', p === 5 ? 'u' : '', e],
    cons: [base, p === 0 ? '' : p === 5 ? 'u' : 'i', e],
    mixed: [base + 'i', p === 5 ? 'u' : '', e],
  }[v.conj] || null;
}
const joinParts = ([st, vo, en]) => [st, vo, en].filter(Boolean).join('-');
const SPLIT_HINTS = [
  `Fang hinten an: Welche Personalendung hat die Form? ${MERKSPRUCH}`,
  'Ein Aussprechvokal (in deiner Mappe: Bindevokal) steht zwischen Stamm und Endung, damit man die Form aussprechen kann: bei der konsonantischen Konjugation (lūd-i-t, lūd-u-nt) und in der 3. Person Plural der i- und der gemischten Konjugation (audi-u-nt, capi-u-nt). Bei der a- und e-Konjugation gibt es keinen.',
];
function splitExplain(id, p) {
  const [st, vo, en] = partsOf(id, p);
  return `<b>${joinParts([st, vo, en])}</b>: Stamm ${st}, ${vo ? `Aussprechvokal ${vo}, ` : 'kein Aussprechvokal, '}Personalendung -${en}. ${classOf(id)}, ${PERSONS[p].ps} von ${VERBS[id].inf}.`;
}
// Wrong splits that mirror typical slips: the vowel added to the stem or the ending, or the stem cut too early.
function wrongSplits(parts) {
  const [st, vo, en] = parts, out = [];
  if (vo) out.push(`${st}${vo}-${en}`, `${st}-${vo}${en}`, `${st.slice(0, -1)}-${st.slice(-1)}${vo}-${en}`);
  else {
    out.push(`${st.slice(0, -1)}-${st.slice(-1)}-${en}`, `${st.slice(0, -1)}-${st.slice(-1)}${en}`);
    if (en.length > 1) out.push(`${st}${en[0]}-${en.slice(1)}`);
    else out.push(`${st.slice(0, -2)}-${st.slice(-2)}-${en}`);
  }
  const right = joinParts(parts);
  return [...new Set(out)].filter(o => o !== right && !o.startsWith('-')).slice(0, 3);
}
const splitKeys = lv => formKeys(lv).filter(k => { const { id, p } = splitForm(k); return VERBS[id] && partsOf(id, p); });
function splitItem(lv, key, ref) {
  const { id, p } = splitForm(key); if (!VERBS[id] || !partsOf(id, p)) return null;
  const parts = partsOf(id, p);
  return mcFrom({ q: `<div class="type-lead">Stamm, Aussprechvokal (falls vorhanden) und Personalendung</div>Wie trennst du <b>${plain(formOf(id, p))}</b>?`, o: [joinParts(parts), ...wrongSplits(parts)], a: 0, x: splitExplain(id, p) }, ref, { hint: [...SPLIT_HINTS, `${plain(formOf(id, p))} kommt von ${VERBS[id].inf} und gehört zur ${classDat(id)}.`] });
}
// Which of two forms has an Aussprechvokal? Keys: "id.p~id.q", the first one has it.
function vowelKeys(lv) {
  const keys = splitKeys(lv), withV = keys.filter(k => partsOf(splitForm(k).id, splitForm(k).p)[1]), without = keys.filter(k => !partsOf(splitForm(k).id, splitForm(k).p)[1]);
  return shuffle(withV).slice(0, lv.n || 8).map(k => `${k}~${pick(without)}`);
}
function vowelItem(lv, key, ref) {
  const [a, b] = key.split('~').map(splitForm);
  if (!VERBS[a.id] || !VERBS[b.id] || !partsOf(a.id, a.p) || !partsOf(b.id, b.p)) return null;
  return mcFrom({ q: 'Welches Verb ist mit einem <b>Aussprechvokal</b> gebildet?', o: [plain(formOf(a.id, a.p)), plain(formOf(b.id, b.p))], a: 0, x: `${splitExplain(a.id, a.p)}<br>Dagegen ${splitExplain(b.id, b.p)}` }, ref, { hint: SPLIT_HINTS.slice(1) });
}
// Person and number of a form, as "2. P. Pl. (ihr)".
function pnItem(lv, key, ref) {
  const { id, p } = splitForm(key); if (!VERBS[id]) return null;
  const others = shuffle([0, 1, 2, 3, 4, 5].filter(q => q !== p)).slice(0, 3);
  return mcFrom({ q: `<div class="type-lead">Achte auf die Personalendung.</div>Bestimme Person und Numerus: <b>${plain(formOf(id, p))}</b>`, o: [p, ...others].map(q => `${PERSONS[q].ps} (${PERSONS[q].pron})`), a: 0, x: explainForm(id, p) }, ref, { hint: [MERKSPRUCH, formHints(id, p)[1]] });
}
// Complete a form so it fits the German: "sie retten: serva…" -> nt.
function endItem(lv, key, ref) {
  const { id, p } = splitForm(key), v = VERBS[id]; if (!v || v.forms) return null;
  const form = plain(formOf(id, p)), end = plain(PERS_END[p]), head = form.slice(0, -end.length);
  const traps = PERS_END.map((e, i) => ({ answers: i === p ? [] : [e], hint: `-${plain(e)} gehört zu „${PERSONS[i].pron}“.` })).filter(t => t.answers.length);
  return { kind: 'type', q: `${deFirst(id, p)}: <span class="la-head">${head}</span>…`, lead: 'Ergänze die Personalendung, damit die lateinische Form zur Übersetzung passt.', fields: [{ label: 'Personalendung', accept: [end, '-' + end], strict: true, sol: '-' + end, traps }], x: explainForm(id, p), ref, hint: [MERKSPRUCH, `„${PERSONS[p].pron}“ ist die ${PERSONS[p].name}.`] };
}
// The fitting personal pronoun of the 1st and 2nd person (ego, tū, nōs, vōs) for a form.
const PRON_NOM = { 0: 'ego', 1: 'tū', 3: 'nōs', 4: 'vōs' };
const pronKeys = lv => sample(lv, formKeys({ ...lv, persons: [0, 1, 3, 4] }));
function pronItem(lv, key, ref) {
  const { id, p } = splitForm(key); if (!VERBS[id] || !PRON_NOM[p]) return null;
  return mcFrom({ q: `Welches Pronomen passt zu <b>${plain(formOf(id, p))}</b>?`, o: [PRON_NOM[p], ...Object.values(PRON_NOM).filter(x => x !== PRON_NOM[p])], a: 0, x: `<b>${PRON_NOM[p]} ${formOf(id, p)}</b>: ${deOf(id, p)}. Die Endung -${plain(p === 0 && VERBS[id].forms ? 'm' : PERS_END[p])} zeigt die ${PERSONS[p].name}.` }, ref, { hint: [MERKSPRUCH, `Die Endung von ${plain(formOf(id, p))} gehört zu „${PERSONS[p].pron}“.`, 'ego: ich · tū: du · nōs: wir · vōs: ihr'] });
}

// ---------------------------------------------------------------------------
// Nouns in the singular and plural, as on the class's worksheet "Deklinationen"
// (nominative and accusative so far), with declension, gender and the vocative.
// A noun sets d ('a', 'o' or 'kons') and pl: [nominative plural, accusative
// plural]. Nouns that only exist in the plural (g ends in "Pl.") keep their
// plural forms in la and acc. Case keys: "nounId.c", c = 0 Nom. Sg., 1 Akk. Sg.,
// 2 Nom. Pl., 3 Akk. Pl.
// ---------------------------------------------------------------------------
const DECL = { a: 'a-Deklination', o: 'o-Deklination', kons: 'konsonantische Deklination' };
const CASE_NAMES = ['Nominativ Singular', 'Akkusativ Singular', 'Nominativ Plural', 'Akkusativ Plural'];
// The model words of the worksheet, one per column.
const DECL_MODEL = {
  a: 'fīlia, fīliam · fīliae, fīliās', o: 'servus, servum · servī, servōs',
  on: 'officium, officium · officia, officia', kons: 'māter, mātrem · mātrēs, mātrēs',
};
const GENDER_HINT = 'Bei vielen Substantiven erkennst du das Geschlecht an der Endung: -us ist meist maskulin (m.), -a feminin (f.), -um Neutrum (n.).';
const onlyPl = n => n.g.includes('Pl.');
const genusOf = n => n.g.replace(' Pl.', '');
const declKey = n => n.d === 'o' && genusOf(n) === 'n.' ? 'on' : n.d;
function caseForms(id) {
  const n = NOUNS[id];
  return onlyPl(n) ? [null, null, n.la, n.acc] : [n.la, n.acc, ...(n.pl || [null, null])];
}
const declNouns = lv => lv.words.filter(id => NOUNS[id] && NOUNS[id].d && caseForms(id)[2]);
const singNouns = lv => declNouns(lv).filter(id => !onlyPl(NOUNS[id]));
// Every case a form can stand for: officia -> [2, 3], labōrēs -> [2, 3].
const casesOf = (id, form) => caseForms(id).map((f, i) => f && plain(f) === plain(form) ? i : -1).filter(i => i >= 0);
function caseName(cs) {
  if (cs.length === 2 && Math.floor(cs[0] / 2) === Math.floor(cs[1] / 2)) return `Nominativ oder Akkusativ ${cs[0] < 2 ? 'Singular' : 'Plural'}`;
  return cs.map(c => CASE_NAMES[c]).join(' oder ');
}
const declRule = id => `${DECL[NOUNS[id].d].replace('konsonantische ', 'konsonantischen ')}${genusOf(NOUNS[id]) === 'n.' ? ' (Neutrum)' : ''}, wie ${DECL_MODEL[declKey(NOUNS[id])]}.`;
const declHints = id => {
  const n = NOUNS[id];
  return [
    'Schau auf den Akkusativ Singular in der mittleren Spalte: -am heißt a-Deklination, -um o-Deklination, -em konsonantische Deklination.',
    `${plain(n.la)} gehört zur ${declRule(id)}`,
    genusOf(n) === 'n.' ? 'Beim Neutrum sind Nominativ und Akkusativ immer gleich, im Plural enden beide auf -a.' : null,
  ].filter(Boolean);
};
function nounExplain(id) {
  const n = NOUNS[id], f = caseForms(id);
  return `<b>${n.la}</b> (${DECL[n.d]}, ${genusOf(n)}): ${onlyPl(n) ? 'nur Plural' : `Sg. ${f[0]}, ${f[1]}`} · Pl. ${f[2]}, ${f[3]}.`;
}
// One key per distinct form, so officium (Nom. and Akk. Sg.) is asked once.
function caseKeys(lv, ids) {
  return ids.flatMap(id => {
    const seen = new Set();
    return caseForms(id).map((f, c) => f && !seen.has(plain(f)) && seen.add(plain(f)) ? `${id}.${c}` : null).filter(Boolean);
  });
}
const caseOfKey = key => { const [id, c] = key.split('.'); return { id, c: +c }; };

// Gender as in the middle column (m., f., n.).
function genderItem(lv, id, ref) {
  const n = NOUNS[id]; if (!n) return null;
  const g = genusOf(n), opts = ['m.', 'f.', 'n.'];
  return mcFrom({ q: `Welches Geschlecht hat <b>${plain(n.la)}</b>?`, o: [g, ...opts.filter(o => o !== g)].map(o => `${o} (${{ 'm.': 'Maskulinum', 'f.': 'Femininum', 'n.': 'Neutrum' }[o]})`), a: 0, x: explain(id) }, ref, { hint: [GENDER_HINT, ...meaningHints(id).slice(0, 1)] });
}
// Nominative and accusative plural from the two singular forms.
function pluralItem(lv, id, ref) {
  const n = NOUNS[id]; if (!n || !n.pl || onlyPl(n)) return null;
  const [ns, as, np, ap] = caseForms(id);
  const trap = (want, others) => others.filter(([f]) => plain(f) !== plain(want)).map(([f, h]) => ({ answers: [f], hint: h }));
  return {
    kind: 'type', q: `${plain(ns)}, ${plain(as)}`, lead: 'Bilde den Nominativ Plural und den Akkusativ Plural.', ref, x: nounExplain(id), hint: declHints(id),
    fields: [
      { label: 'Nominativ Plural', accept: [np], strict: true, sol: np, traps: trap(np, [[ap, 'Das ist der Akkusativ Plural.'], [ns, 'Das ist der Nominativ Singular.']]) },
      { label: 'Akkusativ Plural', accept: [ap], strict: true, sol: ap, traps: trap(ap, [[np, 'Das ist der Nominativ Plural.'], [as, 'Das ist der Akkusativ Singular.']]) },
    ],
  };
}
// Case and number of one form; some forms fit two cases ("Denke daran, dass Formen mehrdeutig sein können").
const CASE_OPTIONS = [...CASE_NAMES, 'Nominativ oder Akkusativ Singular', 'Nominativ oder Akkusativ Plural'];
function formItem(lv, key, ref) {
  const { id, c } = caseOfKey(key); if (!NOUNS[id]) return null;
  const form = caseForms(id)[c]; if (!form) return null;
  const right = caseName(casesOf(id, form));
  const wrong = shuffle(CASE_OPTIONS.filter(o => o !== right)).slice(0, 3);
  return mcFrom({ q: `<div class="type-lead">Denk daran: Manche Formen sind mehrdeutig.</div>Bestimme Kasus und Numerus: <b>${plain(form)}</b>`, o: [right, ...wrong], a: 0, x: `<b>${form}</b>: ${right}. ${nounExplain(id)}` }, ref, { hint: [plain(form) === plain(NOUNS[id].la) ? declHints(id)[0] : `${plain(form)} kommt von ${NOUNS[id].la}.`, ...declHints(id).slice(1)] });
}
// Declension and gender, like the columns of the exercise sheet.
const DECL_OPTIONS = ['o-Deklination, m.', 'o-Deklination, n.', 'a-Deklination, f.', 'konsonantische Deklination, m.', 'konsonantische Deklination, f.'];
function declItem(lv, id, ref) {
  const n = NOUNS[id]; if (!n || !n.d) return null;
  const right = `${DECL[n.d]}, ${genusOf(n)}`;
  return mcFrom({ q: `Zu welcher Deklination gehört <b>${plain(n.la)}</b>${n.midG || onlyPl(n) ? '' : ` (${plain(n.acc)})`}, und welches Genus hat es?`, o: [right, ...shuffle(DECL_OPTIONS.filter(o => o !== right)).slice(0, 3)], a: 0, x: nounExplain(id) }, ref, { hint: [declHints(id)[0], GENDER_HINT] });
}
// Change the number and keep the case: frātrem -> frātrēs, sorōrēs -> soror / sorōrem.
function numItem(lv, key, ref) {
  const { id, c } = caseOfKey(key), n = NOUNS[id]; if (!n || onlyPl(n) || !n.pl) return null;
  const forms = caseForms(id), form = forms[c], cs = casesOf(id, form), toPl = c < 2;
  const accept = [...new Set(cs.map(k => forms[toPl ? k + 2 : k - 2]))];
  const same = forms.filter((f, k) => (k < 2) === toPl && plain(f) !== plain(form));
  return {
    kind: 'type', q: plain(form), lead: `Verändere den Numerus: Setze die Form in den <b>${toPl ? 'Plural' : 'Singular'}</b>, der Kasus bleibt gleich.`, ref, x: `<b>${form}</b> (${caseName(cs)}) → <b>${accept.join(' / ')}</b>. ${nounExplain(id)}`, hint: [`${plain(form)} ist ${caseName(cs)}.`, ...declHints(id).slice(1)],
    fields: [{ label: toPl ? 'Plural' : 'Singular', accept, strict: true, sol: accept.join(' / '), traps: same.map(f => ({ answers: [f], hint: `Das ist noch der ${toPl ? 'Singular' : 'Plural'}.` })) }],
  };
}
// The worksheet's table for one noun.
function nounTableItem(lv, id, ref) {
  const n = NOUNS[id]; if (!n || onlyPl(n) || !n.pl) return null;
  const f = caseForms(id);
  return { kind: 'type', q: `${plain(n.la)} <small>${n.g}</small>`, lead: 'Fülle die Tabelle aus wie auf dem Arbeitsblatt „Deklinationen“.', ref, x: nounExplain(id), hint: declHints(id),
    fields: CASE_NAMES.map((name, i) => ({ label: name, accept: [f[i]], strict: true, sol: f[i] })) };
}
// Vocative: like the nominative, except o-declension nouns in -us (-e) and -ius (-ī).
const VOC_RULE = 'Der Vokativ (Anredefall) sieht aus wie der Nominativ. Ausnahmen: Wörter der o-Deklination auf -us bekommen -e (Mārcus → Mārce), Wörter auf -ius bekommen -ī (Lūcius → Lūcī).';
function vocOf(la, d) {
  if (d === 'o' && /ius$/.test(la)) return la.slice(0, -3) + 'ī';
  if (d === 'o' && /us$/.test(la)) return la.slice(0, -2) + 'e';
  return la;
}
// Keys are noun ids or names from the app's NAMES ({ la, d }).
const vocEntry = key => NOUNS[key] ? NOUNS[key] : (typeof NAMES !== 'undefined' && NAMES[key]) || null;
function vocItem(lv, key, ref) {
  const n = vocEntry(key); if (!n || onlyPl(n)) return null;
  const v = vocOf(n.la, n.d), same = plain(v) === plain(n.la);
  return {
    kind: 'type', q: plain(n.la), lead: 'Sprich an: Wie lautet der Vokativ?', ref, hint: [VOC_RULE, same ? `${plain(n.la)} endet nicht auf -us.` : `${plain(n.la)} gehört zur o-Deklination und endet auf -${/ius$/.test(n.la) ? 'ius' : 'us'}.`],
    x: `<b>${n.la}</b> → Vokativ <b>${v}</b>${same ? ', wie der Nominativ' : ''}.`,
    fields: [{ label: 'Vokativ', accept: [v], strict: true, sol: v, traps: same ? [] : [{ answers: [n.la], hint: 'Das ist der Nominativ. Bei Wörtern auf -us und -ius ändert sich die Endung.' }] }],
  };
}

// ---------------------------------------------------------------------------
// Verb forms as in the practice test: the predicate for a subject (keys
// "nounId.num.verbId", num 0 singular, 1 plural), the form for a pronoun
// (ego: audīre -> audiō) and changing the number (capit -> capiunt).
// ---------------------------------------------------------------------------
function predKeys(lv) {
  const subj = lv.subjects.filter(id => NOUNS[id] && NOUNS[id].pl || NOUNS[id] && onlyPl(NOUNS[id]));
  const keys = subj.flatMap(s => [0, 1].filter(k => k === 1 || !onlyPl(NOUNS[s])).flatMap(k => lv.words.map(v => `${s}.${k}.${v}`)));
  return sample(lv, keys);
}
function predItem(lv, key, ref) {
  const [s, k, id] = key.split('.'); const n = NOUNS[s], v = VERBS[id]; if (!n || !v) return null;
  const subj = +k ? caseForms(s)[2] : n.la, p = +k ? 5 : 2, f = formOf(id, p), other = formOf(id, +k ? 2 : 5);
  return {
    kind: 'type', q: `<span class="la-head">${plain(subj)}</span> … (${plain(v.inf)})`, lead: 'Bilde die passende Form des Prädikats.', ref,
    x: `<b>${subj}</b> ist ${+k ? 'Plural' : 'Singular'}, also die ${PERSONS[p].name}: <b>${subj} ${f}</b>.`, hint: [`Ist ${plain(subj)} ein Wort oder sind es mehrere? ${+k ? 'Plural' : 'Singular'} braucht die ${PERSONS[p].name}.`, `Die Endung der ${PERSONS[p].name} ist -${PERS_END[p]}. ${plain(v.inf)} gehört zur ${classDat(id)}.`],
    fields: [{ label: 'Prädikat', accept: [f, `${subj} ${f}`], strict: true, sol: f, traps: [{ answers: [other, `${subj} ${other}`], hint: `Das passt zu einem Subjekt im ${+k ? 'Singular' : 'Plural'}. ${plain(subj)} ist ${+k ? 'Plural' : 'Singular'}.` }] }],
  };
}
function pronFormItem(lv, key, ref) {
  const { id, p } = splitForm(key), v = VERBS[id]; if (!v || !PRON_NOM[p]) return null;
  const f = formOf(id, p);
  const traps = PERSONS.map((q, i) => ({ answers: i === p ? [] : [formOf(id, i)], hint: `Das ist die ${q.name} (${q.pron}).` })).filter(t => t.answers.length);
  return { kind: 'type', q: `<span class="la-head">${PRON_NOM[p]}</span>: ${plain(v.inf)}`, lead: 'Bilde zum Personalpronomen die passende Verbform.', ref, x: `<b>${PRON_NOM[p]} ${f}</b>: ${deOf(id, p)}.`, hint: buildHints(id, p),
    fields: [{ label: `${PERSONS[p].name}`, accept: [f, `${PRON_NOM[p]} ${f}`, `${plain(PRON_NOM[p])} ${f}`], strict: true, sol: f, traps }] };
}
function verbNumItem(lv, key, ref) {
  const { id, p } = splitForm(key), v = VERBS[id]; if (!v) return null;
  const q = (p + 3) % 6, form = formOf(id, p), f = formOf(id, q);
  const traps = PERSONS.map((r, i) => ({ answers: i === q || i === p ? [] : [formOf(id, i)], hint: `Das ist die ${r.name}. Die Person bleibt gleich, nur der Numerus ändert sich.` })).filter(t => t.answers.length);
  return { kind: 'type', q: plain(form), lead: `Verändere den Numerus: Setze die Form in den <b>${q > 2 ? 'Plural' : 'Singular'}</b>, die Person bleibt gleich.`, ref, x: `<b>${form}</b> (${PERSONS[p].ps}) → <b>${f}</b> (${PERSONS[q].ps}).`, hint: [`${plain(form)} ist die ${PERSONS[p].name}. Gesucht ist die ${PERSONS[q].name}.`, ...buildHints(id, q)].slice(0, 3),
    fields: [{ label: PERSONS[q].name, accept: [f], strict: true, sol: f, traps }] };
}

const LATIN_QUIZ_TYPES = {
  vmc: { keys: lv => sample(lv, lv.words), item: mcItem },
  vacc: { keys: lv => sample(lv, lv.words), item: (lv, id, ref) => NOUNS[id] ? { kind: 'type', q: plain(NOUNS[id].la), lead: 'Wie lautet der Akkusativ?', fields: [accField(id)], x: explain(id), ref, hint: accHints(id) } : null },
  vtest: { keys: lv => sample(lv, lv.words), item: typedItem },
  vnom: { keys: lv => sample(lv, lv.words), item: nomItem },
  vfirst: { keys: lv => sample(lv, lv.words), item: firstItem },
  conj: { keys: lv => sample(lv, lv.words), item: conjItem },
  vtable: { keys: lv => lv.words, item: tableItem },
  vbuild: { keys: lv => sample(lv, formKeys(lv)), item: buildItem },
  vwho: { keys: lv => sample(lv, formKeys(lv)), item: whoItem },
  vtrans: { keys: lv => sample(lv, formKeys(lv)), item: transItem },
  vswipe: { keys: swipeKeys, item: swipeItem },
  vpn: { keys: lv => sample(lv, formKeys(lv)), item: pnItem },
  vend: { keys: lv => sample(lv, formKeys(lv).filter(k => !VERBS[splitForm(k).id].forms)), item: endItem },
  vsplit: { keys: lv => sample(lv, splitKeys(lv)), item: splitItem },
  vvowel: { keys: vowelKeys, item: vowelItem },
  vpron: { keys: pronKeys, item: pronItem },
  vgen: { keys: lv => sample(lv, lv.words.filter(id => NOUNS[id])), item: genderItem },
  nplural: { keys: lv => sample(lv, singNouns(lv)), item: pluralItem },
  nform: { keys: lv => sample(lv, caseKeys(lv, declNouns(lv))), item: formItem },
  ndecl: { keys: lv => sample(lv, declNouns(lv)), item: declItem },
  nnum: { keys: lv => sample(lv, caseKeys(lv, singNouns(lv))), item: numItem },
  ntable: { keys: lv => sample(lv, singNouns(lv)), item: nounTableItem },
  nvoc: { keys: lv => sample(lv, lv.words), item: vocItem },
  vpred: { keys: predKeys, item: predItem },
  vpform: { keys: pronKeys, item: pronFormItem },
  vnum: { keys: lv => sample(lv, formKeys(lv).filter(k => VERBS[splitForm(k).id])), item: verbNumItem },
};

// Vocabulary trainer (src/core/trainer.js): Latin to German, as multiple choice
// or typed like the test (with the middle column). Wrong options come from the
// same word class; pools = { nouns, verbs, words } lists the ids of each class.
const latinTrainerItem = pools => (id, typed) => {
  const lv = { words: NOUNS[id] ? pools.nouns : VERBS[id] ? pools.verbs : pools.words };
  return typed ? typedItem(lv, id, null) : mcItem(lv, id, null);
};

// Match level with six random pairs from the level's words.
function vocabMatchLevel() {
  const ids = shuffle(run.lv.words).reduce((acc, id) => acc.length < 6 && !acc.some(o => overlaps(o, id)) ? [...acc, id] : acc, []);
  run.lv = { ...run.lv, pairs: ids.map(id => ({ a: plain(laOf(id)), b: deOf(id) })) };
  matchLevel();
}

// ---------------------------------------------------------------------------
// Learn cards: vocabulary tables (card.vocab), conjugation rules (card.conj),
// lists of verbs per class (card.conjList) and present tense tables (card.tables).
// ---------------------------------------------------------------------------
function vocabRow(id) {
  if (NOUNS[id]) { const n = NOUNS[id]; return `<tr><td class="la">${n.la}</td><td>${n.midG ? '' : n.acc + ' '}<i>${n.g}</i></td><td>${n.de.join(', ')}${n.note ? `<small>${n.note}</small>` : ''}</td></tr>`; }
  if (VERBS[id]) { const v = VERBS[id], p = midOf(id); return `<tr><td class="la">${v.inf}</td><td>${formOf(id, p)}</td><td>${deOf(id)}<small>${deOf(id, p)}</small></td></tr>`; }
  const w = WORDS[id]; return `<tr><td class="la">${w.la}</td><td><i>${w.kind || ''}</i></td><td>${w.de.join(', ')}${w.note ? `<small>${w.note}</small>` : ''}</td></tr>`;
}
const verbsOf = k => CONJ_VERBS.filter(id => VERBS[id].conj === k);
function presentTable(id) {
  const v = VERBS[id];
  return `<table class="vtab ptab"><caption>${v.inf}${CONJ[v.conj] ? ` · ${CONJ[v.conj].name}` : ' · unregelmäßig'}</caption><tbody>${PERSONS.map((q, i) =>
    `<tr><td>${q.short}</td><td class="la">${formOf(id, i)}</td><td>${deFirst(id, i)}</td></tr>`).join('')}</tbody></table>`;
}

// Nominative and accusative in both numbers, one column per noun, like the worksheet "Deklinationen".
function declTable(ids) {
  const head = ids.map(id => `<th>${DECL[NOUNS[id].d].replace('-Deklination', '-Dekl.').replace('konsonantische Deklination', 'kons. Dekl.')}<small>${genusOf(NOUNS[id])}</small></th>`).join('');
  const rows = CASE_NAMES.map((c, k) => `<tr><td>${c.replace('Nominativ', 'Nom.').replace('Akkusativ', 'Akk.').replace('Singular', 'Sg.').replace('Plural', 'Pl.')}</td>${ids.map(id => `<td class="la">${caseForms(id)[k] || '–'}</td>`).join('')}</tr>`).join('');
  return `<div class="dtab-wrap"><table class="vtab dtab"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function latinLearnExtras(c) {
  let html = '';
  if (c.vocab) html += `<table class="vtab"><tbody>${c.vocab.map(vocabRow).join('')}</tbody></table>`;
  if (c.conj) html += `<div class="conj-rules">${c.conj.map(k => `<div class="conj-rule"><b>${CONJ[k].name}</b><span class="la">${CONJ[k].example}</span><span>weil ${CONJ[k].why}.</span></div>`).join('')}</div>`;
  if (c.conjList) html += `<div class="conj-rules">${c.conjList.map(k => `<div class="conj-rule"><b>${CONJ[k].name}</b><span class="la">${verbsOf(k).map(id => `${VERBS[id].inf}, ${formOf(id, 0)}`).join(' · ')}</span></div>`).join('')}</div>`;
  if (c.tables) html += c.tables.map(presentTable).join('');
  if (c.decl) html += declTable(c.decl);
  return { bottom: html };
}
