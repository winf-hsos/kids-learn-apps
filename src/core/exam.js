// Mock exam: quiz items mixed from several worlds plus write tasks, graded at the end.
// APP.exam = { mix: { worldId: count, ... }, writes: n, art: artKey, types: [levelType, ...] }
// types optionally limits the quiz items to levels of these types.
//
// An exam built like the real one in two parts sets instead:
//   seq: [{ world, levels: [index, ...], types: [levelType, ...], n }, ...]  quiz items in this order
//   writeItems: () => [writeItem, ...]   the write tasks (a write item may set pts, default 3)
//   parts: [{ title, intro }, { title, intro }]   part 1 holds the write tasks, part 2 the quiz items
// The write tasks then come first, as when a class test opens with a translation.
// With writesLast: true the order turns round (part 1 the quiz items, part 2 the write tasks),
// as when a class test ends with a text to write.

function examRefs(cfg) {
  const refs0 = allRefs().map(r => ({ ...r, l: +r.ref.split('|')[1] }));
  // Items of an ordered level (a reading text with its tasks) keep their order in the exam too.
  const keyOf = r => +r.ref.split('|')[2] || 0;
  const take = (ti, f, n) => shuffle(refs0.filter(r => r.t === ti && f(r))).slice(0, n)
    .sort((a, b) => a.l === b.l && WORLDS[ti].levels[a.l].ordered ? keyOf(a) - keyOf(b) : 0).map(r => r.ref);
  if (cfg.seq) return cfg.seq.flatMap(s => take(WORLDS.findIndex(t => t.id === s.world), r => (!s.levels || s.levels.includes(r.l)) && (!s.types || s.types.includes(r.type)), s.n));
  return shuffle(Object.keys(cfg.mix).flatMap(id => take(WORLDS.findIndex(t => t.id === id), r => !cfg.types || cfg.types.includes(r.type), cfg.mix[id])));
}
const writePts = it => it.pts || 3;
// Index of the write part and of the quiz part in APP.exam.parts.
const writePart = () => APP.exam.writesLast ? 1 : 0;
const quizPart = () => 1 - writePart();

function startExam() {
  const cfg = APP.exam;
  const writes = cfg.writeItems ? cfg.writeItems() : shuffle(WORLDS.filter(t => Object.keys(cfg.mix).includes(t.id)).flatMap(t => t.levels.filter(lv => lv.type === 'write').flatMap(lv => lv.items))).slice(0, cfg.writes || 0);
  run = { mode: 'exam', items: examRefs(cfg).map(itemFromRef).filter(Boolean), writes, writesFirst: !!cfg.parts && !cfg.writesLast, i: 0, correct: 0, combo: 0, xp: 0, answers: [], started: Date.now(), title: cfg.parts ? cfg.parts[quizPart()].title : `Probe-${examName}` };
  run.total = cfg.writesLast ? run.items.length : run.items.length + run.writes.length;
  const wp = writes.reduce((s, it) => s + writePts(it), 0);
  const about = cfg.parts
    ? `<div class="exam-parts">${cfg.parts.map((p, i) => `<div><b>${p.title}</b><span>${i === writePart() ? `${wp} Punkte` : `${run.items.length} Aufgaben, ${run.items.length} Punkte`}</span><p>${p.intro}</p></div>`).join('')}</div>
      <p class="lead" style="margin:12px auto">Wie in der echten Arbeit gibt es erst am Ende die Auswertung, mit Note.</p>`
    : `<p class="lead" style="margin:12px auto">${run.items.length} Aufgaben${writes.length ? ` und ${writes.length} Schreibaufgaben` : ''} aus allen Themen. Wie in der echten Arbeit gibt es erst am Ende die Auswertung, mit Note.</p>`;
  openStage(`<div class="result" style="padding-top:40px">
    <div style="width:120px;margin:0 auto;color:var(--ink)">${cfg.art ? artOf(cfg.art) : ICON.exam}</div>
    <h1>Probe-${examName}</h1>
    ${about}
    <div class="actions"><button class="btn warn" id="go">Los geht's</button><button class="btn" id="back">Zurück</button></div></div>`);
  $('#go').onclick = () => run.writesFirst ? examWrite(0) : quizStep();
  $('#back').onclick = () => { closeStage(); render(); };
}

function examWrite(k) {
  if (k >= run.writes.length) return run.writesFirst ? examPart2() : examResult();
  const it = run.writes[k], parts = APP.exam.parts;
  if (k === 0 && APP.exam.writesLast && !run.writeIntro) { run.writeIntro = true; return examBreak(parts[1], () => { run.total = run.writes.length; examWrite(0); }); }
  const label = parts ? `${parts[writePart()].title}${run.writes.length > 1 ? ` ${k + 1}/${run.writes.length}` : ''}` : `Schreibaufgabe ${k + 1}/${run.writes.length}`;
  const done = run.writesFirst || APP.exam.writesLast ? k : run.items.length + k;
  writeTask(it, `${stageTop(done / run.total)}<div class="qtitle">Probe-${examName} · ${label} · ${writePts(it)} Punkte</div>`, (score, text) => {
    run.answers.push({ write: true, it, score, text });
    examWrite(k + 1);
  });
}

// Between the two parts: a short title card, then the quiz items.
function examPart2() {
  if (!run.items.length) return examResult();
  examBreak(APP.exam.parts[1], () => { run.total = run.items.length; quizStep(); });
}
function examBreak(p, next) {
  openStage(`<div class="result" style="padding-top:40px"><p class="hand">Teil 1 geschafft!</p><h1>${p.title}</h1>
    <p class="lead" style="margin:12px auto">${p.intro}</p>
    <div class="actions"><button class="btn warn" id="go">Weiter</button></div></div>`);
  $('#go').onclick = next;
}

// German school grades from the percentage of points.
function gradeFor(pct) { return pct >= 92 ? '1' : pct >= 81 ? '2' : pct >= 67 ? '3' : pct >= 50 ? '4' : pct >= 30 ? '5' : '6'; }

async function examResult() {
  const mcPts = run.answers.filter(a => !a.write).reduce((s, a) => s + (a.pts ?? (a.ok ? 1 : 0)), 0);
  const wPts = run.answers.filter(a => a.write).reduce((s, a) => s + a.score * writePts(a.it), 0);
  const wMax = run.writes.reduce((s, it) => s + writePts(it), 0), max = run.items.length + wMax;
  const r1 = x => String(Math.round(x * 2) / 2).replace('.', ',');
  const ps = APP.exam.parts, wLine = ps && `${ps[writePart()].title}: ${r1(wPts)} von ${wMax}`, qLine = ps && `${ps[quizPart()].title}: ${r1(mcPts)} von ${run.items.length}`;
  const split = ps ? `<p class="muted" style="margin:4px auto 10px">${APP.exam.writesLast ? `${qLine} · ${wLine}` : `${wLine} · ${qLine}`}</p>` : '';
  const pts = Math.round((mcPts + wPts) * 2) / 2, pct = Math.round(pts / max * 100), grade = gradeFor(pct);
  const mins = Math.max(1, Math.round((Date.now() - run.started) / 60000));
  const xp = 40 + Math.round(mcPts * 5 + wPts * 5);
  addXp(xp);
  Cloud.event('exam', { grade, pts, max, pct, wrong: Cloud.wrongOf(run.answers) });
  if (!state.examBest || +grade < +state.examBest) state.examBest = grade;
  if (+grade <= 2) award('exam2');
  if (grade === '1') award('exam1');
  if (+grade <= 2) grantTickets(1);
  save();
  const wrong = run.answers.filter(a => !a.write && !a.ok);
  const ready = examDay && EXAM && daysUntil(EXAM.date) >= 0 ? `Du bist bereit für ${examDay}.` : 'Du bist bestens vorbereitet.';
  const [headline, advice] = { 1: ['Sehr gut!', ready], 2: ['Gut!', 'Schau dir die Fehler unten noch einmal an.'], 3: ['Befriedigend', 'Die Fehlerkiste hilft dir, die Lücken zu schließen.'], 4: ['Ausreichend', 'Übe die Welten nochmal, in denen du Fehler hattest.'], 5: ['Da geht noch was', 'Mach die Lernkarten nochmal und probiere es dann erneut.'], 6: ['Kein Problem, dafür ist die Probe da', 'Starte am besten mit den Lernkarten.'] }[grade];
  openStage(`<div class="result">
    <p class="hand">Probe-${examName} · ${mins} Min.</p>
    <div class="grade">${grade}</div>
    <h1>${headline}</h1>
    <p class="lead" style="margin:10px auto">${String(pts).replace('.', ',')} von ${max} Punkten (${pct} %). ${advice}</p>
    ${split}
    <div class="rewards"><div class="reward">+${xp} XP</div>${+grade <= 2 ? `<div class="reward">${ICON.ticket}+2</div>` : ''}</div>
    <div class="actions"><button class="btn primary" id="toMap">Zum Lernpfad</button><button class="btn" id="again">Neue Probe</button></div>
    ${wrong.length ? `<h2 class="section-title" style="text-align:left">Das solltest du dir nochmal anschauen</h2>
      <div class="options" style="text-align:left">${wrong.map(a => `<div class="opt" style="display:block;cursor:default"><b>${a.it.kind === 'swipe' ? a.it.t : (a.it.lead ? a.it.lead + ' ' : '') + String(a.it.q).replace(/<details[\s\S]*?<\/details>/g, '')}</b><br>
      <span class="muted">${a.given ? `Deine Antwort: ${esc(a.given)}. ` : ''}${itemSolution(a.it)} ${a.it.x || ''}</span></div>`).join('')}</div>
      <p class="muted">Diese Fragen liegen jetzt in deiner Fehlerkiste.</p>` : ''}
  </div>`);
  $('#toMap').onclick = () => { closeStage(); render(); };
  $('#again').onclick = () => startExam();
  if (+grade <= 2) { Sound.fanfare(); Confetti.burst(220); } else Sound.tone(500, .2);
}
