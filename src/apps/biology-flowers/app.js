// App config: wires the flowering-plants content into the shared engine (see src/core/engine.js).

const APP = {
  topics: TOPICS,
  art: key => ART[key] || '',
  heroArt: () => ART.flower,
  heroImg: 'img/hero.webp',
  xpIcon: ART.flower,
  // Learn cards may carry a figure (the numbered flower) for reading up.
  learnExtras: c => c.fig ? { top: `<div class="figure flowerfig">${c.fig}</div>` } : {},
  // Mock test: questions from every world plus write tasks as in the real test.
  exam: { mix: { structure: 4, function: 4, pollination: 5, reproduction: 3, fruits: 5, leaves: 3 }, writes: 3, art: 'pencil' },
  // The app went live two days before the test and the learner prefers questions to reading, so every level is open.
  openLevels: true,
  intro: { title: 'Deine Blütenwerkstatt', tip: 'Jede Welt fängt direkt mit Fragen an. Wenn du etwas nicht weißt, hilft dir der Tipp-Knopf, und unter jeder Welt kannst du alles nachlesen.' },
  // The learner loves football, so the praise, the reward games and the trivia lean that way.
  // Never raise a threshold that is already live, or an unlocked game locks again.
  praise: ['Richtig!', 'Volltreffer!', 'Stark!', 'Tor!', 'Genau so!', 'Top!', 'Traumpass!', 'Sauber!', 'Wie ein Profi!'],
  trivia: FOOTBALL,
  games: [
    { id: 'scorer', stars: 3 }, { id: 'runner', stars: 5 }, { id: 'jet', stars: 10 }, { id: 'memory', stars: 10 }, { id: 'penalty', stars: 12 }, { id: 'vector', stars: 14 }, { id: 'proquiz', stars: 16 }, { id: 'kickups', stars: 20 },
    { id: 'keeper', stars: 26 }, { id: 'slalom', stars: 32 }, { id: 'blitz', stars: 40 },
  ],
  ranks: [
    { xp: 0, name: 'Samenkorn' },
    { xp: 150, name: 'Keimling' },
    { xp: 400, name: 'Knospe' },
    { xp: 800, name: 'Blütenkenner' },
    { xp: 1300, name: 'Bienenflüsterer' },
    { xp: 2000, name: 'Fruchtexperte' },
    { xp: 3000, name: 'Botanik-Professor' },
  ],
};
