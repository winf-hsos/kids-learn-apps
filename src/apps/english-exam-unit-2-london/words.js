// The vocabulary of the class test in textbook order: Check-in (pp. 225-226), Station 1
// (pp. 226-227) and the word box "Transport and tourism" (p. 227).
// en: English as in the book; de: German meanings as in the book (each one counts);
// g: article for nouns; alsoEn / alsoDe: extra accepted answers; traps: wrong answers with a hint;
// ex: our own example sentence (not the book's) with ___ for the gap, gap: the word as it fits there;
// past: [base, simple past]; spell: common misspellings; note: shown after answering;
// box: group in the word box (0 people, 1 service places, 2 activities, 3 sights, 4 transport).

const WORDS = [
  // Check-in, pp. 225-226
  { id: 'statue', en: 'statue', de: ['Statue', 'Standbild'], g: 'die', ex: 'There is a ___ of Lord Nelson on top of a very tall column.', gap: 'statue', spell: ['statu', 'stature'], box: 3 },
  { id: 'top', en: 'top', de: ['Spitze', 'oberer Teil', 'oberes Ende'], ex: 'From the ___ of the tower you can see the whole city.', gap: 'top', note: 'on top of: oben auf' },
  { id: 'column', en: 'column', de: ['Säule'], g: 'die', ex: 'Lord Nelson stands on a tall ___ in Trafalgar Square.', gap: 'column', spell: ['colum', 'collumn'], note: 'Das n am Ende spricht man nicht.' },
  { id: 'artist', en: 'artist', de: ['Künstler/-in'], alsoDe: ['Künstler', 'Künstlerin'], ex: 'A street ___ in Covent Garden played the guitar for the tourists.', gap: 'artist', spell: ['artiste', 'artis'], note: 'artist kommt von art (Kunst).' },
  { id: 'bridge', en: 'bridge', de: ['Brücke'], g: 'die', ex: 'Tower ___ goes over the River Thames.', gap: 'Bridge', spell: ['brige', 'bridsch'], box: 3 },
  { id: 'view', en: 'view', de: ['Aussicht', 'Sicht', 'Ausblick', 'Blick'], ex: 'From the London Eye you have a wonderful ___ of the city.', gap: 'view', spell: ['veiw', 'wiew'], note: 'Man sagt a view <b>of</b> London, nicht „about“.' },
  { id: 'cathedral', en: 'cathedral', de: ['Kathedrale'], g: 'die', ex: 'St Paul’s ___ is a very big and very old church.', gap: 'Cathedral', spell: ['catedral', 'cathedrale'], box: 3 },
  { id: 'royal', en: 'royal', de: ['königlich'], ex: 'Buckingham Palace is the home of the ___ family.', gap: 'royal', spell: ['roial', 'royale'] },
  { id: 'wedding', en: 'wedding', de: ['Hochzeit'], g: 'die', ex: 'My cousin wore a long white dress at her ___.', gap: 'wedding', spell: ['weding', 'weddin'] },
  { id: 'central', en: 'central', de: ['zentral', 'Zentral-'], ex: 'Covent Garden is in ___ London, so it is easy to get there.', gap: 'central', spell: ['sentral', 'centrall'], note: 'central kommt von centre (Zentrum).' },
  { id: 'battle', en: 'battle', de: ['Schlacht', 'Kampf'], g: 'die', ex: 'Lord Nelson won a famous ___ at Trafalgar in Spain.', gap: 'battle', spell: ['batle', 'battel'] },
  { id: 'both', en: 'both', de: ['beide'], ex: 'Tea or juice? – I like ___, thanks!', gap: 'both', spell: ['bothe', 'boath'] },
  { id: 'stop', en: 'stop', de: ['Haltestelle', 'Halt'], g: 'die', ex: 'Covent Garden is the best Tube ___ for Neal’s Yard.', gap: 'stop', note: 'Als Nomen heißt stop Haltestelle, als Verb to stop anhalten.' },
  { id: 'transport', en: 'transport', de: ['Verkehrsmittel', 'Transport'], ex: 'Red buses and black cabs are famous forms of ___ in London.', gap: 'transport', spell: ['transportation', 'tansport'] },
  { id: 'cheap', en: 'cheap', de: ['billig', 'preiswert'], ex: 'The bus is ___, but a taxi is expensive.', gap: 'cheap', spell: ['cheep', 'chip'], note: 'Das Gegenteil ist expensive (teuer).' },
  { id: 'way', en: 'way', de: ['Art und Weise'], ex: 'I don’t like the ___ he talks to his sister.', gap: 'way', note: 'way heißt auch Weg, hier im Buch: Art und Weise.' },
  { id: 'travel', en: 'to travel', de: ['fahren', 'reisen'], ex: 'Next summer we want to ___ to Scotland by train.', gap: 'travel', past: ['travel', 'travelled'], spell: ['to travell', 'to travle'], note: 'travel ist auch ein Nomen: die Reise.', box: 2 },
  { id: 'cab', en: 'cab', de: ['Taxi'], alsoEn: ['taxi'], ex: 'London’s black ___s have a famous retro design.', gap: 'cab', note: 'In London sagt man oft cab, sonst auch taxi.', box: 4 },
  { id: 'publictransport', en: 'public transport', de: ['öffentliche Verkehrsmittel'], ex: 'Buses, trains and the Tube are ___.', gap: 'public transport', spell: ['publik transport', 'public transports'], note: 'public transport hat keinen Plural.' },
  { id: 'smartcard', en: 'smartcard', de: ['Chipkarte'], g: 'die', ex: 'An Oyster card is a ___ for the buses and the Tube.', gap: 'smartcard', spell: ['smardcard', 'smartkard'] },
  { id: 'topup', en: 'to top up', de: ['aufladen'], ex: 'My Oyster card is empty, so I have to ___ my card.', gap: 'top up', past: ['top up', 'topped up'], spell: ['to topp up', 'to top op'] },
  { id: 'credit', en: 'credit', de: ['Guthaben'], g: 'das', ex: 'There is no ___ on my card. I can’t take the bus!', gap: 'credit', spell: ['kredit', 'credid'] },
  // Station 1, pp. 226-227
  { id: 'cobblestone', en: 'cobblestone', de: ['Kopfsteinpflaster', 'mit Kopfsteinpflaster gepflastert'], alsoDe: ['Pflasterstein'], g: 'das', ex: 'It is hard to push a wheelchair over old ___ streets.', gap: 'cobblestone', spell: ['coblestone', 'cobbelstone'] },
  { id: 'access', en: 'access', de: ['Zugang', 'Zutritt'], g: 'der', ex: 'This Tube station has no ___ for wheelchairs, only stairs.', gap: 'access', spell: ['acess', 'axess'], note: 'access hat keinen Plural.' },
  { id: 'ms', en: 'MS (multiple sclerosis)', de: ['MS (Multiple Sklerose)'], alsoEn: ['MS', 'multiple sclerosis'], alsoDe: ['MS', 'Multiple Sklerose'], ex: 'Lily’s mum has ___, so on some days she needs a wheelchair.', gap: 'MS', note: 'MS ist eine Krankheit der Nerven. Manche Menschen mit MS brauchen einen Rollstuhl, andere nicht.' },
  { id: 'still', en: 'still', de: ['dennoch', 'trotzdem'], ex: 'It was raining, but we ___ had a great day.', gap: 'still', note: 'still heißt auch „immer noch“, hier im Buch: trotzdem.' },
  { id: 'getaround', en: 'to get around', de: ['sich fortbewegen'], ex: 'The Tube is the fastest way to ___ London.', gap: 'get around', spell: ['to get arround', 'to get aroud'] },
  { id: 'selfish', en: 'selfish', de: ['selbstsüchtig', 'egoistisch'], ex: 'You’re so ___! You never share your sweets with me.', gap: 'selfish', spell: ['selfisch', 'selfich'], note: 'self (selbst) + ish' },
  { id: 'fight', en: 'to fight', de: ['(sich) streiten', 'kämpfen'], ex: 'My brother and I often ___ about the TV.', gap: 'fight', past: ['fight', 'fought'], spell: ['to fite', 'to figth'], note: 'Unregelmäßig: fight – <b>fought</b>.', traps: [{ answers: ['fighted'], hint: 'to fight ist unregelmäßig: fought.' }] },
  { id: 'tight', en: 'tight', de: ['knapp', 'eng'], ex: 'Money is ___ this month, so we can’t go to the cinema.', gap: 'tight', spell: ['tigth', 'tite'] },
  { id: 'area', en: 'area', de: ['Areal', 'Gebiet', 'Fläche'], ex: 'Near City Hall there is a nice ___ to sit and look at the river.', gap: 'area', spell: ['aera', 'arrea'] },
  { id: 'agree', en: 'to agree (with)', de: ['einer Meinung sein (mit)', 'zustimmen'], alsoEn: ['to agree', 'to agree with'], alsoDe: ['einer Meinung sein'], ex: 'I ___ with you. That’s a great idea!', gap: 'agree', past: ['agree', 'agreed'], spell: ['to agrea', 'to aggree'] },
  { id: 'guidedog', en: 'guide dog', de: ['Blindenhund'], g: 'der', ex: 'A ___ helps a blind man to cross the street.', gap: 'guide dog', spell: ['gide dog', 'guid dog'] },
  { id: 'blind', en: 'blind', de: ['blind'], ex: 'A ___ person cannot see.', gap: 'blind', spell: ['blinde'] },
  { id: 'building', en: 'building', de: ['Gebäude'], g: 'das', ex: 'The Shard is a very tall ___ in London.', gap: 'building', spell: ['bilding', 'buiding'] },
  { id: 'driver', en: 'driver', de: ['Fahrer/-in'], alsoDe: ['Fahrer', 'Fahrerin'], ex: 'The bus ___ put down the ramp for the woman in the wheelchair.', gap: 'driver', spell: ['drivr', 'driwer'] },
  { id: 'lift', en: 'lift', de: ['Lift', 'Aufzug'], g: 'der', ex: 'I’m tired. Let’s take the ___, not the stairs.', gap: 'lift', note: 'Britisch lift, amerikanisch elevator.' },
  { id: 'passenger', en: 'passenger', de: ['Passagier/-in', 'Fahrgast'], alsoDe: ['Passagier', 'Passagierin'], ex: 'The Tube was full of ___s this morning.', gap: 'passenger', spell: ['passanger', 'pasenger'], box: 0 },
  { id: 'ramp', en: 'ramp', de: ['Rampe'], g: 'die', ex: 'Buses in London have a ___ for wheelchairs.', gap: 'ramp', spell: ['rampe'] },
  { id: 'stairs', en: 'stairs', de: ['Treppe'], g: 'die', ex: 'There is no lift, so we have to take the ___.', gap: 'stairs', spell: ['stears', 'stares'], note: 'stairs steht im Englischen immer im Plural.' },
  { id: 'also', en: 'also', de: ['auch'], ex: 'I like football and I ___ like basketball.', gap: 'also', spell: ['allso', 'alsow'] },
  { id: 'getinto', en: 'to get into', de: ['einsteigen', 'hineingelangen'], ex: 'Come on, ___ the car, we’re late!', gap: 'get into', spell: ['to get in to', 'to get intoo'] },
  { id: 'air', en: 'air', de: ['Luft'], g: 'die', ex: 'Let’s go outside and get some fresh ___.', gap: 'air', spell: ['aire', 'ear'] },
  { id: 'chippie', en: 'chippie', de: ['Fish-and-Chips-Bude'], alsoDe: ['Imbiss', 'Pommesbude', 'Fish and Chips Bude', 'Fish-and-Chips-Laden'], ex: 'We bought fish and chips at the ___ round the corner.', gap: 'chippie', spell: ['chippy', 'chipie'] },
  { id: 'detail', en: 'detail', de: ['Detail', 'Einzelheit'], g: 'das', ex: 'Tell me about your trip. I want to hear every ___!', gap: 'detail', spell: ['detale', 'ditail'] },
  // Word box "Transport and tourism", p. 227 (statue, bridge, cathedral, passenger, to travel and cab are above)
  { id: 'guide', en: 'guide', de: ['Führer/-in'], alsoDe: ['Führer', 'Führerin', 'Reiseführer', 'Fremdenführer'], ex: 'Our ___ told us lots of stories about the Tower.', gap: 'guide', spell: ['gide', 'giude'], box: 0 },
  { id: 'tourist', en: 'tourist', de: ['Tourist/-in'], alsoDe: ['Tourist', 'Touristin'], ex: 'In summer, lots of ___s visit London.', gap: 'tourist', spell: ['turist', 'tourrist'], box: 0 },
  { id: 'visitor', en: 'visitor', de: ['Besucher/-in'], alsoDe: ['Besucher', 'Besucherin'], ex: 'The museum had more than 5,000 ___s yesterday.', gap: 'visitor', spell: ['visiter', 'visitior'], box: 0 },
  { id: 'infodesk', en: 'information desk', de: ['Infotheke'], alsoDe: ['Information', 'Infostand', 'Informationsschalter'], ex: 'Ask at the ___ where the toilets are.', gap: 'information desk', spell: ['infomation desk', 'information disk'], box: 1 },
  { id: 'tic', en: 'tourist information centre', de: ['Touristeninformation'], alsoDe: ['Touristinformation'], ex: 'You can get a free map at the ___.', gap: 'tourist information centre', spell: ['tourist information center', 'turist information centre'], box: 1, note: 'Britisch centre, amerikanisch center.' },
  { id: 'book', en: 'to book', de: ['buchen'], ex: 'We want to ___ a hotel room for two nights.', gap: 'book', past: ['book', 'booked'], note: 'a book ist ein Buch, to book heißt buchen.', box: 2 },
  { id: 'explore', en: 'to explore', de: ['erforschen'], alsoDe: ['erkunden'], ex: 'Let’s ___ the old castle!', gap: 'explore', past: ['explore', 'explored'], spell: ['to explor', 'to exploure'], box: 2 },
  { id: 'sightseeing', en: 'sightseeing', de: ['Sightseeing'], alsoDe: ['Besichtigung'], ex: 'We went ___ in London all day and saw lots of famous places.', gap: 'sightseeing', spell: ['sightseing', 'siteseeing'], box: 2 },
  { id: 'trip', en: 'trip', de: ['Reise', 'Ausflug', 'Fahrt'], alsoEn: ['journey'], ex: 'Our class ___ to London was the best day of the year.', gap: 'trip', note: 'Im Wortkasten steht auch journey (Reise, Fahrt).', box: 2 },
  { id: 'visit', en: 'to visit', de: ['besuchen'], ex: 'Next week we’re going to ___ my grandma.', gap: 'visit', past: ['visit', 'visited'], spell: ['to vissit', 'to visite'], note: 'a visit ist ein Besuch.', box: 2 },
  { id: 'guidedtour', en: 'guided tour', de: ['Führung'], g: 'die', ex: 'We did a ___ of the Tower with a Beefeater.', gap: 'guided tour', spell: ['guidet tour', 'guided tower'], box: 2 },
  { id: 'castle', en: 'castle', de: ['Schloss'], alsoDe: ['Burg'], g: 'das', ex: 'Windsor ___ is one of the King’s homes.', gap: 'Castle', spell: ['castel', 'cassle'], box: 3 },
  { id: 'market', en: 'market', de: ['Markt'], g: 'der', ex: 'You can buy fruit and flowers at the ___.', gap: 'market', spell: ['markt', 'marked'], box: 3 },
  { id: 'museum', en: 'museum', de: ['Museum'], g: 'das', ex: 'The Science ___ in London is free.', gap: 'Museum', spell: ['musem', 'museeum'], box: 3 },
  { id: 'park', en: 'park', de: ['Park'], g: 'der', ex: 'We had a picnic in Hyde ___.', gap: 'Park', box: 3 },
  { id: 'skyscraper', en: 'skyscraper', de: ['Wolkenkratzer'], g: 'der', ex: 'The Shard is the tallest ___ in London.', gap: 'skyscraper', spell: ['skyscrapper', 'skiscraper'], box: 3 },
  { id: 'airport', en: 'airport', de: ['Flughafen'], g: 'der', ex: 'Our plane lands at Heathrow ___.', gap: 'Airport', spell: ['airpot', 'airporte'], box: 4 },
  { id: 'bus', en: 'bus', de: ['Bus'], g: 'der', ex: 'Let’s sit at the top of the red ___!', gap: 'bus', box: 4 },
  { id: 'car', en: 'car', de: ['Auto'], g: 'das', ex: 'My dad parks the ___ in front of the house.', gap: 'car', box: 4 },
  { id: 'plane', en: 'plane', de: ['Flugzeug'], g: 'das', ex: 'We flew to London by ___.', gap: 'plane', spell: ['plain', 'plaine'], box: 4 },
  { id: 'ship', en: 'ship', de: ['Schiff'], g: 'das', ex: 'A big ___ is sailing up the River Thames.', gap: 'ship', spell: ['shipp'], box: 4 },
  { id: 'station', en: 'station', de: ['Bahnhof'], g: 'der', ex: 'The train to Scotland leaves from King’s Cross ___.', gap: 'station', spell: ['stashion', 'statione'], box: 4 },
  { id: 'train', en: 'train', de: ['Zug'], g: 'der', ex: 'We’re going to take the ___ to Oxford.', gap: 'train', spell: ['trein', 'trane'], box: 4 },
  { id: 'underground', en: 'underground', de: ['U-Bahn'], alsoEn: ['Tube', 'the Tube', 'the underground', 'underground/Tube'], g: 'die', ex: 'The London ___ is the oldest in the world.', gap: 'Underground', spell: ['undergound', 'undergrownd'], note: 'In London sagt man meistens the Tube.', box: 4 },
  { id: 'harbour', en: 'harbour', de: ['Hafen'], g: 'der', ex: 'The ferry leaves the ___ at ten o’clock.', gap: 'harbour', spell: ['harbur', 'habour'], note: 'Britisch harbour, amerikanisch harbor.', box: 4 },
  { id: 'ferry', en: 'ferry', de: ['Fähre'], g: 'die', ex: 'We took the ___ from Dover to Calais.', gap: 'ferry', spell: ['fery', 'ferrie'], box: 4 },
];

const WORD = Object.fromEntries(WORDS.map(w => [w.id, w]));
const ids = (from, to) => WORDS.slice(WORDS.findIndex(w => w.id === from), WORDS.findIndex(w => w.id === to) + 1).map(w => w.id);
const CHECKIN = ids('statue', 'credit');
const STATION1 = ids('cobblestone', 'detail');
const BOX_GROUPS = ['people', 'service places', 'activities', 'sights', 'transport'];
const BOX_DE = ['Menschen', 'Serviceorte', 'Aktivitäten', 'Sehenswürdigkeiten', 'Verkehrsmittel'];
const BOX = WORDS.filter(w => w.box !== undefined).map(w => w.id);
