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
  if (NOUNS[id]) { const n = NOUNS[id]; return `<b>${n.la}, ${n.acc}</b> ${n.g}: ${n.de.join(', ')}${n.note ? ` (${n.note})` : ''}.`; }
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
// ending, as in the worksheets ("geteilt oder gedrittelt"): audi-u-nt, lūd-i-t,
// gaude-ō, adiuvā-mus. The mixed conjugation splits like the i-conjugation
// (the stem ends in i), but only capi-ō and capi-u-nt are asked, the other
// persons are not covered by the material. The a-conjugation 1st person merges
// ā and ō (amō) and is left out, as is esse.
// ---------------------------------------------------------------------------
const PERS_END = ['ō', 's', 't', 'mus', 'tis', 'nt'];
const MERKSPRUCH = 'Nach Osten muss tis Entchen: -ō, -s, -t, -mus, -tis, -nt.';
function partsOf(id, p) {
  const v = VERBS[id], base = plain(v.inf).slice(0, -3), e = plain(PERS_END[p]);
  return {
    a: p === 0 ? null : [base + 'a', '', e],
    e: [base + 'e', '', e],
    i: [base + 'i', p === 5 ? 'u' : '', e],
    cons: [base, p === 0 ? '' : p === 5 ? 'u' : 'i', e],
    mixed: p === 0 || p === 5 ? [base + 'i', p === 5 ? 'u' : '', e] : null,
  }[v.conj] || null;
}
const joinParts = ([st, vo, en]) => [st, vo, en].filter(Boolean).join('-');
const SPLIT_HINTS = [
  `Fang hinten an: Welche Personalendung hat die Form? ${MERKSPRUCH}`,
  'Ein Aussprechvokal steht zwischen Stamm und Endung, damit man die Form aussprechen kann: bei der konsonantischen Konjugation (lūd-i-t, lūd-u-nt) und in der 3. Person Plural der i-Konjugation (audi-u-nt). Bei der a- und e-Konjugation gibt es keinen.',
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
  if (NOUNS[id]) { const n = NOUNS[id]; return `<tr><td class="la">${n.la}</td><td>${n.acc} <i>${n.g}</i></td><td>${n.de.join(', ')}${n.note ? `<small>${n.note}</small>` : ''}</td></tr>`; }
  if (VERBS[id]) { const v = VERBS[id], p = midOf(id); return `<tr><td class="la">${v.inf}</td><td>${formOf(id, p)}</td><td>${deOf(id)}<small>${deOf(id, p)}</small></td></tr>`; }
  const w = WORDS[id]; return `<tr><td class="la">${w.la}</td><td><i>${w.kind || ''}</i></td><td>${w.de.join(', ')}${w.note ? `<small>${w.note}</small>` : ''}</td></tr>`;
}
const verbsOf = k => CONJ_VERBS.filter(id => VERBS[id].conj === k);
function presentTable(id) {
  const v = VERBS[id];
  return `<table class="vtab ptab"><caption>${v.inf}${CONJ[v.conj] ? ` · ${CONJ[v.conj].name}` : ' · unregelmäßig'}</caption><tbody>${PERSONS.map((q, i) =>
    `<tr><td>${q.short}</td><td class="la">${formOf(id, i)}</td><td>${deFirst(id, i)}</td></tr>`).join('')}</tbody></table>`;
}

function latinLearnExtras(c) {
  let html = '';
  if (c.vocab) html += `<table class="vtab"><tbody>${c.vocab.map(vocabRow).join('')}</tbody></table>`;
  if (c.conj) html += `<div class="conj-rules">${c.conj.map(k => `<div class="conj-rule"><b>${CONJ[k].name}</b><span class="la">${CONJ[k].example}</span><span>weil ${CONJ[k].why}.</span></div>`).join('')}</div>`;
  if (c.conjList) html += `<div class="conj-rules">${c.conjList.map(k => `<div class="conj-rule"><b>${CONJ[k].name}</b><span class="la">${verbsOf(k).map(id => `${VERBS[id].inf}, ${formOf(id, 0)}`).join(' · ')}</span></div>`).join('')}</div>`;
  if (c.tables) html += c.tables.map(presentTable).join('');
  return { bottom: html };
}
