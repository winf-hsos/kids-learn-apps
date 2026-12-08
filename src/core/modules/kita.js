// Kita shell: a picture-first, voice-first app for children who cannot read yet.
//
// An app switches it on with "modules": ["kita", ...] and APP.shell = Kita. Instead of the
// learning path with text, the child sees big picture tiles, and a recorded voice says every
// task (VOICE in the app, recorded by tools/tts.py as "say/<key>", played with Voice.say).
// The engine's bookkeeping stays the same: every level is a round of a few tasks, stars are
// stored per level, new stars fill the ticket bank and the parents' day view gets an event.
//
// The app provides:
//   APP.topics   worlds { id, title, img, glyph, say, levels: [{ title, icon, group, kind, n, ...params }] }
//   KITA_TASKS   (this file and kita-tasks.js) builds the tasks of a level kind
//   APP.stickers [{ id, img, say }]  rewards, one per finished round
//   APP.scenes   [{ id, img, say }]  backgrounds of the sticker book
//   APP.paintings, APP.dressup       the reward games (kita-rewards.js)
//   APP.objects  { key: { e: emoji, say } } things to count
// Effects follow the sound switch; the voice is the content and always speaks.

const Voice = (() => {
  const el = typeof Audio === 'undefined' ? null : new Audio();
  let token = 0;
  const text = key => (typeof VOICE !== 'undefined' && VOICE[key]) || '';
  function playOne(key) {
    return new Promise(res => {
      const src = AUDIO['say/' + key];
      if (src && el) {
        el.onended = res; el.onerror = res;
        el.src = src; el.play().catch(res);
        return;
      }
      // Not recorded yet: the browser's own voice, so a new task still speaks.
      const t = text(key);
      if (!t || !('speechSynthesis' in window)) return res();
      const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = .95;
      u.onend = res; u.onerror = res; speechSynthesis.speak(u);
    });
  }
  function stop() {
    token++;
    if (el) { el.onended = null; el.onerror = null; el.pause(); }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }
  // Plays the keys one after another; resolves true when all were heard, false when cut off.
  async function say(...keys) {
    stop();
    const my = token;
    for (const k of keys.flat()) {
      if (!k) continue;
      await playOne(k);
      if (my !== token) return false;
      await sleep(120);
    }
    return my === token;
  }
  // Loads the first recordings of a task ahead, so the voice starts without a gap.
  function preload(keys) { keys.flat().forEach(k => { const s = AUDIO['say/' + k]; if (s) { const a = new Audio(); a.preload = 'auto'; a.src = s; } }); }
  return { say, stop, preload, text };
})();

// The child's collection and creations, next to the engine's state.
function kitaData() {
  state.kita = Object.assign({ stickers: {}, scenes: {}, paint: {}, dress: {}, last: null }, state.kita || {});
  return state.kita;
}

const KITA_ICON = {
  home: `<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>`,
  back: `<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  next: `<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  again: `<svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.1-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M18.5 2.5v5h-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  speak: `<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  play: `<svg viewBox="0 0 24 24"><path d="M8 4.5v15l12-7.5z" fill="currentColor"/></svg>`,
  palette: `<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2 0-1.4-1.2-1.6-1.2-2.8 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.2-4-7.5-9-7.5z" fill="#FFF6E9" stroke="#B06A2A" stroke-width="1.6"/><circle cx="7.5" cy="11" r="1.7" fill="#E8435A"/><circle cx="10" cy="7" r="1.7" fill="#F7C21B"/><circle cx="14.5" cy="7" r="1.7" fill="#3E8EF0"/><circle cx="17.5" cy="10.5" r="1.7" fill="#3DBB6C"/></svg>`,
  gift: `<svg viewBox="0 0 64 64"><rect x="8" y="26" width="48" height="32" rx="4" fill="#F27AB0"/><rect x="5" y="17" width="54" height="12" rx="3" fill="#F9A3CB"/><rect x="28" y="17" width="8" height="41" fill="#FFD84D"/><path d="M32 17c-6-11-17-9-13-2 2 3 8 3 13 2zm0 0c6-11 17-9 13-2-2 3-8 3-13 2z" fill="#FFD84D" stroke="#E0A800" stroke-width="1.5"/></svg>`,
  lock: `<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`,
  trash: `<svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  plus: `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>`,
  minus: `<svg viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>`,
  grid: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor"/><rect x="13" y="3" width="8" height="8" rx="2" fill="currentColor"/><rect x="3" y="13" width="8" height="8" rx="2" fill="currentColor"/><rect x="13" y="13" width="8" height="8" rx="2" fill="currentColor"/></svg>`,
};
const kStar = (on, cls = '') => `<svg class="kstar ${on ? 'on' : ''} ${cls}" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;
const kStars = (n, max = 3) => `<span class="kstars">${Array.from({ length: max }, (_, i) => kStar(i < n)).join('')}</span>`;

// Praise and encouragement; the app records these keys (ok1.., again1..).
const kPraise = () => `ok${1 + Math.floor(Math.random() * (APP.praiseCount || 8))}`;
const kAgain = () => `again${1 + Math.floor(Math.random() * (APP.againCount || 3))}`;

// Little sparkles at a point (screen coordinates), for every right answer.
function kSparkle(x, y, n = 10) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    s.className = 'ksparkle';
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 60;
    s.style.left = x + 'px'; s.style.top = y + 'px';
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
    s.style.background = pick(['#FFD84D', '#F27AB0', '#8FD3FF', '#B99CFF', '#7FE0B0']);
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
}
const kSparkleAt = el => { const r = el.getBoundingClientRect(); kSparkle(r.left + r.width / 2, r.top + r.height / 2); };
const kSound = {
  pop() { if (state.sound) Sound.tone(880, .07, 'sine', .12, 0, 1320); },
  soft() { if (state.sound) Sound.tone(260, .16, 'sine', .1, 0, 200); },
  chime() { if (state.sound) [784, 988, 1175, 1568].forEach((f, i) => Sound.tone(f, .2, 'triangle', .1, i * .09)); },
  right() { if (state.sound) Sound.right(); },
};

// ---------------------------------------------------------------------------
// Shell
// ---------------------------------------------------------------------------
const Kita = {
  view: { name: 'home' },
  started: false,

  boot() {
    document.body.classList.add('kita');
    kitaData();
    this.render();
    if (!Cloud.parentMode) this.splash();
  },

  // A big play button on every start: the first tap also allows the browser to play sound.
  splash() {
    const d = document.createElement('div');
    d.className = 'ksplash';
    d.innerHTML = `<img src="${APP.fairyImg || ''}" alt=""><button class="kbig go pulse" aria-label="Los geht's">${KITA_ICON.play}</button>`;
    document.body.appendChild(d);
    d.onclick = () => {
      d.remove(); this.started = true;
      const first = !state.seenIntro; state.seenIntro = true; save();
      Voice.say(first ? 'welcome' : 'hello');
    };
  },

  status() { const c = $('#kTop'); if (c) c.innerHTML = this.topHtml(); this.bindTop(); },

  topHtml() {
    const back = this.view.name === 'home'
      ? (MANIFEST.hubUrl ? `<a class="kicon faint" href="${MANIFEST.hubUrl}" aria-label="Alle Lernapps">${ICON.apps}</a>` : '<span></span>')
      : `<button class="kicon" data-go="home" aria-label="Zurück">${KITA_ICON.home}</button>`;
    return `${back}<span class="kchips"><span class="kchip" data-say="my-stars" title="Sterne">${kStar(true)}<b>${totalStars()}</b></span>
      <span class="kchip" data-say="my-tickets" title="Malkarten">${KITA_ICON.palette}<b>${state.tickets}</b></span></span>
      <button class="kicon" id="kSound" aria-label="Ton an/aus">${state.sound ? ICON.soundOn : ICON.soundOff}</button>`;
  },
  bindTop() {
    const s = $('#kSound'); if (s) s.onclick = () => { state.sound = !state.sound; save(); this.status(); };
    $$('#kTop [data-go]').forEach(b => b.onclick = () => { Voice.stop(); this.go(b.dataset.go); });
    $$('#kTop [data-say]').forEach(b => b.onclick = () => Voice.say(b.dataset.say));
  },

  go(name, arg) {
    this.view = { name, arg };
    this.render();
    scrollTo(0, 0);
  },

  render() {
    const m = $('#main');
    if (!m) return;
    const v = this.view.name;
    const body = v === 'world' ? this.worldHtml(this.view.arg)
      : v === 'stickers' ? KitaStickers.html(this.view.arg)
        : v === 'paint' ? KitaPaint.galleryHtml()
          : v === 'dress' ? KitaDress.html(this.view.arg)
            : this.homeHtml();
    m.innerHTML = `<div class="ktop" id="kTop">${this.topHtml()}</div>${body}`;
    this.bindTop();
    $$('#main [data-say]').forEach(b => { if (!b.closest('#kTop')) b.addEventListener('click', () => Voice.say(b.dataset.say)); });
    if (v === 'home') this.bindHome();
    if (v === 'world') this.bindWorld(this.view.arg);
    if (v === 'stickers') KitaStickers.bind(this.view.arg);
    if (v === 'paint') KitaPaint.bindGallery();
    if (v === 'dress') KitaDress.bind(this.view.arg);
  },

  worldStars(ti) { return WORLDS[ti].levels.reduce((s, _, l) => s + starsOf(ti, l), 0); },

  homeHtml() {
    const worlds = WORLDS.map((t, ti) => {
      const got = this.worldStars(ti), max = t.levels.length * 3;
      return `<button class="ktile world" data-world="${ti}" style="--tc:${t.color || 'var(--accent)'}">
        <img src="${t.img}" alt="" loading="lazy"><span class="kglyph">${t.glyph || ''}</span>
        <span class="kmeter"><i style="width:${Math.round(got / max * 100)}%"></i></span></button>`;
    }).join('');
    const own = Object.keys(kitaData().stickers).length;
    const plays = [
      { id: 'stickers', img: APP.stickerBookImg, badge: `${own}/${APP.stickers.length}` },
      { id: 'paint', img: APP.paintImg, badge: `${KITA_ICON.palette}${state.tickets}` },
      { id: 'dress', img: APP.dressImg, badge: '' },
    ].map(p => `<button class="ktile play" data-play="${p.id}"><img src="${p.img}" alt="" loading="lazy">${p.badge ? `<span class="kbadge">${p.badge}</span>` : ''}</button>`).join('');
    return `<div class="khero"><img src="${APP.heroImg}" alt=""><button class="kicon speak" data-say="home" aria-label="Vorlesen">${KITA_ICON.speak}</button></div>
      <div class="kgrid worlds">${worlds}</div>
      <div class="kgrid plays">${plays}</div>`;
  },
  bindHome() {
    $$('[data-world]').forEach(b => b.onclick = () => { const ti = +b.dataset.world; Voice.say(WORLDS[ti].say); this.go('world', ti); });
    $$('[data-play]').forEach(b => b.onclick = () => {
      const id = b.dataset.play;
      if (id === 'paint' && !Cloud.mayPlay()) return;
      Voice.say(id + '-open'); this.go(id);
    });
  },

  // The next level to suggest: the first without stars, else the first without three stars.
  suggested(ti) {
    const ls = WORLDS[ti].levels;
    let l = ls.findIndex((_, i) => !starsOf(ti, i));
    if (l < 0) l = ls.findIndex((_, i) => starsOf(ti, i) < 3);
    return l;
  },

  worldHtml(ti) {
    const t = WORLDS[ti], next = this.suggested(ti);
    const groups = [];
    t.levels.forEach((lv, l) => {
      let g = groups.find(x => x.name === (lv.group || ''));
      if (!g) groups.push(g = { name: lv.group || '', levels: [] });
      g.levels.push(l);
    });
    return `<div class="kworld-head" style="--tc:${t.color || 'var(--accent)'}"><img src="${t.img}" alt=""><span class="kglyph">${t.glyph || ''}</span>
      <button class="kicon speak" data-say="${t.say}" aria-label="Vorlesen">${KITA_ICON.speak}</button></div>
      ${groups.map(g => `<div class="kgroup">${g.name ? `<div class="kgroup-name">${g.name}</div>` : ''}<div class="klevels">${g.levels.map(l => {
      const lv = t.levels[l], s = starsOf(ti, l);
      return `<button class="klevel ${l === next ? 'next' : ''} ${s ? 'done' : ''}" data-level="${l}" style="--tc:${t.color || 'var(--accent)'}">
          <span class="kicon-lv">${lv.icon || l + 1}</span>${kStars(s)}</button>`;
    }).join('')}</div></div>`).join('')}`;
  },
  bindWorld(ti) {
    $$('[data-level]').forEach(b => b.onclick = () => { Voice.stop(); KitaRound.start(ti, +b.dataset.level); });
  },
};

// ---------------------------------------------------------------------------
// A round: a few tasks of one level, then stars and a sticker
// ---------------------------------------------------------------------------
// A task is either a choice task { say, scene, options: [{ html, ok, say, label }], solve, right, label }
// or an own task { say, mount(el, done) } that calls done(firstTry) when it is solved.
const KITA_TASKS = {};

const KitaRound = {
  run: null,

  start(ti, l) {
    const lv = WORLDS[ti].levels[l];
    this.run = { ti, l, lv, i: 0, n: lv.n || 5, first: 0, wrong: [], used: new Set(), tips: {} };
    this.open();
    this.next();
  },

  open() {
    this.close();
    const st = document.createElement('div');
    st.className = 'kstage'; st.id = 'kStage';
    document.body.appendChild(st);
    document.body.style.overflow = 'hidden';
    return st;
  },
  close() {
    Voice.stop();
    const st = $('#kStage'); if (st) st.remove();
    document.body.style.overflow = '';
    if (this.cleanup) { this.cleanup(); this.cleanup = null; }
  },

  // A new task that differs from the ones already in this round (by its id).
  make() {
    const r = this.run, gen = KITA_TASKS[r.lv.kind];
    let t = null;
    for (let k = 0; k < 30; k++) { t = gen(r.lv, r); if (!r.used.has(t.id)) break; }
    r.used.add(t.id);
    return t;
  },

  progressHtml() {
    const r = this.run;
    return `<div class="kprog">${Array.from({ length: r.n }, (_, i) => `<i class="${i < r.i ? 'on' : i === r.i ? 'cur' : ''}"></i>`).join('')}</div>`;
  },

  next() {
    const r = this.run;
    if (r.i >= r.n) return this.finish();
    const t = this.make();
    r.task = t;
    const st = $('#kStage');
    st.innerHTML = `<div class="kstage-top"><button class="kicon" id="kQuit" aria-label="Zurück">${KITA_ICON.back}</button>${this.progressHtml()}
      <button class="kfairy" id="kRepeat" aria-label="Nochmal hören"><img src="${APP.fairyImg}" alt=""><span>${KITA_ICON.speak}</span></button></div>
      <div class="ktask" id="kTask"></div>`;
    $('#kQuit').onclick = () => { this.close(); Kita.render(); };
    $('#kRepeat').onclick = () => { Voice.say(t.say); if (t.onRepeat) t.onRepeat(); };
    const el = $('#kTask');
    if (t.mount) {
      this.cleanup = t.mount(el, ok => this.solved(ok, t));
    } else {
      this.choice(el, t);
    }
    Voice.preload([t.say]);
    if (t.say && !t.silentStart) Voice.say(t.say);
  },

  choice(el, t) {
    el.innerHTML = `<div class="kscene ${t.sceneClass || ''}">${t.scene || ''}</div>
      <div class="kopts ${t.optClass || ''}">${t.options.map((o, i) => `<button class="kopt" data-i="${i}">${o.html}</button>`).join('')}</div>`;
    if (t.bind) t.bind(el);
    let tries = 0, done = false;
    $$('.kopt', el).forEach(b => b.onclick = () => {
      if (done) return;
      const o = t.options[+b.dataset.i];
      if (o.ok) {
        done = true;
        b.classList.add('right'); kSparkleAt(b); kSound.right();
        if (tries === 0) this.run.first++;
        Voice.say(t.right ? [kPraise(), t.right].flat() : kPraise()).then(() => setTimeout(() => this.solvedChoice(), 250));
        // Never wait for long: a cut-off voice or a slow device still moves on.
        this.run.guard = setTimeout(() => this.solvedChoice(), 6000);
        return;
      }
      tries++;
      if (tries === 1) this.run.wrong.push(`${t.label}${o.label ? ` (getippt: ${o.label})` : ''}`);
      b.classList.add('wrong'); b.disabled = true; kSound.soft();
      setTimeout(() => b.classList.remove('wrong'), 500);
      const right = $$('.kopt', el).find(x => t.options[+x.dataset.i].ok);
      if (tries >= 2) { right.classList.add('hint'); Voice.say([o.say, t.solve || t.say].flat()); }
      else Voice.say([o.say, kAgain()].flat());
    });
  },

  solvedChoice() {
    const r = this.run;
    if (!r || r.solvedAt === r.i) return;
    r.solvedAt = r.i;
    clearTimeout(r.guard);
    r.i++;
    this.next();
  },

  // Own tasks (tracing, connecting dots) report here.
  solved(firstTry, t) {
    const r = this.run;
    if (firstTry) r.first++; else r.wrong.push(t.label);
    if (this.cleanup) { this.cleanup(); this.cleanup = null; }
    setTimeout(() => { r.i++; this.next(); }, 300);
  },

  starsFor(first, n) { return first >= n ? 3 : first >= n - 2 ? 2 : 1; },

  finish() {
    const r = this.run, { ti, l, lv } = r;
    const stars = this.starsFor(r.first, r.n);
    const k = levelKey(ti, l), prev = state.levels[k] || { stars: 0 };
    const wasDone = worldDone(ti), prevTotal = totalStars();
    const newStars = Math.max(0, stars - prev.stars);
    const pct = Math.round(r.first / r.n * 100);
    state.levels[k] = { stars: Math.max(prev.stars, stars), best: Math.max(prev.best || 0, pct) };
    state.starBank = (state.starBank || 0) + newStars;
    let earned = grantTickets(Math.floor(state.starBank / STARS_PER_TICKET));
    state.starBank %= STARS_PER_TICKET;
    const worldNow = !wasDone && worldDone(ti);
    if (worldNow) earned += grantTickets(1);
    Cloud.event('level', { world: WORLDS[ti].title, title: lv.title, type: 'kita', stars, prev: prev.stars, pct, right: r.first, total: r.n, wrong: r.wrong.slice(0, 12) });
    const sticker = KitaStickers.give();
    addXp(15 + stars * 10 + r.first * 5);
    save();
    this.result({ stars, earned, sticker, worldNow, prevTotal });
  },

  result({ stars, earned, sticker, worldNow, prevTotal }) {
    const r = this.run, { ti, l } = r;
    const hasNext = l + 1 < WORLDS[ti].levels.length;
    const st = $('#kStage');
    st.innerHTML = `<div class="kresult">
      <div class="kbigstars">${[0, 1, 2].map(i => kStar(false, 's' + i)).join('')}</div>
      <button class="kgift" id="kGift" aria-label="Geschenk öffnen">${KITA_ICON.gift}</button>
      <div class="kprize" id="kPrize" hidden></div>
      <div class="kactions" id="kActions" hidden>
        <button class="kbig" id="kAgain" aria-label="Nochmal">${KITA_ICON.again}</button>
        <button class="kbig" id="kMap" aria-label="Zur Welt">${KITA_ICON.home}</button>
        ${hasNext ? `<button class="kbig go" id="kNext" aria-label="Weiter">${KITA_ICON.next}</button>` : ''}
      </div></div>`;
    const svgs = $$('.kbigstars .kstar', st);
    for (let i = 0; i < stars; i++) setTimeout(() => { svgs[i].classList.add('on'); if (state.sound) Sound.tone(700 + i * 200, .15, 'triangle', .14); }, 350 + i * 380);
    setTimeout(() => { if (stars >= 2) Confetti.burst(stars === 3 ? 160 : 80); }, 350 + stars * 380);
    Voice.say('round' + stars, 'gift');
    const gift = $('#kGift');
    gift.classList.add('pulse');
    gift.onclick = async () => {
      gift.hidden = true;
      const p = $('#kPrize');
      const s = APP.stickers.find(x => x.id === sticker.id);
      p.innerHTML = `<img class="kprize-img" src="${s.img}" alt="">${earned ? `<div class="kprize-ticket">${KITA_ICON.palette}<b>+${earned}</b></div>` : ''}`;
      p.hidden = false; kSound.chime(); Confetti.burst(90); kSparkleAt(p);
      $('#kActions').hidden = false;
      await Voice.say(sticker.isNew ? 'sticker-new' : 'sticker-again', s.say, earned ? 'ticket' : null, worldNow ? 'world-done' : null);
    };
    $('#kAgain').onclick = () => { Voice.stop(); this.start(ti, l); };
    $('#kMap').onclick = () => { this.close(); Kita.go('world', ti); };
    const nx = $('#kNext'); if (nx) nx.onclick = () => { Voice.stop(); this.start(ti, l + 1); };
    Kita.status();
    // The unicorn's wardrobe opens new things at star thresholds; say so when one opens.
    if (APP.dressup && KitaDress.newlyOpen(prevTotal)) setTimeout(() => { const b = $('#kActions'); if (b && !$('#kDressNew')) b.insertAdjacentHTML('beforeend', `<button class="kbig pink" id="kDressNew" aria-label="Einhorn">${APP.dressup.icon || ''}</button>`); const d = $('#kDressNew'); if (d) d.onclick = () => { this.close(); Kita.go('dress'); Voice.say('dress-new'); }; }, 400);
  },
};

// ---------------------------------------------------------------------------
// Shared pieces of choice tasks
// ---------------------------------------------------------------------------
// Three different numbers from lo..hi, one of them the answer.
function kNumberOptions(answer, lo, hi, count = 3) {
  const pool = [];
  for (let d = 1; pool.length < count - 1 && d <= hi - lo + 2; d++) {
    [answer - d, answer + d].forEach(v => { if (v >= lo && v <= hi && pool.length < count - 1 && !pool.includes(v)) pool.push(v); });
  }
  return shuffle([answer, ...shuffle(pool)]);
}
// Objects that a child can tap one after another; each tap counts aloud.
function kCountable(items, cls = '') {
  return `<div class="kobjs ${cls}">${items.map(e => `<span class="kobj" data-obj>${e}</span>`).join('')}</div>`;
}
function kBindCounting(el) {
  let c = 0;
  $$('[data-obj]', el).forEach(o => o.addEventListener('click', () => {
    if (o.dataset.n) { Voice.say('n' + o.dataset.n); return; }
    c++; o.dataset.n = c;
    o.insertAdjacentHTML('beforeend', `<b class="kcount">${c}</b>`);
    kSound.pop(); Voice.say('n' + c);
  }));
}
