// App config: wires the word class, tense and spelling content into the shared engine (see src/core/engine.js).

TYPE_ICON.gen = `<svg viewBox="0 0 24 24"><path d="M4 7h11M4 12h8M4 17h11M18 9l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
TYPE_ICON.tap = TYPE_ICON.tap || TYPE_ICON.mc;

// Small drawings for the exam card and the fallback world art: an open exercise book with a red correction pen.
const ART = {
  book: `<svg viewBox="0 0 100 100"><path d="M10 24c14-6 28-6 40 4v58c-12-10-26-10-40-4z" fill="#FFFDF5" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><path d="M90 24c-14-6-28-6-40 4v58c12-10 26-10 40-4z" fill="#FFFDF5" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 40h24M18 52h24M18 64h18M58 40h24M58 52h20" stroke="#2D5BA8" stroke-width="3" stroke-linecap="round"/><path d="M58 64h24" stroke="#FFD43B" stroke-width="7" stroke-linecap="round" opacity=".8"/></svg>`,
  pen: `<svg viewBox="0 0 100 100"><path d="M22 78l8-22 44-44 14 14-44 44z" fill="#D8343B" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><path d="M30 56l14 14M22 78l8-22" stroke="currentColor" stroke-width="3.5"/><path d="M18 86h40" stroke="#D8343B" stroke-width="4" stroke-linecap="round"/></svg>`,
  clock: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="#FFFDF5" stroke="currentColor" stroke-width="4"/><path d="M50 50V28M50 50l16 10" stroke="#D8343B" stroke-width="5" stroke-linecap="round"/><path d="M8 88h84" stroke="#2D5BA8" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="currentColor"/></svg>`,
};

const APP = {
  topics: TOPICS,
  art: key => ART[key] || ART.book,
  heroArt: () => ART.book,
  heroImg: 'img/hero.webp',
  xpIcon: ART.pen,
  // "Markiere …" tasks from the workbook: tap the words in the sentence.
  boardKinds: TAP_BOARD,
  // Generated levels (verb forms, word classes, comparison, capitals): new tasks every round and in the mistake box.
  quizTypes: { gen: GEN_QUIZ },
  // Mock test: questions from every world, weighted like the topic list.
  exam: { mix: { overview: 2, nouns: 2, adjectives: 2, pronouns: 3, prepositions: 2, conjunctions: 3, adverbs: 2, verbs: 2, tenses: 3, tenseuse: 2, nominal: 2, spelling: 1 }, writes: 0, art: 'pen' },
  // The learner prefers questions to reading and the test is close, so every level is open.
  openLevels: true,
  intro: { title: 'Deutsch-Werkstatt', tip: 'Jede Welt fängt direkt mit Fragen an, alle Level sind offen. Der Tipp-Knopf hilft, und unter jeder Welt kannst du alles nachlesen. Besonders wichtig: nebenordnende und unterordnende Konjunktionen, Relativpronomen und die Bildung der Zeitformen.' },
  // The learner loves football, so the praise, the reward games and the trivia lean that way.
  // Never raise a threshold that is already live, or an unlocked game locks again.
  praise: ['Richtig!', 'Volltreffer!', 'Stark!', 'Tor!', 'Genau so!', 'Top!', 'Traumpass!', 'Sauber!', 'Wie ein Profi!'],
  trivia: FOOTBALL,
  games: [
    { id: 'scorer', stars: 3, name: 'Grammatik-Torjäger', desc: 'Schieß in das Tor mit der richtigen Antwort. 10 Schüsse, ganz ohne Ticket.' },
    { id: 'runner', stars: 5 }, { id: 'jet', stars: 10 }, { id: 'memory', stars: 10 }, { id: 'penalty', stars: 12 }, { id: 'vector', stars: 14 }, { id: 'proquiz', stars: 16 }, { id: 'kickups', stars: 20 },
    { id: 'keeper', stars: 26 }, { id: 'slalom', stars: 32 }, { id: 'blitz', stars: 40 },
  ],
  ranks: [
    { xp: 0, name: 'Wortsucher' },
    { xp: 150, name: 'Satzbauer' },
    { xp: 400, name: 'Wortarten-Kenner' },
    { xp: 800, name: 'Grammatik-Fan' },
    { xp: 1300, name: 'Zeitreisender' },
    { xp: 2000, name: 'Sprachprofi' },
    { xp: 3000, name: 'Deutsch-Meister' },
  ],
};
