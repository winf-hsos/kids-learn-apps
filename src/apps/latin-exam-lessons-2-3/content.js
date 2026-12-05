// Learning content for a grade 6 Latin class test on "Salve" and lessons 1-3 of
// the textbook, scoped by the teacher's topic list: the vocabulary of all four
// units with the middle column, nominative and accusative plural, neuter nouns,
// the vocative, verbs in all persons with the conjugation scheme, esse, personal
// pronouns, the adverbial of direction and translating a text. The test has two
// parts, a translation and grammar tasks, and the mock test follows that order.
// UI text is German on purpose. Every world starts with questions (with hints);
// the learn cards stay available to read up on, outside the star logic.
// The sentences and texts are written for this app, not copied from the book.

// ---------------------------------------------------------------------------
// Nouns: nominative (la), the book's middle column (acc) with gender (g),
// declension (d), nominative and accusative plural (pl), German meanings (de),
// a memory tip and a tip for the accusative. Nouns from "Salve" (midG) have
// only the gender in the book's middle column; their accusative follows the
// note on page 151.
// ---------------------------------------------------------------------------
const NEUTER_TIP = 'Neutrum: Der Akkusativ sieht aus wie der Nominativ.';
const NOUNS = {
  // "Salve" and lesson 1, pages 150-151
  pater: { la: 'pater', acc: 'patrem', g: 'm.', d: 'kons', pl: ['patrēs', 'patrēs'], midG: true, de: ['Vater'], tip: 'Englisch „father“, und der „Pate“ steckt auch darin.', accTip: 'Das e fällt weg: patrem.' },
  mater: { la: 'māter', acc: 'mātrem', g: 'f.', d: 'kons', pl: ['mātrēs', 'mātrēs'], midG: true, de: ['Mutter'], tip: 'Englisch „mother“, und „maternal“ heißt mütterlich.', accTip: 'Das e fällt weg: mātrem.' },
  filius: { la: 'fīlius', acc: 'fīlium', g: 'm.', d: 'o', pl: ['fīliī', 'fīliōs'], midG: true, de: ['Sohn'], tip: 'Fīlius und fīlia gehören zusammen wie Sohn und Tochter.', accTip: 'Wörter auf -us bekommen im Akkusativ -um.' },
  filia: { la: 'fīlia', acc: 'fīliam', g: 'f.', d: 'a', pl: ['fīliae', 'fīliās'], midG: true, de: ['Tochter'], tip: 'Fīlia und fīlius gehören zusammen wie Tochter und Sohn.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  avus: { la: 'avus', acc: 'avum', g: 'm.', d: 'o', pl: ['avī', 'avōs'], midG: true, de: ['Großvater'], tip: 'Der älteste Mann der Familie.', accTip: 'Wörter auf -us bekommen im Akkusativ -um.' },
  servus: { la: 'servus', acc: 'servum', g: 'm.', d: 'o', pl: ['servī', 'servōs'], midG: true, de: ['Sklave'], tip: 'Englisch „to serve“ (bedienen).', accTip: 'Wörter auf -us bekommen im Akkusativ -um.' },
  serva: { la: 'serva', acc: 'servam', g: 'f.', d: 'a', pl: ['servae', 'servās'], midG: true, de: ['Sklavin'], tip: 'Die weibliche Form von servus.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  catella: { la: 'catella', acc: 'catellam', g: 'f.', d: 'a', pl: ['catellae', 'catellās'], midG: true, de: ['Hündchen'], tip: 'Ein kleiner Hund, der in der Familie lebt.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  dominus: { la: 'dominus', acc: 'dominum', g: 'm.', d: 'o', pl: ['dominī', 'dominōs'], midG: true, de: ['Herr', 'Hausherr'], tip: 'Denk an „dominieren“ und „dominant“: Der Herr bestimmt.', accTip: 'Wörter auf -us bekommen im Akkusativ -um.' },
  domina: { la: 'domina', acc: 'dominam', g: 'f.', d: 'a', pl: ['dominae', 'dominās'], midG: true, de: ['Herrin'], tip: 'Die weibliche Form von dominus.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  familia: { la: 'familia', acc: 'familiam', g: 'f.', d: 'a', pl: ['familiae', 'familiās'], de: ['Hausgemeinschaft'], alt: ['Familie'], tip: 'Dazu gehörten bei den Römern auch die Sklaven.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  clamor: { la: 'clāmor', acc: 'clāmōrem', g: 'm.', d: 'kons', pl: ['clāmōrēs', 'clāmōrēs'], de: ['Lärm', 'Krach', 'Geschrei'], tip: 'Verwandt mit clāmāre (rufen).', accTip: 'Der Akkusativ endet auf -em, das o davor wird lang.' },
  // Lesson 2, pages 152-153
  soror: { la: 'soror', acc: 'sorōrem', g: 'f.', d: 'kons', pl: ['sorōrēs', 'sorōrēs'], de: ['Schwester'], tip: 'Klingt ein bisschen wie englisch „sister“.', accTip: 'Der Akkusativ endet auf -em, und das o davor wird lang: sorōrem.' },
  puer: { la: 'puer', acc: 'puerum', g: 'm.', d: 'o', pl: ['puerī', 'puerōs'], de: ['Kind', 'Junge'], tip: 'Puella ist das Mädchen, puer das Gegenstück.', accTip: 'Hänge -um an.' },
  puella: { la: 'puella', acc: 'puellam', g: 'f.', d: 'a', pl: ['puellae', 'puellās'], de: ['Mädchen'], tip: 'Das Gegenstück zu puer, dem Jungen.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  frater: { la: 'frāter', acc: 'frātrem', g: 'm.', d: 'kons', pl: ['frātrēs', 'frātrēs'], de: ['Bruder'], tip: 'Klingt wie englisch „brother“, und denk an „fraternité“.', accTip: 'Das e fällt weg: frātrem.' },
  vir: { la: 'vir', acc: 'virum', g: 'm.', d: 'o', pl: ['virī', 'virōs'], de: ['Mann'], tip: 'Ein erwachsener Mensch, kein Kind und keine Frau.', accTip: 'Hänge -um an.' },
  liberi: { la: 'līberī', acc: 'līberōs', g: 'm. Pl.', d: 'o', de: ['Kinder'], tip: 'Dieses Wort kommt nur im Plural vor. Gemeint sind die Kinder einer Familie.', accTip: 'Nur Plural: Aus -ī wird im Akkusativ -ōs.', note: 'kommt nur im Plural vor' },
  parentes: { la: 'parentēs', acc: 'parentēs', g: 'm. Pl.', d: 'kons', de: ['Eltern'], tip: 'Englisch „parents“.', accTip: 'Nur Plural, und der Akkusativ sieht aus wie der Nominativ.', note: 'nur Plural; englisch parents' },
  atrium: { la: 'ātrium', acc: 'ātrium', g: 'n.', d: 'o', pl: ['ātria', 'ātria'], de: ['Atrium'], tip: 'Das Wort gibt es auch im Deutschen: die große Halle eines römischen Hauses.', accTip: NEUTER_TIP },
  peristylium: { la: 'peristȳlium', acc: 'peristȳlium', g: 'n.', d: 'o', pl: ['peristȳlia', 'peristȳlia'], de: ['Peristyl'], tip: 'Der Innenhof mit Säulengang im römischen Haus, auf Deutsch fast gleich.', accTip: NEUTER_TIP },
  culina: { la: 'culīna', acc: 'culīnam', g: 'f.', d: 'a', pl: ['culīnae', 'culīnās'], de: ['Küche'], tip: 'Denk an „kulinarisch“.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  otium: { la: 'ōtium', acc: 'ōtium', g: 'n.', d: 'o', pl: ['ōtia', 'ōtia'], de: ['Ruhe', 'Freizeit'], tip: 'Das Gegenteil von Arbeit.', accTip: NEUTER_TIP },
  officium: { la: 'officium', acc: 'officium', g: 'n.', d: 'o', pl: ['officia', 'officia'], de: ['Pflicht'], tip: 'Englisch „office“ (Büro): Dort erfüllt man seine Pflicht.', accTip: NEUTER_TIP, note: 'englisch office (Büro)' },
  labor: { la: 'labor', acc: 'labōrem', g: 'm.', d: 'kons', pl: ['labōrēs', 'labōrēs'], de: ['Mühe', 'Arbeit'], tip: 'Davon kommt das (Chemie-)Labor.', accTip: 'Der Akkusativ endet auf -em, das o davor wird lang.', note: 'davon kommt das Labor' },
  // Lesson 3, pages 154-155
  equus: { la: 'equus', acc: 'equum', g: 'm.', d: 'o', pl: ['equī', 'equōs'], de: ['Pferd'], tip: 'Ein Tier, auf dem man reitet.', accTip: 'Wörter auf -us bekommen im Akkusativ meist -um.' },
  lepus: { la: 'lepus', acc: 'leporem', g: 'm.', d: 'kons', pl: ['leporēs', 'leporēs'], de: ['Hase'], tip: 'Ein Tier mit langen Ohren, das schnell hoppelt.', accTip: 'Vorsicht: lepus gehört zur konsonantischen Deklination, nicht zur o-Deklination. Der Akkusativ endet auf -em und hat ein r.', note: 'konsonantische Deklination, nicht o-Deklination' },
  canis: { la: 'canis', acc: 'canem', g: 'm.', d: 'kons', pl: ['canēs', 'canēs'], de: ['Hund'], tip: 'Ein Haustier, das bellt. Die Eckzähne heißen auch „Canini“.', accTip: 'Der Akkusativ endet auf -em.' },
  bos: { la: 'bōs', acc: 'bovem', g: 'm.', d: 'kons', pl: ['bovēs', 'bovēs'], de: ['Rind', 'Ochse'], tip: 'Ein großes Tier mit Hörnern, das auf dem Landgut den Pflug zieht.', accTip: 'Der Akkusativ sieht ganz anders aus als bōs: Er hat ein v und endet auf -em.' },
  villa: { la: 'vīlla', acc: 'vīllam', g: 'f.', d: 'a', pl: ['vīllae', 'vīllās'], de: ['Landhaus', 'Landgut'], tip: 'Klingt wie das deutsche Wort „Villa“. Die Lektion heißt „Auf dem Land“.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.' },
  uxor: { la: 'uxor', acc: 'uxōrem', g: 'f.', d: 'kons', pl: ['uxōrēs', 'uxōrēs'], de: ['Ehefrau'], tip: 'Eine Frau, die verheiratet ist.', accTip: 'Der Akkusativ endet auf -em.' },
  cena: { la: 'cēna', acc: 'cēnam', g: 'f.', d: 'a', pl: ['cēnae', 'cēnās'], de: ['Mahlzeit'], tip: 'Die cēna war die Hauptmahlzeit der Römer, vor Einbruch der Dunkelheit.', accTip: 'Wörter auf -a bekommen im Akkusativ -am.', note: 'die Hauptmahlzeit der Römer' },
  hortus: { la: 'hortus', acc: 'hortum', g: 'm.', d: 'o', pl: ['hortī', 'hortōs'], de: ['Garten'], tip: 'Denk an „Hortensie“, eine Gartenblume.', accTip: 'Wörter auf -us bekommen im Akkusativ meist -um.' },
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
  // "Salve" and lesson 1, pages 150-151
  salve: { la: 'Salvē!', kind: 'Gruß an einen', de: ['Sei gegrüßt!'], alt: ['Sei gegrüßt', 'Hallo'], tip: 'Salvē! sagt man zu einem, Salvēte! zu mehreren.' },
  hic: { la: 'hīc', kind: 'Adv.', de: ['hier'], tip: 'Das Gegenteil von ibi (dort).' },
  est: { la: 'est', kind: 'Form von esse', de: ['er/sie/es ist', 'es gibt'], alt: ['ist', 'er ist', 'sie ist', 'es ist'], tip: 'Die 3. Person Singular von esse.' },
  et: { la: 'et', kind: 'Konj.', de: ['und'], tip: 'Das „&“ ist ein verschnörkeltes e und t.' },
  nam: { la: 'nam', kind: 'Konj.', de: ['denn'], tip: 'Damit kommt eine Begründung.' },
  hodie: { la: 'hodiē', kind: 'Adv.', de: ['heute'], tip: 'Nicht gestern und nicht morgen.' },
  subito: { la: 'subitō', kind: 'Adv.', de: ['plötzlich'], tip: 'Ganz unerwartet, auf einmal.' },
  non: { la: 'nōn', kind: '', de: ['nicht'], tip: 'Klingt wie englisch „not“ oder „no“.' },
  sed: { la: 'sed', kind: 'Konj.', de: ['aber', 'sondern'], tip: 'Damit kommt ein Gegensatz.' },
  ecce: { la: 'ecce!', kind: '', de: ['sieh!', 'sieh da!'], alt: ['sieh', 'sieh da', 'siehe', 'siehe da'], tip: 'Damit zeigt man auf etwas.' },
  tum: { la: 'tum', kind: 'Adv.', de: ['dann', 'darauf', 'da'], tip: 'Was danach passiert.' },
  ibi: { la: 'ibi', kind: 'Adv.', de: ['dort'], tip: 'Das Gegenteil von hīc (hier).' },
  nunc: { la: 'nunc', kind: 'Adv.', de: ['nun', 'jetzt'], tip: 'In diesem Augenblick.' },
  etiam: { la: 'etiam', kind: '', de: ['auch'], tip: 'Darin steckt et (und).' },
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

const S1_NOUNS = ['pater', 'mater', 'filius', 'filia', 'avus', 'servus', 'serva', 'catella', 'dominus', 'domina', 'familia', 'clamor'];
const S1_WORDS = ['salve', 'hic', 'est', 'et', 'nam', 'hodie', 'subito', 'non', 'sed', 'ecce', 'tum', 'ibi', 'nunc', 'etiam'];
const L2_NOUNS = ['soror', 'puer', 'puella', 'frater', 'vir', 'liberi', 'parentes', 'atrium', 'peristylium', 'culina', 'otium', 'officium', 'labor'];
const L3_NOUNS = ['equus', 'lepus', 'canis', 'bos', 'villa', 'uxor', 'cena', 'hortus'];
const L2_VERBS = ['amare', 'respondere', 'conspicere', 'fugere', 'capere', 'debere', 'nondebere', 'cupere', 'explere', 'dicere', 'incipere', 'placere', 'pergere'];
const OLD_VERBS = ['clamare', 'venire', 'laborare', 'ludere', 'cantare', 'gaudere', 'currere', 'audire', 'rogare', 'quaerere', 'videre', 'intrare', 'ridere', 'tenere'];
const L3_VERBS = ['delectare', 'alere', 'salutare', 'parare', 'adiuvare', 'caedere', 'servare', 'instruere', 'esse', 'exspectare'];
const L2_WORDS = ['iterum', 'itaque', 'adhuc', 'statim', 'semper', 'cur', 'salvete', 'sunt'];
const L3_WORDS = ['quid', 'ubi', 'egome', 'tute', 'nos', 'vos', 'eumeam', 'eoseas', 'paulopost', 'iam', 'in', 'ire', 'quo', 'ad', 'bene', 'certe', 'igitur'];
const ALL_NOUNS = [...S1_NOUNS, ...L2_NOUNS, ...L3_NOUNS], ALL_VERBS = [...L2_VERBS, ...OLD_VERBS, ...L3_VERBS], ALL_WORDS = [...S1_WORDS, ...L2_WORDS, ...L3_WORDS];
// Subjects and verbs for "Bilde zu jedem Subjekt die passende Form des Prädikats".
const PRED_SUBJECTS = ['servus', 'serva', 'dominus', 'domina', 'pater', 'mater', 'filius', 'filia', 'puer', 'puella', 'frater', 'soror', 'avus', 'equus', 'canis', 'liberi', 'parentes', 'uxor'];
const PRED_VERBS = ['laborare', 'ludere', 'venire', 'currere', 'gaudere', 'ridere', 'cantare', 'clamare', 'audire', 'respondere', 'fugere', 'dicere', 'rogare', 'capere'];
// Names for the vocative (o-declension in -us and -ius, a-declension).
const NAMES = {
  Marcus: { la: 'Mārcus', g: 'm.', d: 'o' }, Aulus: { la: 'Aulus', g: 'm.', d: 'o' }, Lucius: { la: 'Lūcius', g: 'm.', d: 'o' },
  Decius: { la: 'Decius', g: 'm.', d: 'o' }, Publius: { la: 'Pūblius', g: 'm.', d: 'o' }, Cornelia: { la: 'Cornēlia', g: 'f.', d: 'a' }, Caecilia: { la: 'Caecilia', g: 'f.', d: 'a' },
};
// The verbs of the conjugation scheme in the book and on the class worksheet.
const SCHEME_VERBS = ['rogare', 'videre', 'audire', 'quaerere', 'capere'];
// Verbs with regular forms for the grammar worlds (no esse, no nōn dēbēre).
const CONJ_VERBS = ALL_VERBS.filter(id => VERBS[id].conj !== 'irr' && !VERBS[id].noConj);
const FORM_VERBS = [...CONJ_VERBS, 'esse'];

// The forms from the worksheets ("verbId.person"), so the learner meets them first.
const SHEET_PN = ['caedere.0', 'salutare.3', 'videre.5', 'alere.2', 'venire.1', 'delectare.4'];
const SHEET_END = ['servare.5', 'respondere.1', 'capere.3', 'ludere.0', 'venire.2', 'intrare.4'];
const SHEET_SPLIT = ['audire.5', 'adiuvare.3', 'gaudere.0', 'ludere.2', 'capere.1', 'capere.5', 'rogare.0', 'quaerere.4'];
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
const DECL_ITEMS = [
  { q: 'Wie endet der <b>Nominativ Plural</b> in der o-Deklination (servus)?', o: ['-ī: servī', '-ōs: servōs', '-ae: servae', '-ēs: servēs'], a: 0, x: 'servus, servum · servī, servōs. Die Nominative im Plural enden auf -ī, -ae oder -ēs.', hint: ['Die Sklaven kommen: Servī veniunt.'] },
  { q: 'Wie endet der <b>Akkusativ Plural</b> in der o-Deklination (servus)?', o: ['-ōs: servōs', '-ī: servī', '-ās: servās', '-um: servum'], a: 0, x: 'servus, servum · servī, servōs. Die Akkusative im Plural enden auf -ōs, -ās, -ēs.', hint: ['Der Akkusativ Plural hat ein langes o und ein s.'] },
  { q: 'Wie endet der <b>Nominativ Plural</b> in der a-Deklination (fīlia)?', o: ['-ae: fīliae', '-ās: fīliās', '-ī: fīliī', '-am: fīliam'], a: 0, x: 'fīlia, fīliam · fīliae, fīliās.', hint: ['Die Töchter: fīli…'] },
  { q: 'Wie endet der <b>Akkusativ Plural</b> in der a-Deklination (fīlia)?', o: ['-ās: fīliās', '-ae: fīliae', '-ōs: fīliōs', '-am: fīliam'], a: 0, x: 'fīlia, fīliam · fīliae, fīliās.', hint: ['Wie -ōs bei servōs, nur mit a.'] },
  { q: 'Wie lauten <b>Nominativ und Akkusativ Plural</b> von pater (konsonantische Deklination)?', o: ['patrēs, patrēs', 'patrī, patrōs', 'patrae, patrās', 'pateres, patrem'], a: 0, x: 'pater, patrem · patrēs, patrēs. In der konsonantischen Deklination sehen Nominativ und Akkusativ Plural gleich aus.', hint: ['Die Endung ist im Nominativ und im Akkusativ Plural dieselbe: -ēs.'] },
  { q: 'Welche Endungen hat der <b>Akkusativ Singular</b>?', o: ['-um / -am / -em', '-ī / -ae / -ēs', '-ōs / -ās / -ēs', '-us / -a / -er'], a: 0, x: 'servum, fīliam, patrem: Der Akkusativ Singular endet auf -um, -am oder -em.', hint: ['Denk an die mittlere Spalte im Vokabular: servum, fīliam, patrem.'] },
  { q: 'Welche Form ist <b>Akkusativ Plural</b>?', o: ['dominās', 'dominae', 'domina', 'dominam'], a: 0, x: 'domina, dominam · dominae, dominās: -ās ist der Akkusativ Plural der a-Deklination.', hint: ['Akkusativ Plural: -ōs, -ās, -ēs.'] },
  { q: 'Welche Form ist <b>Nominativ Plural</b>?', o: ['puerī', 'puerōs', 'puerum', 'puer'], a: 0, x: 'puer, puerum · puerī, puerōs: -ī ist der Nominativ Plural der o-Deklination.', hint: ['Nominativ Plural: -ī, -ae, -ēs.'] },
  { q: sent('Parentēs peristȳlium intrant.', 'Ist parentēs hier Subjekt oder Akkusativobjekt?'), o: ['Subjekt, denn intrant steht im Plural', 'Akkusativobjekt, denn es endet auf -ēs', 'Subjekt, denn es steht am Anfang', 'Akkusativobjekt, denn es ist Plural'], a: 0, x: 'parentēs kann Nominativ oder Akkusativ sein. intrant ist Plural, also sind die Eltern das Subjekt: Die Eltern betreten das Peristyl. Der Numerus des Prädikats hilft dir, das Subjekt zu finden.', hint: ['Schau auf das Prädikat: Ist intrant Singular oder Plural?'] },
  { q: 'Was bedeutet <b>Kongruenz</b>?', o: ['Subjekt und Prädikat stimmen im Numerus überein.', 'Das Prädikat steht immer am Ende.', 'Jedes Substantiv hat ein Genus.', 'Der Akkusativ endet auf -m.'], a: 0, x: 'Servus labōrat (Singular), servī labōrant (Plural): Subjekt und Prädikat stimmen im Numerus überein.', hint: ['Servus labōrat, servī labōrant.'] },
];
// Neuter nouns (G11 and T2).
const NEUTER_ITEMS = [
  { q: 'Was sagt die <b>Neutrumregel</b>?', o: ['Nominativ und Akkusativ haben dieselbe Form, im Plural enden sie immer auf -a.', 'Der Plural endet immer auf -ī.', 'Das Neutrum hat keinen Plural.', 'Der Akkusativ endet auf -em.'], a: 0, x: 'officium, officium · officia, officia: Nominativ und Akkusativ sind gleich, im Plural immer -a.', hint: ['Schau dir officium und officia an.'] },
  { q: 'Wie lautet der Plural von <b>officium</b>?', o: ['officia', 'officiī', 'officiōs', 'officiae'], a: 0, x: 'officium, officium · officia, officia (die Pflichten).', hint: ['Im Plural enden Neutra auf -a.'] },
  { q: 'Wie lautet der Plural von <b>ōtium</b>?', o: ['ōtia', 'ōtiī', 'ōtiōs', 'ōtiēs'], a: 0, x: 'ōtium · ōtia: Neutrum, also -a im Plural.', hint: ['ōtium ist ein Neutrum (n.).'] },
  { q: 'Welches Wort ist ein <b>Neutrum</b>?', o: ['ātrium', 'hortus', 'culīna', 'labor'], a: 0, x: 'ātrium, ātrium n. Wörter auf -um mit gleichem Akkusativ sind Neutra.', hint: ['Beim Neutrum ist der Akkusativ gleich dem Nominativ.'] },
  { q: sent('Officia nōn placent.', 'Welcher Kasus ist officia?'), o: ['Nominativ Plural', 'Akkusativ Plural', 'Nominativ Singular', 'Akkusativ Singular'], a: 0, x: 'officia ist hier das Subjekt, also Nominativ Plural: Die Pflichten machen keinen Spaß. Das Prädikat placent steht im Plural.', hint: ['Was macht keinen Spaß? Das ist das Subjekt.'] },
  { q: sent('Servī officia nōn amant.', 'Welcher Kasus ist officia?'), o: ['Akkusativ Plural', 'Nominativ Plural', 'Akkusativ Singular', 'Nominativ Singular'], a: 0, x: 'Servī ist das Subjekt, officia das Akkusativobjekt: Die Sklaven mögen die Pflichten nicht.', hint: ['Wer mag etwas nicht? Die Sklaven. Was mögen sie nicht?'] },
  { q: '<b>serva</b> und <b>officia</b> enden beide auf -a. Was ist officia?', o: ['Neutrum Plural', 'Femininum Singular', 'Femininum Plural', 'Maskulinum Plural'], a: 0, x: 'serva ist Femininum Singular (a-Deklination), officia ist Neutrum Plural (von officium). Wer den Nominativ aus dem Vokabular kennt, hat hier kein Problem.', hint: ['Wie heißt das Wort im Vokabular: officium oder officia?'] },
];
// Vocative (G12, notes page 9).
const VOC_ITEMS = [
  { q: 'Was ist der <b>Vokativ</b>?', o: ['der Anredefall', 'der Wen-Fall', 'der Wer-Fall', 'die Mehrzahl'], a: 0, x: 'Der Vokativ ist der Anredefall: Mit ihm spricht man jemanden an.', hint: ['Pater clāmat: „Aule!“'] },
  { q: 'Wie sieht der Vokativ <b>meistens</b> aus?', o: ['wie der Nominativ', 'wie der Akkusativ', 'immer mit -e', 'immer mit -ī'], a: 0, x: 'Der Vokativ hat meistens dieselbe Form wie der Nominativ: Cornēlia!, Līberī!, Pater! Nur die o-Deklination auf -us und -ius hat eine eigene Form.', hint: ['Cornēlia → Cornēlia!'] },
  { q: 'Der Vater ruft <b>Mārcus</b>. Was ruft er?', o: ['Mārce!', 'Mārcus!', 'Mārcum!', 'Mārcī!'], a: 0, x: 'Wörter der o-Deklination auf -us enden im Vokativ auf -e: Mārcus → Mārce!', hint: ['-us wird zu -e.'] },
  { q: 'Der Vater ruft <b>Lūcius</b>. Was ruft er?', o: ['Lūcī!', 'Lūcie!', 'Lūcius!', 'Lūcium!'], a: 0, x: 'Wörter auf -ius enden im Vokativ auf -ī: Lūcius → Lūcī!', hint: ['Bei -ius fällt -us weg.'] },
  { q: 'Wie ruft der Herr <b>mehrere Sklaven</b>?', o: ['Servī!', 'Serve!', 'Servōs!', 'Servum!'], a: 0, x: 'Im Plural ist der Vokativ gleich dem Nominativ Plural: Servī!', hint: ['Die eigene Form auf -e gibt es nur im Singular.'] },
  { q: 'Die Mutter ruft <b>Cornēlia</b>. Was ruft sie?', o: ['Cornēlia!', 'Cornēliae!', 'Cornēliam!', 'Cornēle!'], a: 0, x: 'Cornēlia gehört zur a-Deklination, der Vokativ ist gleich dem Nominativ.', hint: ['Nur Wörter auf -us und -ius ändern sich.'] },
];
const VOC_SENT_ITEMS = [
  { q: sent('Quid quaeris, serve?', 'Welches Wort ist ein Vokativ?'), o: ['serve', 'quid', 'quaeris', 'keins'], a: 0, x: 'serve ist der Vokativ von servus: Was suchst du, Sklave?', hint: ['Wer wird angesprochen?'] },
  { q: sent('Salvē, domine!'), o: ['Sei gegrüßt, Herr!', 'Der Herr grüßt.', 'Seid gegrüßt, Herren!', 'Ich grüße den Herrn.'], a: 0, x: 'domine ist der Vokativ von dominus.', hint: ['domine: -us wird im Vokativ zu -e.'] },
  { q: sent('Aule, cūr rīdēs?'), o: ['Aulus, warum lachst du?', 'Warum lacht Aulus?', 'Aulus, warum lacht ihr?', 'Warum lachen sie über Aulus?'], a: 0, x: 'Aule ist der Vokativ von Aulus, rīdēs die 2. Person Singular: Aulus, warum lachst du?', hint: ['Aule: Aulus wird angesprochen.', 'rīdēs: Endung -s, also du.'] },
  { q: sent('Fīlī, ubi es?'), o: ['Sohn, wo bist du?', 'Wo ist der Sohn?', 'Söhne, wo seid ihr?', 'Sohn, wo ist er?'], a: 0, x: 'fīlī ist der Vokativ von fīlius (-ius wird zu -ī), es heißt du bist.', hint: ['fīlius → fīlī!', 'es ist eine Form von esse.'] },
  { q: sent('Līberī, pater vōs exspectat!'), o: ['Kinder, der Vater erwartet euch!', 'Die Kinder erwarten den Vater.', 'Kinder, ihr erwartet den Vater!', 'Der Vater erwartet die Kinder nicht.'], a: 0, x: 'Līberī ist hier Vokativ Plural (Anrede), vōs das Objekt: Kinder, der Vater erwartet euch!', hint: ['Wer wird angesprochen, und wer erwartet wen?'] },
  { q: sent('Domine, ubi sunt equī?'), o: ['Herr, wo sind die Pferde?', 'Der Herr ist bei den Pferden.', 'Herr, wo ist das Pferd?', 'Wo ist der Herr?'], a: 0, x: 'Domine ist der Vokativ von dominus. sunt ist Plural, equī Nominativ Plural.', hint: ['dominus → domine!'] },
];
// Fill in the personal pronoun, as in the practice test (me, nōs, tē, vōs).
const PRON_FILL = ['mē', 'nōs', 'tē', 'vōs'];
const fillItem = (la, de, a, x) => ({ q: sent(la, de), o: [a, ...PRON_FILL.filter(o => o !== a)], a: 0, x, hint: ['Frag nach dem Deutsch: ich/mich, du/dich, wir/uns, ihr/euch?', 'mē: mich · tē: dich · nōs: wir, uns · vōs: ihr, euch'] });
const PRON_FILL_ITEMS = [
  fillItem('Aulus: „Pater, … salūtō.“', 'Vater, ich grüße dich.', 'tē', 'tē ist der Akkusativ von tū: dich.'),
  fillItem('Avus: „Līberī, … iam exspectō.“', 'Kinder, ich erwarte euch schon.', 'vōs', 'vōs heißt ihr oder euch, hier euch.'),
  fillItem('Cornēlia: „Catella … nōn amat.“', 'Das Hündchen mag mich nicht.', 'mē', 'mē ist der Akkusativ von ego: mich.'),
  fillItem('… leporēs servāmus, vōs equōs alitis.', 'Wir retten die Hasen, ihr ernährt die Pferde.', 'nōs', 'nōs steht betont als Subjekt, als Gegensatz zu vōs.'),
  fillItem('Māter: „Cūr … nōn audītis, līberī?“', 'Warum hört ihr mich nicht, Kinder?', 'mē', 'mē: mich.'),
  fillItem('Pater: „Fīlia, ubi es? … quaerō.“', 'Tochter, wo bist du? Ich suche dich.', 'tē', 'tē: dich.'),
  fillItem('Puerī: „Cūr … quaeritis? Hīc sumus!“', 'Warum sucht ihr uns? Wir sind hier!', 'nōs', 'nōs: uns.'),
  fillItem('Servus: „Servae, domina … quaerit.“', 'Sklavinnen, die Herrin sucht euch.', 'vōs', 'vōs: euch.'),
];
// Sentences to understand: number, case, vocative and pronouns decide the translation.
const SENT_ITEMS = [
  { q: sent('Servī dominum exspectant.'), o: ['Die Sklaven erwarten den Herrn.', 'Der Sklave erwartet die Herren.', 'Der Herr erwartet die Sklaven.', 'Die Sklaven erwarten die Herren.'], a: 0, x: 'servī: Nominativ Plural (Subjekt), dominum: Akkusativ Singular (Objekt), exspectant: 3. P. Pl.', hint: ['Such zuerst das Prädikat: exspectant ist Plural.', 'Das Objekt steht im Akkusativ: -um.'] },
  { q: sent('Dominum servī exspectant.'), o: ['Die Sklaven erwarten den Herrn.', 'Der Herr erwartet die Sklaven.', 'Der Herr erwartet den Sklaven.', 'Die Herren erwarten die Sklaven.'], a: 0, x: 'Die Wortstellung ist anders, die Endungen nicht: dominum ist Akkusativ, servī Nominativ Plural.', hint: ['Die Endungen entscheiden, nicht die Reihenfolge.'] },
  { q: sent('Parentēs fīliās quaerunt.'), o: ['Die Eltern suchen die Töchter.', 'Die Töchter suchen die Eltern.', 'Die Eltern suchen die Tochter.', 'Die Tochter sucht die Eltern.'], a: 0, x: 'fīliās ist Akkusativ Plural (-ās), also Objekt. parentēs ist das Subjekt.', hint: ['-ās ist Akkusativ Plural.'] },
  { q: sent('Officia servōs nōn dēlectant.'), o: ['Die Pflichten erfreuen die Sklaven nicht.', 'Die Sklaven erfreuen die Pflichten nicht.', 'Die Pflicht erfreut die Sklaven nicht.', 'Die Sklaven mögen keine Pflichten.'], a: 0, x: 'servōs ist sicher Akkusativ Plural, also Objekt. Dann muss officia (Nominativ oder Akkusativ Plural) das Subjekt sein.', hint: ['Welches Wort ist eindeutig Akkusativ?'] },
  { q: sent('Canēs ad hortum currunt.'), o: ['Die Hunde laufen zum Garten.', 'Der Hund läuft zum Garten.', 'Die Hunde laufen im Garten.', 'Die Hunde laufen aus dem Garten.'], a: 0, x: 'canēs: Nominativ Plural, currunt: 3. P. Pl., ad hortum: Richtungsangabe (wohin?).', hint: ['ad + Akkusativ: wohin?'] },
  { q: sent('Nōs vōs exspectāmus.'), o: ['Wir erwarten euch.', 'Ihr erwartet uns.', 'Wir erwarten uns.', 'Ihr erwartet euch.'], a: 0, x: 'exspectāmus: 1. P. Pl. (wir). nōs ist das betonte Subjekt, vōs das Objekt (euch).', hint: ['Die Endung -mus zeigt, wer handelt.'] },
  { q: sent('Equōs vidēre cupitis.'), o: ['Ihr wollt die Pferde sehen.', 'Sie wollen die Pferde sehen.', 'Ihr wollt das Pferd sehen.', 'Die Pferde wollen euch sehen.'], a: 0, x: 'cupitis: 2. P. Pl. (ihr), equōs: Akkusativ Plural.', hint: ['-tis heißt ihr.', 'equōs: -ōs ist Akkusativ Plural.'] },
  { q: sent('Puellae cēnam parant.'), o: ['Die Mädchen bereiten die Mahlzeit vor.', 'Das Mädchen bereitet die Mahlzeit vor.', 'Die Mädchen bereiten die Mahlzeiten vor.', 'Die Mahlzeit ist für die Mädchen.'], a: 0, x: 'puellae: Nominativ Plural (-ae), parant: 3. P. Pl., cēnam: Akkusativ Singular.', hint: ['-ae ist hier Nominativ Plural.'] },
];

// Whole texts for part 1 of the test: Latin sentences and the model translation.
// Each sentence is one checkpoint and worth 3 points in the mock test.
const textItem = (title, names, pairs) => ({
  q: `Übersetze den Text ins Deutsche: <b>${title}</b><div class="la-text">${pairs.map(([la], i) => `<sup>${i + 1}</sup> ${la}`).join(' ')}</div>${names ? `<p class="muted la-names">${names}</p>` : ''}`,
  m: pairs.map(([, de]) => de).join(' '),
  points: pairs.map(([, de], i) => `Satz ${i + 1}: ${de}`),
  pts: pairs.length * 3,
});
const TEXTS = [
  textItem('Im Haus', '', [
    ['Pater et māter ātrium intrant.', 'Der Vater und die Mutter betreten das Atrium.'],
    ['Ibi servī et servae labōrant.', 'Dort arbeiten die Sklaven und die Sklavinnen.'],
    ['Pater servum rogat: „Ubi sunt līberī, serve?“', 'Der Vater fragt einen Sklaven: „Wo sind die Kinder, Sklave?“'],
    ['Servus respondet: „Līberī in peristȳlium currunt, nam ibi lūdere cupiunt.“', 'Der Sklave antwortet: „Die Kinder laufen in das Peristyl, denn dort wollen sie spielen.“'],
    ['Pater clāmat: „Sed līberī labōrāre dēbent! Officia nōn explent.“', 'Der Vater ruft: „Aber die Kinder müssen arbeiten! Sie erfüllen ihre Pflichten nicht.“'],
    ['Māter rīdet: „Etiam ōtium līberōs dēlectat.“', 'Die Mutter lacht: „Auch die Freizeit erfreut die Kinder.“'],
    ['Subitō puer et puella veniunt et parentēs salūtant: „Salvēte, pater et māter!“', 'Plötzlich kommen der Junge und das Mädchen und begrüßen die Eltern: „Seid gegrüßt, Vater und Mutter!“'],
    ['Pater rogat: „Cūr nōn labōrātis, līberī?“', 'Der Vater fragt: „Warum arbeitet ihr nicht, Kinder?“'],
    ['Fīlia respondet: „Nōs iam labōrāmus: Cēnam parāmus!“', 'Die Tochter antwortet: „Wir arbeiten schon: Wir bereiten die Mahlzeit vor!“'],
    ['Itaque parentēs gaudent.', 'Deshalb freuen sich die Eltern.'],
  ]),
  textItem('Auf dem Land', 'Aulus und Cornēlia sind Namen.', [
    ['Hodiē familia ad vīllam venit.', 'Heute kommt die Familie zum Landgut.'],
    ['Avus līberōs iam exspectat et clāmat: „Salvēte, līberī!“', 'Der Großvater erwartet die Kinder schon und ruft: „Seid gegrüßt, Kinder!“'],
    ['Puerī et puellae avum salūtant.', 'Die Jungen und die Mädchen begrüßen den Großvater.'],
    ['Tum Aulus rogat: „Ubi sunt equī? Eōs vidēre cupiō.“', 'Dann fragt Aulus: „Wo sind die Pferde? Ich will sie sehen.“'],
    ['Avus rīdet: „Ecce, ibi sunt! Servī eōs bene alunt.“', 'Der Großvater lacht: „Sieh da, dort sind sie! Die Sklaven ernähren sie gut.“'],
    ['Statim līberī ad equōs currunt.', 'Sofort laufen die Kinder zu den Pferden.'],
    ['Sed Cornēlia nōn venit, nam catellam quaerit.', 'Aber Cornelia kommt nicht, denn sie sucht das Hündchen.'],
    ['Subitō clāmōrem audit: Canēs leporem capere cupiunt.', 'Plötzlich hört sie Lärm: Die Hunde wollen einen Hasen fangen.'],
    ['Cornēlia clāmat: „Nōn dēbētis leporem capere, canēs!“', 'Cornelia ruft: „Ihr dürft den Hasen nicht fangen, Hunde!“'],
    ['Lepus fugit, et Cornēlia gaudet.', 'Der Hase flieht, und Cornelia freut sich.'],
  ]),
  textItem('Die Hasen', 'Lūcius und Aulus sind Namen.', [
    ['Paulō post Lūcius et Aulus in hortum currunt.', 'Wenig später laufen Lucius und Aulus in den Garten.'],
    ['Ibi leporēs cōnspiciunt.', 'Dort erblicken sie Hasen.'],
    ['Lūcius dīcit: „Leporēs amō. Eōs semper alere cupiō.“', 'Lucius sagt: „Ich liebe Hasen. Ich will sie immer ernähren.“'],
    ['Subitō servus venit.', 'Plötzlich kommt ein Sklave.'],
    ['Aulus rogat: „Quid quaeris, serve?“', 'Aulus fragt: „Was suchst du, Sklave?“'],
    ['Servus respondet: „Uxor cēnam parat. Itaque leporēs caedere dēbeō.“', 'Der Sklave antwortet: „Die Ehefrau bereitet die Mahlzeit vor. Deshalb muss ich die Hasen schlachten.“'],
    ['Puerī clāmant: „Leporēs caedere nōn dēbēs! Nōs eōs servāmus!“', 'Die Jungen rufen: „Du darfst die Hasen nicht schlachten! Wir retten sie!“'],
    ['Statim avum quaerunt, sed eum nōn vident.', 'Sofort suchen sie den Großvater, aber sie sehen ihn nicht.'],
    ['Tum avus venit et rīdet: „Bene, līberī! Ego vōs adiuvō.“', 'Dann kommt der Großvater und lacht: „Gut, Kinder! Ich unterstütze euch.“'],
    ['„Hodiē igitur leporēs nōn caedimus.“', '„Heute schlachten wir also die Hasen nicht.“'],
  ]),
];

const TRANSLATE_WRITE = [
  { q: 'Übersetze: <b>Puella et puer in hortum currunt. Ibi canem salūtant.</b> (ibi: dort)', m: 'Das Mädchen und der Junge laufen in den Garten. Dort begrüßen sie den Hund.', k: [['Mädchen'], ['Junge', 'Kind'], ['laufen', 'rennen'], ['in den Garten'], ['grüßen', 'begrüßen'], ['Hund']] },
  { q: 'Übersetze: <b>Uxor cēnam parat. Itaque servī eam adiuvāre dēbent.</b>', m: 'Die Ehefrau bereitet die Mahlzeit vor. Deshalb müssen die Sklaven sie unterstützen.', k: [['Ehefrau', 'Frau'], ['Mahlzeit', 'Essen'], ['bereitet', 'vor', 'zu'], ['deshalb', 'darum'], ['müssen'], ['unterstützen']] },
  { q: 'Übersetze: <b>Cūr nōn venītis? Pater vōs iam exspectat.</b>', m: 'Warum kommt ihr nicht? Der Vater erwartet euch schon.', k: [['warum'], ['kommt ihr'], ['nicht'], ['Vater'], ['erwartet'], ['euch'], ['schon', 'gleich', 'jetzt']] },
  { q: 'Übersetze: <b>Sumus līberī. Semper lūdere cupimus.</b>', m: 'Wir sind Kinder. Wir wollen immer spielen.', k: [['wir sind'], ['Kinder'], ['immer'], ['wollen', 'möchten', 'wünschen'], ['spielen']] },
  { q: 'Übersetze: <b>Frāter leporem capit et eum alit.</b>', m: 'Der Bruder fängt einen Hasen und ernährt ihn.', k: [['Bruder'], ['fängt', 'ergreift'], ['Hasen'], ['ernährt', 'nährt', 'füttert'], ['ihn']] },
  { q: 'Übersetze: <b>Quō curris? Ad vīllam currō, nam ibi cēna est.</b> (nam: denn; ibi: dort)', m: 'Wohin läufst du? Ich laufe zum Landhaus, denn dort gibt es die Mahlzeit (dort ist die Mahlzeit).', k: [['wohin'], ['läufst du'], ['ich laufe'], ['zum Landhaus', 'zum Landgut', 'zur Villa', 'zum Haus'], ['Mahlzeit', 'Essen']] },
  { q: 'Übersetze: <b>Parentēs equōs bene alunt. Certē equī eōs dēlectant.</b>', m: 'Die Eltern ernähren die Pferde gut. Sicher erfreuen die Pferde sie.', k: [['Eltern'], ['ernähren', 'füttern', 'nähren'], ['Pferde'], ['gut'], ['sicher', 'gewiss'], ['erfreuen']] },
  { q: 'Übersetze: <b>Servī, dominus vōs exspectat!</b>', m: 'Sklaven, der Herr erwartet euch!', k: [['Sklaven'], ['Herr'], ['erwartet'], ['euch']] },
  { q: 'Übersetze: <b>Fīliae mātrem adiuvant, nam officia explent.</b>', m: 'Die Töchter unterstützen die Mutter, denn sie erfüllen ihre Pflichten.', k: [['Töchter'], ['unterstützen', 'helfen'], ['Mutter'], ['denn'], ['erfüllen'], ['Pflichten']] },
];

// ---------------------------------------------------------------------------
// Worlds, in three parts: vocabulary, grammar (in the order of the teacher's
// topic list) and translating. Learn cards are for reading up only ("Nachlesen"
// and Spickzettel). Progress is stored per world id and level position, so the
// worlds may move, but never reorder or remove levels of a world that is live
// (vocab2, vocab3 and endings already hold the learner's stars).
// ---------------------------------------------------------------------------
const TOPICS = [
  {
    id: 'vocab1', part: 'Vokabeln: Salve bis Lektion 3', img: 'img/vocab2.webp', title: 'Vokabeln Salve und Lektion 1', sub: 'Die Familie, die Sklaven und kleine Wörter, die noch gefehlt haben', art: 'domus', badge: 'Familienmitglied',
    learn: [
      { h: 'Substantive aus Salve und Lektion 1', p: 'In Salve steht in der mittleren Spalte nur das Geschlecht: m. (Maskulinum), f. (Femininum). Ab Lektion 1 steht dort der Akkusativ.', vocab: S1_NOUNS },
      { h: 'Kleine Wörter', vocab: S1_WORDS },
      { h: 'Die Verben aus Salve und Lektion 1', p: 'Die übst du in der Welt „Vokabeln Lektion 2“, mit der 3. Person Singular in der mittleren Spalte.' },
    ],
    levels: [
      { type: 'vmc', title: 'Familie und Sklaven', words: S1_NOUNS },
      { type: 'vgen', title: 'Mittlere Spalte: m. oder f.?', words: S1_NOUNS },
      { type: 'vmc', title: 'Kleine Wörter', words: S1_WORDS },
      { type: 'vtest', title: 'Wie im Test', words: [...S1_NOUNS, ...S1_WORDS], n: 12 },
    ],
  },
  {
    id: 'vocab2', part: 'Vokabeln: Salve bis Lektion 3', img: 'img/vocab2.webp', title: 'Vokabeln Lektion 2', sub: 'Die römische Hausgemeinschaft, dazu die Verben aus Salve und Lektion 1', art: 'domus', badge: 'Hausherr',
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
    id: 'vocab3', part: 'Vokabeln: Salve bis Lektion 3', img: 'img/vocab3.webp', title: 'Vokabeln Lektion 3', sub: 'Auf dem Land: equus bis igitur, mit der 1. Person Singular', art: 'verba', badge: 'Gutsherr',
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
    id: 'nouns', part: 'Grammatik: die Themen der Arbeit', img: 'img/translate.webp', title: 'Plural und Neutrum', sub: 'Nominativ und Akkusativ Plural, Substantive im Neutrum, Deklination bestimmen', art: 'columnae', badge: 'Deklinierer',
    learn: [
      { h: 'Das Arbeitsblatt „Deklinationen“', p: 'Nominativ und Akkusativ im Singular und Plural, wie im Begleitbuch G5, G9 und G11.', decl: ['filia', 'servus', 'officium', 'mater'] },
      { h: 'Die Regeln', bullets: ['Akkusativ Singular: -um, -am, -em.', 'Nominativ Plural: -ī, -ae, -ēs.', 'Akkusativ Plural: -ōs, -ās, -ēs.', 'Neutrumregel: Nominativ und Akkusativ haben dieselbe Form. Im Plural enden sie immer auf -a.', 'Manche Formen sind mehrdeutig: labōrēs kann Nominativ oder Akkusativ Plural sein. Dann hilft das Prädikat: Ist es Plural, kann labōrēs das Subjekt sein.', 'Kongruenz: Subjekt und Prädikat stimmen im Numerus überein (servus labōrat, servī labōrant).'] },
    ],
    levels: [
      { type: 'mix', title: 'Die Endungen', items: DECL_ITEMS },
      { type: 'nplural', title: 'Plural bilden', words: ALL_NOUNS, n: 8 },
      { type: 'mix', title: 'Neutrum', items: NEUTER_ITEMS },
      { type: 'nform', title: 'Kasus und Numerus bestimmen', words: ALL_NOUNS, n: 10 },
      { type: 'ndecl', title: 'Deklination und Genus', words: ALL_NOUNS, n: 8 },
      { type: 'nnum', title: 'Numerus ändern', words: ALL_NOUNS, n: 8 },
    ],
  },
  {
    id: 'vocative', part: 'Grammatik: die Themen der Arbeit', img: 'img/pronouns.webp', title: 'Vokativ', sub: 'Der Anredefall: Aule! Lūcī! Serve!', art: 'galea', badge: 'Ausrufer',
    learn: [
      { h: 'Vokativ (Anredefall)', p: 'Der Vokativ ist der 6. Fall. Er hat meistens dieselbe Form wie der Nominativ, im Singular und im Plural.', bullets: ['Ausnahme 1: Wörter der o-Deklination auf -us enden auf -e (Mārcus → Mārce!, Aulus → Aule!, servus → serve!).', 'Ausnahme 2: Wörter der o-Deklination auf -ius enden auf -ī (Lūcius → Lūcī!, fīlius → fīlī!).', 'Alle anderen bleiben gleich: Cornēlia!, pater!, Līberī!, Servī!'] },
    ],
    levels: [
      { type: 'mix', title: 'Der Anredefall', items: VOC_ITEMS },
      { type: 'nvoc', title: 'Vokativ bilden', words: ['dominus', 'servus', 'filius', 'avus', 'equus', 'Marcus', 'Aulus', 'Lucius', 'Decius', 'Publius', 'Cornelia', 'pater', 'mater', 'puer', 'domina', 'soror'], n: 10 },
      { type: 'mix', title: 'Vokativ im Satz', items: VOC_SENT_ITEMS },
    ],
  },
  {
    id: 'endings', part: 'Grammatik: die Themen der Arbeit', img: 'img/endings.webp', title: 'Personalendungen und Verbformen', sub: 'Nach Osten muss tis Entchen: Formen bestimmen, bilden und verändern', art: 'tabula', badge: 'Endungs-Ente',
    learn: [
      { h: 'Der Merkspruch', p: 'Nach Osten muss tis Entchen: Darin stecken die sechs Personalendungen für alle Konjugationen. An der Endung siehst du, wer etwas tut, dazu braucht man im Lateinischen kein Personalpronomen.', bullets: PERSONS.map((q, i) => `${q.ps} (${q.pron}): -${['ō (bei esse -m)', 's', 't', 'mus', 'tis', 'nt'][i]}`) },
      { h: 'So bestimmst du eine Form', p: 'Markiere die Personalendung, bestimme Person und Numerus und schreib das deutsche Personalpronomen dazu: dēlectātis, 2. P. Pl. (ihr).' },
      { h: 'Kongruenz', p: 'Subjekt und Prädikat stimmen im Numerus überein: Dominus audit, dominī audiunt.' },
    ],
    levels: [
      { type: 'mix', title: 'Der Merkspruch', items: ENDING_ITEMS },
      { type: 'vpn', title: 'Wie auf dem Diagnosebogen', forms: SHEET_PN },
      { type: 'vpn', title: 'Person und Numerus', words: FORM_VERBS, n: 10 },
      { type: 'vend', title: 'Endung ergänzen', forms: SHEET_END },
      { type: 'vend', title: 'Noch mehr Endungen', words: CONJ_VERBS, n: 10 },
      { type: 'vtrans', title: 'Formen übersetzen', words: FORM_VERBS, n: 10 },
      { type: 'vpred', title: 'Prädikat zum Subjekt', subjects: PRED_SUBJECTS, words: PRED_VERBS, n: 8 },
      { type: 'vpform', title: 'Formen zu ego, tū, nōs, vōs', words: CONJ_VERBS, n: 8 },
      { type: 'vnum', title: 'Numerus ändern', words: FORM_VERBS, n: 8 },
    ],
  },
  {
    id: 'stem', part: 'Grammatik: die Themen der Arbeit', img: 'img/stem.webp', title: 'Konjugationsschema', sub: 'Das Arbeitsblatt „Konjugationen“: a-, e-, i-, gemischte und konsonantische Konjugation', art: 'columnae', badge: 'Baumeister',
    learn: [
      { h: 'Das Konjugationsschema', p: 'Wie im Begleitbuch G13 und auf dem Arbeitsblatt „Konjugationen“. Präge dir die Endungen ein, die Personalendungen sind für alle Konjugationen gleich.', tables: SCHEME_VERBS },
      { h: 'Geteilt oder gedrittelt?', p: 'Eine Verbform besteht aus Stamm und Personalendung (vide-ō, rogā-mus). Manchmal erleichtert ein Aussprechvokal (in deiner Mappe: Bindevokal) die Aussprache: quaer-i-t, audi-u-nt.', bullets: ['a-Konjugation: In der 1. Person verschluckt das -ō das a: rog-ō.', 'a- und e-Konjugation: kein Aussprechvokal (roga-nt, vide-ō).', 'i- und gemischte Konjugation: nur in der 3. Person Plural ein u (audi-u-nt, capi-u-nt).', 'konsonantische Konjugation: i, in der 3. Person Plural u (quaer-i-s, quaer-u-nt), nur quaer-ō hat keinen.'] },
      { h: 'So erkennst du die Konjugation', p: 'Am Infinitiv oder spätestens an der 1. Person Singular:', conj: CONJ_ORDER },
    ],
    levels: [
      { type: 'conj', title: 'Welche Konjugation?', words: CONJ_VERBS, n: 10 },
      { type: 'vtable', title: 'Schema: rogāre, vidēre, audīre', words: ['rogare', 'videre', 'audire'] },
      { type: 'vtable', title: 'Schema: quaerere, capere', words: ['quaerere', 'capere'] },
      { type: 'vsplit', title: 'Stamm, Aussprechvokal, Endung', forms: SHEET_SPLIT },
    ],
  },
  {
    id: 'esse', part: 'Grammatik: die Themen der Arbeit', img: 'img/esse.webp', title: 'Die Formen von esse', sub: 'sum, es, est, sumus, estis, sunt', art: 'galea', badge: 'Seinsforscher',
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
    id: 'pronouns', part: 'Grammatik: die Themen der Arbeit', img: 'img/pronouns.webp', title: 'Personalpronomen', sub: 'ego, tū, nōs, vōs und eum, eam, eōs, eās', art: 'laurus', badge: 'Pronomen-Profi',
    learn: [
      { h: 'Personalpronomen der 1. und 2. Person', p: 'Im Nominativ stehen sie nur, wenn das Subjekt betont werden soll (Ego leporēs amō, quid tū amās?). Der Akkusativ (wen?) steht als Objekt.', bullets: ['ego, mē: ich, mich', 'tū, tē: du, dich', 'nōs, nōs: wir, uns', 'vōs, vōs: ihr, euch'] },
      { h: 'Die 3. Person im Akkusativ', p: 'eum, eam, eōs und eās ersetzen ein Nomen, das schon genannt wurde. Sie richten sich nach Geschlecht und Zahl dieses Nomens.', bullets: ['eum: ihn (ein Maskulinum)', 'eam: sie (ein Femininum)', 'eōs: sie (mehrere, maskulin)', 'eās: sie (mehrere, feminin)'] },
    ],
    levels: [
      { type: 'mix', title: 'Die Tabelle', items: PRON_TABLE_ITEMS },
      { type: 'vpron', title: 'Wie auf dem Diagnosebogen', forms: SHEET_PRON },
      { type: 'vpron', title: 'Welches Pronomen passt?', words: FORM_VERBS, n: 10 },
      { type: 'mix', title: 'Pronomen übersetzen', items: PRON_SENT_ITEMS },
      { type: 'mix', title: 'Nomen ersetzen', items: PRON_REPLACE_ITEMS },
      { type: 'mix', title: 'Pronomen einsetzen', items: PRON_FILL_ITEMS },
    ],
  },
  {
    id: 'direction', part: 'Grammatik: die Themen der Arbeit', img: 'img/direction.webp', title: 'Adverbiale Bestimmung der Richtung', sub: 'quō? wohin? in und ad mit dem Akkusativ', art: 'domus', badge: 'Wegweiser',
    learn: [
      { h: 'Wohin?', p: 'Nach der Richtung fragt man mit „Wohin?“. Im Lateinischen antwortet man darauf mit in oder ad und einem Substantiv im Akkusativ. Markiere sie mit einer eckigen Klammer.', bullets: ['in + Akk.: in (… hinein), Lūcius et Aulus [in hortum] currunt: Lucius und Aulus laufen [in den Garten].', 'ad + Akk.: zu (… hin), Puerī [ad leporēs] īre cupiunt: Die Jungen wollen [zu den Hasen] gehen.', 'ubi? fragt nach dem Ort (wo?), quō? nach der Richtung (wohin?).'] },
    ],
    levels: [
      { type: 'mix', title: 'Wohin?', items: DIR_ITEMS },
      { type: 'write', title: 'Übersetzen und markieren', items: DIR_WRITE },
    ],
  },
  {
    id: 'translate', part: 'Übersetzen: Teil 1 der Arbeit', img: 'img/translate.webp', title: 'Übersetzen', sub: 'Sätze und ganze Texte mit allem aus Salve bis Lektion 3', art: 'laurus', badge: 'Übersetzer',
    learn: [
      { h: 'So gehst du vor', bullets: ['Such zuerst das Prädikat und bestimme an der Personalendung, wer etwas tut.', 'Such dann das Subjekt (wer?, Nominativ) und das Objekt (wen?, Akkusativ). Achte auf Singular und Plural.', 'Ist eine Form mehrdeutig (labōrēs, officia), hilft das Prädikat: Stimmt der Numerus?', 'Ein Vokativ (Aule!, serve!) spricht jemanden an.', 'in oder ad mit Akkusativ: Wohin geht es?', 'eum, eam, eōs, eās: Welches Nomen ersetzen sie?'] },
      { h: 'Zum Üben auf Papier', p: 'Übersetze den Lektionstext 3 (Schülerbuch S. 27) und vergleiche mit dem Arbeitsblatt „Hasen in Gefahr“.' },
    ],
    levels: [
      { type: 'mix', title: 'Sätze verstehen', items: SENT_ITEMS },
      { type: 'write', title: 'Kurze Sätze', items: TRANSLATE_WRITE },
      { type: 'write', title: 'Text: Im Haus', items: [TEXTS[0]] },
      { type: 'write', title: 'Text: Auf dem Land', items: [TEXTS[1]] },
    ],
  },
];
