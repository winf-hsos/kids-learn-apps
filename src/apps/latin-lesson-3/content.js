// Learning content for a grade 6 Latin vocabulary test: lesson 3 of the textbook
// from equus to adiuvare (page 154), with the 1st person singular in the middle
// column, the five conjugation classes, the present tense and translating verb
// forms, as set in the teacher's homework. UI text is German on purpose.
// Every world starts with questions (with hints) instead of a learn level; the
// learn cards stay available to read up on, outside the star logic.

// ---------------------------------------------------------------------------
// Nouns: nominative (la), accusative singular from the middle column (acc) with
// gender (g), German meanings (de), a memory tip and a tip for the accusative.
// ---------------------------------------------------------------------------
const NOUNS = {
  equus: { la: 'equus', acc: 'equum', g: 'm.', de: ['Pferd'], tip: 'Ein Tier, auf dem man reitet.', accTip: 'Wörter auf -us bekommen im Akkusativ meist -um.' },
  lepus: { la: 'lepus', acc: 'leporem', g: 'm.', de: ['Hase'], tip: 'Ein Tier mit langen Ohren, das schnell hoppelt.', accTip: 'Vorsicht: lepus gehört zur konsonantischen Deklination, nicht zur o-Deklination. Der Akkusativ endet auf -em und hat ein r.', note: 'konsonantische Deklination, nicht o-Deklination' },
  canis: { la: 'canis', acc: 'canem', g: 'm.', de: ['Hund'], tip: 'Ein Haustier, das bellt. Die Eckzähne heißen auch „Canini“.', accTip: 'Der Akkusativ endet auf -em.' },
  bos: { la: 'bōs', acc: 'bovem', g: 'm.', de: ['Rind', 'Ochse'], tip: 'Ein großes Tier mit Hörnern, das auf dem Landgut den Pflug zieht.', accTip: 'Der Akkusativ sieht ganz anders aus als bōs: Er hat ein v und endet auf -em.' },
  villa: { la: 'vīlla', acc: 'vīllam', g: 'f.', de: ['Landhaus', 'Landgut'], tip: 'Klingt wie das deutsche Wort „Villa“. Die Lektion heißt „Auf dem Land“.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  uxor: { la: 'uxor', acc: 'uxōrem', g: 'f.', de: ['Ehefrau'], tip: 'Eine Frau, die verheiratet ist.', accTip: 'Der Akkusativ endet auf -em.' },
  cena: { la: 'cēna', acc: 'cēnam', g: 'f.', de: ['Mahlzeit'], tip: 'Die cēna war die Hauptmahlzeit der Römer, vor Einbruch der Dunkelheit.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.', note: 'die Hauptmahlzeit der Römer' },
};

// ---------------------------------------------------------------------------
// Verbs: infinitive, conjugation class and German meanings. A meaning is a
// regular infinitive or [infinitive, ich, du, er, wir, ihr, sie]. The Latin
// present tense comes from the Latin module (formsOf); esse lists its forms. alt holds
// answers that are accepted but not shown.
// ---------------------------------------------------------------------------
const MOEGEN = ['mögen', 'mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'];
const SEHEN = ['sehen', 'sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'];
const VERBS = {
  // Lesson 3, page 154
  delectare: { inf: 'dēlectāre', conj: 'a', de: ['erfreuen'], tip: 'Denk an „Delikatesse“: Die erfreut den Gaumen.' },
  alere: { inf: 'alere', conj: 'cons', de: ['nähren', 'ernähren'], tip: 'Verwandt mit „Alimente“: Geld, damit ein Kind ernährt werden kann.' },
  salutare: { inf: 'salūtāre', conj: 'a', de: ['grüßen'], tip: 'Denk an „Salut!“ und an „salutieren“.' },
  parare: { inf: 'parāre', conj: 'a', de: [['vorbereiten', 'bereite vor', 'bereitest vor', 'bereitet vor', 'bereiten vor', 'bereitet vor', 'bereiten vor'], ['zubereiten', 'bereite zu', 'bereitest zu', 'bereitet zu', 'bereiten zu', 'bereitet zu', 'bereiten zu']], tip: 'Denk an „präparieren“ und an die „Reparatur“.' },
  adiuvare: { inf: 'adiuvāre', conj: 'a', de: ['unterstützen'], tip: 'Denk an den „Adjutanten“, den Helfer eines Offiziers.' },
  // Homework verbs and the teacher's examples from earlier lessons
  audire: { inf: 'audīre', conj: 'i', de: ['hören'], tip: 'Denk an „Audio“.' },
  esse: { inf: 'esse', conj: 'irr', forms: ['sum', 'es', 'est', 'sumus', 'estis', 'sunt'], de: [['sein', 'bin', 'bist', 'ist', 'sind', 'seid', 'sind']] },
  ludere: { inf: 'lūdere', conj: 'cons', de: ['spielen'] },
  cupere: { inf: 'cupere', conj: 'mixed', de: [['wollen', 'will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], 'wünschen', MOEGEN] },
  venire: { inf: 'venīre', conj: 'i', de: ['kommen'] },
  clamare: { inf: 'clāmāre', conj: 'a', de: ['rufen'] },
  placere: { inf: 'placēre', conj: 'e', de: [['gefallen', 'gefalle', 'gefällst', 'gefällt', 'gefallen', 'gefallt', 'gefallen'], ['Spaß machen', 'mache Spaß', 'machst Spaß', 'macht Spaß', 'machen Spaß', 'macht Spaß', 'machen Spaß']] },
  currere: { inf: 'currere', conj: 'cons', de: [['laufen', 'laufe', 'läufst', 'läuft', 'laufen', 'lauft', 'laufen']] },
  amare: { inf: 'amāre', conj: 'a', de: ['lieben', MOEGEN] },
  pergere: { inf: 'pergere', conj: 'cons', de: [['etw. weiter tun', 'tue etw. weiter', 'tust etw. weiter', 'tut etw. weiter', 'tun etw. weiter', 'tut etw. weiter', 'tun etw. weiter'], ['fortsetzen', 'setze fort', 'setzt fort', 'setzt fort', 'setzen fort', 'setzt fort', 'setzen fort']], alt: [['weitermachen', 'mache weiter', 'machst weiter', 'macht weiter', 'machen weiter', 'macht weiter', 'machen weiter']] },
  ridere: { inf: 'rīdēre', conj: 'e', de: ['lachen'] },
  capere: { inf: 'capere', conj: 'mixed', de: [['fangen', 'fange', 'fängst', 'fängt', 'fangen', 'fangt', 'fangen'], 'ergreifen'] },
  cantare: { inf: 'cantāre', conj: 'a', de: ['singen'] },
  exspectare: { inf: 'exspectāre', conj: 'a', de: ['erwarten'] },
  // More verbs from lessons 1 and 2, to practise the conjugation classes
  respondere: { inf: 'respondēre', conj: 'e', de: ['antworten'] },
  debere: { inf: 'dēbēre', conj: 'e', de: [['müssen', 'muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen']] },
  explere: { inf: 'explēre', conj: 'e', de: ['erfüllen'] },
  videre: { inf: 'vidēre', conj: 'e', de: [SEHEN] },
  tenere: { inf: 'tenēre', conj: 'e', de: [['halten', 'halte', 'hältst', 'hält', 'halten', 'haltet', 'halten']] },
  gaudere: { inf: 'gaudēre', conj: 'e', de: [['sich freuen', 'freue mich', 'freust dich', 'freut sich', 'freuen uns', 'freut euch', 'freuen sich']] },
  dicere: { inf: 'dīcere', conj: 'cons', de: ['sagen'] },
  quaerere: { inf: 'quaerere', conj: 'cons', de: ['suchen'] },
  incipere: { inf: 'incipere', conj: 'mixed', de: [['anfangen', 'fange an', 'fängst an', 'fängt an', 'fangen an', 'fangt an', 'fangen an'], 'beginnen'] },
  fugere: { inf: 'fugere', conj: 'mixed', de: ['fliehen', 'meiden'] },
  conspicere: { inf: 'cōnspicere', conj: 'mixed', de: ['erblicken', SEHEN] },
  laborare: { inf: 'labōrāre', conj: 'a', de: ['arbeiten'] },
  rogare: { inf: 'rogāre', conj: 'a', de: ['fragen'] },
  intrare: { inf: 'intrāre', conj: 'a', de: [['betreten', 'betrete', 'betrittst', 'betritt', 'betreten', 'betretet', 'betreten']] },
};

// ---------------------------------------------------------------------------
// Pronouns and small words, as the book lists them (the pronoun rows are split).
// ---------------------------------------------------------------------------
const WORDS = {
  egome: { la: 'ego/mē', kind: 'Pronomen', de: ['ich/mich'], tip: 'Denk an den „Egoisten“, der immer nur an sich denkt. Die erste Form ist der Nominativ, die zweite der Akkusativ.' },
  tute: { la: 'tū/tē', kind: 'Pronomen', de: ['du/dich'], tip: 'tū klingt fast wie „du“. Die zweite Form ist der Akkusativ (wen?).' },
  nos: { la: 'nōs/nōs', kind: 'Pronomen', de: ['wir/uns'], tip: 'Mehrere Personen, zu denen ich gehöre. Nominativ und Akkusativ sind gleich.' },
  vos: { la: 'vōs/vōs', kind: 'Pronomen', de: ['ihr/euch'], tip: 'Mehrere Personen, die ich anspreche. Nominativ und Akkusativ sind gleich.' },
  eumeam: { la: 'eum/eam', kind: 'Pronomen', de: ['ihn/sie'], tip: 'Akkusativ: eum steht für einen Mann, eam für eine Frau.' },
  eoseas: { la: 'eōs/eās', kind: 'Pronomen', de: ['sie (m. Pl.)/sie (f. Pl.)'], alt: ['sie/sie', 'sie'], tip: 'Die Pluralformen von eum/eam: eōs für mehrere Männer, eās für mehrere Frauen.' },
  paulopost: { la: 'paulō post', kind: '', de: ['ein wenig später'], alt: ['wenig später', 'etwas später'], tip: 'post heißt „nach“ (denk an das „PS“, post scriptum, unter einem Brief).' },
  iam: { la: 'iam', kind: 'Adv.', de: ['schon', 'gleich', 'jetzt'], tip: 'Ein kleines Wort für die Zeit, mit drei Bedeutungen.' },
};

// The five classes in the order of the teacher's mail, with her explanations.
const CONJ = {
  a: { name: 'a-Konjugation', example: 'dēlectā-re, dēlectō', why: 'der Stamm auf a endet (schon am Infinitiv erkennbar)', first: 'In der 1. Person Singular verschmilzt das a mit dem -ō: dēlectā-re → dēlectō.' },
  i: { name: 'i-Konjugation', example: 'venī-re, veni-ō', why: 'der Stamm auf i endet (schon am Infinitiv erkennbar)', first: 'Das i bleibt stehen, dann kommt -ō: venī-re → veniō.' },
  e: { name: 'e-Konjugation', example: 'rīdē-re, rīde-ō', why: 'der Stamm auf e endet (das e vor -re ist lang; eindeutig erkennst du es an der 1. Person Singular auf -eō)', first: 'Das e bleibt stehen, dann kommt -ō: rīdē-re → rīdeō.' },
  cons: { name: 'konsonantische Konjugation', example: 'al-e-re, al-ō', why: 'der Stamm auf einen (beliebigen) Konsonanten endet (eindeutig an der 1. Person Singular); das e vor -re ist nur ein Bindevokal', first: 'Der Bindevokal e fällt weg, an den Stamm kommt -ō: al-e-re → alō.' },
  mixed: { name: 'gemischte Konjugation', example: 'cape-re, capi-ō', why: 'sie eine Mischung aus i-Konjugation und konsonantischer Konjugation ist: Der Stamm endet auf i, aber der Infinitiv hat ein kurzes e vor dem -re wie die konsonantische', first: 'Aus -ere wird -iō: capere → capiō.' },
};
const CONJ_ORDER = ['a', 'i', 'e', 'cons', 'mixed'];

const NOUN_IDS = Object.keys(NOUNS);
const L3_VERBS = ['delectare', 'alere', 'salutare', 'parare', 'adiuvare'];
const WORD_IDS = Object.keys(WORDS);
// Homework 2: conjugate these verbs. Homework 3: translate these forms ("verbId.person").
const HW_CONJ = ['salutare', 'alere', 'audire', 'esse', 'ludere', 'cupere', 'venire', 'parare'];
const HW_FORMS = ['clamare.1', 'placere.5', 'currere.4', 'amare.0', 'esse.4', 'alere.3', 'pergere.1', 'salutare.3'];
// Verbs whose forms are translated: lesson 3, both homework lists and the teacher's examples.
const TRANS_VERBS = [...L3_VERBS, 'audire', 'esse', 'ludere', 'cupere', 'venire', 'clamare', 'placere', 'currere', 'amare', 'pergere', 'ridere', 'capere', 'cantare'];
const CONJ_VERBS = Object.keys(VERBS).filter(id => VERBS[id].conj !== 'irr');
const SORT_VERBS = [...L3_VERBS, 'audire', 'ludere', 'cupere', 'venire', 'clamare', 'placere', 'currere', 'amare', 'pergere', 'ridere', 'capere'];
const OLD_VERBS = CONJ_VERBS.filter(id => !L3_VERBS.includes(id));
const sortItems = ids => ids.map(id => ({ t: `${plain(VERBS[id].inf)}, ${plain(formOf(id, 0))}`, b: CONJ_ORDER.indexOf(VERBS[id].conj) }));

// ---------------------------------------------------------------------------
// Fixed questions: single pronouns, pronouns in sentences, the endings.
// ---------------------------------------------------------------------------
const sent = (la, de) => `<span class="sent">${la}</span><span class="sent gap">${de}</span>`;
const PRONOUN_ITEMS = [
  { q: 'Was heißt <b>ego</b>?', o: ['ich', 'mich', 'du', 'wir'], a: 0, x: 'ego/mē: ich/mich. ego ist der Nominativ.', hint: ['Denk an den „Egoisten“.'] },
  { q: 'Was heißt <b>mē</b>?', o: ['mich', 'ich', 'dich', 'uns'], a: 0, x: 'ego/mē: ich/mich. mē ist der Akkusativ (wen?).', hint: ['ego/mē: Die zweite Form ist der Akkusativ.', 'Frag „wen?“: Der Hund sieht …'] },
  { q: 'Was heißt <b>tū</b>?', o: ['du', 'dich', 'ich', 'ihr'], a: 0, x: 'tū/tē: du/dich. tū ist der Nominativ.', hint: ['tū klingt fast wie das deutsche Wort.'] },
  { q: 'Was heißt <b>tē</b>?', o: ['dich', 'du', 'mich', 'euch'], a: 0, x: 'tū/tē: du/dich. tē ist der Akkusativ.', hint: ['tū/tē: Die zweite Form ist der Akkusativ.', 'Frag „wen?“: Ich grüße …'] },
  { q: 'Was heißt <b>nōs</b>?', o: ['wir oder uns', 'ihr oder euch', 'ich oder mich', 'sie'], a: 0, x: 'nōs/nōs: wir/uns. Nominativ und Akkusativ sind gleich.', hint: ['Mehrere Personen, und ich gehöre dazu.'] },
  { q: 'Was heißt <b>vōs</b>?', o: ['ihr oder euch', 'wir oder uns', 'du oder dich', 'sie'], a: 0, x: 'vōs/vōs: ihr/euch. Nominativ und Akkusativ sind gleich.', hint: ['Mehrere Personen, die ich anspreche.'] },
  { q: 'Was heißt <b>eum</b>?', o: ['ihn', 'sie (eine Frau)', 'sie (mehrere)', 'mich'], a: 0, x: 'eum/eam: ihn/sie. eum steht für einen Mann.', hint: ['eum/eam: Die erste Form steht für einen Mann.'] },
  { q: 'Was heißt <b>eam</b>?', o: ['sie (eine Frau)', 'ihn', 'sie (mehrere Männer)', 'dich'], a: 0, x: 'eum/eam: ihn/sie. eam steht für eine Frau, wie die Endung -am bei vīllam und cēnam.', hint: ['Die Endung -am kennst du von vīllam und cēnam, das sind Feminina.'] },
  { q: 'Was heißt <b>eōs</b>?', o: ['sie (mehrere Männer)', 'sie (mehrere Frauen)', 'ihn', 'sie (eine Frau)'], a: 0, x: 'eōs/eās: sie (m. Pl.)/sie (f. Pl.). eōs ist der Plural von eum.', hint: ['eōs ist der Plural von eum.'] },
  { q: 'Was heißt <b>eās</b>?', o: ['sie (mehrere Frauen)', 'sie (mehrere Männer)', 'ihn', 'sie (eine Frau)'], a: 0, x: 'eōs/eās: sie (m. Pl.)/sie (f. Pl.). eās ist der Plural von eam.', hint: ['eās ist der Plural von eam.'] },
  { q: 'Was heißt <b>„uns“</b> auf Latein?', o: ['nōs', 'vōs', 'mē', 'eōs'], a: 0, x: 'nōs/nōs: wir/uns.', hint: ['Bei „wir“ und „uns“ ist es dasselbe Wort.'] },
  { q: 'Was heißt <b>„ihn“</b> auf Latein?', o: ['eum', 'eam', 'eōs', 'mē'], a: 0, x: 'eum/eam: ihn/sie.', hint: ['Die Form für einen Mann endet wie equum.'] },
];
const SENTENCE_ITEMS = [
  { q: sent('Canis mē salūtat.', 'Der Hund grüßt …'), o: ['mich', 'ich', 'dich', 'uns'], a: 0, x: 'Canis mē salūtat. Der Hund grüßt mich.', hint: ['mē ist der Akkusativ von ego.'] },
  { q: sent('Uxor eum adiuvat.', 'Die Ehefrau unterstützt …'), o: ['ihn', 'sie', 'uns', 'dich'], a: 0, x: 'Uxor eum adiuvat. Die Ehefrau unterstützt ihn.', hint: ['eum steht für einen Mann.'] },
  { q: sent('Vīlla nōs dēlectat.', 'Das Landhaus erfreut …'), o: ['uns', 'euch', 'mich', 'ihn'], a: 0, x: 'Vīlla nōs dēlectat. Das Landhaus erfreut uns.', hint: ['nōs heißt wir oder uns.'] },
  { q: sent('Equus vōs exspectat.', 'Das Pferd erwartet …'), o: ['euch', 'uns', 'dich', 'sie'], a: 0, x: 'Equus vōs exspectat. Das Pferd erwartet euch.', hint: ['vōs heißt ihr oder euch.'] },
  { q: sent('Puella tē salūtat.', 'Das Mädchen grüßt …'), o: ['dich', 'du', 'mich', 'euch'], a: 0, x: 'Puella tē salūtat. Das Mädchen grüßt dich.', hint: ['tē ist der Akkusativ von tū.'] },
  { q: sent('Bōs eam videt.', 'Der Ochse sieht …'), o: ['sie', 'ihn', 'mich', 'euch'], a: 0, x: 'Bōs eam videt. Der Ochse sieht sie (eine Frau).', hint: ['eam steht für eine Frau.'] },
  { q: sent('Canis eōs exspectat.', 'Der Hund erwartet …'), o: ['sie', 'ihn', 'uns', 'dich'], a: 0, x: 'Canis eōs exspectat. Der Hund erwartet sie (mehrere Männer).', hint: ['eōs ist der Plural von eum.'] },
  { q: sent('Ego cēnam parō.', '… bereite die Mahlzeit vor.'), o: ['Ich', 'Du', 'Wir', 'Er'], a: 0, x: 'Ego cēnam parō. Ich bereite die Mahlzeit vor. Die Endung -ō zeigt es auch.', hint: ['Denk an den Egoisten, und schau auf die Endung von parō.'] },
  { q: sent('Tū equum alis.', '… ernährst das Pferd.'), o: ['Du', 'Ich', 'Ihr', 'Er'], a: 0, x: 'Tū equum alis. Du ernährst das Pferd. Die Endung -s zeigt es auch.', hint: ['tū klingt fast wie das deutsche Wort.'] },
  { q: sent('Nōs canem alimus.', '… ernähren den Hund.'), o: ['Wir', 'Ihr', 'Ich', 'Du'], a: 0, x: 'Nōs canem alimus. Wir ernähren den Hund. Die Endung -mus zeigt es auch.', hint: ['Die Endung -mus gehört zu wir.'] },
  { q: sent('Vōs uxōrem adiuvātis.', '… unterstützt die Ehefrau.'), o: ['Ihr', 'Wir', 'Du', 'Ich'], a: 0, x: 'Vōs uxōrem adiuvātis. Ihr unterstützt die Ehefrau. Die Endung -tis zeigt es auch.', hint: ['Die Endung -tis gehört zu ihr.'] },
];
const ENDING_ITEMS = [
  { q: 'Welche Endung gehört zu <b>ich</b>?', o: ['-ō', '-s', '-mus', '-t'], a: 0, x: 'ich: -ō, zum Beispiel salūtō, ich grüße (bei esse: sum).', hint: [endingHint] },
  { q: 'Welche Endung gehört zu <b>du</b>?', o: ['-s', '-t', '-tis', '-ō'], a: 0, x: 'du: -s, zum Beispiel salūtās, du grüßt.', hint: [endingHint] },
  { q: 'Welche Endung gehört zu <b>er/sie/es</b>?', o: ['-t', '-nt', '-s', '-tis'], a: 0, x: 'er/sie/es: -t, zum Beispiel salūtat, er grüßt.', hint: [endingHint] },
  { q: 'Welche Endung gehört zu <b>wir</b>?', o: ['-mus', '-tis', '-nt', '-s'], a: 0, x: 'wir: -mus, zum Beispiel cantāmus, wir singen.', hint: [endingHint] },
  { q: 'Welche Endung gehört zu <b>ihr</b>?', o: ['-tis', '-mus', '-nt', '-t'], a: 0, x: 'ihr: -tis, zum Beispiel salūtātis, ihr grüßt.', hint: [endingHint] },
  { q: 'Welche Endung gehört zu <b>sie</b> (Plural)?', o: ['-nt', '-t', '-mus', '-tis'], a: 0, x: 'sie (Plural): -nt, zum Beispiel salūtant, sie grüßen.', hint: [endingHint] },
  { q: 'Welche Person zeigt die Endung <b>-tis</b>?', o: ['ihr', 'wir', 'sie', 'du'], a: 0, x: '-tis ist die 2. Person Plural: ihr.', hint: [endingHint] },
  { q: 'Welche Person zeigt die Endung <b>-mus</b>?', o: ['wir', 'ihr', 'sie', 'ich'], a: 0, x: '-mus ist die 1. Person Plural: wir.', hint: [endingHint] },
  { q: 'Was heißt <b>sum</b>?', o: ['ich bin', 'er ist', 'wir sind', 'du bist'], a: 0, x: 'esse ist unregelmäßig: sum, es, est, sumus, estis, sunt.', hint: ['esse ist unregelmäßig. Bei „ich“ endet die Form hier auf -m statt auf -ō.'] },
  { q: 'Was heißt <b>es</b> (von esse)?', o: ['du bist', 'er ist', 'ihr seid', 'ich bin'], a: 0, x: 'es heißt du bist (Endung -s), est heißt er/sie/es ist.', hint: [endingHint] },
  { q: 'Was heißt <b>estis</b>?', o: ['ihr seid', 'sie sind', 'wir sind', 'er ist'], a: 0, x: 'estis heißt ihr seid (Endung -tis).', hint: [endingHint] },
  { q: 'Was heißt <b>sunt</b>?', o: ['sie sind', 'ihr seid', 'wir sind', 'er ist'], a: 0, x: 'sunt heißt sie sind (Endung -nt).', hint: [endingHint] },
];

// ---------------------------------------------------------------------------
// Worlds. Learn cards are for reading up only ("Nachlesen" and Spickzettel).
// Never reorder worlds or levels: progress is stored per world id and position.
// ---------------------------------------------------------------------------
const TOPICS = [
  {
    id: 'nouns', img: 'img/nouns.webp', title: 'Tiere und Landgut', sub: 'Die Nomen aus Lektion 3, immer mit Akkusativ', art: 'domus', badge: 'Gutsherr',
    learn: [
      { h: 'Nomen aus Lektion 3', p: 'Bei Nomen lernst du die mittlere Spalte mit: den Akkusativ Singular und das Geschlecht.', vocab: NOUN_IDS },
      { h: 'Vorsicht bei lepus und bōs', bullets: ['lepus, leporem: gehört zur konsonantischen Deklination, nicht zur o-Deklination.', 'bōs, bovem: Der Akkusativ sieht ganz anders aus.', 'Die cēna war die Hauptmahlzeit der Römer, vor Einbruch der Dunkelheit.'] },
    ],
    levels: [
      { type: 'vmc', title: 'Neue Wörter', words: NOUN_IDS },
      { type: 'vmatch', title: 'Paare finden', words: NOUN_IDS, prompt: 'Verbinde jedes lateinische Wort mit seiner Bedeutung.' },
      { type: 'vacc', title: 'Akkusativ', words: NOUN_IDS },
      { type: 'vnom', title: 'Akkusativ erkennen', words: NOUN_IDS },
      { type: 'vtest', title: 'Wie im Test', words: NOUN_IDS },
    ],
  },
  {
    id: 'verbs', img: 'img/verbs.webp', title: 'Verben mit ich-Form', sub: 'Neu: In der mittleren Spalte steht die 1. Person Singular', art: 'verba', badge: 'Verben-Profi',
    learn: [
      { h: 'Neu ab Lektion 3', p: 'In der mittleren Spalte steht bei Verben nicht mehr die 3. Person Singular, sondern die 1. Person Singular, und die musst du unbedingt mitlernen. dēlectō heißt „ich erfreue“.', vocab: L3_VERBS },
    ],
    levels: [
      { type: 'vmc', title: 'Neue Verben', words: L3_VERBS },
      { type: 'vfirst', title: 'Mittlere Spalte', words: L3_VERBS },
      { type: 'vmatch', title: 'Paare finden', words: L3_VERBS, prompt: 'Verbinde jeden Infinitiv mit seiner Bedeutung.' },
      { type: 'vwho', title: 'Wer tut es?', words: L3_VERBS, n: 10 },
      { type: 'vtest', title: 'Wie im Test', words: L3_VERBS },
    ],
  },
  {
    id: 'words', img: 'img/words.webp', title: 'Pronomen und kleine Wörter', sub: 'ego/mē bis eōs/eās, paulō post und iam', art: 'tabula', badge: 'Wortjäger',
    learn: [
      { h: 'Pronomen', p: 'Die erste Form ist der Nominativ (wer?), die zweite der Akkusativ (wen?). Bei nōs und vōs sind beide gleich.', vocab: ['egome', 'tute', 'nos', 'vos', 'eumeam', 'eoseas'] },
      { h: 'Kleine Wörter', vocab: ['paulopost', 'iam'] },
    ],
    levels: [
      { type: 'vmc', title: 'Neue Wörter', words: WORD_IDS },
      { type: 'mix', title: 'Ein Wort, eine Form', items: PRONOUN_ITEMS },
      { type: 'mix', title: 'Pronomen im Satz', items: SENTENCE_ITEMS },
      { type: 'vmatch', title: 'Paare finden', words: WORD_IDS, prompt: 'Verbinde jedes Wort mit seiner Bedeutung.' },
      { type: 'vtest', title: 'Wie im Test', words: WORD_IDS },
    ],
  },
  {
    id: 'conj', img: 'img/conj.webp', title: 'Konjugation erkennen', sub: 'Am Infinitiv oder spätestens an der 1. Person Singular', art: 'columnae', badge: 'Baumeister',
    learn: [
      { h: 'So erkennst du die Konjugation', p: 'Am Infinitiv oder mindestens an der 1. Person Singular erkennst du, zu welcher Konjugation ein Verb gehört:', conj: CONJ_ORDER },
      { h: 'Verben nach Konjugation', conjList: CONJ_ORDER, p: 'esse ist unregelmäßig und gehört zu keiner Konjugation.' },
    ],
    levels: [
      { type: 'conj', title: 'Welche Konjugation?', words: SORT_VERBS, n: 10 },
      { type: 'sort', title: 'Sortieren', prompt: 'Zu welcher Konjugation gehört das Verb?', buckets: CONJ_ORDER.map(k => CONJ[k].name), items: sortItems(SORT_VERBS) },
      { type: 'vfirst', title: 'ich-Form bilden', words: OLD_VERBS, n: 10 },
      { type: 'conj', title: 'Alle Verben', words: CONJ_VERBS, n: 12 },
    ],
  },
  {
    id: 'present', img: 'img/present.webp', title: 'Konjugieren', sub: 'Präsens: salutare, alere, audire, esse und die anderen aus der Hausaufgabe', art: 'tabula', badge: 'Konjugator',
    learn: [
      { h: 'Die Endungen', bullets: ['ich: -ō (bei esse -m)', 'du: -s', 'er/sie/es: -t', 'wir: -mus', 'ihr: -tis', 'sie: -nt'] },
      { h: 'a-Konjugation', tables: ['salutare', 'parare'] },
      { h: 'i-Konjugation', p: 'Achte auf die 3. Person Plural: -iunt.', tables: ['audire', 'venire'] },
      { h: 'e-Konjugation', tables: ['ridere'] },
      { h: 'konsonantische Konjugation', p: 'Zwischen Stamm und Endung steht oft ein i, in der 3. Person Plural ein u.', tables: ['alere', 'ludere'] },
      { h: 'gemischte Konjugation', p: 'Wie die konsonantische, aber mit i in der 1. Person Singular und in der 3. Person Plural.', tables: ['cupere'] },
      { h: 'esse (unregelmäßig)', tables: ['esse'] },
    ],
    levels: [
      { type: 'mix', title: 'Endungen', items: ENDING_ITEMS },
      { type: 'vbuild', title: 'Formen bilden', words: HW_CONJ.filter(id => id !== 'esse'), n: 10 },
      { type: 'vbuild', title: 'esse', words: ['esse'] },
      { type: 'vtable', title: 'Hausaufgabe: konjugieren', words: HW_CONJ },
      { type: 'vbuild', title: 'Gemischt', words: TRANS_VERBS, n: 12 },
    ],
  },
  {
    id: 'translate', img: 'img/translate.webp', title: 'Verbformen übersetzen', sub: 'Mit Person und Numerus, wie cantāmus: wir singen', art: 'laurus', badge: 'Übersetzer',
    learn: [
      { h: 'Person und Numerus', p: 'Die Endung zeigt dir, wer etwas tut. Übersetze immer mit dem passenden Pronomen: cantāmus heißt „wir singen“.', bullets: ['-ō: ich', '-s: du', '-t: er/sie/es', '-mus: wir', '-tis: ihr', '-nt: sie'] },
      { h: 'Die Hausaufgabe', bullets: HW_FORMS.map(k => { const [id, p] = k.split('.'); return `${formOf(id, +p)}: ${deOf(id, +p)}`; }) },
    ],
    levels: [
      { type: 'vwho', title: 'Wer tut es?', words: TRANS_VERBS, n: 10 },
      { type: 'vtrans', title: 'Hausaufgabe: übersetzen', forms: HW_FORMS },
      { type: 'vswipe', title: 'Passt das?', words: TRANS_VERBS, n: 12 },
      { type: 'vtrans', title: 'Gemischt', words: TRANS_VERBS, n: 12 },
    ],
  },
];
