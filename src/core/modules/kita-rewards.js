// Rewards of the Kita shell (modules/kita.js): the sticker book with scenes, painting by
// numbers and a figure to dress up.
//
//   APP.stickers  [{ id, img, say }]          one sticker per finished round, new ones first
//   APP.scenes    [{ id, img, say }]          backgrounds to stick them on
//   APP.paintings [{ id, vb, regions: [[n, '<path d=…/>', labelX, labelY, size?]], deco }]
//   APP.paintColors { name: '#hex' }          colors by name; a painting maps its numbers to names in
//                                             pic.colors { n: name } (voice keys n<k>, col-<name>, here-<n>)
//   APP.dressup   { icon, render(cfg), slots: [{ id, icon, items: [{ id, stars, swatch }] }], defaults }
// A new painting costs one ticket (shown as a painting card); finished ones stay in the gallery.

// ---------------------------------------------------------------------------
// Sticker book
// ---------------------------------------------------------------------------
const KitaStickers = {
  sel: -1,

  give() {
    const d = kitaData();
    const fresh = APP.stickers.filter(s => !d.stickers[s.id]);
    const s = pick(fresh.length ? fresh : APP.stickers);
    const isNew = !d.stickers[s.id];
    d.stickers[s.id] = (d.stickers[s.id] || 0) + 1;
    d.last = s.id;
    return { id: s.id, isNew };
  },
  byId: id => APP.stickers.find(s => s.id === id),

  tabsHtml(arg) {
    return `<div class="ktabs">${APP.scenes.map((sc, i) => `<button class="ktab ${arg === i ? 'on' : ''}" data-scene="${i}" style="background-image:url(${sc.img})" aria-label="Bild ${i + 1}"></button>`).join('')}
      <button class="ktab grid ${arg === 'all' ? 'on' : ''}" data-scene="all" aria-label="Alle Sticker">${KITA_ICON.grid}</button></div>`;
  },

  html(arg = 0) {
    const d = kitaData();
    if (arg === 'all') {
      return `${this.tabsHtml(arg)}<div class="kcollection">${APP.stickers.map(s => `<button class="kst ${d.stickers[s.id] ? 'own' : ''}" data-st="${s.id}">
        <img src="${s.img}" alt="" loading="lazy">${d.stickers[s.id] > 1 ? `<b>${d.stickers[s.id]}</b>` : ''}</button>`).join('')}</div>`;
    }
    const sc = APP.scenes[arg], placed = d.scenes[sc.id] || [];
    const own = APP.stickers.filter(s => d.stickers[s.id]);
    return `${this.tabsHtml(arg)}
      <div class="kboard" id="kBoard" style="background-image:url(${sc.img})">${placed.map((p, i) => this.placedHtml(p, i)).join('')}</div>
      <div class="kboard-tools" id="kTools"><button class="kicon" data-tool="minus" aria-label="Kleiner">${KITA_ICON.minus}</button>
        <button class="kicon" data-tool="plus" aria-label="Größer">${KITA_ICON.plus}</button>
        <button class="kicon" data-tool="trash" aria-label="Wegnehmen">${KITA_ICON.trash}</button></div>
      <div class="ktray">${own.length ? own.map(s => `<button class="ktray-st" data-add="${s.id}"><img src="${s.img}" alt=""></button>`).join('')
        : `<button class="kicon speak" data-say="no-stickers">${KITA_ICON.speak}</button>`}</div>`;
  },
  placedHtml(p, i) {
    const s = this.byId(p.s);
    return s ? `<img class="kplaced ${i === this.sel ? 'sel' : ''}" data-p="${i}" src="${s.img}" alt="" draggable="false" style="left:${p.x}%;top:${p.y}%;width:${p.w}%">` : '';
  },

  bind(arg = 0) {
    $$('[data-scene]').forEach(b => b.onclick = () => {
      const v = b.dataset.scene === 'all' ? 'all' : +b.dataset.scene;
      this.sel = -1; Kita.go('stickers', v);
      if (v !== 'all' && APP.scenes[v].say) Voice.say(APP.scenes[v].say);
    });
    if (arg === 'all') {
      $$('[data-st]').forEach(b => b.onclick = () => {
        const s = this.byId(b.dataset.st);
        if (kitaData().stickers[s.id]) { kSparkleAt(b); Voice.say(s.say); } else Voice.say('sticker-missing');
      });
      return;
    }
    const d = kitaData(), sc = APP.scenes[arg];
    const list = () => (d.scenes[sc.id] = d.scenes[sc.id] || []);
    const board = $('#kBoard');
    const redraw = () => { board.innerHTML = list().map((p, i) => this.placedHtml(p, i)).join(''); bindPlaced(); $('#kTools').classList.toggle('on', this.sel >= 0); };
    $$('[data-add]').forEach(b => b.onclick = () => {
      if (list().length >= 40) list().shift();
      list().push({ s: b.dataset.add, x: 35 + Math.random() * 30, y: 35 + Math.random() * 30, w: 18 });
      this.sel = list().length - 1; save(); redraw(); kSound.pop();
      Voice.say(this.byId(b.dataset.add).say);
    });
    $$('[data-tool]').forEach(b => b.onclick = () => {
      const p = list()[this.sel]; if (!p) return;
      if (b.dataset.tool === 'plus') p.w = Math.min(45, p.w * 1.2);
      if (b.dataset.tool === 'minus') p.w = Math.max(8, p.w / 1.2);
      if (b.dataset.tool === 'trash') { list().splice(this.sel, 1); this.sel = -1; }
      save(); redraw(); kSound.pop();
    });
    const bindPlaced = () => $$('.kplaced', board).forEach(img => {
      img.onpointerdown = e => {
        e.preventDefault();
        const i = +img.dataset.p, p = list()[i];
        // The touched sticker comes to the front.
        list().splice(i, 1); list().push(p); this.sel = list().length - 1;
        redraw();
        const el = $(`.kplaced[data-p="${this.sel}"]`, board), r = board.getBoundingClientRect();
        const move = ev => {
          p.x = clamp((ev.clientX - r.left) / r.width * 100, 0, 100);
          p.y = clamp((ev.clientY - r.top) / r.height * 100, 0, 100);
          el.style.left = p.x + '%'; el.style.top = p.y + '%';
        };
        const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); save(); };
        addEventListener('pointermove', move); addEventListener('pointerup', up);
      };
    });
    bindPlaced();
    $('#kTools').classList.toggle('on', this.sel >= 0);
    if (!Object.keys(d.stickers).length) Voice.say('no-stickers');
  },
};

// ---------------------------------------------------------------------------
// Painting by numbers
// ---------------------------------------------------------------------------
const KitaPaint = {
  svg(pic, fills, labels) {
    return `<svg viewBox="${pic.vb}" class="kpic-svg">${pic.regions.map(([n, el], i) => `<g class="kreg ${fills[i] ? 'filled' : ''}" data-r="${i}" fill="${fills[i] ? this.color(pic, n) : '#FFFFFF'}">${el}</g>`).join('')}
      ${pic.deco || ''}
      ${labels ? pic.regions.map(([n, , lx, ly, size], i) => fills[i] ? '' : `<text class="klabel" data-l="${i}" x="${lx}" y="${ly}" font-size="${size || 11}">${n}</text>`).join('') : ''}</svg>`;
  },

  color: (pic, n) => APP.paintColors[pic.colors[n]],

  galleryHtml() {
    const d = kitaData();
    return `<div class="kgallery">${APP.paintings.map(pic => {
      const p = d.paint[pic.id] || {};
      const fills = p.done ? Object.fromEntries(pic.regions.map((_, i) => [i, true])) : p.fills || {};
      return `<button class="kpaint-card ${p.done ? 'done' : ''} ${p.open ? 'open' : ''}" data-pic="${pic.id}">${this.svg(pic, fills, false)}
        ${p.done ? `<span class="kbadge ok">${ICON.check}</span>` : p.open ? '' : `<span class="kbadge">${KITA_ICON.palette}</span>`}</button>`;
    }).join('')}</div>`;
  },
  bindGallery() {
    $$('[data-pic]').forEach(b => b.onclick = () => {
      const id = b.dataset.pic, d = kitaData(), p = d.paint[id];
      if (p && p.open) return this.open(id);
      if (Cloud.parentMode) { d.paint[id] = { fills: {}, open: true }; return this.open(id); }
      if (state.tickets > 0) {
        state.tickets--; d.paint[id] = { fills: {}, open: true, done: !!(p && p.done) };
        save(); kSound.chime(); return this.open(id);
      }
      b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 500);
      Voice.say('need-ticket');
    });
  },

  open(id) {
    if (!Cloud.mayPlay()) return;
    const pic = APP.paintings.find(x => x.id === id), d = kitaData(), p = d.paint[id];
    const nums = [...new Set(pic.regions.map(r => r[0]))].sort((a, b) => a - b);
    let sel = nums.find(n => pic.regions.some((r, i) => r[0] === n && !p.fills[i])) || nums[0];
    Voice.stop();
    closeGame();
    Cloud.gameStarted('paint', 'Malen nach Zahlen');
    const st = document.createElement('div');
    st.className = 'game-stage kpaint-stage'; st.id = 'gameStage';
    document.body.appendChild(st);
    document.body.style.overflow = 'hidden';
    const draw = () => {
      st.innerHTML = `<div class="kstage-top"><button class="kicon" id="kPaintBack" aria-label="Zurück">${KITA_ICON.back}</button><span></span>
        <button class="kfairy" id="kPaintSay" aria-label="Nochmal hören"><img src="${APP.fairyImg}" alt=""><span>${KITA_ICON.speak}</span></button></div>
        <div class="kpaint">${this.svg(pic, p.fills, true)}</div>
        <div class="kpalette">${nums.map(n => {
        const left = pic.regions.some((r, i) => r[0] === n && !p.fills[i]);
        return `<button class="kcolor ${n === sel ? 'on' : ''} ${left ? '' : 'used'}" data-n="${n}" style="--c:${this.color(pic, n)}"><span>${n}</span></button>`;
      }).join('')}</div>`;
      $('#kPaintBack').onclick = () => { closeGame(); Kita.render(); };
      $('#kPaintSay').onclick = () => Voice.say('paint-pick');
      $$('.kcolor', st).forEach(b => b.onclick = () => { sel = +b.dataset.n; Voice.say('n' + sel, 'col-' + pic.colors[sel]); $$('.kcolor', st).forEach(x => x.classList.toggle('on', x === b)); });
      $$('.kreg', st).forEach(g => g.onclick = e => {
        const i = +g.dataset.r, n = pic.regions[i][0];
        if (p.fills[i]) return;
        if (n !== sel) {
          kSound.soft(); Voice.say('here-' + n);
          const l = $(`.klabel[data-l="${i}"]`, st); if (l) { l.classList.remove('flash'); void l.getBBox(); l.classList.add('flash'); }
          return;
        }
        p.fills[i] = true; save();
        g.setAttribute('fill', this.color(pic, n)); g.classList.add('filled');
        const l = $(`.klabel[data-l="${i}"]`, st); if (l) l.remove();
        kSound.pop(); kSparkle(e.clientX, e.clientY, 6);
        if (!pic.regions.some((r, j) => r[0] === n && !p.fills[j])) {
          const b = $(`.kcolor[data-n="${n}"]`, st); if (b) b.classList.add('used');
        }
        if (pic.regions.every((_, j) => p.fills[j])) this.finish(pic, p, st);
      });
    };
    draw();
    Voice.say(Object.keys(p.fills).length ? ['n' + sel, 'col-' + pic.colors[sel]] : 'paint-pick');
  },

  finish(pic, p, st) {
    p.done = true; p.open = false; save();
    kSound.chime(); Confetti.burst(160);
    $('.kpalette', st).innerHTML = `<button class="kbig go pulse" id="kPaintDone" aria-label="Fertig">${ICON.check}</button>`;
    Voice.say('paint-done');
    $('#kPaintDone').onclick = () => { closeGame(); Kita.go('paint'); };
  },
};

// ---------------------------------------------------------------------------
// Dressing up a figure
// ---------------------------------------------------------------------------
const KitaDress = {
  cfg() {
    const d = kitaData();
    d.dress = Object.assign({}, APP.dressup.defaults, d.dress);
    return d.dress;
  },
  allItems: () => APP.dressup.slots.flatMap(s => s.items),
  newlyOpen(prevTotal) {
    const now = totalStars();
    return this.allItems().some(it => it.stars > prevTotal && it.stars <= now);
  },

  html(slot = 0) {
    const cfg = this.cfg(), s = APP.dressup.slots[slot] || APP.dressup.slots[0], stars = totalStars();
    return `<div class="kdress-view" id="kDressView">${APP.dressup.render(cfg)}</div>
      <div class="kslots">${APP.dressup.slots.map((x, i) => `<button class="kslot ${i === slot ? 'on' : ''}" data-slot="${i}">${x.icon}</button>`).join('')}</div>
      <div class="kitems">${s.items.map(it => {
      const locked = !Cloud.parentMode && stars < it.stars;
      return `<button class="kitem ${cfg[s.id] === it.id ? 'on' : ''} ${locked ? 'locked' : ''}" data-item="${it.id}">${it.swatch}
          ${locked ? `<span class="klock">${KITA_ICON.lock}<b>${it.stars}</b></span>` : ''}</button>`;
    }).join('')}</div>`;
  },
  bind(slot = 0) {
    const s = APP.dressup.slots[slot] || APP.dressup.slots[0];
    $$('[data-slot]').forEach(b => b.onclick = () => { kSound.pop(); Kita.go('dress', +b.dataset.slot); });
    $$('[data-item]').forEach(b => b.onclick = () => {
      if (b.classList.contains('locked')) { b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 500); Voice.say('locked'); return; }
      this.cfg()[s.id] = b.dataset.item; save();
      $('#kDressView').innerHTML = APP.dressup.render(this.cfg());
      $$('[data-item]').forEach(x => x.classList.toggle('on', x === b));
      kSound.pop(); kSparkleAt($('#kDressView'));
    });
  },
};
