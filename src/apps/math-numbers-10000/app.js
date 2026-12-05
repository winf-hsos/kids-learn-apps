// App config: wires the generated math tasks, the drawings and the six worlds into the shared engine (see src/core/engine.js).

TYPE_ICON.gen = `<svg viewBox="0 0 24 24"><path d="M7 4v6M4 7h6M14 7h6M4 15l6 6M10 15l-6 6M14 16h6M14 20h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

const APP = {
  topics: TOPICS,
  art: key => SOLID_ART[key] || NET_ART[key] ? solidSvg(key) : key === 'clock' ? clockFace(10, 10) : '',
  entity: key => SOLIDS[key] ? { name: SOLIDS[key][0], info: SOLIDS[key][1] } : null,
  heroArt: () => solidSvg('cube'),
  heroImg: 'img/hero.webp',
  // Learn cards may show a drawing (place value chart, number line, clock, column sum) above their text.
  learnExtras: (c, mode) => c.fig && mode === 'card' ? { top: `<div class="figure ${c.figClass || ''}">${c.fig}</div>` } : {},
  // Generated levels: every round and every task in the mistake box gets new numbers of the same kind.
  quizTypes: { gen: GEN_QUIZ },
  exam: { mix: { numbers: 4, line: 4, compare: 4, calc: 4, time: 4, solids: 3 }, writes: 0, art: 'cube' },
  // All levels are open from the start, so the learner can jump to any topic before the test.
  openLevels: true,
  intro: { title: 'Mathe: Zahlen bis 10 000', tip: 'Alle Level sind offen. Besonders wichtig sind die Zeichen &lt; und &gt; in der Welt „Vergleichen und ordnen“, Vorgänger und Nachfolger, Nachbarzahlen und das Rechnen mit Uhrzeiten über die volle Stunde.' },
  // The learner loves football, so the reward games and trivia come from the football pack.
  praise: ['Super!', 'Tor!', 'Richtig!', 'Klasse!', 'Stark!', 'Volltreffer!', 'Genau!', 'Spitze!'],
  trivia: FOOTBALL,
  games: [
    { id: 'scorer', stars: 3, name: 'Mathe-Torjäger', desc: 'Schieß in das Tor mit der richtigen Antwort. 10 Schüsse, ganz ohne Ticket.' },
    { id: 'penalty', stars: 5 }, { id: 'kickups', stars: 10 }, { id: 'jet', stars: 10 }, { id: 'memory', stars: 10 }, { id: 'vector', stars: 14 }, { id: 'keeper', stars: 16 },
    { id: 'proquiz', stars: 22 }, { id: 'slalom', stars: 28 }, { id: 'blitz', stars: 35 },
  ],
  ranks: [
    { xp: 0, name: 'Einwechselspieler' },
    { xp: 150, name: 'Rechenkicker' },
    { xp: 400, name: 'Zahlenstürmer' },
    { xp: 800, name: 'Stellenwert-Profi' },
    { xp: 1300, name: 'Spielmacher' },
    { xp: 2000, name: 'Mathe-Kapitän' },
    { xp: 2900, name: 'Mathe-Weltmeister' },
  ],
};
