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
    intro: 'Der Trainer fragt alle Vokabeln aus Lektion 2 und 3 endlos ab, dazu die Verben aus Salve und Lektion 1, mal mit Antworten zum Antippen, mal zum Eintippen. Beim Eintippen brauchst du auch die mittlere Spalte wie im Buch: den Akkusativ bei Nomen, bei Verben aus Lektion 3 die 1. Person Singular und bei älteren Verben die 3. Person Singular.',
    cards: () => [...ALL_NOUNS, ...ALL_VERBS, ...ALL_WORDS],
    label: id => `${laOf(id)} <small>${deOf(id)}</small>`,
  },
  // The mock test mixes vocabulary, the grammar of the self-check sheet and translations.
  exam: { mix: { vocab2: 4, vocab3: 4, endings: 3, stem: 3, esse: 2, pronouns: 3, direction: 2, villa: 2, translate: 2 }, writes: 3, art: 'tabula' },
  // The app went live four days before the test and the learner prefers questions to reading, so every level is open.
  openLevels: true,
  intro: { title: 'Deine Latein-Arena', tip: 'Jede Welt fängt direkt mit Fragen an. Wenn du etwas nicht weißt, hilft dir der Tipp-Knopf, und unter jeder Welt kannst du alles nachlesen. Die Welten zur Grammatik folgen dem Diagnosebogen zu Lektion 3.' },
  // Same reward games as the lesson apps; the learner loves football, so the other games and trivia come from the football pack.
  // Never raise a threshold that is already live, or an unlocked game locks again.
  praise: ['Optime!', 'Bene!', 'Recte!', 'Euge!', 'Tor!', 'Volltreffer!', 'Stark!', 'Genau so!'],
  trivia: FOOTBALL,
  games: [
    { id: 'scorer', stars: 3, name: 'Vokabel-Torjäger', desc: 'Schieß in das Tor mit der richtigen Übersetzung. 10 Schüsse, ganz ohne Ticket.' },
    { id: 'legion', stars: 5 }, { id: 'jet', stars: 10 }, { id: 'penalty', stars: 12 }, { id: 'proquiz', stars: 16 }, { id: 'kickups', stars: 20 },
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
