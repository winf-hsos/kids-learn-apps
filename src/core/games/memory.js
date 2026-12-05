// ---------------------------------------------------------------------------
// Plane memory: six levels against the clock, from 6 to 18 pairs, drawn from 24
// aircraft. Each found pair shows the aircraft's name and a short fact. A run
// starts at any level reached so far and goes on level by level until the time
// runs out. 100 points per pair, up to 250 more for pairs in a row, and 10
// points for every second left in a level. The highest level done is kept in
// state.games.memory_lv. The pictures are shared by all apps
// (src/core/games/media/memory, copied to apps/_games/memory by build.py).
// ---------------------------------------------------------------------------
const PLANE_CARDS = [
  { id: 'balloon', name: 'Heißluftballon', fact: 'Im Jahr 1783 flogen in Paris zum ersten Mal Menschen, und zwar in einem Heißluftballon der Brüder Montgolfier.' },
  { id: 'lilienthal', name: 'Lilienthal-Gleiter', fact: 'Otto Lilienthal flog ab 1891 rund 2000 Mal mit selbst gebauten Gleitern von Hügeln hinab und gilt als erster Mensch, der immer wieder sicher durch die Luft glitt.' },
  { id: 'wright', name: 'Wright Flyer', fact: 'Am 17. Dezember 1903 flog er als erstes Motorflugzeug: 12 Sekunden lang und 37 Meter weit.' },
  { id: 'spirit', name: 'Spirit of St. Louis', fact: 'Charles Lindbergh flog damit 1927 als Erster allein und ohne Zwischenlandung von New York nach Paris, was etwa 33 Stunden dauerte.' },
  { id: 'dox', name: 'Dornier Do X', fact: 'Das riesige Flugboot von 1929 hatte zwölf Motoren auf dem Flügel und startete und landete auf dem Wasser.' },
  { id: 'zeppelin', name: 'Zeppelin', fact: 'Ein Luftschiff ist mit einem Gas gefüllt, das leichter ist als Luft, deshalb schwebt es wie ein Ballon. Den Namen hat es von Graf Zeppelin.' },
  { id: 'dc3', name: 'Douglas DC-3', fact: 'Ein Verkehrsflugzeug aus den 1930er-Jahren, von dem mit den Militärversionen über 16.000 Stück gebaut wurden. Einige fliegen bis heute.' },
  { id: 'sr71', name: 'SR-71 Blackbird', fact: 'Das schnellste Flugzeug mit Düsentriebwerken: 1976 flog es 3529 km/h, mehr als dreimal so schnell wie der Schall.' },
  { id: 'x15', name: 'X-15', fact: 'Ein Raketenflugzeug: 1967 erreichte es 7274 km/h und flog bis an den Rand des Weltalls.' },
  { id: 'f22', name: 'F-22 Raptor', fact: 'Ein Tarnkappenjäger, den das Radar kaum sieht. Er fliegt sogar ohne Nachbrenner schneller als der Schall.' },
  { id: 'eurofighter', name: 'Eurofighter Typhoon', fact: 'Deutschland, Großbritannien, Italien und Spanien haben ihn gemeinsam gebaut. Die kleinen Flügel vorne heißen Canards.' },
  { id: 'harrier', name: 'Harrier', fact: 'Er kann senkrecht starten und landen wie ein Hubschrauber, weil er die Düsen nach unten drehen kann.' },
  { id: 'b2', name: 'B-2 Spirit', fact: 'Ein Nurflügler: Er hat keinen Rumpf und kein Leitwerk, nur einen riesigen Flügel mit 52 Metern Spannweite.' },
  { id: 'concorde', name: 'Concorde', fact: 'Ein Passagierflugzeug mit Überschall: Von London nach New York brauchte es nur etwa 3,5 Stunden.' },
  { id: 'b747', name: 'Boeing 747', fact: 'Der „Jumbo-Jet“ mit dem Buckel flog 1969 zum ersten Mal, und in über 50 Jahren wurden mehr als 1500 Stück gebaut.' },
  { id: 'a380', name: 'Airbus A380', fact: 'Das größte Passagierflugzeug der Welt hat zwei ganze Stockwerke und Platz für bis zu 853 Menschen.' },
  { id: 'an225', name: 'Antonov An-225', fact: 'Das schwerste Flugzeug, das je gebaut wurde: Mit sechs Triebwerken und 32 Rädern konnte es mit bis zu 640 Tonnen abheben.' },
  { id: 'beluga', name: 'Airbus Beluga', fact: 'Der Frachtflieger sieht aus wie ein Wal und bringt riesige Bauteile wie ganze Flügel von einer Flugzeugfabrik zur nächsten.' },
  { id: 'shuttle', name: 'Space Shuttle', fact: 'Es startete wie eine Rakete ins All und landete ohne Antrieb wie ein Segelflugzeug.' },
  { id: 'osprey', name: 'V-22 Osprey', fact: 'Ein Kipprotor-Flugzeug: Es startet mit nach oben gedrehten Rotoren wie ein Hubschrauber und fliegt dann wie ein Flugzeug.' },
  { id: 'heli', name: 'Rettungshubschrauber', fact: 'Er kann senkrecht starten und überall landen, wo genug Platz ist, zum Beispiel auf einer Wiese direkt neben einem Unfall.' },
  { id: 'canadair', name: 'Canadair-Löschflugzeug', fact: 'Es saust knapp über einen See und schöpft dabei in etwa 12 Sekunden rund 6000 Liter Wasser zum Löschen.' },
  { id: 'solarimpulse', name: 'Solar Impulse 2', fact: 'Es flog 2015 und 2016 nur mit Sonnenstrom einmal um die Welt, und seine Flügel sind breiter als die eines Jumbo-Jets.' },
  { id: 'ingenuity', name: 'Ingenuity', fact: 'Der kleine Hubschrauber flog 2021 als erstes Fluggerät mit Antrieb auf einem anderen Planeten, nämlich auf dem Mars.' },
];
const PLANE_MEDIA = '../_games/memory/';
const MEMORY_LEVELS = [
  { pairs: 6, time: 50 }, { pairs: 8, time: 70 }, { pairs: 10, time: 95 },
  { pairs: 12, time: 120 }, { pairs: 15, time: 155 }, { pairs: 18, time: 195 },
];

function memoryGame(area, hud) {
  const LV = MEMORY_LEVELS;
  let round = 0, startLevel = 0, score = 0, streak = 0, bestStreak = 0, found = 0, open = [], busy = false, running = false, t0 = 0, raf = 0, factTimer = 0, moves = 0;
  const box = document.createElement('div'); box.className = 'fm'; area.appendChild(box);
  box.innerHTML = `<div class="timer"><i id="fmT"></i></div><div class="fm-grid" id="fmGrid"></div><div class="fm-fact" id="fmFact"></div>`;
  const el = id => $('#' + id, box);
  const reached = () => Math.min(LV.length - 1, state.games.memory_lv || 0);   // highest level that can be started
  // Preload, so the first flips show the picture at once.
  PLANE_CARDS.concat([{ id: 'back' }]).forEach(p => { const im = new Image(); im.src = PLANE_MEDIA + p.id + '.webp'; });

  // The number of columns that gives the largest cards in the space there is.
  const fit = () => {
    const n = LV[round].pairs * 2, g = el('fmGrid'), w = g.clientWidth, h = g.clientHeight, gap = n > 24 ? 6 : 8;
    let best = { size: 0, cols: 3 };
    for (let cols = 3; cols <= 9; cols++) {
      const rows = Math.ceil(n / cols), size = Math.floor(Math.min((w - gap * (cols - 1)) / cols, (h - gap * (rows - 1)) / rows));
      if (size > best.size) best = { size, cols };
    }
    g.style.gap = gap + 'px';
    g.style.gridTemplateColumns = `repeat(${best.cols}, ${best.size}px)`;
    g.style.gridAutoRows = `${best.size}px`;
    g.classList.toggle('small', best.size < 76);
  };
  const deal = () => {
    const planes = shuffle(PLANE_CARDS).slice(0, LV[round].pairs);
    const cards = shuffle(planes.concat(planes));
    found = 0; streak = 0; open = []; busy = false; el('fmFact').classList.remove('on');
    el('fmGrid').innerHTML = cards.map((p, i) => `<button class="fm-card" data-i="${i}" data-id="${p.id}" aria-label="Karte">
      <span class="fm-in"><span class="fm-back"><img src="${PLANE_MEDIA}back.webp" alt=""></span><span class="fm-front"><img src="${PLANE_MEDIA}${p.id}.webp" alt="${p.name}"><b>${p.name}</b></span></span></button>`).join('');
    fit();
  };
  const showFact = p => {
    const f = el('fmFact');
    f.innerHTML = `<b>${p.name}</b> ${p.fact}`; f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
    clearTimeout(factTimer); factTimer = setTimeout(() => f.classList.remove('on'), 5000);
  };
  const flip = btn => {
    if (!running || busy || btn.classList.contains('up')) return;
    btn.classList.add('up'); Sound.click();
    open.push(btn);
    if (open.length < 2) return;
    moves++;
    const [a, b] = open; open = [];
    if (a.dataset.id === b.dataset.id) {
      streak++; bestStreak = Math.max(bestStreak, streak); found++;
      score += 100 + Math.min(streak - 1, 5) * 50;
      setTimeout(() => { a.classList.add('done'); b.classList.add('done'); }, 250);
      Sound.right(); if (streak >= 3) Sound.coin();
      showFact(PLANE_CARDS.find(p => p.id === a.dataset.id));
      if (found === LV[round].pairs) setTimeout(roundWon, 700);
    } else {
      streak = 0; busy = true;
      setTimeout(() => { a.classList.remove('up'); b.classList.remove('up'); busy = false; }, 850);
    }
  };
  const timeLeft = () => LV[round].time - (performance.now() - t0) / 1000;
  const hudLine = () => hud(`Level ${round + 1} · ${score} Pkt · ${Math.max(0, Math.ceil(timeLeft()))} s`);
  const loop = () => {
    const left = timeLeft();
    el('fmT').style.transform = `scaleX(${clamp(left / LV[round].time, 0, 1)})`;
    hudLine();
    if (left <= 0) return finish(false);
    raf = requestAnimationFrame(loop);
  };
  const startRound = () => {
    hideOverlay(area); deal(); running = true; t0 = performance.now(); Sound.whistle();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  };
  const roundWon = () => {
    running = false; cancelAnimationFrame(raf);
    const bonus = Math.max(0, Math.ceil(timeLeft())) * 10;
    score += bonus; hudLine(); Confetti.burst(80, .5, .4);
    const isNewLevel = round + 1 > (state.games.memory_lv || 0);
    if (isNewLevel) { state.games.memory_lv = round + 1; save(); }
    if (round === LV.length - 1) return finish(true, bonus);
    const next = LV[round + 1];
    overlay(area, `<p class="hand" style="color:#FFC21A">Level ${round + 1} geschafft!</p><h2>${score} Punkte</h2><p>Zeitbonus: ${bonus} Punkte.${isNewLevel ? ` Level ${round + 2} ist jetzt freigeschaltet.` : ''} Dort warten ${next.pairs} Paare, und du hast ${next.time} Sekunden.</p><button class="btn go" id="fmNext" style="margin-top:12px">Weiter</button>`);
    $('#fmNext').onclick = () => { round++; startRound(); };
  };
  const finish = (won, bonus = 0) => {
    running = false; cancelAnimationFrame(raf);
    const isNew = recordGame('memory', score);
    if (won) award('memoryall');
    const head = won ? 'Alle Level geschafft!' : `Die Zeit ist um in Level ${round + 1}.`;
    overlay(area, `<p class="hand" style="color:#FFC21A">${head}</p><h2>${score} Punkte</h2><p>${won ? `Zeitbonus im letzten Level: ${bonus} Punkte. ` : ''}Längste Serie: ${bestStreak} Paare in Folge · ${moves} Züge · ${isNew ? 'Neuer Rekord!' : `Rekord: ${state.games.memory}`}</p>
      <div class="actions" style="margin-top:12px"><button class="btn go" id="fmAgain">Nochmal</button><button class="btn" id="fmBack">Zurück zur Arcade</button></div>`);
    if (isNew && score >= 1000) Confetti.burst(140);
    $('#fmAgain').onclick = menu;
    $('#fmBack').onclick = () => { closeGame(); tab = 'arcade'; render(); };
  };
  // Start screen: pick any level reached so far; the run goes on from there.
  const menu = () => {
    startLevel = reached();
    const pickHtml = () => LV.map((l, i) => i <= reached()
      ? `<button class="fm-lv${i === startLevel ? ' on' : ''}" data-l="${i}"><b>Level ${i + 1}</b><span>${l.pairs} Paare · ${l.time} s</span></button>`
      : `<button class="fm-lv" disabled><b>Level ${i + 1}</b><span>${ICON.lock.replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} gesperrt</span></button>`).join('');
    overlay(area, `<h2>Flieger-Memory</h2><p>Finde die Paare, bevor die Zeit abläuft, und erfahre zu jedem etwas über das Fluggerät, vom ersten Ballon bis zum Hubschrauber auf dem Mars. Jedes geschaffte Level schaltet das nächste frei, und nach einem Level geht es gleich mit dem nächsten weiter. Paare hintereinander bringen Extrapunkte, und übrige Sekunden werden zu Bonuspunkten.</p>
      <p class="fm-lbl">Wo startest du?</p><div class="fm-lvs">${pickHtml()}</div>
      <button class="btn go" id="fmGo" style="margin-top:12px">Los!</button>`);
    $$('.fm-lv[data-l]').forEach(b => b.onclick = () => { startLevel = +b.dataset.l; $$('.fm-lv').forEach(x => x.classList.toggle('on', x === b)); Sound.click(); });
    $('#fmGo').onclick = () => { round = startLevel; score = 0; streak = 0; bestStreak = 0; moves = 0; startRound(); };
  };

  el('fmGrid').addEventListener('click', e => { const b = e.target.closest('.fm-card'); if (b) flip(b); });
  addEventListener('resize', fit);
  round = reached(); deal(); hud('0 Pkt');
  menu();
  return () => { cancelAnimationFrame(raf); clearTimeout(factTimer); removeEventListener('resize', fit); };
}
