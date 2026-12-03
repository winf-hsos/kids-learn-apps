// Learning content for a grade 6 Latin class test on lessons 2 and 3 of the
// textbook: the vocabulary of both lessons (pages 152-155, with the verbs from
// "Salve" and lesson 1 that lesson 2 lists) and the grammar of lesson 3 as the
// self-check sheet orders it: personal endings, stem, Aussprechvokal and ending,
// esse, personal pronouns, the adverbial of direction and the villa rustica.
// UI text is German on purpose. Every world starts with questions (with hints);
// the learn cards stay available to read up on, outside the star logic.
// The sentences are written for this app, not copied from the book.

// ---------------------------------------------------------------------------
// Nouns: nominative (la), the book's middle column (acc) with gender (g),
// German meanings (de), a memory tip and a tip for the accusative.
// ---------------------------------------------------------------------------
const NEUTER_TIP = 'Neutrum: Der Akkusativ sieht aus wie der Nominativ.';
const NOUNS = {
  // Lesson 2, pages 152-153
  soror: { la: 'soror', acc: 'sorōrem', g: 'f.', de: ['Schwester'], tip: 'Klingt ein bisschen wie englisch „sister“.', accTip: 'Der Akkusativ endet auf -em, und das o davor wird lang: sorōrem.' },
  puer: { la: 'puer', acc: 'puerum', g: 'm.', de: ['Kind', 'Junge'], tip: 'Puella ist das Mädchen, puer das Gegenstück.', accTip: 'Hänge -um an.' },
  puella: { la: 'puella', acc: 'puellam', g: 'f.', de: ['Mädchen'], tip: 'Das Gegenstück zu puer, dem Jungen.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  frater: { la: 'frāter', acc: 'frātrem', g: 'm.', de: ['Bruder'], tip: 'Klingt wie englisch „brother“, und denk an „fraternité“.', accTip: 'Das e fällt weg: frātrem.' },
  vir: { la: 'vir', acc: 'virum', g: 'm.', de: ['Mann'], tip: 'Ein erwachsener Mensch, kein Kind und keine Frau.', accTip: 'Hänge -um an.' },
  liberi: { la: 'līberī', acc: 'līberōs', g: 'm. Pl.', de: ['Kinder'], tip: 'Dieses Wort kommt nur im Plural vor. Gemeint sind die Kinder einer Familie.', accTip: 'Nur Plural: Aus -ī wird im Akkusativ -ōs.', note: 'kommt nur im Plural vor' },
  parentes: { la: 'parentēs', acc: 'parentēs', g: 'm. Pl.', de: ['Eltern'], tip: 'Englisch „parents“.', accTip: 'Nur Plural, und der Akkusativ sieht aus wie der Nominativ.', note: 'nur Plural; englisch parents' },
  atrium: { la: 'ātrium', acc: 'ātrium', g: 'n.', de: ['Atrium'], tip: 'Das Wort gibt es auch im Deutschen: die große Halle eines römischen Hauses.', accTip: NEUTER_TIP },
  peristylium: { la: 'peristȳlium', acc: 'peristȳlium', g: 'n.', de: ['Peristyl'], tip: 'Der Innenhof mit Säulengang im römischen Haus, auf Deutsch fast gleich.', accTip: NEUTER_TIP },
  culina: { la: 'culīna', acc: 'culīnam', g: 'f.', de: ['Küche'], tip: 'Denk an „kulinarisch“.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  otium: { la: 'ōtium', acc: 'ōtium', g: 'n.', de: ['Ruhe', 'Freizeit'], tip: 'Das Gegenteil von Arbeit.', accTip: NEUTER_TIP },
  officium: { la: 'officium', acc: 'officium', g: 'n.', de: ['Pflicht'], tip: 'Englisch „office“ (Büro): Dort erfüllt man seine Pflicht.', accTip: NEUTER_TIP, note: 'englisch office (Büro)' },
  labor: { la: 'labor', acc: 'labōrem', g: 'm.', de: ['Mühe', 'Arbeit'], tip: 'Davon kommt das (Chemie-)Labor.', accTip: 'Der Akkusativ endet auf -em, das o davor wird lang.', note: 'davon kommt das Labor' },
  // Lesson 3, pages 154-155
  equus: { la: 'equus', acc: 'equum', g: 'm.', de: ['Pferd'], tip: 'Ein Tier, auf dem man reitet.', accTip: 'Wörter auf -us bekommen im Akkusativ meist -um.' },
  lepus: { la: 'lepus', acc: 'leporem', g: 'm.', de: ['Hase'], tip: 'Ein Tier mit langen Ohren, das schnell hoppelt.', accTip: 'Vorsicht: lepus gehört zur konsonantischen Deklination, nicht zur o-Deklination. Der Akkusativ endet auf -em und hat ein r.', note: 'konsonantische Deklination, nicht o-Deklination' },
  canis: { la: 'canis', acc: 'canem', g: 'm.', de: ['Hund'], tip: 'Ein Haustier, das bellt. Die Eckzähne heißen auch „Canini“.', accTip: 'Der Akkusativ endet auf -em.' },
  bos: { la: 'bōs', acc: 'bovem', g: 'm.', de: ['Rind', 'Ochse'], tip: 'Ein großes Tier mit Hörnern, das auf dem Landgut den Pflug zieht.', accTip: 'Der Akkusativ sieht ganz anders aus als bōs: Er hat ein v und endet auf -em.' },
  villa: { la: 'vīlla', acc: 'vīllam', g: 'f.', de: ['Landhaus', 'Landgut'], tip: 'Klingt wie das deutsche Wort „Villa“. Die Lektion heißt „Auf dem Land“.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  uxor: { la: 'uxor', acc: 'uxōrem', g: 'f.', de: ['Ehefrau'], tip: 'Eine Frau, die verheiratet ist.', accTip: 'Der Akkusativ endet auf -em.' },
  cena: { la: 'cēna', acc: 'cēnam', g: 'f.', de: ['Mahlzeit'], tip: 'Die cēna war die Hauptmahlzeit der Römer, vor Einbruch der Dunkelheit.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.', note: 'die Hauptmahlzeit der Römer' },
  hortus: { la: 'hortus', acc: 'hortum', g: 'm.', de: ['Garten'], tip: 'Denk an „Hortensie“, eine Gartenblume.', accTip: 'Wörter auf -us bekommen im Akkusativ meist -um.' },
};

// ---------------------------------------------------------------------------
// Verbs: infinitive, conjugation class and German meanings (a regular
// infinitive or [infinitive, ich, du, er, wir, ihr, sie]). mid: 2 marks verbs
// whose middle column in the book is still the 3rd person singular (lesson 2,
// "Salve", lesson 1); from lesson 3 on it is the 1st person singular.
// ---------------------------------------------------------------------------
const MOEGEN = ['mögen', 'mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'];
const SEHEN = ['sehen', 'sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'];
const VERBS = {
  // Lesson 2
  amare: { inf: 'amāre', conj: 'a', mid: 2, de: ['lieben', MOEGEN], tip: 'Denk an „Amor“, den Gott der Liebe.' },
  respondere: { inf: 'respondēre', conj: 'e', mid: 2, de: ['antworten'], tip: 'Englisch „respond“.' },
  conspicere: { inf: 'cōnspicere', conj: 'mixed', mid: 2, de: ['erblicken', SEHEN], tip: 'Darin steckt -spic-, wie in „Spiegel“ und „Spektakel“: etwas mit den Augen.' },
  fugere: { inf: 'fugere', conj: 'mixed', mid: 2, de: ['fliehen', 'meiden'], tip: 'Denk an „Flucht“: Wer flieht, ist auf der Flucht.' },
  capere: { inf: 'capere', conj: 'mixed', mid: 2, de: [['fangen', 'fange', 'fängst', 'fängt', 'fangen', 'fangt', 'fangen'], 'ergreifen'], tip: 'Englisch „capture“.' },
  debere: { inf: 'dēbēre', conj: 'e', mid: 2, de: [['müssen', 'muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen']], tip: 'Servī labōrāre dēbent: Sklaven …' },
  nondebere: { inf: 'nōn dēbēre', conj: 'e', mid: 2, noConj: true, de: [['nicht dürfen', 'darf nicht', 'darfst nicht', 'darf nicht', 'dürfen nicht', 'dürft nicht', 'dürfen nicht']], tip: 'Vorsicht: nicht „nicht müssen“, sondern ein Verbot.' },
  cupere: { inf: 'cupere', conj: 'mixed', mid: 2, de: [['wollen', 'will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], 'wünschen', MOEGEN], tip: 'Lūdere cupiunt: Sie … spielen. Denk an Cupido, der Wünsche weckt.' },
  explere: { inf: 'explēre', conj: 'e', mid: 2, de: ['erfüllen'], tip: 'Man erfüllt seine Pflicht (officium).' },
  dicere: { inf: 'dīcere', conj: 'cons', mid: 2, de: ['sagen'], tip: 'Denk an „Diktat“: Die Lehrerin sagt etwas, und du schreibst mit.' },
  incipere: { inf: 'incipere', conj: 'mixed', mid: 2, de: [['anfangen', 'fange an', 'fängst an', 'fängt an', 'fangen an', 'fangt an', 'fangen an'], 'beginnen'], tip: 'Līberī rīdēre incipiunt: Die Kinder … zu lachen.' },
  placere: { inf: 'placēre', conj: 'e', mid: 2, de: [['gefallen', 'gefalle', 'gefällst', 'gefällt', 'gefallen', 'gefallt', 'gefallen'], ['Spaß machen', 'mache Spaß', 'machst Spaß', 'macht Spaß', 'machen Spaß', 'macht Spaß', 'machen Spaß']], tip: 'Englisch „please“: Was gefällt, macht Spaß.' },
  pergere: { inf: 'pergere', conj: 'cons', mid: 2, de: [['etw. weiter tun', 'tue etw. weiter', 'tust etw. weiter', 'tut etw. weiter', 'tun etw. weiter', 'tut etw. weiter', 'tun etw. weiter'], ['fortsetzen', 'setze fort', 'setzt fort', 'setzt fort', 'setzen fort', 'setzt fort', 'setzen fort']], alt: [['weitermachen', 'mache weiter', 'machst weiter', 'macht weiter', 'machen weiter', 'macht weiter', 'machen weiter']], tip: 'Līberī lūdere pergunt: Die Kinder spielen …' },
  // From "Salve" and lesson 1 (infinitives listed on page 153)
  clamare: { inf: 'clāmāre', conj: 'a', mid: 2, de: ['rufen'], tip: 'Denk an „Reklame“: Da wird etwas laut ausgerufen.' },
  venire: { inf: 'venīre', conj: 'i', mid: 2, de: ['kommen'], tip: 'Caesar: „Vēnī, vīdī, vīcī“, ich kam, sah und siegte.' },
  laborare: { inf: 'labōrāre', conj: 'a', mid: 2, de: ['arbeiten'], tip: 'Im Labor wird gearbeitet.' },
  ludere: { inf: 'lūdere', conj: 'cons', mid: 2, de: ['spielen'], tip: 'Ludo ist ein Brettspiel.' },
  cantare: { inf: 'cantāre', conj: 'a', mid: 2, de: ['singen'], tip: 'Denk an die „Kantate“, ein Musikstück zum Singen.' },
  gaudere: { inf: 'gaudēre', conj: 'e', mid: 2, de: [['sich freuen', 'freue mich', 'freust dich', 'freut sich', 'freuen uns', 'freut euch', 'freuen sich']], tip: 'Denk an „Gaudi“: Da freuen sich alle.' },
  currere: { inf: 'currere', conj: 'cons', mid: 2, de: [['laufen', 'laufe', 'läufst', 'läuft', 'laufen', 'lauft', 'laufen']], tip: 'Ein „Kurier“ läuft schnell mit einer Nachricht.' },
  exspectare: { inf: 'exspectāre', conj: 'a', de: ['erwarten'], tip: 'Englisch „expect“.' },
  audire: { inf: 'audīre', conj: 'i', mid: 2, de: ['hören'], tip: 'Denk an „Audio“.' },
  rogare: { inf: 'rogāre', conj: 'a', mid: 2, de: ['fragen'], tip: 'Wer etwas wissen will, tut das.' },
  quaerere: { inf: 'quaerere', conj: 'cons', mid: 2, de: ['suchen'], tip: 'Englisch „quest“, die Suche.' },
  videre: { inf: 'vidēre', conj: 'e', mid: 2, de: [SEHEN], tip: 'Denk an „Video“.' },
  intrare: { inf: 'intrāre', conj: 'a', mid: 2, de: [['betreten', 'betrete', 'betrittst', 'betritt', 'betreten', 'betretet', 'betreten'], ['eintreten', 'trete ein', 'trittst ein', 'tritt ein', 'treten ein', 'tretet ein', 'treten ein']], tip: 'Englisch „enter“, und das „Intro“ ist der Eingang eines Lieds.' },
  ridere: { inf: 'rīdēre', conj: 'e', mid: 2, de: ['lachen'], tip: 'Denk an „ridikül“, lächerlich.' },
  tenere: { inf: 'tenēre', conj: 'e', mid: 2, de: [['halten', 'halte', 'hältst', 'hält', 'halten', 'haltet', 'halten']], tip: 'Ein „Tenor“ hält im Chor die Melodie.' },
  // Lesson 3: the middle column is now the 1st person singular
  delectare: { inf: 'dēlectāre', conj: 'a', de: ['erfreuen'], tip: 'Denk an „Delikatesse“: Die erfreut den Gaumen.' },
  alere: { inf: 'alere', conj: 'cons', de: ['nähren', 'ernähren'], tip: 'Verwandt mit „Alimente“: Geld, damit ein Kind ernährt werden kann.' },
  salutare: { inf: 'salūtāre', conj: 'a', de: ['grüßen'], tip: 'Denk an „Salut!“ und an „salutieren“.' },
  parare: { inf: 'parāre', conj: 'a', de: [['vorbereiten', 'bereite vor', 'bereitest vor', 'bereitet vor', 'bereiten vor', 'bereitet vor', 'bereiten vor'], ['zubereiten', 'bereite zu', 'bereitest zu', 'bereitet zu', 'bereiten zu', 'bereitet zu', 'bereiten zu']], tip: 'Denk an „präparieren“ und an die „Reparatur“.' },
  adiuvare: { inf: 'adiuvāre', conj: 'a', de: ['unterstützen'], tip: 'Denk an den „Adjutanten“, den Helfer eines Offiziers.' },
  caedere: { inf: 'caedere', conj: 'cons', de: ['töten', 'schlachten'], tip: 'Auf dem Landgut passiert das mit Tieren, bevor es Fleisch gibt.' },
  servare: { inf: 'servāre', conj: 'a', de: ['retten'], tip: 'Ein Bademeister tut das. Nicht verwechseln mit servus, dem Sklaven.' },
  instruere: { inf: 'īnstruere', conj: 'cons', de: [['anweisen', 'weise an', 'weist an', 'weist an', 'weisen an', 'weist an', 'weisen an'], 'unterrichten'], tip: 'Englisch „instruction“ (Anweisung), und ein Instrukteur bringt anderen etwas bei.' },
  esse: { inf: 'esse', conj: 'irr', forms: ['sum', 'es', 'est', 'sumus', 'estis', 'sunt'], de: [['sein', 'bin', 'bist', 'ist', 'sind', 'seid', 'sind']], tip: 'Das wichtigste Verb überhaupt, unregelmäßig wie im Deutschen.' },
};

// ---------------------------------------------------------------------------
// Pronouns and small words, as the book lists them (the pronoun rows are split).
// ---------------------------------------------------------------------------
const WORDS = {
  // Lesson 2
  iterum: { la: 'iterum', kind: 'Adv.', de: ['wieder'], tip: 'Noch einmal, ein zweites Mal.' },
  itaque: { la: 'itaque', kind: 'Adv.', de: ['deshalb'], tip: 'Es nennt die Folge von etwas, wie „darum“.' },
  adhuc: { la: 'adhūc', kind: 'Adv.', de: ['bis jetzt', 'noch'], tip: 'Ein Zeitwort: bis zu diesem Augenblick.' },
  statim: { la: 'statim', kind: 'Adv.', de: ['sofort'], tip: 'Ohne zu warten, auf der Stelle.' },
  semper: { la: 'semper', kind: 'Adv.', de: ['immer'], tip: 'Das Gegenteil von „nie“.' },
  cur: { la: 'cūr?', kind: 'Fragewort', de: ['warum?'], tip: 'Damit fragst du nach dem Grund.' },
  salvete: { la: 'Salvēte!', kind: 'Gruß an mehrere', de: ['Seid gegrüßt!'], alt: ['Seid gegrüßt', 'Hallo'], tip: 'Salvē! sagt man zu einem, Salvēte! zu mehreren.' },
  sunt: { la: 'sunt', kind: 'Form von esse', de: ['sie sind'], tip: 'Die 3. Person Plural von esse.' },
  // Lesson 3
  quid: { la: 'quid?', kind: 'Fragewort', de: ['was?'], tip: 'Ein Fragewort aus der Wiederholung von Lektion 3.' },
  ubi: { la: 'ubi?', kind: 'Fragewort', de: ['wo?'], tip: 'Damit fragst du nach dem Ort. Nicht verwechseln mit quō? (wohin?).' },
  egome: { la: 'ego/mē', kind: 'Pronomen', de: ['ich/mich'], tip: 'Denk an den „Egoisten“, der immer nur an sich denkt. Die erste Form ist der Nominativ, die zweite der Akkusativ.' },
  tute: { la: 'tū/tē', kind: 'Pronomen', de: ['du/dich'], tip: 'tū klingt fast wie „du“. Die zweite Form ist der Akkusativ (wen?).' },
  nos: { la: 'nōs/nōs', kind: 'Pronomen', de: ['wir/uns'], tip: 'Mehrere Personen, zu denen ich gehöre. Nominativ und Akkusativ sind gleich.' },
  vos: { la: 'vōs/vōs', kind: 'Pronomen', de: ['ihr/euch'], tip: 'Mehrere Personen, die ich anspreche. Nominativ und Akkusativ sind gleich.' },
  eumeam: { la: 'eum/eam', kind: 'Pronomen', de: ['ihn/sie'], tip: 'Akkusativ: eum steht für einen Mann, eam für eine Frau.' },
  eoseas: { la: 'eōs/eās', kind: 'Pronomen', de: ['sie (m. Pl.)/sie (f. Pl.)'], alt: ['sie/sie', 'sie'], tip: 'Die Pluralformen von eum/eam: eōs für mehrere Männer, eās für mehrere Frauen.' },
  paulopost: { la: 'paulō post', kind: '', de: ['ein wenig später'], alt: ['wenig später', 'etwas später'], tip: 'post heißt „nach“ (denk an das „PS“, post scriptum, unter einem Brief).' },
  iam: { la: 'iam', kind: 'Adv.', de: ['schon', 'gleich', 'jetzt'], tip: 'Ein kleines Wort für die Zeit, mit drei Bedeutungen.' },
  in: { la: 'in', kind: 'Präp. + Akk.', de: ['in (… hinein)'], alt: ['in', 'in hinein', 'hinein', 'in ... hinein'], tip: 'Aulus in hortum currit: Aulus läuft in den Garten hinein.' },
  ire: { la: 'īre', kind: 'Verb', de: ['gehen'], tip: 'Weitere Formen von īre lernst du erst in Lektion 7.', note: 'weitere Formen in Lektion 7' },
  quo: { la: 'quō?', kind: 'Fragewort', de: ['wohin?'], tip: 'Damit fragst du nach der Richtung. Nicht verwechseln mit ubi? (wo?).' },
  ad: { la: 'ad', kind: 'Präp. + Akk.', de: ['zu (… hin)'], alt: ['zu', 'zu hin', 'zu ... hin', 'hin zu'], tip: 'Die Richtung zu etwas hin, wie in „Adresse“.' },
  bene: { la: 'bene', kind: 'Adv.', de: ['gut'], tip: 'Denk an „Benefizkonzert“: ein Konzert für einen guten Zweck.' },
  certe: { la: 'certē', kind: 'Adv.', de: ['sicher', 'gewiss'], alt: ['sicherlich'], tip: 'Englisch „certainly“, und ein „Zertifikat“ bestätigt etwas sicher.' },
  igitur: { la: 'igitur', kind: 'Konj.', de: ['also'], tip: 'Es zieht eine Folgerung, wie „deshalb“ (itaque).' },
};

// The five classes with the teacher's explanations (lesson 3 homework mail).
const CONJ = {
  a: { name: 'a-Konjugation', example: 'dēlectā-re, dēlectō', why: 'der Stamm auf a endet (schon am Infinitiv erkennbar)', first: 'In der 1. Person Singular verschmilzt das a mit dem -ō: dēlectā-re → dēlectō.' },
  i: { name: 'i-Konjugation', example: 'venī-re, veni-ō', why: 'der Stamm auf i endet (schon am Infinitiv erkennbar)', first: 'Das i bleibt stehen, dann kommt -ō: venī-re → veniō.' },
  e: { name: 'e-Konjugation', example: 'rīdē-re, rīde-ō', why: 'der Stamm auf e endet (das e vor -re ist lang; eindeutig erkennst du es an der 1. Person Singular auf -eō)', first: 'Das e bleibt stehen, dann kommt -ō: rīdē-re → rīdeō.' },
  cons: { name: 'konsonantische Konjugation', example: 'al-e-re, al-ō', why: 'der Stamm auf einen (beliebigen) Konsonanten endet (eindeutig an der 1. Person Singular); das e vor -re ist nur ein Bindevokal', first: 'Der Bindevokal e fällt weg, an den Stamm kommt -ō: al-e-re → alō.' },
  mixed: { name: 'gemischte Konjugation', example: 'cape-re, capi-ō', why: 'sie eine Mischung aus i-Konjugation und konsonantischer Konjugation ist: Der Stamm endet auf i, aber der Infinitiv hat ein kurzes e vor dem -re wie die konsonantische', first: 'Aus -ere wird -iō: capere → capiō.' },
};
const CONJ_ORDER = ['a', 'i', 'e', 'cons', 'mixed'];

const L2_NOUNS = ['soror', 'puer', 'puella', 'frater', 'vir', 'liberi', 'parentes', 'atrium', 'peristylium', 'culina', 'otium', 'officium', 'labor'];
const L3_NOUNS = ['equus', 'lepus', 'canis', 'bos', 'villa', 'uxor', 'cena', 'hortus'];
const L2_VERBS = ['amare', 'respondere', 'conspicere', 'fugere', 'capere', 'debere', 'nondebere', 'cupere', 'explere', 'dicere', 'incipere', 'placere', 'pergere'];
const OLD_VERBS = ['clamare', 'venire', 'laborare', 'ludere', 'cantare', 'gaudere', 'currere', 'audire', 'rogare', 'quaerere', 'videre', 'intrare', 'ridere', 'tenere'];
const L3_VERBS = ['delectare', 'alere', 'salutare', 'parare', 'adiuvare', 'caedere', 'servare', 'instruere', 'esse', 'exspectare'];
const L2_WORDS = ['iterum', 'itaque', 'adhuc', 'statim', 'semper', 'cur', 'salvete', 'sunt'];
const L3_WORDS = ['quid', 'ubi', 'egome', 'tute', 'nos', 'vos', 'eumeam', 'eoseas', 'paulopost', 'iam', 'in', 'ire', 'quo', 'ad', 'bene', 'certe', 'igitur'];
const ALL_NOUNS = [...L2_NOUNS, ...L3_NOUNS], ALL_VERBS = [...L2_VERBS, ...OLD_VERBS, ...L3_VERBS], ALL_WORDS = [...L2_WORDS, ...L3_WORDS];
// Verbs with regular forms for the grammar worlds (no esse, no nōn dēbēre).
const CONJ_VERBS = ALL_VERBS.filter(id => VERBS[id].conj !== 'irr' && !VERBS[id].noConj);
const FORM_VERBS = [...CONJ_VERBS, 'esse'];
const sortItems = ids => ids.map(id => ({ t: `${plain(VERBS[id].inf)}, ${plain(formOf(id, 0))}`, b: CONJ_ORDER.indexOf(VERBS[id].conj) }));

// The forms from the worksheets ("verbId.person"), so the learner meets them first.
const SHEET_PN = ['caedere.0', 'salutare.3', 'videre.5', 'alere.2', 'venire.1', 'delectare.4'];
const SHEET_END = ['servare.5', 'respondere.1', 'capere.3', 'ludere.0', 'venire.2', 'intrare.4'];
const SHEET_SPLIT = ['audire.5', 'adiuvare.3', 'gaudere.0', 'ludere.2', 'venire.5', 'currere.2'];
const SHEET_PRON = ['fugere.0', 'cantare.4', 'cupere.3', 'explere.1'];

// ---------------------------------------------------------------------------
// Fixed questions
// ---------------------------------------------------------------------------
const sent = (la, de) => `<span class="sent">${la}</span>${de ? `<span class="sent gap">${de}</span>` : ''}`;
const ENDING_ITEMS = [
  ...PERSONS.map((q, i) => {
    const ends = ['-ō', '-s', '-t', '-mus', '-tis', '-nt'];
    return { q: `Welche Personalendung gehört zur <b>${q.ps}</b> (${q.pron})?`, o: [ends[i], ...shuffle(ends.filter((_, k) => k !== i)).slice(0, 3)], a: 0, x: `${q.ps} (${q.pron}): ${ends[i]}. ${MERKSPRUCH}`, hint: [MERKSPRUCH] };
  }),
  { q: 'Welche Personalendungen stecken in „<b>Osten</b>“?', o: ['-ō, -s, -t', '-mus, -tis', '-nt', '-ō, -nt'], a: 0, x: `O-s-t-en: -ō, -s, -t, also ich, du, er/sie/es. ${MERKSPRUCH}`, hint: ['Lies die ersten drei Buchstaben einzeln.'] },
  { q: 'Welche Personalendung steckt in „<b>Entchen</b>“?', o: ['-nt', '-t', '-tis', '-mus'], a: 0, x: `E-nt-chen: -nt, die 3. Person Plural (sie). ${MERKSPRUCH}`, hint: ['Such zwei Buchstaben direkt nach dem E.'] },
  { q: 'Welche Person zeigt die Endung <b>-tis</b>?', o: ['2. P. Pl. (ihr)', '1. P. Pl. (wir)', '3. P. Pl. (sie)', '2. P. Sg. (du)'], a: 0, x: '-tis ist die 2. Person Plural: ihr.', hint: [MERKSPRUCH] },
  { q: 'Welche Person zeigt die Endung <b>-mus</b>?', o: ['1. P. Pl. (wir)', '2. P. Pl. (ihr)', '3. P. Pl. (sie)', '1. P. Sg. (ich)'], a: 0, x: '-mus ist die 1. Person Plural: wir.', hint: [MERKSPRUCH] },
];
const STEM_ITEMS = [
  { q: 'Aus welchen Teilen kann eine lateinische Verbform bestehen?', o: ['Stamm, Aussprechvokal und Personalendung', 'Nominativ, Akkusativ und Endung', 'Infinitiv und Personalendung', 'Stamm und Artikel'], a: 0, x: 'Eine Verbform ist geteilt (Stamm und Personalendung, adiuvā-mus) oder gedrittelt (Stamm, Aussprechvokal und Personalendung, lūd-i-t).', hint: ['Geteilt oder gedrittelt? Bei lūd-i-t sind es drei Teile.'] },
  { q: 'In welcher Konjugation steht bei fast allen Formen ein <b>Aussprechvokal</b>?', o: ['konsonantische Konjugation', 'a-Konjugation', 'e-Konjugation', 'i-Konjugation'], a: 0, x: 'Bei der konsonantischen Konjugation endet der Stamm auf einen Konsonanten. Damit man die Form aussprechen kann, kommt ein Aussprechvokal dazwischen: lūd-i-t, lūd-u-nt (nur lūd-ō hat keinen).', hint: ['lūd-t könnte man kaum aussprechen.'] },
  { q: 'Welcher Aussprechvokal steht in der <b>3. Person Plural</b> der i-Konjugation?', o: ['u (audi-u-nt)', 'i (audi-i-nt)', 'e (audi-e-nt)', 'keiner (audi-nt)'], a: 0, x: 'audi-u-nt, veni-u-nt: In der 3. Person Plural kommt ein u zwischen Stamm und -nt.', hint: ['Denk an audiunt und veniunt.'] },
  { q: 'Hat <b>amant</b> einen Aussprechvokal?', o: ['Nein: ama-nt', 'Ja: am-a-nt', 'Ja: ama-u-nt', 'Nein: am-ant'], a: 0, x: 'ama-nt: Der Stamm endet auf a, die Endung -nt passt direkt dahinter. Bei der a-Konjugation gibt es keinen Aussprechvokal.', hint: ['Der Stamm der a-Konjugation endet auf a.'] },
  { q: 'Hat <b>ridetis</b> einen Aussprechvokal?', o: ['Nein: ride-tis', 'Ja: rid-e-tis', 'Ja: ride-i-tis', 'Nein: rid-etis'], a: 0, x: 'rīdē-tis: Der Stamm endet auf e. Bei der e-Konjugation gibt es keinen Aussprechvokal.', hint: ['Der Stamm der e-Konjugation endet auf e, und das e gehört zum Stamm.'] },
  { q: 'Hat <b>quaeritis</b> einen Aussprechvokal?', o: ['Ja: quaer-i-tis', 'Nein: quaeri-tis', 'Nein: quaer-itis', 'Ja: quaeri-u-tis'], a: 0, x: 'quaer-i-tis: quaerere gehört zur konsonantischen Konjugation (quaer-e-re), deshalb steht ein i als Aussprechvokal zwischen Stamm und -tis.', hint: ['quaerere gehört zur konsonantischen Konjugation.'] },
];
const SHEET2_ITEMS = [
  { q: '<b>veniunt</b>: Welche Person und welcher Numerus?', o: ['3. P. Pl. (sie)', '3. P. Sg. (er/sie/es)', '1. P. Pl. (wir)', '2. P. Pl. (ihr)'], a: 0, x: 'veni-u-nt: 3. Person Plural von venīre (i-Konjugation), „sie kommen“.', hint: [MERKSPRUCH] },
  { q: '<b>veniunt</b> kommt von welchem Infinitiv, und welche Konjugation ist das?', o: ['venīre, i-Konjugation', 'venere, konsonantische Konjugation', 'venīre, gemischte Konjugation', 'venāre, a-Konjugation'], a: 0, x: 'venī-re: Der Stamm endet auf i, also i-Konjugation. In der 3. Person Plural steht der Aussprechvokal u: veni-u-nt.', hint: ['venīre hat ein langes ī vor dem -re.'] },
  { q: '<b>currit</b> kommt von welchem Infinitiv, und welche Konjugation ist das?', o: ['currere, konsonantische Konjugation', 'currīre, i-Konjugation', 'currāre, a-Konjugation', 'currere, gemischte Konjugation'], a: 0, x: 'curr-e-re, curr-ō: konsonantische Konjugation. In currit ist das i der Aussprechvokal: curr-i-t.', hint: ['Die 1. Person Singular heißt currō, ohne i vor dem -ō.'] },
  { q: '<b>rogant</b> oder <b>veniunt</b>: Welches ist mit Aussprechvokal gebildet?', o: ['veniunt', 'rogant'], a: 0, x: 'veni-u-nt hat den Aussprechvokal u. roga-nt hat keinen, weil der Stamm auf a endet.', hint: SPLIT_HINTS.slice(1) },
  { q: '<b>audit</b> oder <b>currit</b>: Welches ist mit Aussprechvokal gebildet?', o: ['currit', 'audit'], a: 0, x: 'curr-i-t hat den Aussprechvokal i (konsonantische Konjugation). In audi-t gehört das i zum Stamm (i-Konjugation).', hint: SPLIT_HINTS.slice(1) },
];
const AMARE_ESSE = [['amat', 'est'], ['amātis', 'estis'], ['amō', 'sum'], ['amāmus', 'sumus'], ['amās', 'es'], ['amant', 'sunt']];
const ESSE_FORMS = ['sum', 'es', 'est', 'sumus', 'estis', 'sunt'];
const ESSE_ITEMS = [
  ...AMARE_ESSE.map(([am, es]) => ({ q: `Welche Form von <b>esse</b> passt zu <b>${am}</b>?`, o: [es, ...shuffle(ESSE_FORMS.filter(f => f !== es)).slice(0, 3)], a: 0, x: `${am} und ${es} haben dieselbe Person und denselben Numerus.`, hint: ['Gleiche Person, gleicher Numerus: Schau auf die Endung von ' + am + '.', 'sum, es, est, sumus, estis, sunt'] })),
  { q: 'In der Wortreihe <b>sumusestsumessunt</b> stecken Formen von esse. Welche fehlt?', o: ['estis (2. P. Pl.)', 'sumus (1. P. Pl.)', 'sunt (3. P. Pl.)', 'es (2. P. Sg.)'], a: 0, x: 'sumus · est · sum · es · sunt: Es fehlt estis, die 2. Person Plural (ihr seid).', hint: ['Zerlege die Reihe von vorn: sumus, est, …', 'Zähle mit: sum, es, est, sumus, estis, sunt.'] },
  { q: 'In der Wortreihe <b>estsumestissumus</b> stecken Formen von esse. Welche fehlen?', o: ['es und sunt', 'sum und est', 'estis und sumus', 'es und estis'], a: 0, x: 'est · sum · estis · sumus: Es fehlen es (du bist) und sunt (sie sind).', hint: ['Zerlege die Reihe von vorn: est, sum, …'] },
  { q: 'Was heißt <b>estis</b>?', o: ['ihr seid', 'sie sind', 'wir sind', 'du bist'], a: 0, x: 'estis: 2. Person Plural, ihr seid (Endung -tis).', hint: [MERKSPRUCH] },
  { q: 'Was heißt <b>es</b> (von esse)?', o: ['du bist', 'er ist', 'ich bin', 'ihr seid'], a: 0, x: 'es: 2. Person Singular, du bist (Endung -s). est heißt er/sie/es ist.', hint: [MERKSPRUCH] },
  { q: 'Was heißt <b>sum</b>?', o: ['ich bin', 'wir sind', 'er ist', 'sie sind'], a: 0, x: 'sum: 1. Person Singular, ich bin. Bei esse endet die ich-Form auf -m statt auf -ō.', hint: ['esse ist unregelmäßig: Die ich-Form endet auf -m.'] },
];
const PRON_TABLE_ITEMS = [
  { q: 'Was heißt <b>„ich“</b> auf Latein (Nominativ)?', o: ['ego', 'mē', 'tū', 'nōs'], a: 0, x: 'ego/mē: ich/mich. ego ist der Nominativ.', hint: ['Denk an den „Egoisten“.'] },
  { q: 'Was heißt <b>„mich“</b> auf Latein (Akkusativ)?', o: ['mē', 'ego', 'tē', 'nōs'], a: 0, x: 'ego/mē: ich/mich. mē ist der Akkusativ.', hint: ['Frag „wen?“: Der Hund sieht …'] },
  { q: 'Was heißt <b>„du“</b> auf Latein?', o: ['tū', 'tē', 'vōs', 'ego'], a: 0, x: 'tū/tē: du/dich. tū ist der Nominativ.', hint: ['tū klingt fast wie das deutsche Wort.'] },
  { q: 'Was heißt <b>„dich“</b> auf Latein?', o: ['tē', 'tū', 'mē', 'vōs'], a: 0, x: 'tū/tē: du/dich. tē ist der Akkusativ.', hint: ['tū/tē: Die zweite Form ist der Akkusativ.'] },
  { q: 'Was heißt <b>„wir“</b> auf Latein?', o: ['nōs', 'vōs', 'ego', 'eōs'], a: 0, x: 'nōs/nōs: wir/uns. Nominativ und Akkusativ sind gleich.', hint: ['Bei „wir“ und „uns“ ist es dasselbe Wort.'] },
  { q: 'Was heißt <b>„euch“</b> auf Latein?', o: ['vōs', 'nōs', 'tē', 'eōs'], a: 0, x: 'vōs/vōs: ihr/euch. Nominativ und Akkusativ sind gleich.', hint: ['Bei „ihr“ und „euch“ ist es dasselbe Wort.'] },
  { q: 'Was heißt <b>mē</b>?', o: ['mich', 'ich', 'dich', 'uns'], a: 0, x: 'mē ist der Akkusativ von ego: mich.', hint: ['ego/mē: Die zweite Form ist der Akkusativ.'] },
  { q: 'Was heißt <b>nōs</b>?', o: ['wir oder uns', 'ihr oder euch', 'ich oder mich', 'sie'], a: 0, x: 'nōs/nōs: wir/uns.', hint: ['Mehrere Personen, und ich gehöre dazu.'] },
  { q: 'Was heißt <b>vōs</b>?', o: ['ihr oder euch', 'wir oder uns', 'du oder dich', 'sie'], a: 0, x: 'vōs/vōs: ihr/euch.', hint: ['Mehrere Personen, die ich anspreche.'] },
];
const PRON_SENT_ITEMS = [
  { q: sent('Equus <b>mē</b> exspectat.', 'Das Pferd erwartet …'), o: ['mich', 'ich', 'dich', 'uns'], a: 0, x: 'mē ist der Akkusativ von ego: Das Pferd erwartet mich.', hint: ['mē ist der Akkusativ von ego.'] },
  { q: sent('Uxor: „Canem quaerō. <b>Eum</b> nōn videō.“', 'Ich sehe … nicht.'), o: ['ihn', 'sie', 'es', 'euch'], a: 0, x: 'Eum steht für den Hund (canis ist maskulin): Ich sehe ihn nicht.', hint: ['eum ersetzt ein Maskulinum im Singular.'] },
  { q: sent('Puella: „Cēnam parō. <b>Eam</b> amō.“', 'Ich liebe … .'), o: ['sie', 'ihn', 'euch', 'mich'], a: 0, x: 'Eam steht für die cēna (Femininum): Ich liebe sie.', hint: ['eam ersetzt ein Femininum im Singular, wie die Endung -am bei cēnam.'] },
  { q: sent('Puer: „Leporēs videō. <b>Eōs</b> capere cupiō.“', 'Ich will … fangen.'), o: ['sie', 'ihn', 'uns', 'euch'], a: 0, x: 'Eōs steht für die Hasen (mehrere, maskulin): Ich will sie fangen.', hint: ['eōs ist der Plural von eum.'] },
  { q: sent('Pater: „Līberī, uxor <b>vōs</b> salūtat.“', 'Die Ehefrau grüßt … .'), o: ['euch', 'uns', 'dich', 'sie'], a: 0, x: 'vōs ist hier der Akkusativ: Die Ehefrau grüßt euch.', hint: ['vōs heißt ihr oder euch, hier ist es wen?'] },
  { q: sent('Soror: „Frāter <b>nōs</b> adiuvat.“', 'Der Bruder unterstützt … .'), o: ['uns', 'wir', 'euch', 'ihn'], a: 0, x: 'nōs ist hier der Akkusativ: Der Bruder unterstützt uns.', hint: ['Frag „wen unterstützt er?“'] },
  { q: sent('Uxor: „Puellās quaerō. <b>Eās</b> nōn videō.“', 'Ich sehe … nicht.'), o: ['sie', 'ihn', 'uns', 'dich'], a: 0, x: 'Eās steht für die Mädchen (mehrere, feminin): Ich sehe sie nicht.', hint: ['eās ist der Plural von eam.'] },
  { q: sent('Canis <b>tē</b> salūtat.', 'Der Hund grüßt … .'), o: ['dich', 'du', 'mich', 'euch'], a: 0, x: 'tē ist der Akkusativ von tū: Der Hund grüßt dich.', hint: ['tē ist der Akkusativ von tū.'] },
];
const PRON_REPLACE_ITEMS = [
  { q: sent('Aulus <b>equum</b> amat. Itaque … alere cupit.'), o: ['eum', 'eam', 'eōs', 'eās'], a: 0, x: 'equum ist ein Maskulinum im Singular, also eum: Aulus liebt das Pferd. Deshalb will er es ernähren.', hint: ['equus ist maskulin, und es ist nur eins.'] },
  { q: sent('Līberī <b>leporēs</b> vident. Itaque … capere cupiunt.'), o: ['eōs', 'eum', 'eam', 'eās'], a: 0, x: 'leporēs ist Plural und maskulin (lepus, m.), also eōs: Die Kinder sehen die Hasen. Deshalb wollen sie sie fangen.', hint: ['leporēs ist Plural, und lepus ist maskulin.'] },
  { q: sent('Uxor <b>vīllam</b> amat. Sed paulō post … nōn videt.'), o: ['eam', 'eum', 'eōs', 'eās'], a: 0, x: 'vīllam ist ein Femininum im Singular, also eam.', hint: ['vīlla ist feminin, und es ist nur eins.'] },
  { q: sent('Pater <b>puellās</b> quaerit. Sed … nōn videt.'), o: ['eās', 'eōs', 'eam', 'eum'], a: 0, x: 'puellās ist ein Femininum im Plural, also eās: Der Vater sucht die Mädchen, aber er sieht sie nicht.', hint: ['Mehrere Mädchen: Plural und feminin.'] },
  { q: sent('Puer <b>canem</b> quaerit. Sed … nōn videt.'), o: ['eum', 'eam', 'eōs', 'eās'], a: 0, x: 'canem ist ein Maskulinum im Singular (canis, m.), also eum: Der Junge sucht den Hund, aber er sieht ihn nicht.', hint: ['canis ist maskulin.'] },
  { q: sent('Servī <b>bovēs</b> alunt. Itaque … bene alere dēbent.'), o: ['eōs', 'eās', 'eum', 'eam'], a: 0, x: 'bovēs ist Plural und maskulin (bōs, m.), also eōs.', hint: ['bōs ist maskulin, und hier sind es mehrere.'] },
];
const DIR_ITEMS = [
  { q: 'Nach welcher Frage richtet sich die <b>adverbiale Bestimmung der Richtung</b>?', o: ['quō? (wohin?)', 'ubi? (wo?)', 'quid? (was?)', 'cūr? (warum?)'], a: 0, x: 'Die adverbiale Bestimmung der Richtung antwortet auf quō?, wohin?', hint: ['Es geht um eine Bewegung irgendwohin.'] },
  { q: 'Welcher Kasus folgt auf <b>in</b> und <b>ad</b>, wenn sie eine Richtung angeben?', o: ['Akkusativ', 'Nominativ', 'gar keiner', 'Plural'], a: 0, x: 'in und ad stehen hier mit dem Akkusativ: in hortum, ad vīllam (Präp. + Akk.).', hint: ['Im Vokabelverzeichnis steht bei in und ad: Präp. + Akk.'] },
  { q: 'Welcher Satz enthält eine <b>adverbiale Bestimmung der Richtung</b>?', o: ['Puella in hortum currit.', 'Puella hortum amat.', 'Puella cēnam parat.', 'Puella bene cantat.'], a: 0, x: '[in hortum] sagt, wohin das Mädchen läuft: in den Garten (hinein).', hint: ['Frag bei jedem Satz: wohin?'] },
  { q: 'Welcher Satz enthält eine <b>adverbiale Bestimmung der Richtung</b>?', o: ['Servī ad vīllam currunt.', 'Servī vīllam vident.', 'Servī labōrāre dēbent.', 'Servī semper labōrant.'], a: 0, x: '[ad vīllam] sagt, wohin die Sklaven laufen: zum Landgut (hin).', hint: ['Such ad oder in mit einem Akkusativ.'] },
  { q: sent('Puerī ad leporēs īre cupiunt.', 'Welche Wortgruppe ist die adverbiale Bestimmung der Richtung?'), o: ['ad leporēs', 'Puerī', 'īre cupiunt', 'leporēs īre'], a: 0, x: 'Puerī [ad leporēs] īre cupiunt: Die Jungen wollen [zu den Hasen] gehen.', hint: ['Frag: Wohin wollen die Jungen gehen?'] },
  { q: sent('Servī in vīllam currunt.', 'Welche Wortgruppe ist die adverbiale Bestimmung der Richtung?'), o: ['in vīllam', 'Servī', 'currunt', 'servī in'], a: 0, x: 'Servī [in vīllam] currunt: Die Sklaven laufen [in das Landhaus].', hint: ['Frag: Wohin laufen die Sklaven?'] },
  { q: sent('Aulus in … currit.', 'Welche Form passt in die Lücke?'), o: ['hortum', 'hortus', 'hortō', 'horta'], a: 0, x: 'Nach in steht für die Richtung der Akkusativ: Aulus in hortum currit, Aulus läuft in den Garten.', hint: ['in + Akkusativ: Die mittlere Spalte von hortus hilft.'] },
  { q: sent('Līberī ad … currunt.', 'Welche Form passt in die Lücke?'), o: ['canem', 'canis', 'cane', 'canī'], a: 0, x: 'Nach ad steht der Akkusativ: Līberī ad canem currunt, Die Kinder laufen zum Hund.', hint: ['ad + Akkusativ: canis, canem.'] },
  { q: 'Was heißt <b>in vīllam</b>?', o: ['in das Landhaus (hinein)', 'im Landhaus', 'aus dem Landhaus', 'das Landhaus'], a: 0, x: 'in + Akkusativ gibt die Richtung an: in das Landhaus hinein. „im Landhaus“ wäre ein Ort (wo?), keine Richtung.', hint: ['in vīllam antwortet auf wohin?'] },
  { q: 'Was heißt <b>ad equum</b>?', o: ['zum Pferd (hin)', 'beim Pferd', 'das Pferd', 'vom Pferd'], a: 0, x: 'ad + Akkusativ: zu … hin, also zum Pferd.', hint: ['ad heißt zu (… hin).'] },
  { q: 'Was fragst du mit <b>quō?</b>', o: ['wohin?', 'wo?', 'was?', 'warum?'], a: 0, x: 'quō? heißt wohin? Danach fragst du die adverbiale Bestimmung der Richtung ab. ubi? heißt wo?', hint: ['Nicht verwechseln mit ubi?'] },
];
const DIR_WRITE = [
  { q: 'Übersetze und nenne die adverbiale Bestimmung der Richtung: <b>Issa in culīnam currit.</b>', m: 'Issa läuft in die Küche. Die adverbiale Bestimmung der Richtung ist in culīnam (in die Küche).', k: [['läuft', 'rennt'], ['in die Küche'], ['in culinam']] },
  { q: 'Übersetze und nenne die adverbiale Bestimmung der Richtung: <b>Puerī ad leporēs īre cupiunt.</b>', m: 'Die Jungen wollen zu den Hasen gehen. Die adverbiale Bestimmung der Richtung ist ad leporēs (zu den Hasen).', k: [['Jungen', 'Kinder'], ['wollen', 'möchten'], ['zu den Hasen'], ['gehen'], ['ad lepores']] },
  { q: 'Übersetze und nenne die adverbiale Bestimmung der Richtung: <b>Uxor et līberī in hortum currunt.</b>', m: 'Die Ehefrau und die Kinder laufen in den Garten. Die adverbiale Bestimmung der Richtung ist in hortum (in den Garten).', k: [['Ehefrau', 'Frau'], ['Kinder'], ['in den Garten'], ['in hortum']] },
];
const VILLA_ITEMS = [
  { t: 'Die villa rustica war ein Landgut mittlerer Größe.', ok: true, x: 'Stimmt: ein Landgut mittlerer Größe, kein kleines.' },
  { t: 'Auf einer villa rustica arbeiteten höchstens zehn Arbeitskräfte.', ok: false, x: 'Falsch: Es waren bis zu fünfzig Arbeitskräfte.' },
  { t: 'Auf einer villa rustica waren bis zu fünfzig Arbeitskräfte beschäftigt.', ok: true, x: 'Stimmt: bis zu fünfzig Arbeitskräfte.' },
  { t: 'Der Eigentümer wohnte meist in der Stadt.', ok: true, x: 'Stimmt: Deshalb führte ein Verwalter den Betrieb.' },
  { t: 'Den Betrieb führte ein Verwalter, der vilicus.', ok: true, x: 'Stimmt: Der Verwalter hieß vilicus.' },
  { t: 'Der Gutsverwalter hieß dominus.', ok: false, x: 'Falsch: Der Verwalter hieß vilicus. dominus ist der Herr.' },
  { t: 'Die Arbeiter lebten in Zelten im Garten der villa rustica.', ok: false, x: 'Falsch: Zur villa rustica gehörten Unterkünfte für die Arbeiter.' },
  { t: 'Zur villa rustica gehörten ein Wohnhaus, Unterkünfte für die Arbeiter und Wirtschaftsgebäude.', ok: true, x: 'Stimmt: Wohnhaus, Unterkünfte und Wirtschaftsgebäude.' },
  { t: 'Die villa rustica war ein kleines Landgut.', ok: false, x: 'Falsch: Sie war ein Landgut mittlerer Größe.' },
];
const VILLA_MC = [
  { q: 'Wie hieß der Verwalter einer <i>villa rustica</i>?', o: ['vilicus', 'dominus', 'servus', 'pater'], a: 0, x: 'Der Verwalter hieß vilicus. Er führte den Betrieb, weil der Eigentümer meist in der Stadt wohnte.', hint: ['Der dominus ist der Herr selbst, der aber meist in der Stadt wohnte.'] },
  { q: 'Warum führte meist ein Verwalter die <i>villa rustica</i>?', o: ['Der Eigentümer wohnte meist in der Stadt.', 'Der Eigentümer war ein Sklave.', 'Es gab keinen Eigentümer.', 'Die Arbeiter wählten ihn.'], a: 0, x: 'Weil der Eigentümer meist in der Stadt wohnte, führte ein Verwalter (vilicus) den Betrieb.', hint: ['Wo wohnte der Eigentümer meistens?'] },
  { q: 'Wie viele Arbeitskräfte waren auf einer <i>villa rustica</i> beschäftigt?', o: ['bis zu fünfzig', 'höchstens zehn', 'genau zwei', 'über tausend'], a: 0, x: 'Bis zu fünfzig Arbeitskräfte, auf einem Landgut mittlerer Größe.', hint: ['Mehr als zehn, aber noch kein ganzes Dorf.'] },
  { q: 'Was gehörte <b>nicht</b> zu einer <i>villa rustica</i>?', o: ['Zelte für die Arbeiter', 'ein Wohnhaus', 'Unterkünfte für die Arbeiter', 'Wirtschaftsgebäude'], a: 0, x: 'Die Arbeiter lebten in Unterkünften, nicht in Zelten im Garten.', hint: ['Wo schliefen die Arbeiter?'] },
];
const TRANSLATE_WRITE = [
  { q: 'Übersetze: <b>Puella et puer in hortum currunt. Ibi canem salūtant.</b> (ibi: dort)', m: 'Das Mädchen und der Junge laufen in den Garten. Dort begrüßen sie den Hund.', k: [['Mädchen'], ['Junge', 'Kind'], ['laufen', 'rennen'], ['in den Garten'], ['grüßen', 'begrüßen'], ['Hund']] },
  { q: 'Übersetze: <b>Uxor cēnam parat. Itaque servī eam adiuvāre dēbent.</b>', m: 'Die Ehefrau bereitet die Mahlzeit vor. Deshalb müssen die Sklaven sie unterstützen.', k: [['Ehefrau', 'Frau'], ['Mahlzeit', 'Essen'], ['bereitet', 'vor', 'zu'], ['deshalb', 'darum'], ['müssen'], ['unterstützen']] },
  { q: 'Übersetze: <b>Cūr nōn venītis? Pater vōs iam exspectat.</b>', m: 'Warum kommt ihr nicht? Der Vater erwartet euch schon.', k: [['warum'], ['kommt ihr'], ['nicht'], ['Vater'], ['erwartet'], ['euch'], ['schon', 'gleich', 'jetzt']] },
  { q: 'Übersetze: <b>Sumus līberī. Semper lūdere cupimus.</b>', m: 'Wir sind Kinder. Wir wollen immer spielen.', k: [['wir sind'], ['Kinder'], ['immer'], ['wollen', 'möchten', 'wünschen'], ['spielen']] },
  { q: 'Übersetze: <b>Frāter leporem capit et eum alit.</b>', m: 'Der Bruder fängt einen Hasen und ernährt ihn.', k: [['Bruder'], ['fängt', 'ergreift'], ['Hasen'], ['ernährt', 'nährt', 'füttert'], ['ihn']] },
  { q: 'Übersetze: <b>Quō curris? Ad vīllam currō, nam ibi cēna est.</b> (nam: denn; ibi: dort)', m: 'Wohin läufst du? Ich laufe zum Landhaus, denn dort gibt es die Mahlzeit (dort ist die Mahlzeit).', k: [['wohin'], ['läufst du'], ['ich laufe'], ['zum Landhaus', 'zum Landgut', 'zur Villa', 'zum Haus'], ['Mahlzeit', 'Essen']] },
  { q: 'Übersetze: <b>Parentēs equōs bene alunt. Certē equī eōs dēlectant.</b>', m: 'Die Eltern ernähren die Pferde gut. Sicher erfreuen die Pferde sie.', k: [['Eltern'], ['ernähren', 'füttern', 'nähren'], ['Pferde'], ['gut'], ['sicher', 'gewiss'], ['erfreuen']] },
];

// ---------------------------------------------------------------------------
// Worlds. Learn cards are for reading up only ("Nachlesen" and Spickzettel).
// Never reorder worlds or levels: progress is stored per world id and position.
// ---------------------------------------------------------------------------
const TOPICS = [
  {
    id: 'vocab2', img: 'img/vocab2.webp', title: 'Vokabeln Lektion 2', sub: 'Die römische Hausgemeinschaft, dazu die Verben aus Salve und Lektion 1', art: 'domus', badge: 'Hausherr',
    learn: [
      { h: 'Nomen aus Lektion 2', p: 'Bei Nomen lernst du die mittlere Spalte mit: den Akkusativ und das Geschlecht.', vocab: L2_NOUNS },
      { h: 'Verben aus Lektion 2', p: 'In Lektion 2 steht in der mittleren Spalte noch die 3. Person Singular.', vocab: L2_VERBS },
      { h: 'Verben aus Salve und Lektion 1', vocab: OLD_VERBS },
      { h: 'Kleine Wörter', vocab: L2_WORDS },
    ],
    levels: [
      { type: 'vmc', title: 'Familie und Haus', words: L2_NOUNS },
      { type: 'vacc', title: 'Akkusativ', words: L2_NOUNS },
      { type: 'vmc', title: 'Verben aus Lektion 2', words: L2_VERBS },
      { type: 'vmc', title: 'Verben aus Salve und L1', words: OLD_VERBS },
      { type: 'vmc', title: 'Kleine Wörter', words: L2_WORDS },
      { type: 'vmatch', title: 'Paare finden', words: [...L2_NOUNS, ...L2_VERBS, ...L2_WORDS], prompt: 'Verbinde jedes lateinische Wort mit seiner Bedeutung.' },
      { type: 'vtest', title: 'Wie im Test', words: [...L2_NOUNS, ...L2_VERBS, ...L2_WORDS], n: 12 },
      { type: 'vtest', title: 'Salve und L1 eintippen', words: OLD_VERBS, n: 10 },
    ],
  },
  {
    id: 'vocab3', img: 'img/vocab3.webp', title: 'Vokabeln Lektion 3', sub: 'Auf dem Land: equus bis igitur, mit der 1. Person Singular', art: 'verba', badge: 'Gutsherr',
    learn: [
      { h: 'Nomen aus Lektion 3', p: 'Vorsicht bei lepus, leporem und bōs, bovem.', vocab: L3_NOUNS },
      { h: 'Verben aus Lektion 3', p: 'Ab Lektion 3 steht in der mittleren Spalte die 1. Person Singular, und die musst du unbedingt mitlernen. Bei esse lernst du alle Formen.', vocab: L3_VERBS },
      { h: 'Pronomen und kleine Wörter', vocab: L3_WORDS },
    ],
    levels: [
      { type: 'vmc', title: 'Tiere und Landgut', words: L3_NOUNS },
      { type: 'vacc', title: 'Akkusativ', words: L3_NOUNS },
      { type: 'vmc', title: 'Neue Verben', words: L3_VERBS },
      { type: 'vfirst', title: 'Mittlere Spalte', words: L3_VERBS.filter(id => id !== 'esse') },
      { type: 'vmc', title: 'Kleine Wörter', words: L3_WORDS },
      { type: 'vmatch', title: 'Paare finden', words: [...L3_NOUNS, ...L3_VERBS, ...L3_WORDS], prompt: 'Verbinde jedes lateinische Wort mit seiner Bedeutung.' },
      { type: 'vtest', title: 'Wie im Test', words: [...L3_NOUNS, ...L3_VERBS, ...L3_WORDS], n: 12 },
    ],
  },
  {
    id: 'endings', img: 'img/endings.webp', title: 'Personalendungen', sub: 'Nach Osten muss tis Entchen: Person und Numerus bestimmen', art: 'tabula', badge: 'Endungs-Ente',
    learn: [
      { h: 'Der Merkspruch', p: 'Nach Osten muss tis Entchen: Darin stecken die sechs Personalendungen für alle Konjugationen.', bullets: PERSONS.map((q, i) => `${q.ps} (${q.pron}): -${['ō (bei esse -m)', 's', 't', 'mus', 'tis', 'nt'][i]}`) },
      { h: 'So bestimmst du eine Form', p: 'Markiere die Personalendung, bestimme Person und Numerus und schreib das deutsche Personalpronomen dazu: dēlectātis, 2. P. Pl. (ihr).' },
    ],
    levels: [
      { type: 'mix', title: 'Der Merkspruch', items: ENDING_ITEMS },
      { type: 'vpn', title: 'Wie auf dem Diagnosebogen', forms: SHEET_PN },
      { type: 'vpn', title: 'Person und Numerus', words: FORM_VERBS, n: 10 },
      { type: 'vend', title: 'Endung ergänzen', forms: SHEET_END },
      { type: 'vend', title: 'Noch mehr Endungen', words: CONJ_VERBS, n: 10 },
      { type: 'vtrans', title: 'Formen übersetzen', words: FORM_VERBS, n: 10 },
    ],
  },
  {
    id: 'stem', img: 'img/stem.webp', title: 'Stamm, Aussprechvokal, Endung', sub: 'Geteilt oder gedrittelt? Und welche Konjugation ist es?', art: 'columnae', badge: 'Baumeister',
    learn: [
      { h: 'Geteilt oder gedrittelt?', p: 'Eine Verbform besteht aus dem Stamm und der Personalendung (geteilt: adiuvā-mus, gaude-ō). Manchmal steht dazwischen ein Aussprechvokal, damit man die Form aussprechen kann (gedrittelt: lūd-i-t, audi-u-nt).', bullets: ['a- und e-Konjugation: nie ein Aussprechvokal (ama-nt, gaude-ō)', 'i-Konjugation: nur in der 3. Person Plural ein u (audi-u-nt)', 'konsonantische Konjugation: i, in der 3. Person Plural u (lūd-i-t, lūd-u-nt), nur lūd-ō hat keinen', 'gemischte Konjugation: in der 3. Person Plural ein u (capi-u-nt)'] },
      { h: 'So erkennst du die Konjugation', p: 'Am Infinitiv oder spätestens an der 1. Person Singular:', conj: CONJ_ORDER },
      { h: 'Verben nach Konjugation', conjList: CONJ_ORDER, p: 'esse ist unregelmäßig und gehört zu keiner Konjugation.' },
    ],
    levels: [
      { type: 'mix', title: 'Die Bausteine', items: STEM_ITEMS },
      { type: 'vsplit', title: 'Wie auf dem Diagnosebogen', forms: SHEET_SPLIT },
      { type: 'vvowel', title: 'Mit Aussprechvokal?', words: CONJ_VERBS, n: 8 },
      { type: 'mix', title: 'Wie auf dem Förderblatt', items: SHEET2_ITEMS },
      { type: 'vsplit', title: 'Trennen', words: CONJ_VERBS, n: 10 },
      { type: 'conj', title: 'Welche Konjugation?', words: CONJ_VERBS, n: 10 },
      { type: 'sort', title: 'Sortieren', prompt: 'Zu welcher Konjugation gehört das Verb?', buckets: CONJ_ORDER.map(k => CONJ[k].name), items: sortItems(['amare', 'respondere', 'audire', 'ludere', 'capere', 'salutare', 'gaudere', 'venire', 'alere', 'cupere', 'caedere', 'tenere']) },
    ],
  },
  {
    id: 'esse', img: 'img/esse.webp', title: 'Die Formen von esse', sub: 'sum, es, est, sumus, estis, sunt', art: 'galea', badge: 'Seinsforscher',
    learn: [
      { h: 'esse (unregelmäßig)', p: 'esse gehört zu keiner Konjugation, die Formen lernst du auswendig. Die Personalendungen erkennst du trotzdem: Nur die ich-Form endet auf -m.', tables: ['esse'] },
      { h: 'esse und amāre', bullets: AMARE_ESSE.map(([a, e]) => `${a} – ${e}`) },
    ],
    levels: [
      { type: 'mix', title: 'Wer mag esse?', items: ESSE_ITEMS },
      { type: 'vtrans', title: 'Übersetzen', words: ['esse'] },
      { type: 'vbuild', title: 'Formen bilden', words: ['esse'] },
      { type: 'vtable', title: 'Ganze Tabelle', words: ['esse'] },
    ],
  },
  {
    id: 'pronouns', img: 'img/pronouns.webp', title: 'Personalpronomen', sub: 'ego, tū, nōs, vōs und eum, eam, eōs, eās', art: 'laurus', badge: 'Pronomen-Profi',
    learn: [
      { h: 'Personalpronomen der 1. und 2. Person', p: 'Der Nominativ (wer?) steht als Subjekt, der Akkusativ (wen?) als Objekt.', bullets: ['ego, mē: ich, mich', 'tū, tē: du, dich', 'nōs, nōs: wir, uns', 'vōs, vōs: ihr, euch'] },
      { h: 'Die 3. Person im Akkusativ', p: 'eum, eam, eōs und eās ersetzen ein Nomen, das schon genannt wurde. Sie richten sich nach Geschlecht und Zahl dieses Nomens.', bullets: ['eum: ihn (ein Maskulinum)', 'eam: sie (ein Femininum)', 'eōs: sie (mehrere, maskulin)', 'eās: sie (mehrere, feminin)'] },
    ],
    levels: [
      { type: 'mix', title: 'Die Tabelle', items: PRON_TABLE_ITEMS },
      { type: 'vpron', title: 'Wie auf dem Diagnosebogen', forms: SHEET_PRON },
      { type: 'vpron', title: 'Welches Pronomen passt?', words: FORM_VERBS, n: 10 },
      { type: 'mix', title: 'Pronomen übersetzen', items: PRON_SENT_ITEMS },
      { type: 'mix', title: 'Nomen ersetzen', items: PRON_REPLACE_ITEMS },
    ],
  },
  {
    id: 'direction', img: 'img/direction.webp', title: 'Adverbiale Bestimmung der Richtung', sub: 'quō? wohin? in und ad mit dem Akkusativ', art: 'domus', badge: 'Wegweiser',
    learn: [
      { h: 'Wohin?', p: 'Die adverbiale Bestimmung der Richtung antwortet auf die Frage quō? (wohin?). Sie besteht aus in oder ad und einem Akkusativ. Markiere sie mit einer eckigen Klammer.', bullets: ['in + Akk.: in (… hinein), Aulus [in hortum] currit: Aulus läuft [in den Garten].', 'ad + Akk.: zu (… hin), Puerī [ad leporēs] īre cupiunt: Die Jungen wollen [zu den Hasen] gehen.', 'ubi? fragt nach dem Ort (wo?), quō? nach der Richtung (wohin?).'] },
    ],
    levels: [
      { type: 'mix', title: 'Wohin?', items: DIR_ITEMS },
      { type: 'write', title: 'Übersetzen und markieren', items: DIR_WRITE },
    ],
  },
  {
    id: 'villa', img: 'img/villa.webp', title: 'Die villa rustica', sub: 'Das römische Landgut', art: 'columnae', badge: 'Gutsverwalter',
    learn: [
      { h: 'Was ist eine villa rustica?', p: 'Ein römisches Landgut mittlerer Größe, auf dem bis zu fünfzig Arbeitskräfte beschäftigt waren. Der Eigentümer wohnte meist in der Stadt, deshalb führte ein Verwalter, der vilicus, den Betrieb. Zur villa rustica gehörten ein Wohnhaus, Unterkünfte für die Arbeiter und Wirtschaftsgebäude.' },
    ],
    levels: [
      { type: 'swipe', title: 'Stimmt das?', items: VILLA_ITEMS, prompt: 'Stimmt die Aussage?', yes: 'Stimmt', no: 'Stimmt nicht' },
      { type: 'mix', title: 'Das Landgut', items: VILLA_MC },
    ],
  },
  {
    id: 'translate', img: 'img/translate.webp', title: 'Übersetzen', sub: 'Formen und Sätze mit allem aus Lektion 2 und 3', art: 'laurus', badge: 'Übersetzer',
    learn: [
      { h: 'So gehst du vor', bullets: ['Such zuerst das Prädikat und bestimme an der Personalendung, wer etwas tut.', 'Such dann das Subjekt (wer?) und das Objekt im Akkusativ (wen?).', 'in oder ad mit Akkusativ: Wohin geht es?', 'eum, eam, eōs, eās: Welches Nomen ersetzen sie?'] },
    ],
    levels: [
      { type: 'vwho', title: 'Wer tut es?', words: FORM_VERBS, n: 10 },
      { type: 'vswipe', title: 'Passt das?', words: FORM_VERBS, n: 12 },
      { type: 'vtrans', title: 'Formen übersetzen', words: FORM_VERBS, n: 12 },
      { type: 'write', title: 'Sätze übersetzen', items: TRANSLATE_WRITE },
    ],
  },
];
