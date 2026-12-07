// App config: wires the content for the class test on Unit 2 "London" into the shared engine
// (see src/core/engine.js); the vocabulary quiz types come from the core module src/core/modules/vocab.js.

Object.assign(TYPE_ICON, {
  emc: TYPE_ICON.mc, dmc: TYPE_ICON.mc, gap: TYPE_ICON.mc, ematch: TYPE_ICON.match,
  dtype: TYPE_ICON.write, etype: TYPE_ICON.write, past: TYPE_ICON.write, spell: TYPE_ICON.swipe,
});

const APP = {
  topics: TOPICS,
  art: key => ART[key] || '',
  heroArt: () => ART.bus,
  heroImg: 'img/hero.webp',
  learnExtras: vocabLearnExtras,
  quizTypes: VOCAB_QUIZ_TYPES,
  levelTypes: { ematch: vocabMatchLevel },
  // The mock test follows the teacher's practice sheet: a text with "Who thinks this?", then
  // going to with a verb box, the right tense and a little vocabulary, and a text to write at the end.
  exam: {
    art: 'trophy',
    writesLast: true,
    parts: [
      { title: 'Teil 1: Reading und Grammar', intro: 'Erst ein Text mit „Who thinks this?“ und Fragen, dann going to, die richtige Zeit und ein paar Vokabeln. Jede Aufgabe gibt einen Punkt.' },
      { title: 'Teil 2: Writing', intro: 'Schreib über einen besonderen Ort in Osnabrück, am besten erst kurze Notizen zu den vier Fragen. Danach hakst du ab, was in deinem Text vorkommt.' },
    ],
    writeItems: () => shuffle(PLACE_TASKS).slice(0, 1),
    seq: [
      { world: 'reading', levels: [3], n: 5 },
      { world: 'goingto', levels: [2], n: 4 }, { world: 'negative', levels: [0], n: 2 }, { world: 'goingto', levels: [5], n: 1 },
      { world: 'negative', levels: [4], n: 2 }, { world: 'tenses', levels: [1], n: 3 },
      { world: 'checkin', types: ['dtype'], n: 3 }, { world: 'station1', types: ['dtype'], n: 3 }, { world: 'wordbox', types: ['dtype'], n: 2 },
    ],
  },
  // The teacher's list from the bottom of the practice sheet, rated from the stars of the worlds that train each point.
  checklist: {
    title: 'Das kommt in der Arbeit dran',
    intro: 'Das ist die Liste deiner Lehrerin von der Übungsarbeit. Tipp auf eine Zeile, dann kommst du direkt zur passenden Welt.',
    items: [
      { text: 'Vokabeln S. 225–226', src: 'Check-in und Station 1', worlds: ['checkin', 'station1'] },
      { text: 'Die Textbox auf S. 227', src: 'Transport and tourism', worlds: ['wordbox'] },
      { text: 'Die Texte S. 37 und S. 39', src: 'Ein Samstag in London, ein Rollstuhltag', worlds: ['reading'] },
      { text: 'Aufgaben S. 37 und 38', src: 'Sehenswürdigkeiten, Verkehrsmittel und Tube', worlds: ['sights'] },
      { text: 'Aufgaben S. 40 und 41', src: 'going to future, auch Fragen', worlds: ['goingto', 'negative'] },
      { text: 'Workbook S. 20 Nr. 4 und S. 21 Nr. 6', src: 'Sätze, Fragen und Verneinung mit going to', worlds: ['goingto', 'negative'] },
      { text: 'Workbook S. 22 Nr. 7 und 8', src: 'I’m going to change, die richtige Zeit', worlds: ['negative', 'tenses'] },
      { text: 'Übungsarbeit: Reading, Grammar, Writing', src: 'English practice, 6b', worlds: ['reading', 'goingto', 'writing'] },
    ],
  },
  // The app went live three days before the test and the learner prefers questions to reading, so every level is open.
  openLevels: true,
  intro: { title: 'Deine London-Arena', tip: 'Jede Welt fängt direkt mit Fragen an. Wenn du etwas nicht weißt, hilft dir der Tipp-Knopf, und unter jeder Welt kannst du alles kurz nachlesen. Die Liste deiner Lehrerin auf der Startseite zeigt dir, wie weit du schon bist.' },
  // Same reward games as the other apps; the learner loves football, so the other games and trivia come from the football pack.
  // Never raise a threshold that is already live, or an unlocked game locks again.
  praise: ['Great!', 'Well done!', 'Brilliant!', 'Spot on!', 'Tor!', 'Volltreffer!', 'Lovely!', 'Top!'],
  trivia: FOOTBALL,
  games: [
    { id: 'scorer', stars: 3, name: 'London-Torjäger', desc: 'Schieß in das Tor mit der richtigen Antwort. 10 Schüsse mit Fragen aus allen Welten, ganz ohne Ticket.' },
    { id: 'legion', stars: 5 }, { id: 'jet', stars: 10 }, { id: 'memory', stars: 10 }, { id: 'penalty', stars: 12 }, { id: 'vector', stars: 14 }, { id: 'proquiz', stars: 16 }, { id: 'kickups', stars: 20 },
    { id: 'keeper', stars: 26 }, { id: 'slalom', stars: 32 }, { id: 'blitz', stars: 40 },
  ],
  ranks: [
    { xp: 0, name: 'Tourist' },
    { xp: 150, name: 'Tube Rider' },
    { xp: 400, name: 'Bus Driver' },
    { xp: 800, name: 'Tour Guide' },
    { xp: 1300, name: 'Beefeater' },
    { xp: 2000, name: 'Royal Guard' },
    { xp: 3000, name: 'Lord Mayor' },
  ],
};
