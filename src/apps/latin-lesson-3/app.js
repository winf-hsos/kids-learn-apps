// App config: wires the lesson 3 Latin content into the shared engine (see src/core/engine.js).

Object.assign(TYPE_ICON, {
  vmc: TYPE_ICON.mc, vmatch: TYPE_ICON.match, vswipe: TYPE_ICON.swipe, vwho: TYPE_ICON.mc,
  vacc: TYPE_ICON.write, vnom: TYPE_ICON.write, vtest: TYPE_ICON.write, vfirst: TYPE_ICON.write,
  vbuild: TYPE_ICON.write, vtable: TYPE_ICON.write, vtrans: TYPE_ICON.write, conj: TYPE_ICON.sort,
});

const APP = {
  topics: TOPICS,
  art: key => ART[key] || '',
  heroArt: () => ART.galea,
  heroImg: 'img/hero.webp',
  learnExtras: latinLearnExtras,
  quizTypes: LATIN_QUIZ_TYPES,
  levelTypes: { vmatch: vocabMatchLevel },
  trainer: {
    title: 'Vokabeltrainer', unit: 'Vokabeln', unitOne: 'Vokabel', item: trainerItem,
    intro: 'Der Trainer fragt die Vokabeln von equus bis adiuvare endlos ab, mal mit Antworten zum Antippen, mal zum Eintippen. Beim Eintippen brauchst du wie im Test auch die mittlere Spalte: den Akkusativ bei Nomen und die 1. Person Singular bei Verben.',
    cards: () => [...NOUN_IDS, ...L3_VERBS, ...WORD_IDS],
    label: id => `${laOf(id)} <small>${deOf(id)}</small>`,
  },
  // The mock test asks the vocabulary with the middle column, conjugation classes,
  // single forms and translations of forms, as in the homework.
  exam: { mix: { nouns: 5, verbs: 5, words: 4, conj: 3, present: 3, translate: 5 }, types: ['vtest', 'conj', 'vbuild', 'vtrans'], writes: 0, art: 'tabula' },
  // The app went live the day before the test, so every level is open from the start.
  openLevels: true,
  intro: { title: 'Deine Latein-Arena', tip: 'Jede Welt fängt direkt mit Fragen an. Wenn du ein Wort noch nicht kennst, hilft dir der Tipp-Knopf, und unter jeder Welt kannst du alles nachlesen.' },
  // A Roman runner opens the reward games; the learner loves football, so the other games and trivia come from the football pack.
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
