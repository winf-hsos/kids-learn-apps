// Worlds of the math app for year 4: numbers up to 10 000 (place value chart, bundling, number words),
// the number line with neighbours, comparing, calculating up to 10 000, time and solids. Terms, examples and
// riddles follow the workbook pages of the class; most levels draw fresh numbers from gens.js each round.
// Never reorder worlds or levels once published; progress is stored per world id and level position.

const SOLIDS = {
  cube: ['Würfel', '6 gleich große Quadrate, 8 Ecken, 12 Kanten'],
  cuboid: ['Quader', '6 Rechtecke, 8 Ecken, 12 Kanten'],
  pyramid: ['Pyramide', '1 Quadrat und 4 Dreiecke, 5 Ecken, 8 Kanten'],
  prism: ['Prisma', '2 Dreiecke und 3 Rechtecke, 6 Ecken, 9 Kanten'],
  cylinder: ['Zylinder', '2 Kreise und 1 gewölbte Fläche, keine Ecken, 2 Kanten'],
  cone: ['Kegel', '1 Kreis und 1 gewölbte Fläche, 1 Spitze, 1 Kante'],
  sphere: ['Kugel', '1 gewölbte Fläche, keine Ecken und keine Kanten'],
};
const SOLID_KEYS = Object.keys(SOLIDS);
const SOLID_GEN = { cube: 'eines Würfels', cuboid: 'eines Quaders', pyramid: 'einer Pyramide', prism: 'eines Prismas', cylinder: 'eines Zylinders', cone: 'eines Kegels', sphere: 'einer Kugel' };
const NET_NAME = { cube: 'Würfelnetz', cuboid: 'Quadernetz', pyramid: 'Pyramidennetz', prism: 'Prismennetz', cylinder: 'Zylindernetz', cone: 'Kegelnetz' };
const solidName = k => SOLIDS[k][0];
// Multiple choice "which solid?" with three other solids as wrong answers.
const solidMc = (q, key, x, extra = {}) => ({ q, o: [solidName(key), ...shuffle(SOLID_KEYS.filter(k => k !== key)).slice(0, 3).map(solidName)], a: 0, x, ...extra });
const numQ = (lead, q, n, x, hint) => typed(lead, q, numField('Zahl', n), x, hint);
const gen = (title, name, n = 8) => ({ type: 'gen', title, gen: name, n });

const TOPICS = [
  {
    id: 'numbers', img: 'img/numbers.webp', title: 'Zahlen bis 10 000', sub: 'Stellentafel, Plättchen, Bündeln, Zerlegen und Zahlwörter', art: 'cube', badge: 'Stellenwert-Profi',
    learn: [
      { h: 'Bis 10 000', p: 'Zehn Tausender sind ein Zehntausender, also 10 T = 1 ZT = 10 000. Im 10 000er-Feld stecken 100 Hunderterfelder oder 10 Tausenderstreifen.', bullets: ['10 Einer sind 1 Zehner.', '10 Zehner sind 1 Hunderter.', '10 Hunderter sind 1 Tausender.', '10 Tausender sind 1 Zehntausender.'] },
      { h: 'Die Stellentafel', p: 'In der Stellentafel steht jede Ziffer an ihrem Platz: ZT heißt Zehntausender, T Tausender, H Hunderter, Z Zehner und E Einer.', fig: digitTable(3428), figClass: 'dtfig', bullets: ['3T + 4H + 2Z + 8E', '= 3000 + 400 + 20 + 8 = 3428', 'gesprochen: dreitausendvierhundertachtundzwanzig'] },
      { h: 'Plättchen in der Stellentafel', p: 'Jedes Plättchen zählt so viel wie seine Spalte. Eine leere Spalte bekommt eine 0, sonst rutschen die Ziffern an den falschen Platz. Hier liegen 3 Tausender und 4 Einer, das ist 3004.', fig: placeTable({ T: 3, H: 0, Z: 0, E: 4 }), figClass: 'ptfig' },
      { h: 'Aufgepasst: Reihenfolge und Lücken', p: 'Steht alles durcheinander, sortierst du zuerst nach Tausendern, Hundertern, Zehnern und Einern. Fehlt eine Stelle, schreibst du dort eine 0.', bullets: ['3T + 7E + 2Z + 6H = 3T + 6H + 2Z + 7E = 3627', '4T + 2Z + 7E = 4027', '6T + 5E = 6005'] },
      { h: 'Bündeln', p: 'Hat eine Stelle 10 oder mehr, bündelst du: 10 Einer werden zu einem Zehner, 10 Zehner zu einem Hunderter und 10 Hunderter zu einem Tausender.', bullets: ['4T + 15H + 4Z + 3E', '15H = 1T + 5H', '= 5000 + 500 + 40 + 3 = 5543'] },
      { h: 'Plättchen verschieben', p: 'Wandert ein Plättchen in eine andere Spalte, ändert sich die Zahl. Überlege, was wegfällt und was dazukommt.', bullets: ['Von den Einern zu den Zehnern: 1 fällt weg und 10 kommt dazu, die Zahl wird um 9 größer.', 'Von den Zehnern zu den Hundertern: 10 fällt weg und 100 kommt dazu, also um 90 größer.', 'Von den Tausendern zu den Hundertern: 1000 fällt weg und 100 kommt dazu, also um 900 kleiner.', 'Von den Tausendern zu den Zehnern: 1000 fällt weg und 10 kommt dazu, also um 990 kleiner.'] },
      { h: 'Zahlwörter', p: 'Zahlwörter schreibst du klein und in einem Wort. Wie beim Sprechen kommen die Einer vor den Zehnern.', bullets: ['3728: dreitausendsiebenhundertachtundzwanzig', '7382: siebentausenddreihundertzweiundachtzig', '2097: zweitausendsiebenundneunzig', '6003: sechstausenddrei'] },
      { h: 'Rechnen mit Tausendern', p: 'Mit vollen Tausendern rechnest du wie mit Einern: 2 Tausender und 3 Tausender sind zusammen 5 Tausender, also 2000 + 3000 = 5000.', bullets: ['7000 + 3000 = 10 000', '10 000 − 6000 = 4000', '10 000 = 10 · 1000 = 5 · 2000 = 2 · 5000'] },
    ],
    levels: [
      { type: 'learn', title: 'Lernkarten' },
      gen('Plättchen lesen', 'readTable'),
      gen('Wie heißt die Zahl?', 'fromParts'),
      gen('Zerlegen', 'expand'),
      gen('Bündeln', 'bundle'),
      gen('Zahlwörter', 'words', 9),
      gen('Plättchen verschieben', 'moveDot'),
      gen('Rechnen mit Tausendern', 'thousands'),
      {
        type: 'mix', title: 'Zahlenrätsel', items: [
          numQ('Ich habe sechs Einer, fünf Hunderter, sieben Zehner und zwei Tausender.', 'Wie heißt die Zahl?', 2576, '2T + 5H + 7Z + 6E = 2576', ['Sortiere: Tausender, Hunderter, Zehner, Einer.', '2T + 5H + 7Z + 6E']),
          numQ('Ich habe acht Tausender, halb so viele Hunderter, drei Zehner und doppelt so viele Einer wie Zehner.', 'Wie heißt die Zahl?', 8436, '8T + 4H + 3Z + 6E = 8436', ['Halb so viele wie 8 sind 4.', 'Doppelt so viele wie 3 sind 6.']),
          numQ('Ich habe sechs Tausender und halb so viele Einer.', 'Wie heißt die Zahl?', 6003, '6T + 3E = 6003', ['Halb so viele wie 6 sind 3.', 'Hunderter und Zehner fehlen, dort steht eine 0.']),
          numQ('Ich habe drei Tausender, doppelt so viele Hunderter, keine Zehner und neun Einer.', 'Wie heißt die Zahl?', 3609, '3T + 6H + 0Z + 9E = 3609', ['Doppelt so viele wie 3 sind 6.', 'Keine Zehner heißt: An der Zehnerstelle steht eine 0.']),
          numQ('Ich habe vier Tausender, sieben Zehner und halb so viele Einer wie Tausender.', 'Wie heißt die Zahl?', 4072, '4T + 0H + 7Z + 2E = 4072', ['Halb so viele wie 4 sind 2.', 'Die Hunderter fehlen, dort steht eine 0.']),
          numQ('Das 10 000er-Feld besteht aus Hunderterfeldern.', 'Wie viele Hunderterfelder sind es?', 100, '100 · 100 = 10 000', '10 Hunderterfelder sind 1000.'),
          numQ('Das 10 000er-Feld besteht aus Tausenderstreifen.', 'Wie viele Tausenderstreifen sind es?', 10, '10 · 1000 = 10 000', '10 Tausender sind 1 Zehntausender.'),
          typed('Ergänze.', '10 000 = 5 · ▢', numField('▢', 2000), '10 000 = 5 · 2000', 'Wie oft passt 2000 in 10 000?'),
          numQ(`Lege mit den Ziffernkarten ${cards([4, 9, 1, 5])} eine Zahl, die möglichst nah an 5000 liegt.`, 'Welche Zahl ist es?', 4951, '4951 ist nur 49 von 5000 entfernt, 5149 schon 149.', ['Probiere Zahlen, die mit 4 oder mit 5 anfangen.', 'Mit 4 vorne: Die übrigen Ziffern so groß wie möglich.']),
          numQ(`Lege mit den Ziffernkarten ${cards([4, 9, 1, 5])} eine gerade Zahl, die möglichst nah an 10 000 liegt.`, 'Welche Zahl ist es?', 9514, 'Eine gerade Zahl muss hier mit 4 enden. Die anderen Ziffern ordnest du so groß wie möglich: 9514.', ['Eine gerade Zahl endet hier mit der 4.', 'Die übrigen Ziffern 9, 5 und 1 ordnest du so groß wie möglich.']),
          { q: `Wie viele vierstellige Zahlen kannst du mit den Ziffernkarten ${cards([2, 7, 8, 4])} legen? Jede Karte kommt genau einmal vor.`, o: ['24', '12', '16', '4'], a: 0, x: 'Mit jeder der vier Ziffern vorne gibt es 6 Zahlen, zusammen also 4 · 6 = 24.', hint: ['Fang mit der 2 vorne an: 2478, 2487, 2748, 2784, 2847, 2874.', 'Genauso viele gibt es mit 7, 8 und 4 vorne.'] },
          { q: 'Welche Schreibweise gehört zu 4391?', o: ['4T + 3H + 9Z + 1E', '4T + 9H + 3Z + 1E', '3T + 4H + 9Z + 1E', '4T + 3H + 1Z + 9E'], a: 0, x: '4391 = 4000 + 300 + 90 + 1 = 4T + 3H + 9Z + 1E', hint: 'Schreibe die Zahl in die Stellentafel.' },
          { q: 'Welche Zahl ist 800 + 2 + 30 + 3000?', o: ['3832', '8323', '3823', '8032'], a: 0, x: '3000 + 800 + 30 + 2 = 3832', hint: 'Sortiere zuerst: 3000 + 800 + 30 + 2.' },
        ],
      },
    ],
  },
  {
    id: 'line', img: 'img/line.webp', title: 'Zahlenstrahl und Nachbarzahlen', sub: 'Zahlenstrahl, Vorgänger und Nachfolger, Nachbarzehner, -hunderter und -tausender', art: 'cuboid', badge: 'Zahlenstrahl-Läufer',
    learn: [
      { h: 'Der Zahlenstrahl', p: 'Am Zahlenstrahl findest du jede Zahl. Schau zuerst, wie groß ein Schritt von Strich zu Strich ist: Zähle die Abschnitte zwischen zwei beschrifteten Zahlen und teile den Abstand.', fig: numberLine({ start: 7000, step: 100, flag: 3 }), figClass: 'nlfig', bullets: ['Von 7000 bis 8000 sind es 1000.', 'Dazwischen liegen 10 Abschnitte, ein Schritt ist also 100.', 'Das Fähnchen steht bei 7300.'] },
      { h: 'Vorgänger und Nachfolger', p: 'Der Vorgänger (V) ist um 1 kleiner, der Nachfolger (N) um 1 größer. Aufgepasst bei 99 und 999 am Ende, denn dann springt der Nachfolger zum nächsten vollen Hunderter oder Tausender.', bullets: ['V 7198 · 7199 · N 7200', 'V 3999 · 4000 · N 4001', 'Der Nachfolger der Zahl ist 5000. Dann heißt die Zahl 4999.', 'Der Vorgänger der Zahl ist 2369. Dann heißt die Zahl 2370.'] },
      { h: 'Nachbarzahlen', p: '2345 hat die Nachbartausender (NT) 2000 und 3000, die Nachbarhunderter (NH) 2300 und 2400 und die Nachbarzehner (NZ) 2340 und 2350. 2345 liegt näher an 2000 als an 3000.', bullets: ['NT: volle Tausender', 'NH: volle Hunderter', 'NZ: volle Zehner'] },
      { h: 'Sprünge zum Nachbarn', p: 'Wie weit ist es bis zum Nachbartausender? Du ergänzt bis zur vollen Zahl oder springst zurück.', bullets: ['8400 + 600 = 9000 und 8400 − 400 = 8000', '4280 + 20 = 4300 und 4280 − 80 = 4200', '7437 + 3 + 60 + 500 = 8000', '7437 − 7 − 30 − 400 = 7000'] },
      { h: 'Die Mitte', p: 'Die Zahl genau in der Mitte findest du, wenn du den Abstand halbierst und die Hälfte zur kleineren Zahl dazurechnest.', bullets: ['Mitte von 3000 und 6000: Der Abstand ist 3000, die Hälfte 1500, also 4500.', 'Mitte von 3900 und 4100: Der Abstand ist 200, die Hälfte 100, also 4000.'] },
      { h: 'Zahlenfolgen', p: 'Finde zuerst die Regel heraus und rechne dann weiter.', bullets: ['4300, 4350, 4400, … Regel: +50', '9999, 8888, 7777, … Regel: −1111', '2325, 2300, 2275, … Regel: −25', '750, 1500, 2250, … Regel: +750'] },
    ],
    levels: [
      { type: 'learn', title: 'Lernkarten' },
      gen('Zahlenstrahl lesen', 'lineRead', 10),
      gen('Vorgänger und Nachfolger', 'predSucc', 10),
      gen('Nachbarzahlen', 'neighbors', 9),
      gen('Welcher Nachbar ist näher?', 'nearer', 10),
      gen('Sprünge zum Nachbarn', 'jumps', 9),
      gen('Vor und zurück', 'backForth', 6),
      gen('Die Mitte', 'middle', 9),
      gen('Zahlenfolgen', 'sequence', 7),
      {
        type: 'mix', title: 'Zahlenrätsel', items: [
          numQ('Der Nachfolger der Zahl ist 5000.', 'Wie heißt die Zahl?', 4999, 'Der Nachfolger ist um 1 größer, die Zahl also um 1 kleiner: 5000 − 1 = 4999.', 'Der Nachfolger kommt nach der Zahl. Die Zahl ist also kleiner als 5000.'),
          numQ('Der Vorgänger der Zahl ist 2369.', 'Wie heißt die Zahl?', 2370, 'Der Vorgänger ist um 1 kleiner, die Zahl also um 1 größer: 2369 + 1 = 2370.', 'Der Vorgänger kommt vor der Zahl. Die Zahl ist also größer als 2369.'),
          numQ('Der Vorgänger der Zahl hat vier gleiche Ziffern und liegt zwischen 4000 und 5000.', 'Wie heißt die Zahl?', 4445, 'Der Vorgänger ist 4444, die Zahl also 4445.', ['Zwischen 4000 und 5000 mit vier gleichen Ziffern: Das ist 4444.', 'Gesucht ist der Nachfolger von 4444.']),
          numQ('Die Zahl liegt zwischen 3530 und 3540 und hat drei gleiche Ziffern.', 'Wie heißt die Zahl?', 3533, '3533 hat dreimal die 3.', 'Die Zahl beginnt mit 353 …'),
          numQ('Die Zahl liegt sieben 100er-Schritte nach 2300.', 'Wie heißt die Zahl?', 3000, '7 · 100 = 700 und 2300 + 700 = 3000.', ['Sieben 100er-Schritte sind 700.', 'Rechne 2300 + 700.']),
          numQ('Die Zahl liegt fünf 1000er-Schritte vor 10 000.', 'Wie heißt die Zahl?', 5000, '5 · 1000 = 5000 und 10 000 − 5000 = 5000.', ['Fünf 1000er-Schritte sind 5000.', '„Vor“ heißt: Du gehst zurück, rechne also minus.']),
          numQ('Die Nachbarzehner der Zahl sind 3470 und 3480. Sie hat 6 Einer.', 'Wie heißt die Zahl?', 3476, 'Zwischen 3470 und 3480 mit 6 Einern: 3476.', 'Die Zahl liegt zwischen 3470 und 3480.'),
          numQ('Die Zahl hat vier gleiche Ziffern. Ihr größerer Nachbartausender ist 9000.', 'Wie heißt die Zahl?', 8888, 'Die Zahl liegt zwischen 8000 und 9000 und hat vier gleiche Ziffern: 8888.', 'Die Zahl liegt zwischen 8000 und 9000.'),
          numQ('Die Nachbarhunderter der Zahl sind 6200 und 6300. Sie liegt möglichst nah an 6300, und Zehner und Einer sind gleich.', 'Wie heißt die Zahl?', 6299, 'Die größte Zahl unter 6300 mit gleichen Zehnern und Einern ist 6299.', ['Die Zahl beginnt mit 62 …', 'Möglichst nah an 6300 heißt: Zehner und Einer so groß wie möglich.']),
          numQ('Ein Nachbartausender der Zahl heißt 5000. Er ist um 350 größer als die Zahl.', 'Wie heißt die Zahl?', 4650, 'Der Nachbartausender ist größer, die Zahl also kleiner: 5000 − 350 = 4650.', ['Der Nachbartausender ist größer als die Zahl. Die Zahl liegt also unter 5000.', 'Rechne 5000 − 350.']),
          numQ('Ein Nachbarhunderter der Zahl heißt 6200. Er ist um 34 kleiner als die Zahl.', 'Wie heißt die Zahl?', 6234, 'Der Nachbarhunderter ist kleiner, die Zahl also größer: 6200 + 34 = 6234.', ['Der Nachbarhunderter ist kleiner als die Zahl. Die Zahl liegt also über 6200.', 'Rechne 6200 + 34.']),
          numQ('Ein Nachbartausender der Zahl heißt 9000. Er ist um 470 kleiner als die Zahl.', 'Wie heißt die Zahl?', 9470, 'Der Nachbartausender ist kleiner, die Zahl also größer: 9000 + 470 = 9470.', ['Der Nachbartausender ist kleiner als die Zahl. Die Zahl liegt also über 9000.', 'Rechne 9000 + 470.']),
        ],
      },
    ],
  },
  {
    id: 'compare', img: 'img/compare.webp', title: 'Vergleichen und ordnen', sub: 'Größer oder kleiner, passende Zahlen, der Größe nach ordnen', art: 'pyramid', badge: 'Vergleichs-Ass',
    learn: [
      { h: 'Größer, kleiner, gleich', p: 'Die Zeichen liest du so: &lt; heißt „ist kleiner als“, &gt; heißt „ist größer als“ und = heißt „ist gleich“. Die Spitze zeigt immer zur kleineren Zahl und die offene Seite zur größeren.', bullets: ['7011 &lt; 7101: 7011 ist kleiner als 7101.', '7101 &gt; 7011: 7101 ist größer als 7011.', '7037 = 7037'] },
      { h: 'So vergleichst du', steps: ['Vergleiche zuerst die Tausender.', 'Sind sie gleich, vergleiche die Hunderter, dann die Zehner und zum Schluss die Einer.', 'Die erste Stelle, die verschieden ist, entscheidet.'], p: 'Bei 7085 und 7058 sind Tausender und Hunderter gleich. Bei den Zehnern ist 8 größer als 5, also gilt 7085 &gt; 7058.' },
      { h: 'Passende Zahlen finden', p: 'Bei 4871 &lt; ▢ muss rechts eine Zahl stehen, die größer ist als 4871, zum Beispiel 4900. Bei 3457 &gt; ▢ muss sie kleiner sein, zum Beispiel 3000.', bullets: ['2500 &lt; ▢ &lt; 2600: Die Zahl liegt zwischen 2500 und 2600, zum Beispiel 2550.'] },
      { h: 'Ordnen', p: 'Beim Ordnen suchst du zuerst die kleinste Zahl, dann die nächstgrößere und so weiter.', bullets: ['3759 &lt; 3781 &lt; 3885 &lt; 3894 &lt; 3957'] },
      { h: 'Ziffernkarten', p: 'Für die größte Zahl legst du die größte Ziffer nach vorn zu den Tausendern, für die kleinste die kleinste Ziffer. Eine vierstellige Zahl fängt aber nie mit 0 an.', bullets: ['Mit 4, 9, 1, 5: größte Zahl 9541, kleinste Zahl 1459', 'Mit 3, 0, 8, 5: kleinste Zahl 3058'] },
    ],
    levels: [
      { type: 'learn', title: 'Lernkarten' },
      gen('Kleiner, größer oder gleich?', 'cmpSign', 12),
      gen('Stimmt das?', 'cmpTrue', 10),
      gen('Passende Zahl', 'cmpFill', 9),
      gen('Die größte und die kleinste', 'biggest', 8),
      gen('Der Größe nach ordnen', 'orderNums', 4),
      gen('Welche Zahlen passen?', 'between', 4),
      gen('Ziffernkarten', 'digitCards', 6),
    ],
  },
  {
    id: 'calc', img: 'img/calc.webp', title: 'Rechnen bis 10 000', sub: 'Über den Tausender und Hunderter, geschickt und schriftlich rechnen', art: 'prism', badge: 'Rechen-Kanone',
    learn: [
      { h: 'Über den Tausender', p: 'Rechne in zwei Schritten: zuerst bis zum vollen Tausender und dann den Rest.', bullets: ['800 + 600: 800 + 200 = 1000, 1000 + 400 = 1400', '1400 − 600: 1400 − 400 = 1000, 1000 − 200 = 800'] },
      { h: 'Über den Hunderter', p: 'Genauso rechnest du über den vollen Hunderter.', bullets: ['1370 + 60: 1370 + 30 = 1400, 1400 + 30 = 1430', '1520 − 70: 1520 − 20 = 1500, 1500 − 50 = 1450'] },
      { h: 'Auf deinem Weg', p: 'Größere Zahlen zerlegst du und rechnest in Schritten.', bullets: ['740 + 870: 740 + 800 = 1540, 1540 + 70 = 1610', '1340 − 570: 1340 − 500 = 840, 840 − 70 = 770', '4000 + 3578 = 7578', '8000 − 4514 = 3486'] },
      { h: 'Geschickt rechnen', p: 'Liegt eine Zahl knapp unter einem vollen Hunderter, rechnest du erst mit dem Hunderter und gleichst danach aus.', bullets: ['7240 + 490: 7240 + 500 = 7740, dann − 10 = 7730', '5610 − 990: 5610 − 1000 = 4610, dann + 10 = 4620'] },
      { h: 'Schriftlich addieren', p: 'So rechnest du schriftlich:', fig: columnCalc(5287, 4365, '+', 9652, ' 11 '), figClass: 'ccfig', steps: ['Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer, Zehner unter Zehner und so weiter.', 'Rechne von rechts nach links und fang bei den Einern an.', 'Ist eine Spalte 10 oder mehr, schreibst du die Einer hin und den Übertrag 1 klein in die nächste Spalte.', 'Vergiss den Übertrag in der nächsten Spalte nicht.'] },
      { h: 'Schriftlich subtrahieren', p: 'Auch hier schreibst du die Zahlen stellengerecht untereinander, die größere Zahl oben.', steps: ['Rechne von rechts nach links, Stelle für Stelle, so wie ihr es in der Schule gelernt habt.', 'Mach die Probe: Ergebnis + untere Zahl = obere Zahl.'] },
      { h: 'Fachbegriffe', bullets: ['Summand + Summand = Summe', 'Minuend − Subtrahend = Differenz', 'Die Quersumme bildest du, indem du die Ziffern addierst: 3478 hat die Quersumme 3 + 4 + 7 + 8 = 22.'] },
      { h: 'Typische Fehler', p: 'Flex macht beim schriftlichen Rechnen diese Fehler, also achte genau darauf:', bullets: ['Ziffern falsch addiert', 'Übertrag fehlt', 'falscher Übertrag', 'nicht stellengerecht aufgeschrieben'] },
    ],
    levels: [
      { type: 'learn', title: 'Lernkarten' },
      gen('Über den Tausender', 'overT'),
      gen('Über den Hunderter', 'overH'),
      gen('Auf deinem Weg', 'ownWay'),
      gen('Geschickt rechnen', 'smart'),
      gen('Schriftlich addieren', 'writtenAdd', 6),
      gen('Schriftlich subtrahieren', 'writtenSub', 6),
      {
        type: 'mix', title: 'Fachbegriffe und Fehler', items: [
          { q: 'Was hat Flex falsch gemacht?', fig: columnCalc(5284, 3583, '+', 8767), figClass: 'ccfig', o: ['Übertrag fehlt', 'falscher Übertrag', 'Ziffern falsch addiert', 'nicht stellengerecht aufgeschrieben'], a: 0, x: 'Bei den Zehnern ist 8 + 8 = 16. Der Übertrag 1 fehlt bei den Hundertern, richtig ist 8867.', hint: 'Rechne die Aufgabe selbst Spalte für Spalte nach.' },
          { q: 'Was hat Flex falsch gemacht?', fig: columnCalc(7284, '191 ', '+', 9194), figClass: 'ccfig', o: ['nicht stellengerecht aufgeschrieben', 'Übertrag fehlt', 'falscher Übertrag', 'Ziffern falsch addiert'], a: 0, x: 'Die 191 steht eine Stelle zu weit links. Einer gehören unter Einer, richtig ist 7284 + 191 = 7475.', hint: 'Steht jede Ziffer an der richtigen Stelle?' },
          { q: 'Was hat Flex falsch gemacht?', fig: columnCalc(1347, 8236, '+', 9683), figClass: 'ccfig', o: ['falscher Übertrag', 'Übertrag fehlt', 'Ziffern falsch addiert', 'nicht stellengerecht aufgeschrieben'], a: 0, x: 'Bei den Zehnern ist 4 + 3 + 1 = 8, da gibt es keinen Übertrag. Flex hat trotzdem einen zu den Hundertern geschrieben, richtig ist 9583.', hint: 'Rechne die Aufgabe selbst Spalte für Spalte nach.' },
          { q: 'Was hat Flex falsch gemacht?', fig: columnCalc(4282, 2543, '+', 6824), figClass: 'ccfig', o: ['Ziffern falsch addiert', 'Übertrag fehlt', 'falscher Übertrag', 'nicht stellengerecht aufgeschrieben'], a: 0, x: 'Bei den Einern ist 2 + 3 = 5 und nicht 4. Richtig ist 6825.', hint: 'Fang bei den Einern an.' },
          { q: 'In 5287 + 4365 = 9652 ist 9652 die …', o: ['Summe', 'Differenz', 'Summand', 'Subtrahend'], a: 0, x: 'Summand + Summand = Summe', hint: 'Das Ergebnis einer Plusaufgabe heißt …' },
          { q: 'In 5287 + 4365 = 9652 ist 4365 ein …', o: ['Summand', 'Subtrahend', 'Minuend', 'Summe'], a: 0, x: 'Summand + Summand = Summe', hint: 'Die Zahlen, die du zusammenzählst, heißen …' },
          { q: 'In 6283 − 4965 = 1318 ist 6283 der …', o: ['Minuend', 'Subtrahend', 'Summand', 'Differenz'], a: 0, x: 'Minuend − Subtrahend = Differenz', hint: 'Die Zahl, von der du etwas abziehst, ist …' },
          { q: 'In 6283 − 4965 = 1318 ist 4965 der …', o: ['Subtrahend', 'Minuend', 'Summand', 'Differenz'], a: 0, x: 'Minuend − Subtrahend = Differenz', hint: 'Die Zahl, die du abziehst, ist …' },
          { q: 'Wie heißt das Ergebnis einer Minusaufgabe?', o: ['Differenz', 'Summe', 'Subtrahend', 'Minuend'], a: 0, x: 'Minuend − Subtrahend = Differenz' },
          numQ('Die Quersumme bildest du, indem du die Ziffern addierst.', 'Welche Quersumme hat 9652?', 22, '9 + 6 + 5 + 2 = 22', 'Rechne 9 + 6 + 5 + 2.'),
          numQ('Die Quersumme bildest du, indem du die Ziffern addierst.', 'Welche Quersumme hat 1318?', 13, '1 + 3 + 1 + 8 = 13', 'Rechne 1 + 3 + 1 + 8.'),
        ],
      },
    ],
  },
  {
    id: 'time', img: 'img/time.webp', title: 'Zeit', sub: 'Umwandeln, Uhrzeiten vorher und nachher, Zeitspannen', art: 'cylinder', badge: 'Zeit-Kapitän',
    learn: [
      { h: 'Zeiteinheiten', p: 'Diese Umrechnungen brauchst du immer wieder:', bullets: ['1 min = 60 s', '1 h = 60 min', '1 Tag = 24 h', '¼ h = 15 min, eine Viertelstunde', '½ h = 30 min, eine halbe Stunde', '¾ h = 45 min, eine Dreiviertelstunde', '1 ½ h = 90 min, eineinhalb Stunden'] },
      { h: 'Umwandeln', p: 'Rechne erst die ganzen Stunden oder Minuten um und zähle den Rest dazu.', bullets: ['6 h 30 min = 360 min + 30 min = 390 min', '5 ¼ h = 300 min + 15 min = 315 min', '2 ½ min = 120 s + 30 s = 150 s', '220 s = 180 s + 40 s = 3 min 40 s'] },
      { h: 'Wie spät ist es in …?', p: 'Rechne erst bis zur vollen Stunde und dann weiter.', bullets: ['13.27 Uhr + 54 min: Bis 14.00 Uhr sind es 33 min, dann noch 21 min, also 14.21 Uhr.', 'In eineinhalb Stunden heißt 1 Stunde und 30 Minuten später: 13.20 Uhr + 1 h 30 min = 14.50 Uhr.'] },
      { h: 'Wie spät war es vor …?', p: 'Rechne rückwärts, auch hier über die volle Stunde.', bullets: ['7.54 Uhr − 51 min = 7.03 Uhr', '17.09 Uhr − 30 min: Bis 17.00 Uhr sind es 9 min zurück, dann noch 21 min, also 16.39 Uhr.'] },
      { h: 'Wie viel Zeit ist vergangen?', p: 'Springe vom Anfang zur nächsten vollen Stunde, dann in ganzen Stunden weiter und zum Schluss zu den Minuten.', bullets: ['10.28 Uhr → 11.00 Uhr: 32 min', '11.00 Uhr → 13.00 Uhr: 2 h', '13.00 Uhr → 13.25 Uhr: 25 min', 'Zusammen: 2 h 57 min'] },
      { h: 'Die Uhr', p: 'Der kurze Zeiger zeigt die Stunde und der lange Zeiger die Minuten. Hier ist es 3.10 Uhr oder 15.10 Uhr. In einer Dreiviertelstunde ist es 3.55 Uhr.', fig: clockFace(3, 10), figClass: 'ckfig' },
    ],
    levels: [
      { type: 'learn', title: 'Lernkarten' },
      gen('Stunden und Minuten', 'hToMin'),
      gen('Minuten und Sekunden', 'minToS', 6),
      gen('Sekunden umwandeln', 'sToMinS', 6),
      {
        type: 'match', title: 'Gleiche Zeitspannen', prompt: 'Verbinde die Zeitspannen, die gleich lang sind.', pairs: [
          { a: '15 min', b: 'eine Viertelstunde' }, { a: '480 s', b: '8 min' }, { a: '1 h', b: '3600 s' },
          { a: '3 h 40 min', b: '220 min' }, { a: '72 h', b: '3 Tage' }, { a: '12 h', b: 'ein halber Tag' },
        ],
      },
      gen('Wie spät ist es in …?', 'later', 12),
      gen('Wie spät war es vor …?', 'earlier', 10),
      gen('Wie viel Zeit ist vergangen?', 'span', 6),
      gen('Auf der Uhr', 'clock', 8),
      {
        type: 'match', title: 'Gleiche Zeitspannen (2)', prompt: 'Verbinde die Zeitspannen, die gleich lang sind.', pairs: [
          { a: '90 min', b: 'eineinhalb Stunden' }, { a: '45 min', b: 'eine Dreiviertelstunde' }, { a: '30 s', b: 'eine halbe Minute' },
          { a: '120 s', b: '2 min' }, { a: '48 h', b: '2 Tage' }, { a: '30 min', b: 'eine halbe Stunde' },
        ],
      },
    ],
  },
  {
    id: 'solids', img: 'img/solids.webp', title: 'Körper und Körpernetze', sub: 'Würfel, Quader, Pyramide, Prisma, Zylinder, Kegel und Kugel', art: 'sphere', badge: 'Körper-Meister',
    learn: [
      { h: 'Ecken, Kanten, Flächen', p: 'Bei Körpern zählst du Ecken, Kanten und Flächen. Eine Kante ist die Linie, an der zwei Flächen zusammenstoßen, und an einer Ecke treffen sich mehrere Kanten. Gestrichelte Linien sind Kanten, die hinten liegen.', fig: solidSvg('cube'), figClass: 'sdfig' },
      { h: 'Die Körper (1)', list: ['cube', 'cuboid', 'pyramid', 'prism'].map(k => ({ art: k, t: SOLIDS[k][0], d: SOLIDS[k][1] })) },
      { h: 'Die Körper (2)', list: ['cylinder', 'cone', 'sphere'].map(k => ({ art: k, t: SOLIDS[k][0], d: SOLIDS[k][1] })) },
      { h: 'Körpernetze', p: 'Ein Körpernetz entsteht, wenn du einen Körper an seinen Kanten aufschneidest und flach hinlegst. Zur Kugel gibt es kein Netz.', list: [['net_cube', 'Würfel', '6 Quadrate'], ['net_cuboid', 'Quader', '6 Rechtecke'], ['net_pyramid', 'Pyramide', '1 Quadrat, 4 Dreiecke'], ['net_prism', 'Prisma', '3 Rechtecke, 2 Dreiecke'], ['net_cylinder', 'Zylinder', '1 Rechteck, 2 Kreise'], ['net_cone', 'Kegel', '1 Kreisausschnitt, 1 Kreis']].map(([art, t, d]) => ({ art, t, d })) },
      { h: 'Körper im Alltag', bullets: ['Würfel: Spielwürfel, Zuckerwürfel', 'Quader: Schuhkarton, Ziegelstein', 'Zylinder: Konservendose, Kerze', 'Kegel: Eistüte, Partyhütchen', 'Kugel: Fußball, Murmel', 'Pyramide: Turmdach mit vier Dreiecken', 'Prisma: Zelt'] },
    ],
    levels: [
      { type: 'learn', title: 'Lernkarten' },
      { type: 'imgquiz', title: 'Welcher Körper ist das?', pool: SOLID_KEYS, prompt: 'Welcher Körper ist das?' },
      { type: 'memory', title: 'Körper-Memory', pool: SOLID_KEYS },
      {
        type: 'mix', title: 'Körpernetze', items: [
          ...[['net_cube', 'cube', 'Das Netz hat 6 gleich große Quadrate.'], ['net_cuboid', 'cuboid', 'Das Netz hat 6 Rechtecke, je zwei sind gleich groß.'], ['net_pyramid', 'pyramid', 'Ein Quadrat in der Mitte und vier Dreiecke ringsum.'],
            ['net_prism', 'prism', 'Drei Rechtecke und zwei Dreiecke.'], ['net_cylinder', 'cylinder', 'Ein Rechteck für den Mantel und zwei Kreise.'], ['net_cone', 'cone', 'Ein Kreisausschnitt für den Mantel und ein Kreis als Grundfläche.']]
            .map(([net, key, x]) => solidMc('Zu welchem Körper gehört dieses Netz?', key, `${x} Das ist ein ${NET_NAME[key]}.`, { fig: solidSvg(net), figClass: 'sdfig', hint: 'Zähle die Flächen und schau, welche Formen sie haben.' })),
          solidMc('Zu welchem Körper gibt es kein Netz?', 'sphere', 'Die Kugel hat nur eine gewölbte Fläche, die man nicht flach hinlegen kann.', { hint: 'Welcher Körper hat keine einzige ebene Fläche?' }),
          { q: 'Aus wie vielen Quadraten besteht ein Würfelnetz?', o: ['6', '4', '8', '12'], a: 0, x: 'Der Würfel hat 6 Flächen, also hat sein Netz 6 Quadrate.' },
        ],
      },
      {
        type: 'mix', title: 'Welcher Körper ist es?', items: [
          ['Er hat sechs quadratische Flächen.', 'cube'], ['Zwei seiner drei Flächen sind Kreise.', 'cylinder'], ['Er hat keine Ecken und keine Kanten.', 'sphere'],
          ['Er hat genauso viele Ecken wie Flächen.', 'pyramid'], ['Er hat zwei dreieckige und drei rechteckige Flächen.', 'prism'], ['Er hat nur eine Kante.', 'cone'],
          ['Er hat 8 Ecken und 12 Kanten, aber nicht alle Flächen sind Quadrate.', 'cuboid'], ['Er hat 6 Ecken und 9 Kanten.', 'prism'], ['Er hat eine quadratische Grundfläche und vier dreieckige Seitenflächen.', 'pyramid'],
        ].map(([q, key]) => solidMc(q, key, `${solidName(key)}: ${SOLIDS[key][1]}.`, { hint: 'Stell dir jeden Körper vor und zähle Ecken, Kanten und Flächen.' })),
      },
      {
        type: 'swipe', title: 'Was stimmt?', prompt: 'Stimmt das?', items: [
          { t: 'Würfel und Quader haben die gleiche Anzahl an Kanten.', ok: true, x: 'Beide haben 12 Kanten.' },
          { t: 'Es gibt einen Körper mit nur drei Flächen.', ok: true, x: 'Der Zylinder hat zwei Kreise und eine gewölbte Fläche.' },
          { t: 'Das Prisma hat mehr Kanten als die Pyramide.', ok: true, x: 'Das Prisma hat 9 Kanten, die Pyramide 8.' },
          { t: 'Der Kegel hat keine Kanten.', ok: false, x: 'Der Kegel hat 1 Kante, dort wo der Kreis an die gewölbte Fläche stößt.' },
          { t: 'Der Zylinder hat keine Ecken und Kanten.', ok: false, x: 'Der Zylinder hat keine Ecken, aber 2 Kanten.' },
          { t: 'Das Prisma hat fünf Flächen, drei davon sind Rechtecke.', ok: true, x: 'Dazu kommen zwei Dreiecke.' },
          { t: 'Es gibt einen Körper ohne Ecken und Kanten.', ok: true, x: 'Die Kugel hat weder Ecken noch Kanten.' },
          { t: 'Jeder Körper mit sechs Flächen ist ein Würfel.', ok: false, x: 'Auch der Quader hat sechs Flächen.' },
          { t: 'Würfel und Quader haben die gleiche Anzahl an Flächen.', ok: true, x: 'Beide haben 6 Flächen.' },
          { t: 'Die Pyramide hat 4 Ecken.', ok: false, x: 'Die Pyramide hat 5 Ecken: 4 unten und die Spitze oben.' },
          { t: 'Zur Kugel gibt es ein Körpernetz.', ok: false, x: 'Zur Kugel gibt es kein Netz.' },
          { t: 'Ein Würfelnetz besteht aus 6 Quadraten.', ok: true, x: 'Der Würfel hat 6 quadratische Flächen.' },
        ],
      },
      {
        type: 'mix', title: 'Ecken, Kanten, Flächen zählen', items: [
          ['cube', 'Kanten', 12], ['pyramid', 'Ecken', 5], ['prism', 'Flächen', 5], ['prism', 'Kanten', 9], ['cylinder', 'Kanten', 2],
          ['cone', 'Flächen', 2], ['cuboid', 'Ecken', 8], ['pyramid', 'Kanten', 8], ['cylinder', 'Flächen', 3], ['prism', 'Ecken', 6],
        ].map(([key, what, n]) => {
          const art = { Würfel: 'der', Quader: 'der', Pyramide: 'die', Prisma: 'das', Zylinder: 'der', Kegel: 'der' }[solidName(key)];
          return { ...typed('Zähle genau, auch die gestrichelten Kanten hinten.', `Wie viele ${what} hat ${art} ${solidName(key)}?`, numField(what, n), `${solidName(key)}: ${SOLIDS[key][1]}.`,
            what === 'Kanten' ? 'Zähle oben, unten und an den Seiten. Gestrichelte Linien zählen mit.' : what === 'Ecken' ? 'Eine Ecke ist dort, wo sich Kanten treffen.' : 'Denk auch an die Flächen, die hinten und unten liegen.'), fig: solidSvg(key), figClass: 'sdfig' };
        }),
      },
      {
        type: 'mix', title: 'Körper im Alltag', items: [
          ['eine Konservendose', 'cylinder'], ['ein Spielwürfel', 'cube'], ['ein Schuhkarton', 'cuboid'], ['eine Eistüte', 'cone'], ['ein Fußball', 'sphere'],
          ['ein Zelt mit dreieckigen Enden', 'prism'], ['ein Turmdach mit vier Dreiecken', 'pyramid'], ['eine Kerze', 'cylinder'], ['ein Ziegelstein', 'cuboid'], ['ein Partyhütchen', 'cone'],
        ].map(([thing, key]) => solidMc(`Welche Form hat ${thing}?`, key, `${thing[0].toUpperCase() + thing.slice(1)} hat die Form ${SOLID_GEN[key]}.`)),
      },
    ],
  },
];
