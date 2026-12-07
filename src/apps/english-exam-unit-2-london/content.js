// Learning content for a grade 6 English class test on Unit 2 "London", Check-in and Station 1,
// scoped by the teacher's list: the vocabulary of pp. 225-226 plus the word box on p. 227, the
// texts and exercises on pp. 37-41 (sights of London, a wheelchair day, the going to future)
// and workbook pp. 20-22 (going to in sentences, questions and negatives, choosing the tense).
// The teacher's practice sheet has three parts, Reading (match thoughts to people), Grammar
// (going to with a verb box) and Writing (a special place in your town), and the mock test
// follows that order. UI text is German on purpose. Every world starts with questions (with
// hints); the learn cards stay available to read up on, outside the star logic.
// All texts and sentences are written for this app, not copied from the book or the sheets.

// ---------------------------------------------------------------------------
// Typed going to answers: contractions and long forms count the same, and the two
// typical slips (no am/is/are, "didn't going to") get a hint of their own.
// ---------------------------------------------------------------------------
function expandEn(s) {
  return ` ${String(s).toLowerCase().replace(/[’‘`´]/g, "'")} `
    .replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/\bisn't\b/g, 'is not').replace(/\baren't\b/g, 'are not')
    .replace(/\bdon't\b/g, 'do not').replace(/\bdoesn't\b/g, 'does not').replace(/\bdidn't\b/g, 'did not')
    .replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/\b(he|she|it|that|there|what|where|who)'s\b/g, '$1 is')
    .replace(/(\w+)'s going\b/g, '$1 is going').replace(/(^|\s)'s\b/g, '$1is').replace(/(^|\s)'re\b/g, '$1are').replace(/(^|\s)'m\b/g, '$1am')
    // Apostrophes are often left out when typing.
    .replace(/\bim\b/g, 'i am').replace(/\b(is|are|do|does|did)nt\b/g, '$1 not');
}
const cleanEn = s => normAnswer(expandEn(s));
function judgeEn(text, accept) {
  const t = cleanEn(text), acc = accept.map(cleanEn);
  if (acc.includes(t)) return { ok: true };
  if (/\bdid not (be )?going\b|\bdidn t going\b/.test(t)) return { ok: false, hint: 'Die Verneinung bei going to geht mit <b>isn’t / aren’t / ’m not</b>, nicht mit didn’t.' };
  const noBe = acc.map(a => a.replace(/\b(am|is|are) (not )?going\b/, (m, b, n) => `${n || ''}going`).trim());
  if (noBe.includes(t)) return { ok: false, hint: 'Da fehlt <b>am, is</b> oder <b>are</b> vor going to.' };
  if (acc.some(a => editDistance(a, t) <= 1 && a.length > 12)) return { ok: true, typo: true };
  return { ok: false };
}
// A gap or a sentence to type: q is the prompt, sol the answer (also a list of accepted answers).
const typeIt = (q, sol, x, hint, lead = 'Schreib die Lücke mit <b>going to</b>.') => {
  const accept = [].concat(sol);
  return { kind: 'type', q, lead, x, hint, fields: [{ label: 'Antwort', sol: accept[0], judge: t => judgeEn(t, accept) }] };
};
const BE_HINT = 'I → <b>am</b> · he, she, it, ein Name → <b>is</b> · you, we, they, zwei Namen → <b>are</b>';
const NOT_HINT = 'Verneint: <b>’m not / isn’t / aren’t</b> + going to + Grundform';
const gap = s => `<span class="gap-sent">${s.replace('___', '<span class="blank">______</span>')}</span>`;
const sentence = s => `<span class="gap-sent">${s}</span>`;
// Reading texts sit in a fold above each question; the first question of a text opens it.
const withText = (title, text, q, open = false) => `<details class="rtext" ${open ? 'open' : ''}><summary>${title}</summary>${text}</details><div class="rq">${q}</div>`;

// ---------------------------------------------------------------------------
// going to: positive sentences
// ---------------------------------------------------------------------------
const beItem = (s, a, x) => ({ q: gap(s), o: ['am', 'is', 'are', 'do'], a: ['am', 'is', 'are', 'do'].indexOf(a), x, hint: ['Wer ist das Subjekt? Einer, mehrere oder ich?', BE_HINT] });
const BE_ITEMS = [
  beItem('Ryan ___ going to tell Ty about the history of London.', 'is', 'Ryan ist eine Person: <b>is</b> going to tell.'),
  beItem('Ruby and Karam ___ going to meet the others at City Hall.', 'are', 'Ruby and Karam sind zwei: <b>are</b> going to meet.'),
  beItem('I ___ going to take lots of photos on the bridge.', 'am', 'Bei I immer <b>am</b>: I’m going to take.'),
  beItem('Mrs Kwan ___ going to use her wheelchair all day.', 'is', 'Mrs Kwan ist eine Person: <b>is</b>.'),
  beItem('We ___ going to help Mum get around.', 'are', 'we → <b>are</b>: We’re going to help.'),
  beItem('The twins ___ going to give the singer some money.', 'are', 'The twins sind zwei: <b>are</b>.'),
  beItem('It ___ going to be a busy day for us.', 'is', 'it → <b>is</b>: It’s going to be a busy day.'),
  beItem('You ___ going to love the view from the London Eye!', 'are', 'you → <b>are</b>.'),
  beItem('My dad ___ going to look for a present at Covent Garden.', 'is', 'my dad = he → <b>is</b>.'),
  beItem('Lily and Sophie ___ going to find places with good wheelchair access.', 'are', 'Zwei Personen: <b>are</b>.'),
];
const rightWrong = (s, ok, x, hint) => ({ q: sentence(s), o: ['Richtig', 'Falsch'], a: ok ? 0 : 1, x, hint });
const CHECK_ITEMS = [
  rightWrong('He going to show him interesting places.', false, 'Da fehlt <b>is</b>: He <b>is</b> going to show him interesting places.', ['Zähl die Bausteine: Subjekt + am/is/are + going to + Verb.']),
  rightWrong('Ruby and Karam didn’t going to listen to Ryan.', false, 'Verneint wird mit aren’t: Ruby and Karam <b>aren’t</b> going to listen to Ryan.', ['Gibt es „didn’t“ bei going to?']),
  rightWrong('Mr Eaton isn’t going to feed the ravens.', true, 'Richtig: isn’t going to + Grundform feed.', ['Mr Eaton ist eine Person, verneint also isn’t.']),
  rightWrong('We are going to go to places with easy wheelchair access.', true, 'Richtig. Auch „going to go“ ist korrekt.', ['we → are, dann going to + Grundform.']),
  rightWrong('She going to look at the Crown Jewels.', false, 'Da fehlt <b>is</b>: She <b>is</b> (She’s) going to look at the Crown Jewels.', ['Zähl die Bausteine: Subjekt + am/is/are + going to + Verb.']),
  rightWrong('I’m going to visit Neal’s Yard tomorrow.', true, 'Richtig: I’m = I am.', ['I’m ist die Kurzform von I am.']),
  rightWrong('They is going to take the bus.', false, 'they → <b>are</b>: They <b>are</b> going to take the bus.', [BE_HINT]),
  rightWrong('Sunday is going to be a wheelchair day.', true, 'Richtig: Sunday = it → is going to be.', ['Sunday ist ein Ding, also it.']),
  rightWrong('Karam is going to visits his grandparents.', false, 'Nach going to kommt die Grundform ohne -s: going to <b>visit</b>.', ['Schau dir das Verb nach going to genau an.']),
  rightWrong('Is Ty going to take a red bus?', true, 'Richtig: In der Frage steht is vor dem Subjekt.', ['Frage: Is/Are + Subjekt + going to + Verb?']),
];
const GAP_ITEMS = [
  typeIt(gap('Ty ___ (take) a red double-decker bus for the first time.'), 'is going to take', 'Ty = he → <b>is going to take</b>.', [BE_HINT]),
  typeIt(gap('Mr Eaton ___ (look at) the Crown Jewels.'), 'is going to look at', 'Mr Eaton = he → <b>is going to look at</b>.', [BE_HINT]),
  typeIt(gap('The weather ___ (be) great on Saturday.'), 'is going to be', 'the weather = it → <b>is going to be</b>.', [BE_HINT]),
  typeIt(gap('I ___ (show) you Tower Bridge.'), 'am going to show', 'I → <b>am going to show</b> (I’m going to show).', [BE_HINT]),
  typeIt(gap('Lily ___ (tell) her mum about Covent Garden.'), 'is going to tell', 'Lily = she → <b>is going to tell</b>.', [BE_HINT]),
  typeIt(gap('The girls ___ (go) to City Hall.'), 'are going to go', 'the girls = they → <b>are going to go</b>.', [BE_HINT]),
  typeIt(gap('You ___ (love) the view from the London Eye.'), 'are going to love', 'you → <b>are going to love</b>.', [BE_HINT]),
  typeIt(gap('We ___ (have) fish and chips at a chippie.'), 'are going to have', 'we → <b>are going to have</b>.', [BE_HINT]),
  typeIt(gap('Ruby and Karam ___ (not listen) to Ryan’s history stories.'), 'aren’t going to listen', 'Zwei Personen, verneint: <b>aren’t going to listen</b>.', [NOT_HINT]),
  typeIt(gap('My sister ___ (not come) with us.'), 'isn’t going to come', 'my sister = she, verneint: <b>isn’t going to come</b>.', [NOT_HINT]),
];
const fullIt = (q, sol, x) => typeIt(`<span class="gap-sent">${q.replace(' | ', ' <b>|</b> ')}</span>`, sol, x, [BE_HINT, 'Subjekt + am/is/are + going to + Grundform + Rest des Satzes.'], 'Schreib einen ganzen Satz mit <b>going to</b>.');
const BUILD_ITEMS = [
  fullIt('Ryan | show Ty Trafalgar Square', 'Ryan is going to show Ty Trafalgar Square.', 'Ryan <b>is going to show</b> Ty Trafalgar Square.'),
  fullIt('Ruby and Karam | buy souvenirs at Covent Garden', 'Ruby and Karam are going to buy souvenirs at Covent Garden.', 'Zwei Personen: Ruby and Karam <b>are going to buy</b> souvenirs at Covent Garden.'),
  fullIt('I | take photos on Millennium Bridge', 'I am going to take photos on Millennium Bridge.', 'I’m going to take photos on Millennium Bridge. (I am geht auch.)'),
  fullIt('Mrs Kwan | use her wheelchair all day', 'Mrs Kwan is going to use her wheelchair all day.', 'Mrs Kwan <b>is going to use</b> her wheelchair all day.'),
  fullIt('we | have fish and chips at a chippie', 'We are going to have fish and chips at a chippie.', 'We’re going to have fish and chips at a chippie.'),
  fullIt('the twins | give the singer some money', 'The twins are going to give the singer some money.', 'The twins <b>are going to give</b> the singer some money.'),
  fullIt('Sophie | look at the river from City Hall', 'Sophie is going to look at the river from City Hall.', 'Sophie <b>is going to look at</b> the river from City Hall.'),
  fullIt('my mum and I | go on the London Eye', 'My mum and I are going to go on the London Eye.', 'my mum and I = we → <b>are going to go</b>.'),
];
const orderIt = (words, x, hint) => ({ kind: 'order', q: 'Bring die Wörter in die richtige Reihenfolge.', items: words, x, hint });
const ORDER_ITEMS = [
  orderIt(['Ryan', 'is', 'going to', 'tell', 'Ty', 'about London.'], 'Subjekt + is + going to + Verb + Rest.', ['Wer tut etwas? Damit fängt der Satz an.']),
  orderIt(['We', 'are', 'going to', 'meet', 'our friends', 'this afternoon.'], 'Zeitangaben wie this afternoon stehen meistens am Ende.', ['Wer tut etwas? Damit fängt der Satz an.']),
  orderIt(['My mum', 'isn’t', 'going to', 'take', 'the Tube', 'today.'], 'Verneint: isn’t + going to + Verb.', ['Nach dem Subjekt kommt isn’t.']),
  orderIt(['The girls', 'are', 'going to', 'have', 'a snack', 'by the river.'], 'Subjekt + are + going to + Verb + Rest.', ['Wer tut etwas? Damit fängt der Satz an.']),
  orderIt(['I', 'am', 'not', 'going to', 'fight', 'with my sister.'], 'I am not going to … (I’m not going to …).', ['not steht direkt nach am.']),
  orderIt(['Karam', 'is', 'going to', 'visit', 'Neal’s Yard', 'next weekend.'], 'Subjekt + is + going to + Verb + Rest.', ['Wer tut etwas? Damit fängt der Satz an.']),
];
// Whole gap texts with a box of forms, like the grammar part of the practice sheet.
const CLOZE_ITEMS = [
  { kind: 'cloze', q: 'Setze die richtigen Formen ein. Zwei Kärtchen bleiben übrig.', s: 'On Saturday the friends ___ to central London. Ty ___ a red bus for the first time. But Karam ___ the bus, he loves the Tube. In the afternoon Ruby and Lily ___ around the shops at Covent Garden. It ___ a great day!', answers: ['are going to go', 'is going to take', 'isn’t going to take', 'are going to look', 'is going to be'], o: ['are going to go', 'is going to take', 'isn’t going to take', 'are going to look', 'is going to be', 'going to look', 'didn’t going to take'], x: 'Achte bei jeder Lücke auf das Subjekt: the friends → are, Ty → is, Karam verneint → isn’t, Ruby and Lily → are, it → is.', hint: [BE_HINT, NOT_HINT] },
  { kind: 'cloze', q: 'Setze die richtigen Formen ein. Zwei Kärtchen bleiben übrig.', s: 'Mrs Kwan isn’t feeling well, so she ___ her wheelchair today. Lily and Sophie ___ to Covent Garden because there are lots of cobblestones. They ___ a snack at City Hall. I ___ with them, but I ___ my camera!', answers: ['is going to use', 'aren’t going to go', 'are going to have', 'am going to go', 'am going to take'], o: ['is going to use', 'aren’t going to go', 'are going to have', 'am going to go', 'am going to take', 'didn’t going to go', 'are going to use'], x: 'she → is, Lily and Sophie verneint → aren’t, they → are, I → am.', hint: [BE_HINT, NOT_HINT] },
];

// ---------------------------------------------------------------------------
// going to: negatives, questions and short answers
// ---------------------------------------------------------------------------
const NOT_O = ['isn’t', 'aren’t', '’m not', 'didn’t'];
const notItem = (s, a, x) => ({ q: gap(s), o: NOT_O, a: NOT_O.indexOf(a), x, hint: ['didn’t gehört zur Vergangenheit. Für Pläne nimmst du am/is/are + not.', 'I → ’m not · he, she, it, ein Name → isn’t · you, we, they → aren’t'] });
const NOT_ITEMS = [
  notItem('Ruby and Karam ___ going to listen to Ryan.', 'aren’t', 'Zwei Personen: <b>aren’t</b> going to listen.'),
  notItem('Mr Eaton ___ going to feed the ravens.', 'isn’t', 'Eine Person: <b>isn’t</b> going to feed.'),
  notItem('I ___ going to take the stairs, I’m tired.', '’m not', 'I → <b>I’m not</b> going to take.'),
  notItem('We ___ going to go to Covent Garden today.', 'aren’t', 'we → <b>aren’t</b>.'),
  notItem('Mrs Kwan ___ going to walk today. It’s a wheelchair day.', 'isn’t', 'Eine Person: <b>isn’t</b>.'),
  notItem('You ___ going to fight today!', 'aren’t', 'you → <b>aren’t</b>. So sagt es Mrs Kwan auf S. 39.'),
  notItem('It ___ going to rain tomorrow, so we can go to the park.', 'isn’t', 'it → <b>isn’t</b>.'),
  notItem('The twins ___ going to buy any jewellery.', 'aren’t', 'Zwei Personen: <b>aren’t</b>.'),
];
const negIt = (s, sol, x) => typeIt(sentence(s), sol, x, [NOT_HINT, 'Das Verb nach going to bleibt gleich.'], 'Verneine den Satz. Schreib den ganzen Satz.');
const NEG_ITEMS = [
  negIt('Ryan is going to talk about history.', 'Ryan isn’t going to talk about history.', 'Ryan <b>isn’t</b> going to talk about history.'),
  negIt('We are going to take a cab.', 'We aren’t going to take a cab.', 'We <b>aren’t</b> going to take a cab.'),
  negIt('I am going to eat sweets every day.', 'I’m not going to eat sweets every day.', 'I<b>’m not</b> going to eat sweets every day.'),
  negIt('Lily is going to go out with no plan.', 'Lily isn’t going to go out with no plan.', 'Lily <b>isn’t</b> going to go out with no plan.'),
  negIt('The friends are going to meet at Covent Garden.', 'The friends aren’t going to meet at Covent Garden.', 'The friends <b>aren’t</b> going to meet at Covent Garden.'),
  negIt('Karam is going to top up his Oyster card.', 'Karam isn’t going to top up his Oyster card.', 'Karam <b>isn’t</b> going to top up his Oyster card.'),
];
const askIt = (words, x) => orderIt(words, x, ['Fragen fangen mit Am/Is/Are an, mit Fragewort davor.', 'Fragewort + am/is/are + Subjekt + going to + Verb?']);
const ASK_ITEMS = [
  askIt(['Are', 'you', 'going to', 'play', 'football', 'after school?'], 'Are you going to play football after school?'),
  askIt(['Is', 'Ty', 'going to', 'take', 'a red bus?'], 'Is Ty going to take a red bus?'),
  askIt(['Where', 'are', 'we', 'going to', 'meet', 'them?'], 'Where are we going to meet them? Das Fragewort steht ganz vorne.'),
  askIt(['What', 'are', 'you', 'going to', 'do', 'this weekend?'], 'What are you going to do this weekend?'),
  askIt(['Is', 'your mum', 'going to', 'use', 'her wheelchair?'], 'Is your mum going to use her wheelchair?'),
  askIt(['When', 'is', 'Karam', 'going to', 'visit', 'his grandparents?'], 'When is Karam going to visit his grandparents?'),
];
const shortIt = (q, o, x) => ({ q: sentence(q), o, a: 0, x, hint: ['Die Kurzantwort nimmt das Hilfsverb aus der Frage: Are …? – Yes, I am.', 'Are you …? → I am / I’m not · Is he …? → he is / he isn’t · Are they …? → they are / they aren’t'] });
const SHORT_ITEMS = [
  shortIt('Are you going to meet your friends? – Yes, …', ['I am.', 'I do.', 'I’m going.', 'I is.'], 'Are you …? – Yes, <b>I am</b>.'),
  shortIt('Is Ty going to take the bus? – No, …', ['he isn’t.', 'he doesn’t.', 'he didn’t.', 'he not.'], 'Is Ty …? – No, <b>he isn’t</b>.'),
  shortIt('Are the girls going to go to City Hall? – Yes, …', ['they are.', 'they do.', 'they is.', 'they going.'], 'Are the girls …? – Yes, <b>they are</b>.'),
  shortIt('Are you going to do your homework this evening? – No, …', ['I’m not.', 'I don’t.', 'I amn’t.', 'I didn’t.'], 'Are you …? – No, <b>I’m not</b>.'),
  shortIt('Is it going to rain? – Yes, …', ['it is.', 'it does.', 'it rains.', 'it going.'], 'Is it …? – Yes, <b>it is</b>.'),
  shortIt('Is Mrs Kwan going to walk today? – No, …', ['she isn’t.', 'she doesn’t.', 'she didn’t.', 'she not.'], 'Is Mrs Kwan …? – No, <b>she isn’t</b>.'),
];
const qaIt = (q, sol, x, lead) => typeIt(sentence(q), sol, x, ['Frage: (Fragewort +) am/is/are + Subjekt + going to + Verb?', NOT_HINT], lead);
const QA_ITEMS = [
  qaIt('Dad: (you | do your homework this evening) ?', 'Are you going to do your homework this evening?', 'Are you going to do your homework this evening?', 'Schreib die Frage mit <b>going to</b>.'),
  qaIt('Karam: (I | not do all my homework)', 'I’m not going to do all my homework.', 'I’m not going to do all my homework.', 'Schreib den Satz mit <b>going to</b>.'),
  qaIt('Dad: (you | go to the Cooking Club on Wednesday) ?', 'Are you going to go to the Cooking Club on Wednesday?', 'Are you going to go to the Cooking Club <b>on</b> Wednesday? Bei Wochentagen steht on.', 'Schreib die Frage mit <b>going to</b>.'),
  qaIt('(What | you | do | tonight) ?', 'What are you going to do tonight?', 'What are you going to do tonight?', 'Schreib die Frage mit <b>going to</b>.'),
  qaIt('(Who | you | meet | after school) ?', 'Who are you going to meet after school?', 'Who are you going to meet after school?', 'Schreib die Frage mit <b>going to</b>.'),
  qaIt('(your dad | not make | pizza)', 'Your dad isn’t going to make pizza.', 'Your dad isn’t going to make pizza.', 'Schreib den Satz mit <b>going to</b>.'),
];

// ---------------------------------------------------------------------------
// Which tense? Simple past, present progressive or going to future (workbook ex. 8)
// ---------------------------------------------------------------------------
const TENSE_GROUPS = ['simple past', 'present progressive', 'going to future'];
const SIGNAL_ITEMS = [
  { kind: 'groups', q: 'Zu welcher Zeit passt das Signalwort?', groups: TENSE_GROUPS, items: [['yesterday', 0], ['right now', 1], ['next weekend', 2], ['last Sunday', 0], ['at the moment', 1], ['tomorrow', 2]], x: 'Vergangenheit: yesterday, last …, … ago · Gerade jetzt: now, right now, at the moment, Look! · Plan für später: tomorrow, next …, this evening.', hint: ['Ist es schon vorbei, passiert es gerade oder ist es ein Plan?'] },
  { kind: 'groups', q: 'Zu welcher Zeit passt das Signalwort?', groups: TENSE_GROUPS, items: [['two days ago', 0], ['Look!', 1], ['this evening (Plan)', 2], ['last year', 0], ['now', 1], ['after school (Plan)', 2]], x: '… ago und last … zeigen die Vergangenheit, Look! und now das Jetzt, Pläne für später stehen im going to future.', hint: ['Ist es schon vorbei, passiert es gerade oder ist es ein Plan?'] },
];
const tenseIt = (s, o, x, hint) => ({ q: gap(s), o, a: 0, x, hint: [hint, 'simple past: yesterday, last …, ago · present progressive: now, at the moment · going to: Pläne, tomorrow, next …'] });
const TENSE_ITEMS = [
  tenseIt('We wanted to walk, but it ___ at the moment.', ['is raining', 'rained', 'is going to rain'], 'Signalwort <b>at the moment</b>: present progressive, it’s raining.', 'Achte auf „at the moment“.'),
  tenseIt('I ___ to some British music yesterday.', ['listened', 'am listening', 'am going to listen'], 'Signalwort <b>yesterday</b>: simple past, I listened.', 'Achte auf „yesterday“.'),
  tenseIt('___ there last Sunday?', ['Did you go', 'Are you going', 'Are you going to go'], 'Signalwort <b>last Sunday</b>: Frage im simple past, Did you go?', 'Achte auf „last Sunday“.'),
  tenseIt('Look! Ava and her mum ___ their eyes right now.', ['are rolling', 'rolled', 'are going to roll'], 'Signalwörter <b>Look!</b> und <b>right now</b>: present progressive.', 'Achte auf „right now“.'),
  tenseIt('After our burgers we ___ the bus back home.', ['are going to take', 'took', 'are taking'], 'Ein Plan für gleich: going to future.', 'Ist das schon passiert oder ein Plan?'),
  tenseIt('I like British music, but I ___ listening to American stuff!', ['’m not going to stop', 'didn’t stop', 'am not stopping'], 'Ein Vorsatz für die Zukunft: I’m not going to stop.', 'Ist das ein Plan für die Zukunft?'),
  tenseIt('___ to the States for a visit next year?', ['Are you going to come back', 'Did you come back', 'Are you coming back now'], 'Signalwort <b>next year</b>: Frage nach einem Plan.', 'Achte auf „next year“.'),
  tenseIt('Karam ___ his Oyster card two days ago.', ['lost', 'is losing', 'is going to lose'], 'Signalwort <b>two days ago</b>: simple past, lose – lost.', 'Achte auf „ago“.'),
  tenseIt('Shh! The baby ___ at the moment.', ['is sleeping', 'slept', 'is going to sleep'], 'Signalwort <b>at the moment</b>: present progressive.', 'Achte auf „at the moment“.'),
  tenseIt('Next weekend my parents ___ a car.', ['are going to buy', 'bought', 'buy'], 'Signalwort <b>next weekend</b>: going to future.', 'Achte auf „next weekend“.'),
];
const tTypeIt = (s, sol, x, hint) => typeIt(gap(s), sol, x, [hint, 'Tipp vom Arbeitsheft: Unterstreiche zuerst das Signalwort.'], 'Welche Zeit passt? Schreib die Form in die Lücke.');
const TENSE_TYPE_ITEMS = [
  tTypeIt('Right now I ___ (sit) on a red bus.', ['am sitting', 'I am sitting'], 'right now → present progressive: I’m sitting.', 'right now: Was passiert gerade?'),
  tTypeIt('Yesterday we ___ (visit) the Tower of London.', ['visited', 'we visited'], 'yesterday → simple past: we visited.', 'yesterday: schon vorbei.'),
  tTypeIt('Tomorrow we ___ (go) on the London Eye.', ['are going to go', 'we are going to go'], 'Plan für morgen → we’re going to go.', 'tomorrow: ein Plan.'),
  tTypeIt('Last week Ty ___ (take) his first ride on the Tube.', ['took', 'Ty took'], 'last week → simple past, unregelmäßig: take – took.', 'last week: schon vorbei.'),
  tTypeIt('Look! The guards ___ (march) to the palace.', ['are marching', 'the guards are marching'], 'Look! → present progressive: are marching.', 'Look!: passiert gerade.'),
  tTypeIt('___ (you | come) to my party next Saturday?', ['Are you going to come', 'are you going to come'], 'Frage nach einem Plan: Are you going to come …?', 'next Saturday: ein Plan, und es ist eine Frage.'),
  tTypeIt('I ___ (not use) my phone at the table, it isn’t polite.', ['am not going to use', 'I am not going to use'], 'Ein Vorsatz: I’m not going to use my phone.', 'Ein Plan für gleich, verneint.'),
  tTypeIt('___ (you | go) to the museum last Sunday?', ['Did you go', 'did you go'], 'last Sunday → Frage im simple past: Did you go …?', 'last Sunday: schon vorbei, und es ist eine Frage.'),
];

// ---------------------------------------------------------------------------
// Reading: texts written for this app in the style of the test, with "Who thinks this?"
// ---------------------------------------------------------------------------
const GHOST_TEXT = `<p>One quiet Sunday morning, two men were on the platform of a Tube station in central London. Suddenly they saw an old woman. She ran past them and into the dark tunnel. “Stop! Come back!” the men shouted, but the woman did not stop. The men were afraid for her, because a train could come at any moment. So they called the police.</p>
<p>The trains stopped and the police officers looked for the woman in the tunnel for three hours. But there was nobody there. “It’s like she just disappeared,” one officer said. The two men were sure: “We saw her. We aren’t crazy, and we don’t believe in ghosts!”</p>
<p>People at this station tell an old story. More than a hundred years ago, a thief took a woman’s bag on the platform. She ran after him into the tunnel, and a train hit her. Since then, people sometimes see an old woman in a long dirty dress who runs into the tunnel.</p>
<p>The station is very deep. When the lift is broken, passengers have to walk up more than 150 steps.</p>`;
const GHOST_WHO = ['the two men', 'the police officers', 'the woman in the old story', 'the passengers'];
const READ_GHOST = [
  { kind: 'groups', q: withText('Text: A ghost on the Tube', GHOST_TEXT, 'Who thinks this? Ordne jeden Gedanken einer Person zu.', true), groups: GHOST_WHO, items: [['Why doesn’t she stop? It’s dangerous!', 0], ['Let’s look for her in the tunnel.', 1], ['Give me back my bag, you thief!', 2], ['Oh no, the lift is broken. All these steps!', 3], ['Nobody is going to believe us.', 0], ['There’s nobody here. Where did she go?', 1]], x: 'Die Männer sehen die Frau und rufen, die Polizei sucht im Tunnel, die Frau aus der alten Geschichte läuft dem Dieb nach, und die Fahrgäste müssen die Treppe nehmen.', hint: ['Frag dich bei jedem Gedanken: Wer ist in dem Moment dabei?', 'Wer ruft „Stop!“? Wer sucht im Tunnel? Wem wurde etwas gestohlen?'] },
  { q: withText('Text: A ghost on the Tube', GHOST_TEXT, 'Why did the men call the police?'), o: ['They were afraid that a train could hit the woman.', 'The woman stole their money.', 'They wanted to see a ghost.', 'The lift was broken.'], a: 0, x: '„The men were afraid for her, because a train could come at any moment.“', hint: ['Lies den Satz nach „but the woman did not stop“.'] },
  { q: withText('Text: A ghost on the Tube', GHOST_TEXT, 'What did the police find in the tunnel?'), o: ['nothing and nobody', 'the old woman', 'a bag', 'a thief'], a: 0, x: '„But there was nobody there.“', hint: ['Lies den zweiten Absatz.'] },
  { q: withText('Text: A ghost on the Tube', GHOST_TEXT, 'Why did the woman in the old story run into the tunnel?'), o: ['She ran after a thief.', 'She wanted to catch a train.', 'She was a police officer.', 'She was afraid of the two men.'], a: 0, x: '„A thief took a woman’s bag … She ran after him into the tunnel.“', hint: ['Lies den dritten Absatz.'] },
  { q: withText('Text: A ghost on the Tube', GHOST_TEXT, 'True or false? The two men believe in ghosts.'), o: ['false', 'true'], a: 0, x: 'Sie sagen: „we don’t believe in ghosts!“', hint: ['Was sagen die Männer am Ende des zweiten Absatzes?'] },
];
// Page 39 in our own words: the wheelchair day of Mrs Kwan, Lily and Sophie.
const WHEEL_TEXT = `<p>It’s Sunday, and Mrs Kwan is at home with her daughters Lily and Sophie. In the afternoon they are going to meet Lily’s friends and Mr Eaton. Lily wants to meet them at Covent Garden, because the friends loved it there on Saturday.</p>
<p>Sophie doesn’t agree. Covent Garden is full of tourists, the streets have cobblestones and the Tube station there has no wheelchair access. And today is a wheelchair day for Mum, because her MS isn’t so good at the moment. Lily still wants to go, but Sophie says she’s selfish. Sophie lives with Mum and knows what it’s like with a wheelchair. Lily lives with Dad, and they often go out with no plan.</p>
<p>Mrs Kwan stops the fight. She wants a quiet place outside that isn’t expensive, because money is tight this month. Sophie has an idea: the area at City Hall by the river, with a great view of Tower Bridge and no cobblestones. Mum likes the idea.</p>`;
const WHEEL_WHO = ['Lily', 'Sophie', 'Mrs Kwan'];
const READ_WHEEL = [
  { kind: 'groups', q: withText('Text: A wheelchair day (S. 39)', WHEEL_TEXT, 'Who thinks this? Ordne jeden Gedanken einer Person zu.', true), groups: WHEEL_WHO, items: [['Covent Garden is so colourful, let’s go there again!', 0], ['There are too many cobblestones there for a wheelchair.', 1], ['Girls, please stop fighting.', 2], ['We can help Mum get around, it’s easy!', 0], ['Let’s go to City Hall, there’s a great view of Tower Bridge.', 1], ['We can’t spend much money this month.', 2]], x: 'Lily will nach Covent Garden, Sophie kennt die Probleme mit dem Rollstuhl und hat die Idee mit City Hall, Mrs Kwan beendet den Streit und muss aufs Geld achten.', hint: ['Wer will was? Lily will nach Covent Garden, Sophie ist dagegen, Mum entscheidet.'] },
  { q: withText('Text: A wheelchair day (S. 39)', WHEEL_TEXT, 'What’s Lily’s plan for the day?'), o: ['She wants to meet her friends at Covent Garden.', 'She wants to go shopping with Dad.', 'She wants to stay at home.', 'She wants to go to City Hall.'], a: 0, x: 'Lily will die Freunde in Covent Garden treffen, weil es ihnen dort am Samstag so gut gefallen hat.', hint: ['Lies den ersten Absatz.'] },
  { q: withText('Text: A wheelchair day (S. 39)', WHEEL_TEXT, 'Why doesn’t Sophie agree with Lily’s plan?'), o: ['Covent Garden isn’t good for a wheelchair.', 'Sophie doesn’t like Lily’s friends.', 'Covent Garden is too far away.', 'Sophie wants to go shopping.'], a: 0, x: 'Viele Touristen, Kopfsteinpflaster und keine Rollstuhlrampe an der Tube-Station.', hint: ['Lies den zweiten Absatz: Was ist schwierig mit dem Rollstuhl?'] },
  { q: withText('Text: A wheelchair day (S. 39)', WHEEL_TEXT, 'What do they decide to do in the end?'), o: ['meet the friends at City Hall by the river', 'go to Covent Garden by Tube', 'stay at home and watch TV', 'go to an expensive restaurant'], a: 0, x: 'Sophies Idee: City Hall an der Themse, mit Blick auf Tower Bridge und ohne Kopfsteinpflaster.', hint: ['Lies den letzten Absatz.'] },
  { q: withText('Text: A wheelchair day (S. 39)', WHEEL_TEXT, 'Why is today a wheelchair day for Mrs Kwan?'), o: ['Her MS isn’t so good at the moment.', 'She broke her leg.', 'The Tube is closed.', 'She is very tired from shopping.'], a: 0, x: '„her MS isn’t so good at the moment“', hint: ['Lies den zweiten Absatz.'] },
  { q: withText('Text: A wheelchair day (S. 39)', WHEEL_TEXT, 'Why does Sophie say that Lily is selfish?'), o: ['Lily only thinks about what she wants.', 'Lily never shares her sweets.', 'Lily doesn’t like Covent Garden.', 'Lily wants to stay with Dad.'], a: 0, x: 'Lily will trotzdem nach Covent Garden, obwohl es für Mum mit dem Rollstuhl schwer ist.', hint: ['selfish heißt egoistisch.'] },
];
// Page 37 in our own words: a Saturday in central London.
const SATURDAY_ITEMS = [
  { q: 'Where can you see the statue of Lord Nelson on top of a tall column?', o: ['Trafalgar Square', 'Neal’s Yard', 'Covent Garden', 'Millennium Bridge'], a: 0, x: 'Nelson’s Column steht auf dem Trafalgar Square.', hint: ['Lord Nelson gewann die Schlacht von Trafalgar.'] },
  { q: 'Where are there lots of shops and street artists?', o: ['Covent Garden', 'Trafalgar Square', 'Millennium Bridge', 'City Hall'], a: 0, x: 'In Covent Garden gibt es Läden und Straßenkünstler, dort ist immer etwas los.', hint: ['Dort gibt es einen Markt.'] },
  { q: 'Which place feels like a little village with colourful houses, just around the corner from busy Covent Garden?', o: ['Neal’s Yard', 'Trafalgar Square', 'the Tower of London', 'Buckingham Palace'], a: 0, x: 'Neal’s Yard ist ein kleiner bunter Hof gleich bei Covent Garden.', hint: ['Ein „yard“ ist ein Hof.'] },
  { q: 'From which bridge do you have a nice view of St Paul’s Cathedral?', o: ['Millennium Bridge', 'Tower Bridge', 'Westminster Bridge', 'London Bridge'], a: 0, x: 'Von der Millennium Bridge sieht man die Kuppel von St Paul’s Cathedral.', hint: ['Die Brücke ist nach dem Jahr 2000 benannt.'] },
  { q: 'Where does the Royal Family like to have weddings?', o: ['in St Paul’s Cathedral', 'in Covent Garden', 'on Trafalgar Square', 'in Neal’s Yard'], a: 0, x: 'St Paul’s Cathedral hat viel Geschichte, die Royal Family heiratet gern dort.', hint: ['Eine Hochzeit feiert man oft in einer Kirche.'] },
  { q: 'What is the cheapest way to travel by public transport in London?', o: ['with an Oyster card', 'with a black cab', 'with a guided tour', 'by plane'], a: 0, x: 'Mit der Oyster card, einer Chipkarte, die man mit Guthaben auflädt (top up with credit).', hint: ['Eine Chipkarte, die man auflädt.'] },
  { q: 'What are the three famous forms of transport in London?', o: ['red buses, black cabs and the Tube', 'trams, ferries and bikes', 'white buses, yellow cabs and planes', 'ships, trains and cars'], a: 0, x: 'Rote Busse, schwarze Taxis und die rot-weiß-blauen Tube-Züge.', hint: ['Denk an die Farben Rot und Schwarz.'] },
  { q: 'Why did Lord Nelson become famous?', o: ['He won a battle at Trafalgar.', 'He built Tower Bridge.', 'He was a street artist.', 'He opened the first Tube station.'], a: 0, x: 'Lord Nelson von der Royal Navy gewann die Schlacht bei Trafalgar (Spanien).', hint: ['battle heißt Schlacht.'] },
];
// A new text in the style of the test, about a family day at the Tower.
const TOWER_TEXT = `<p>Last Saturday Ben and his little sister Mia visited the Tower of London with their grandpa. They did a guided tour with a Beefeater, one of the guards of the Tower. He told them scary stories about the prisoners who lived there long ago.</p>
<p>Then they went to see the Crown Jewels. There were so many visitors that they had to wait for 40 minutes. Mia was bored, and Grandpa’s feet hurt. But when they saw the crowns, everybody said: “Wow!”</p>
<p>Outside, Mia wanted to give a raven some of her sandwich. “Stop!” a guard said. “You can’t feed the ravens, they get special food.” Mia was sad, but Ben laughed.</p>
<p>After that, Grandpa wanted to take a cab back to the hotel, but cabs are expensive. So Ben said: “Let’s take the Tube, it’s cheaper. And I want to top up my Oyster card anyway.”</p>`;
const TOWER_WHO = ['Ben', 'Mia', 'Grandpa', 'the guard'];
const READ_TOWER = [
  { kind: 'groups', q: withText('Text: A day at the Tower', TOWER_TEXT, 'Who thinks this? Ordne jeden Gedanken einer Person zu.', true), groups: TOWER_WHO, items: [['This queue is so long and boring.', 1], ['My feet hurt from all this standing.', 2], ['No, the ravens get their own food.', 3], ['The Tube is cheaper than a cab.', 0], ['Why can’t I give it my sandwich?', 1], ['Ha ha, look at Mia’s face!', 0]], x: 'Mia langweilt sich und will den Raben füttern, Opa tun die Füße weh, die Wache verbietet das Füttern und Ben schlägt die Tube vor und lacht.', hint: ['Such zu jedem Gedanken die Stelle im Text, wo das passiert.'] },
  { q: withText('Text: A day at the Tower', TOWER_TEXT, 'Who told the children scary stories?'), o: ['a Beefeater', 'their grandpa', 'a prisoner', 'a cab driver'], a: 0, x: 'Ein Beefeater, eine der Wachen des Towers, macht die Führung.', hint: ['Lies den ersten Absatz.'] },
  { q: withText('Text: A day at the Tower', TOWER_TEXT, 'Why did they have to wait for 40 minutes?'), o: ['There were lots of visitors.', 'The Tower was closed.', 'Grandpa was late.', 'The Crown Jewels were not there.'], a: 0, x: '„There were so many visitors that they had to wait.“', hint: ['Lies den zweiten Absatz.'] },
  { q: withText('Text: A day at the Tower', TOWER_TEXT, 'How did they get back to the hotel?'), o: ['by Tube', 'by cab', 'by bus', 'on foot'], a: 0, x: 'Ben schlägt die Tube vor, weil sie billiger ist als ein Taxi.', hint: ['Lies den letzten Absatz.'] },
  { q: withText('Text: A day at the Tower', TOWER_TEXT, 'True or false? Mia fed the ravens.'), o: ['false', 'true'], a: 0, x: 'Die Wache sagt „Stop!“, Mia darf die Raben nicht füttern.', hint: ['Lies den dritten Absatz.'] },
];

// ---------------------------------------------------------------------------
// Sights of London: the worksheet "Famous Sights in London" and pp. 37-38
// ---------------------------------------------------------------------------
const SIGHTS = ['Buckingham Palace', 'the London Eye', 'Big Ben', 'the Tower of London', 'Covent Garden'];
const sightIt = (q, a, x, hint) => ({ q, o: SIGHTS, a: SIGHTS.indexOf(a), x, hint: [hint] });
const SIGHT_ITEMS = [
  sightIt('Where can you watch the Changing of the Guard?', 'Buckingham Palace', 'Vor Buckingham Palace, dem Zuhause des Königs. Die Wachen tragen rote Jacken und hohe schwarze Mützen.', 'Wo wohnt der König?'),
  sightIt('Which sight is a big Ferris wheel next to the River Thames?', 'the London Eye', 'Das London Eye ist ein Riesenrad, etwa 135 Meter hoch, mit Glaskabinen.', 'Ferris wheel heißt Riesenrad.'),
  sightIt('Which sight is a famous bell inside the Elizabeth Tower?', 'Big Ben', 'Big Ben ist eigentlich die Glocke, viele nennen aber den ganzen Turm so.', 'bell heißt Glocke.'),
  sightIt('Where can you see the Crown Jewels?', 'the Tower of London', 'Im Tower of London, einer über 900 Jahre alten Burg.', 'Eine alte Burg, die auch ein Gefängnis war.'),
  sightIt('Which place is a lively area with a market and street performers?', 'Covent Garden', 'Covent Garden: Markt, kleine Läden, Cafés und Straßenkünstler.', 'Dort gibt es eine alte Markthalle.'),
  sightIt('Which sight was a palace, a fortress and a prison?', 'the Tower of London', 'Der Tower war Palast, Festung und Gefängnis.', 'prison heißt Gefängnis.'),
  sightIt('From which sight can you see Big Ben and the Houses of Parliament from above?', 'the London Eye', 'Vom London Eye hat man einen tollen Blick über die Stadt. Eine Fahrt dauert etwa 30 Minuten.', 'Du musst ganz nach oben.'),
  sightIt('Which sight is a symbol of London and looks beautiful at night?', 'Big Ben', 'Big Ben ist ein Symbol für London.', 'Ein Turm mit einer großen Uhr.'),
  sightIt('Where can you buy souvenirs and meet friends in a colourful place?', 'Covent Garden', 'In Covent Garden ist immer etwas los.', 'Dort gibt es viele kleine Läden.'),
  sightIt('Where does the British King live in London?', 'Buckingham Palace', 'Buckingham Palace ist der offizielle Wohnsitz des Königs, nahe dem St James’s Park.', 'palace heißt Palast.'),
];
const notesIt = (sight, o, right, x) => ({ kind: 'multi', q: `Welche Notizen passen zu <b>${sight}</b>?`, o, right, x, hint: ['Denk an die Tabelle „Take key notes!“ auf dem Arbeitsblatt.'] });
const NOTES_ITEMS = [
  notesIt('the London Eye', ['big Ferris wheel', 'about 135 metres high', 'glass pods', 'Crown Jewels', 'Changing of the Guard'], [0, 1, 2], 'Kronjuwelen gibt es im Tower, die Wachablösung am Buckingham Palace.'),
  notesIt('the Tower of London', ['old castle, more than 900 years old', 'was also a prison', 'scary stories', 'Ferris wheel', 'street performers'], [0, 1, 2], 'Riesenrad: London Eye, Straßenkünstler: Covent Garden.'),
  notesIt('Big Ben', ['famous bell in the Elizabeth Tower', 'next to the Houses of Parliament', 'listen to the bell', 'buy souvenirs at the market', 'home of the King'], [0, 1, 2], 'Markt: Covent Garden, Zuhause des Königs: Buckingham Palace.'),
  notesIt('Covent Garden', ['lively area', 'market and small shops', 'watch street artists', 'glass pods', 'the King lives there'], [0, 1, 2], 'Glaskabinen hat das London Eye, der König wohnt im Buckingham Palace.'),
  notesIt('Buckingham Palace', ['official home of the King', 'Changing of the Guard', 'sometimes open to visitors', 'Ferris wheel', 'old prison'], [0, 1, 2], 'Riesenrad: London Eye, altes Gefängnis: Tower.'),
];
const spellIt = (q, o, x) => ({ q, o, a: 0, x, hint: ['Sprich das Wort langsam und denk an das Arbeitsblatt.'] });
const SPELL_ITEMS = [
  spellIt('Welches Wort ist richtig geschrieben? (aufregend)', ['exciting', 'exiting', 'eciting', 'exsiting'], '<b>exciting</b> mit xc.'),
  spellIt('Welches Wort ist richtig geschrieben? (bunt)', ['colourful', 'colerful', 'colorfull', 'coulourful'], '<b>colourful</b>, britisch mit ou.'),
  spellIt('Welches Wort ist richtig geschrieben? (Andenken)', ['souvenir', 'sovenir', 'souvenier', 'suvenir'], '<b>souvenir</b>, wie im Französischen.'),
  spellIt('Welches Wort ist richtig geschrieben? (Parlament)', ['Parliament', 'Parlament', 'Parliment', 'Parlement'], '<b>Parliament</b> mit ia.'),
  spellIt('Welches Wort ist richtig geschrieben? (Symbol)', ['symbol', 'simple', 'simbol', 'symbole'], '<b>symbol</b> mit y. simple heißt einfach.'),
  spellIt('Welches Wort ist richtig geschrieben? (in, drinnen)', ['inside', 'insigt', 'insaid', 'inseid'], '<b>inside</b>'),
  spellIt('Was ist richtig?', ['a great view of London', 'a great view about London', 'a great view from London', 'a great view on London'], 'Man sagt a view <b>of</b> London.'),
  spellIt('Wie schreibt man Meter britisch?', ['metres', 'meters', 'metters', 'metrs'], 'Britisch <b>metres</b>, amerikanisch meters.'),
];

// ---------------------------------------------------------------------------
// Writing: "A special place", notes to four questions, then the text
// ---------------------------------------------------------------------------
const NOTE_QS = ['What is it?', 'Why do you like it?', 'What can you do there?', 'Why do people like it?'];
const NOTE_GROUP_ITEMS = [
  { kind: 'groups', q: 'Zu welcher der vier Fragen passt der Satz?', groups: NOTE_QS, items: [['The Christmas market is a big market in the old town.', 0], ['I like it because it smells of biscuits and hot chocolate.', 1], ['You can buy presents and eat sausages there.', 2], ['Many people like it because they can meet their friends there.', 3]], x: 'Jede der vier Fragen bekommt im Text mindestens einen Satz.', hint: ['It is … → What is it? · I like … → Why do you like it? · You can … → What can you do there? · Many people … → Why do people like it?'] },
  { kind: 'groups', q: 'Zu welcher der vier Fragen passt der Satz?', groups: NOTE_QS, items: [['The Nettebad is a big swimming pool in Osnabrück.', 0], ['You can go down the water slides.', 2], ['I love it because I can swim with my friends.', 1], ['Families like it because there is something for everybody.', 3]], x: 'Jede der vier Fragen bekommt im Text mindestens einen Satz.', hint: ['It is … → What is it? · I like … → Why do you like it? · You can … → What can you do there? · Many people … → Why do people like it?'] },
  { kind: 'groups', q: 'Zu welcher der vier Fragen passt der Satz?', groups: NOTE_QS, items: [['The stadium is the home of the town’s football team.', 0], ['You can watch football matches there.', 2], ['Many fans like it because the atmosphere is great.', 3], ['I like it because I love football.', 1]], x: 'Jede der vier Fragen bekommt im Text mindestens einen Satz.', hint: ['It is … → What is it? · I like … → Why do you like it? · You can … → What can you do there? · Many people … → Why do people like it?'] },
];
const wordOrderIt = (words, x) => orderIt(words, x, ['Englisch: Subjekt + Verb + Rest. Das Subjekt kommt vor das Verb.', 'Wer tut etwas? Damit fängt der Satz an.']);
const WORD_ORDER_ITEMS = [
  wordOrderIt(['My favourite team', 'plays', 'there.'], 'Subjekt (my favourite team) + Verb (plays). Nicht: „There play my favourite team.“'),
  wordOrderIt(['The team', 'plays', 'its matches', 'in this stadium.'], 'Im Englischen steht das Subjekt vorne, anders als im Deutschen „In diesem Stadion spielt …“.'),
  wordOrderIt(['You', 'can', 'watch', 'football matches', 'there.'], 'You can + Grundform: You can watch football matches there.'),
  wordOrderIt(['Many people', 'like', 'this place', 'because', 'it is fun.'], 'Subjekt + Verb + Objekt, dann because + Grund.'),
  wordOrderIt(['In winter', 'there is', 'an ice rink', 'in the city centre.'], 'there is = es gibt. Zeitangaben können vorne stehen, das Subjekt bleibt vor dem Verb.'),
];
const fixIt = (q, o, x, hint) => ({ q, o, a: 0, x, hint: [hint] });
const FIX_ITEMS = [
  fixIt('Welcher Satz ist richtig?', ['VfL Osnabrück plays its matches there.', 'VfL Osnabrück play’s his matches there.', 'VfL Osnabrück plays his matches there.', 'There play VfL Osnabrück its matches.'], 'Ein Verein ist ein Ding: <b>its</b>. he/she/it + Verb mit -s, ohne Apostroph: <b>plays</b>.', 'Für Dinge und Vereine nimmst du its, nicht his.'),
  fixIt('Was macht man im Stadion?', ['You can watch a football match.', 'You can match a football match.', 'You can look a football match.', 'You can see at a football match.'], 'Ein Spiel anschauen heißt <b>watch</b> a match.', 'match ist das Spiel. Gesucht ist das Verb für „anschauen“.'),
  fixIt('Welcher Satz ist richtig?', ['There are about 16,000 places for fans.', 'In this stadium are about 16,000 places for fans.', 'There is about 16,000 places for fans.', 'It give about 16,000 places for fans.'], '„Es gibt“ heißt <b>there is</b> (eins) oder <b>there are</b> (mehrere).', 'Wie sagt man „es gibt“ auf Englisch?'),
  fixIt('Welcher Satz ist richtig?', ['I like it because I love football.', 'I like it because I football love.', 'I like it because love I football.', 'I like it why I love football.'], 'Auch nach because gilt: Subjekt + Verb + Rest.', 'Nach because bleibt die Reihenfolge Subjekt + Verb.'),
  fixIt('Welcher Satz ist richtig?', ['People can support their favourite team.', 'He can support his favourite team.', 'People can support his favourite team.', 'People can supports their favourite team.'], 'people ist Plural: <b>their</b> favourite team. Nach can kommt die Grundform.', 'Wem gehört das Team, wenn es um people geht?'),
  fixIt('Welcher Satz ist richtig?', ['The Christmas market is in the old town.', 'The Christmas market are in the old town.', 'The Christmas market is in the old city town.', 'The Christmas market in the old town is.'], 'Eine Sache: <b>is</b>, und das Verb steht nach dem Subjekt.', 'Eine Sache: is oder are?'),
];
const MODEL_CLOZE = [
  { kind: 'cloze', q: 'Baue den Text mit den Satzanfängen. Ein Kärtchen bleibt übrig.', s: '___ the Christmas market in Osnabrück. It is in the old town. ___ it smells of hot chocolate and biscuits. ___ buy presents and go on a carousel. ___ they can meet their friends there.', answers: ['My special place is', 'I like it because', 'You can', 'Many people like it because'], o: ['My special place is', 'I like it because', 'You can', 'Many people like it because', 'There play'], x: 'Mit diesen vier Satzanfängen beantwortest du die vier Fragen der Aufgabe.', hint: ['What is it? → My special place is … · Why do you like it? → I like it because …', 'What can you do there? → You can … · Why do people like it? → Many people like it because …'] },
  { kind: 'cloze', q: 'Baue den Text mit den Satzanfängen. Ein Kärtchen bleibt übrig.', s: '___ a big swimming pool in Osnabrück. ___ go down the long water slides. ___ I can have fun with my friends there. ___ there is something for everybody.', answers: ['The Nettebad is', 'You can', 'I love it because', 'Families like it because'], o: ['The Nettebad is', 'You can', 'I love it because', 'Families like it because', 'His is'], x: 'Mit diesen vier Satzanfängen beantwortest du die vier Fragen der Aufgabe.', hint: ['What is it? → … is … · What can you do there? → You can …', 'Why do you like it? → I love it because … · Why do people like it? → … like it because …'] },
];
// Writing tasks: notes first, then the text. Checked with the four questions of the task.
const PLACE_POINTS = ['What is it? Ich sage, was für ein Ort das ist.', 'Why do you like it? Ich gebe einen Grund mit because.', 'What can you do there? Mindestens ein Satz mit You can …', 'Why do people like this place? Ein Satz mit Many people like it because …', 'Jeder Satz: Subjekt + Verb + Rest (nicht „There play my team“).', 'its für Dinge, plays ohne Apostroph, watch a match.', 'Mindestens sechs Sätze.'];
const placeTask = (place, m) => ({
  q: `<b>Writing: A special place</b><br>Write about <b>${place}</b>. Write about what it is and why you like it, what you can do there and why other people like this place. Make your text interesting.<p class="muted">Schreib auf Englisch, am besten erst kurze Notizen zu den vier Fragen.</p>`,
  m, points: PLACE_POINTS, pts: 10,
});
const PLACE_TASKS = [
  placeTask('the Christmas market', 'My special place is the Christmas market in Osnabrück. It is a big market in the old town, near the town hall, and it is open every year in December. I like it because it smells of hot chocolate and biscuits and there are lots of lights. You can buy presents, eat sausages or sweets and go on a carousel. In the evening you can also listen to music. Many people like this place because they can meet their friends and family there. It is the best place to feel happy before Christmas!'),
  placeTask('the Nettebad', 'My special place is the Nettebad. It is a big swimming pool in Osnabrück with lots of water slides. I like it because I love swimming and the slides are really fast. You can swim, jump into the water and go down the slides with your friends. Many people like this place because there is something for everybody: Kids love the slides, and parents can relax. I am going to go there again next weekend!'),
  placeTask('the football stadium', 'My special place is the football stadium in Osnabrück. It is the home of the town’s football team, and about 16,000 fans can watch a match there. I like it because I love football and my favourite team plays there. You can watch exciting football matches, sing with the fans and eat a sausage at half-time. Many people like this place because they can support their favourite team together. The atmosphere is great, especially when the team wins!'),
  placeTask('the ice rink', 'My special place is the ice rink in Osnabrück. It is a big place with ice where you can skate in winter. I like it because skating is fast and a lot of fun. You can skate with your friends and listen to music while you skate. Many people like this place because it is a great thing to do on a cold day. After skating you can drink a hot chocolate.'),
  placeTask('the city centre', 'My special place is the city centre of Osnabrück. It is the old part of the town with the town hall, a big church and lots of shops. I like it because there is always something to see. You can go shopping, eat ice cream or visit the old town hall, where people made peace in 1648. Many people like this place because the old buildings are beautiful and there are nice cafés. On Saturdays there is also a market.'),
];
const SIGHT_TASKS = [
  { q: '<b>Writing: A sight in London</b><br>Choose one sight in London and write about it: What is it? Why do you like it? What can you do there? Why do people like it?<p class="muted">Nimm deine Notizen aus der Tabelle „Take key notes!“ zu Hilfe.</p>', m: 'The London Eye is a very big Ferris wheel next to the River Thames. It is about 135 metres high and has large glass pods. I like it because you can see many famous places from the top. You can enjoy a wonderful view of the city, and you can see Big Ben and the Houses of Parliament. One ride takes about 30 minutes. Many people like the London Eye because it is exciting and it is a great place to take photos.', points: PLACE_POINTS, pts: 10 },
];
const NOTES_TASKS = [
  { q: '<b>Notizen machen</b><br>Choose a place in Osnabrück you like. Write short notes (no full sentences) to the four questions: What is it? Why do you like it? What can you do there? Why do people like it?', m: 'Christmas market: big market in the old town, near the town hall · I like: lights, smell of hot chocolate and biscuits · can: buy presents, eat sausages, go on the carousel · people like: meet friends and family, Christmas feeling', points: ['Notiz zu What is it?', 'Notiz zu Why do you like it?', 'Notiz zu What can you do there?', 'Notiz zu Why do people like it?', 'Nur Stichworte, keine ganzen Sätze.'], pts: 4 },
];
// Workbook ex. 7: a message about plans with going to.
const PLAN_TASKS = [
  { q: '<b>Writing: I’m going to change</b><br>Write a message to a friend about your plans for next month. Write what you are going to do and what you aren’t going to do. Ask your friend about his or her plans too.<p class="muted">Ideen: get up early, eat more salad, tidy up my bedroom, read a book every week, join a club · not have sweets every day, not fight with my sister, not worry a lot</p>', m: 'Hi Tom, what do you think of my plan for next month? I’m going to get up early every day, and I’m going to read a book every week. I’m also going to tidy up my bedroom. I’m not going to have sweets every day, and I’m not going to fight with my sister. What about you? What are you going to do? Are you going to join the football club?', points: ['Mindestens zwei Sätze mit I’m going to …', 'Mindestens zwei Sätze mit I’m not going to …', 'Mindestens eine Frage mit Are you going to …? oder What are you going to …?', 'Kein didn’t bei going to.'], pts: 6 },
];

// ---------------------------------------------------------------------------
// Worlds in four parts. Learn cards are short summaries to read up on ("Nachlesen" and
// Spickzettel), outside the star logic. Progress is stored per world id and level position,
// so once the app is live, never reorder or remove levels; new ones go at the end.
// ---------------------------------------------------------------------------
const vocabLevels = words => [
  { type: 'emc', title: 'Was heißt das?', words, n: 10 },
  { type: 'ematch', title: 'Paare finden', words, prompt: 'Verbinde jedes englische Wort mit seiner Bedeutung.' },
  { type: 'gap', title: 'Lückensätze', words, n: 10 },
  { type: 'dtype', title: 'Deutsch → Englisch', words, n: 12 },
  { type: 'spell', title: 'Richtig geschrieben?', words, n: 10 },
];
const WHEELCHAIR_CLOZE = [
  { kind: 'cloze', q: 'Mit dem Rollstuhl durch London: Setze die Wörter ein. Ein Kärtchen bleibt übrig.', s: 'Big modern ___ in London are usually no problem, because they have ___. Older buildings often have only ___. With ___, it is easier: London buses have a ___, and the bus ___ can help. Before I go out, I check on the website: Is there easy ___ for a wheelchair?', answers: ['buildings', 'lifts', 'stairs', 'public transport', 'ramp', 'driver', 'access'], o: ['buildings', 'lifts', 'stairs', 'public transport', 'ramp', 'driver', 'access', 'passengers'], x: 'Moderne Gebäude haben Aufzüge (lifts), alte oft nur Treppen (stairs). Busse haben eine Rampe, und der Fahrer hilft. Vorher prüfen: Gibt es Zugang (access)?', hint: ['Lies erst den ganzen Text, dann setz die leichten Wörter zuerst ein.', 'Es geht um einen Rollstuhl in der Stadt: Wie kommt man in ein Gebäude hinein und nach oben?'] },
];
const wordsCard = (h, words, p) => ({ h, p, words });

const TOPICS = [
  {
    id: 'checkin', part: 'Vokabeln: S. 225–227', img: 'img/vocab.webp', title: 'Vokabeln Check-in', sub: 'Die 22 Wörter von statue bis credit, S. 225–226', art: 'bus', badge: 'London Tourist',
    learn: [
      wordsCard('Check-in, Teil 1', CHECKIN.slice(0, 11), 'Sehenswürdigkeiten und Geschichte. Mit dem Lautsprecher hörst du, wie man ein Wort ausspricht.'),
      wordsCard('Check-in, Teil 2', CHECKIN.slice(11), 'Unterwegs in London: Haltestellen, Verkehrsmittel und die Oyster card.'),
    ],
    levels: vocabLevels(CHECKIN),
  },
  {
    id: 'station1', part: 'Vokabeln: S. 225–227', img: 'img/access.webp', title: 'Vokabeln Station 1', sub: 'Die 23 Wörter von cobblestone bis detail, S. 226–227', art: 'wheel', badge: 'City Explorer',
    learn: [
      wordsCard('Station 1, Teil 1', STATION1.slice(0, 11), 'Wörter aus dem Text auf S. 39: ein Rollstuhltag mit Mrs Kwan, Lily und Sophie.'),
      wordsCard('Station 1, Teil 2', STATION1.slice(11), 'Wörter aus dem Text auf S. 40: Mit dem Rollstuhl durch die Stadt.'),
      { h: 'Stolperfallen', bullets: ['<b>to fight</b> ist unregelmäßig: fight – <b>fought</b>.', '<b>stairs</b> steht immer im Plural, auf Deutsch heißt es die Treppe.', '<b>still</b> heißt hier trotzdem, sonst auch noch immer.', '<b>to agree with</b> sb: I agree with you.', '<b>access</b> und <b>public transport</b> haben keinen Plural.'] },
    ],
    levels: [...vocabLevels(STATION1), { type: 'mix', title: 'Lückentext: Im Rollstuhl', items: WHEELCHAIR_CLOZE }],
  },
  {
    id: 'wordbox', part: 'Vokabeln: S. 225–227', img: 'img/box.webp', title: 'Wortkasten Transport and tourism', sub: 'Die Textbox auf S. 227: Menschen, Orte, Aktivitäten, Sehenswürdigkeiten und Verkehrsmittel', art: 'tube', badge: 'Tour Guide',
    learn: BOX_GROUPS.map((g, i) => wordsCard(`${g} – ${BOX_DE[i]}`, BOX.filter(id => WORD[id].box === i))),
    levels: [
      { type: 'mix', title: 'Was gehört wohin?', items: [0, 1, 2].map(k => ({ kind: 'groups', q: 'Zu welcher Gruppe im Wortkasten gehört das Wort?', groups: BOX_GROUPS, items: BOX.filter((_, i) => i % 3 === k).slice(0, 7).map(id => [WORD[id].en, WORD[id].box]), x: BOX_GROUPS.map((g, i) => `<b>${g}</b>: ${BOX.filter(id => WORD[id].box === i).map(id => WORD[id].en).join(', ')}`).join('<br>'), hint: ['people: Menschen · service places: Orte mit Auskunft · activities: was man tut · sights: was man ansieht · transport: womit man fährt'] })) },
      { type: 'emc', title: 'Was heißt das?', words: BOX, n: 10 },
      { type: 'ematch', title: 'Paare finden', words: BOX, prompt: 'Verbinde jedes englische Wort mit seiner Bedeutung.' },
      { type: 'dtype', title: 'Deutsch → Englisch', words: BOX, n: 12 },
    ],
  },
  {
    id: 'goingto', part: 'Grammatik: going to future', img: 'img/goingto.webp', title: 'going to: Pläne für die Zukunft', sub: 'am, is, are + going to + Grundform, wie im Lückentext der Übungsarbeit', art: 'arrow', badge: 'Planer',
    learn: [
      { h: 'So baust du going to', p: 'Mit <b>going to</b> sprichst du über Pläne für die Zukunft. Du brauchst immer drei Bausteine:', steps: ['<b>am, is</b> oder <b>are</b>, passend zum Subjekt', '<b>going to</b>', 'das Verb in der <b>Grundform</b> (visit, nicht visits)'] },
      { h: 'am, is oder are?', bullets: ['<b>I am</b> (I’m) going to take photos.', '<b>he, she, it</b> und ein Name: Ryan <b>is</b> (Ryan’s) going to tell Ty about London.', '<b>you, we, they</b> und zwei Namen: Ruby and Karam <b>are</b> going to meet us.'] },
      { h: 'Deine Stolperfallen', bullets: ['Nicht vergessen: <b>is</b>! Falsch: „He going to show …“, richtig: He <b>is</b> going to show …', 'Nach going to kein -s: going to <b>visit</b>.', 'Im Lückentext erst das Subjekt suchen, dann am/is/are wählen.'] },
    ],
    levels: [
      { type: 'mix', title: 'am, is oder are?', items: BE_ITEMS },
      { type: 'mix', title: 'Richtig oder falsch?', items: CHECK_ITEMS },
      { type: 'mix', title: 'Lücken mit Verbkasten', items: GAP_ITEMS },
      { type: 'mix', title: 'Ganze Sätze bauen', items: BUILD_ITEMS },
      { type: 'mix', title: 'Satz-Puzzle', items: ORDER_ITEMS },
      { type: 'mix', title: 'Lückentext wie in der Arbeit', items: CLOZE_ITEMS },
    ],
  },
  {
    id: 'negative', part: 'Grammatik: going to future', img: 'img/negative.webp', title: 'Verneinung und Fragen', sub: 'isn’t, aren’t, ’m not, Fragen mit Are you going to …? und Kurzantworten', art: 'no', badge: 'Fragensteller',
    learn: [
      { h: 'Verneinung', p: 'Verneint wird mit <b>not</b> nach am, is, are, nie mit didn’t.', bullets: ['I<b>’m not</b> going to fight.', 'Mr Eaton <b>isn’t</b> going to feed the ravens.', 'Ruby and Karam <b>aren’t</b> going to listen.'] },
      { h: 'Fragen', p: 'In der Frage tauschen Subjekt und am/is/are die Plätze:', bullets: ['<b>Are you</b> going to play football?', '<b>Is Ty</b> going to take the bus?', 'Mit Fragewort davor: <b>Where are we</b> going to meet them?'] },
      { h: 'Kurzantworten', bullets: ['Are you …? – Yes, I <b>am</b>. / No, I<b>’m not</b>.', 'Is he/she …? – Yes, he <b>is</b>. / No, she <b>isn’t</b>.', 'Are they …? – Yes, they <b>are</b>. / No, they <b>aren’t</b>.'] },
    ],
    levels: [
      { type: 'mix', title: 'isn’t, aren’t oder ’m not?', items: NOT_ITEMS },
      { type: 'mix', title: 'Sätze verneinen', items: NEG_ITEMS },
      { type: 'mix', title: 'Fragen bauen', items: ASK_ITEMS },
      { type: 'mix', title: 'Kurzantworten', items: SHORT_ITEMS },
      { type: 'mix', title: 'Fragen und Antworten schreiben', items: QA_ITEMS },
      { type: 'write', title: 'Writing: I’m going to change', items: PLAN_TASKS },
    ],
  },
  {
    id: 'tenses', part: 'Grammatik: going to future', img: 'img/tenses.webp', title: 'Welche Zeit passt?', sub: 'simple past, present progressive oder going to: Signalwörter wie im Arbeitsheft S. 22', art: 'clock', badge: 'Zeitreisender',
    learn: [
      { h: 'Drei Zeiten, drei Signale', bullets: ['<b>simple past</b> (I walked, I went): yesterday, last week, two days ago', '<b>present progressive</b> (I’m walking): now, right now, at the moment, Look!', '<b>going to future</b> (I’m going to walk): Pläne und Vorsätze, tomorrow, next weekend, after this'] },
      { h: 'Fragen in den drei Zeiten', bullets: ['simple past: <b>Did</b> you <b>go</b> there last Sunday? (nicht „Did you went“)', 'present progressive: <b>Are</b> you <b>sitting</b> on the bus right now?', 'going to: <b>Are</b> you <b>going to come</b> back next year?'] },
    ],
    levels: [
      { type: 'mix', title: 'Signalwörter sortieren', items: SIGNAL_ITEMS },
      { type: 'mix', title: 'Welche Form passt?', items: TENSE_ITEMS },
      { type: 'mix', title: 'Formen schreiben', items: TENSE_TYPE_ITEMS },
    ],
  },
  {
    id: 'reading', part: 'Reading und London', img: 'img/reading.webp', title: 'Reading: Who thinks this?', sub: 'Gedanken den Personen zuordnen, wie in der Übungsarbeit, und die Texte S. 37 und 39', art: 'ghost', badge: 'Leseprofi',
    learn: [
      { h: 'So gehst du vor', steps: ['Lies den Text einmal ganz.', 'Lies einen Gedanken und frag dich: Wer ist in diesem Moment dabei?', 'Such die Stelle im Text und prüfe: Passt das zu dieser Person?', 'Personen können mehrmals vorkommen.'] },
      { h: 'S. 37: Ein Samstag in London', bullets: ['<b>Trafalgar Square</b>: die Statue von Lord Nelson oben auf einer Säule', '<b>Covent Garden</b>: Läden und Straßenkünstler', '<b>Neal’s Yard</b>: wie ein kleines Dorf, gleich um die Ecke', '<b>Millennium Bridge</b>: Blick auf St Paul’s Cathedral, wo die Royal Family gern heiratet'] },
      { h: 'S. 39: Ein Rollstuhltag', bullets: ['<b>Lily</b> will die Freunde in Covent Garden treffen.', '<b>Sophie</b> ist dagegen: viele Touristen, Kopfsteinpflaster, kein Rollstuhlzugang an der Tube-Station. Sie nennt Lily selfish.', '<b>Mrs Kwan</b> hat MS und braucht heute den Rollstuhl. Sie beendet den Streit, und das Geld ist knapp.', 'Am Ende: Treffen bei <b>City Hall</b> an der Themse, mit Blick auf Tower Bridge.'] },
    ],
    levels: [
      { type: 'mix', title: 'Text: A ghost on the Tube', items: READ_GHOST, ordered: true },
      { type: 'mix', title: 'Text: A wheelchair day (S. 39)', items: READ_WHEEL, ordered: true },
      { type: 'mix', title: 'Ein Samstag in London (S. 37)', items: SATURDAY_ITEMS },
      { type: 'mix', title: 'Neuer Text: A day at the Tower', items: READ_TOWER, ordered: true },
    ],
  },
  {
    id: 'sights', part: 'Reading und London', img: 'img/sights.webp', title: 'Famous sights in London', sub: 'Buckingham Palace, London Eye, Big Ben, Tower und Covent Garden', art: 'ben', badge: 'Beefeater',
    learn: [
      { h: 'Fünf Sehenswürdigkeiten', bullets: ['<b>Buckingham Palace</b>: Zuhause des Königs, Wachablösung (Changing of the Guard) mit roten Jacken und hohen schwarzen Mützen', '<b>The London Eye</b>: Riesenrad an der Themse, etwa 135 Meter hoch, Glaskabinen, Fahrt etwa 30 Minuten', '<b>Big Ben</b>: die Glocke im Elizabeth Tower neben den Houses of Parliament, ein Symbol für London', '<b>The Tower of London</b>: über 900 Jahre alte Burg, Palast, Festung und Gefängnis, die Kronjuwelen', '<b>Covent Garden</b>: lebhaftes Viertel mit Markt, kleinen Läden und Straßenkünstlern'] },
      { h: 'Unterwegs in London (S. 38)', bullets: ['Berühmt: rote Busse, schwarze Taxis (black cabs) und die Tube.', 'Am billigsten fährt man mit der <b>Oyster card</b>, einer Chipkarte, die man mit Guthaben auflädt.'] },
      { h: 'Richtig schreiben', bullets: ['exciting, colourful, souvenir, inside', 'Parliament, symbol, metres', 'a view <b>of</b> London'] },
    ],
    levels: [
      { type: 'mix', title: 'Wo ist das?', items: SIGHT_ITEMS },
      { type: 'mix', title: 'Key notes', items: NOTES_ITEMS },
      { type: 'mix', title: 'Richtig geschrieben?', items: SPELL_ITEMS },
    ],
  },
  {
    id: 'writing', part: 'Writing', img: 'img/writing.webp', title: 'Writing: A special place', sub: 'Ein besonderer Ort in Osnabrück: vier Fragen, gute Satzanfänge, richtige Wortstellung', art: 'pen', badge: 'Writer',
    learn: [
      { h: 'Vier Fragen, vier Teile', p: 'Die Aufgabe hat vier Fragen. Beantworte jede mit mindestens einem Satz, sonst fehlen Punkte.', bullets: ['What is it? → <b>My special place is …</b> It is …', 'Why do you like it? → <b>I like it because …</b>', 'What can you do there? → <b>You can …</b>', 'Why do people like this place? → <b>Many people like it because …</b>'] },
      { h: 'Wortstellung', p: 'Im Englischen steht das Subjekt fast immer vor dem Verb, auch wenn der Satz mit einer Ortsangabe anfängt.', bullets: ['Richtig: My favourite team <b>plays</b> there.', 'Falsch: There play my favourite team.', '„Es gibt“ heißt <b>there is</b> / <b>there are</b>.'] },
      { h: 'Kleine Wörter, große Wirkung', bullets: ['Für Dinge und Vereine <b>its</b>, nicht his: The team plays its matches there.', 'he/she/it + <b>-s</b> ohne Apostroph: plays, nicht play’s.', 'Ein Spiel anschauen: <b>watch</b> a match.', 'Erst Notizen, dann den Text. Am Ende die vier Fragen abhaken.'] },
    ],
    levels: [
      { type: 'mix', title: 'Welche Frage beantwortet der Satz?', items: NOTE_GROUP_ITEMS },
      { type: 'mix', title: 'Wortstellung', items: WORD_ORDER_ITEMS },
      { type: 'mix', title: 'Welcher Satz ist richtig?', items: FIX_ITEMS },
      { type: 'mix', title: 'Satzanfänge', items: MODEL_CLOZE },
      { type: 'write', title: 'Text: Das Stadion', items: [PLACE_TASKS[2]] },
      { type: 'write', title: 'Text: Der Weihnachtsmarkt', items: [PLACE_TASKS[0]] },
      { type: 'write', title: 'Text: A sight in London', items: SIGHT_TASKS },
    ],
  },
];
