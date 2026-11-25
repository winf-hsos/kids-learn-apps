// Learning content for a grade 6 biology test on flowering plants: structure and function of the
// cherry blossom, pollination, reproduction, fruit types and seed dispersal, and the autumn leaf colour.
// Sources: the class worksheets (printed text first) and the notebook. UI text is German on purpose.
// Every world starts with questions; the learn cards are only for reading up ("Nachlesen", Spickzettel).

// ---------------------------------------------------------------------------
// Flower parts. Keys match FLOWER_MARKS in art.js.
// ---------------------------------------------------------------------------
const PARTS = {
  kelch: { name: 'Kelchblatt', accept: ['Kelchblatt', 'Kelchblätter'], wrong: ['Kronblatt', 'Blütenboden', 'Fruchtknoten'],
    hint: ['Es sitzt ganz außen am Rand des Blütenbodens und ist grün.', 'Es schützt das Innere der Blüte.', 'Das Wort beginnt mit „Kelch…“.'] },
  krone: { name: 'Kronblatt', accept: ['Kronblatt', 'Kronblätter', 'Kronenblatt', 'Kronenblätter'], wrong: ['Kelchblatt', 'Staubblatt', 'Blütenboden'],
    hint: ['Die Kirschblüte hat fünf davon, weiß oder rosa.', 'Sie locken Insekten an.', 'Das Wort beginnt mit „Kron…“.'] },
  boden: { name: 'Blütenboden', accept: ['Blütenboden'], wrong: ['Fruchtknoten', 'Kelchblatt', 'Samenanlage'],
    hint: ['Er ist kelchförmig wie ein Becher, und an seinem Rand sitzen die Kelchblätter.', 'Hier finden Bienen den süßen Nektar.', 'Das Wort beginnt mit „Blüten…“.'] },
  beutel: { name: 'Staubbeutel', accept: ['Staubbeutel'], wrong: ['Staubfaden', 'Narbe', 'Samenanlage'],
    hint: ['Er ist gelb und sitzt oben auf einem dünnen Stiel.', 'Er enthält den Blütenstaub, also den Pollen.', 'Das Wort beginnt mit „Staub…“ und endet mit „…beutel“.'] },
  faden: { name: 'Staubfaden', accept: ['Staubfaden', 'Staubfäden'], wrong: ['Griffel', 'Staubbeutel', 'Kelchblatt'],
    hint: ['Er ist der dünne Stiel unter dem gelben Köpfchen.', 'Zusammen mit dem Staubbeutel bildet er ein Staubblatt.', 'Das Wort beginnt mit „Staub…“ und endet mit „…faden“.'] },
  narbe: { name: 'Narbe', accept: ['Narbe'], wrong: ['Staubbeutel', 'Griffel', 'Fruchtknoten'],
    hint: ['Sie ist das obere Ende des Stempels.', 'Sie ist klebrig, damit der Pollen daran haften bleibt.', 'Das Wort beginnt mit „Nar…“.'] },
  griffel: { name: 'Griffel', accept: ['Griffel'], wrong: ['Staubfaden', 'Narbe', 'Fruchtknoten'],
    hint: ['Er ist der lange, dünne Teil in der Mitte des Stempels.', 'Er verbindet die Narbe oben mit dem verdickten Teil unten.', 'Das Wort beginnt mit „Grif…“.'] },
  knoten: { name: 'Fruchtknoten', accept: ['Fruchtknoten'], wrong: ['Samenanlage', 'Blütenboden', 'Narbe'],
    hint: ['Er ist der verdickte untere Teil des Stempels.', 'In ihm liegt die Samenanlage.', 'Das Wort beginnt mit „Frucht…“.'] },
  anlage: { name: 'Samenanlage', accept: ['Samenanlage', 'Samenanlagen'], wrong: ['Fruchtknoten', 'Staubbeutel', 'Blütenboden'],
    hint: ['Sie liegt innen im verdickten Teil des Stempels.', 'In ihr befindet sich die Eizelle.', 'Das Wort beginnt mit „Samen…“.'] },
  staubblatt: { name: 'Staubblatt', accept: ['Staubblatt', 'Staubblätter'], wrong: ['Stempel', 'Kronblatt', 'Griffel'], whole: true,
    hint: ['Gemeint ist der ganze Teil aus dünnem Stiel und gelbem Köpfchen.', 'Das ist das männliche Blütenorgan.', 'Das Wort beginnt mit „Staub…“ und endet mit „…blatt“.'] },
  stempel: { name: 'Stempel', accept: ['Stempel'], wrong: ['Staubblatt', 'Kelchblatt', 'Blütenboden'], whole: true,
    hint: ['Gemeint ist der ganze Teil in der Mitte, von der Narbe bis unten.', 'Das ist das weibliche Blütenorgan.', 'Das Wort beginnt mit „Stem…“.'] },
};
const PART_IDS = Object.keys(PARTS);
const partQ = k => PARTS[k].whole ? 'Wie heißt das <b>ganze</b> markierte Blütenorgan?' : 'Wie heißt der markierte Teil?';
const FIG = { figClass: 'flowerfig' };

const PART_MC = PART_IDS.map(k => ({ ...FIG, fig: flowerSvg({ ask: k }), q: partQ(k), o: [PARTS[k].name, ...PARTS[k].wrong], a: 0, hint: PARTS[k].hint,
  x: `Das ist ${k === 'narbe' || k === 'anlage' ? 'die' : k === 'kelch' || k === 'krone' || k === 'staubblatt' ? 'das' : 'der'} ${PARTS[k].name}.` }));
const PART_TYPE = PART_IDS.map(k => ({ ...FIG, kind: 'type', fig: flowerSvg({ ask: k }), q: partQ(k), hint: PARTS[k].hint,
  fields: [{ label: 'Name', accept: PARTS[k].accept, sol: PARTS[k].name }] }));
const numPairs = keys => keys.map(k => [`<b class="num">${FLOWER_NUMBERS.indexOf(k) + 1}</b>`, PARTS[k].name]);

const STRUCTURE_ITEMS = [
  { kind: 'order', q: 'Alle Blüten sind gleich aufgebaut. Tippe die Blütenorgane <b>von außen nach innen</b> an.', items: ['Kelchblätter', 'Kronblätter', 'Staubblätter', 'Stempel'],
    hint: ['Ganz außen sitzen die grünen Blätter, die die Blüte schützen.', 'Ganz in der Mitte ragt das weibliche Blütenorgan hervor.'], x: 'Von außen nach innen: Kelchblätter, Kronblätter, Staubblätter, Stempel.' },
  { kind: 'groups', q: 'Gehört der Teil zum <b>Staubblatt</b> oder zum <b>Stempel</b>?', groups: ['Staubblatt', 'Stempel'],
    items: [['Staubbeutel', 0], ['Staubfaden', 0], ['Narbe', 1], ['Griffel', 1], ['Fruchtknoten', 1]],
    hint: ['Ein Staubblatt hat nur zwei Teile.', 'Der Stempel besteht aus Fruchtknoten, Griffel und Narbe.'], x: 'Staubblatt = Staubfaden + Staubbeutel. Stempel = Fruchtknoten + Griffel + Narbe.' },
  { q: 'Was ist bei allen Blüten <b>gleich</b>?', o: ['der Aufbau und die Reihenfolge der Teile von außen nach innen', 'die Farbe der Kronblätter', 'die Anzahl der Staubblätter', 'die Größe der Blüte'], a: 0,
    hint: ['Blüten sehen verschieden aus, aber ihr Bauplan ist derselbe.'], x: 'Der Aufbau und die Reihenfolge von außen nach innen sind gleich, nur Anzahl und Aussehen der Teile unterscheiden sich.' },
  { q: 'Worin <b>unterscheiden</b> sich die Blüten verschiedener Pflanzen?', o: ['in Anzahl und Aussehen der Blütenbestandteile', 'in der Reihenfolge der Teile', 'darin, ob sie einen Stempel haben', 'gar nicht'], a: 0,
    hint: ['Die Reihenfolge von außen nach innen ist immer gleich.'], x: 'Sie unterscheiden sich in Anzahl und Aussehen der Blütenbestandteile.' },
  { q: 'Wie viele Kronblätter hat eine Kirschblüte?', o: ['fünf', 'vier', 'sechs', 'drei'], a: 0, hint: ['So viele, wie du Finger an einer Hand hast.'], x: 'Die Kirschblüte hat fünf weiße oder rosa Kronblätter.' },
  { q: 'Viele Blüten stehen dicht beieinander. Wie nennt man das?', o: ['Blütenstand', 'Blütenboden', 'Blütenstaub', 'Fruchtstand'], a: 0, hint: ['Die Blüten <i>stehen</i> zusammen.'], x: 'Stehen Blüten dicht beieinander, bilden sie einen Blütenstand.' },
  { q: 'Wie nennt man den Blütenstaub noch?', o: ['Pollen', 'Nektar', 'Narbe', 'Samen'], a: 0, hint: ['Allergiker niesen im Frühling wegen ihm.'], x: 'Der Blütenstaub heißt auch Pollen. Er liegt im Staubbeutel.' },
  { q: 'Wo liegt die <b>Eizelle</b>?', o: ['in der Samenanlage im Fruchtknoten', 'im Staubbeutel', 'auf der Narbe', 'im Blütenboden'], a: 0, hint: ['Die Eizelle ist die weibliche Geschlechtszelle, also liegt sie im weiblichen Blütenorgan.', 'Ganz innen im verdickten Stempel.'], x: 'Im verdickten Stempel liegt die Samenanlage mit der Eizelle.' },
];

const LABEL_ITEMS = [
  { ...FIG, kind: 'pairs', fig: flowerSvg({ numbers: true }), q: 'Welcher Name gehört zu welcher Nummer?', pairs: numPairs(['kelch', 'boden', 'krone', 'beutel', 'faden']),
    hint: ['Die Nummern 1 bis 3 sind die äußeren Teile.', 'Nummer 4 ist das gelbe Köpfchen, Nummer 5 der Stiel darunter.'], x: '1 Kelchblatt, 2 Blütenboden, 3 Kronblatt, 4 Staubbeutel, 5 Staubfaden.' },
  { ...FIG, kind: 'pairs', fig: flowerSvg({ numbers: true }), q: 'Welcher Name gehört zu welcher Nummer?', pairs: numPairs(['narbe', 'griffel', 'knoten', 'anlage']),
    hint: ['Die Nummern 6 bis 9 gehören alle zum Stempel.', 'Oben ist die klebrige Narbe, ganz innen die Samenanlage.'], x: '6 Narbe, 7 Griffel, 8 Fruchtknoten, 9 Samenanlage.' },
  { kind: 'multi', q: 'Tippe <b>alle</b> Teile an, die zum <b>Stempel</b> gehören.', o: ['Narbe', 'Griffel', 'Fruchtknoten', 'Staubfaden', 'Staubbeutel', 'Kelchblatt'], right: [0, 1, 2],
    hint: ['Es sind drei Teile, von oben nach unten.'], x: 'Der Stempel besteht aus Narbe, Griffel und Fruchtknoten.' },
  { kind: 'multi', q: 'Tippe <b>alle</b> Teile an, die zum <b>Staubblatt</b> gehören.', o: ['Staubbeutel', 'Staubfaden', 'Griffel', 'Narbe', 'Kronblatt'], right: [0, 1],
    hint: ['Es sind zwei Teile.'], x: 'Ein Staubblatt besteht aus Staubfaden und Staubbeutel.' },
];

// ---------------------------------------------------------------------------
// Functions of the flower parts (worksheet "Aufbau der Kirschblüte", task 2)
// ---------------------------------------------------------------------------
const FUNCTION_ITEMS = [
  { q: 'Welche Aufgabe haben die <b>Kelchblätter</b>?', o: ['Sie schützen das Innere der Blüte.', 'Sie locken Insekten an.', 'Sie bilden den Pollen.', 'Sie enthalten die Eizelle.'], a: 0,
    hint: ['Sie sind grün und sitzen ganz außen, wie eine Hülle.'], x: 'Die Kelchblätter schützen das Innere der Blüte.' },
  { q: 'Welche Aufgabe haben die <b>Kronblätter</b>?', o: ['Sie locken Insekten an.', 'Sie bilden die Samen.', 'Sie halten den Pollen fest.', 'Sie enthalten die männlichen Geschlechtszellen.'], a: 0,
    hint: ['Sie sind besonders auffällig, weiß oder rosa.'], x: 'Die auffälligen Kronblätter locken Insekten an. Bei geschlossener Blüte schützen sie außerdem die inneren Blütenteile.' },
  { kind: 'multi', q: 'Die Kronblätter haben <b>zwei</b> Aufgaben. Tippe beide an.', o: ['Sie locken Insekten an.', 'Bei geschlossener Blüte schützen sie die inneren Blütenteile.', 'Sie bilden Pollen.', 'Aus ihnen wird die Frucht.'], right: [0, 1],
    hint: ['Eine Aufgabe hat mit Insekten zu tun.', 'Die andere gilt, solange die Blüte noch zu ist.'], x: 'Kronblätter locken Insekten an und schützen bei geschlossener Blüte die inneren Teile.' },
  { q: 'Was enthält der <b>Staubbeutel</b>?', o: ['den Blütenstaub (Pollen)', 'die Eizelle', 'den Nektar', 'die Samen'], a: 0, hint: ['Der Name verrät es: Staub-beutel.'], x: 'Der Staubbeutel enthält den Blütenstaub, also den Pollen.' },
  { q: 'Was befindet sich in den <b>Pollen</b>?', o: ['die männlichen Geschlechtszellen', 'die weiblichen Geschlechtszellen', 'süßer Nektar', 'die Samen'], a: 0,
    hint: ['Pollen kommt aus den Staubblättern, und die sind das männliche Blütenorgan.'], x: 'In den Pollen befinden sich die männlichen Geschlechtszellen.' },
  { q: 'Warum ist die <b>Narbe</b> klebrig?', o: ['Damit der Pollen an ihr haften bleibt.', 'Damit Insekten daran festkleben.', 'Damit kein Regen in die Blüte kommt.', 'Damit sie den Nektar festhält.'], a: 0,
    hint: ['Die Biene streift dort etwas von ihrem Körper ab.'], x: 'Auf der klebrigen Narbe bleibt der Pollen gut haften.' },
  { q: 'Was liegt in der <b>Samenanlage</b>?', o: ['die Eizelle', 'der Pollen', 'der Nektar', 'die Staubfäden'], a: 0, hint: ['Gesucht ist die weibliche Geschlechtszelle.'], x: 'In der Samenanlage befindet sich die weibliche Geschlechtszelle, die Eizelle.' },
  { q: 'Was finden Bienen am <b>Blütenboden</b>?', o: ['süßen Nektar als Nahrung', 'die Eizelle', 'Samen', 'Wasser'], a: 0, hint: ['Daraus machen Bienen später Honig.'], x: 'Am Blütenboden finden Insekten süßen Nektar als Nahrung.' },
  { q: 'Was entwickelt sich nach der Befruchtung aus dem <b>Stempel</b>?', o: ['die Frucht', 'die Staubblätter', 'der Pollen', 'neue Kronblätter'], a: 0, hint: ['Bei der Kirsche kannst du sie essen.'], x: 'Aus dem Stempel entwickelt sich die Frucht mit den Samen.' },
];

const WHICH_PART_ITEMS = [
  { q: 'Welcher Teil <b>schützt das Innere</b> der Blüte?', o: ['die Kelchblätter', 'die Staubblätter', 'der Griffel', 'die Narbe'], a: 0, hint: ['Grün, ganz außen.'], x: 'Die Kelchblätter schützen das Innere der Blüte.' },
  { q: 'Welcher Teil <b>lockt Insekten an</b>?', o: ['die Kronblätter', 'die Kelchblätter', 'der Fruchtknoten', 'der Staubfaden'], a: 0, hint: ['Der auffälligste Teil der Kirschblüte, weiß oder rosa.'], x: 'Die Kronblätter locken Insekten an.' },
  { q: 'Welcher Teil ist das <b>männliche</b> Blütenorgan?', o: ['die Staubblätter', 'der Stempel', 'die Kronblätter', 'die Kelchblätter'], a: 0, hint: ['In ihm entsteht der Pollen mit den männlichen Geschlechtszellen.'], x: 'Die Staubblätter sind die männlichen Blütenorgane.' },
  { q: 'Welcher Teil ist das <b>weibliche</b> Blütenorgan?', o: ['der Stempel', 'die Staubblätter', 'die Kronblätter', 'der Blütenboden'], a: 0, hint: ['In ihm liegt die Eizelle.'], x: 'Der Stempel ist das weibliche Blütenorgan.' },
  { kind: 'type', q: 'Wie heißt die weibliche Geschlechtszelle?', fields: [{ label: 'Antwort', accept: ['Eizelle', 'die Eizelle'], sol: 'Eizelle' }],
    hint: ['Sie liegt in der Samenanlage.', 'Das Wort beginnt mit „Ei…“.'], x: 'Die weibliche Geschlechtszelle ist die Eizelle.' },
  { kind: 'type', q: 'Wie heißt der Blütenstaub mit einem anderen Wort?', fields: [{ label: 'Antwort', accept: ['Pollen', 'Pollenkörner', 'Pollenkorn'], sol: 'Pollen' }],
    hint: ['Das Wort hat sechs Buchstaben.', 'Das Wort beginnt mit „Pol…“.'], x: 'Der Blütenstaub heißt auch Pollen.' },
  { kind: 'groups', q: 'Männlich oder weiblich?', groups: ['männlich', 'weiblich'],
    items: [['Staubblatt', 0], ['Pollen', 0], ['Staubbeutel', 0], ['Stempel', 1], ['Eizelle', 1], ['Samenanlage', 1], ['Narbe', 1]],
    hint: ['Alles, was mit dem Pollen zu tun hat, ist männlich.', 'Alles, was zum Stempel gehört oder darin liegt, ist weiblich.'], x: 'Männlich: Staubblätter mit Staubbeutel und Pollen. Weiblich: Stempel mit Narbe, Samenanlage und Eizelle.' },
  { kind: 'pairs', q: 'Ordne jedem Blütenbestandteil seine Funktion zu.', pairs: [['Kelchblätter', 'schützen das Innere der Blüte'], ['Kronblätter', 'locken Insekten an'], ['Staubblätter', 'bilden den Pollen (männlich)'], ['Stempel', 'enthält die Eizelle (weiblich)']],
    hint: ['Fang außen an: die grünen Blätter schützen.'], x: 'So sieht die Tabelle aus Aufgabe 2 aus.' },
  { q: 'Was ist eine <b>zwittrige</b> Blüte?', o: ['eine Blüte mit Staubblättern und Stempel, also männlichen und weiblichen Organen', 'eine Blüte ohne Kronblätter', 'zwei Blüten, die zusammengewachsen sind', 'eine Blüte, die nur Pollen bildet'], a: 0,
    hint: ['Die Kirschblüte ist zwittrig.', 'Sie hat beide Arten von Blütenorganen.'], x: 'Eine zwittrige Blüte hat männliche (Staubblätter) und weibliche Blütenorgane (Stempel bzw. Fruchtblätter).' },
];

// ---------------------------------------------------------------------------
// Pollination (worksheets "Bestäubung" M1–M3 and "Fremdbestäubung am Beispiel der Kirsche")
// ---------------------------------------------------------------------------
const BEE_STEPS = ['Biene wird von farbigem Kronblatt angelockt', 'Biene fliegt zur Blüte', 'Biene trinkt Nektar vom Blütenboden', 'Pollen bleibt an ihrem Körper hängen', 'Biene fliegt zur nächsten Blüte', 'Biene streift Pollen vom Körper an der klebrigen Narbe ab'];

const BEE_ITEMS = [
  { q: 'Wodurch werden Insekten wie Bienen zu den Blüten gelockt?', o: ['durch bunte Blüten und ihren Duft', 'durch den Wind', 'durch die grünen Kelchblätter', 'durch die Samen'], a: 0,
    hint: ['Man kann es sehen und riechen.'], x: 'Insekten werden von bunten Blüten und ihrem Duft angelockt.' },
  { q: 'Was suchen die Bienen in der Blüte als Nahrung?', o: ['süßen Nektar am Blütenboden', 'die Eizelle', 'die Kelchblätter', 'die Narbe'], a: 0,
    hint: ['Es ist süß und liegt ganz unten in der Blüte.'], x: 'Am Blütenboden finden sie süßen Nektar. Dabei sammeln sie auch Pollen.' },
  { q: 'Was passiert, wenn die Biene in die Blüte fliegt?', o: ['Pollen bleibt an ihrem Körper hängen.', 'Sie frisst die Narbe.', 'Sie legt Eier in den Fruchtknoten.', 'Sie verliert ihren Rüssel.'], a: 0,
    hint: ['Die Biene ist ganz pelzig.'], x: 'Pollen bleibt an ihrem Körper hängen und wird zur nächsten Blüte mitgenommen.' },
  { kind: 'type', q: 'Pollen wird auf die Narbe übertragen. Wie heißt dieser Vorgang?', fields: [{ label: 'Antwort', accept: ['Bestäubung', 'die Bestäubung'], sol: 'Bestäubung' }],
    hint: ['Das Wort hat mit Blütenstaub zu tun.', 'Es beginnt mit „Be…“ und endet mit „…ung“.'], x: 'Das Übertragen von Pollen auf die Narbe heißt Bestäubung.' },
  { q: 'Warum ist die Bestäubung wichtig?', o: ['Damit aus der Blüte später Früchte mit Samen entstehen können.', 'Damit die Biene satt wird.', 'Damit die Kronblätter wachsen.', 'Damit die Blüte länger blüht.'], a: 0,
    hint: ['Denk an die Kirschen im Sommer.'], x: 'Ohne Bestäubung entstehen keine Früchte mit Samen.' },
  { kind: 'order', q: 'Bring die Schritte zur Bestäubung in die richtige Reihenfolge.', items: BEE_STEPS,
    hint: ['Zuerst muss die Biene überhaupt auf die Blüte aufmerksam werden.', 'Den Pollen gibt sie erst an der nächsten Blüte ab.'],
    x: 'Auf dem Arbeitsblatt kommt ein Schritt zweimal vor, weil die Biene auch an der nächsten Blüte wieder Nektar trinkt.' },
];

const CROSS_ITEMS = [
  { q: 'Bei vielen zwittrigen Blüten sind Staubblätter und Narbe <b>nicht gleichzeitig reif</b>. Was ist zuerst reif?', o: ['die Narbe, sie öffnet sich und wird klebrig', 'der Pollen im Staubbeutel', 'die Frucht', 'die Samen'], a: 0,
    hint: ['Der Pollen reift erst später im Staubbeutel heran.'], x: 'Zuerst öffnen sich die Narben und werden klebrig, der Pollen reift erst später.' },
  { q: 'Warum kann eine Kirschblüte ihre Narbe nicht mit dem <b>eigenen</b> Pollen bestäuben?', o: ['Narbe und Staubbeutel einer Blüte sind nicht gleichzeitig reif.', 'Die Narbe ist nicht klebrig genug.', 'Die Blüte hat keine Staubblätter.', 'Der Wind weht den Pollen immer weg.'], a: 0,
    hint: ['Schau auf die rechte Blüte in Abbildung 2: Die Narbe ist reif, aber der Staubbeutel …', '… ist noch unreif.'], x: 'Narbe und Pollen einer Blüte reifen zeitversetzt. So kann sich die Blüte nicht selbst bestäuben.' },
  { kind: 'type', q: 'Pollen wird von einer Pflanze zu einer <b>anderen</b> übertragen. Wie heißt das?', fields: [{ label: 'Antwort', accept: ['Fremdbestäubung', 'die Fremdbestäubung'], sol: 'Fremdbestäubung' }],
    hint: ['Der Pollen kommt von einer fremden Blüte.', 'Das Wort beginnt mit „Fremd…“.'], x: 'Das nennt man Fremdbestäubung.' },
  { kind: 'type', q: 'Weil Insekten bei der Bestäubung helfen, spricht man von …', fields: [{ label: 'Antwort', accept: ['Insektenbestäubung', 'Tierbestäubung'], sol: 'Insektenbestäubung' }],
    hint: ['Das Wort beginnt mit dem Helfer.', 'Insekten…'], x: 'Man spricht von Insektenbestäubung (eine Form der Tierbestäubung).' },
  { q: 'In Abbildung 2 fliegt die Biene von einer Blüte mit reifem Pollen zu einer Blüte mit …', o: ['reifer, klebriger Narbe und unreifem Staubbeutel', 'unreifer Narbe und reifem Staubbeutel', 'abgefallenen Kronblättern', 'einer fertigen Kirsche'], a: 0,
    hint: ['Den Pollen kann sie nur auf einer reifen Narbe abstreifen.'], x: 'Die zweite Blüte hat schon eine reife, klebrige Narbe, aber ihre eigenen Staubbeutel sind noch unreif.' },
  { kind: 'groups', q: 'Welche Blüte in Abbildung 2 hat was?', groups: ['erste Blüte', 'zweite Blüte'],
    items: [['reifer Pollen im Staubbeutel', 0], ['unreifer Staubbeutel', 1], ['Pollenkorn auf der Narbe', 1]],
    hint: ['Die Biene holt den Pollen bei der ersten Blüte ab und bringt ihn zur zweiten.'], x: 'Erste Blüte: reifer Pollen. Zweite Blüte: unreifer Staubbeutel, aber ein Pollenkorn auf der reifen Narbe.' },
];

const MOUTH_ITEMS = [
  { q: 'Welche Mundwerkzeuge haben <b>Bienen</b>?', o: ['einen kurzen Rüssel', 'einen langen, aufrollbaren Rüssel', 'sehr kurze Mundwerkzeuge', 'gar keine'], a: 0,
    hint: ['Sie kommen gut an den Nektar in flachen Blüten.'], x: 'Bienen haben einen kurzen Rüssel und kommen gut an Nektar in flachen Blüten.' },
  { q: 'Welche Mundwerkzeuge haben <b>Schmetterlinge</b>?', o: ['oft einen langen, aufrollbaren Rüssel', 'einen kurzen Rüssel', 'sehr kurze Mundwerkzeuge', 'Zähne'], a: 0,
    hint: ['Damit erreichen sie auch den Nektar in tiefen Blüten.'], x: 'Schmetterlinge haben oft einen langen, aufrollbaren Rüssel.' },
  { q: 'Welche Blüten können <b>Fliegen</b> nutzen?', o: ['nur ganz flache Blüten', 'tiefe Blüten', 'alle Blüten', 'nur geschlossene Blüten'], a: 0,
    hint: ['Fliegen haben sehr kurze Mundwerkzeuge.'], x: 'Fliegen können nur auf ganz flachen Blüten Nahrung aufnehmen.' },
  { kind: 'pairs', q: 'Welche Blüte passt zu welchem Bestäuber? (Abbildung 4)', pairs: [['Honigbiene (Rüssel 7 mm)', 'Apfelbaum (flache Blüte)'], ['Schmetterling (Rüssel 20 mm)', 'Heidenelke (tiefe Blüte)']],
    hint: ['Je tiefer die Blüte, desto länger muss der Rüssel sein.'], x: 'Der lange Rüssel des Schmetterlings erreicht den Nektar in der tiefen Heidenelke, die Biene nutzt die flache Apfelblüte.' },
  { kind: 'groups', q: 'Flache oder tiefe Blüte: Wer kommt an den Nektar?', groups: ['flache Blüten', 'auch tiefe Blüten'],
    items: [['Biene', 0], ['Fliege', 0], ['Schmetterling', 1]], hint: ['Nur ein Insekt hat einen langen Rüssel.'], x: 'Bienen und Fliegen nutzen flache Blüten, Schmetterlinge mit ihrem langen Rüssel auch tiefe.' },
  { q: 'Warum können manche Blüten nur von <b>bestimmten</b> Insekten bestäubt werden?', o: ['Insekten haben unterschiedliche Mundwerkzeuge und erreichen den Nektar nur in passenden Blüten.', 'Manche Insekten mögen keinen Nektar.', 'Manche Blüten haben keinen Pollen.', 'Insekten fliegen nur bei Wind.'], a: 0,
    hint: ['Denk an den Rüssel.'], x: 'Wegen der unterschiedlichen Mundwerkzeuge passen bestimmte Insekten zu bestimmten Blüten.' },
  { q: 'Wer sind die <b>wichtigsten</b> Bestäuber?', o: ['Bienen', 'Schmetterlinge', 'Fliegen', 'Ameisen'], a: 0, hint: ['Sie stehen im Text an erster Stelle.'], x: 'Bienen sind die wichtigsten Bestäuber, aber auch andere Insekten bestäuben Blüten.' },
];

const WIND_ITEMS = [
  { q: 'Die <b>Tierbestäubung</b> ist …', o: ['gerichtet: Ein Tier fliegt gezielt zu einer Blüte.', 'ungerichtet: Der Pollen wird zufällig verteilt.', 'nur bei Bäumen möglich.', 'dasselbe wie Befruchtung.'], a: 0,
    hint: ['Eine Biene weiß, wohin sie fliegt.'], x: 'Tierbestäubung ist gerichtet, weil das Tier gezielt zu einer Blüte fliegt.' },
  { q: 'Die <b>Windbestäubung</b> ist …', o: ['ungerichtet: Der Wind verteilt den Pollen zufällig.', 'gerichtet: Der Wind bringt den Pollen gezielt zur Narbe.', 'nur bei Blumen mit Duft möglich.', 'nur im Gewächshaus möglich.'], a: 0,
    hint: ['Der Wind weiß nicht, wo die nächste Blüte steht.'], x: 'Windbestäubung ist ungerichtet, der Pollen wird zufällig verteilt.' },
  { q: 'Der <b>Haselstrauch</b> bildet sehr viel mehr Pollen als die Kirsche. Warum?', o: ['Er wird durch den Wind bestäubt, und das ist ungerichtet.', 'Er wird von besonders vielen Bienen besucht.', 'Er hat keine Narbe.', 'Er blüht nur nachts.'], a: 0,
    hint: ['Wie kommt sein Pollen zur nächsten Blüte?', 'Bei zufälliger Verteilung landet nur wenig Pollen auf einer Narbe.'], x: 'Der Haselstrauch wird durch den Wind bestäubt. Weil das ungerichtet ist, braucht er viel mehr Pollen.' },
  { kind: 'groups', q: 'Tierbestäubung oder Windbestäubung?', groups: ['Tier', 'Wind'],
    items: [['gerichtet', 0], ['ungerichtet', 1], ['braucht sehr viel Pollen', 1], ['bunte Blüten mit Duft und Nektar', 0], ['Haselstrauch', 1], ['Kirsche', 0]],
    hint: ['Bunte Blüten, Duft und Nektar sind für Tiere da.', 'Der Haselstrauch braucht viel Pollen.'], x: 'Tier: gerichtet, bunte Blüten mit Duft und Nektar, z. B. Kirsche. Wind: ungerichtet, viel Pollen, z. B. Haselstrauch.' },
  { kind: 'type', q: 'Bestäubung durch Insekten und andere Tiere nennt man …', fields: [{ label: 'Antwort', accept: ['Tierbestäubung', 'Insektenbestäubung'], sol: 'Tierbestäubung' }],
    hint: ['Es gibt Wind… und …bestäubung.', 'Das Wort beginnt mit „Tier…“.'], x: 'Das ist die Tierbestäubung, bei Insekten auch Insektenbestäubung.' },
];

// ---------------------------------------------------------------------------
// Reproduction (worksheet "Aufbau der Kirschblüte", tasks 3 and 4)
// ---------------------------------------------------------------------------
const REPRO_STEPS = ['Kronblätter locken Insekten an', 'Ein Insekt bringt Pollen auf die Narbe einer anderen Blüte (Bestäubung)', 'Pollen und Eizelle vereinigen sich (Befruchtung)', 'Aus dem Stempel entwickelt sich die Frucht', 'Die Frucht enthält die Samen', 'Aus den Samen wachsen neue Pflanzen'];

const REPRO_ITEMS = [
  { q: 'Was ist die <b>Bestäubung</b>?', o: ['Pollen gelangt auf die Narbe.', 'Pollen und Eizelle vereinigen sich.', 'Aus dem Stempel wird die Frucht.', 'Die Kronblätter fallen ab.'], a: 0,
    hint: ['Hier ist noch nichts verschmolzen, der Pollen liegt nur auf der Narbe.'], x: 'Bestäubung: Pollen wird auf die klebrige Narbe übertragen.' },
  { q: 'Was ist die <b>Befruchtung</b>?', o: ['Pollen und Eizelle vereinigen sich.', 'Pollen gelangt auf die Narbe.', 'Die Biene trinkt Nektar.', 'Der Samen keimt.'], a: 0,
    hint: ['Hier kommen männliche und weibliche Geschlechtszelle zusammen.'], x: 'Befruchtung: Pollen und Eizelle vereinigen sich.' },
  { q: 'Was kommt <b>zuerst</b>?', o: ['die Bestäubung', 'die Befruchtung', 'die Frucht', 'die Samen'], a: 0, hint: ['Erst muss der Pollen überhaupt auf der Narbe ankommen.'], x: 'Erst die Bestäubung, danach die Befruchtung.' },
  { kind: 'groups', q: 'Bestäubung oder Befruchtung?', groups: ['Bestäubung', 'Befruchtung'],
    items: [['Pollen gelangt auf die Narbe', 0], ['Die Biene streift Pollen ab', 0], ['Pollen und Eizelle vereinigen sich', 1], ['Danach entwickelt sich die Frucht', 1]],
    hint: ['Bei der Bestäubung hilft die Biene.', 'Bei der Befruchtung verschmelzen Zellen.'], x: 'Bestäubung = Pollen auf die Narbe. Befruchtung = Pollen und Eizelle vereinigen sich.' },
  { kind: 'type', q: 'Pollen und Eizelle vereinigen sich. Wie heißt das?', fields: [{ label: 'Antwort', accept: ['Befruchtung', 'die Befruchtung'], sol: 'Befruchtung' }],
    hint: ['Nicht Bestäubung!', 'Das Wort beginnt mit „Be…“ und hat mit Frucht zu tun.'], x: 'Das ist die Befruchtung.' },
  { q: 'Was enthält die Frucht in ihrem Inneren?', o: ['die Samen', 'den Pollen', 'die Staubblätter', 'den Nektar'], a: 0, hint: ['Bei der Kirsche ist es der harte Kern.'], x: 'Die Frucht enthält die Samen, aus denen sich die Pflanzen der nächsten Generation entwickeln.' },
  { q: 'Was entwickelt sich aus den <b>Samen</b>?', o: ['die Pflanzen der nächsten Generation', 'neue Kronblätter', 'der Pollen', 'die Narbe'], a: 0, hint: ['Pflanzt man einen Kirschkern ein, …'], x: 'Aus den Samen entwickeln sich neue Pflanzen.' },
];

const REPRO_CHAIN_ITEMS = [
  { kind: 'order', q: 'Bring die Fortpflanzung der Blütenpflanze in die richtige Reihenfolge.', items: REPRO_STEPS,
    hint: ['Am Anfang steht das Anlocken, am Ende stehen neue Pflanzen.', 'Erst Bestäubung, dann Befruchtung.'], x: 'Anlocken → Bestäubung → Befruchtung → Frucht → Samen → neue Pflanzen.' },
  { kind: 'cloze', q: 'Ergänze den Text vom Arbeitsblatt.', s: 'Die auffälligen ___ locken Insekten an, die Pollen von den ___ auf die ___ einer anderen Blüte übertragen. Nach dieser ___ kommt es zur Vereinigung von Pollen und Eizelle, also zur ___. Daraufhin entwickelt sich aus dem ___ die Frucht.',
    answers: ['Kronblätter', 'Staubblättern', 'Narbe', 'Bestäubung', 'Befruchtung', 'Stempel'], o: ['Kronblätter', 'Staubblättern', 'Narbe', 'Bestäubung', 'Befruchtung', 'Stempel', 'Kelchblätter', 'Blütenboden'],
    hint: ['Die Lücken kommen in der Reihenfolge, in der alles passiert.', 'Erst Bestäubung, dann Befruchtung.'], x: 'So steht es auf dem Arbeitsblatt zur Kirschblüte.' },
  { q: 'Nach der Befruchtung <b>verkümmern</b> Kron- und Staubblätter. Welche Vermutung passt am besten?', o: ['Sie werden nicht mehr gebraucht: Es müssen keine Insekten mehr angelockt und kein Pollen mehr gebildet werden.', 'Die Bienen fressen sie auf.', 'Sie werden zur Frucht.', 'Sie verkümmern, weil es im Sommer zu kalt ist.'], a: 0,
    hint: ['Überlege, welche Aufgabe Kronblätter und Staubblätter hatten.', 'Ist die Eizelle befruchtet, ist diese Aufgabe erledigt.'], x: 'Nach der Befruchtung haben Kron- und Staubblätter ihre Aufgabe erfüllt. Die Pflanze braucht sie nicht mehr und kann ihre Kraft in die Frucht stecken.' },
  { q: 'Welcher Blütenteil bleibt nach der Befruchtung und wird zur Frucht?', o: ['der Stempel', 'die Kronblätter', 'die Staubblätter', 'die Kelchblätter'], a: 0, hint: ['Es ist das weibliche Blütenorgan.'], x: 'Aus dem Stempel entwickelt sich die Frucht.' },
];

// ---------------------------------------------------------------------------
// Fruit types and seed dispersal (worksheet "Verbreitung von Früchten (1)")
// ---------------------------------------------------------------------------
const FRUIT_TYPES = {
  flug: { name: 'Flugfrucht', many: 'Flugfrüchte', way: 'Wind', def: 'fliegen möglichst gut und weit mit dem Wind davon' },
  schleuder: { name: 'Schleuderfrucht', many: 'Schleuderfrüchte', way: 'selbst', def: 'springen blitzschnell auf und schleudern die Samen heraus' },
  streu: { name: 'Streufrucht', many: 'Streufrüchte', way: '', def: 'entlassen die Samen, wenn sie vom Wind oder einem Tier angestoßen werden' },
  ameise: { name: 'Ameisenfrucht', many: 'Ameisenfrüchte', way: 'Tier', def: 'besitzen nahrhafte Anhängsel, die Ameisen fressen, und werden von Ameisen fortgetragen' },
  klett: { name: 'Klettfrucht', many: 'Klettfrüchte', way: 'Tier', def: 'besitzen Hakenhärchen wie ein Klettverschluss und bleiben in Fell, Gefieder oder Kleidung hängen' },
  lock: { name: 'Lockfrucht', many: 'Lockfrüchte', way: 'Tier', def: 'sind auffällig gefärbt und haben hartschalige, unverdauliche Samen, die Tiere mit dem Kot ausscheiden' },
  schwimm: { name: 'Schwimmsamen', many: 'Schwimmsamen', way: 'Wasser', def: 'werden von der Wasserströmung fortgetrieben' },
};
const FT = Object.keys(FRUIT_TYPES);
const WAYS = { Wind: 'Windausbreitung', Tier: 'Tierausbreitung', selbst: 'Selbstausbreitung', Wasser: 'Wasserausbreitung' };
const PLANTS = {
  loewenzahn: { name: 'Löwenzahn', type: 'flug', look: 'Jeder Samen hängt an einem kleinen Schirmchen.' },
  springkraut: { name: 'Springkraut', type: 'schleuder', look: 'Die Frucht platzt bei Berührung auf, rollt sich ein und wirft die Samen heraus.' },
  kirsche: { name: 'Kirsche', type: 'lock', look: 'Die Frucht ist rot und saftig, innen liegt ein harter Kern.' },
  ahorn: { name: 'Ahorn', type: 'flug', look: 'Die Frucht hat zwei Flügel und dreht sich wie ein Propeller.' },
  veilchen: { name: 'Veilchen', type: 'ameise', look: 'Der Samen hat ein fetthaltiges Anhängsel.' },
  birke: { name: 'Birke', type: 'flug', look: 'Das winzige Nüsschen hat zwei dünne Flügelhäute.' },
  klatschmohn: { name: 'Klatschmohn', type: 'streu', look: 'Die Kapsel hat oben kleine Löcher, aus denen die Samen rieseln, wenn sie angestoßen wird.' },
  wildemoehre: { name: 'Wilde Möhre', type: 'klett', look: 'Die Frucht ist mit kleinen Haken besetzt.' },
  seerose: { name: 'Seerose', type: 'schwimm', look: 'Die Pflanze lebt im Wasser, ihre Samen treiben auf dem Wasser.' },
};

const typeDefItems = FT.map(k => ({ q: `Welcher Fruchttyp ${k === 'schwimm' ? 'ist gemeint? Sie' : 'ist das? Sie'} <b>${FRUIT_TYPES[k].def}</b>.`,
  o: [FRUIT_TYPES[k].many, ...shuffle(FT.filter(x => x !== k)).slice(0, 3).map(x => FRUIT_TYPES[x].many)], a: 0,
  hint: [`Der Name verrät, was die Frucht tut oder wem sie etwas bietet.`], x: `${FRUIT_TYPES[k].many} ${FRUIT_TYPES[k].def}.` }));
// The three wrong fruit types of each definition question are drawn once when the page loads.
const FRUIT_TYPE_ITEMS = [
  ...typeDefItems,
  { kind: 'type', q: 'Früchte mit Hakenhärchen wie ein Klettverschluss heißen …', fields: [{ label: 'Fruchttyp', accept: ['Klettfrüchte', 'Klettfrucht'], sol: 'Klettfrüchte' }],
    hint: ['Denk an einen Klettverschluss am Schuh.', 'Das Wort beginnt mit „Klett…“.'], x: 'Klettfrüchte bleiben in Fell, Gefieder oder Kleidung hängen.' },
  { kind: 'type', q: 'Auffällig gefärbte Früchte, die Tiere fressen, heißen …', fields: [{ label: 'Fruchttyp', accept: ['Lockfrüchte', 'Lockfrucht'], sol: 'Lockfrüchte' }],
    hint: ['Die Farbe lockt die Tiere an.', 'Das Wort beginnt mit „Lock…“.'], x: 'Lockfrüchte sind auffällig gefärbt und haben hartschalige, unverdauliche Samen.' },
  { kind: 'pairs', q: 'Welche Ausbreitungsart gehört zu welchem Fruchttyp?', pairs: [['Flugfrüchte', 'Windausbreitung'], ['Schleuderfrüchte', 'Selbstausbreitung'], ['Klettfrüchte', 'Tierausbreitung'], ['Schwimmsamen', 'Wasserausbreitung']],
    hint: ['Schleuderfrüchte brauchen keinen Helfer.'], x: 'Flug → Wind, Schleuder → selbst, Klett → Tier, Schwimmsamen → Wasser.' },
];

const plantItems = Object.keys(PLANTS).map(k => {
  const p = PLANTS[k], t = FRUIT_TYPES[p.type];
  const wrong = { flug: ['Klettfrucht', 'Streufrucht', 'Schleuderfrucht'], klett: ['Flugfrucht', 'Lockfrucht', 'Ameisenfrucht'], lock: ['Ameisenfrucht', 'Klettfrucht', 'Streufrucht'],
    ameise: ['Lockfrucht', 'Klettfrucht', 'Flugfrucht'], schleuder: ['Streufrucht', 'Flugfrucht', 'Lockfrucht'], streu: ['Schleuderfrucht', 'Flugfrucht', 'Klettfrucht'],
    schwimm: ['Flugfrucht', 'Streufrucht', 'Lockfrucht'] }[p.type];
  return { q: `<b>${p.name}</b>: Welcher Fruchttyp ist das?`, o: [t.name, ...wrong], a: 0, hint: [p.look, `${t.many} ${t.def}.`],
    x: `${p.name}: ${t.name}${t.way ? ` (${WAYS[t.way]})` : ''}. ${p.look}` };
});
const TRAP_ITEMS = [
  { q: 'Die <b>Birke</b> ist eine …', o: ['Flugfrucht, ihre Nüsschen haben Flügelhäute', 'Klettfrucht, sie bleibt im Fell hängen', 'Schwimmfrucht, sie treibt im Wasser', 'Lockfrucht, Vögel fressen sie'], a: 0,
    hint: ['Schau dir die Zeichnung g) an: zwei dünne Häutchen rechts und links.'], x: 'Die Birke hat Flugfrüchte mit zwei Flügelhäuten, sie werden vom Wind verbreitet.' },
  { q: 'Die <b>Wilde Möhre</b> ist eine …', o: ['Klettfrucht, sie hat kleine Haken', 'Flugfrucht, weil sie leicht ist', 'Schleuderfrucht', 'Ameisenfrucht'], a: 0,
    hint: ['Schau dir die Zeichnung i) an: Die Frucht ist voller Haken.'], x: 'Die Wilde Möhre hat Hakenhärchen und bleibt im Fell von Tieren hängen: Klettfrucht, Tierausbreitung.' },
  { q: 'Warum werden die Samen der <b>Kirsche</b> von Tieren nicht verdaut?', o: ['Sie sind hartschalig und unverdaulich.', 'Die Tiere spucken sie immer aus.', 'Sie sind giftig.', 'Sie sind zu klein.'], a: 0,
    hint: ['Denk an den harten Kirschkern.'], x: 'Lockfrüchte haben hartschalige, unverdauliche Samen, die mit dem Kot an einem anderen Ort ausgeschieden werden.' },
  { q: 'Warum müssen Samen über <b>weite Strecken</b> transportiert werden?', o: ['Damit sich die Pflanzenart weit verbreitet und neue Standorte erobert.', 'Damit die Samen trocken bleiben.', 'Damit die Tiere satt werden.', 'Damit die Frucht schneller reif wird.'], a: 0,
    hint: ['Am selben Ort wäre es für viele junge Pflanzen zu eng.'], x: 'So kann sich eine Pflanzenart weit verbreiten und sogar neue Standorte „erobern“.' },
  { q: 'Wie verbreitet sich das <b>Veilchen</b>?', o: ['Ameisen tragen die Samen fort, weil sie das nahrhafte Anhängsel fressen.', 'Der Wind trägt die Samen fort.', 'Die Samen schwimmen.', 'Vögel fressen die Früchte.'], a: 0,
    hint: ['Sein Samen hat ein fetthaltiges Anhängsel.'], x: 'Das Veilchen hat Ameisenfrüchte: Ameisen tragen sie wegen des nahrhaften Anhängsels fort.' },
];

const SORT_DISPERSAL = [
  ...Object.keys(PLANTS).filter(k => FRUIT_TYPES[PLANTS[k].type].way).map(k => ({ t: PLANTS[k].name, w: FRUIT_TYPES[PLANTS[k].type].way })),
  ...FT.filter(k => FRUIT_TYPES[k].way).map(k => ({ t: FRUIT_TYPES[k].many, w: FRUIT_TYPES[k].way })),
].map(x => ({ t: x.t, b: Object.keys(WAYS).indexOf(x.w) }));

// ---------------------------------------------------------------------------
// Autumn leaf colour (notebook entry of 13.11., no printed sheet)
// ---------------------------------------------------------------------------
const LEAF_STEPS = ['In den Blättern ist der grüne Farbstoff Chlorophyll, er hilft bei der Photosynthese.', 'Im Winter wird es früher dunkel und kälter.', 'Gefriert Wasser im Blatt, werden Nährstoffe und Chlorophyll zerstört.', 'Der Baum baut das Chlorophyll vorher ab und speichert seine Bestandteile in Stamm und Wurzeln.', 'Ohne das Grün werden gelbe und braune Farbtöne sichtbar.'];
const LEAF_ITEMS = [
  { kind: 'type', q: 'Wie heißt der grüne Farbstoff in den Blättern?', fields: [{ label: 'Farbstoff', accept: ['Chlorophyll', 'Blattgrün'], sol: 'Chlorophyll' }],
    hint: ['Man sagt auch Blattgrün dazu.', 'Das Wort beginnt mit „Chloro…“.'], x: 'Der grüne Farbstoff heißt Chlorophyll.' },
  { q: 'Wozu braucht die Pflanze das <b>Chlorophyll</b>?', o: ['um Sonnenlicht für die Photosynthese zu nutzen', 'um Insekten anzulocken', 'um sich vor Frost zu schützen', 'um Wasser zu speichern'], a: 0,
    hint: ['Es hat mit Licht zu tun.'], x: 'Chlorophyll hilft der Pflanze, Sonnenlicht für die Photosynthese zu nutzen.' },
  { q: 'Was ändert sich im Herbst und Winter?', o: ['Es wird früher dunkel und kälter.', 'Es wird heller und wärmer.', 'Es regnet nie mehr.', 'Die Bäume bekommen mehr Licht.'], a: 0, hint: ['Denk an deinen Schulweg im Dezember.'], x: 'Im Winter wird es früher dunkel und kälter.' },
  { q: 'Was passiert, wenn das Wasser in den Blättern <b>gefriert</b>?', o: ['Wichtige Nährstoffe und das Chlorophyll werden zerstört.', 'Das Blatt wird grüner.', 'Das Blatt bildet neue Blüten.', 'Nichts, Blätter vertragen Frost gut.'], a: 0,
    hint: ['Für den Baum wäre das ein Verlust.'], x: 'Gefriert Wasser in den Blättern, werden wichtige Nährstoffe und das Chlorophyll zerstört.' },
  { q: 'Was macht der Baum deshalb <b>vor</b> dem Winter?', o: ['Er baut das Chlorophyll ab und speichert seine Bestandteile.', 'Er bildet besonders viel Chlorophyll.', 'Er färbt seine Blätter grün nach.', 'Er lässt die Blätter einfrieren.'], a: 0,
    hint: ['Er rettet die wertvollen Teile, bevor der Frost kommt.'], x: 'Der Baum baut das Chlorophyll vorher ab und speichert seine Bestandteile.' },
  { q: 'Wo speichert der Baum die Bestandteile des Chlorophylls?', o: ['in seinem Stamm und seinen Wurzeln', 'in den Blättern', 'in den Blüten', 'in den Früchten'], a: 0,
    hint: ['Dort sind sie vor Frost und Kälte geschützt.'], x: 'In Stamm und Wurzeln, dort sind sie vor Frost und Kälte geschützt.' },
  { q: 'Welcher Stoff ist ein Bestandteil des Chlorophylls, den der Baum speichert?', o: ['Magnesium', 'Zucker', 'Sauerstoff', 'Nektar'], a: 0, hint: ['Es ist ein Mineralstoff und beginnt mit M.'], x: 'Zum Beispiel Magnesium.' },
  { q: 'Woher kommt die <b>gelbe</b> Farbe im Herbst?', o: ['Sie war schon da, wurde aber vom Grün verdeckt.', 'Der Baum malt die Blätter neu an.', 'Die Sonne färbt die Blätter gelb.', 'Der Frost macht die Blätter gelb.'], a: 0,
    hint: ['Das Gelb entsteht nicht neu.', 'Wenn das Grün weg ist, sieht man, was darunter ist.'], x: 'Das Grün hat das Gelb vorher verdeckt. Ist das Chlorophyll abgebaut, werden gelbe und braune Farbtöne sichtbar.' },
];
const LEAF_CHAIN_ITEMS = [
  { kind: 'order', q: 'Bring die Erklärung in die richtige Reihenfolge.', items: LEAF_STEPS,
    hint: ['Am Anfang steht, was im grünen Blatt ist.', 'Am Ende siehst du die Herbstfarben.'], x: 'So steht die Erklärungskette in deinem Heft.' },
  { kind: 'cloze', q: 'Ergänze die Erklärung.', s: 'Im Herbst baut der Baum den grünen Farbstoff ___ ab und speichert seine Bestandteile, zum Beispiel ___, in Stamm und ___. Dort sind sie vor ___ geschützt. Danach werden ___ und braune Farbtöne sichtbar.',
    answers: ['Chlorophyll', 'Magnesium', 'Wurzeln', 'Frost', 'gelbe'], o: ['Chlorophyll', 'Magnesium', 'Wurzeln', 'Frost', 'gelbe', 'Blüten', 'grüne'],
    hint: ['Der grüne Farbstoff hat einen griechischen Namen.', 'Das Gelb war vorher nur verdeckt.'], x: 'So erklärt sich der Farbwechsel im Herbst.' },
  { kind: 'multi', q: 'Welche Farben bekommen die Blätter der Eiche im Herbst? Tippe alle an.', o: ['gelb', 'braun', 'orange', 'blau'], right: [0, 1, 2],
    hint: ['Blau gehört nicht dazu.'], x: 'Die Leitfrage im Heft: Warum werden die grünen Eichenblätter gelb, braun oder orange?' },
];

// ---------------------------------------------------------------------------
// Write tasks (open answers as in the test; model answer and key terms)
// ---------------------------------------------------------------------------
const WRITE_FUNCTION = [
  { q: 'Nenne die Funktion der <b>Kelchblätter, Kronblätter, Staubblätter</b> und des <b>Stempels</b>.',
    m: 'Die Kelchblätter schützen das Innere der Blüte. Die Kronblätter locken Insekten an und schützen bei geschlossener Blüte die inneren Teile. Die Staubblätter sind die männlichen Blütenorgane, ihr Staubbeutel enthält den Pollen mit den männlichen Geschlechtszellen. Der Stempel ist das weibliche Blütenorgan, in seiner Samenanlage liegt die Eizelle.',
    k: [['schützen', 'Schutz'], ['locken', 'anlocken'], ['Pollen', 'Blütenstaub'], ['männlich'], ['weiblich'], ['Eizelle', 'Samenanlage']] },
  { q: 'Beschreibe den Aufbau des <b>Stempels</b>.',
    m: 'Der Stempel besteht unten aus dem verdickten Fruchtknoten, darüber dem langgezogenen Griffel und oben der klebrigen Narbe. Im Fruchtknoten liegt die Samenanlage mit der Eizelle.',
    k: [['Fruchtknoten'], ['Griffel'], ['Narbe'], ['klebrig'], ['Samenanlage'], ['Eizelle']] },
];
const WRITE_POLLINATION = [
  { q: 'Erkläre, warum eine Kirschblüte ihre Narbe <b>nicht mit dem eigenen Pollen</b> bestäuben kann.',
    m: 'Narbe und Staubbeutel einer Blüte sind nicht gleichzeitig reif. Zuerst ist die Narbe reif und klebrig, während der Pollen im Staubbeutel noch unreif ist. Ist der Pollen später reif, kann er nicht mehr auf die eigene Narbe. Deshalb bringt eine Biene Pollen von einer anderen Blüte, das ist Fremdbestäubung.',
    k: [['Narbe'], ['Staubbeutel', 'Pollen'], ['nicht gleichzeitig', 'zeitversetzt', 'verschiedenen Zeiten', 'nacheinander', 'zuerst', 'später'], ['Fremdbestäubung', 'andere Blüte', 'anderen Blüte']] },
  { q: 'Ein Landwirt ist allergisch gegen Bienen und arbeitet in einem geschlossenen Gewächshaus. Nenne <b>zwei Möglichkeiten</b>, wie seine Tomatenpflanzen trotzdem bestäubt werden können.',
    m: 'Er kann andere Insekten ins Gewächshaus bringen, zum Beispiel Hummeln. Er kann den Pollen selbst mit einem Pinsel auf die Narben übertragen. Er kann die Pflanzen schütteln oder einen Ventilator als Wind nutzen, damit der Pollen auf die Narbe gelangt.',
    k: [['Hummel', 'Fliege', 'Insekt', 'Schmetterling'], ['Pinsel', 'Hand', 'selbst'], ['schütteln', 'Ventilator', 'Wind']] },
  { q: 'Erkläre, warum der <b>Haselstrauch</b> viel mehr Pollen bildet als eine Pflanze mit Tierbestäubung.',
    m: 'Der Haselstrauch wird durch den Wind bestäubt. Die Windbestäubung ist ungerichtet, der Wind verteilt den Pollen zufällig, und nur wenig davon landet auf einer Narbe. Bei der Tierbestäubung fliegt ein Tier gezielt zur nächsten Blüte, sie ist gerichtet, deshalb reicht dort weniger Pollen.',
    k: [['Wind'], ['ungerichtet', 'zufällig'], ['gerichtet', 'gezielt'], ['Narbe']] },
];
const WRITE_REPRO = [
  { q: 'Erkläre in eigenen Worten, wie die <b>Fortpflanzung</b> der Blütenpflanzen funktioniert.',
    m: 'Die auffälligen Kronblätter locken Insekten wie Bienen an. Sie bringen Pollen von den Staubblättern auf die klebrige Narbe einer anderen Blüte, das ist die Bestäubung. Danach vereinigen sich Pollen und Eizelle, das ist die Befruchtung. Aus dem Stempel entwickelt sich die Frucht, die in ihrem Inneren die Samen enthält. Aus den Samen wachsen die Pflanzen der nächsten Generation.',
    k: [['Kronblätter', 'anlocken', 'locken'], ['Pollen'], ['Narbe'], ['Bestäubung'], ['Befruchtung'], ['Eizelle'], ['Frucht'], ['Samen']] },
  { q: 'Nach der Befruchtung verkümmern Kron- und Staubblätter. Stelle eine <b>begründete Vermutung</b> auf, warum.',
    m: 'Ich vermute, dass Kron- und Staubblätter nach der Befruchtung nicht mehr gebraucht werden. Die Kronblätter sollten Insekten anlocken und die Staubblätter Pollen liefern, beides ist nach der Befruchtung erledigt. Die Pflanze kann ihre Kraft und Nährstoffe dann für die Frucht mit den Samen nutzen.',
    k: [['nicht mehr gebraucht', 'nicht mehr nötig', 'braucht', 'Aufgabe erfüllt', 'erledigt'], ['anlocken', 'locken', 'Insekten'], ['Pollen'], ['Frucht', 'Samen'], ['Kraft', 'Nährstoffe', 'Energie']] },
];
const WRITE_FRUITS = [
  { q: 'Erläutere am Beispiel der Ausbreitung von Früchten das Basiskonzept <b>Struktur und Funktion</b>.',
    m: 'Der Bau einer Frucht (Struktur) passt zu ihrer Aufgabe (Funktion), die Samen zu verbreiten. Der Ahorn hat Flügel, damit seine Frucht weit mit dem Wind fliegt. Die Wilde Möhre hat Haken, damit sie im Fell von Tieren hängen bleibt. Die Kirsche ist auffällig gefärbt, damit Tiere sie fressen und die Samen an einem anderen Ort ausscheiden.',
    k: [['Struktur', 'Bau', 'Aufbau'], ['Funktion', 'Aufgabe'], ['Flügel', 'Schirm'], ['Haken', 'Klett'], ['damit']] },
  { q: 'Ordne der <b>Wilden Möhre</b> und dem <b>Löwenzahn</b> eine Ausbreitungsart und einen Fruchttyp zu und begründe.',
    m: 'Die Wilde Möhre ist eine Klettfrucht und wird durch Tiere verbreitet, weil ihre Hakenhärchen im Fell hängen bleiben. Der Löwenzahn ist eine Flugfrucht und wird durch den Wind verbreitet, weil seine Samen an kleinen Schirmchen weit davonfliegen.',
    k: [['Klettfrucht', 'Klettfrüchte'], ['Tier'], ['Haken'], ['Flugfrucht', 'Flugfrüchte'], ['Wind'], ['Schirm', 'fliegen', 'leicht']] },
];
const WRITE_LEAVES = [
  { q: 'Erkläre, warum die grünen Blätter der Eiche im Herbst <b>gelb, braun oder orange</b> werden.',
    m: 'In den Blättern ist der grüne Farbstoff Chlorophyll, der der Pflanze hilft, Sonnenlicht für die Photosynthese zu nutzen. Im Winter wird es früher dunkel und kälter, und gefrierendes Wasser würde Nährstoffe und Chlorophyll zerstören. Deshalb baut der Baum das Chlorophyll vorher ab und speichert seine Bestandteile, zum Beispiel Magnesium, in Stamm und Wurzeln, wo sie vor Frost geschützt sind. Ohne das Grün werden die gelben und braunen Farbtöne sichtbar, die vorher verdeckt waren.',
    k: [['Chlorophyll', 'Blattgrün'], ['Photosynthese', 'Sonnenlicht'], ['kalt', 'Frost', 'gefriert', 'Winter'], ['abbauen', 'baut', 'abgebaut'], ['Stamm', 'Wurzel', 'speichert'], ['verdeckt', 'sichtbar']] },
];

// ---------------------------------------------------------------------------
// Worlds. Never reorder worlds or levels: progress is stored per world id and position.
// ---------------------------------------------------------------------------
const TOPICS = [
  {
    id: 'structure', img: 'img/structure.webp', title: 'Aufbau der Kirschblüte', sub: 'Alle Teile von außen nach innen, mit Beschriftung', art: 'flower', badge: 'Blütenkenner',
    learn: [
      { h: 'Grundbauplan', p: 'Blüten sehen unterschiedlich aus, aber ihr Aufbau und die Reihenfolge der Teile von außen nach innen sind gleich: Kelchblätter, Kronblätter, Staubblätter, Stempel. Sie unterscheiden sich in Anzahl und Aussehen der Teile. Stehen viele Blüten dicht beieinander, bilden sie einen Blütenstand.', fig: flowerSvg({ numbers: true }) },
      { h: 'Die Nummern im Bild', steps: FLOWER_NUMBERS.map(k => PARTS[k].name) },
      { h: 'Die Teile', bullets: ['<b>Kelchblätter:</b> grün, am Rand des kelchförmigen <b>Blütenbodens</b>', '<b>Kronblätter:</b> fünf, weiß oder rosa', '<b>Staubblätter:</b> viele, gelb, je aus <b>Staubfaden</b> und <b>Staubbeutel</b>; im Staubbeutel liegt der Blütenstaub (Pollen)', '<b>Stempel:</b> in der Mitte, unten der verdickte <b>Fruchtknoten</b>, dann der lange <b>Griffel</b>, oben die klebrige <b>Narbe</b>; im Fruchtknoten liegt die <b>Samenanlage</b> mit der Eizelle'] },
    ],
    levels: [
      { type: 'mix', title: 'Was ist das?', items: PART_MC },
      { type: 'mix', title: 'Von außen nach innen', items: STRUCTURE_ITEMS },
      { type: 'mix', title: 'Beschriften', items: PART_TYPE },
      { type: 'mix', title: 'Alle Nummern', items: LABEL_ITEMS },
    ],
  },
  {
    id: 'function', img: 'img/function.webp', title: 'Funktion der Blütenteile', sub: 'Wozu ist welcher Teil da, männlich oder weiblich?', art: 'flower', badge: 'Funktionsprofi',
    learn: [
      { h: 'Bestandteil und Funktion', bullets: ['<b>Kelchblätter:</b> schützen das Innere der Blüte', '<b>Kronblätter:</b> locken Insekten an; bei geschlossener Blüte schützen sie die inneren Teile', '<b>Staubblätter:</b> männliche Blütenorgane; der Staubbeutel enthält den Pollen mit den männlichen Geschlechtszellen', '<b>Stempel:</b> weibliches Blütenorgan; in der Samenanlage liegt die Eizelle; die klebrige Narbe hält den Pollen fest; aus dem Stempel wird die Frucht', '<b>Blütenboden:</b> hier finden Insekten süßen Nektar'] },
      { h: 'Zwittrige Blüten', p: 'Die Kirschblüte hat männliche und weibliche Blütenorgane in einer Blüte. Solche Blüten nennt man zwittrig.' },
    ],
    levels: [
      { type: 'mix', title: 'Wozu ist das da?', items: FUNCTION_ITEMS },
      { type: 'mix', title: 'Welcher Teil?', items: WHICH_PART_ITEMS },
      { type: 'write', title: 'Wie in der Arbeit', items: WRITE_FUNCTION },
    ],
  },
  {
    id: 'pollination', img: 'img/pollination.webp', title: 'Bestäubung', sub: 'Bienen, Fremdbestäubung, Rüssel und Wind', art: 'flower', badge: 'Bienenflüsterer',
    learn: [
      { h: 'Die Bestäubung (M1)', p: 'Bunte Blüten und ihr Duft locken Insekten wie Bienen an. Am Blütenboden finden sie süßen Nektar, dabei bleibt Pollen an ihrem Körper hängen. An der nächsten Blüte überträgt die Biene einen Teil davon auf die Narbe. Das nennt man Bestäubung. Sie ist nötig, damit Früchte mit Samen entstehen.' },
      { h: 'Fremdbestäubung (M2)', p: 'Bei vielen zwittrigen Blüten sind Staubblätter und Narbe nicht gleichzeitig reif: Zuerst wird die Narbe klebrig, der Pollen reift erst später. So kann sich die Blüte nicht selbst bestäuben. Bringt die Biene Pollen von einer Pflanze zu einer anderen, heißt das Fremdbestäubung, und weil Insekten helfen, auch Insektenbestäubung.' },
      { h: 'Mundwerkzeuge (M3)', bullets: ['Bienen: kurzer Rüssel, flache Blüten (Apfelbaum, Rüssel 7 mm)', 'Fliegen: sehr kurze Mundwerkzeuge, nur ganz flache Blüten', 'Schmetterlinge: oft langer, aufrollbarer Rüssel, auch tiefe Blüten (Heidenelke, Rüssel 20 mm)'] },
      { h: 'Wind oder Tier?', bullets: ['Tierbestäubung ist gerichtet: Ein Tier fliegt gezielt zu einer Blüte.', 'Windbestäubung ist ungerichtet: Der Wind verteilt den Pollen zufällig.', 'Deshalb braucht der Haselstrauch (Windbestäubung) viel mehr Pollen.'] },
      { h: 'Der Weg zur bestäubten Blüte', steps: BEE_STEPS },
    ],
    levels: [
      { type: 'mix', title: 'Biene und Blüte', items: BEE_ITEMS },
      { type: 'mix', title: 'Fremdbestäubung', items: CROSS_ITEMS },
      { type: 'mix', title: 'Rüssel und Blüten', items: MOUTH_ITEMS },
      { type: 'mix', title: 'Wind oder Tier?', items: WIND_ITEMS },
      { type: 'write', title: 'Wie in der Arbeit', items: WRITE_POLLINATION },
    ],
  },
  {
    id: 'reproduction', img: 'img/reproduction.webp', title: 'Fortpflanzung', sub: 'Von der Bestäubung über die Befruchtung zur Frucht', art: 'flower', badge: 'Fruchtbringer',
    learn: [
      { h: 'Von der Blüte zur Frucht', steps: REPRO_STEPS },
      { h: 'Nicht verwechseln', bullets: ['<b>Bestäubung:</b> Pollen gelangt auf die Narbe.', '<b>Befruchtung:</b> Pollen und Eizelle vereinigen sich.'] },
      { h: 'Warum verkümmern Kron- und Staubblätter?', p: 'Eine begründete Vermutung: Nach der Befruchtung müssen keine Insekten mehr angelockt und kein Pollen mehr geliefert werden. Die Pflanze braucht diese Teile nicht mehr und kann ihre Kraft in die Frucht stecken.' },
    ],
    levels: [
      { type: 'mix', title: 'Bestäubung oder Befruchtung?', items: REPRO_ITEMS },
      { type: 'mix', title: 'Von der Blüte zur Frucht', items: REPRO_CHAIN_ITEMS },
      { type: 'write', title: 'Wie in der Arbeit', items: WRITE_REPRO },
    ],
  },
  {
    id: 'fruits', img: 'img/fruits.webp', title: 'Früchte und ihre Verbreitung', sub: 'Flug-, Klett-, Lockfrüchte und mehr: Wind, Tier, selbst oder Wasser', art: 'flower', badge: 'Samenflieger',
    learn: [
      { h: 'Warum Samen reisen', p: 'Früchte enthalten Samen, aus denen neue Pflanzen wachsen. Damit sich eine Art weit verbreitet und neue Standorte erobert, müssen die Samen weit transportiert werden: durch Wind, Tiere, Wasser oder ganz eigene Mechanismen.' },
      { h: 'Die Fruchttypen', bullets: FT.map(k => `<b>${FRUIT_TYPES[k].many}</b> ${FRUIT_TYPES[k].def}${FRUIT_TYPES[k].way ? ` (${WAYS[FRUIT_TYPES[k].way]})` : ''}.`) },
      { h: 'Die Pflanzen vom Arbeitsblatt', bullets: Object.keys(PLANTS).map(k => `<b>${PLANTS[k].name}:</b> ${FRUIT_TYPES[PLANTS[k].type].name}. ${PLANTS[k].look}`) },
    ],
    levels: [
      { type: 'mix', title: 'Fruchttypen', items: FRUIT_TYPE_ITEMS },
      { type: 'mix', title: 'Welche Pflanze, welcher Typ?', items: plantItems },
      { type: 'sort', title: 'Wind, Tier, selbst oder Wasser?', prompt: 'Wie wird das verbreitet?', buckets: Object.values(WAYS), items: SORT_DISPERSAL },
      { type: 'mix', title: 'Vorsicht, Falle!', items: TRAP_ITEMS },
      { type: 'write', title: 'Wie in der Arbeit', items: WRITE_FRUITS },
    ],
  },
  {
    id: 'leaves', img: 'img/leaves.webp', title: 'Blattfarbe im Herbst', sub: 'Warum grüne Blätter gelb, braun oder orange werden', art: 'flower', badge: 'Herbstforscher',
    learn: [
      { h: 'Die Erklärungskette', steps: LEAF_STEPS },
    ],
    levels: [
      { type: 'mix', title: 'Warum wird das Blatt gelb?', items: LEAF_ITEMS },
      { type: 'mix', title: 'Die Erklärungskette', items: LEAF_CHAIN_ITEMS },
      { type: 'write', title: 'Wie in der Arbeit', items: WRITE_LEAVES },
    ],
  },
];
