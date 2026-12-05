// App config: wires the angle and triangle drawings, the fraction board and the worlds into the shared engine
// (see src/core/engine.js).

TYPE_ICON.gen = `<svg viewBox="0 0 24 24"><path d="M4 19h16L4 5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 19a5 5 0 0 0-2-4" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`;
TYPE_ICON.frac = `<svg viewBox="0 0 24 24"><path d="M12 3v6M12 15v6M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;

// Small drawings for the exam card and the fallback world art.
const ART = {
  angle: angleSvg(50, 10, { label: 'α' }),
  triangle: triangleSvg(60, 60, { ticks: sideTicks(60, 60) }),
  fraction: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="var(--card)" stroke="currentColor" stroke-width="4"/><path d="M50 50V12A38 38 0 0 1 88 50z" fill="#FFC53D" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M50 50H12" stroke="currentColor" stroke-width="4"/></svg>`,
  ruler: `<svg viewBox="0 0 100 100"><path d="M12 80h76L12 20z" fill="var(--card)" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M30 80a18 18 0 0 0-6-13" fill="none" stroke="#FF6B3D" stroke-width="5"/><path d="M24 80v-6M36 80v-6M48 80v-6M60 80v-6M72 80v-6" stroke="currentColor" stroke-width="3"/></svg>`,
};

const APP = {
  topics: TOPICS,
  art: key => ART[key] || ART.angle,
  heroArt: () => ART.ruler,
  heroImg: 'img/hero.webp',
  // Learn cards may show a drawing (angle, protractor, triangle, crossing) above their text.
  learnExtras: (c, mode) => c.fig && mode === 'card' ? { top: `<div class="figure ${c.figClass || ''}">${c.fig}</div>` } : {},
  // Fraction answers are typed into a whole/numerator/denominator board with a strict judge.
  boardKinds: FRAC_BOARD,
  // Generated levels: new numbers and drawings every round and in the mistake box.
  quizTypes: { gen: GEN_QUIZ },
  // Mock test weighted like the topic list; 3.4 ("falls dran") only a little.
  exam: { mix: EXAM_MIX, writes: 0, art: 'ruler' },
  // The learner prefers questions to reading and the test is close, so every level is open.
  openLevels: true,
  intro: { title: 'Mathe-Trainingslager', tip: 'Jede Welt fängt direkt mit Aufgaben an, alle Level sind offen. Der Tipp-Knopf hilft, und unter jeder Welt kannst du alles nachlesen. Brüche tippst du oben in den Zähler und unten in den Nenner, eine gemischte Zahl bekommt ihre Ganzen ins linke Kästchen.' },
  // The learner loves football, so the praise, the reward games and the trivia lean that way.
  // Never raise a threshold that is already live, or an unlocked game locks again.
  praise: ['Richtig!', 'Volltreffer!', 'Stark!', 'Tor!', 'Genau so!', 'Top!', 'Traumpass!', 'Sauber!', 'Wie ein Profi!'],
  trivia: FOOTBALL,
  games: [
    { id: 'scorer', stars: 3, name: 'Mathe-Torjäger', desc: 'Schieß in das Tor mit der richtigen Antwort. 10 Schüsse, ganz ohne Ticket.' },
    { id: 'runner', stars: 5 }, { id: 'jet', stars: 10 }, { id: 'memory', stars: 10 }, { id: 'penalty', stars: 12 }, { id: 'vector', stars: 14 }, { id: 'proquiz', stars: 16 }, { id: 'kickups', stars: 20 },
    { id: 'keeper', stars: 26 }, { id: 'slalom', stars: 32 }, { id: 'blitz', stars: 40 },
  ],
  ranks: [
    { xp: 0, name: 'Winkelanfänger' },
    { xp: 150, name: 'Geodreieck-Profi' },
    { xp: 400, name: 'Dreiecksexperte' },
    { xp: 800, name: 'Bruchrechner' },
    { xp: 1300, name: 'Hauptnenner-Jäger' },
    { xp: 2000, name: 'Mathe-Stratege' },
    { xp: 3000, name: 'Mathe-Meister' },
  ],
};
