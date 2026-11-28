// Worlds of the class 6 math app in four parts: angles (2.3, 2.4), triangles (2.5), adding and subtracting
// fractions (3.1, 3.2, workbook pp. 16–19) and multiplying fractions (3.3, 3.4). Terms, examples and task numbers
// follow the textbook, the workbook and the class notes; most levels draw fresh tasks from frac.js and geo.js.
// Never reorder worlds or levels once published; progress is stored per world id and level position.

const mc = (q, right, wrong, x, hint, extra = {}) => ({ q, o: [right, ...wrong], a: 0, x, hint, ...extra });
const sw = (t, ok, x, hint) => ({ kind: 'swipe', t, ok, x, hint, prompt: 'Stimmt das?', yes: 'Stimmt', no: 'Stimmt nicht' });
const ord = (q, items, x, hint) => ({ kind: 'order', q, items, x, hint });
const gen = (title, name, n = 8) => ({ type: 'gen', title, gen: name, n });
const mix = (title, items) => ({ type: 'mix', title, items });

const P1 = 'Teil 1 · Winkel', P2 = 'Teil 2 · Dreiecke', P3 = 'Teil 3 · Brüche addieren und subtrahieren', P4 = 'Teil 4 · Brüche multiplizieren';
const TYPE_NAMES = ANGLE_TYPES.map(t => t[0]);
const typeMc = (q, d, x, hint) => mc(q, typeName(d), shuffle(TYPE_NAMES.filter(t => t !== typeName(d))).slice(0, 3), x || `${d}°: ${typeName(d)} (${typeOf(d)[2]}).`, hint || H_TYPES);

// ---------------------------------------------------------------------------
// Teil 1 · Winkel
// ---------------------------------------------------------------------------
const TERMS_ITEMS = [
  mc('Ein Winkel wird durch zwei Strahlen gebildet. Wie heißt ihr Schnittpunkt?', 'Scheitelpunkt S', ['Mittelpunkt M', 'Eckpunkt E', 'Schnittkante'], 'Der Schnittpunkt heißt Scheitelpunkt S, die Strahlen heißen Schenkel.', ['Das Wort steht auch in der Schreibweise ∢ASB: Der mittlere Buchstabe ist dieser Punkt.']),
  mc('Wie heißen die beiden Strahlen, die einen Winkel bilden?', 'Schenkel', ['Seiten', 'Geraden', 'Radien'], 'Die Strahlen eines Winkels heißen Schenkel.', ['Auch beim gleichschenkligen Dreieck kommt das Wort vor.']),
  mc('In welche Richtung wird der erste Schenkel gedreht, bis er auf dem zweiten liegt?', 'gegen den Uhrzeigersinn', ['im Uhrzeigersinn', 'egal, beide Richtungen', 'gar nicht, er bleibt liegen'], 'Der Winkel entsteht, wenn der Schenkel g gegen den Uhrzeigersinn um S gedreht wird, bis er auf dem Schenkel h liegt.', ['So steht es in deinem Heft vom 7.10.']),
  mc('Schreibweise α = ∢ASB. Welcher Buchstabe steht für den Scheitelpunkt?', 'S, der mittlere Buchstabe', ['A, der erste Buchstabe', 'B, der letzte Buchstabe', 'α'], 'Bei ∢ASB steht der Scheitelpunkt in der Mitte, A und B liegen auf den Schenkeln.', ['Der Scheitelpunkt steht immer in der Mitte.']),
  mc('Wie heißt der griechische Buchstabe <b style="font-size:1.4em">β</b>?', 'beta', ['alpha', 'delta', 'gamma'], 'β heißt beta.', ['α, β, γ, δ, ε entsprechen a, b, c, d, e.']),
  mc('Wie heißt der griechische Buchstabe <b style="font-size:1.4em">γ</b>?', 'gamma', ['delta', 'epsilon', 'phi'], 'γ heißt gamma, der dritte Buchstabe.', ['α, β, γ, δ, ε entsprechen a, b, c, d, e.']),
  mc('Wie heißt der griechische Buchstabe <b style="font-size:1.4em">δ</b>?', 'delta', ['gamma', 'beta', 'epsilon'], 'δ heißt delta, der vierte Buchstabe.', ['α, β, γ, δ, ε entsprechen a, b, c, d, e.']),
  mc('Wie heißt der griechische Buchstabe <b style="font-size:1.4em">ε</b>?', 'epsilon', ['alpha', 'phi', 'delta'], 'ε heißt epsilon.', ['α, β, γ, δ, ε entsprechen a, b, c, d, e.']),
  mc('Wie heißt der griechische Buchstabe <b style="font-size:1.4em">φ</b>?', 'phi', ['beta', 'gamma', 'alpha'], 'φ heißt phi.', ['Er sieht aus wie ein Kreis mit einem Strich hindurch.']),
  mc('Welcher Buchstabe ist <b>alpha</b>?', 'α', ['β', 'γ', 'δ'], 'α heißt alpha, der erste Buchstabe.', ['alpha ist der erste Buchstabe, wie a.']),
];
const LIMIT_ITEMS = [
  sw('Ein Winkel von 90° ist ein spitzer Winkel.', false, 'Genau 90° ist ein rechter Winkel. Spitz ist nur 0° < α < 90°.', ['Gehört die Grenze 90° noch zu den spitzen Winkeln?']),
  sw('Ein Winkel von 180° ist ein stumpfer Winkel.', false, 'Genau 180° ist ein gestreckter Winkel. Stumpf ist 90° < α < 180°.', ['Was ist bei genau 180° besonders?']),
  sw('Ein stumpfer Winkel liegt zwischen 90° und 180°.', true, 'Stumpfer Winkel: 90° < α < 180°, beide Grenzen gehören nicht dazu.', H_TYPES),
  sw('Ein überstumpfer Winkel ist größer als 180° und kleiner als 360°.', true, 'Überstumpfer Winkel: 180° < α < 360°.', H_TYPES),
  sw('Ein Winkel von 360° ist ein überstumpfer Winkel.', false, 'Genau 360° ist der Vollwinkel.', ['Was ist bei genau 360° besonders?']),
  sw('Ein Winkel von 91° ist stumpf.', true, '91° liegt zwischen 90° und 180°: stumpf.', H_TYPES),
  sw('Ein Winkel von 179° ist ein gestreckter Winkel.', false, '179° ist noch stumpf, gestreckt ist nur genau 180°.', H_TYPES),
  mc('Welche Schreibweise für den stumpfen Winkel ist richtig?', '90° < α < 180°', ['90° < 180°', '90° > α > 180°', '90° ≤ α ≤ 180°'], 'Richtig ist 90° < α < 180°: α steht in der Mitte, links und rechts ein Kleiner-Zeichen.', ['α gehört in die Mitte.', 'Die Spitze des Zeichens zeigt zur kleineren Zahl.']),
  mc('Welche Schreibweise für den überstumpfen Winkel ist richtig?', '180° < α < 360°', ['180° = α = 360°', '180° > α < 360°', '180° < 360°'], 'Richtig ist 180° < α < 360°.', ['α gehört in die Mitte, mit zwei Kleiner-Zeichen.']),
  mc('Welche Schreibweise für den spitzen Winkel ist richtig?', '0° < α < 90°', ['0° > α > 90°', 'α < 0° < 90°', '0° < 90° < α'], 'Richtig ist 0° < α < 90°.', ['α gehört in die Mitte.']),
];
const LIFE_ITEMS = [
  typeMc('Der Wurfsektor beim Kugelstoßen hat einen Winkel von 40°. Welcher Winkeltyp ist das?', 40),
  typeMc('Der Schwenkbereich eines Ladekranes beträgt 190°. Welcher Winkeltyp ist das?', 190),
  typeMc('Der Neigungswinkel eines Satteldaches beträgt 38°. Welcher Winkeltyp ist das?', 38),
  typeMc('Der Außenstürmer erzielte ein Tor aus ganz spitzem Winkel. Welcher Winkeltyp?', 10, 'Ein ganz spitzer Winkel ist sehr klein, also ein spitzer Winkel (0° < α < 90°).'),
  typeMc('Ein Mensch hat einen Sehwinkel von 190°. Welcher Winkeltyp ist das?', 190),
  typeMc('Eine Eule hat einen Sehwinkel von 160°. Welcher Winkeltyp ist das?', 160),
  typeMc('Ein Turmfalke hat einen Sehwinkel von 300°. Welcher Winkeltyp ist das?', 300),
  mc('Sehwinkel: Mensch 190°, Hund 250°, Turmfalke 300°, Eule 160°, Krokodil 295°. Wer sieht den kleinsten Bereich?', 'die Eule', ['der Mensch', 'der Hund', 'das Krokodil'], 'Die Eule hat mit 160° als Einzige einen stumpfen Sehwinkel, alle anderen sind überstumpf.', ['Suche die kleinste Zahl.']),
  mc('Sehwinkel: Mensch 190°, Hund 250°, Turmfalke 300°, Eule 160°, Krokodil 295°. Wer sieht den größten Bereich?', 'der Turmfalke', ['das Krokodil', 'der Hund', 'der Mensch'], 'Der Turmfalke sieht 300°, knapp vor dem Krokodil mit 295°.', ['Suche die größte Zahl.']),
  typeMc('Auf der Windrose ist ein Winkel von NW über N bis O markiert, das sind 135°. Welcher Winkeltyp?', 135),
];
const DRAW_STEPS = ord('Zeichne einen Winkel von 40° (1. Möglichkeit). Bringe die Schritte in die richtige Reihenfolge.', ['Scheitelpunkt S und einen Schenkel zeichnen', 'Geodreieck mit 0 am Scheitelpunkt anlegen, Punkt B bei 40° markieren', 'Schenkel durch die Punkte S und B zeichnen, Winkel kennzeichnen'], 'Erst S und ein Schenkel, dann das Geodreieck mit 0 an S anlegen und bei 40° markieren, zum Schluss den zweiten Schenkel durch S und B zeichnen.', ['Ohne Scheitelpunkt kannst du das Geodreieck nicht anlegen.']);
const MEASURE_ITEMS = [
  DRAW_STEPS,
  mc('Wo legst du die 0 des Geodreiecks an, wenn du einen Winkel misst?', 'am Scheitelpunkt S, die Längsseite auf einem Schenkel', ['am Ende eines Schenkels', 'irgendwo auf dem zweiten Schenkel', 'in der Mitte zwischen den Schenkeln'], 'Geodreieck an einen Schenkel mit Null am Scheitelpunkt anlegen, dann die Gradzahl am zweiten Schenkel ablesen.', ['Die 0 liegt in der Mitte der langen Seite des Geodreiecks.']),
  mc('Das Geodreieck hat zwei Skalen, die gegeneinander laufen. Welche liest du ab?', 'die Skala, die an dem angelegten Schenkel mit 0 beginnt', ['immer die äußere Skala', 'immer die innere Skala', 'die Skala mit der größeren Zahl'], 'Man zählt von 0 aus: Du nimmst die Skala, die an dem Schenkel, an dem das Geodreieck liegt, bei 0 anfängt.', ['Prüfe danach: Ist der Winkel spitz, muss die Zahl kleiner als 90 sein.']),
  mc('Du misst einen deutlich spitzen Winkel und liest 130° ab. Was ist passiert?', 'Du hast die falsche Skala abgelesen, richtig sind 50°.', ['Alles richtig, spitze Winkel können 130° haben.', 'Das Geodreieck ist kaputt.', 'Du musst 130° + 90° rechnen.'], 'Ein spitzer Winkel ist kleiner als 90°. Auf der anderen Skala steht an derselben Stelle 180° − 130° = 50°.', ['Wie groß kann ein spitzer Winkel höchstens sein?']),
  mc('Im Buch wird γ so gemessen: erst ein gestreckter Winkel, dann noch 40°. Wie groß ist γ?', '220°', ['140°', '40°', '200°'], 'γ = 180° + 40° = 220°, ein überstumpfer Winkel.', ['Ein gestreckter Winkel hat 180°.']),
  mc('Welche Einheit hat ein Winkel?', 'Grad (°)', ['Zentimeter (cm)', 'Prozent (%)', 'Quadratzentimeter (cm²)'], 'Die Winkeleinheit ist der Grad (1°). Ein rechter Winkel hat 90°, ein gestreckter 180°, der Vollwinkel 360°.', ['Das Zeichen ist ein kleiner Kreis oben an der Zahl.']),
  mc('Wie viel Grad hat ein Vollwinkel?', '360°', ['180°', '100°', '90°'], 'Der Vollwinkel ist ein ganzer Kreis: 360°.', ['Ein gestreckter Winkel ist ein halber Kreis.']),
];
const BOOK_ANGLE_ITEMS = [
  typeMc('Zeichne α = 66°. Welcher Winkeltyp ist das?', 66), typeMc('Zeichne β = 125°. Welcher Winkeltyp ist das?', 125),
  typeMc('Zeichne α = 6°. Welcher Winkeltyp ist das?', 6), typeMc('Zeichne β = 245°. Welcher Winkeltyp ist das?', 245),
  typeMc('Zeichne δ = 325°. Welcher Winkeltyp ist das?', 325), typeMc('Zeichne δ = 145°. Welcher Winkeltyp ist das?', 145),
  typeMc('Zeichne γ = 100°. Welcher Winkeltyp ist das?', 100), typeMc('Zeichne ε = 320°. Welcher Winkeltyp ist das?', 320),
  mc('Wie zeichnest du ε = 320° mit dem Geodreieck am einfachsten?', '360° − 40°: 40° abtragen und den großen Winkel außen herum markieren', ['320° direkt am Geodreieck ablesen', '180° − 140°', '90° + 90° + 40°'], 'Das Geodreieck geht nur bis 180°. Also 360° − 40° = 320° oder 180° + 140° = 320°.', ['Das Geodreieck hat nur Zahlen bis 180°.']),
  mc('Überstumpfer Winkel von 310°, Möglichkeit Ⓐ aus dem Buch: gestreckter Winkel und …', '… ein Winkel von 130° dazu', ['… ein Winkel von 50° dazu', '… ein Winkel von 310° dazu', '… ein Winkel von 90° dazu'], '310° = 180° + 130°. Möglichkeit Ⓑ: 310° = 360° − 50°.', ['Ein gestreckter Winkel hat 180°.']),
];

// ---------------------------------------------------------------------------
// Teil 2 · Dreiecke
// ---------------------------------------------------------------------------
const TRI_FACTS = [
  sw('Ein gleichseitiges Dreieck ist auch gleichschenklig.', true, 'Stimmt: Gleichschenklig heißt „mindestens zwei Seiten sind gleich lang“. Beim gleichseitigen Dreieck sind sogar alle drei gleich lang.', ['Lies genau: mindestens zwei Seiten gleich lang.']),
  sw('Ein rechtwinkliges Dreieck ist auch gleichseitig.', false, 'Im gleichseitigen Dreieck sind alle Winkel 60° groß, ein rechter Winkel (90°) ist da nicht möglich.', ['Wie groß sind die Winkel im gleichseitigen Dreieck?']),
  sw('Ein rechtwinkliges Dreieck kann gleichschenklig sein.', true, 'Stimmt: Sind die beiden Seiten am rechten Winkel gleich lang, ist es rechtwinklig und gleichschenklig (Basiswinkel je 45°).', ['Denk an ein Quadrat, das du entlang der Diagonale halbierst.']),
  sw('Im gleichschenkligen Dreieck sind die beiden Basiswinkel gleich groß.', true, 'Die Schenkel sind gleich lang, die Basiswinkel sind gleich groß.', ['So steht es in deinem Heft vom 4.11.']),
  sw('Im gleichseitigen Dreieck sind alle Winkel 60° groß.', true, 'Alle drei Seiten sind gleich lang und alle Winkel 60° groß, denn 3 · 60° = 180°.', ['3 · 60° = ?']),
  sw('Ein gleichseitiges Dreieck hat drei Symmetrieachsen.', true, 'Stimmt: Durch jede Ecke geht eine Symmetrieachse.', ['Wie viele Arten gibt es, es genau aufeinander zu falten?']),
  sw('Ein gleichschenkliges Dreieck, das nicht gleichseitig ist, hat genau eine Symmetrieachse.', true, 'Die Achse geht durch die Spitze und die Mitte der Basis.', ['Wo kannst du es falten?']),
  sw('Ein Dreieck kann zwei rechte Winkel haben.', false, '90° + 90° = 180°, für den dritten Winkel bliebe nichts übrig.', ['Die drei Winkel ergeben zusammen 180°.']),
  sw('Ein stumpfwinkliges Dreieck hat genau einen stumpfen Winkel.', true, 'Zwei stumpfe Winkel wären zusammen schon mehr als 180°.', ['Wie viel sind zwei Winkel über 90° zusammen?']),
  sw('Ein spitzwinkliges Dreieck hat drei spitze Winkel.', true, 'Spitzwinklig: alle Winkel sind spitze Winkel.', ['So steht es im Buch auf S. 65.']),
  mc('Im gleichschenkligen Dreieck heißen die gleich langen Seiten Schenkel. Wie heißt die dritte Seite?', 'Basis', ['Hypotenuse', 'Grundschenkel', 'Spitze'], 'Die dritte Seite heißt Basis, die Winkel an ihr heißen Basiswinkel.', ['Auf ihr „steht“ das Dreieck.']),
  mc('Wie heißen die beiden Winkel an der Basis eines gleichschenkligen Dreiecks?', 'Basiswinkel', ['Scheitelwinkel', 'Schenkelwinkel', 'Spitzwinkel'], 'Die Winkel an der Basis heißen Basiswinkel, sie sind gleich groß.', ['Sie liegen an der Basis.']),
  mc('Seite a liegt im Dreieck ABC …', '… gegenüber von A (also von B nach C)', ['… zwischen A und B', '… gegenüber von C', '… immer unten'], 'Jede Seite liegt der Ecke mit demselben Buchstaben gegenüber: a = BC, b = AC, c = AB.', ['Kleiner Buchstabe gegenüber vom großen.']),
];
const TRI_BOOK = [
  mc('Buch S. 65 Nr. 5a: Dreieck mit α = 30° und β = 60°. Was für ein Dreieck entsteht?', 'rechtwinklig, denn γ = 90°', ['spitzwinklig, denn γ = 60°', 'stumpfwinklig, denn γ = 120°', 'gleichseitig'], 'γ = 180° − 30° − 60° = 90°: ein rechtwinkliges Dreieck.', ['Berechne γ mit der Winkelsumme 180°.']),
  mc('Buch S. 65 Nr. 5b: α = 40° und β = 70°. Was für ein Dreieck entsteht?', 'spitzwinklig und gleichschenklig, denn γ = 70° = β', ['rechtwinklig, denn γ = 90°', 'stumpfwinklig, denn γ = 110°', 'gleichseitig, denn alle Winkel sind gleich'], 'γ = 180° − 40° − 70° = 70°. Zwei Winkel sind gleich groß, also ist es gleichschenklig, und alle Winkel sind spitz.', ['Berechne γ und vergleiche mit β.']),
  mc('Buch S. 65 Nr. 5c: α = 20° und β = 100°. Was für ein Dreieck entsteht?', 'stumpfwinklig, denn β = 100°', ['spitzwinklig, denn γ = 60°', 'rechtwinklig', 'gleichschenklig'], 'γ = 180° − 20° − 100° = 60°. β ist stumpf, also ist das Dreieck stumpfwinklig.', ['Ist einer der Winkel größer als 90°?']),
  mc('Buch S. 65 Nr. 6: gleichschenkliges Dreieck mit α = β = 75°. Wie groß ist γ?', '30°', ['75°', '105°', '15°'], 'γ = 180° − 75° − 75° = 30°.', ['Winkelsumme 180°.']),
  mc('Beispiel A, S. 65: Ein Winkel im Dreieck ist größer als 90°, alle Seiten sind verschieden lang. Wie heißt das Dreieck?', 'stumpfwinklig, nicht gleichschenklig', ['spitzwinklig und gleichschenklig', 'rechtwinklig', 'stumpfwinklig und gleichseitig'], 'γ > 90°: stumpfwinklig. Alle Seiten unterschiedlich lang: nicht gleichschenklig.', ['Zwei Fragen: Winkel und Seiten.']),
  mc('Reißt du die drei Ecken eines Dreiecks ab und legst sie aneinander, entsteht …', '… ein gestreckter Winkel (180°)', ['… ein rechter Winkel (90°)', '… ein Vollwinkel (360°)', '… ein spitzer Winkel'], 'Die drei Winkel eines Dreiecks ergeben zusammen 180°, einen gestreckten Winkel.', ['Buch S. 64 Nr. 3a.']),
];
const CROSS_FACTS = [
  sw('Zwei sich schneidende Geraden bilden vier Winkel.', true, 'Bei sich schneidenden Geraden entstehen vier Winkel α, β, γ, δ.', ['Zähle die Winkel um den Schnittpunkt.']),
  sw('Gegenüberliegende Winkel an einer Geradenkreuzung sind gleich groß.', true, 'α = γ und β = δ (Beispiel A, S. 56).', ['Dreh das Bild um 180°.']),
  sw('Zwei nebeneinanderliegende Winkel an einer Kreuzung ergeben zusammen 90°.', false, 'Sie ergeben zusammen einen gestreckten Winkel, also 180°.', ['Die beiden Winkel liegen an einer geraden Linie.']),
  sw('Ist an einer Kreuzung ein Winkel 90° groß, sind alle vier Winkel 90° groß.', true, 'Gegenüber auch 90°, daneben 180° − 90° = 90°.', ['Rechne den Nebenwinkel aus.']),
  sw('Die Winkel in einem Viereck ergeben zusammen 360°.', true, 'Stimmt, zum Beispiel im Rechteck 4 · 90° = 360°.', ['Denk an das Rechteck.']),
];

// ---------------------------------------------------------------------------
// Teil 3 und 4 · Brüche. Book and workbook tasks are written as text and computed by calc() in frac.js,
// so no solution is typed by hand. F('3/4') renders a fraction inside a sentence.
// ---------------------------------------------------------------------------
const F = s => termH(parseTerm(s.replace('_', ' ')));
const GAP = '<b class="gap">?</b>';
const eqH = s => ex(...s.split(' ').map(t => t === '?' ? GAP : /\d/.test(t) ? F(t) : t));
const srcH = src => src ? ` <span class="src">${src}</span>` : '';
const H_GAP = ['Rechne rückwärts mit der Gegenrechnung: Aus „+“ wird „−“, aus „−“ wird „+“.', 'Bei verschiedenen Nennern zuerst gleichnamig machen.'];
// A gap task: the equation as printed (mixed numbers as 1_7/18) and the calculation that fills the gap.
function gapq(eq, solve, o = {}) {
  const c = parseCalc(solve), ans = evalCalc(c);
  return fq((o.q || 'Welche Zahl gehört in die Lücke? Kürze, wenn möglich.') + srcH(o.src), eqH(eq) + ' <span class="eq">→</span> ' + GAP, ans, o.x || `Gegenrechnung: ${calcH(c)} = ${niceH(ans)}.`, o.hint || H_GAP, { form: o.form });
}
// A word problem: only the question is shown, the learner sets up the calculation.
const word = (q, src, o = {}) => ({ ...calc(src, { ...o, q }), e: '', unit: o.unit });
// A share of a quantity: "3/4 von 5 kg" is 3/4 · 5, the unit only stands next to the answer.
const part = (a, m, u, src, o = {}) => ({ ...calc(`${a} · ${m}`, { q: o.q || `Berechne ${F(a)} von ${m} ${u}.`, src, x: '„Von“ bedeutet „mal“.', hint: ['„Von“ bedeutet „mal“: Bruch mal Zahl.', 'Zähler mal Zahl, Nenner beibehalten, dann kürzen.'] }), unit: u === 'Kindern' ? 'Kinder' : u });
// Spot the error: the printed result is checked against the computed one.
function chk(lhs, rhs, o = {}) {
  const c = parseCalc(lhs), v = evalCalc(c), r = parseTerm(rhs), ok = r.d !== 0 && fEq(v, r.v);
  return { kind: 'swipe', t: `<span class="fx">${calcH(c)} = ${termH(r)}</span>${o.letter ? ` <span class="src">${o.letter}</span>` : ''}`, ok, x: ok ? `Richtig: ${calcH(c)} = ${niceH(v)}.` : `Falsch, richtig ist ${calcH(c)} = ${niceH(v)}.${o.why ? ' ' + o.why : ''}`, hint: o.hint || ['Rechne selbst nach und vergleiche.', 'Zähler rechnen, Nenner beibehalten, dann kürzen.'], prompt: 'Richtig gerechnet?', yes: 'Richtig', no: 'Falsch' };
}
function betweenMc(src, label) {
  const c = parseCalc(src), v = evalCalc(c), lo = Math.floor(v.n / v.d);
  return mc(`Zwischen welchen benachbarten ganzen Zahlen liegt das Ergebnis? ${calcH(c)}${srcH(label)}`, `${lo} und ${lo + 1}`, [`${lo + 1} und ${lo + 2}`, lo > 0 ? `${lo - 1} und ${lo}` : `${lo + 2} und ${lo + 3}`, `${lo + 3} und ${lo + 4}`], `${calcH(c)} = ${niceH(v, true)} = ${asMixedH(v)}, also liegt es zwischen ${lo} und ${lo + 1}.`, ['Rechne zuerst aus.', 'Wandle in eine gemischte Zahl um: Die Ganzen sind die untere Grenze.']);
}
function moreMc(a, m1, b, m2, u, src) {
  const v1 = fMul(parseTerm(a).v, { n: m1, d: 1 }), v2 = fMul(parseTerm(b).v, { n: m2, d: 1 });
  const A = `${F(a)} von ${m1} ${u}`, B = `${F(b)} von ${m2} ${u}`, first = fVal(v1) > fVal(v2);
  return mc(`Was ist mehr?${srcH(src)}`, first ? A : B, [first ? B : A, 'Beides ist gleich viel.'], `${A} = ${niceH(v1)} ${u}, ${B} = ${niceH(v2)} ${u}.`, ['Rechne beide Anteile aus: „von“ bedeutet „mal“.', 'Vergleiche danach die Ergebnisse, am einfachsten als gemischte Zahlen.']);
}
// A number wall or a magic square: rows of cells, '?' marks the asked cell, '' an empty one.
const gridH = (rows, cls = 'wall') => `<div class="${cls}">${rows.map(r => `<div>${r.map(c => `<span${c === '?' ? ' class="ask"' : c === '' ? ' class="empty"' : ''}>${c === '?' ? '?' : c ? F(c) : ''}</span>`).join('')}</div>`).join('')}</div>`;
const wall = (rows, src, note, solve, o = {}) => ({ ...calc(solve, { q: `${note}${srcH(src)}${gridH(rows, o.cls)}`, hint: o.hint, x: o.x }) });

// 3.1 Gleichnamige Brüche: book S. 73–74 and Check-up S. 101 Nr. 1
const SAME_CONCEPT = [
  mc('Gleichnamige Brüche addieren: Was passiert mit den Nennern?', 'Der Nenner bleibt gleich.', ['Die Nenner werden addiert.', 'Die Nenner werden multipliziert.', 'Der Nenner fällt weg.'], 'Zähler addieren oder subtrahieren, Nenner beibehalten (Basiswissen S. 73).', ['Ein Siebtel plus ein Siebtel sind zwei …?']),
  mc(`Welches Ergebnis ist richtig? ${ex(F('5/7'), PLUS, F('3/7'))}`, mixH(1, 1, 7), [mixH(1, 1, 8), F('8/14'), mixH(1, 3, 7)], `${ex(F('5/7'), PLUS, F('3/7'))} = ${F('8/7')} = ${F('7/7')} + ${F('1/7')} = ${mixH(1, 1, 7)}. Beim Umwandeln bleibt der Nenner 7.`, ['Erst die Zähler addieren, der Nenner bleibt 7.', 'Wie viele Siebtel sind ein Ganzes?']),
  mc(`Welches Ergebnis ist fertig gekürzt? ${ex(F('5/9'), MINUS, F('2/9'))}`, F('1/3'), [F('3/9'), F('3/0'), F('7/9')], `${F('3/9')} ist richtig gerechnet, aber noch nicht fertig: 3 und 9 lassen sich durch 3 teilen, also ${F('1/3')}.`, ['Rechne erst aus.', 'Haben Zähler und Nenner einen gemeinsamen Teiler?']),
  mc(`Wie schreibt man ${F('13/8')} als gemischte Zahl?`, mixH(1, 5, 8), [mixH(1, 5, 13), mixH(5, 1, 8), mixH(1, 3, 8)], `8 Achtel sind ein Ganzes, es bleiben 5 Achtel übrig: ${mixH(1, 5, 8)}.`, ['Wie oft passt 8 in 13?', 'Der Rest bleibt über dem Nenner 8 stehen.']),
];
const SAME_BOOK = [
  calc('3/10 + 3/10', { src: 'S. 73 Beispiel A' }),
  calc('13/8 − 3/8', { src: 'S. 73 Beispiel A', form: 'mixed' }),
  calc('3/4 + 3/4', { src: 'S. 74 Nr. 6', form: 'mixed' }),
  calc('8/12 + 7/12', { src: 'S. 74 Nr. 6', form: 'mixed' }),
  calc('3/5 + 4/5 + 2/5', { src: 'S. 74 Nr. 6', form: 'mixed' }),
  calc('17/20 + 13/20', { src: 'S. 74 Nr. 6', form: 'mixed' }),
  calc('5/12 + 4/12 + 7/12', { src: 'S. 74 Nr. 7' }),
  calc('11/15 − 2/15 − 6/15', { src: 'S. 74 Nr. 7' }),
  calc('7/12 + 2/12 − 9/12', { src: 'S. 74 Nr. 7' }),
  calc('35/17 − 20/17 + 2/17', { src: 'S. 74 Nr. 7' }),
  calc('5/6 + 3/6', { src: 'S. 74 Nr. 9', unit: 'h' }),
  calc('5/8 + 7/8 + 6/8', { src: 'S. 74 Nr. 9', unit: 'kg' }),
  calc('290/100 − 50/100 − 70/100', { src: 'S. 74 Nr. 9', unit: 'm' }),
];
const SAME_CHECK = [
  calc('3/4 − 1/4', { src: 'Check-up S. 101 Nr. 1a' }),
  calc('2/5 + 3/5 − 1/5', { src: 'Check-up S. 101 Nr. 1b' }),
  calc('3/8 − 1/8 + 7/8', { src: 'Check-up S. 101 Nr. 1c' }),
  calc('5/3 + 2/3 − 4/3', { src: 'Check-up S. 101 Nr. 1d' }),
  calc('8/9 − 2/9', { src: 'Check-up S. 101' }),
];

// 3.2 Ungleichnamige Brüche: book S. 76–78 and Check-up S. 101 Nr. 1–5
const UNLIKE_CONCEPT = [
  mc(`Was ist der Hauptnenner von ${F('1/4')} und ${F('1/6')}?`, '12', ['24', '10', '6'], 'Vielfache von 6: 6, 12, … 12 ist auch durch 4 teilbar. 24 geht auch, ist aber nicht der kleinste.', ['Der Hauptnenner ist das kleinste gemeinsame Vielfache (kgV) der Nenner.']),
  mc(`Was ist der Hauptnenner von ${F('11/18')} und ${F('7/30')}?`, '90', ['540', '48', '180'], 'Vielfache von 30: 30, 60, 90. 90 ist auch durch 18 teilbar (Kasten S. 78).', ['Schreibe die Vielfachen von 30 auf, bis eines durch 18 teilbar ist.']),
  mc(`Womit erweiterst du ${F('3/5')}, um auf den Nenner 15 zu kommen?`, 'mit 3', ['mit 10', 'mit 5', 'mit 15'], `5 · 3 = 15, also ${F('3/5')} = ${frH('3 · 3', '5 · 3')} = ${F('9/15')}.`, ['5 mal wie viel ergibt 15?']),
  mc(`Welche Rechnung ist richtig? ${ex(F('2/5'), PLUS, F('3/8'))}`, F('31/40'), [F('5/13'), F('5/40'), F('5/8')], `Hauptnenner 40: ${F('16/40')} + ${F('15/40')} = ${F('31/40')} (S. 77 Nr. 10).`, H_UNLIKE),
];
const UNLIKE_ERRORS = [
  chk('2/5 + 3/8', '5/13', { letter: 'S. 77 Nr. 10', why: 'Hier wurden Zähler und Nenner einfach addiert.' }),
  chk('2/5 + 3/8', '5/8', { letter: 'S. 77 Nr. 10', why: 'Hier wurden nur die Zähler addiert, ohne die Brüche gleichnamig zu machen.' }),
  chk('2/5 + 3/8', '5/40', { letter: 'S. 77 Nr. 10', why: 'Der Nenner 40 stimmt, aber die Zähler wurden nicht mit erweitert.' }),
  chk('2/5 + 3/8', '31/40', { letter: 'S. 77 Nr. 10' }),
  sw(`Ina rechnet ${ex(F('7/8'), MINUS, F('7/12'))} = ${F('84/96')} − ${F('56/96')} = ${F('28/96')} und ist fertig.`, false, `Der Wert stimmt, aber ${F('28/96')} lässt sich noch kürzen: ${F('7/24')}. Mit dem Hauptnenner 24 wie bei Oliver bleiben die Zahlen klein (S. 77 Nr. 8).`, ['Lässt sich 28/96 noch kürzen?', 'Ist 96 der kleinste gemeinsame Nenner von 8 und 12?']),
  sw(`Oliver rechnet ${ex(F('7/8'), MINUS, F('7/12'))} = ${F('21/24')} − ${F('14/24')} = ${F('7/24')}.`, true, `Stimmt: 24 ist der Hauptnenner von 8 und 12 (S. 77 Nr. 8).`, ['Prüfe: 8 · 3 = 24 und 12 · 2 = 24.']),
];
const UNLIKE_BOOK = [
  calc('2/3 + 1/4', { src: 'S. 76 Nr. 4' }), calc('7/8 − 1/3', { src: 'S. 76 Nr. 4' }), calc('5/6 − 2/5', { src: 'S. 76 Nr. 4' }),
  calc('1/4 + 2/9', { src: 'S. 76 Nr. 4' }), calc('7/8 − 4/5', { src: 'S. 76 Nr. 4' }), calc('6/11 + 3/4', { src: 'S. 76 Nr. 4' }),
  calc('3/8 + 1/4', { src: 'S. 76 Nr. 5' }), calc('5/6 − 7/12', { src: 'S. 76 Nr. 5' }), calc('7/10 + 23/100', { src: 'S. 76 Nr. 5' }),
  calc('3/4 − 1/8', { src: 'S. 77 Nr. 9', unit: 'kg' }), calc('2/5 + 1/4', { src: 'S. 77 Nr. 9', unit: 'm' }), calc('1/6 + 1/4', { src: 'S. 77 Nr. 9', unit: 'h' }),
];
const UNLIKE_MAIN = [
  calc('11/18 + 7/30', { src: 'S. 78 Kasten' }),
  calc('3/4 − 1/6', { src: 'S. 78 Nr. 17' }), calc('1/6 + 3/8', { src: 'S. 78 Nr. 17' }), calc('2/5 + 3/10', { src: 'S. 78 Nr. 17' }),
  calc('7/20 + 3/25', { src: 'S. 78 Nr. 17' }), calc('13/18 − 5/12', { src: 'S. 78 Nr. 17' }), calc('5/18 − 1/42', { src: 'S. 78 Nr. 17' }),
  calc('11/40 + 7/32', { src: 'S. 78 Nr. 17' }),
  word('Mixgetränk: 1/8 l + 1/4 l + 7/10 l. Passt das in eine 1-l-Flasche? Wie viel Liter sind es?', '1/8 + 1/4 + 7/10', { src: 'S. 78 Nr. 19', unit: 'l', x: 'Das ist mehr als 1 l, es passt also nicht in die Flasche.', hint: ['Addiere die drei Mengen, Hauptnenner 40.', 'Vergleiche danach mit 1 l.'] }),
];
const UNLIKE_GAPS = [
  gapq('3/8 + ? = 7/8', '7/8 − 3/8', { src: 'S. 77 Nr. 7' }), gapq('1/3 + ? = 1/2', '1/2 − 1/3', { src: 'S. 77 Nr. 7' }),
  gapq('9/10 − ? = 2/5', '9/10 − 2/5', { src: 'S. 77 Nr. 7' }), gapq('? − 1/4 = 1/5', '1/5 + 1/4', { src: 'S. 77 Nr. 7' }),
  gapq('? + 1/7 = 1/2', '1/2 − 1/7', { src: 'S. 77 Nr. 7' }), gapq('7/8 − ? = 1/4', '7/8 − 1/4', { src: 'S. 77 Nr. 7' }),
  gapq('? + 3/10 = 3/4', '3/4 − 3/10', { src: 'S. 77 Nr. 15', q: 'Zahlenraten: Welche Zahl ist gesucht?' }),
  gapq('? − 2/3 = 3/2', '3/2 + 2/3', { src: 'S. 77 Nr. 15', q: 'Zahlenraten: Welche Zahl ist gesucht?' }),
  gapq('7/10 − ? = 2/5', '7/10 − 2/5', { src: 'Check-up S. 101 Nr. 3a' }), gapq('3/8 + ? = 3/4', '3/4 − 3/8', { src: 'Check-up S. 101 Nr. 3b' }),
  gapq('? − 1/6 = 2/3', '2/3 + 1/6', { src: 'Check-up S. 101 Nr. 3c' }), gapq('? + 3/10 = 4/5', '4/5 − 3/10', { src: 'Check-up S. 101 Nr. 3d' }),
];
const UNLIKE_CHECK = [
  calc('1/2 − 1/3 + 1/6', { src: 'Check-up S. 101 Nr. 1f' }), calc('1/2 + 1/4 + 1/8', { src: 'Check-up S. 101 Nr. 1g' }),
  calc('2/3 + 5/18', { src: 'Check-up S. 101 Nr. 2a' }), calc('3/4 − 3/7', { src: 'Check-up S. 101 Nr. 2b' }),
  calc('5/12 + 1/5', { src: 'Check-up S. 101 Nr. 2c' }), calc('7/8 − 7/16', { src: 'Check-up S. 101 Nr. 2e' }),
  calc('3/8 + 1/6', { src: 'Check-up S. 101 Nr. 2f' }), calc('2/3 + 3/4', { src: 'Check-up S. 101 Nr. 2g' }),
  calc('9/10 − 3/5 + 1/2', { src: 'Check-up S. 101 Nr. 2h' }), calc('2/3 + 3/8 − 5/6', { src: 'Check-up S. 101 Nr. 2i' }),
  calc('3/4 + 7/10 − 1/2', { src: 'Check-up S. 101 Nr. 2k' }), calc('5/6 − 4/9 + 2/3', { src: 'Check-up S. 101 Nr. 2l' }),
  sw(`Annika fliegt in den Urlaub. Erst sind ${F('2/3')} des Fluges geschafft, später weitere ${F('2/7')}. Annika denkt: „Jetzt sind wir bald da.“ Hat sie recht?`, true, `${ex(F('2/3'), PLUS, F('2/7'))} = ${F('14/21')} + ${F('6/21')} = ${F('20/21')}. Es fehlt nur noch ${F('1/21')} (Check-up Nr. 4).`, ['Addiere die beiden Anteile.', 'Wie viel fehlt dann noch bis zum Ganzen?']),
  sw(`Leon: „Meine Großeltern haben ${F('2/5')} meines Fahrrads bezahlt und meine Eltern ${F('2/3')}.“ Kann das stimmen?`, false, `${ex(F('2/5'), PLUS, F('2/3'))} = ${F('6/15')} + ${F('10/15')} = ${F('16/15')}, das ist mehr als das ganze Fahrrad (Check-up Nr. 5).`, ['Addiere die beiden Anteile.', 'Mehr als 1 Ganzes geht nicht.']),
];

// Gemischte Zahlen: book S. 77–78 and Check-up S. 101 Nr. 6
const MIXED_CONCEPT = [
  mc(`Wie viel ist ${mixH(2, 3, 4)} als Bruch?`, F('11/4'), [F('9/4'), F('6/4'), F('23/4')], `2 Ganze sind ${F('8/4')}, dazu ${F('3/4')}: ${F('11/4')}. Kurz: 2 · 4 + 3 = 11.`, ['Ganze mal Nenner plus Zähler.']),
  mc(`Welche Zahl ist ${F('17/5')}?`, mixH(3, 2, 5), [mixH(2, 7, 5), mixH(3, 2, 17), mixH(3, 5, 2)], `17 : 5 = 3 Rest 2, also ${mixH(3, 2, 5)}. Der Nenner bleibt 5.`, ['Wie oft passt 5 in 17?', 'Der Rest wird der Zähler, der Nenner bleibt.']),
  mc(`So klappt es immer (Check-up S. 101): Vor dem Rechnen mit gemischten Zahlen …`, '… in Brüche umwandeln.', ['… die Brüche weglassen.', '… nur die Ganzen rechnen.', '… die Nenner addieren.'], `Zum Beispiel ${mixH(4, 1, 3)} − ${mixH(1, 5, 6)} = ${F('13/3')} − ${F('11/6')} = ${F('26/6')} − ${F('11/6')} = ${F('15/6')} = ${mixH(2, 1, 2)}.`, ['Steht so in der Zusammenfassung auf S. 101.']),
];
const MIXED_BOOK = [
  calc('2 3/4 + 4 7/10', { src: 'S. 77 Nr. 12', form: 'mixed' }), calc('7 1/6 + 4 3/4', { src: 'S. 77 Nr. 12', form: 'mixed' }),
  calc('3 4/5 + 1 2/3', { src: 'S. 77 Nr. 12', form: 'mixed' }), calc('3 1/10 − 1 2/3', { src: 'S. 77 Nr. 13', form: 'mixed' }),
  calc('2 1/4 + 5 1/4', { src: 'S. 77 Nr. 14', form: 'mixed' }), calc('5 5/8 − 2 1/2', { src: 'S. 77 Nr. 14', form: 'mixed' }),
  calc('4 2/3 + 2 3/5', { src: 'S. 77 Nr. 14', form: 'mixed' }), calc('5 7/10 − 2 1/4', { src: 'S. 77 Nr. 14', form: 'mixed' }),
  calc('3 1/6 + 2 3/4', { src: 'S. 77 Nr. 14', form: 'mixed' }), calc('5 1/8 − 2 1/3', { src: 'S. 77 Nr. 14', form: 'mixed' }),
  calc('7 + 2/7', { src: 'S. 78 Nr. 16', form: 'mixed' }), calc('3 − 1 3/5', { src: 'S. 78 Nr. 16', form: 'mixed' }),
  calc('10 2/9 − 3 2/9', { src: 'S. 78 Nr. 16', form: 'mixed' }),
];
const MIXED_CHECK = [
  calc('4 1/3 − 1 5/6', { src: 'Check-up S. 101', form: 'mixed' }),
  calc('4 3/4 + 3 1/6', { src: 'Check-up S. 101 Nr. 6a', form: 'mixed' }), calc('4 5/9 − 2 1/2', { src: 'Check-up S. 101 Nr. 6b', form: 'mixed' }),
  calc('8 − 6 3/8', { src: 'Check-up S. 101 Nr. 6c', form: 'mixed' }), calc('6 5/9 − 2', { src: 'Check-up S. 101 Nr. 6d', form: 'mixed' }),
  calc('2 1/3 + 3 8/9', { src: 'Check-up S. 101 Nr. 6e', form: 'mixed' }),
];

// Arbeitsheft S. 16–19, page by page
const AH16_CALC = [
  calc('1/4 + 2/4', { src: 'AH S. 16 Nr. 1a' }),
  calc('5/7 + 3/7', { src: 'AH S. 16 Nr. 1b', traps: [{ v: fr(9, 8), hint: `Beim Umwandeln bleibt der Nenner 7: ${F('8/7')} = ${F('7/7')} + ${F('1/7')} = ${mixH(1, 1, 7)}.` }] }),
  calc('7/20 + 4/20 − 1/20', { src: 'AH S. 16 Nr. 1c' }),
  calc('5/9 − 2/9', { src: 'AH S. 16 Nr. 1d' }),
  calc('15/7 − 8/7', { src: 'AH S. 16 Nr. 1e' }),
  calc('13/14 − 5/14 + 4/14', { src: 'AH S. 16 Nr. 1f', traps: [{ v: fr(11, 14), hint: 'Rechne die Zähler noch einmal Schritt für Schritt: 13 − 5 = 8, dann 8 + 4.' }] }),
  calc('5/12 + 3/12', { src: 'AH S. 16 Nr. 1g' }),
  calc('9/11 − 5/11', { src: 'AH S. 16 Nr. 1h' }),
  calc('7/10 − 3/10 − 2/10', { src: 'AH S. 16 Nr. 1i' }),
  calc('1/2 + 5/2', { src: 'AH S. 16 Nr. 2a', unit: 'kg' }),
  calc('7/3 + 6/3', { src: 'AH S. 16 Nr. 2b', unit: 'm' }),
  calc('9/10 − 3/10 − 4/10', { src: 'AH S. 16 Nr. 2c', unit: 'm' }),
  calc('7/4 − 5/4', { src: 'AH S. 16 Nr. 2d', unit: 'kg' }),
  calc('9/4 − 6/4', { src: 'AH S. 16 Nr. 2e', unit: 'h' }),
  calc('5/12 + 8/12 − 13/12', { src: 'AH S. 16 Nr. 2f', unit: 'h' }),
];
const AH16_ERR = [
  chk('3/13 + 10/13', '1', { letter: 'S' }), chk('2/11 + 6/11', '8/22', { letter: 'N', why: 'Der Nenner wird nicht addiert.' }),
  chk('1/3 + 1/3', '2 1/3', { letter: 'R' }), chk('5/4 − 1/4', '4/0', { letter: 'N', why: 'Der Nenner bleibt 4, und durch 0 kann man nicht teilen.' }),
  chk('5/6 − 2/6 − 1/6', '1/3', { letter: 'I' }), chk('4/7 + 8/7', '12/7', { letter: 'T' }),
  chk('2/9 + 5/9', '7/18', { letter: 'E', why: 'Der Nenner wird nicht addiert.' }), chk('5/9 + 7/9', '1 1/3', { letter: 'M' }),
  chk('4/5 + 4/5', '4/5', { letter: 'N' }), chk('6/7 + 6/7', '1 5/7', { letter: 'A' }),
  chk('5/8 + 5/8', '5/16', { letter: 'E', why: 'Die Zähler werden addiert, der Nenner bleibt.' }), chk('11/17 + 5/17 − 16/17', '0', { letter: 'K' }),
  mc('AH S. 16 Nr. 3: Die Buchstaben der falsch gerechneten Aufgaben ergeben ein Wort. Welches?', 'RENNEN', ['SITMAK', 'NENNER', 'TRENNEN'], 'Falsch sind die Aufgaben mit N, R, N, E, N, E. Daraus wird RENNEN.', ['Sammle nur die Buchstaben der falschen Aufgaben.', 'Es sind sechs Buchstaben, drei davon sind N.']),
];
const AH16_GAP = [
  gapq('4/13 + ? = 18/13', '18/13 − 4/13', { src: 'AH S. 16 Nr. 4a', q: `Welchen Bruch muss man zu ${F('4/13')} addieren, um ${F('18/13')} zu erhalten?` }),
  word(`Wie viel fehlt ${F('5/3')} zu 3 Ganzen?`, '3 − 5/3', { src: 'AH S. 16 Nr. 4b', hint: [`Schreibe 3 Ganze als Drittel: 3 = ${F('9/3')}.`, `Dann ${F('9/3')} − ${F('5/3')}.`] }),
  word(`Welchen Bruch muss man von der Summe aus ${F('5/6')} und ${F('7/6')} subtrahieren, um ${F('1/6')} zu erhalten?`, '5/6 + 7/6 − 1/6', { src: 'AH S. 16 Nr. 4c', hint: ['Berechne zuerst die Summe.', `Was muss man davon abziehen, damit ${F('1/6')} übrig bleibt?`] }),
  betweenMc('2/4 + 5/4', 'AH S. 16 Nr. 5a'), betweenMc('22/18 + 17/18', 'AH S. 16 Nr. 5b'), betweenMc('23/2 − 14/2', 'AH S. 16 Nr. 5c'),
  betweenMc('12/9 + 5/9', 'AH S. 16 Nr. 5d'), betweenMc('3/5 + 13/5', 'AH S. 16 Nr. 5e'), betweenMc('15/3 − 2/3', 'AH S. 16 Nr. 5f'),
];
const W16 = ['30/17', '14/17', '7/17', '2/17', '1/17'];
const AH16_WALL = [
  wall([['1'], ['', ''], ['', '', ''], ['?', '', '', ''], W16], 'AH S. 16 Nr. 6a', 'Rechenmauer: In der zweiten Reihe von unten wird addiert. Welcher Stein kommt über die ersten beiden?', '30/17 + 14/17'),
  wall([['1'], ['', ''], ['', '', ''], ['44/17', '?', '', ''], W16], 'AH S. 16 Nr. 6a', 'In der zweiten Reihe von unten wird addiert. Welcher Stein kommt über 14/17 und 7/17?', '14/17 + 7/17'),
  wall([['1'], ['', ''], ['?', '', ''], ['44/17', '21/17', '9/17', '3/17'], W16], 'AH S. 16 Nr. 6a', 'In der dritten Reihe wird subtrahiert: linker Stein minus rechter Stein.', '44/17 − 21/17'),
  wall([['1'], ['?', ''], ['23/17', '12/17', '6/17'], ['44/17', '21/17', '9/17', '3/17'], W16], 'AH S. 16 Nr. 6a', 'In der vierten Reihe wird wieder addiert.', '23/17 + 12/17'),
  wall([['?'], ['35/17', '18/17'], ['23/17', '12/17', '6/17'], ['44/17', '21/17', '9/17', '3/17'], W16], 'AH S. 16 Nr. 6a', 'Ganz oben wird subtrahiert. Stimmt die Spitze mit 1?', '35/17 − 18/17'),
];
const AH17_CALC = [
  calc('1/2 + 3/4', { src: 'AH S. 17 Nr. 1a' }), calc('1/6 + 5/12', { src: 'AH S. 17 Nr. 1b' }), calc('3/8 − 1/4', { src: 'AH S. 17 Nr. 1c' }),
  calc('3/4 − 5/12', { src: 'AH S. 17 Nr. 1d' }), calc('2/3 + 7/18 − 8/9', { src: 'AH S. 17 Nr. 1e' }), calc('7/8 − 1/2 − 1/4', { src: 'AH S. 17 Nr. 1f' }),
  calc('3 + 2/5', { src: 'AH S. 17 Nr. 2a', form: 'mixed' }), calc('2 − 3/7', { src: 'AH S. 17 Nr. 2b', form: 'mixed' }), calc('19/4 − 4', { src: 'AH S. 17 Nr. 2c' }),
  calc('5 − 2 3/4', { src: 'AH S. 17 Nr. 2d', form: 'mixed' }), calc('9 − 5 2/5', { src: 'AH S. 17 Nr. 2e', form: 'mixed' }), calc('13/3 − 3', { src: 'AH S. 17 Nr. 2f', form: 'mixed' }),
];
const AH17_MIXED = [
  calc('1 1/8 + 4 3/8', { src: 'AH S. 17 Nr. 3a', form: 'mixed' }), calc('6 3/4 + 2 5/8', { src: 'AH S. 17 Nr. 3b', form: 'mixed' }),
  calc('5 2/3 − 3 1/6', { src: 'AH S. 17 Nr. 3c', form: 'mixed' }), calc('4 2/5 − 2 7/10', { src: 'AH S. 17 Nr. 3d', form: 'mixed' }),
  calc('3 1/2 + 6 3/8', { src: 'AH S. 17 Nr. 3e', form: 'mixed' }), calc('3 3/4 − 2 5/12', { src: 'AH S. 17 Nr. 3f', form: 'mixed' }),
  calc('3 + 1/2 + 3/4', { src: 'AH S. 17 Nr. 6a', form: 'mixed' }), calc('10/18 + 2/9 − 2/3', { src: 'AH S. 17 Nr. 6b' }),
  calc('5/4 − 9/24 − 3/8', { src: 'AH S. 17 Nr. 6c' }), calc('7/10 + 5/20 + 1/5', { src: 'AH S. 17 Nr. 6d' }),
  calc('11/3 − 2 + 5/6', { src: 'AH S. 17 Nr. 6e', form: 'mixed' }), calc('4 2/5 − 3 9/10', { src: 'AH S. 17 Nr. 6f' }),
];
const CMP4 = r => fVal(r) < .25 ? 'kleiner als ' + F('1/4') : fEq(r, { n: 1, d: 4 }) ? 'genau ' + F('1/4') : fVal(r) < .5 ? `zwischen ${F('1/4')} und ${F('1/2')}` : fEq(r, { n: 1, d: 2 }) ? 'genau ' + F('1/2') : 'größer als ' + F('1/2');
const cmpMc = (src, label) => {
  const c = parseCalc(src), r = evalCalc(c), right = CMP4(r);
  const all = ['kleiner als ' + F('1/4'), 'genau ' + F('1/4'), `zwischen ${F('1/4')} und ${F('1/2')}`, 'genau ' + F('1/2'), 'größer als ' + F('1/2')];
  return mc(`Wie groß ist das Ergebnis? ${calcH(c)}${srcH(label)}`, right, shuffle(all.filter(a => a !== right)).slice(0, 3), `${calcH(c)} = ${niceH(r)}, also ${right}.`, ['Rechne zuerst aus.', `Vergleiche dann mit ${F('1/4')} und ${F('1/2')}, zum Beispiel mit demselben Nenner.`]);
};
const AH17_WORD = [
  word(`Mias Fruchtcocktail besteht zu ${F('1/4')} aus Orangensaft, ${F('3/16')} aus Kirschsaft und ${F('1/8')} aus Ananassaft. Der Rest ist Wasser. Wie groß ist der Anteil Wasser?`, '1 − 1/4 − 3/16 − 1/8', { src: 'AH S. 17 Nr. 4a', hint: [`Das ganze Glas ist 1 = ${F('16/16')}.`, 'Zieh alle drei Säfte davon ab, Hauptnenner 16.'] }),
  word(`Michael kauft ${F('3/4')} kg Äpfel, ${mixH(1, 1, 2)} kg Kartoffeln und ${F('1/4')} kg Möhren. Wie viel wiegt der Einkauf?`, '3/4 + 1 1/2 + 1/4', { src: 'AH S. 17 Nr. 4b', unit: 'kg', form: 'mixed', hint: ['Addiere alle drei Gewichte.', `Tipp: ${F('3/4')} + ${F('1/4')} ist schon ein Ganzes.`] }),
  word(`Bernd kauft ${F('2/3')} l grüne, ${F('5/12')} l gelbe und ${F('5/6')} l rote Farbe. Wie viel Liter sind es zusammen?`, '2/3 + 5/12 + 5/6', { src: 'AH S. 17 Nr. 4c', unit: 'l', form: 'mixed', hint: ['Addiere die drei Mengen.', 'Der Hauptnenner von 3, 12 und 6 ist 12.'] }),
  calc('1/2 + 7/16', { src: 'AH S. 17 Nr. 5a Tabelle' }), calc('5/8 + 5/24', { src: 'AH S. 17 Nr. 5a Tabelle' }),
  calc('17/12 − 23/36', { src: 'AH S. 17 Nr. 5b Tabelle' }), calc('7/6 − 15/24', { src: 'AH S. 17 Nr. 5b Tabelle' }),
  cmpMc('5/6 − 1/2', 'AH S. 17 Nr. 7'), cmpMc('1/4 + 1/2 − 1/8', 'AH S. 17 Nr. 7'), cmpMc('4/6 + 1/12 − 2/3', 'AH S. 17 Nr. 7'), cmpMc('1/2 − 1/3 + 1/12', 'AH S. 17 Nr. 7'),
];
const AH18_CALC = [
  calc('1/4 + 1/6', { src: 'AH S. 18 Nr. 1a' }), calc('3/6 + 2/8', { src: 'AH S. 18 Nr. 1b' }), calc('11/12 + 5/36', { src: 'AH S. 18 Nr. 1c' }),
  calc('5/7 − 1/2', { src: 'AH S. 18 Nr. 1d' }), calc('5/3 − 1/7', { src: 'AH S. 18 Nr. 1e' }), calc('5/4 − 5/9', { src: 'AH S. 18 Nr. 1f' }),
  calc('1/2 + 2/3 + 3/4', { src: 'AH S. 18 Nr. 2a' }), calc('4/3 − 4/9 − 1/6', { src: 'AH S. 18 Nr. 2b' }), calc('7/10 + 4/15 − 3/5', { src: 'AH S. 18 Nr. 2c' }),
  calc('1/3 + 3/4 + 7/12', { src: 'AH S. 18 Nr. 2d' }), calc('13/6 + 7/12 − 5/8', { src: 'AH S. 18 Nr. 2e' }), calc('5/3 − 5/8 + 3/4', { src: 'AH S. 18 Nr. 2f' }),
];
const VOTE = `Wahl in Bruchhausen: A-Partei ${F('1/5')}, B-Partei ${F('1/3')}, C-Partei ${F('1/4')}, D-Partei ${F('3/20')}, der Rest sind sonstige Parteien.`;
const AH18_CHAIN = [
  word(`${VOTE} Wie groß ist der Anteil von A und B zusammen?`, '1/5 + 1/3', { src: 'AH S. 18 Nr. 3a', hint: ['Addiere die Anteile von A und B.', 'Hauptnenner 15.'] }),
  word(`${VOTE} Wie groß ist der Anteil von C und D zusammen?`, '1/4 + 3/20', { src: 'AH S. 18 Nr. 3b', hint: ['Addiere die Anteile von C und D.', 'Hauptnenner 20.'] }),
  word(`${VOTE} Welchen Anteil haben A, B und C zusammen?`, '1/5 + 1/3 + 1/4', { src: 'AH S. 18 Nr. 3c', hint: ['Addiere drei Anteile.', 'Hauptnenner 60.'] }),
  word(`${VOTE} Welcher Anteil entfällt auf sonstige Parteien?`, '1 − 1/5 − 1/3 − 1/4 − 3/20', { src: 'AH S. 18 Nr. 3d', hint: ['Alle zusammen sind 1 Ganzes.', 'Zieh alle vier Parteien von 1 ab, Hauptnenner 60.'] }),
  calc('4 7/12 − 6/8', { src: 'AH S. 18 Nr. 4 · T', form: 'mixed', q: 'Rechenkette: Das Ergebnis ist die erste Zahl der nächsten Aufgabe.' }),
  calc('3 5/6 − 1 2/9', { src: 'AH S. 18 Nr. 4 · N', form: 'mixed', q: 'Rechenkette: Das Ergebnis ist die erste Zahl der nächsten Aufgabe.' }),
  calc('2 11/18 − 2/12', { src: 'AH S. 18 Nr. 4 · E', form: 'mixed', q: 'Rechenkette: Das Ergebnis ist die erste Zahl der nächsten Aufgabe.' }),
  calc('2 4/9 − 1 1/15', { src: 'AH S. 18 Nr. 4 · Z', form: 'mixed', q: 'Rechenkette: Das Ergebnis ist die erste Zahl der nächsten Aufgabe.' }),
  calc('1 17/45 − 5/18', { src: 'AH S. 18 Nr. 4 · O', form: 'mixed', q: 'Rechenkette: Das Ergebnis ist die erste Zahl der nächsten Aufgabe.' }),
  calc('1 1/10 − 3/15', { src: 'AH S. 18 Nr. 4 · R', form: 'mixed', q: 'Rechenkette: Das Ergebnis ist die erste Zahl der nächsten Aufgabe.' }),
  calc('9/10 − 3/4', { src: 'AH S. 18 Nr. 4 · P', q: 'Rechenkette: die letzte Aufgabe.' }),
  mc('AH S. 18 Nr. 4: Die Rechenkette lief über T, N, E, Z, O, R, P. Rückwärts gelesen ergibt das welches Wort?', 'PROZENT', ['PRONETZ', 'ZENTROP', 'TENZORP'], 'T-N-E-Z-O-R-P rückwärts gelesen: PROZENT.', ['Lies die Buchstaben von hinten nach vorn.']),
];
const W18A = ['1/18', '5/36', '1/12', '7/36', '1/9'], W18B = ['31/12', '5/4', '1/2', '1/6', '1/10'];
const AH18_WALL = [
  wall([['2'], ['', ''], ['', '', ''], ['?', '', '', ''], W18A], 'AH S. 18 Nr. 5a', 'Additionsmauer: Die Summe zweier Nachbarn kommt in den Stein darüber.', '1/18 + 5/36'),
  wall([['2'], ['', ''], ['', '', ''], ['7/36', '?', '', ''], W18A], 'AH S. 18 Nr. 5a', 'Additionsmauer: Welcher Stein kommt über 5/36 und 1/12?', '5/36 + 1/12'),
  wall([['2'], ['', ''], ['?', '', ''], ['7/36', '2/9', '5/18', '11/36'], W18A], 'AH S. 18 Nr. 5a', 'Additionsmauer: die dritte Reihe.', '7/36 + 2/9'),
  wall([['2'], ['?', ''], ['5/12', '1/2', '7/12'], ['7/36', '2/9', '5/18', '11/36'], W18A], 'AH S. 18 Nr. 5a', 'Additionsmauer: die vierte Reihe.', '5/12 + 1/2'),
  wall([W18B, ['?', '', '', ''], ['', '', ''], ['', ''], ['1/60']], 'AH S. 18 Nr. 5b', 'Subtraktionsmauer auf dem Kopf: linker Stein minus rechter Stein kommt in den Stein darunter.', '31/12 − 5/4'),
  wall([W18B, ['4/3', '3/4', '1/3', '1/15'], ['', '?', ''], ['', ''], ['1/60']], 'AH S. 18 Nr. 5b', 'Subtraktionsmauer: Welcher Stein kommt unter 3/4 und 1/3?', '3/4 − 1/3'),
  wall([W18B, ['4/3', '3/4', '1/3', '1/15'], ['7/12', '5/12', '4/15'], ['', '?'], ['1/60']], 'AH S. 18 Nr. 5b', 'Subtraktionsmauer: die vierte Reihe.', '5/12 − 4/15'),
];
const AH19 = [
  calc('4/9 − 2/6 + 1/3', { src: 'AH S. 19 Nr. 1a' }), calc('7/12 + 5/8 − 5/6', { src: 'AH S. 19 Nr. 1b' }), calc('20/9 − 5/6 − 3/4', { src: 'AH S. 19 Nr. 1c' }),
  calc('31/5 − 7/6 + 2/15', { src: 'AH S. 19 Nr. 1d', form: 'mixed' }), calc('11/18 + 1 3/4 + 5/6', { src: 'AH S. 19 Nr. 1e', form: 'mixed' }), calc('2 3/10 − 4/15 − 1 1/6', { src: 'AH S. 19 Nr. 1f' }),
];
const AH19_GAP = [
  calc('3/5 + 2/9', { src: 'AH S. 19 Nr. 2 · Spalte 1' }),
  gapq('5/8 + ? = 29/40', '29/40 − 5/8', { src: 'AH S. 19 Nr. 2 · Spalte 2' }),
  gapq('? + 3/14 = 61/56', '61/56 − 3/14', { src: 'AH S. 19 Nr. 2 · Spalte 3' }),
  gapq('5/9 + ? = 1_7/18', '1 7/18 − 5/9', { src: 'AH S. 19 Nr. 2 · Spalte 5' }),
  gapq('? + 2/7 = 20/21', '20/21 − 2/7', { src: 'AH S. 19 Nr. 2 · Spalte 6' }),
  gapq('64/75 − ? = 11/15', '64/75 − 11/15', { src: 'AH S. 19 Nr. 2 · Minus 2' }),
  gapq('? − 1_7/8 = 5/6', '5/6 + 1 7/8', { src: 'AH S. 19 Nr. 2 · Minus 3', form: 'mixed' }),
  gapq('2_5/18 − ? = 1_13/36', '2 5/18 − 1 13/36', { src: 'AH S. 19 Nr. 2 · Minus 5' }),
  calc('3 1/6 − 3/5', { src: 'AH S. 19 Nr. 2 · Minus 4', form: 'mixed' }),
  mc('AH S. 19 Nr. 2: Die Buchstaben der Ergebnisse ergeben ein langes Wort. Welches?', 'TASCHENRECHNER', ['RECHENSCHACHT', 'TASCHENRECHNEN', 'SACHRECHNEN'], 'Plus-Tabelle: T, A, S, C, H, E, N. Minus-Tabelle: R, E, C, H, N, E, R. Zusammen TASCHENRECHNER.', ['Vierzehn Buchstaben, es geht um ein Gerät im Matheunterricht.']),
  wall([['1/6', '', ''], ['3/4', '', ''], ['1/3', '1/4', '']], 'AH S. 19 Nr. 3a', 'Zauberquadrat: Jede Zeile, Spalte und Diagonale hat dieselbe Summe. „Du musst zuerst die Summe finden.“ Wie groß ist sie? Die erste Spalte ist voll.', '1/6 + 3/4 + 1/3', { cls: 'wall magic' }),
  wall([['1/6', '', ''], ['3/4', '', ''], ['1/3', '1/4', '?']], 'AH S. 19 Nr. 3a', `Die Summe ist ${F('5/4')}. Welche Zahl fehlt in der unteren Zeile?`, '5/4 − 1/3 − 1/4', { cls: 'wall magic' }),
  wall([['1/6', '', ''], ['3/4', '?', ''], ['1/3', '1/4', '2/3']], 'AH S. 19 Nr. 3a', `Die Summe ist ${F('5/4')}. Welche Zahl steht in der Mitte? Nimm die Diagonale von ${F('1/6')} nach ${F('2/3')}.`, '5/4 − 1/6 − 2/3', { cls: 'wall magic' }),
  wall([['1/9', '7/18', '1/3'], ['', '?', ''], ['', '1/6', '']], 'AH S. 19 Nr. 3b', 'Zauberquadrat: Die obere Zeile ist voll, ihre Summe gilt überall. Welche Zahl steht in der Mitte?', '1/9 + 7/18 + 1/3 − 7/18 − 1/6', { cls: 'wall magic', x: `Summe: ${F('1/9')} + ${F('7/18')} + ${F('1/3')} = ${F('5/6')}. Mittlere Spalte: ${F('5/6')} − ${F('7/18')} − ${F('1/6')} = ${F('5/18')}.` }),
  wall([['1/9', '7/18', '1/6', '1/3'], ['2/9', '', '', '8/27'], ['', '4/27', '10/27', ''], ['17/54', '', '', '']], 'AH S. 19 Nr. 3c', 'Zauberquadrat 4 × 4: Wie groß ist die Summe? Die obere Zeile ist voll.', '1/9 + 7/18 + 1/6 + 1/3', { cls: 'wall magic' }),
];

// 3.3 Bruch mal natürliche Zahl: book S. 81–82 and Check-up S. 101 Nr. 7
const NAT_CONCEPT = [
  mc(`Wie rechnest du ${ex(F('2/7'), TIMES, '3')}?`, 'Zähler mal 3, der Nenner bleibt.', ['Zähler und Nenner mal 3.', 'Nur der Nenner mal 3.', 'Zähler plus 3.'], `${ex(F('2/7'), TIMES, '3')} = ${frH('2 · 3', 7)} = ${F('6/7')} (Basiswissen S. 81).`, ['Drei Mal zwei Siebtel sind wie viele Siebtel?']),
  mc('Was bedeutet „von“ bei „2/7 von 3“?', '„mal“', ['„plus“', '„minus“', '„geteilt durch“'], `${F('2/7')} von 3 = ${ex(F('2/7'), TIMES, '3')} = ${F('6/7')}.`, ['So steht es im Basiswissen auf S. 81.']),
  mc(`Wie kannst du bei ${ex('5', TIMES, F('3/20'))} vorher kürzen?`, '5 und 20 durch 5', ['3 und 20 durch 3', '5 und 3 durch 5', 'gar nicht'], `5 und 20 kürzen durch 5: ${frH('1 · 3', 4)} = ${F('3/4')} (Beispiel S. 81).`, ['Die ganze Zahl steht im Zähler. Welche Zahl im Nenner hat einen gemeinsamen Teiler mit ihr?']),
  moreMc('2/3', 5, '3/4', 4, 'kg', 'S. 81 Nr. 8'), moreMc('5/9', 10, '4/5', 6, 'kg', 'S. 81 Nr. 8'),
  moreMc('6/7', 8, '5/6', 9, 'm', 'S. 81 Nr. 8'), moreMc('1/3', 5, '1/4', 6, 'm', 'S. 81 Nr. 8'),
];
const NAT_BOOK = [
  calc('5 · 3/20', { src: 'S. 81 Beispiel' }), calc('7/30 · 4', { src: 'S. 81 Beispiel' }),
  calc('3 · 2/5', { src: 'S. 81 Nr. 4' }), calc('12 · 2/3', { src: 'S. 81 Nr. 4' }), calc('17 · 2/17', { src: 'S. 81 Nr. 4' }), calc('6/7 · 4', { src: 'S. 81 Nr. 4' }),
  calc('4 · 2/9', { src: 'S. 81 Nr. 5' }), calc('15 · 38/100', { src: 'S. 81 Nr. 5' }), calc('3/10 · 80', { src: 'S. 81 Nr. 5' }),
  calc('14 · 7/10', { src: 'S. 81 Nr. 5' }), calc('2/15 · 45', { src: 'S. 81 Nr. 5' }), calc('3/25 · 75', { src: 'S. 81 Nr. 5' }), calc('8 · 10/96', { src: 'S. 81 Nr. 5' }),
];
const NAT_PARTS = [
  part('3/4', 5, 'kg', 'S. 81 Nr. 7'), part('2/7', 28, 'Kindern', 'S. 81 Nr. 7'), part('3/8', 10, 'l', 'S. 81 Nr. 7'),
  part('3/5', 4, 't', 'S. 81 Nr. 7'), part('7/10', 2, 'km', 'S. 81 Nr. 7'), part('1/5', 12, 'kg', 'S. 81 Nr. 7'),
  part('24/100', 200, 'l', 'S. 81 Nr. 7'),
  { ...calc('28 · 3/4', { q: `Jeden Tag ${F('3/4')} h, an 28 Tagen. Wie viele Stunden sind das?`, src: 'S. 82 Nr. 10', hint: ['Rechne 28 mal 3/4 h.', '28 : 4 = 7, dann mal 3.'] }), unit: 'h' },
];
const NAT_MIXED = [
  calc('7 · 1 2/3', { src: 'S. 82 Nr. 13', form: 'mixed' }),
  calc('4 · 4 2/5', { src: 'S. 82 Nr. 14', form: 'mixed' }), calc('3 2/5 · 7', { src: 'S. 82 Nr. 14', form: 'mixed' }),
  calc('8 3/4 · 5', { src: 'S. 82 Nr. 14', form: 'mixed' }), calc('12 2/3 · 3', { src: 'S. 82 Nr. 14', form: 'mixed' }),
  calc('17 1/2 · 3', { src: 'S. 82 Nr. 14', form: 'mixed' }), calc('2 · 3 4/5', { src: 'S. 82 Nr. 14', form: 'mixed' }),
  calc('5/7 · 28', { src: 'Check-up S. 101 Nr. 7a' }), calc('3/14 · 42', { src: 'Check-up S. 101 Nr. 7b' }),
  calc('7/18 · 45', { src: 'Check-up S. 101 Nr. 7c', form: 'mixed' }), calc('11/17 · 5', { src: 'Check-up S. 101 Nr. 7d', form: 'mixed' }),
  calc('8 · 5/16', { src: 'Check-up S. 101 Nr. 7e', form: 'mixed' }),
];

// 3.4 Bruch mal Bruch: book S. 84–86 and Check-up S. 101 Nr. 8–10 (only if the class got there)
const MUL_CONCEPT = [
  mc(`Wie rechnest du ${ex(F('2/3'), TIMES, F('4/5'))}?`, 'Zähler mal Zähler, Nenner mal Nenner', ['Zähler mal Zähler, Nenner bleibt', 'erst gleichnamig machen', 'Zähler plus Zähler, Nenner mal Nenner'], `${ex(F('2/3'), TIMES, F('4/5'))} = ${frH('2 · 4', '3 · 5')} = ${F('8/15')} (Basiswissen S. 84).`, ['Beim Malnehmen musst du nicht gleichnamig machen.']),
  mc(`Was ist ${F('2/3')} von ${F('4/5')}?`, F('8/15'), [F('6/8'), F('8/5'), F('2/15')], `„Von“ bedeutet „mal“: ${ex(F('2/3'), TIMES, F('4/5'))} = ${F('8/15')}.`, ['„Von“ bedeutet „mal“.']),
  sw(`Im Buch rechnet jemand ${ex(mixH(3, 1, 2), TIMES, mixH(2, 1, 2))} = ${mixH(6, 1, 4)}: 3 · 2 und ${F('1/2')} · ${F('1/2')}.`, false, `Ganze und Brüche einzeln malnehmen geht nicht. Richtig: ${F('7/2')} · ${F('5/2')} = ${F('35/4')} = ${mixH(8, 3, 4)} (S. 85 Nr. 13a).`, ['Wandle die gemischten Zahlen zuerst in Brüche um.']),
  sw(`${ex(F('3/6'), TIMES, F('15/10'))}: Holger rechnet ${F('45/60')} = ${F('3/4')}, Karin kürzt vorher und rechnet ${frH('1 · 3', '2 · 2')} = ${F('3/4')}. Beide haben recht.`, true, 'Beide kommen auf 3/4. Karin kürzt vor dem Ausmultiplizieren, das ist einfacher (S. 84 Nr. 6).', ['Rechne beide Wege nach.']),
];
const MUL_BOOK = [
  calc('2/5 · 3/7', { src: 'S. 84 Beispiel a' }), calc('12/30 · 1/4', { src: 'S. 84 Beispiel b' }), calc('1 1/3 · 2 1/2', { src: 'S. 84 Beispiel c', form: 'mixed' }),
  calc('3/10 · 7/8', { src: 'S. 84 Nr. 5' }), calc('2/3 · 5/6', { src: 'S. 84 Nr. 5' }), calc('8/9 · 3/4', { src: 'S. 84 Nr. 5' }), calc('6/7 · 7/6', { src: 'S. 84 Nr. 5' }),
  calc('14/9 · 18/21', { src: 'S. 84 Kasten' }), calc('6/15 · 5/18', { src: 'S. 84 Nr. 7' }), calc('12/25 · 20/8', { src: 'S. 84 Nr. 7' }),
  calc('8/35 · 70/16', { src: 'S. 84 Nr. 7' }), calc('10/18 · 16/25', { src: 'S. 84 Nr. 7' }),
];
const MUL_CHECK = [
  calc('2/3 · 1/8', { src: 'Check-up S. 101 Nr. 8a' }), calc('4/7 · 7/4', { src: 'Check-up S. 101 Nr. 8b' }), calc('7/10 · 3/7', { src: 'Check-up S. 101 Nr. 8c' }),
  calc('15/4 · 4/20', { src: 'Check-up S. 101 Nr. 8d' }), calc('27/32 · 2/9', { src: 'Check-up S. 101 Nr. 8g' }), calc('11/15 · 15/22', { src: 'Check-up S. 101 Nr. 8h' }),
  calc('18/55 · 11/36', { src: 'Check-up S. 101 Nr. 8j' }),
  word(`Die Streicher sind ${F('2/3')} eines Orchesters, von den Streichern spielt ${F('1/5')} Cello. Welchen Anteil am ganzen Orchester haben die Cellisten?`, '1/5 · 2/3', { src: 'Check-up S. 101 Nr. 9', hint: ['„Von den Streichern“: Anteil vom Anteil, „von“ heißt „mal“.', `Rechne ${F('1/5')} · ${F('2/3')}.`] }),
  word(`Ein Rechteck ist ${F('3/2')} m lang und ${F('4/5')} m breit. Wie groß ist der Flächeninhalt?`, '3/2 · 4/5', { src: 'Check-up S. 101 Nr. 10a', unit: 'm²', hint: ['Flächeninhalt = Länge · Breite.', 'Zähler mal Zähler, Nenner mal Nenner, dann kürzen.'] }),
  word(`Ein Rechteck ist ${F('2/5')} m lang und ${F('15/8')} m breit. Wie groß ist der Flächeninhalt?`, '2/5 · 15/8', { src: 'Check-up S. 101 Nr. 10b', unit: 'm²', hint: ['Flächeninhalt = Länge · Breite.', 'Kürze vorher über Kreuz: 5 und 15, 2 und 8.'] }),
  word(`In der 6e sind 30 Kinder, ${F('2/3')} davon sind Mädchen. Von den Mädchen fahren ${F('3/5')} mit dem Bus. Welcher Anteil aller Kinder sind Mädchen, die Bus fahren?`, '3/5 · 2/3', { src: 'S. 85 Nr. 17b', hint: ['Anteil vom Anteil: „von“ heißt „mal“.', `Rechne ${F('3/5')} · ${F('2/3')}.`] }),
];

const TOPICS = [
  {
    id: 'angles', part: P1, img: 'img/angles.webp', title: 'Winkel und Winkeltypen', sub: 'Scheitelpunkt, Schenkel, griechische Buchstaben und die sechs Winkeltypen (S. 55–57)', art: 'angle', badge: 'Winkel-Kenner',
    learn: [
      { h: 'Was ist ein Winkel?', p: 'Ein Winkel wird durch zwei sich schneidende Strahlen gebildet. Der Schnittpunkt heißt Scheitelpunkt S, die Strahlen heißen Schenkel. Der Winkel entsteht, wenn der eine Schenkel gegen den Uhrzeigersinn um S gedreht wird, bis er auf dem anderen liegt. Schreibweise: α = ∢ASB.', fig: angleSvg(50, 10, { names: ['A', 'B'] }), figClass: 'gfig' },
      { h: 'Griechische Buchstaben', bullets: ['α alpha · β beta · γ gamma', 'δ delta · ε epsilon · φ phi'] },
      { h: 'Winkeltypen', bullets: ['spitzer Winkel: 0° < α < 90°', 'rechter Winkel: α = 90°', 'stumpfer Winkel: 90° < α < 180°', 'gestreckter Winkel: α = 180°', 'überstumpfer Winkel: 180° < α < 360°', 'Vollwinkel: α = 360°'] },
      { h: 'Aufgepasst bei den Grenzen', p: 'Genau 90° ist kein spitzer und kein stumpfer Winkel, sondern ein rechter. Genau 180° ist ein gestreckter Winkel. Schreibe immer α in die Mitte: 90° < α < 180°.' },
    ],
    levels: [
      mix('Scheitelpunkt, Schenkel, Buchstaben', TERMS_ITEMS),
      gen('Welcher Winkeltyp?', 'typeFromPic', 10),
      gen('Typ aus der Gradzahl', 'typeFromDeg', 8),
      mix('Grenzen und Schreibweise', LIMIT_ITEMS),
      gen('Wie groß ist ein …?', 'rangeOfType', 6),
      mix('Winkel im Alltag', LIFE_ITEMS),
    ],
  },
  {
    id: 'measure', part: P1, img: 'img/measure.webp', title: 'Winkel schätzen und messen', sub: 'Schätzen, am Geodreieck ablesen, zeichnen, überstumpfe Winkel (S. 58–60)', art: 'ruler', badge: 'Geodreieck-Profi',
    learn: [
      { h: 'Messen mit dem Geodreieck', p: 'Geodreieck an einen Schenkel mit Null am Scheitelpunkt anlegen. Grad mithilfe des zweiten Schenkels ablesen. Das Geodreieck hat zwei Skalen, die gegeneinander laufen: Lies die ab, die am angelegten Schenkel mit 0 beginnt.', fig: protractorSvg(50), figClass: 'gfig wide' },
      { h: 'Kontrolle', p: 'Schätze vorher: Ist der Winkel spitz, muss die Zahl kleiner als 90 sein, ist er stumpf, größer als 90.' },
      { h: 'Winkel mit 40° zeichnen', bullets: ['① Scheitelpunkt S und einen Schenkel zeichnen', '② Geodreieck mit 0 am Scheitelpunkt anlegen, Punkt B bei 40° markieren', '③ Schenkel durch S und B zeichnen, Winkel kennzeichnen'] },
      { h: 'Überstumpfe Winkel zeichnen', p: 'Das Geodreieck geht nur bis 180°. Für 310° gibt es zwei Wege:', bullets: ['Ⓐ gestreckten Winkel zeichnen und 130° ergänzen: 180° + 130° = 310°', 'Ⓑ Vollwinkel um 50° verkleinern: 360° − 50° = 310°'] },
    ],
    levels: [
      gen('Schätzen', 'estimate', 8),
      gen('Am Geodreieck ablesen', 'readProtractor', 10),
      mix('Messen und zeichnen', MEASURE_ITEMS),
      gen('Überstumpfe Winkel', 'reflexSplit', 8),
      mix('Winkel aus dem Buch', BOOK_ANGLE_ITEMS),
    ],
  },
  {
    id: 'special', part: P1, img: 'img/special.webp', title: 'Kreuzung, Uhr und Viereck', sub: 'Winkel an Geradenkreuzungen, zwischen Uhrzeigern und im Viereck (S. 56, 61, 67)', art: 'angle', badge: 'Winkel-Rechner',
    learn: [
      { h: 'Geradenkreuzung', p: 'Zwei sich schneidende Geraden bilden vier Winkel. Gegenüberliegende Winkel sind gleich groß (α = γ, β = δ). Nebeneinanderliegende Winkel ergeben zusammen 180°.', fig: crossSvg(35, { shown: ['α'], values: true }), figClass: 'gfig', bullets: ['α = 35° → γ = 35°', 'β = δ = 180° − 35° = 145°'] },
      { h: 'Uhrzeiger', p: 'Das Ziffernblatt ist ein Vollwinkel, 360° : 12 = 30° von einer Zahl zur nächsten. Um 3 Uhr stehen die Zeiger im rechten Winkel (90°), um 6 Uhr gestreckt (180°).' },
      { h: 'Winkel im Viereck', p: 'Die Winkel eines Vierecks ergeben zusammen 360°. In der Raute sind gegenüberliegende Winkel gleich groß: zwei Winkel mit 55° → die anderen beiden je (360° − 110°) : 2 = 125°.' },
    ],
    levels: [
      gen('Winkel­kreuzung', 'crossing', 8),
      mix('Kreuzung und Viereck: Stimmt das?', CROSS_FACTS),
      gen('Winkel zwischen den Uhrzeigern', 'clockAngle', 8),
      gen('Winkel im Viereck und in der Raute', 'quadAngles', 8),
    ],
  },
  {
    id: 'triangles', part: P2, img: 'img/triangles.webp', title: 'Besondere Dreiecke', sub: 'Nach Winkeln und nach Seiten benennen, Basiswinkel, Winkelsumme 180° (S. 64–65, Arbeitsblatt)', art: 'triangle', badge: 'Dreiecks-Experte',
    learn: [
      { h: 'Nach Winkeln', bullets: ['spitzwinklig: alle Winkel sind spitze Winkel', 'rechtwinklig: ein Winkel ist 90° groß', 'stumpfwinklig: ein Winkel ist ein stumpfer Winkel'] },
      { h: 'Nach Seiten', bullets: ['gleichschenklig: mindestens zwei Seiten sind gleich lang, mindestens zwei Winkel sind gleich groß', 'gleichseitig: alle drei Seiten sind gleich lang, alle Winkel sind 60° groß', 'Jedes gleichseitige Dreieck ist auch gleichschenklig!'] },
      { h: 'Das gleichschenklige Dreieck', p: 'Die gleich langen Seiten heißen Schenkel, die dritte Seite heißt Basis. Die Winkel an der Basis heißen Basiswinkel, sie sind gleich groß. Es hat eine Symmetrieachse, das gleichseitige Dreieck hat drei.', fig: triangleSvg(70, 70, { ticks: sideTicks(70, 70) }), figClass: 'gfig wide' },
      { h: 'Winkelsumme', p: 'Die drei Winkel eines Dreiecks ergeben zusammen 180°: α + β + γ = 180°. Reißt du die Ecken ab und legst sie aneinander, entsteht ein gestreckter Winkel.' },
    ],
    levels: [
      gen('Dreiecke erkennen', 'triPicture', 8),
      gen('Nach Winkeln benennen', 'triByAngles', 8),
      mix('Gleich­schenk­lig, gleich­seitig, recht­winklig', TRI_FACTS),
      gen('Winkel­summe 180°', 'triThird', 8),
      gen('Basis­winkel berechnen', 'isoAngles', 8),
      gen('Gibt es dieses Dreieck?', 'triPossible', 8),
      mix('Dreiecke aus dem Buch', TRI_BOOK),
    ],
  },
  {
    id: 'same', part: P3, img: 'img/same.webp', title: 'Gleichnamige Brüche', sub: 'Addieren und subtrahieren mit gleichem Nenner, kürzen, mehr als ein Ganzes (3.1, S. 72–74)', art: 'fraction', badge: 'Zähler-Profi',
    learn: [
      { h: 'Gleichnamige Brüche addieren und subtrahieren', p: `Gleichnamige Brüche haben denselben Nenner. ${ex(F('3/7'), PLUS, F('2/7'))} = ${frH('3 + 2', 7)} = ${F('5/7')}`, bullets: ['Zähler addieren oder subtrahieren', 'Nenner beibehalten'] },
      { h: 'Zum Schluss immer kürzen', p: `Prüfe jedes Ergebnis: Haben Zähler und Nenner einen gemeinsamen Teiler, wird gekürzt. ${ex(F('8/9'), MINUS, F('2/9'))} = ${F('6/9')} = ${F('2/3')}` },
      { h: 'Mehr als ein Ganzes', p: `Ist der Zähler größer als der Nenner, kannst du das Ergebnis als gemischte Zahl schreiben. Der Nenner bleibt dabei gleich: ${F('8/7')} = ${F('7/7')} + ${F('1/7')} = ${mixH(1, 1, 7)}, und nicht ${mixH(1, 1, 8)}.` },
    ],
    levels: [
      gen('Addieren', 'addSame', 8),
      gen('Subtrahieren', 'subSame', 8),
      mix('Nenner, Kürzen, Umwandeln', SAME_CONCEPT),
      gen('Mehr als ein Ganzes', 'moreThanOne', 8),
      gen('Drei Brüche', 'sameThree', 8),
      gen('Mit Größen', 'sameUnits', 6),
      gen('Lücken füllen', 'missingSame', 6),
      gen('Zwischen welchen Zahlen?', 'between', 6),
      gen('Richtig gerechnet?', 'spotErrorSame', 8),
      mix('Aus dem Buch (S. 73–74)', SAME_BOOK),
      mix('Check-up S. 101', SAME_CHECK),
    ],
  },
  {
    id: 'unlike', part: P3, img: 'img/unlike.webp', title: 'Ungleichnamige Brüche', sub: 'Erweitern, Hauptnenner finden, addieren und subtrahieren (3.2, S. 75–78)', art: 'fraction', badge: 'Hauptnenner-Finder',
    learn: [
      { h: 'Brüche gleichnamig machen', p: `${F('3/5')} und ${F('2/3')}: gemeinsamer Nenner 3 · 5 = 15. Dann erweitern: ${F('3/5')} = ${frH('3 · 3', '5 · 3')} = ${F('9/15')} und ${F('2/3')} = ${frH('2 · 5', '3 · 5')} = ${F('10/15')}.` },
      { h: 'Ungleichnamige Brüche addieren und subtrahieren', bullets: ['Brüche gleichnamig machen', 'Zähler addieren oder subtrahieren', 'Nenner beibehalten, zum Schluss kürzen'], p: `${ex(F('5/7'), MINUS, F('1/3'))} = ${F('15/21')} − ${F('7/21')} = ${F('8/21')}` },
      { h: 'Der Hauptnenner', p: `Der Hauptnenner ist der kleinste gemeinsame Nenner, das kgV der Nenner. Schreibe die Vielfachen des größeren Nenners auf, bis eines durch den anderen teilbar ist. ${F('11/18')} + ${F('7/30')}: 30, 60, 90 → Hauptnenner 90, also ${F('55/90')} + ${F('21/90')} = ${F('76/90')} = ${F('38/45')}.` },
      { h: 'Achtung, Fehler', p: `Nenner werden nie addiert: ${ex(F('2/5'), PLUS, F('3/8'))} ist nicht ${F('5/13')}, sondern ${F('16/40')} + ${F('15/40')} = ${F('31/40')}.` },
    ],
    levels: [
      gen('Erweitern', 'expandTo', 8),
      gen('Hauptnenner finden', 'mainDen', 8),
      mix('Hauptnenner und Erweitern', UNLIKE_CONCEPT),
      gen('Addieren', 'addUnlike', 8),
      gen('Subtrahieren', 'subUnlike', 8),
      mix('Achtung, Fehler (S. 77)', UNLIKE_ERRORS),
      gen('Richtig gerechnet?', 'spotErrorUnlike', 6),
      gen('Drei Brüche', 'threeUnlike', 8),
      mix('Lücken füllen', UNLIKE_GAPS),
      mix('Aus dem Buch (S. 76–77)', UNLIKE_BOOK),
      mix('Hauptnenner (S. 78)', UNLIKE_MAIN),
      mix('Check-up S. 101', UNLIKE_CHECK),
    ],
  },
  {
    id: 'mixed', part: P3, img: 'img/mixed.webp', title: 'Gemischte Zahlen', sub: 'Umwandeln, addieren und subtrahieren mit Ganzen (S. 77–78, Check-up)', art: 'fraction', badge: 'Ganze-Zähler',
    learn: [
      { h: 'Gemischte Zahl → Bruch', p: `Ganze mal Nenner plus Zähler: ${mixH(2, 3, 4)} = ${frH('2 · 4 + 3', 4)} = ${F('11/4')}` },
      { h: 'Bruch → gemischte Zahl', p: `Wie oft passt der Nenner in den Zähler? Das sind die Ganzen, der Rest bleibt über dem Nenner: ${F('17/5')} = ${mixH(3, 2, 5)}, denn 17 : 5 = 3 Rest 2.` },
      { h: 'So klappt es immer', p: `Vor dem Addieren und Subtrahieren die gemischten Zahlen in Brüche umwandeln: ${mixH(4, 1, 3)} − ${mixH(1, 5, 6)} = ${F('13/3')} − ${F('11/6')} = ${F('26/6')} − ${F('11/6')} = ${F('15/6')} = ${mixH(2, 1, 2)}` },
      { h: 'Ganze und Brüche getrennt', p: `Beim Addieren geht es auch so: Ganze plus Ganze, Bruch plus Bruch. ${mixH(2, 3, 4)} + ${mixH(4, 7, 10)}: 6 Ganze und ${F('15/20')} + ${F('14/20')} = ${mixH(1, 9, 20)}, zusammen ${mixH(7, 9, 20)}.` },
    ],
    levels: [
      gen('Gemischte Zahl → Bruch', 'toImproper', 8),
      gen('Bruch → gemischte Zahl', 'toMixed', 8),
      mix('Umwandeln verstehen', MIXED_CONCEPT),
      gen('Ganze minus Bruch', 'wholeMinus', 8),
      gen('Addieren', 'addMixed', 8),
      gen('Subtrahieren', 'subMixed', 8),
      mix('Aus dem Buch (S. 77–78)', MIXED_BOOK),
      mix('Check-up S. 101', MIXED_CHECK),
    ],
  },
  {
    id: 'workbook', part: P3, img: 'img/workbook.webp', title: 'Arbeitsheft S. 16–19', sub: 'Alle Aufgaben aus dem Arbeitsheft zum Nachrechnen, Seite für Seite', art: 'fraction', badge: 'Arbeitsheft-Ass',
    learn: [
      { h: 'Deine Checkliste', bullets: ['Gleiche Nenner? Sonst zuerst den Hauptnenner suchen.', 'Zähler rechnen, Nenner beibehalten.', 'Bei drei Brüchen Schritt für Schritt von links nach rechts.', 'Zum Schluss kürzen, auch mit Einheit.', `Mehr als ein Ganzes: als gemischte Zahl, der Nenner bleibt (${F('8/7')} = ${mixH(1, 1, 7)}).`] },
      { h: 'Rechenmauer', p: 'Aus zwei Nachbarsteinen wird der Stein darüber berechnet. Bei einer Subtraktionsmauer rechnest du linker Stein minus rechter Stein.' },
      { h: 'Zauberquadrat', p: 'In jeder Zeile, jeder Spalte und beiden Diagonalen ist die Summe gleich. Suche zuerst eine volle Reihe und berechne die Summe, dann ist die fehlende Zahl die Summe minus die anderen Zahlen.' },
    ],
    levels: [
      mix('S. 16 Nr. 1 und 2', AH16_CALC),
      mix('S. 16 Nr. 3: Fehler finden', AH16_ERR),
      mix('S. 16 Nr. 4 und 5', AH16_GAP),
      mix('S. 16 Nr. 6: Rechenmauer', AH16_WALL),
      mix('S. 17 Nr. 1 und 2', AH17_CALC),
      mix('S. 17 Nr. 3 und 6', AH17_MIXED),
      mix('S. 17 Nr. 4, 5 und 7', AH17_WORD),
      mix('S. 18 Nr. 1 und 2', AH18_CALC),
      mix('S. 18 Nr. 3 und 4', AH18_CHAIN),
      mix('S. 18 Nr. 5: Mauern', AH18_WALL),
      mix('S. 19 Nr. 1', AH19),
      mix('S. 19 Nr. 2 und 3', AH19_GAP),
    ],
  },
  {
    id: 'timesnat', part: P4, img: 'img/timesnat.webp', title: 'Bruch mal Zahl', sub: 'Brüche und natürliche Zahlen multiplizieren, Anteile berechnen (3.3, S. 80–82)', art: 'fraction', badge: 'Mal-Meister',
    learn: [
      { h: 'Bruch mal natürliche Zahl', bullets: ['Zähler mal Zahl', 'Nenner beibehalten'], p: `${ex(F('2/7'), TIMES, '3')} = ${frH('2 · 3', 7)} = ${F('6/7')}` },
      { h: 'Anteile berechnen', p: `„Von“ bedeutet „mal“: ${F('2/7')} von 3 = ${ex(F('2/7'), TIMES, '3')} = ${F('6/7')}. Mit Größen: ${F('3/4')} von 20 kg = 20 : 4 · 3 = 15 kg.` },
      { h: 'Vorher kürzen', p: `${ex('5', TIMES, F('3/20'))}: 5 und 20 lassen sich durch 5 kürzen, also ${frH('1 · 3', 4)} = ${F('3/4')}.` },
      { h: 'Gemischte Zahl mal Zahl', p: `${ex('7', TIMES, mixH(1, 2, 3))}: umwandeln in ${F('5/3')}, dann ${frH('7 · 5', 3)} = ${F('35/3')} = ${mixH(11, 2, 3)}. Oder 7 · 1 + 7 · ${F('2/3')} = 7 + ${mixH(4, 2, 3)} = ${mixH(11, 2, 3)}.` },
    ],
    levels: [
      gen('Bruch mal Zahl', 'fracTimesNat', 8),
      mix('Regeln und Vergleiche', NAT_CONCEPT),
      gen('Anteile: „von“ heißt „mal“', 'partOf', 8),
      gen('Was ist mehr?', 'whichBigger', 6),
      gen('Gemischte Zahl mal Zahl', 'mixedTimesNat', 8),
      mix('Aus dem Buch (S. 81)', NAT_BOOK),
      mix('Anteile aus dem Buch', NAT_PARTS),
      mix('Gemischte Zahlen und Check-up', NAT_MIXED),
    ],
  },
  {
    id: 'timesfrac', part: P4, img: 'img/timesfrac.webp', title: 'Bruch mal Bruch (falls dran)', sub: 'Nur falls 3.4 in der Arbeit vorkommt: Zähler mal Zähler, Nenner mal Nenner (S. 83–86)', art: 'fraction', badge: 'Bruch-Multiplikator',
    learn: [
      { h: 'Brüche multiplizieren', bullets: ['Zähler mal Zähler', 'Nenner mal Nenner'], p: `${ex(F('2/3'), TIMES, F('4/5'))} = ${frH('2 · 4', '3 · 5')} = ${F('8/15')}. „Von“ bedeutet auch hier „mal“: ${F('2/3')} von ${F('4/5')}.` },
      { h: 'Kürzen beim Multiplizieren', p: `Vor dem Ausrechnen kürzen, auch über Kreuz: ${ex(F('14/9'), TIMES, F('18/21'))}: 14 und 21 durch 7, 18 und 9 durch 9, also ${frH('2 · 2', '1 · 3')} = ${F('4/3')}.` },
      { h: 'Gemischte Zahlen', p: `Erst umwandeln, dann malnehmen: ${ex(mixH(1, 1, 3), TIMES, mixH(2, 1, 2))} = ${F('4/3')} · ${F('5/2')} = ${F('20/6')} = ${mixH(3, 1, 3)}. Ganze und Brüche einzeln malnehmen ist falsch.` },
    ],
    levels: [
      gen('Zähler mal Zähler, Nenner mal Nenner', 'fracTimesFrac', 8),
      mix('Regeln verstehen', MUL_CONCEPT),
      gen('Kürzen über Kreuz', 'crossCancel', 8),
      gen('„Von“ bei Brüchen', 'partOfPart', 6),
      gen('Flächeninhalt', 'rectArea', 6),
      gen('Gemischte Zahlen', 'mixedTimesMixed', 6),
      gen('Wird es kleiner?', 'productSize', 6),
      mix('Aus dem Buch (S. 84)', MUL_BOOK),
      mix('Check-up S. 101', MUL_CHECK),
    ],
  },
];

// Mock test: weighted like the topic list, 3.4 ("falls dran") only once.
const EXAM_MIX = { angles: 2, measure: 3, special: 2, triangles: 4, same: 2, unlike: 4, mixed: 3, workbook: 3, timesnat: 3, timesfrac: 1 };
