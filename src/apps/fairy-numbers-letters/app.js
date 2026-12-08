// Fairy land: the first learning app for a child in Kita, built on the picture-first Kita shell
// (src/core/modules/kita*.js). Content is in content.js, drawings in art.js.

const APP = {
  shell: Kita,
  topics: TOPICS,
  openLevels: true,
  objects: OBJECTS,
  letters: LETTERS,
  sameSound: SAME_SOUND,
  stickers: STICKERS,
  scenes: SCENES,
  paintings: PAINTINGS,
  paintColors: PAINT_COLORS,
  dressup: DRESSUP,
  heroImg: 'img/hero.webp',
  fairyImg: 'img/fairy.webp',
  stickerBookImg: 'img/stickers.webp',
  paintImg: 'img/paint.webp',
  dressImg: 'img/dressup.webp',
  // Three new stars bring a painting card; a few can be saved up.
  starsPerTicket: 3,
  ticketCap: 5,
  dailyGoal: 120,
  ranks: [{ xp: 0, name: 'Feenkind' }],
  games: [],
};
