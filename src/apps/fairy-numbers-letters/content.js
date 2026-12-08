// Content of the fairy land: numbers up to 10, adding, capital letters with their first
// sounds and patterns, for a child in Kita who cannot read yet. Everything the child needs
// to know is said by the fairy; VOICE holds every phrase (recorded by tools/tts.py).

const NUM = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const Num = NUM.map(w => w[0].toUpperCase() + w.slice(1));

// Things to count, with the plural the fairy uses.
const OBJECTS = {
  unicorn: { e: '🦄', many: 'Einhörner' },
  star: { e: '⭐', many: 'Sterne' },
  butterfly: { e: '🦋', many: 'Schmetterlinge' },
  flower: { e: '🌸', many: 'Blumen' },
  strawberry: { e: '🍓', many: 'Erdbeeren' },
  mushroom: { e: '🍄', many: 'Pilze' },
  heart: { e: '💗', many: 'Herzen' },
  ladybug: { e: '🐞', many: 'Marienkäfer' },
};

// Capital letters with the name the fairy says and words that start with their sound.
// C, Q, X and Y have no word a small child knows that starts with their sound; they are
// only met, found and traced.
const LETTERS = {
  A: { name: 'A', words: [['apfel', '🍎', 'Apfel'], ['affe', '🐒', 'Affe'], ['ananas', '🍍', 'Ananas']] },
  B: { name: 'Be', words: [['banane', '🍌', 'Banane'], ['baer', '🐻', 'Bär'], ['biene', '🐝', 'Biene']] },
  C: { name: 'Ze', words: [] },
  D: { name: 'De', words: [['dino', '🦕', 'Dino'], ['delfin', '🐬', 'Delfin'], ['drache', '🐉', 'Drache']] },
  E: { name: 'E', words: [['elefant', '🐘', 'Elefant'], ['ente', '🦆', 'Ente'], ['erdbeere', '🍓', 'Erdbeere']] },
  F: { name: 'Eff', words: [['fisch', '🐟', 'Fisch'], ['frosch', '🐸', 'Frosch'], ['fee', '🧚', 'Fee']] },
  G: { name: 'Ge', words: [['giraffe', '🦒', 'Giraffe'], ['geschenk', '🎁', 'Geschenk'], ['gurke', '🥒', 'Gurke']] },
  H: { name: 'Ha', words: [['hund', '🐶', 'Hund'], ['haus', '🏠', 'Haus'], ['hase', '🐰', 'Hase']] },
  I: { name: 'I', words: [['igel', '🦔', 'Igel'], ['insel', '🏝️', 'Insel']] },
  J: { name: 'Jott', words: [['jacke', '🧥', 'Jacke'], ['jojo', '🪀', 'Jo-Jo']] },
  K: { name: 'Ka', words: [['katze', '🐱', 'Katze'], ['krone', '👑', 'Krone'], ['kuchen', '🍰', 'Kuchen']] },
  L: { name: 'Ell', words: [['loewe', '🦁', 'Löwe'], ['loeffel', '🥄', 'Löffel'], ['luftballon', '🎈', 'Luftballon']] },
  M: { name: 'Emm', words: [['mond', '🌙', 'Mond'], ['maus', '🐭', 'Maus'], ['moehre', '🥕', 'Möhre']] },
  N: { name: 'Enn', words: [['nase', '👃', 'Nase'], ['nashorn', '🦏', 'Nashorn'], ['nudeln', '🍝', 'Nudeln']] },
  O: { name: 'O', words: [['ohr', '👂', 'Ohr'], ['oktopus', '🐙', 'Oktopus'], ['orange', '🍊', 'Orange']] },
  P: { name: 'Pe', words: [['pilz', '🍄', 'Pilz'], ['pinguin', '🐧', 'Pinguin'], ['pizza', '🍕', 'Pizza']] },
  Q: { name: 'Ku', words: [] },
  R: { name: 'Err', words: [['rakete', '🚀', 'Rakete'], ['regenbogen', '🌈', 'Regenbogen'], ['rose', '🌹', 'Rose']] },
  S: { name: 'Ess', words: [['sonne', '☀️', 'Sonne'], ['socke', '🧦', 'Socke'], ['sofa', '🛋️', 'Sofa']] },
  T: { name: 'Te', words: [['tiger', '🐯', 'Tiger'], ['tomate', '🍅', 'Tomate'], ['teddy', '🧸', 'Teddy']] },
  U: { name: 'U', words: [['uhr', '⏰', 'Uhr'], ['ufo', '🛸', 'Ufo']] },
  V: { name: 'Fau', words: [['vogel', '🐦', 'Vogel'], ['vulkan', '🌋', 'Vulkan']] },
  W: { name: 'We', words: [['wal', '🐳', 'Wal'], ['wolke', '☁️', 'Wolke'], ['wuerfel', '🎲', 'Würfel']] },
  X: { name: 'Ix', words: [] },
  Y: { name: 'Üpsilon', words: [] },
  Z: { name: 'Zett', words: [['zebra', '🦓', 'Zebra'], ['zitrone', '🍋', 'Zitrone'], ['zug', '🚂', 'Zug']] },
};
Object.values(LETTERS).forEach(L => { L.words = L.words.map(([id, e, word]) => ({ id, e, word })); });
// Letters whose first sounds are alike; they are never wrong answers for each other.
const SAME_SOUND = { F: ['V'], V: ['F'], K: ['C', 'Q'], C: ['K', 'Z'], Z: ['C'] };

// The letters in the order of the groups, most common sounds first.
const LETTER_GROUPS = [['M', 'A', 'L', 'O'], ['E', 'S', 'I', 'R'], ['U', 'T', 'N', 'F'], ['H', 'D', 'B', 'K'], ['P', 'W', 'Z', 'G'], ['J', 'V', 'C', 'Q', 'X', 'Y']];

const STICKERS = [
  ['unicorn-baby', 'Ein kleines Einhorn!'], ['unicorn-rainbow', 'Ein Einhorn mit Regenbogen!'], ['unicorn-cloud', 'Ein Einhorn, das auf einer Wolke schläft!'],
  ['unicorn-wings', 'Ein fliegendes Einhorn!'], ['unicorn-cake', 'Ein Einhorn-Törtchen!'], ['unicorn-star', 'Ein Einhorn mit einem Stern!'],
  ['fairy-flower', 'Eine Fee auf einer Blume!'], ['fairy-wand', 'Eine Fee mit Zauberstab!'], ['fairy-moon', 'Eine Fee auf dem Mond!'],
  ['fairy-dance', 'Eine Fee tanzt mit einem Marienkäfer!'], ['mushroom-house', 'Ein Pilzhaus!'], ['magic-wand', 'Ein Zauberstab!'],
  ['crown', 'Eine Krone!'], ['castle', 'Ein Schloss!'], ['rainbow', 'Ein Regenbogen!'], ['star', 'Ein lachender Stern!'],
  ['heart-balloon', 'Ein Herz-Luftballon!'], ['butterfly', 'Ein Schmetterling!'], ['ladybug', 'Ein Marienkäfer!'],
  ['hedgehog', 'Ein Igel mit einer Blume!'], ['bunny', 'Ein Hase mit einer Möhre!'], ['kitten', 'Ein Zauber-Kätzchen!'],
  ['dragon', 'Ein kleiner Drache!'], ['owl', 'Eine Eule!'], ['strawberry', 'Eine Erdbeere!'], ['ice-cream', 'Ein Eis!'],
  ['snail', 'Eine Regenbogen-Schnecke!'], ['fox', 'Ein kleiner Fuchs!'], ['mermaid', 'Eine kleine Meerjungfrau!'], ['teddy', 'Ein Teddy!'],
].map(([id, text]) => ({ id, img: `img/stickers/${id}.webp`, say: 'st-' + id, text }));

const SCENES = [
  { id: 'forest', img: 'img/scene-forest.webp', say: 'scene-forest' },
  { id: 'meadow', img: 'img/scene-meadow.webp', say: 'scene-meadow' },
  { id: 'castle', img: 'img/scene-castle.webp', say: 'scene-castle' },
];

// ---------------------------------------------------------------------------
// Worlds and levels. Positions never change once published (progress is keyed on them).
// ---------------------------------------------------------------------------
const em = e => `<span class="kemoji">${e}</span>`;
const TOPICS = [
  {
    id: 'numbers', title: 'Zahlen', img: 'img/numbers.webp', glyph: '1 2 3', say: 'w-numbers', color: '#7A4FD6',
    levels: [
      { title: 'Zählen bis 5', group: '1 2 3 4 5', icon: em('🦄'), kind: 'count', min: 1, max: 5 },
      { title: 'Zahlen finden bis 5', group: '1 2 3 4 5', icon: em('👀'), kind: 'find', min: 1, max: 5 },
      { title: 'Zahl und Menge bis 5', group: '1 2 3 4 5', icon: em('⭐'), kind: 'amount', min: 1, max: 5 },
      { title: 'Zahlen 1 bis 5 nachspuren', group: '1 2 3 4 5', icon: em('☝️'), kind: 'trace', glyphs: ['1', '2', '3', '4', '5'], n: 5, ordered: true },
      { title: 'Zählen bis 10', group: '6 7 8 9 10', icon: em('🦋'), kind: 'count', min: 4, max: 10 },
      { title: 'Zahlen finden bis 10', group: '6 7 8 9 10', icon: em('👀'), kind: 'find', min: 0, max: 10 },
      { title: 'Zahl und Menge bis 10', group: '6 7 8 9 10', icon: em('⭐'), kind: 'amount', min: 4, max: 10 },
      { title: 'Zahlen 6 bis 9 und 0 nachspuren', group: '6 7 8 9 10', icon: em('☝️'), kind: 'trace', glyphs: ['6', '7', '8', '9', '0'], n: 5, ordered: true },
      { title: 'Was kommt danach?', group: '1 → 10', icon: em('➡️'), kind: 'next', min: 1, max: 10 },
      { title: 'Punkte verbinden bis 6', group: '1 → 10', icon: em('✨'), kind: 'connect', min: 3, max: 6, n: 3 },
      { title: 'Punkte verbinden bis 10', group: '1 → 10', icon: em('🌟'), kind: 'connect', min: 7, max: 10, n: 3 },
    ],
  },
  {
    id: 'plus', title: 'Zusammenzählen', img: 'img/plus.webp', glyph: '1 + 1', say: 'w-plus', color: '#D9488A',
    levels: [
      { title: 'Zwei Gruppen bis 5', group: '+ … 5', icon: em('🍓'), kind: 'sum', mode: 'groups', min: 2, max: 5 },
      { title: 'Dazukommen bis 5', group: '+ … 5', icon: em('🧺'), kind: 'sum', mode: 'join', min: 2, max: 5 },
      { title: 'Plus-Aufgaben bis 5', group: '+ … 5', icon: em('➕'), kind: 'sum', mode: 'plus', min: 2, max: 5 },
      { title: 'Zwei Gruppen bis 10', group: '+ … 10', icon: em('🍓'), kind: 'sum', mode: 'groups', min: 5, max: 10 },
      { title: 'Dazukommen bis 10', group: '+ … 10', icon: em('🧺'), kind: 'sum', mode: 'join', min: 5, max: 10 },
      { title: 'Plus-Aufgaben bis 10', group: '+ … 10', icon: em('➕'), kind: 'sum', mode: 'plus', min: 5, max: 10 },
    ],
  },
  {
    id: 'letters', title: 'Buchstaben', img: 'img/letters.webp', glyph: 'A B C', say: 'w-letters', color: '#2F86D0',
    levels: LETTER_GROUPS.flatMap((g, gi) => {
      const before = LETTER_GROUPS.slice(0, gi).flat(), name = g.join(' ');
      return [
        { title: `Kennenlernen: ${name}`, group: name, icon: em('🧚'), kind: 'meet', letters: g, n: g.length },
        { title: `Buchstaben finden: ${name}`, group: name, icon: em('👀'), kind: 'letter', letters: g, pool: before.slice(-4) },
        ...(g.some(X => LETTERS[X].words.length >= 2 && !['J', 'V'].includes(X)) ? [{ title: `Anlaute: ${name}`, group: name, icon: em(LETTERS[g[0]].words[0].e), kind: 'anlaut', letters: g }] : []),
        { title: `Nachspuren: ${name}`, group: name, icon: em('☝️'), kind: 'trace', glyphs: g, n: g.length, ordered: true },
      ];
    }),
  },
  {
    id: 'patterns', title: 'Muster', img: 'img/patterns.webp', glyph: '● ○ ●', say: 'w-patterns', color: '#1E9E6A',
    levels: [
      { title: 'Muster mit zwei Dingen', icon: em('🌸'), kind: 'pattern', types: ['AB'] },
      { title: 'Muster mit Doppelten', icon: em('💎'), kind: 'pattern', types: ['AAB', 'ABB'] },
      { title: 'Muster mit drei Dingen', icon: em('🌈'), kind: 'pattern', types: ['ABC'] },
      { title: 'Was fehlt in der Kette?', icon: em('❓'), kind: 'pattern', types: ['AB', 'ABB', 'ABC'], gap: true },
    ],
  },
];
TOPICS.forEach(t => t.levels.forEach(lv => { lv.type = 'kita'; }));

// ---------------------------------------------------------------------------
// Everything the fairy says
// ---------------------------------------------------------------------------
const VOICE = {
  welcome: 'Hallo, ich bin Fee Funkel! Schön, dass du da bist. Hier lernst du Zahlen, Zusammenzählen und Buchstaben. Für jede Runde bekommst du einen Sticker. Tipp auf ein Bild, dann geht es los!',
  hello: 'Hallo, da bist du ja wieder! Tipp auf ein Bild, dann geht es los.',
  home: 'Oben lernst du Zahlen, Zusammenzählen, Buchstaben und Muster. Unten sind dein Stickerbuch, die Malbilder und dein Einhorn.',
  'w-numbers': 'Zahlen! Tipp auf den leuchtenden Kreis.',
  'w-plus': 'Zusammenzählen! Tipp auf den leuchtenden Kreis.',
  'w-letters': 'Buchstaben! Tipp auf den leuchtenden Kreis.',
  'w-patterns': 'Muster! Tipp auf den leuchtenden Kreis.',
  'stickers-open': 'Dein Stickerbuch! Tipp unten auf einen Sticker, dann klebt er auf dem Bild. Mit dem Finger kannst du ihn verschieben.',
  'paint-open': 'Malen nach Zahlen! Für ein neues Bild brauchst du eine Malkarte.',
  'dress-open': 'Dein Einhorn! Mach es so schön, wie du magst.',
  'dress-new': 'Für dein Einhorn gibt es etwas Neues!',
  locked: 'Das bekommst du, wenn du mehr Sterne sammelst.',
  'my-stars': 'Das sind deine Sterne. Für jede Runde bekommst du bis zu drei Sterne.',
  'my-tickets': 'Das sind deine Malkarten. Für neue Sterne bekommst du neue Malkarten.',
  ok1: 'Super!', ok2: 'Toll gemacht!', ok3: 'Richtig!', ok4: 'Prima!', ok5: 'Wunderbar!', ok6: 'Klasse!', ok7: 'Ganz genau!', ok8: 'Das hast du toll gemacht!',
  again1: 'Versuch es nochmal.', again2: 'Hmm, nicht ganz. Probier es nochmal.', again3: 'Fast! Noch einmal.',
  round1: 'Geschafft! Du hast einen Stern.', round2: 'Prima! Du hast zwei Sterne.', round3: 'Super! Drei Sterne!',
  gift: 'Tipp auf das Geschenk!',
  'sticker-new': 'Ein neuer Sticker für dein Stickerbuch!',
  'sticker-again': 'Den Sticker hast du schon. Jetzt hast du ihn noch einmal!',
  'sticker-missing': 'Diesen Sticker bekommst du noch. Spiel weiter!',
  'no-stickers': 'Du hast noch keine Sticker. Spiel eine Runde, dann bekommst du einen!',
  ticket: 'Und du bekommst eine Malkarte! Damit kannst du ein Bild malen.',
  'need-ticket': 'Für ein neues Bild brauchst du eine Malkarte. Die bekommst du, wenn du neue Sterne sammelst.',
  'world-done': 'Wow! Du hast alles in dieser Welt geschafft!',
  'paint-pick': 'Tipp auf eine Farbe. Dann mal alle Felder mit der gleichen Zahl an.',
  'paint-done': 'Fertig! Was für ein schönes Bild!',
  'count-along': 'Wir zählen zusammen.',
  connect: 'Verbinde die Punkte. Fang bei der Eins an!',
  pattern: 'Was kommt als Nächstes in der Kette?',
  'pattern-gap': 'Was fehlt in der Kette?',
  'shape-tent': 'Ein Zelt!', 'shape-diamond': 'Ein Diamant!', 'shape-house': 'Ein Haus!', 'shape-honey': 'Eine Bienenwabe!',
  'shape-crown': 'Eine Krone!', 'shape-heart': 'Ein Herz!', 'shape-fish': 'Ein Fisch!', 'shape-star': 'Ein Stern!',
  'scene-forest': 'Der Feenwald.', 'scene-meadow': 'Die Einhornwiese.', 'scene-castle': 'Das Wolkenschloss.',
};
NUM.forEach((w, k) => {
  VOICE['n' + k] = Num[k] + '.';
  VOICE['is-n' + k] = `Das ist die ${Num[k]}.`;
  VOICE['where-n' + k] = `Wo ist die ${Num[k]}?`;
  if (k < 10) VOICE['trace-n' + k] = `Fahr die ${Num[k]} mit dem Finger nach. Fang beim grünen Punkt an.`;
  if (k < 10) VOICE['next-' + k] = `Was kommt nach der ${Num[k]}?`;
  if (k >= 1) VOICE['amount-' + k] = k === 1 ? 'Wo ist ein Stern?' : `Wo sind ${w} Sterne?`;
  if (k >= 1 && k <= 8) VOICE['here-' + k] = `Hier steht die ${Num[k]}. Such die Farbe mit der ${Num[k]}!`;
});
Object.entries(OBJECTS).forEach(([k, o]) => { VOICE['count-' + k] = `Wie viele ${o.many} siehst du?`; });
for (let a = 1; a <= 9; a++) {
  for (let b = 1; a + b <= 10; b++) {
    const A = a === 1 ? 'Einer ist' : `${Num[a]} sind`, B = b === 1 ? 'einer kommt' : `${NUM[b]} kommen`;
    VOICE[`sum-${a}-${b}`] = `${Num[a]} und ${NUM[b]}. Wie viele sind das zusammen?`;
    VOICE[`join-${a}-${b}`] = `${A} schon da, und ${B} dazu. Wie viele sind es jetzt?`;
    VOICE[`plus-${a}-${b}`] = `Wie viel ist ${NUM[a]} plus ${NUM[b]}?`;
  }
}
Object.entries(LETTERS).forEach(([X, L]) => {
  const w = L.words[0];
  VOICE['is-L' + X] = `Das ist das ${L.name}.`;
  VOICE['where-L' + X] = `Wo ist das ${L.name}?`;
  VOICE['intro-L' + X] = w ? `Das ist das ${L.name}. ${w.word} fängt mit ${L.name} an.` : `Das ist das ${L.name}.`;
  VOICE['trace-L' + X] = `Fahr das ${L.name} mit dem Finger nach. Fang beim grünen Punkt an.`;
  if (L.words.length) VOICE['start-L' + X] = `Was fängt mit ${L.name} an?`;
  L.words.forEach(x => { VOICE['w-' + x.id] = `${x.word}. ${x.word} fängt mit ${L.name} an.`; });
});
STICKERS.forEach(s => { VOICE[s.say] = s.text; });
