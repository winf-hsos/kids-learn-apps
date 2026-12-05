// ---------------------------------------------------------------------------
// Plane memory: three rounds against the clock (6, 8 and 10 pairs). Each found
// pair shows the aircraft's name and a short fact. 100 points per pair, up to
// 250 more for pairs in a row, and 10 points for every second left in a round.
// The pictures are shared by all apps (src/core/games/media/memory, copied to
// apps/_games/memory by build.py).
// ---------------------------------------------------------------------------
const PLANE_CARDS = [
  { id: 'wright', name: 'Wright Flyer', fact: 'Am 17. Dezember 1903 flog er als erstes Motorflugzeug: 12 Sekunden lang und 37 Meter weit.' },
  { id: 'sr71', name: 'SR-71 Blackbird', fact: 'Das schnellste Flugzeug mit Düsentriebwerken: 1976 flog es 3529 km/h, mehr als dreimal so schnell wie der Schall.' },
  { id: 'x15', name: 'X-15', fact: 'Ein Raketenflugzeug: 1967 erreichte es 7274 km/h und flog bis an den Rand des Weltalls.' },
  { id: 'f22', name: 'F-22 Raptor', fact: 'Ein Tarnkappenjäger, den das Radar kaum sieht. Er fliegt sogar ohne Nachbrenner schneller als der Schall.' },
  { id: 'eurofighter', name: 'Eurofighter Typhoon', fact: 'Deutschland, Großbritannien, Italien und Spanien haben ihn gemeinsam gebaut. Die kleinen Flügel vorne heißen Canards.' },
  { id: 'harrier', name: 'Harrier', fact: 'Er kann senkrecht starten und landen wie ein Hubschrauber, weil er die Düsen nach unten drehen kann.' },
  { id: 'b2', name: 'B-2 Spirit', fact: 'Ein Nurflügler: Er hat keinen Rumpf und kein Leitwerk, nur einen riesigen Flügel mit 52 Metern Spannweite.' },
  { id: 'concorde', name: 'Concorde', fact: 'Ein Passagierflugzeug mit Überschall: Von London nach New York brauchte es nur etwa 3,5 Stunden.' },
  { id: 'a380', name: 'Airbus A380', fact: 'Das größte Passagierflugzeug der Welt hat zwei ganze Stockwerke und Platz für bis zu 853 Menschen.' },
  { id: 'shuttle', name: 'Space Shuttle', fact: 'Es startete wie eine Rakete ins All und landete ohne Antrieb wie ein Segelflugzeug.' },
  { id: 'osprey', name: 'V-22 Osprey', fact: 'Ein Kipprotor-Flugzeug: Es startet mit nach oben gedrehten Rotoren wie ein Hubschrauber und fliegt dann wie ein Flugzeug.' },
  { id: 'canadair', name: 'Canadair-Löschflugzeug', fact: 'Es saust knapp über einen See und schöpft dabei in etwa 12 Sekunden rund 6000 Liter Wasser zum Löschen.' },
];
const PLANE_MEDIA = '../_games/memory/';

function memoryGame(area, hud) {
  const ROUNDS = [{ pairs: 6, cols: 3, time: 50 }, { pairs: 8, cols: 4, time: 70 }, { pairs: 10, cols: 4, time: 95 }];
  let round = 0, score = 0, streak = 0, bestStreak = 0, found = 0, open = [], busy = false, running = false, t0 = 0, raf = 0, factTimer = 0, moves = 0;
  const box = document.createElement('div'); box.className = 'fm'; area.appendChild(box);
  box.innerHTML = `<div class="timer"><i id="fmT"></i></div><div class="fm-grid" id="fmGrid"></div><div class="fm-fact" id="fmFact"></div>`;
  const el = id => $('#' + id, box);
  // Preload, so the first flips show the picture at once.
  PLANE_CARDS.concat([{ id: 'back' }]).forEach(p => { const im = new Image(); im.src = PLANE_MEDIA + p.id + '.webp'; });

  const fit = () => {
    const r = ROUNDS[round], rows = Math.ceil(r.pairs * 2 / r.cols), g = el('fmGrid');
    const w = g.clientWidth, h = g.clientHeight, gap = 8;
    const size = Math.floor(Math.min((w - gap * (r.cols - 1)) / r.cols, (h - gap * (rows - 1)) / rows));
    g.style.gridTemplateColumns = `repeat(${r.cols}, ${size}px)`;
    g.style.gridAutoRows = `${size}px`;
  };
  const deal = () => {
    const r = ROUNDS[round], planes = shuffle(PLANE_CARDS).slice(0, r.pairs);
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
      if (found === ROUNDS[round].pairs) setTimeout(roundWon, 700);
    } else {
      streak = 0; busy = true;
      setTimeout(() => { a.classList.remove('up'); b.classList.remove('up'); busy = false; }, 850);
    }
  };
  const timeLeft = () => ROUNDS[round].time - (performance.now() - t0) / 1000;
  const hudLine = () => hud(`${score} Pkt · ${Math.max(0, Math.ceil(timeLeft()))} s`);
  const loop = () => {
    const left = timeLeft();
    el('fmT').style.transform = `scaleX(${clamp(left / ROUNDS[round].time, 0, 1)})`;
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
    if (round === ROUNDS.length - 1) return finish(true, bonus);
    const next = ROUNDS[round + 1];
    overlay(area, `<p class="hand" style="color:#FFC21A">Runde ${round + 1} geschafft!</p><h2>${score} Punkte</h2><p>Zeitbonus: ${bonus} Punkte. In Runde ${round + 2} warten ${next.pairs} Paare, und du hast ${next.time} Sekunden.</p><button class="btn go" id="fmNext" style="margin-top:12px">Weiter</button>`);
    $('#fmNext').onclick = () => { round++; startRound(); };
  };
  const finish = (won, bonus = 0) => {
    running = false; cancelAnimationFrame(raf);
    const isNew = recordGame('memory', score);
    if (won) award('memoryall');
    const head = won ? 'Alle Runden geschafft!' : `Die Zeit ist um in Runde ${round + 1}.`;
    overlay(area, `<p class="hand" style="color:#FFC21A">${head}</p><h2>${score} Punkte</h2><p>${won ? `Zeitbonus in der letzten Runde: ${bonus} Punkte. ` : ''}Längste Serie: ${bestStreak} Paare in Folge · ${moves} Züge · ${isNew ? 'Neuer Rekord!' : `Rekord: ${state.games.memory}`}</p><button class="btn" id="fmBack" style="margin-top:12px">Zurück zur Arcade</button>`);
    if (isNew && score >= 1000) Confetti.burst(140);
    $('#fmBack').onclick = () => { closeGame(); tab = 'arcade'; render(); };
  };

  el('fmGrid').addEventListener('click', e => { const b = e.target.closest('.fm-card'); if (b) flip(b); });
  addEventListener('resize', fit);
  deal(); hud('0 Pkt');
  overlay(area, `<h2>Flieger-Memory</h2><p>Finde die Flugzeugpaare, bevor die Zeit abläuft. Zu jedem Paar erfährst du etwas über das Flugzeug. Es gibt drei Runden mit 6, 8 und 10 Paaren. Paare hintereinander bringen Extrapunkte, und die übrigen Sekunden werden am Ende jeder Runde zu Bonuspunkten.</p><button class="btn go" id="fmGo" style="margin-top:12px">Los!</button>`);
  $('#fmGo').onclick = startRound;
  return () => { cancelAnimationFrame(raf); clearTimeout(factTimer); removeEventListener('resize', fit); };
}
