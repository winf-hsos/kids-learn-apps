// Learning content for a year 6 German test: word classes (workbook pp. 36-47 "Wortarten unterscheiden"),
// building and using the tenses (folder sheets "Das Tempus des Verbs", worksheets pp. 47-51, timeline),
// and spelling for the dictation (nominalisation, spelling strategies). UI text is German on purpose.
// Structure: five parts as in the folder's word class map; every level has one narrow sub-topic.
// Every world starts with questions; the learn cards are only for reading up ("Nachlesen", Spickzettel).

// ---------------------------------------------------------------------------
// Small item builders
// ---------------------------------------------------------------------------
const mc = (q, right, wrong, x, hint) => ({ q, o: [right, ...wrong], a: 0, x, hint });
const sw = (t, ok, x, hint) => ({ kind: 'swipe', t, ok, x, hint, prompt: 'Stimmt das?', yes: 'Richtig', no: 'Falsch' });
const tap = (q, s, x, hint, how) => ({ kind: 'tap', q, s, x, hint, how });
const grp = (q, groups, items, x, hint) => ({ kind: 'groups', q, groups, items, x, hint });
const multi = (q, o, right, x, hint) => ({ kind: 'multi', q, o, right, x, hint });
const pairs = (q, p, x, hint) => ({ kind: 'pairs', q, pairs: p, x, hint });
const typed = (lead, q, fields, x, hint) => ({ kind: 'type', lead, q, fields, x, hint });
// Exact typed word (case and ß count), e.g. a noun or a verb form.
const exactField = (label, sol, alts = [], caseSensitive = true) => ({ label, sol, judge: formJudge([sol, ...alts], { caseSensitive }) });
const gen = (title, name, n = 8) => ({ type: 'gen', title, gen: name, n });

// ---------------------------------------------------------------------------
// Teil 1: Überblick (folder: "Überblick Wortarten")
// ---------------------------------------------------------------------------
const MAP_ITEMS = [
  mc('Welche Merkmale hat ein <b>Nomen</b>?', 'Genus, Numerus und Kasus', ['Person, Numerus und Tempus', 'Positiv, Komparativ und Superlativ', 'temporal, lokal, kausal und modal'],
    'Nomen haben ein Genus (der, die, das), einen Numerus (Singular, Plural) und stehen in einem Kasus.', ['Denk an „der Vogel – die Vögel – des Vogels“.']),
  mc('Wonach verändern sich <b>Verben</b>?', 'nach Person, Numerus und Tempus', ['nach Genus, Numerus und Kasus', 'nach Positiv, Komparativ und Superlativ', 'gar nicht, sie sind unveränderbar'],
    'Verben werden konjugiert: Person (ich, du …), Numerus (Singular, Plural) und Tempus (Zeitform).', ['ich lache, wir lachten, ihr werdet lachen …']),
  mc('Was kann man mit vielen <b>Adjektiven</b> machen?', 'sie steigern (Positiv, Komparativ, Superlativ)', ['sie konjugieren (ich, du, er …)', 'sie in Ort, Zeit, Grund einteilen', 'nichts, sie sind unveränderbar'],
    'Viele Adjektive sind steigerbar: schnell – schneller – am schnellsten.', ['groß, größer, am größten …']),
  multi('Welche Wortarten sind <b>unveränderbar</b>?', ['Präpositionen', 'Konjunktionen', 'Adverbien', 'Nomen', 'Verben', 'Adjektive'], [0, 1, 2],
    'Präpositionen, Konjunktionen und Adverbien verändern sich nie. In der Mappe sind sie grau markiert.', ['Es sind drei Wortarten, die in der Mappe grau markiert sind.']),
  pairs('Welche Frage gehört zu welchem Kasus?', [['Nominativ', 'Wer oder was?'], ['Genitiv', 'Wessen?'], ['Dativ', 'Wem?'], ['Akkusativ', 'Wen oder was?']],
    '1. Fall Nominativ: Wer oder was? 2. Fall Genitiv: Wessen? 3. Fall Dativ: Wem? 4. Fall Akkusativ: Wen oder was?', ['Der 3. Fall fragt nach „wem“, der 4. nach „wen“.']),
  pairs('Welcher Artikel gehört zu welchem Genus?', [['Maskulinum', 'der'], ['Femininum', 'die'], ['Neutrum', 'das']],
    'Maskulinum = männlich (der), Femininum = weiblich (die), Neutrum = sächlich (das).', ['„Femininum“ klingt wie „feminin“, also weiblich.']),
  multi('Welche dieser Pronomen stehen in deiner Wortarten-Übersicht?', ['Personalpronomen', 'Possessivpronomen', 'Demonstrativpronomen', 'Relativpronomen', 'Fragepronomen', 'Präpositionspronomen'], [0, 1, 2, 3, 4],
    'Fünf Arten: Personal-, Possessiv-, Demonstrativ-, Relativ- und Fragepronomen.', ['Es sind fünf. Eine Antwort ist erfunden.']),
  mc('Nach welchen Bedeutungen teilt man <b>Präpositionen</b> und <b>Adverbien</b> ein?', 'Zeit, Ort, Grund, Art und Weise', ['Singular und Plural', 'nebenordnend und unterordnend', 'stark, schwach und gemischt'],
    'Beide gibt es temporal (Zeit), lokal (Ort), kausal (Grund) und modal (Art und Weise).', ['Fragewörter: Wann? Wo? Warum? Wie?']),
  mc('Welche zwei Gruppen von <b>Konjunktionen</b> gibt es?', 'nebenordnend und unterordnend', ['bestimmt und unbestimmt', 'temporal und lokal', 'Singular und Plural'],
    'Nebenordnende Konjunktionen (und, aber, denn …) und unterordnende (weil, dass, wenn …).', ['Eine Gruppe leitet einen Nebensatz ein.']),
  mc('Zu welcher Wortart gehören <b>der, die, das, ein, eine</b>?', 'Artikel', ['Pronomen', 'Präpositionen', 'Konjunktionen'],
    'Das sind bestimmte (der, die, das) und unbestimmte (ein, eine) Artikel.', ['Sie begleiten ein Nomen.']),
];
const CHANGE_ITEMS = [
  grp('Veränderbar oder unveränderbar?', ['veränderbar', 'unveränderbar'], [['Baum', 0], ['laufen', 0], ['schön', 0], ['er', 0], ['in', 1], ['weil', 1], ['heute', 1], ['dort', 1]],
    'Nomen, Verben, Adjektive und Pronomen verändern sich (Baum – Bäume, laufen – lief, er – ihn). Präpositionen, Konjunktionen und Adverbien nicht.', ['Probiere aus: Kannst du eine andere Form bilden?']),
  grp('Veränderbar oder unveränderbar?', ['veränderbar', 'unveränderbar'], [['Mädchen', 0], ['unser', 0], ['schreiben', 0], ['klein', 0], ['mit', 1], ['oder', 1], ['oft', 1], ['wegen', 1]],
    'unser → unserem, klein → kleiner. mit, oder, oft und wegen bleiben immer gleich.', ['Pronomen wie „unser“ verändern sich: unsere, unserem …']),
  grp('Zu welcher Wortart gehört das Wort?', ['Präposition', 'Konjunktion', 'Adverb'], [['auf', 0], ['wegen', 0], ['nach', 0], ['dass', 1], ['denn', 1], ['obwohl', 1], ['damals', 2], ['drüben', 2], ['deshalb', 2]],
    'Präpositionen stehen vor einem Nomen (auf dem Tisch), Konjunktionen verbinden Sätze (dass, denn, obwohl), Adverbien sagen wann, wo, warum oder wie (damals, drüben, deshalb).', ['Präpositionen brauchen ein Nomen dahinter.', 'Konjunktionen verbinden zwei Sätze.']),
];
const TAP_WC_ITEMS = [
  tap('Tippe alle <b>Nomen</b> an.', 'Lucy entdeckt im [Schrank] eine verschneite [Lichtung].', 'Nomen: Schrank, Lichtung (und der Name Lucy, den du nicht antippen musst).', ['Nomen kann man mit einem Artikel verbinden.'], 'Tippe alle Nomen an (Namen zählen hier nicht).'),
  tap('Tippe alle <b>Verben</b> an.', 'Die Kinder [spielen] Verstecken und Lucy [kriecht] in den Schrank.', 'Verben: spielen, kriecht.', ['Welche Wörter kannst du konjugieren?']),
  tap('Tippe alle <b>Adjektive</b> an.', 'Ein [seltsames] Wesen mit [lockigem] Haar steht im [kalten] Wald.', 'Adjektive: seltsames, lockigem, kalten.', ['Frag: Wie ist das Wesen, das Haar, der Wald?']),
  tap('Tippe alle <b>Präpositionen</b> an.', 'Der Faun wohnt [in] einer Höhle [hinter] den Bergen.', 'Präpositionen: in, hinter.', ['Sie stehen vor einem Nomen mit Artikel.']),
  tap('Tippe alle <b>Pronomen</b> an.', '[Sie] gibt [ihm] [ihren] Schal.', 'Pronomen: sie (Personalpronomen), ihm (Personalpronomen), ihren (Possessivpronomen).', ['Pronomen stehen für ein Nomen oder zeigen, wem etwas gehört.']),
  tap('Tippe alle <b>Adverbien</b> an.', '[Gestern] waren wir [draußen] und haben [lange] gespielt, [deshalb] sind wir müde.', 'Adverbien: gestern (Zeit), draußen (Ort), lange (Zeit), deshalb (Grund).', ['Frag: Wann? Wo? Wie lange? Warum?']),
  tap('Tippe alle <b>Konjunktionen</b> an.', 'Max bleibt zu Hause, [weil] er krank ist, [aber] Maxi geht zur Schule.', 'Konjunktionen: weil (unterordnend), aber (nebenordnend).', ['Sie verbinden zwei Sätze.']),
  tap('Tippe alle <b>Artikel</b> an.', '[Ein] Vogel fliegt auf [den] Baum.', 'Artikel: ein (unbestimmt), den (bestimmt).', ['der, die, das, ein, eine in allen Formen.']),
];

// ---------------------------------------------------------------------------
// Teil 2: Veränderbare Wortarten
// ---------------------------------------------------------------------------
const GENUS = (word, sing, right, x, hint) => mc(`Welches Genus hat <b>${word}</b>?${sing ? ' Bilde zuerst den Singular.' : ''}`, right, ['Maskulinum (der)', 'Femininum (die)', 'Neutrum (das)'].filter(g => g !== right), x, hint);
const GENUS_ITEMS = [
  GENUS('Vögel', true, 'Maskulinum (der)', 'der Vogel, also Maskulinum. Achtung: Der Artikel im Plural ist immer „die“, deshalb erst den Singular bilden.', ['Plural ist bei allen Nomen „die“. Wie heißt es mit einem Vogel?']),
  GENUS('Medien', true, 'Neutrum (das)', 'das Medium, also Neutrum.', ['Der Singular von „Medien“ ist „Medium“.']),
  GENUS('Männchen', false, 'Neutrum (das)', 'das Männchen: Wörter auf -chen und -lein sind immer Neutrum, auch wenn sie etwas Männliches bezeichnen.', ['Achte auf die Endung -chen.']),
  GENUS('Mädchen', false, 'Neutrum (das)', 'das Mädchen: Wörter auf -chen sind immer Neutrum.', ['Achte auf die Endung -chen.']),
  GENUS('Küchlein', false, 'Neutrum (das)', 'das Küchlein: Wörter auf -lein sind immer Neutrum.', ['Achte auf die Endung -lein.']),
  GENUS('Rucksäcke', true, 'Maskulinum (der)', 'der Rucksack, also Maskulinum.', ['Wie heißt es mit einem Rucksack?']),
  GENUS('Smartphone', false, 'Neutrum (das)', 'das Smartphone.', ['das Handy, das …']),
  GENUS('Liebe', false, 'Femininum (die)', 'die Liebe.', ['Sag laut: „… große Liebe“.']),
  GENUS('Unterricht', false, 'Maskulinum (der)', 'der Unterricht.', ['„Der Unterricht beginnt um acht.“']),
  GENUS('Junge', false, 'Maskulinum (der)', 'der Junge.', ['der Junge, die Junge, das Junge? Denk an „der Mann“.']),
  GENUS('Hosen', true, 'Femininum (die)', 'die Hose.', ['Singular: eine …']),
  GENUS('Zentren', true, 'Neutrum (das)', 'das Zentrum.', ['Der Singular von „Zentren“ ist „Zentrum“.']),
];
const NUMERUS_ITEMS = [
  typed('Wie heißt der <b>Singular</b>?', 'die Zentren', [exactField('Singular: das …', 'Zentrum', ['das Zentrum'])], 'die Zentren – das Zentrum', ['Fremdwort auf -um: das Muse<b>um</b> – die Muse<b>en</b>.']),
  typed('Wie heißt der <b>Singular</b>?', 'die Lexika', [exactField('Singular: das …', 'Lexikon', ['das Lexikon'])], 'die Lexika – das Lexikon', ['Es endet auf -on.']),
  typed('Wie heißt der <b>Singular</b>?', 'die Atlanten', [exactField('Singular: der …', 'Atlas', ['der Atlas'])], 'die Atlanten – der Atlas', ['Das Kartenbuch im Erdkundeunterricht.']),
  typed('Wie heißt der <b>Singular</b>?', 'die Medien', [exactField('Singular: das …', 'Medium', ['das Medium'])], 'die Medien – das Medium', ['Wie Zentren – Zentrum.']),
  typed('Wie heißt der <b>Singular</b>?', 'die Klassen', [exactField('Singular: die …', 'Klasse', ['die Klasse'])], 'die Klassen – die Klasse. „Klassen“ ist schon der Plural.', ['Eine einzige …']),
  typed('Wie heißt der <b>Plural</b>?', 'der Schüler', [exactField('Plural: die …', 'Schüler', ['die Schüler'])], 'der Schüler – die Schüler: Singular und Plural sehen gleich aus, nur der Artikel ändert sich.', ['Manche Nomen ändern sich im Plural nicht.']),
  grp('Gibt es das Nomen nur im Singular, nur im Plural oder in beiden?', ['nur Singular', 'nur Plural', 'beides'], [['Glück', 0], ['Zukunft', 0], ['Sport', 0], ['Leute', 1], ['Ferien', 1], ['Eltern', 1], ['Schule', 2], ['Kind', 2]],
    'Nur Singular: Glück, Zukunft, Sport. Nur Plural: Leute, Ferien, Eltern. Beides: Schule – Schulen, Kind – Kinder.', ['Kannst du „ein Glück, zwei …“ sagen?']),
  mc('Was bedeutet <b>Numerus</b>?', 'die Zahl: Singular oder Plural', ['das Geschlecht: der, die, das', 'der Fall: Nominativ bis Akkusativ', 'die Zeitform'], 'Numerus heißt Zahl: Singular (Einzahl) oder Plural (Mehrzahl).', ['„Nummer“ steckt darin.']),
];
const KASUS_Q = s => `In welchem Kasus steht das markierte Nomen?<br><span class="sent">${s}</span>`;
const KASUS_O = ['Nominativ', 'Genitiv', 'Dativ', 'Akkusativ'];
const kasus = (s, right, x) => mc(KASUS_Q(s), right, KASUS_O.filter(k => k !== right), x, ['Stelle die Frage: Wer oder was? Wessen? Wem? Wen oder was?', 'Der Artikel hilft: dem → Dativ, des → Genitiv, den → oft Akkusativ.']);
const KASUS_ITEMS = [
  kasus('<mark>Der Faun</mark> trägt viele Pakete.', 'Nominativ', 'Wer trägt viele Pakete? Der Faun: Nominativ.'),
  kasus('Lucy hilft <mark>dem Faun</mark>.', 'Dativ', 'Wem hilft Lucy? Dem Faun: Dativ.'),
  kasus('Lucy sieht <mark>den Faun</mark>.', 'Akkusativ', 'Wen sieht Lucy? Den Faun: Akkusativ.'),
  kasus('Der Schal <mark>des Fauns</mark> ist rot.', 'Genitiv', 'Wessen Schal ist rot? Des Fauns: Genitiv.'),
  kasus('Edmund isst <mark>den Honig</mark>.', 'Akkusativ', 'Wen oder was isst Edmund? Den Honig: Akkusativ.'),
  kasus('Die Hexe schenkt <mark>dem Jungen</mark> Süßigkeiten.', 'Dativ', 'Wem schenkt die Hexe etwas? Dem Jungen: Dativ.'),
  kasus('Der Schlitten <mark>der Hexe</mark> ist weiß.', 'Genitiv', 'Wessen Schlitten? Der Hexe: Genitiv.'),
  kasus('<mark>Die Kinder</mark> spielen Verstecken.', 'Nominativ', 'Wer spielt Verstecken? Die Kinder: Nominativ.'),
  kasus('Max gibt <mark>seiner Schwester</mark> den Ball.', 'Dativ', 'Wem gibt Max den Ball? Seiner Schwester: Dativ.'),
  kasus('Wir besuchen <mark>unsere Großeltern</mark>.', 'Akkusativ', 'Wen besuchen wir? Unsere Großeltern: Akkusativ.'),
];
const CAPS_HOW = 'Tippe alle Nomen an, die fälschlich kleingeschrieben sind.';
const CAPS_HINT = ['Nomen bezeichnen Lebewesen, Dinge, Gefühle und Zustände und haben einen Artikel.', 'Auch Farben werden zu Nomen: das Rosa, das Blau.'];
const CAPS_ITEMS = [
  tap('Rosa war mal Jungensache (1)', 'Warum mögen viele [mädchen] eigentlich so gerne [rosa]?', 'die Mädchen, das Rosa', CAPS_HINT, CAPS_HOW),
  tap('Rosa war mal Jungensache (2)', 'Schließlich war vor hundert [jahren] [rosa] die [farbe] der [jungs].', 'die Jahre, das Rosa, die Farbe, die Jungs', CAPS_HINT, CAPS_HOW),
  tap('Rosa war mal Jungensache (3)', 'Als die belgische [prinzessin] Astrid im [jahr] 1927 ihr [kind] erwartete, war sie sicher, dass es ein [sohn] werden würde.', 'die Prinzessin, das Jahr, das Kind, der Sohn', CAPS_HINT, CAPS_HOW),
  tap('Rosa war mal Jungensache (4)', 'Deshalb dekorierte sie die [wiege] in der [jungenfarbe] [rosa].', 'die Wiege, die Jungenfarbe, das Rosa', CAPS_HINT, CAPS_HOW),
  tap('Rosa war mal Jungensache (5)', 'Rosa galt damals als das kleine [rot], und [rot] stand für [blut] und [kampf].', 'das Rot (zweimal), das Blut, der Kampf', CAPS_HINT, CAPS_HOW),
  tap('Rosa war mal Jungensache (6)', 'Die [mädchenfarbe] war dagegen [blau], denn auf alten [bildern] in der [kirche] trägt Maria oft [blau].', 'die Mädchenfarbe, das Blau (zweimal), die Bilder, die Kirche', CAPS_HINT, CAPS_HOW),
  tap('Rosa war mal Jungensache (7)', 'Erst später änderte sich diese [sicht].', 'die Sicht', CAPS_HINT, CAPS_HOW),
];

// Adjectives: positive, comparative, superlative
const ADJ = [
  ['gut', 'besser', 'am besten'], ['hoch', 'höher', 'am höchsten'], ['jung', 'jünger', 'am jüngsten'], ['kurz', 'kürzer', 'am kürzesten'],
  ['groß', 'größer', 'am größten'], ['lustig', 'lustiger', 'am lustigsten'], ['stark', 'stärker', 'am stärksten'], ['brav', 'braver', 'am bravsten'],
  ['langsam', 'langsamer', 'am langsamsten'], ['aggressiv', 'aggressiver', 'am aggressivsten'], ['viel', 'mehr', 'am meisten'], ['nah', 'näher', 'am nächsten'],
  ['alt', 'älter', 'am ältesten'], ['schwer', 'schwerer', 'am schwersten'], ['leicht', 'leichter', 'am leichtesten'], ['klein', 'kleiner', 'am kleinsten'],
  ['schnell', 'schneller', 'am schnellsten'], ['witzig', 'witziger', 'am witzigsten'], ['freundlich', 'freundlicher', 'am freundlichsten'], ['schwierig', 'schwieriger', 'am schwierigsten'],
];
const NOT_COMP = ['einzig', 'stumm', 'leer', 'rosa', 'englisch', 'tot'];
GENS.adjForms = () => {
  const [p, k, s] = pickOne(ADJ);
  return { kind: 'type', lead: 'Steigere das Adjektiv.', q: p, fields: [exactField('Komparativ', k, [], false), exactField('Superlativ (am …)', s, [s.replace(/^am /, '')], false)],
    hint: ['Komparativ mit „-er“, Superlativ mit „am …-sten“.', 'Achtung, manche bekommen einen Umlaut (groß – größer) oder sind unregelmäßig (gut – besser).'], x: `${p} – ${k} – ${s}` };
};
GENS.adjStage = () => {
  const r = Math.random();
  if (r < .2) { const w = pickOne(NOT_COMP); return { q: `Welche Steigerungsstufe ist <b>${w}</b>?`, o: ['nicht steigerbar', 'Positiv', 'Komparativ', 'Superlativ'], a: 0, hint: ['Kannst du „' + w + 'er“ sagen?'], x: `„${w}“ kann man nicht steigern.` }; }
  const row = pickOne(ADJ), i = rnd(0, 2), names = ['Positiv', 'Komparativ', 'Superlativ'];
  return { q: `Welche Steigerungsstufe ist <b>${row[i]}</b>?`, o: [names[i], ...names.filter((_, j) => j !== i), 'nicht steigerbar'], a: 0,
    hint: ['Positiv = Grundform, Komparativ = Vergleichsform (-er), Superlativ = Höchstform (am …-sten).'], x: `${row[i]}: ${names[i]} (${row.join(' – ')}).` };
};
const COMPARABLE_ITEMS = [
  grp('Kann man das Adjektiv steigern?', ['steigerbar', 'nicht steigerbar'], [['lustig', 0], ['jung', 0], ['hoch', 0], ['brav', 0], ['stumm', 1], ['leer', 1], ['rosa', 1], ['englisch', 1]],
    'lustig, jung, hoch und brav kann man steigern. stumm, leer, rosa und englisch nicht: Etwas ist leer oder nicht, stummer geht nicht.', ['Probiere: lustiger, jünger … klingt „rosaer“ richtig?']),
  grp('Kann man das Adjektiv steigern?', ['steigerbar', 'nicht steigerbar'], [['gut', 0], ['kurz', 0], ['aggressiv', 0], ['langsam', 0], ['einzig', 1], ['tot', 1], ['rosa', 1]],
    'gut, kurz, aggressiv, langsam sind steigerbar. einzig, tot und rosa nicht.', ['Mehr als „einzig“ geht nicht.']),
  mc('Warum kann man <b>einzig</b> nicht steigern?', 'Mehr als einzig geht nicht: Es gibt nur eins.', ['Weil es ein Nomen ist.', 'Weil es zu kurz ist.', 'Weil es ein Adverb ist.'], 'Einzig bedeutet „nur einmal vorhanden“. Einziger oder am einzigsten ergibt keinen Sinn.', ['Kann etwas „einziger“ sein als etwas anderes?']),
  mc('Welche Stufe ist <b>besser</b>?', 'Komparativ', ['Positiv', 'Superlativ', 'nicht steigerbar'], 'gut – besser – am besten: besser ist der Komparativ.', ['Vergleichsform']),
  mc('Welche Stufe ist <b>am meisten</b>?', 'Superlativ', ['Komparativ', 'Positiv', 'nicht steigerbar'], 'viel – mehr – am meisten: Superlativ.', ['Höchstform mit „am“.']),
  mc('Welche Stufe ist <b>schnell</b>?', 'Positiv', ['Komparativ', 'Superlativ', 'nicht steigerbar'], 'schnell ist die Grundform, also Positiv.', ['Grundform']),
];
const COMPARE_ITEMS = [
  mc('Max: 1,60 m, Jan: 155 cm. Max ist ___ Jan.', 'größer als', ['größer wie', 'so groß wie', 'groß als'], 'Bei Ungleichheit: Komparativ + „als“.', ['Max ist nicht gleich groß, also Komparativ.', 'Nach dem Komparativ steht „als“.']),
  mc('Max und Jan sind beide 12 Jahre alt. Jan ist ___ Max.', 'so alt wie', ['älter als', 'so alt als', 'älter wie'], 'Bei Gleichheit: so + Positiv + „wie“.', ['Gleich alt → „so … wie“.']),
  mc('Max wiegt 42 kg, Jan 46 kg. Max ist ___ Jan.', 'leichter als', ['leichter wie', 'schwerer als', 'so leicht wie'], 'Max ist leichter als Jan, Jan ist schwerer als Max.', ['Wer wiegt weniger?']),
  sw('Jan ist größer wie Max.', false, 'Falsch: Nach dem Komparativ steht „als“. Richtig wäre „Jan ist kleiner als Max“, denn Jan ist 1,55 m groß.', ['Komparativ + als.']),
  sw('Max ist so alt wie Jan.', true, 'Richtig: Gleichheit drückt man mit „so … wie“ aus.'),
  sw('Jan ist schwerer als Max.', true, 'Richtig: 46 kg sind mehr als 42 kg, und nach dem Komparativ steht „als“.'),
  sw('Max ist so groß als Jan.', false, 'Falsch: Bei „so … wie“ steht immer „wie“, und Max ist ohnehin größer.'),
  mc('Wann verwendet man beim Vergleichen <b>als</b>?', 'wenn zwei Dinge ungleich sind (mit Komparativ)', ['wenn zwei Dinge gleich sind', 'immer nach „so“', 'nur beim Superlativ'], 'Ungleich: Komparativ + als. Gleich: so + Positiv + wie.', ['größer als, aber so groß wie.']),
];

// Pronouns (workbook pp. 38-39)
const PERS_ITEMS = [
  tap('Personalpronomen in der Einladung', 'Hiermit laden [wir] [euch] herzlich zu unserem Geburtstag ein.', 'wir, euch. „unserem“ ist ein Possessivpronomen.', ['Personalpronomen: ich, du, er/sie/es, wir, ihr, sie und ihre Formen (mich, dir, uns, euch …).'], 'Tippe alle Personalpronomen an.'),
  tap('Personalpronomen in der Einladung', 'Hoffentlich könnt [ihr] am Freitag um 15 Uhr bei [uns] sein.', 'ihr, uns', ['„ihr“ steht hier für die Freunde.'], 'Tippe alle Personalpronomen an.'),
  tap('Personalpronomen in der Einladung', 'Unser Papa stellt [uns] seinen Hobbyraum zur Verfügung.', 'uns. „Unser“ und „seinen“ sind Possessivpronomen.', ['Possessivpronomen zeigen, wem etwas gehört, die nicht antippen.'], 'Tippe alle Personalpronomen an.'),
  tap('Personalpronomen in der Einladung', 'Da [sie] noch nichts verraten hat, dürfen [wir] gespannt sein.', 'sie, wir', ['Wer verrät nichts? Wer ist gespannt?'], 'Tippe alle Personalpronomen an.'),
  mc('Ersetze das Nomen: <b>Max</b> wollte seine neue Angel ausprobieren.', 'Er', ['Ihn', 'Ihm', 'Sein'], 'Wer wollte? Max → er (Nominativ).', ['Das Pronomen steht im selben Kasus wie das Nomen.']),
  mc('Ersetze das Nomen: Max hatte sich <b>die Teleskopangel</b> lange gewünscht.', 'sie', ['ihr', 'ihn', 'es'], 'Wen oder was hatte er sich gewünscht? die Angel → sie (Akkusativ, Femininum).', ['die Angel ist Femininum, Singular.']),
  mc('Ersetze das Nomen: Die Angel hatte <b>Max</b> im Geschäft gefallen.', 'ihm', ['ihn', 'er', 'sein'], 'Wem hatte sie gefallen? Max → ihm (Dativ).', ['Frag: Wem hatte die Angel gefallen?']),
  mc('Ersetze das Nomen: Leider hatte <b>Max</b> kein Glück.', 'er', ['ihm', 'ihn', 'sein'], 'Wer hatte kein Glück? → er.', ['Wer oder was? → Nominativ.']),
];
const POSS_ITEMS = [
  tap('Possessivpronomen in der Einladung', 'Hiermit laden wir euch zu [unserem] Geburtstag ein. [Unser] Papa stellt uns [seinen] Hobbyraum zur Verfügung.', 'unserem (Geburtstag), Unser (Papa), seinen (Hobbyraum)', ['Possessivpronomen stehen vor einem Nomen und zeigen, wem es gehört.'], 'Tippe alle Possessivpronomen an.'),
  tap('Possessivpronomen in der Einladung', '[Meine] Patentante und [ihr] Mann schenken mir die Verpflegung.', 'Meine (Patentante), ihr (Mann). Hier ist „ihr“ ein Possessivpronomen: der Mann der Patentante.', ['Steht „ihr“ vor einem Nomen? Dann zeigt es, wem etwas gehört.'], 'Tippe alle Possessivpronomen an.'),
  tap('Possessivpronomen in der Einladung', 'Ich bitte um [eure] Unterstützung beim Schmücken, damit [unser] Fest unvergesslich wird. [Euer] Max', 'eure (Unterstützung), unser (Fest), Euer (Max)', ['Auch „eure“ und „Euer“ zeigen, wem etwas gehört.'], 'Tippe alle Possessivpronomen an.'),
  mc('Ist <b>ihr</b> hier ein Personal- oder ein Possessivpronomen?<br><span class="sent">Hoffentlich könnt <mark>ihr</mark> kommen.</span>', 'Personalpronomen', ['Possessivpronomen'], 'Hier steht „ihr“ allein für Personen (ihr Freunde), also Personalpronomen.', ['Steht ein Nomen direkt dahinter?']),
  mc('Ist <b>ihr</b> hier ein Personal- oder ein Possessivpronomen?<br><span class="sent">Meine Patentante und <mark>ihr</mark> Mann kommen auch.</span>', 'Possessivpronomen', ['Personalpronomen'], '„ihr Mann“: Der Mann gehört zur Patentante, also Possessivpronomen.', ['Steht ein Nomen direkt dahinter?']),
  mc('Lucy hat einen Schal. Das ist ___ Schal.', 'ihr', ['sein', 'unser', 'ihm'], 'Lucy → ihr Schal.', ['Wem gehört er? Einem Mädchen.']),
  mc('Edmund hat einen Schlitten gesehen. Das war nicht ___ Schlitten.', 'sein', ['ihr', 'euer', 'ihn'], 'Edmund → sein Schlitten.', ['Wem gehört er (nicht)? Einem Jungen.']),
  mc('Ihr habt ein Fest. Das ist ___ Fest.', 'euer', ['unser', 'ihr', 'eure'], 'ihr → euer Fest.', ['„ihr“ gehört zu „euer“.']),
];
const DEM_ITEMS = [
  { kind: 'cloze', q: 'Ergänze die Demonstrativpronomen.', s: 'Beim Baseball gibt es einen Werfer und einen Fänger. ___ wirft einen kleinen harten Ball in Richtung Fänger. ___ soll den Ball fangen.', answers: ['Jener', 'Dieser'], o: ['Jener', 'Dieser', 'Derselbe', 'Diejenigen'],
    x: 'Jener (der zuerst genannte Werfer) wirft, dieser (der zuletzt genannte Fänger) fängt.', hint: ['„jener“ zeigt auf das weiter Entfernte, „dieser“ auf das Nähere oder zuletzt Genannte.'] },
  { kind: 'cloze', q: 'Ergänze die Demonstrativpronomen.', s: '___, der den Ball geschlagen hat, läuft zur ersten Base. Dann wiederholt sich ___ Vorgehensweise mit anderen Schlagmännern. ___, die bisher Feldspieler waren, dürfen dann schlagen.', answers: ['Derjenige', 'dieselbe', 'Diejenigen'], o: ['Derjenige', 'dieselbe', 'Diejenigen', 'Jener'],
    x: 'Derjenige, der …; dieselbe Vorgehensweise; Diejenigen, die …', hint: ['derjenige/diejenige/diejenigen kündigen einen Relativsatz an.', 'Vorgehensweise ist Femininum.'] },
  tap('Demonstrativpronomen finden', '[Das] ist der Kern des Spiels, und [diese] Regeln kennt jeder.', 'Das (Stellvertreter), diese (Begleiter von „Regeln“).', ['Demonstrativpronomen weisen auf etwas hin: dieser, jener, der, die, das …'], 'Tippe alle Demonstrativpronomen an.'),
  tap('Demonstrativpronomen finden', 'Judo gefällt oft [jenen] Jugendlichen, die sich verteidigen wollen. [Diese] trainieren viel.', 'jenen, Diese. „die“ leitet hier einen Relativsatz ein.', ['„die sich verteidigen wollen“ ist ein Nebensatz, dort steht ein Relativpronomen.'], 'Tippe alle Demonstrativpronomen an.'),
  mc('Was tun <b>Demonstrativpronomen</b>?', 'Sie weisen auf etwas hin und heben es hervor.', ['Sie zeigen, wem etwas gehört.', 'Sie leiten einen Relativsatz ein.', 'Sie verbinden zwei Hauptsätze.'], 'Demonstrativpronomen (dieser, jener, der, die, das) weisen hervor, als Begleiter oder Stellvertreter.', ['„demonstrieren“ heißt zeigen.']),
];
const REL_HOW = 'Tippe nur das Relativpronomen an, nicht das Nomen davor.';
const REL_ITEMS = [
  tap('Relativpronomen finden', 'Die Sportart, [die] Maxi mehrmals in der Woche ausübt, ist Judo.', 'Relativpronomen: die. Es bezieht sich auf „Sportart“, das Nomen selbst wird nicht markiert.', ['Das Relativpronomen steht direkt nach dem Komma.', 'Das Nomen davor ist das Bezugswort, nicht das Pronomen.'], REL_HOW),
  tap('Relativpronomen finden', 'Judo gefällt oft Jugendlichen, [die] sich für Selbstverteidigung interessieren.', 'die (Bezugswort: Jugendlichen)', ['Nach dem Komma beginnt der Relativsatz.'], REL_HOW),
  tap('Relativpronomen finden', 'Max, [der] sich nicht für Judo interessiert, spielt lieber Fußball.', 'der (Bezugswort: Max)', ['Nicht „Max“ antippen, sondern das Wort, das den Nebensatz beginnt.'], REL_HOW),
  tap('Relativpronomen finden', 'Ein Kind, [das] am Tag eine Stunde Sport treibt, bleibt fit.', 'das (Bezugswort: Kind)', ['Welches Wort leitet den Nebensatz ein?'], REL_HOW),
  mc('Maxi ist eine Sportlerin, ___ auch gemütliche Kinobesuche liebt.', 'die', ['der', 'das', 'dass'], 'Sportlerin ist Femininum Singular → die.', ['Das Relativpronomen richtet sich in Genus und Numerus nach dem Bezugswort.']),
  mc('Der Lieblingsfilm von Maxi, ___ auch ihrem Bruder gefällt, läuft heute.', 'der', ['die', 'das', 'dem'], 'Lieblingsfilm ist Maskulinum Singular → der (Wer gefällt? Nominativ).', ['der Film …']),
  mc('Die Bücher, ___ ich lese, sind spannend.', 'die', ['der', 'das', 'dass'], 'Bücher ist Plural → die.', ['Plural hat immer „die“.']),
  mc('Worauf bezieht sich <b>das</b>?<br><span class="sent">Ein Kind, <mark>das</mark> Sport treibt, bleibt gesund.</span>', 'auf „Kind“', ['auf „Sport“', 'auf „gesund“', 'auf gar nichts'], 'Das Relativpronomen verweist auf das Bezugswort im übergeordneten Satz: Kind.', ['Welches Nomen steht direkt vor dem Komma?']),
];
const das = (s, right, x) => mc(`Was ist das markierte Wort?<br><span class="sent">${s}</span>`, right, ['Artikel', 'Demonstrativpronomen', 'Relativpronomen'].filter(k => k !== right), x,
  ['Artikel: steht direkt vor einem Nomen.', 'Relativpronomen: leitet nach einem Komma einen Nebensatz ein, ersetzbar durch „welches“.', 'Demonstrativpronomen: ersetzbar durch „dieses“.']);
const DAS_ITEMS = [
  das('<mark>Das</mark> war wieder klar!', 'Demonstrativpronomen', 'Ersetzbar durch „Dieses war wieder klar“: Demonstrativpronomen.'),
  das('Ich würde gern an <mark>diesem</mark> Zeltlager teilnehmen.', 'Demonstrativpronomen', '„diesem“ weist auf das Zeltlager hin: Demonstrativpronomen als Begleiter.'),
  das('… am Zeltlager, <mark>das</mark> in den Ferien angeboten wird.', 'Relativpronomen', 'Nach dem Komma, bezieht sich auf „Zeltlager“, ersetzbar durch „welches“: Relativpronomen.'),
  das('Dass Sven hingehen darf, <mark>das</mark> interessiert unsere Eltern nicht.', 'Demonstrativpronomen', 'Ersetzbar durch „dieses interessiert …“, kein Nebensatz: Demonstrativpronomen.'),
  das('Mein Bruder meint, <mark>das</mark> Lager sei bei Regen nicht toll.', 'Artikel', '„das Lager“: Artikel vor dem Nomen.'),
  das('Aber <mark>das</mark> sagt er nur, um mich zu trösten.', 'Demonstrativpronomen', 'Ersetzbar durch „dieses sagt er nur“: Demonstrativpronomen.'),
  das('Es wäre ein Erlebnis, an <mark>das</mark> wir uns lange erinnern würden.', 'Relativpronomen', 'Bezieht sich auf „Erlebnis“ und leitet den Nebensatz ein: Relativpronomen.'),
  mc('Im Abschlusstest ergeben die Buchstaben ein Lösungswort. Welche Wortart ist es?', 'PRONOMEN', ['PRÄPOSITION', 'ADVERBIEN', 'ARTIKEL'], 'Das Lösungswort auf S. 40 heißt PRONOMEN.', ['Es geht ja um das, diese, dieses …']),
];

// ---------------------------------------------------------------------------
// Teil 3: Unveränderbare Wortarten
// ---------------------------------------------------------------------------
const PREP_HOW = 'Tippe alle Präpositionen an.';
const PREP_TAP = [
  tap('Präpositionen finden', 'Alle Schüler der Klasse 6b sprangen [in] den See.', 'in (Ort/Richtung: Wohin?)', ['Präpositionen stehen vor einem Nomen mit Artikel.'], PREP_HOW),
  tap('Präpositionen finden', '[Wegen] ihrer Erkältung konnte Maxi nicht mitschwimmen.', 'Wegen (Grund: Warum?)', ['Auch am Satzanfang kann eine Präposition stehen.'], PREP_HOW),
  tap('Präpositionen finden', 'Fünf Minuten [nach] acht kam Max völlig verschlafen hinterher.', 'nach (Zeit: Wann?). „hinterher“ ist ein Adverb.', ['Welches Wort steht vor „acht“?'], PREP_HOW),
  tap('Präpositionen finden', 'Keine zehn Minuten später saß er schon wieder [auf] seiner Decke.', 'auf (Ort: Wo?). „später“ ist ein Adverb, keine Präposition.', ['„später“ steht allein, ohne Nomen. Keine Präposition!'], PREP_HOW),
  tap('Präpositionen finden', 'Maxi lernte das Kraulen [mit] viel Freude.', 'mit (Art und Weise: Wie?). „viel“ ist keine Präposition.', ['Nur ein Wort ist richtig.'], PREP_HOW),
  tap('Präpositionen finden', '[Seit] Montag fahren wir [mit] dem Rad [zur] Schule.', 'Seit (Zeit), mit (Art und Weise), zur = zu der (Ort/Richtung)', ['„zur“ ist zu + der.'], PREP_HOW),
];
const PREP_O = ['Ort/Richtung (Wo? Wohin?)', 'Zeit (Wann?)', 'Grund (Warum?)', 'Art und Weise (Wie?)'];
const prep = (s, i, x) => mc(`Welches Verhältnis gibt die markierte Präposition an?<br><span class="sent">${s}</span>`, PREP_O[i], PREP_O.filter((_, j) => j !== i), x, ['Stelle die Frage: Wo/Wohin? Wann? Warum? Wie?']);
const PREP_MEAN = [
  prep('Alle sprangen <mark>in</mark> den See.', 0, 'Wohin sprangen sie? In den See: Ort/Richtung.'),
  prep('<mark>Wegen</mark> ihrer Erkältung blieb Maxi draußen.', 2, 'Warum? Wegen der Erkältung: Grund.'),
  prep('<mark>Nach</mark> acht Uhr kam Max.', 1, 'Wann kam Max? Nach acht: Zeit.'),
  prep('Er saß <mark>auf</mark> seiner Decke.', 0, 'Wo saß er? Auf der Decke: Ort.'),
  prep('Maxi lernte <mark>mit</mark> viel Freude.', 3, 'Wie lernte sie? Mit Freude: Art und Weise.'),
  prep('<mark>Trotz</mark> des Regens spielen wir.', 2, 'Trotz gibt einen (Gegen-)Grund an: kausal.'),
  prep('<mark>Seit</mark> Montag ist Max krank.', 1, 'Seit wann? Zeit.'),
  prep('Er fährt <mark>ohne</mark> Helm.', 3, 'Wie fährt er? Ohne Helm: Art und Weise.'),
  prep('<mark>Während</mark> der Pause essen wir.', 1, 'Wann? Während der Pause: Zeit.'),
  prep('Der Ball liegt <mark>unter</mark> dem Tisch.', 0, 'Wo liegt er? Ort.'),
];
const PREP_NOT = [
  sw('„später“ ist eine Präposition.', false, 'Falsch: „später“ steht allein und sagt, wann etwas geschieht. Es ist ein Adverb.', ['Steht ein Nomen danach?']),
  sw('„auf“ in „auf seiner Decke“ ist eine Präposition.', true, 'Richtig: „auf“ steht vor „seiner Decke“ und gibt den Ort an.'),
  sw('Präpositionen kann man steigern.', false, 'Falsch: Präpositionen sind unveränderbar.'),
  sw('„viel“ in „mit viel Freude“ ist eine Präposition.', false, 'Falsch: Die Präposition ist „mit“. „viel“ beschreibt die Freude genauer.'),
  sw('„wegen“ kann einen Grund angeben.', true, 'Richtig: wegen = kausal (Warum?).'),
  mc('Woran erkennst du eine <b>Präposition</b>?', 'Sie ist unveränderbar und steht meist vor einem Nomen oder Pronomen.', ['Sie verbindet zwei Hauptsätze.', 'Man kann sie konjugieren.', 'Sie wird großgeschrieben.'], 'Präpositionen (in, auf, mit, wegen …) stehen vor einem Nomen und zeigen ein Verhältnis.', ['Denk an „auf dem Tisch“.']),
];

// Conjunctions (workbook pp. 41-42, 45)
const CONJ_HINT = ['Nebenordnend: Danach geht ein Hauptsatz weiter, das Verb steht an 2. Stelle (… denn sie <b>liebt</b> Judo).', 'Unterordnend: Danach kommt ein Nebensatz, das Verb steht am Ende (… weil sie Judo <b>liebt</b>).'];
const CONJ_ITEMS = [
  grp('Nebenordnend oder unterordnend?', ['nebenordnend', 'unterordnend'], [['und', 0], ['denn', 0], ['aber', 0], ['sondern', 0], ['weil', 1], ['dass', 1], ['da', 1], ['während', 1]],
    'Nebenordnend: und, denn, aber, sondern. Unterordnend: weil, dass, da, während. Achtung: „denn“ und „weil“ bedeuten fast dasselbe, aber nur „weil“ leitet einen Nebensatz ein.', CONJ_HINT),
  grp('Nebenordnend oder unterordnend?', ['nebenordnend', 'unterordnend'], [['oder', 0], ['doch', 0], ['sowie', 0], ['als', 1], ['nachdem', 1], ['wenn', 1], ['obwohl', 1], ['damit', 1]],
    'Nebenordnend: oder, doch, sowie. Unterordnend: als, nachdem, wenn, obwohl, damit.', CONJ_HINT),
  grp('Nebenordnend oder unterordnend?', ['nebenordnend', 'unterordnend'], [['entweder – oder', 0], ['sowohl – als auch', 0], ['falls', 1], ['sodass', 1], ['wohingegen', 1], ['ob', 1]],
    'Zweiteilige Konjunktionen sind nebenordnend. falls, sodass, wohingegen und ob leiten Nebensätze ein.', CONJ_HINT),
  sw('„denn“ ist eine unterordnende Konjunktion.', false, 'Falsch: „denn“ ist nebenordnend. Probe: „Sie trainiert, denn sie <b>liebt</b> Judo.“ Das Verb steht an 2. Stelle.', CONJ_HINT),
  sw('„aber“ ist eine nebenordnende Konjunktion.', true, 'Richtig: „…, aber Kinder <b>haben</b> andere Vorstellungen.“'),
  sw('„sondern“ ist eine unterordnende Konjunktion.', false, 'Falsch: „sondern“ ist nebenordnend.'),
  sw('„da“ ist eine unterordnende Konjunktion.', true, 'Richtig: „…, da er krank <b>ist</b>.“ Das Verb steht am Ende.'),
  sw('„während“ ist eine nebenordnende Konjunktion.', false, 'Falsch: „…, während seine Schwester an die Tafel <b>schreibt</b>.“ Das Verb steht am Ende, also unterordnend.'),
];
const NOCONJ_ITEMS = [
  multi('Welche Wörter sind <b>Konjunktionen</b>? Drei sind es nicht.', ['oder', 'dass', 'aber', 'wenn', 'sondern', 'immer', 'welche', 'die'], [0, 1, 2, 3, 4],
    '„immer“ ist ein Adverb, „welche“ und „die“ sind Pronomen. Die anderen sind Konjunktionen.', ['Ein Wort sagt, wann etwas geschieht. Zwei sind Pronomen.']),
  multi('Welche Wörter sind <b>Konjunktionen</b>?', ['falls', 'während', 'und', 'sind', 'sowie', 'gestern'], [0, 1, 2, 4],
    '„sind“ ist ein Verb, „gestern“ ein Adverb.', ['Kann man das Wort konjugieren? Dann ist es keine Konjunktion.']),
  mc('Welche Konjunktion steckt in <b>Fallstrick</b>?', 'falls', ['als', 'und', 'weil'], 'Fall<b>s</b>trick → falls.', ['Lies den Anfang.']),
  mc('Welche Konjunktion steckt in <b>verweilen</b>?', 'weil', ['wenn', 'als', 'da'], 'ver<b>weil</b>en → weil.', ['Lies das Wort langsam Buchstabe für Buchstabe: Ein kurzes Bindewort steckt darin.']),
  mc('Welche Konjunktion steckt in <b>vermodern</b>?', 'oder', ['und', 'ob', 'denn'], 'verm<b>oder</b>n → oder.', ['Lies das Wort langsam Buchstabe für Buchstabe: Ein kurzes Bindewort steckt darin.']),
  mc('Welche Konjunktion steckt in <b>Hals</b>?', 'als', ['da', 'ob', 'und'], 'H<b>als</b> → als.', ['Lies das Wort langsam Buchstabe für Buchstabe: Ein kurzes Bindewort steckt darin.']),
  mc('Welche Konjunktion steckt in <b>loben</b>?', 'ob', ['oder', 'als', 'da'], 'l<b>ob</b>en → ob.', ['Lies das Wort langsam Buchstabe für Buchstabe: Ein kurzes Bindewort steckt darin.']),
];
const CONJ_O = ['aber', 'als', 'damit', 'dass', 'denn', 'oder', 'während', 'weil', 'wenn', 'und'];
const conj = (s, right, x) => mc(`Welche Konjunktion passt?<br><span class="sent">${s}</span>`, right, shuffle(CONJ_O.filter(c => c !== right)).slice(0, 3), x, CONJ_HINT);
const LINK_ITEMS = [
  conj('___ sie erkältet ist, nimmt Maxi heute nicht am Schulsport teil.', 'Weil', 'Weil (unterordnend): Grund, das Verb „ist“ steht am Ende.'),
  conj('Maxi nimmt nicht teil ___ sitzt am Rand.', 'und', 'und (nebenordnend): verbindet zwei gleichrangige Teile.'),
  conj('Man sollte sich besser schonen, ___ man krank ist.', 'wenn', 'wenn (unterordnend): Bedingung.'),
  conj('Welch ein Glück, ___ Max sich noch nicht angesteckt hat!', 'dass', 'dass (unterordnend) leitet den Nebensatz ein.'),
  conj('___ es zur Pause klingelt, rennen alle in die Umkleidekabinen.', 'Als', 'Als (unterordnend): Zeitpunkt in der Vergangenheit.'),
  conj('Alle rennen in die Kabinen, ___ in der nächsten Stunde hat die Klasse Mathematik.', 'denn', 'denn (nebenordnend): Begründung, danach steht das Verb an 2. Stelle („hat“).'),
  conj('Sie erklärt eine Aufgabe an der Tafel, ___ die anderen sie verstehen.', 'damit', 'damit (unterordnend): Zweck.'),
  conj('Max ist müde, ___ seine Schwester an die Tafel schreibt.', 'während', 'während (unterordnend): gleichzeitig.'),
  conj('Max, pass lieber auf, ___ du schreibst wieder eine schlechte Note!', 'oder', 'oder (nebenordnend).'),
  conj('Er hat versprochen, sich Mühe zu geben, ___ heute fühlt er sich nicht wohl.', 'aber', 'aber (nebenordnend): Gegensatz.'),
];
const COMMA_ITEMS = [
  sw('Wenn Maxi erwachsen ist, will sie Informatikerin werden.', true, 'Richtig: Der Nebensatz mit „wenn“ wird mit Komma abgetrennt.'),
  sw('Max möchte viel Geld verdienen aber er will nicht mit Computern arbeiten.', false, 'Falsch: Vor „aber“ steht ein Komma.', ['Vor aber, denn, sondern steht immer ein Komma.']),
  sw('Max kann sich gut vorstellen dass er einen sozialen Beruf wählt.', false, 'Falsch: Vor „dass“ steht ein Komma, denn der Nebensatz beginnt.', ['Wo beginnt der Nebensatz?']),
  sw('Damit sie Informationen erhält, möchte Maxi am Girls’-Day teilnehmen.', true, 'Richtig: Der Nebensatz steht vorn und wird mit Komma abgetrennt.'),
  sw('Techniker und Kauffrau sind Traumberufe der Erwachsenen, aber Kinder haben andere Vorstellungen.', true, 'Richtig: Komma vor „aber“.'),
  sw('Die Berufswünsche ändern sich oft denn die Kinder entdecken neue Interessen.', false, 'Falsch: Vor „denn“ steht ein Komma.'),
  mc('Wo steht das Verb in einem <b>Nebensatz</b> mit unterordnender Konjunktion?', 'am Ende', ['an 2. Stelle', 'ganz am Anfang', 'es gibt keins'], '„…, weil sie krank <b>ist</b>.“ Im Nebensatz steht das gebeugte Verb am Ende.', ['Sprich: „…, weil Max müde …“']),
];

// Adverbs (workbook pp. 43-45)
const ADV_HOW = 'Tippe alle Adverbien an.';
const ADV_HINT = ['Adverbien sind unveränderbar und sagen, wann, wo, warum oder wie etwas geschieht.', 'Präpositionen (zum), Konjunktionen (als) und Adjektive (gleiche) sind keine Adverbien.'];
const ADV_TAP = [
  tap('Adverbien finden', '[Heute] sind Maxi und Max mit ihrer Mutter zum Einkaufen verabredet.', 'Heute. „zum“ ist eine Präposition (zu dem).', ADV_HINT, ADV_HOW),
  tap('Adverbien finden', 'Als sie jünger waren, wollten sie [immer] das Gleiche anziehen.', 'immer. „Als“ ist eine Konjunktion.', ADV_HINT, ADV_HOW),
  tap('Adverbien finden', '[Damals] sahen wir [oft] aus wie Klone.', 'Damals, oft', ADV_HINT, ADV_HOW),
  tap('Adverbien finden', '[Glücklicherweise] trägt Maxi [jetzt] [gerne] einen Rock.', 'Glücklicherweise, jetzt, gerne', ADV_HINT, ADV_HOW),
  tap('Adverbien finden', '[Irgendwie] finde ich Röcke [besonders] bequem.', 'Irgendwie, besonders', ADV_HINT, ADV_HOW),
  tap('Adverbien finden', '[Ausnahmsweise] entscheiden sie sich [später] für das gleiche T-Shirt.', 'Ausnahmsweise, später. „gleiche“ ist ein Adjektiv, denn es beschreibt das T-Shirt.', ADV_HINT, ADV_HOW),
  tap('Adverbien finden', '[Manchmal] ist ein Partnerlook witzig.', 'Manchmal. „witzig“ ist ein Adjektiv.', ADV_HINT, ADV_HOW),
];
const ADV_O = ['Zeit (Wann? Wie oft?)', 'Ort (Wo? Wohin?)', 'Grund (Warum?)', 'Art und Weise (Wie?)'];
const adv = (w, i, x) => mc(`Welchen Umstand gibt das Adverb <b>${w}</b> an?`, ADV_O[i], ADV_O.filter((_, j) => j !== i), x, ['Setze es in einen Satz und frage: Wann? Wo? Warum? Wie?']);
const ADV_MEAN = [
  adv('dort', 1, 'Wo? Dort: Ort (lokal).'), adv('stets', 0, 'Wann? Stets = immer: Zeit (temporal).'),
  adv('einigermaßen', 3, 'Wie? Einigermaßen: Art und Weise (modal).'), adv('oben', 1, 'Wo? Oben: Ort.'),
  adv('deshalb', 2, 'Warum? Deshalb: Grund (kausal).'), adv('sehr', 3, 'Wie? Sehr: Art und Weise.'),
  adv('damals', 0, 'Wann? Damals: Zeit.'), adv('darum', 2, 'Warum? Darum: Grund.'),
  adv('heimwärts', 1, 'Wohin? Heimwärts: Ort/Richtung.'), adv('oft', 0, 'Wie oft? Oft: Zeit (Häufigkeit).'),
  adv('meistens', 0, 'Wie oft? Meistens: Zeit (Häufigkeit).'), adv('gern', 3, 'Wie? Gern: Art und Weise.'),
];
const ADV_NOT_O = ['Adverb', 'Präposition', 'Konjunktion', 'Adjektiv'];
const advNot = (w, i, x) => mc(`Welche Wortart ist <b>${w}</b>?`, ADV_NOT_O[i], ADV_NOT_O.filter((_, j) => j !== i), x, ['Präposition: vor einem Nomen. Konjunktion: verbindet Sätze. Adjektiv: steigerbar, beschreibt Nomen.']);
const ADV_NOT = [
  advNot('unter', 1, '„unter dem Tisch“: Präposition.'), advNot('hinunter', 0, '„Er läuft hinunter.“ Adverb (Richtung).'),
  advNot('denn', 2, 'Konjunktion (nebenordnend).'), advNot('morgen', 0, 'Adverb der Zeit.'),
  advNot('sodass', 2, 'Konjunktion (unterordnend).'), advNot('woanders', 0, 'Adverb des Ortes.'),
  advNot('über', 1, '„über der Stadt“: Präposition.'), advNot('daher', 0, 'Adverb des Grundes.'),
  advNot('gut', 3, 'Adjektiv: gut – besser – am besten.'), advNot('nachdem', 2, 'Konjunktion (unterordnend), kein Adverb.'),
  grp('Adjektiv oder Adverb?', ['Adjektiv', 'Adverb'], [['laut', 0], ['gruselig', 0], ['lecker', 0], ['interessant', 0], ['gern', 1], ['dann', 1], ['sehr', 1], ['leider', 1], ['trotzdem', 1]],
    'Adjektive kann man steigern und vor ein Nomen stellen (ein gruseliges Kostüm). Adverbien bleiben immer gleich.', ['Kannst du sagen „ein lauter Ruf“? Dann ist es ein Adjektiv.']),
];
const ADV_WORD = [
  mc('Welches Adverb passt zu <b>an jedem Ort</b>?', 'überall', ['irgendwann', 'vormittags', 'besonders'], 'an jedem Ort = überall.', ['Setze jede Antwort für die Wortgruppe in einen Satz ein und prüfe, ob der Sinn bleibt.']),
  mc('Welches Adverb passt zu <b>auf jeden Fall</b>?', 'zweifellos', ['niemals', 'ausnahmsweise', 'heimwärts'], 'auf jeden Fall = zweifellos.', ['Setze jede Antwort für die Wortgruppe in einen Satz ein und prüfe, ob der Sinn bleibt.']),
  mc('Welches Adverb passt zu <b>auf keinen Fall</b>?', 'niemals', ['zweifellos', 'überall', 'irgendwann'], 'auf keinen Fall = niemals.', ['Setze jede Antwort für die Wortgruppe in einen Satz ein und prüfe, ob der Sinn bleibt.']),
  mc('Welches Adverb passt zu <b>eines Tages</b>?', 'irgendwann', ['vormittags', 'niemals', 'überall'], 'eines Tages = irgendwann.', ['Setze jede Antwort für die Wortgruppe in einen Satz ein und prüfe, ob der Sinn bleibt.']),
  mc('Welches Adverb passt zu <b>jeden Vormittag</b>?', 'vormittags', ['irgendwann', 'heimwärts', 'besonders'], 'jeden Vormittag = vormittags.', ['Setze jede Antwort für die Wortgruppe in einen Satz ein und prüfe, ob der Sinn bleibt.']),
  mc('Welches Adverb passt zu <b>so gut wie nie</b>?', 'ausnahmsweise', ['niemals', 'zweifellos', 'überall'], 'so gut wie nie = ausnahmsweise.', ['Setze jede Antwort für die Wortgruppe in einen Satz ein und prüfe, ob der Sinn bleibt.']),
  mc('Welches Adverb passt zu <b>auf dem Weg nach Hause</b>?', 'heimwärts', ['überall', 'vormittags', 'besonders'], 'auf dem Weg nach Hause = heimwärts.', ['Setze jede Antwort für die Wortgruppe in einen Satz ein und prüfe, ob der Sinn bleibt.']),
  mc('Welches Adverb steckt in <b>FELDRÜBEN</b>?', 'drüben', ['rechts', 'eben', 'innen'], 'FEL<b>DRÜBEN</b> → drüben.', ['Lies das Wort langsam: Ein Wort für Ort oder Zeit steckt darin.']),
  mc('Welches Adverb steckt in <b>BINNENSCHIFFER</b>?', 'innen', ['eben', 'auch', 'drüben'], 'B<b>INNEN</b>SCHIFFER → innen.', ['Lies das Wort langsam: Ein Wort für Ort oder Zeit steckt darin.']),
  mc('Welches Adverb steckt in <b>MORGENSTERN</b>?', 'morgen', ['rechts', 'innen', 'eben'], '<b>MORGEN</b>STERN → morgen.', ['Lies das Wort langsam: Ein Wort für Ort oder Zeit steckt darin.']),
];

// ---------------------------------------------------------------------------
// Teil 4: Verben und Zeitformen
// ---------------------------------------------------------------------------
const VERB_FORMS = [
  mc('<b>lachen – gelacht – ich lachte</b>: Welche Form ist das <b>finite Verb</b> (Personalform)?', 'ich lachte', ['lachen', 'gelacht'], 'Das finite Verb ist gebeugt und passt zur Person: ich lachte.', ['„finit“ heißt: an eine Person gebunden.']),
  mc('Welche Form ist der <b>Infinitiv</b>?', 'schwimmen', ['geschwommen', 'du schwimmst', 'er schwamm'], 'Der Infinitiv ist die Grundform: schwimmen.', ['So steht das Verb im Wörterbuch.']),
  mc('Welche Form ist das <b>Partizip II</b>?', 'geschrieben', ['schreiben', 'schrieb', 'schreibt'], 'Partizip II (Mittelwort): geschrieben.', ['Meist mit „ge-“: gespielt, gesungen.']),
  mc('Was drücken Verben aus?', 'Tätigkeiten, Vorgänge und Zustände', ['Eigenschaften', 'Ort, Zeit und Grund', 'Besitz'], 'Verben drücken Tätigkeiten (laufen), Vorgänge (wachsen) und Zustände (schlafen) aus.', ['Denk an laufen, wachsen und schlafen.']),
  mc('Wonach unterscheidet man <b>starke</b> und <b>schwache</b> Verben?', 'nach der Bildung des Präteritums', ['nach dem Infinitiv', 'nach der Länge', 'nach dem Genus'], 'Schwache Verben bekommen „-te“, starke ändern den Stammvokal.', ['lachen → lachte, singen → sang.']),
  tap('Verben finden', 'Mädchen [verlassen] die Schule seltener als Jungen ohne Abschluss.', 'verlassen', ['Verben kann man konjugieren.'], 'Tippe alle Verben an.'),
  tap('Verben finden', 'Inzwischen [weiß] man, dass Mädchen mehr vom Angebot [profitieren].', 'weiß, profitieren', ['Es sind zwei.'], 'Tippe alle Verben an.'),
  tap('Verben finden', 'Sie [erzielen] häufiger einen mittleren Abschluss und [nehmen] dann ein Studium [auf].', 'erzielen, nehmen … auf (aufnehmen ist ein trennbares Verb)', ['Bei trennbaren Verben gehören beide Teile dazu.'], 'Tippe alle Verben an (auch abgetrennte Teile).'),
];
const BUILD_ITEMS = [
  mc('Woraus besteht das <b>Futur II</b>?', BUILD['Futur II'], [BUILD['Futur I'], BUILD['Plusquamperfekt'], BUILD['Perfekt']], 'Futur II: ich werde gelacht haben, du wirst gelaufen sein.', ['Es hat drei Teile.']),
  mc('Woraus besteht das <b>Futur I</b>?', BUILD['Futur I'], [BUILD['Futur II'], BUILD['Perfekt'], BUILD['Präsens']], 'Futur I: ich werde lachen.', ['Zwei Teile.']),
  mc('Woraus besteht das <b>Plusquamperfekt</b>?', BUILD['Plusquamperfekt'], [BUILD['Perfekt'], BUILD['Futur II'], BUILD['Futur I']], 'Plusquamperfekt: ich hatte gespielt, ich war gelaufen.', ['hatte/war …']),
  mc('Woraus besteht das <b>Perfekt</b>?', BUILD['Perfekt'], [BUILD['Plusquamperfekt'], BUILD['Futur I'], BUILD['Futur II']], 'Perfekt: ich habe gespielt, du bist gelaufen.', ['habe/bin …']),
  mc('Woraus besteht das <b>Präsens</b>?', BUILD['Präsens'], [BUILD['Futur I'], BUILD['Perfekt'], 'Stamm + „-te“'], 'Präsens: ich lach-e, du lach-st.', ['Ein einziges Wort.']),
  mc('Wie bildet man das Präteritum eines <b>gemischten</b> Verbs?', 'Stammvokal ändert sich und Endung „-te“', ['nur Endung „-te“', 'nur neuer Stammvokal', 'mit „hatte“'], 'denken → dachte: neuer Vokal und „-te“.', ['Beispiel aus der Mappe: denken → dachte.']),
  multi('Welche Zeitformen sind <b>zusammengesetzt</b> (mehrere Verbteile)?', ['Perfekt', 'Plusquamperfekt', 'Futur I', 'Futur II', 'Präsens', 'Präteritum'], [0, 1, 2, 3],
    'Präsens und Präteritum bestehen aus einem Wort, die anderen aus mehreren.', ['„ich lache“ und „ich lachte“ sind einfach.']),
  pairs('Welche Form gehört zu welcher Zeitform?', [['sie hatte geschaut', 'Plusquamperfekt'], ['sie schaute', 'Präteritum'], ['sie hat geschaut', 'Perfekt'], ['sie wird geschaut haben', 'Futur II'], ['sie wird schauen', 'Futur I']],
    'Wie auf deinem Zeitstrahl: hatte geschaut, schaute, hat geschaut, schaut, wird geschaut haben, wird schauen.', ['Zähle die Verbteile.']),
];
const EMMA_HOW = 'Tippe alle falschen Verbformen an.';
const EMMA_ITEMS = [
  tap('Vorsicht Fehler: Emmas Brief', 'Nach unserem Gespräch [denkte] ich die ganze Zeit an dein Abenteuer.', 'denkte → dachte (gemischtes Verb)', ['denken ist gemischt: neuer Vokal und „-te“.'], EMMA_HOW),
  tap('Vorsicht Fehler: Emmas Brief', 'Letzte Woche [leste] ich ein Buch. Ein Mädchen namens Alice [treffte] dort ein Kaninchen.', 'leste → las, treffte → traf', ['lesen und treffen sind starke Verben.'], EMMA_HOW),
  tap('Vorsicht Fehler: Emmas Brief', 'Sie [fallte] in ein tiefes Loch und [kommte] in eine andere Welt.', 'fallte → fiel, kommte → kam', ['Starke Verben bekommen kein „-te“.'], EMMA_HOW),
  tap('Vorsicht Fehler: Emmas Brief', 'Am Ende des Tunnels [befindete] sich eine kleine Tür, aber Alice passte nicht hindurch.', 'befindete → befand. „passte“ ist richtig (passen ist schwach).', ['Ein Verb ist hier schwach und richtig.'], EMMA_HOW),
  tap('Vorsicht Fehler: Emmas Brief', 'Sie [findete] ein Fläschchen, befolgte die Anweisung und [trinkte] es leer.', 'findete → fand, trinkte → trank. „befolgte“ ist richtig.', ['befolgen ist schwach.'], EMMA_HOW),
  tap('Vorsicht Fehler: Emmas Brief', 'Sie [werdete] winzig klein, dann [esste] sie von einem Kuchen und plötzlich [wachste] sie wieder.', 'werdete → wurde, esste → aß, wachste → wuchs', ['Drei Fehler.'], EMMA_HOW),
  mc('Was muss Emma beim Präteritum beachten?', 'Starke Verben ändern den Stammvokal und bekommen kein „-te“.', ['Alle Verben bekommen „-te“.', 'Das Präteritum bildet man mit „hatte“.', 'Starke Verben bekommen „-ete“.'], 'Nur schwache Verben bilden das Präteritum mit „-te“, starke ändern den Vokal (lesen → las).', ['Emma schreibt „leste“ statt „las“.']),
];
const USE_ITEMS_PRES = [
  mc('Welche Zeitform und Bedeutung? <span class="sent">Heute spielen Lucy, Susan, Edmund und Peter Verstecken.</span>', 'Präsens (Gegenwart)', ['Präsens mit Blick in die Zukunft', 'Futur'], 'Es geschieht jetzt: Präsens.', ['Was passiert gerade?']),
  mc('Welche Zeitform und Bedeutung? <span class="sent">„Ich werde in den Wandschrank kriechen.“</span>', 'Futur', ['Präsens (Gegenwart)', 'Präsens mit Blick in die Zukunft'], 'werde + kriechen: Futur I.', ['Steht „werden“ dabei?']),
  mc('Welche Zeitform und Bedeutung? <span class="sent">„Da können die anderen mich morgen noch suchen!“</span>', 'Präsens mit Blick in die Zukunft', ['Futur', 'Präsens (Gegenwart)'], 'Präsens mit dem Zeitadverb „morgen“: Aussage über die Zukunft.', ['Achte auf „morgen“.']),
  mc('Welche Zeitform und Bedeutung? <span class="sent">„Hoffentlich finde ich bald wieder nach Hause.“</span>', 'Präsens mit Blick in die Zukunft', ['Futur', 'Präsens (Gegenwart)'], 'Präsens + „bald“: Zukunft.', ['Achte auf „bald“.']),
  mc('Welche Zeitform und Bedeutung? <span class="sent">„Das wird mir niemand glauben.“</span>', 'Futur', ['Präsens (Gegenwart)', 'Präsens mit Blick in die Zukunft'], 'wird + glauben: Futur I.', ['Steht „werden“ dabei?']),
  mc('Wofür steht das Präsens in <span class="sent">Faune sind Fabelwesen.</span>', 'für eine Aussage, die immer gilt', ['für etwas Zukünftiges', 'für etwas, das gerade geschieht', 'für die Vorvergangenheit'], 'Das Präsens verwendet man auch für Aussagen, die immer gelten.', ['Gilt das nur heute oder immer?']),
  mc('Bestimme die Personalform: <span class="sent">Meine Küchlein werden dir sicher schmecken.</span>', '3. Person Plural Futur', ['3. Person Singular Futur', '3. Person Plural Präsens', '1. Person Plural Futur'], 'Küchlein (Plural) → sie werden … schmecken: 3. Person Plural Futur.', ['Wer schmeckt? Mehrere Küchlein.']),
  mc('Bestimme die Personalform: <span class="sent">Aber es kommen auch traurige Dinge zur Sprache.</span>', '3. Person Plural Präsens', ['3. Person Singular Präsens', '3. Person Plural Futur', '1. Person Plural Präsens'], 'Wer kommt? Traurige Dinge (Plural): 3. Person Plural Präsens. „es“ ist hier nur Platzhalter.', ['Wer oder was kommt zur Sprache?']),
];
const TIMELINE_ITEMS = [
  { kind: 'order', q: 'Ordne die Zeitformen wie auf deinem Zeitstrahl von <b>links</b> (früh) nach <b>rechts</b> (spät).', items: TIMELINE, hint: ['Ganz links steht die Vorvergangenheit.', 'Rechts vom Präsens: erst Futur II, dann Futur I.'], x: 'Plusquamperfekt – Präteritum – Perfekt – Präsens – Futur II – Futur I.' },
  { kind: 'order', q: 'Ordne die Formen wie auf dem Zeitstrahl, von früh nach spät.', items: ['sie hatte geschaut', 'sie schaute', 'sie hat geschaut', 'sie schaut', 'sie wird geschaut haben', 'sie wird schauen'], hint: ['hatte geschaut liegt am weitesten zurück.'], x: 'hatte geschaut – schaute – hat geschaut – schaut – wird geschaut haben – wird schauen.' },
  mc('Welche Zeitform nennt man auch <b>Vorvergangenheit</b>?', 'Plusquamperfekt', ['Präteritum', 'Perfekt', 'Futur II'], 'Das Plusquamperfekt drückt aus, was vor einem vergangenen Ereignis geschah.', ['„Vor“ der Vergangenheit, also noch früher.']),
  mc('Wo verwendet man das <b>Präteritum</b> vor allem?', 'in schriftlichen Erzählungen und Berichten', ['in Gesprächen über morgen', 'für Aussagen, die immer gelten', 'für die Vorvergangenheit'], 'Das Präteritum ist die Erzählzeit für schriftliche Texte.', ['Märchen beginnen mit „Es war einmal …“.']),
  mc('Welche Zeitform liegt auf dem Zeitstrahl direkt <b>vor</b> dem Futur I?', 'Futur II', ['Präsens', 'Perfekt', 'Plusquamperfekt'], 'Auf deinem Zeitstrahl: … Präsens – Futur II – Futur I.', ['Schau rechts vom Präsens.']),
];
const plq = (s, sol, aux, x) => typed('Ergänze im <b>Plusquamperfekt</b>.', s, [exactField('Verbteile', sol, [], false)], x, [`Partizip II + „${aux}“ im Präteritum (hatte/hatten bzw. war/waren).`]);
const PLQ_ITEMS = [
  tap('Plusquamperfekt finden', 'Nachdem Lucy in das Land Narnia [gelangt war], traf sie dort einen Faun.', 'gelangt war (Plusquamperfekt). Zuerst gelangte sie nach Narnia, dann traf sie den Faun.', ['Was geschah zuerst?'], 'Tippe die Verbform im Plusquamperfekt an.'),
  tap('Plusquamperfekt finden', 'Die Hexe schickte den Chef der Geheimpolizei zum Faun, da der Faun den Besuch nicht [gemeldet hatte].', 'gemeldet hatte (Plusquamperfekt)', ['hatte/war + Partizip II'], 'Tippe die Verbform im Plusquamperfekt an.'),
  tap('Plusquamperfekt finden', 'Da der Faun der Weißen Hexe nicht [gehorcht hatte], verwandelte sie ihn in einen Stein.', 'gehorcht hatte', ['hatte/war + Partizip II'], 'Tippe die Verbform im Plusquamperfekt an.'),
  plq('Dort trafen sie einen sprechenden Biber, nachdem sie einem Rotkehlchen ___.', 'gefolgt waren', 'sein', 'folgen → gefolgt waren (Bewegung, mit „sein“).'),
  plq('Die Frau des Bibers servierte ein Dessert, nachdem alle frische Forellen ___.', 'verspeist hatten', 'haben', 'verspeisen → verspeist hatten.'),
  plq('Der Biber begann zu erzählen, nachdem die Kinder sich ___.', 'gesetzt hatten', 'haben', 'sich setzen → gesetzt hatten.'),
  plq('Die Kinder sollten nach Narnia kommen, nachdem Aslan sich auf den Weg dorthin ___.', 'gemacht hatte', 'haben', 'sich auf den Weg machen → gemacht hatte.'),
  plq('Narnia brauchte die Kinder, weil die Weiße Hexe ewigen Winter ___.', 'gezaubert hatte', 'haben', 'zaubern → gezaubert hatte.'),
];
const pret = (s, sol, inf) => typed(`Setze <b>${inf}</b> ins <b>Präteritum</b>.`, s, [exactField('Verb', sol, [], false)], `${inf} → ${sol}`, [VERBS[inf] && VERBS[inf].cls !== 'w' ? 'Das ist ein starkes Verb: Der Stammvokal ändert sich.' : 'Schwaches Verb: Stamm + „-te“.']);
const PRET_STORY = [
  pret('Nach einigen Tagen ___ die Kinder wieder Verstecken.', 'spielten', 'spielen'),
  pret('Edmund ___ in den Schrank.', 'kroch', 'kriechen'),
  pret('Doch was ___ das?', 'war', 'sein'),
  pret('Plötzlich ___ etwas Feuchtes auf seinem Kopf.', 'landete', 'landen'),
  pret('Er ___ sich mitten in einem Wald.', 'befand', 'finden'),
  pret('Kurz darauf ___ er einen Schlitten mit Rentieren.', 'entdeckte', 'entdecken'),
  pret('Auf dem Schlitten ___ eine riesige weiße Frau.', 'saß', 'sitzen'),
  pret('Sie ___ Edmund streng.', 'musterte', 'mustern'),
];
PRET_STORY[4].lead = 'Setze <b>befinden</b> ins <b>Präteritum</b>.'; PRET_STORY[4].x = 'befinden → befand'; PRET_STORY[4].hint = ['Wie finden → fand.'];

// ---------------------------------------------------------------------------
// Teil 5: Rechtschreibung (Diktat). The class material for this part was not scanned;
// the rules follow the usual year 6 strategies and are marked as such in the project notes.
// ---------------------------------------------------------------------------
// [text with {word}], whether the word is nominalised (capital) here, and the signal word.
const NOMS = [
  ['Beim {lesen} vergisst Max die Zeit.', true, 'Beim (bei dem)'], ['Max will heute {lesen}.', false],
  ['Das {schwimmen} im See macht Spaß.', true, 'Das'], ['Wir gehen am Samstag {schwimmen}.', false],
  ['Zum {malen} braucht Lise viele Farben.', true, 'Zum (zu dem)'], ['Lise kann schon gut {malen}.', false],
  ['Wir wünschen dir alles {gute}!', true, 'alles'], ['Das Essen war {gut}.', false],
  ['Max hat heute nichts {neues} erlebt.', true, 'nichts'], ['Das Fahrrad ist ganz {neu}.', false],
  ['Sein lautes {schnarchen} weckt alle auf.', true, 'Sein lautes'], ['Papa kann laut {schnarchen}.', false],
  ['Im {dunkeln} sieht man wenig.', true, 'Im (in dem)'], ['Abends wird es früh {dunkel}.', false],
  ['Wir haben etwas {schönes} gesehen.', true, 'etwas'], ['Der Ausflug war {schön}.', false],
  ['Vor lauter {lachen} konnte Maxi nicht sprechen.', true, 'vor lauter'], ['Alle mussten {lachen}.', false],
  ['Das {blau} des Himmels leuchtet.', true, 'Das'], ['Der Himmel ist {blau}.', false],
  ['Beim {laufen} trägt Max Kopfhörer.', true, 'Beim'], ['Am Sonntag wollen wir {laufen}.', false],
  ['Viel {spannendes} passierte im Urlaub.', true, 'Viel'], ['Der Film war {spannend}.', false],
];
const cap = w => w[0].toUpperCase() + w.slice(1);
GENS.nomCase = () => {
  const [s, big, signal] = pickOne(NOMS), w = s.match(/\{(\w+|[^}]+)\}/)[1];
  const right = s.replace(/\{[^}]+\}/, big ? cap(w) : w), wrong = s.replace(/\{[^}]+\}/, big ? w : cap(w));
  return { q: 'Welcher Satz ist richtig geschrieben?', o: [right, wrong], a: 0,
    hint: ['Steht ein Signalwort davor (Artikel, beim/zum/im, ein Possessivpronomen, ein Adjektiv, etwas/nichts/viel/alles)? Dann wird das Wort zum Nomen.', 'Probe: Kannst du einen Artikel davorsetzen?'],
    x: big ? `Großschreibung: Das Signalwort „${signal}“ macht „${cap(w)}“ zum Nomen.` : `Kleinschreibung: „${w}“ ist hier ein Verb oder Adjektiv, es gibt kein Signalwort.` };
};
const SIG_O = ['Artikel', 'Präposition mit Artikel (beim, zum, im)', 'Possessivpronomen', 'Mengenwort (etwas, nichts, viel, alles)'];
const sig = (s, i, x) => mc(`Welches Signalwort macht das markierte Wort zum Nomen?<br><span class="sent">${s}</span>`, SIG_O[i], SIG_O.filter((_, j) => j !== i), x, ['Schau auf das Wort direkt davor.']);
const SIGNAL_ITEMS = [
  sig('Beim <mark>Lesen</mark> vergisst Max die Zeit.', 1, 'beim = bei dem: Präposition mit Artikel.'),
  sig('Das <mark>Schwimmen</mark> macht Spaß.', 0, 'Artikel „das“.'),
  sig('Sein <mark>Schnarchen</mark> weckt alle.', 2, 'Possessivpronomen „sein“.'),
  sig('Wir haben etwas <mark>Schönes</mark> gesehen.', 3, 'Mengenwort „etwas“.'),
  sig('Wir wünschen dir alles <mark>Gute</mark>.', 3, 'Mengenwort „alles“.'),
  sig('Zum <mark>Malen</mark> braucht Lise Farben.', 1, 'zum = zu dem.'),
  sig('Ihr <mark>Lachen</mark> steckt an.', 2, 'Possessivpronomen „ihr“.'),
  sig('Im <mark>Dunkeln</mark> sieht man wenig.', 1, 'im = in dem.'),
  mc('Was bedeutet <b>Nominalisierung</b>?', 'Ein Verb oder Adjektiv wird als Nomen gebraucht und großgeschrieben.', ['Ein Nomen wird kleingeschrieben.', 'Ein Nomen bekommt einen Plural.', 'Ein Verb wird ins Präteritum gesetzt.'], 'lesen → das Lesen, schön → etwas Schönes.', ['„Nomen“ steckt im Wort.']),
];
const NOM_HOW = 'Tippe die Wörter an, die großgeschrieben werden müssen.';
const NOM_TAP = [
  tap('Diktat-Training', 'Max will heute schwimmen, denn das [schwimmen] macht ihm Spaß.', 'das Schwimmen. Das erste „schwimmen“ bleibt klein.', ['Nur ein Wort hat ein Signalwort davor.'], NOM_HOW),
  tap('Diktat-Training', 'Beim [rennen] ist Maxi schneller, aber Max kann gut springen.', 'beim Rennen. „springen“ bleibt klein.', ['Signalwort beim = bei dem.'], NOM_HOW),
  tap('Diktat-Training', 'Wir haben viel [neues] gelernt und nichts [langweiliges] erlebt.', 'viel Neues, nichts Langweiliges', ['Mengenwörter: viel, nichts.'], NOM_HOW),
  tap('Diktat-Training', 'Das laute [klingeln] des Weckers ist schrecklich, ich will lieber schlafen.', 'das laute Klingeln. „schlafen“ bleibt klein.', ['Artikel und Adjektiv davor.'], NOM_HOW),
  tap('Diktat-Training', 'Zum [lernen] setzt sich Max an den Schreibtisch und fängt an zu lesen.', 'zum Lernen. „zu lesen“ bleibt klein, „zu“ allein ist kein Signalwort.', ['„zum“ ist zu dem, „zu“ allein nicht.'], NOM_HOW),
];

const STRAT_LEARN = [
  { h: 'Verlängern', p: 'Am Wortende hörst du d/t, b/p, g/k nicht genau. Verlängere das Wort: Hund → Hunde, gelb → gelbe, Berg → Berge, er gibt → geben.' },
  { h: 'Ableiten', p: 'ä oder e, äu oder eu? Suche ein verwandtes Wort mit a oder au: Bäume → Baum, Länder → Land. Gibt es keins, schreibst du meist e oder eu.' },
  { h: 'Zerlegen', p: 'Zerlege zusammengesetzte Wörter in ihre Teile: Fahr|rad, Hand|tuch, ent|decken. So siehst du doppelte Buchstaben an der Fuge.' },
  { h: 's, ss oder ß', p: 'Nach kurzem Vokal ss (Fluss, Wasser), nach langem Vokal oder ei/au/eu ß (Straße, Fuß, heiß). Hörst du beim Verlängern ein weiches s, schreibst du s (Gras → Gräser).' },
  { h: 'das oder dass', p: '„das“ kannst du durch „dieses“ oder „welches“ ersetzen. Geht das nicht, schreibst du „dass“ (Konjunktion).' },
];
const lengthen = (w, right, wrong, x) => mc(`Wie schreibt man das Wort richtig? <b>${w}</b>`, right, [wrong], x, ['Verlängere das Wort: Plural, Steigerung oder Infinitiv.']);
const LENGTHEN_ITEMS = [
  lengthen('Hun_', 'Hund', 'Hunt', 'die Hunde → Hund.'), lengthen('Ber_', 'Berg', 'Berk', 'die Berge → Berg.'),
  lengthen('gel_', 'gelb', 'gelp', 'gelbe → gelb.'), lengthen('er gib_', 'er gibt', 'er gipt', 'geben → er gibt.'),
  lengthen('Wal_', 'Wald', 'Walt', 'die Wälder → Wald.'), lengthen('klu_', 'klug', 'kluk', 'kluge → klug.'),
  lengthen('Zu_', 'Zug', 'Zuk', 'die Züge → Zug.'), lengthen('Kor_', 'Korb', 'Korp', 'die Körbe → Korb.'),
  lengthen('Ba_ (rund, rollt)', 'Ball', 'Bal', 'die Bälle → Ball, mit ll.'), lengthen('er ko_t', 'er kommt', 'er komt', 'kommen → er kommt, mit mm.'),
];
const derive = (w, right, wrong, x) => mc(`Welche Schreibung ist richtig? <b>${w}</b>`, right, [wrong], x, ['Gibt es ein verwandtes Wort mit a oder au?']);
const DERIVE_ITEMS = [
  derive('B_ume', 'Bäume', 'Beume', 'Baum → Bäume.'), derive('H_user', 'Häuser', 'Heuser', 'Haus → Häuser.'),
  derive('L_nder', 'Länder', 'Lender', 'Land → Länder.'), derive('die K_lte', 'die Kälte', 'die Kelte', 'kalt → Kälte.'),
  derive('h_ute (dieser Tag)', 'heute', 'häute', 'Kein verwandtes Wort mit „au“, also eu.'), derive('er f_hrt', 'er fährt', 'er fehrt', 'fahren → er fährt.'),
  derive('die W_lder', 'die Wälder', 'die Welder', 'Wald → Wälder.'), derive('die L_ute', 'die Leute', 'die Läute', 'Kein verwandtes Wort mit „au“: Leute.'),
];
const split = (w, right, wrong, x) => mc(`Zerlege das Wort. Wie schreibt man es? <b>${w}</b>`, right, [wrong], x, ['Zerlege das Wort in seine Bausteine.']);
const SPLIT_ITEMS = [
  split('Fah_rad', 'Fahrrad', 'Fahrad', 'Fahr + Rad → Fahrrad.'), split('Han_tuch', 'Handtuch', 'Hanttuch', 'Hand + Tuch → Handtuch.'),
  split('en_decken', 'entdecken', 'endecken', 'ent + decken → entdecken.'), split('Brot_eig', 'Brotteig', 'Broteig', 'Brot + Teig → Brotteig.'),
  split('Schi_fahrt', 'Schifffahrt', 'Schiffahrt', 'Schiff + Fahrt → Schifffahrt, mit drei f.'), split('Handba_', 'Handball', 'Handbal', 'Hand + Ball → Handball.'),
];
const sss = (w, right, wrong, x) => mc(`s, ss oder ß? <b>${w}</b>`, right, wrong, x, ['Ist der Vokal davor kurz oder lang?', 'Kurz → ss, lang oder ei/au/eu → ß.']);
const SSS_ITEMS = [
  sss('Stra_e', 'Straße', ['Strasse', 'Strase'], 'langes a → ß.'), sss('Flu_', 'Fluss', ['Fluß', 'Flus'], 'kurzes u → ss.'),
  sss('Fu_', 'Fuß', ['Fuss', 'Fus'], 'langes u → ß.'), sss('hei_', 'heiß', ['heiss', 'heis'], 'nach ei → ß.'),
  sss('Wa_er', 'Wasser', ['Waßer', 'Waser'], 'kurzes a → ss.'), sss('Gra_', 'Gras', ['Graß', 'Grass'], 'Gräser: weiches s → s.'),
  sss('er a_ (essen)', 'er aß', ['er ass', 'er as'], 'langes a → ß.'), sss('ein bi_chen', 'ein bisschen', ['ein bißchen', 'ein bischen'], 'kurzes i → ss.'),
];
const dass = (s, right, x) => mc(`das oder dass?<br><span class="sent">${s}</span>`, right, [right === 'dass' ? 'das' : 'dass'], x, ['Ersatzprobe: Passt „dieses“ oder „welches“? Dann „das“, sonst „dass“.']);
const DASS_ITEMS = [
  dass('Ich hoffe, ___ du kommst.', 'dass', '„welches du kommst“ geht nicht → dass.'),
  dass('Das Buch, ___ ich lese, ist spannend.', 'das', '„welches ich lese“ → das (Relativpronomen).'),
  dass('Max weiß, ___ er üben muss.', 'dass', 'Konjunktion → dass.'),
  dass('___ ist mein Lieblingsbuch.', 'Das', '„Dieses ist …“ → Das (Demonstrativpronomen).'),
  dass('Es ist schön, ___ ihr da seid.', 'dass', 'Konjunktion → dass.'),
  dass('Ich mag ___ Fahrrad von Maxi.', 'das', 'Artikel vor „Fahrrad“ → das.'),
];

// ---------------------------------------------------------------------------
// Worlds. Order and ids are fixed once published.
// ---------------------------------------------------------------------------
const P1 = 'Teil 1 · Überblick', P2 = 'Teil 2 · Veränderbare Wortarten', P3 = 'Teil 3 · Unveränderbare Wortarten', P4 = 'Teil 4 · Verben und Zeitformen', P5 = 'Teil 5 · Rechtschreibung (Diktat)';
const TOPICS = [
  {
    id: 'overview', part: P1, img: 'img/overview.webp', title: 'Wortarten im Überblick', sub: 'Die Wortarten-Landkarte aus der Mappe', art: 'map', badge: 'Wortarten-Kenner',
    learn: [
      { h: 'Veränderbare Wortarten', bullets: ['<b>Nomen:</b> Genus (der, die, das), Numerus (Singular, Plural), Kasus (Nominativ, Genitiv, Dativ, Akkusativ)', '<b>Artikel:</b> der, die, das (bestimmt), ein, eine (unbestimmt)', '<b>Adjektive:</b> Eigenschaften, viele steigerbar (Positiv, Komparativ, Superlativ)', '<b>Pronomen:</b> Personal-, Possessiv-, Demonstrativ-, Relativ-, Fragepronomen', '<b>Verben:</b> Person, Numerus, Tempus'] },
      { h: 'Unveränderbare Wortarten', bullets: ['<b>Präpositionen:</b> Zeit, Ort/Richtung, Grund, Art und Weise', '<b>Konjunktionen:</b> nebenordnend, unterordnend', '<b>Adverbien:</b> temporal, lokal, kausal, modal'] },
    ],
    levels: [
      { type: 'mix', title: 'Die Wortarten-Landkarte', items: MAP_ITEMS },
      { type: 'mix', title: 'Veränder­bar oder nicht?', items: CHANGE_ITEMS },
      gen('Welche Wortart?', 'wordclass', 10),
      { type: 'mix', title: 'Wortarten im Satz', items: TAP_WC_ITEMS },
    ],
  },
  {
    id: 'nouns', part: P2, img: 'img/nouns.webp', title: 'Nomen', sub: 'Genus, Numerus, Kasus und Großschreibung (S. 36)', art: 'noun', badge: 'Nomen-Profi',
    learn: [
      { h: 'Nomen (S. 36)', p: 'Nomen bezeichnen Lebewesen, Dinge, Gefühle, Gedanken und Zustände. Sie haben ein Genus, einen Numerus und stehen in einem Kasus. Sie werden großgeschrieben.' },
      { h: 'Genus-Tricks', bullets: ['Erst den Singular bilden: die Vögel → <b>der</b> Vogel, die Medien → <b>das</b> Medium.', 'Wörter auf -chen und -lein sind immer Neutrum: das Männchen, das Küchlein.'] },
      { h: 'Kasus-Fragen', bullets: ['Nominativ: Wer oder was?', 'Genitiv: Wessen?', 'Dativ: Wem?', 'Akkusativ: Wen oder was?'] },
    ],
    levels: [
      { type: 'mix', title: 'Genus: der, die, das', items: GENUS_ITEMS },
      { type: 'mix', title: 'Singular und Plural', items: NUMERUS_ITEMS },
      { type: 'mix', title: 'Kasus: Wer, wessen, wem, wen?', items: KASUS_ITEMS },
      { type: 'mix', title: 'Nomen groß­schreiben', items: CAPS_ITEMS },
    ],
  },
  {
    id: 'adjectives', part: P2, img: 'img/adjectives.webp', title: 'Adjektive', sub: 'Steigern und vergleichen mit wie und als (S. 36–37)', art: 'adj', badge: 'Steigerungs-Star',
    learn: [
      { h: 'Adjektive (S. 36)', p: 'Adjektive bezeichnen Eigenschaften und Merkmale. Sie passen sich dem Nomen an und lassen sich meist steigern: Positiv (groß), Komparativ (größer), Superlativ (am größten).' },
      { h: 'Nicht steigerbar', p: 'einzig, tot, stumm, leer und Farben oder Herkunft wie rosa oder englisch.' },
      { h: 'Vergleichen', bullets: ['gleich: so + Positiv + <b>wie</b> (so alt wie)', 'ungleich: Komparativ + <b>als</b> (größer als)'] },
    ],
    levels: [
      { type: 'mix', title: 'Steiger­bar oder nicht?', items: COMPARABLE_ITEMS },
      gen('Steigern', 'adjForms', 8),
      gen('Welche Stufe?', 'adjStage', 8),
      { type: 'mix', title: 'Verglei­chen mit wie und als', items: COMPARE_ITEMS },
    ],
  },
  {
    id: 'pronouns', part: P2, img: 'img/pronouns.webp', title: 'Pronomen', sub: 'Personal-, Possessiv-, Demonstrativ- und Relativpronomen (S. 38–40)', art: 'pron', badge: 'Pronomen-Detektiv',
    learn: [
      { h: 'Personal- und Possessivpronomen (S. 38)', bullets: ['<b>Personalpronomen</b> stehen für ein Nomen: ich, du, er/sie/es, wir, ihr, sie (mich, dir, ihm, uns, euch …).', '<b>Possessivpronomen</b> zeigen, wem etwas gehört: mein, dein, sein/ihr, unser, euer, ihr.', '„ihr“ mit Nomen dahinter (ihr Mann) ist ein Possessivpronomen, allein (ihr kommt) ein Personalpronomen.'] },
      { h: 'Demonstrativ- und Relativpronomen (S. 39)', bullets: ['<b>Demonstrativpronomen</b> weisen hervor: dieser, jener, derjenige, derselbe, der, die, das.', '<b>Relativpronomen</b> leiten einen Relativsatz ein und beziehen sich auf ein Nomen davor: Die Sportart, <b>die</b> Maxi ausübt, …', 'Markiert wird das Pronomen, nicht das Nomen davor.'] },
      { h: 'das: Artikel oder Pronomen?', bullets: ['Artikel: direkt vor einem Nomen (das Lager).', 'Demonstrativpronomen: ersetzbar durch „dieses“.', 'Relativpronomen: nach Komma, ersetzbar durch „welches“.'] },
    ],
    levels: [
      { type: 'mix', title: 'Personal­pronomen', items: PERS_ITEMS },
      { type: 'mix', title: 'Possessiv­pronomen', items: POSS_ITEMS },
      { type: 'mix', title: 'Demonstrativ­pronomen', items: DEM_ITEMS },
      { type: 'mix', title: 'Relativ­pronomen', items: REL_ITEMS },
      { type: 'mix', title: 'das: Artikel oder Pronomen?', items: DAS_ITEMS },
    ],
  },
  {
    id: 'prepositions', part: P3, img: 'img/prepositions.webp', title: 'Präpositionen', sub: 'Ort, Zeit, Grund, Art und Weise (S. 37)', art: 'prep', badge: 'Präpositions-Profi',
    learn: [
      { h: 'Präpositionen (S. 36)', p: 'Präpositionen sind unveränderbar. Sie stehen vor einem Nomen oder Pronomen und kennzeichnen Beziehungen.' },
      { h: 'Bedeutungen', bullets: ['Ort/Richtung (Wo? Wohin?): in, auf, unter, hinter', 'Zeit (Wann?): nach, seit, während, vor', 'Grund (Warum?): wegen, trotz, aus', 'Art und Weise (Wie?): mit, ohne'] },
    ],
    levels: [
      { type: 'mix', title: 'Präpo­sitionen finden', items: PREP_TAP },
      { type: 'mix', title: 'Ort, Zeit, Grund oder Art?', items: PREP_MEAN },
      { type: 'mix', title: 'Präpo­sition oder nicht?', items: PREP_NOT },
    ],
  },
  {
    id: 'conjunctions', part: P3, img: 'img/conjunctions.webp', title: 'Konjunktionen', sub: 'Nebenordnend, unterordnend und das Komma (S. 41–42)', art: 'conj', badge: 'Satzverbinder',
    learn: [
      { h: 'Konjunktionen (S. 41)', p: 'Konjunktionen (Bindewörter) verbinden Wörter, Wortgruppen und Sätze. Sie sind unveränderbar.' },
      { h: 'Nebenordnend', p: 'und, oder, sowie, aber, denn, sondern, doch, sowohl – als auch, entweder – oder. Danach steht das Verb an 2. Stelle.' },
      { h: 'Unterordnend', p: 'weil, da, während, als, nachdem, damit, dass, sodass, wenn, falls, obwohl, wohingegen. Sie leiten einen Nebensatz ein, das Verb steht am Ende.' },
      { h: 'Komma', bullets: ['Vor aber, denn, sondern steht ein Komma.', 'Nebensätze werden immer mit Komma abgetrennt.'] },
    ],
    levels: [
      { type: 'mix', title: 'Neben­ordnend oder unter­ordnend?', items: CONJ_ITEMS },
      { type: 'mix', title: 'Konjunk­tion oder nicht?', items: NOCONJ_ITEMS },
      { type: 'mix', title: 'Sätze verbinden', items: LINK_ITEMS },
      { type: 'mix', title: 'Das Komma', items: COMMA_ITEMS },
    ],
  },
  {
    id: 'adverbs', part: P3, img: 'img/adverbs.webp', title: 'Adverbien', sub: 'Wann, wo, warum, wie? (S. 43–45)', art: 'adv', badge: 'Umstands-Experte',
    learn: [
      { h: 'Adverbien (S. 43)', p: 'Adverbien (Umstandswörter) informieren über die Umstände einer Handlung. Sie sind unveränderbar und können allein vor dem gebeugten Verb stehen.' },
      { h: 'Vier Gruppen', bullets: ['temporal (Zeit, Wann? Wie oft?): heute, damals, oft, immer', 'lokal (Ort, Wo? Wohin?): dort, oben, drüben, heimwärts', 'kausal (Grund, Warum?): deshalb, darum, daher', 'modal (Art und Weise, Wie?): gern, sehr, besonders'] },
      { h: 'Keine Adverbien', bullets: ['zum, unter, über: Präpositionen', 'als, nachdem, denn, sodass: Konjunktionen', 'gut, gleiche, witzig: Adjektive'] },
    ],
    levels: [
      { type: 'mix', title: 'Adverbien finden', items: ADV_TAP },
      { type: 'mix', title: 'Zeit, Ort, Grund oder Art?', items: ADV_MEAN },
      { type: 'mix', title: 'Adverb oder etwas anderes?', items: ADV_NOT },
      { type: 'mix', title: 'Das passende Adverb', items: ADV_WORD },
    ],
  },
  {
    id: 'verbs', part: P4, img: 'img/verbs.webp', title: 'Verben konjugieren', sub: 'Person, Numerus, Stammformen, stark und schwach (S. 46–47)', art: 'verb', badge: 'Konjugations-König',
    learn: [
      { h: 'Verben (S. 46)', p: 'Verben drücken Tätigkeiten, Vorgänge und Zustände aus. Sie werden konjugiert nach Person, Numerus und Tempus. Formen: Infinitiv (lachen), Partizip II (gelacht), finites Verb (ich lachte).' },
      { h: 'Stark, schwach, gemischt (Mappe)', bullets: ['schwach: Endung „-te“ (erzählen → erzählte)', 'stark: neuer Stammvokal (gewinnen → gewann, sehen → sah)', 'gemischt: beides (denken → dachte)'] },
    ],
    levels: [
      gen('Person und Numerus', 'person', 8),
      { type: 'mix', title: 'Infinitiv, Partizip, finites Verb', items: VERB_FORMS },
      gen('Stammformen', 'stems', 8),
      gen('Stark, schwach oder gemischt?', 'vclass', 10),
      gen('Welcher Infinitiv?', 'backInf', 8),
    ],
  },
  {
    id: 'tenses', part: P4, img: 'img/tenses.webp', title: 'Zeitformen bilden', sub: 'Bestandteile von Präsens bis Futur II (Mappe, AB S. 47–51)', art: 'clock', badge: 'Zeitformen-Baumeister',
    learn: [
      { h: 'Das Tempus des Verbs (Mappe)', bullets: TENSES.map(t => `<b>${t}:</b> ${BUILD[t]}`) },
      { h: 'Beispiele', bullets: ['ich lache · ich lachte · ich habe gelacht · ich hatte gelacht · ich werde lachen · ich werde gelacht haben', 'du läufst · du liefst · du bist gelaufen · du warst gelaufen · du wirst laufen · du wirst gelaufen sein'] },
    ],
    levels: [
      { type: 'mix', title: 'Der Bauplan', items: BUILD_ITEMS },
      gen('Welche Zeitform?', 'tense', 10),
      gen('Person und Zeitform', 'full', 8),
      gen('haben oder sein?', 'aux', 8),
      gen('Bilde die Form', 'build', 8),
      { type: 'mix', title: 'Vorsicht Fehler: Emmas Brief', items: EMMA_ITEMS },
      gen('Starke Verben im Präteritum', 'pretRight', 8),
    ],
  },
  {
    id: 'tenseuse', part: P4, img: 'img/timeline.webp', title: 'Zeitformen verwenden', sub: 'Zeitstrahl, Zukunft im Präsens, Vorvergangenheit', art: 'clock', badge: 'Zeitreisender',
    learn: [
      { h: 'Zeitstrahl (Mappe)', steps: TIMELINE.map(t => `${t}: sie ${verbForm('schauen', 2, t)}`) },
      { h: 'Präsens und Futur (AB S. 47)', bullets: ['Präsens: Gegenwart, Aussagen, die immer gelten, und Zukünftiges mit Zeitadverb (morgen, bald).', 'Futur: zukünftiges Geschehen mit „werden“ + Infinitiv.'] },
      { h: 'Präteritum und Plusquamperfekt (AB S. 49–51)', bullets: ['Präteritum: Erzählzeit in schriftlichen Texten.', 'Plusquamperfekt: was vorher geschah (Vorvergangenheit), oft mit „nachdem“.'] },
    ],
    levels: [
      { type: 'mix', title: 'Der Zeitstrahl', items: TIMELINE_ITEMS },
      { type: 'mix', title: 'Präsens oder Futur?', items: USE_ITEMS_PRES },
      { type: 'mix', title: 'Vor­vergangenheit', items: PLQ_ITEMS },
      gen('Eine Zeitform zurück', 'back', 8),
      { type: 'mix', title: 'Präteritum in Erzäh­lungen', items: PRET_STORY },
    ],
  },
  {
    id: 'nominal', part: P5, img: 'img/nominal.webp', title: 'Nominalisierung', sub: 'Wann Verben und Adjektive großgeschrieben werden', art: 'caps', badge: 'Großschreib-Profi',
    learn: [
      { h: 'Nominalisierung', p: 'Verben und Adjektive werden großgeschrieben, wenn sie als Nomen gebraucht werden: lesen → das Lesen, schön → etwas Schönes.' },
      { h: 'Signalwörter', bullets: ['Artikel: das Schwimmen, ein Lachen', 'Präposition mit Artikel: beim Lesen, zum Malen, im Dunkeln', 'Possessivpronomen: sein Schnarchen', 'Adjektiv davor: lautes Rufen', 'Mengenwörter: etwas Neues, nichts Gutes, viel Spannendes, alles Gute'] },
    ],
    levels: [
      { type: 'mix', title: 'Signal­wörter', items: SIGNAL_ITEMS },
      gen('Groß oder klein?', 'nomCase', 10),
      { type: 'mix', title: 'Diktat-Training', items: NOM_TAP },
    ],
  },
  {
    id: 'spelling', part: P5, img: 'img/spelling.webp', title: 'Rechtschreibstrategien', sub: 'Verlängern, Ableiten, Zerlegen, s/ss/ß, das/dass', art: 'pen', badge: 'Rechtschreib-Ass',
    learn: STRAT_LEARN,
    levels: [
      { type: 'mix', title: 'Verlängern', items: LENGTHEN_ITEMS },
      { type: 'mix', title: 'Ableiten', items: DERIVE_ITEMS },
      { type: 'mix', title: 'Zerlegen', items: SPLIT_ITEMS },
      { type: 'mix', title: 'Die s-Laute', items: SSS_ITEMS },
      { type: 'mix', title: 'das oder dass?', items: DASS_ITEMS },
    ],
  },
];
