// App config: wires the content for the class test on lessons 2 and 3 into the shared engine
// (see src/core/engine.js); the Latin quiz types come from the core module src/core/modules/latin.js.

const APP = {
  topics: TOPICS,
  art: key => ART[key] || '',
  heroArt: () => ART.galea,
  heroImg: 'img/hero.webp',
  learnExtras: latinLearnExtras,
  quizTypes: LATIN_QUIZ_TYPES,
  levelTypes: { vmatch: vocabMatchLevel },
  trainer: {
    title: 'Vokabeltrainer', unit: 'Vokabeln', unitOne: 'Vokabel', item: latinTrainerItem({ nouns: ALL_NOUNS, verbs: ALL_VERBS, words: ALL_WORDS }),
    intro: 'Der Trainer fragt alle Vokabeln von Salve bis Lektion 3 endlos ab, mal mit Antworten zum Antippen, mal zum Eintippen. Beim Eintippen brauchst du auch die mittlere Spalte wie im Buch: bei Nomen aus Salve und Lektion 1 das Geschlecht, sonst den Akkusativ, bei Verben aus Lektion 3 die 1. Person Singular und bei älteren Verben die 3. Person Singular.',
    cards: () => [...ALL_NOUNS, ...ALL_VERBS, ...ALL_WORDS],
    label: id => `${laOf(id)} <small>${deOf(id)}</small>`,
  },
  // The mock test is built like the real one: part 1 is a Latin text to translate, part 2 the
  // grammar tasks in the order of the teacher's practice sheet (about 2:1 in points).
  exam: {
    art: 'tabula',
    parts: [
      { title: 'Teil 1: Übersetzung', intro: 'Übersetze den lateinischen Text ins Deutsche, am besten auf Papier. Danach vergleichst du Satz für Satz mit der Musterlösung.' },
      { title: 'Teil 2: Aufgaben', intro: 'Aufgaben zur Grammatik, in der Reihenfolge der Übungsarbeit: Formen bestimmen, Prädikate, Numerus, Pronomen, Endungen und zum Schluss Vokativ, esse und Richtung.' },
    ],
    writeItems: () => shuffle(TEXTS).slice(0, 1),
    seq: [
      { world: 'nouns', types: ['nform'], n: 2 }, { world: 'nouns', types: ['ndecl'], n: 1 },
      { world: 'endings', types: ['vpred'], n: 2 },
      { world: 'nouns', types: ['nnum'], n: 1 }, { world: 'endings', types: ['vnum'], n: 1 },
      { world: 'pronouns', levels: [0], n: 2 },
      { world: 'endings', types: ['vend'], n: 2 },
      { world: 'endings', types: ['vpform'], n: 2 },
      { world: 'pronouns', levels: [5], n: 2 },
      { world: 'endings', levels: [0], n: 1 },
      { world: 'vocative', types: ['nvoc'], n: 1 }, { world: 'esse', levels: [0], n: 1 }, { world: 'direction', levels: [0], n: 1 },
    ],
  },
  // The teacher's topic list from her mail, rated from the stars of the worlds that train each topic.
  checklist: {
    title: 'Das kommt in der Arbeit dran',
    intro: 'Das ist die Liste deiner Lehrerin. Tipp auf eine Zeile, dann kommst du direkt zur passenden Welt.',
    items: [
      { text: 'Vokabeln Salve, Lektion 1, 2 und 3 mit der mittleren Spalte', worlds: ['vocab1', 'vocab2', 'vocab3'] },
      { text: 'Nominativ und Akkusativ Plural, Substantive im Neutrum', src: 'Arbeitsblatt „Deklinationen“', worlds: ['nouns'] },
      { text: 'Vokativ', worlds: ['vocative'] },
      { text: 'Verben in der 1. und 2. Person: Personalendungen und Konjugationsschema', src: 'Arbeitsblatt „Konjugationen“', worlds: ['endings', 'stem'] },
      { text: 'esse', worlds: ['esse'] },
      { text: 'Personalpronomen', worlds: ['pronouns'] },
      { text: 'Adverbiale Bestimmung: Richtungsangabe', worlds: ['direction'] },
      { text: 'Einen lateinischen Text übersetzen', src: 'Teil 1 der Arbeit', worlds: ['translate'] },
    ],
  },
  // The app went live four days before the test and the learner prefers questions to reading, so every level is open.
  openLevels: true,
  intro: { title: 'Deine Latein-Arena', tip: 'Jede Welt fängt direkt mit Fragen an. Wenn du etwas nicht weißt, hilft dir der Tipp-Knopf, und unter jeder Welt kannst du alles nachlesen. Die Welten folgen der Themenliste deiner Lehrerin, und auf der Startseite siehst du, wie weit du bei jedem Thema schon bist.' },
  // Same reward games as the lesson apps; the learner loves football, so the other games and trivia come from the football pack.
  // Never raise a threshold that is already live, or an unlocked game locks again.
  praise: ['Optime!', 'Bene!', 'Recte!', 'Euge!', 'Tor!', 'Volltreffer!', 'Stark!', 'Genau so!'],
  trivia: FOOTBALL,
  games: [
    { id: 'scorer', stars: 3, name: 'Vokabel-Torjäger', desc: 'Schieß in das Tor mit der richtigen Übersetzung. 10 Schüsse, ganz ohne Ticket.' },
    { id: 'legion', stars: 5 }, { id: 'jet', stars: 10 }, { id: 'memory', stars: 10 }, { id: 'penalty', stars: 12 }, { id: 'vector', stars: 14 }, { id: 'proquiz', stars: 16 }, { id: 'kickups', stars: 20 },
    { id: 'keeper', stars: 26 }, { id: 'slalom', stars: 32 }, { id: 'blitz', stars: 40 },
  ],
  ranks: [
    { xp: 0, name: 'Rekrut' },
    { xp: 150, name: 'Legionär' },
    { xp: 400, name: 'Zenturio' },
    { xp: 800, name: 'Tribun' },
    { xp: 1300, name: 'Senator' },
    { xp: 2000, name: 'Konsul' },
    { xp: 3000, name: 'Imperator' },
  ],
};
