/* FlipKin · landing conceito 2: imagens por língua, carrosséis e o console jogável com som. */
(function () {
  'use strict';
  var FKV = '__V__';  // trocado pela versão na publicação
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'pt', tr = function (k) { return k; };

  /* ---------- aparecer ao rolar ---------- */
  if (!reduce) {
    var rv = [].slice.call(document.querySelectorAll('.sec .wrap > *'));
    rv.forEach(function (el) { el.classList.add('reveal'); });
    var check = function () {
      var lim = window.innerHeight * 0.94;
      rv = rv.filter(function (el) { if (el.getBoundingClientRect().top < lim) { el.classList.add('in'); return false; } return true; });
      if (!rv.length) window.removeEventListener('scroll', onS);
    };
    var raf = 0, onS = function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; check(); }); };
    window.addEventListener('scroll', onS, { passive: true }); window.addEventListener('resize', onS); check();
  }

  /* ---------- carrosséis ---------- */
  function initCarousel(root) {
    var track = root.querySelector('.car-track'), items = [].slice.call(track.children);
    var dots = root.querySelector('.car-dots');
    items.forEach(function (it, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'car-dot';
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });
    var dotEls = [].slice.call(dots.children);
    // espaço no fim para que o último item também possa encostar no início (assim todos os pontos são alcançáveis)
    var spacer = document.createElement('div'); spacer.className = 'car-spacer'; spacer.setAttribute('aria-hidden', 'true'); track.appendChild(spacer);
    function pad() {
      var last = items[items.length - 1], gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var grid = getComputedStyle(track).display === 'grid';
      spacer.style.display = grid ? 'none' : 'block';
      spacer.style.flex = '0 0 ' + Math.max(0, track.clientWidth - last.offsetWidth - gap - 8) + 'px';
    }
    function current() {
      var x = track.scrollLeft, best = 0, d = Infinity;
      items.forEach(function (it, i) { var dd = Math.abs(it.offsetLeft - track.offsetLeft - x); if (dd < d) { d = dd; best = i; } });
      return best;
    }
    function go(i) {
      i = Math.max(0, Math.min(items.length - 1, i));
      track.scrollTo({ left: items[i].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    }
    function update() {
      pad();
      var c = current(), max = track.scrollWidth - track.clientWidth;
      dotEls.forEach(function (d, i) { d.setAttribute('aria-current', i === c ? 'true' : 'false'); d.setAttribute('aria-label', tr('car.go') + ' ' + (i + 1)); });
      var prev = root.querySelector('[data-dir="-1"]'), next = root.querySelector('[data-dir="1"]');
      prev.disabled = c === 0; next.disabled = c === items.length - 1;
      root.classList.toggle('car--static', getComputedStyle(track).display === 'grid');
    }
    root.querySelectorAll('.car-btn').forEach(function (b) {
      b.addEventListener('click', function () { go(current() + (+b.dataset.dir)); });
    });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });
    var tmr; track.addEventListener('scroll', function () { clearTimeout(tmr); tmr = setTimeout(update, 60); }, { passive: true });
    window.addEventListener('resize', update);
    root.__update = update;
    update();
  }
  var cars = [].slice.call(document.querySelectorAll('[data-car]'));
  cars.forEach(initCarousel);

  /* ---------- som (onda quadrada, como o piezo dos anos 90) ---------- */
  var ac = null, soundOn = true;
  function audio() {
    if (!soundOn) return null;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { return null; }
    return ac;
  }
  function tone(freq, dur, when, vol, type) {
    var a = audio(); if (!a) return;
    var t0 = a.currentTime + (when || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || 'square'; o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.05, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function seq(notes, step, vol) { notes.forEach(function (f, i) { tone(f, step * 0.9, i * step, vol); }); }
  function sweep(f1, f2, dur) {
    var a = audio(); if (!a) return;
    var t0 = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = 'square'; o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    g.gain.setValueAtTime(0.04, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  var SFX = {
    click: function () { tone(1320, 0.035, 0, 0.035); },
    move: function () { tone(880, 0.03, 0, 0.03); },
    bite: function () { tone(196, 0.06, 0, 0.06); tone(147, 0.05, 0.06, 0.05); },
    thanks: function () { seq([784, 988, 1319], 0.08); },
    evolve: function () { seq([523, 659, 784, 1047, 784, 1047], 0.1, 0.05); },
    sleep: function () { seq([784, 587, 440, 330], 0.12, 0.04); },
    hi: function () { seq([660, 990], 0.09); },
    book: function () { seq([523, 784, 1047], 0.07); },
    on: function () { sweep(220, 1200, 0.35); },
    off: function () { sweep(1200, 110, 0.35); },
    reset: function () { seq([1047, 523], 0.1); },
    nope: function () { tone(110, 0.15, 0, 0.05); }
  };
  window.FK_SFX = function () { SFX.evolve(); };

  /* ---------- sorteio de cartucho: a mesma semente sempre desenha o mesmo rótulo ---------- */
  (function () {
    var form = document.getElementById('draw-form'); if (!form || !window.FK_ESP) return;
    var input = document.getElementById('draw-name'), out = document.getElementById('draw-out');
    var label = document.getElementById('rc-label'), art = document.getElementById('rc-art'), cvs = document.getElementById('rc-canvas'), g = cvs.getContext('2d');
    var PAL = [['#1d1b3a', '#ff4f9a', '#2ec4b6'], ['#2a1458', '#ffd23f', '#ff6b8b'], ['#ffe066', '#ff4f9a', '#2ec4b6'], ['#0f3b5f', '#3aa6e8', '#fdfaf0'], ['#2f3a1f', '#c9cfa0', '#e85a3c'], ['#3a1c4a', '#c9c2ff', '#4fae32']];
    var STY = ['st-stripes', 'st-sunset', 'st-memphis', 'st-checker', 'st-dots', 'st-waves'];
    var EGG = ['...####...', '..#....#..', '.#......#.', '.#..##..#.', '#..#..#..#', '#.....#..#', '#....#...#', '#........#', '.#...#..#.', '..######..'];
    function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
    function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function paint(sprite, ink) {
      var W = 34, H = 14, C = 8; g.clearRect(0, 0, cvs.width, cvs.height);
      var sw = Math.max.apply(null, sprite.map(function (r) { return r.length; })), ox = Math.floor((W - sw) / 2), oy = Math.floor((H - sprite.length) / 2);
      g.fillStyle = ink;
      sprite.forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (row[i] === '#') g.fillRect((ox + i) * C, (oy + j) * C, C - 1, C - 1); });
    }
    var cur = null;
    function render(name, animate) {
      var r = rng(hash((name.trim() || tr('d.ph')).toLowerCase())), sp = window.FK_ESP[Math.floor(r() * window.FK_ESP.length)];
      var pal = PAL[Math.floor(r() * PAL.length)], sty = STY[Math.floor(r() * STY.length)], no = 1 + Math.floor(r() * 999);
      cur = { name: name.trim() || tr('d.ph'), def: !name.trim(), sp: sp, pal: pal, sty: sty, no: no };
      label.className = 'rc-label ' + sty;
      label.style.setProperty('--c0', pal[0]); label.style.setProperty('--c1', pal[1]); label.style.setProperty('--c2', pal[2]);
      document.getElementById('rc-no').textContent = 'Nº ' + String(no).padStart(3, '0');
      document.getElementById('rc-name').textContent = cur.name;
      var ink = '#fdfaf0';
      var done = function () { paint(sp.d, ink); document.getElementById('rc-sp').textContent = sp.f[lang] || sp.f.pt; texts(); };
      if (animate && !reduce) {
        paint(EGG, ink); document.getElementById('rc-sp').textContent = '???'; out.textContent = tr('d.hatching');
        art.classList.remove('shake'); void art.offsetWidth; art.classList.add('shake');
        tone(660, 0.05); setTimeout(function () { tone(780, 0.05); }, 300); setTimeout(function () { tone(880, 0.05); }, 600);
        setTimeout(function () { done(); seq([523, 659, 784, 1047], 0.09); }, 1100);
      } else done();
    }
    function texts() {
      if (!cur) return;
      var pet = cur.sp.f[lang] || cur.sp.f.pt, spn = cur.sp.n[lang] || cur.sp.n.pt;
      document.getElementById('rc-sp').textContent = pet;
      cvs.setAttribute('aria-label', tr('d.alt').replace('{pet}', pet).replace('{name}', cur.name));
      if (out.textContent && out.dataset.shown) out.textContent = tr('d.got').replace('{pet}', pet).replace('{sp}', spn);
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); out.dataset.shown = '1'; render(input.value, true); });
    window.__fkDrawLang = function () { render(!cur || cur.def ? '' : cur.name, false); };
  })();

  /* ---------- console (o mesmo do app: 8 ícones, direcional, A abre, B volta) ---------- */
  var root = document.getElementById('console');
  if (!root) { window.__fkOnLang = onLang; if (window.__fkApply) window.__fkApply(); return; }
  var W = 44, H = 24, CELL = 8, cv = document.getElementById('k-canvas'), cx = cv.getContext('2d');
  var BOOKS = [
    { id: 'br', short: 'CASMURRO', country: { pt: 'BRASIL', en: 'BRAZIL', es: 'BRASIL' }, title: { pt: 'Dom Casmurro', en: 'Dom Casmurro', es: 'Dom Casmurro' }, author: 'Machado de Assis, 1899', thanks: 'Obrigada!', hi: 'Oi!', night: 'Boa noite!', day: 'Bom dia!' },
    { id: 'jp', short: 'BOTCHAN', country: { pt: 'JAPÃO', en: 'JAPAN', es: 'JAPÓN' }, title: { pt: 'Botchan', en: 'Botchan', es: 'Botchan' }, author: 'Natsume Sōseki, 1906', thanks: 'Arigatō!', hi: 'Konnichiwa!', night: 'Oyasumi!', day: 'Ohayō!' },
    { id: 'fr', short: 'VERNE', country: { pt: 'FRANÇA', en: 'FRANCE', es: 'FRANCIA' }, title: { pt: 'Vinte Mil Léguas Submarinas', en: 'Twenty Thousand Leagues Under the Seas', es: 'Veinte mil leguas de viaje submarino' }, author: 'Jules Verne, 1870', thanks: 'Merci !', hi: 'Bonjour !', night: 'Bonne nuit !', day: 'Bonjour !' }
  ];
  var TXT = {
    pt: { hoje: 'HOJE', pag: 'PAG', med: ['FOME', 'ENERGIA', 'HUMOR', 'SABER'], idade: 'IDADE', dias: 'DIAS', fase: 'FASE', ph: ['LAGARTA', 'CASULO', 'MARIPOSA'], jogo: 'JOGO', breve: 'EM BREVE', roupas: 'ROUPAS', mapa: 'MAPA', aten: 'ATENCAO', ok: 'TUDO OK', fome: 'FOME', leia: 'LEIA!', ref: 'REF' },
    en: { hoje: 'TODAY', pag: 'PG', med: ['HUNGER', 'ENERGY', 'MOOD', 'WISDOM'], idade: 'AGE', dias: 'DAYS', fase: 'STAGE', ph: ['LARVA', 'COCOON', 'MOTH'], jogo: 'GAME', breve: 'SOON', roupas: 'CLOTHES', mapa: 'MAP', aten: 'ALERT', ok: 'ALL OK', fome: 'HUNGRY', leia: 'READ!', ref: 'MEAL' },
    es: { hoje: 'HOY', pag: 'PAG', med: ['HAMBRE', 'ENERGIA', 'HUMOR', 'SABER'], idade: 'EDAD', dias: 'DIAS', fase: 'FASE', ph: ['ORUGA', 'CAPULLO', 'POLILLA'], jogo: 'JUEGO', breve: 'PRONTO', roupas: 'ROPA', mapa: 'MAPA', aten: 'ATENCION', ok: 'TODO OK', fome: 'HAMBRE', leia: 'LEE!', ref: 'COM' }
  };
  function initial() { return { tick: 0, book: 0, sel: -1, tela: null, pag: 0, on: true, sleeping: false, feed: 0, bites: 0, bubble: '', bubbleUntil: 0, msg: '', msgUntil: 0, pages: 24, hoje: 24, phase: 0, flash: 0, fome: 2, energia: 3, humor: 2, visited: { br: 1 }, secret: 0 }; }
  var KEY = 'flipkin.console.v1', SAVED = ['book', 'on', 'sleeping', 'pages', 'hoje', 'phase', 'fome', 'energia', 'humor', 'visited'];
  function load() { var st = initial(); try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) SAVED.forEach(function (k) { if (o[k] !== undefined) st[k] = o[k]; }); if (st.book > 2 || st.book < 0) st.book = 0; } catch (e) {} return st; }
  function save() { try { var o = {}; SAVED.forEach(function (k) { o[k] = s[k]; }); localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var s = load(), welcomeBack = s.pages > 24;
  window.FK_CONSOLE = { visit: function (id) { s.visited[id] = 1; save(); draw(); } };

  var LAG = [['...........#.#', '............#.', '..##..##..####', '.####.####.#.#', '##############', '#.#..#..#..#..'],
             ['...........#.#', '............#.', '..##..##..####', '.####.####.#.#', '##############', '.#..#..#..#..#']];
  var LAGZ = ['..............', '..............', '..##..##..####', '.####.####...#', '##############', '#.#..#..#..#..'];
  var COC = ['...#...', '..###..', '.#####.', '.#.#.#.', '.#####.', '.#.#.#.', '.#####.', '..###..', '...#...'];
  var MOTH = [['#####...#####', '#...##.##...#', '#.#..###..#.#', '#....###....#', '.#..#####..#.', '..##.###.##..', '....#...#....', '...#.....#...'],
              ['.............', '.####...####.', '.#..##.##..#.', '.#.#.###.#.#.', '..#.#####.#..', '...#.###.#...', '....#...#....', '...#.....#...']];
  var OCTO = [['....######....', '..##......##..', '.#..........#.', '#...#....#...#', '#............#', '#.....##.....#', '.#..........#.', '..##########..', '.#.#.#..#.#.#.', '#..#..##..#..#'],
              ['....######....', '..##......##..', '.#..........#.', '#...#....#...#', '#............#', '#....####....#', '.#..........#.', '..##########..', '.#.#.#..#.#.#.', '.#..#.##.#..#.']];
  var BOOK = ['.##.##.', '#..#..#', '#..#..#', '#..#..#', '.#####.'];
  var HEART = ['.#.#.', '#####', '#####', '.###.', '..#..'], HEART0 = ['.#.#.', '#.#.#', '#...#', '.#.#.', '..#..'];
  var MAP = ['..####..##...#####.######..', '.######.#...######.######..', '..####......#####..#######.', '...##.......####....####...', '....##......####.....##.#..', '.....###.....##.......#....', '......##..............##...', '......#...............###..'];
  var MAPK = { br: [[6, 5], [7, 5], [6, 6], [7, 6], [6, 7]], jp: [[24, 3], [24, 4]], fr: [[13, 1], [13, 2]] };
  // fonte de 3x5 pontos
  var F = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111',
    '0': '111101101101111', '1': '010110010010111', '2': '110001010100111', '3': '110001010001110', '4': '101101111001001', '5': '111100110001110', '6': '011100111101111', '7': '111001010010010', '8': '111101111101111', '9': '111101111001110', ' ': '000000000000000', '!': '010010010000010', '/': '001001010100100', '+': '000010111010000', '-': '000000111000000', '.': '000000000000010' };

  function sprite() {
    var f = (s.tick >> 1) % 2;
    if (s.secret > 0) return OCTO[f];
    if (s.phase === 0) return s.sleeping ? LAGZ : LAG[s.feed > 0 ? 0 : f];
    if (s.phase === 1) return COC;
    return MOTH[s.sleeping ? 0 : f];
  }
  function scene(put) {
    var t = s.tick, b = BOOKS[s.book].id, x, y, i;
    if (b === 'br') {
      for (x = 24; x < 44; x++) { var h = Math.max(0, Math.round(9 - Math.abs(x - 32) * 1.5)) + Math.max(0, Math.round(5 - Math.abs(x - 40) * 1.3)); for (y = 19 - h; y <= 19; y++) put(x, y); }
      for (y = 6; y < 19; y++) if (y % 2) put(3, y);
      [[1, 6], [2, 5], [4, 5], [5, 6], [0, 7], [6, 7]].forEach(function (p) { put(p[0], p[1]); });
      for (x = 0; x < 44; x++) { if ((x + (t >> 1)) % 4 === 0) put(x, 21); if ((x + (t >> 1) + 2) % 4 === 0) put(x, 23); }
      for (x = 0; x < 44; x += 2) put(x, 20);
    } else if (b === 'jp') {
      for (y = 8; y <= 19; y++) { var half = Math.round((y - 8) * 1.2) + 1; for (x = 32 - half; x <= 32 + half; x++) if (y > 10 || x === 32 - half || x === 32 + half) put(x, y); }
      for (x = 2; x <= 11; x++) put(x, 9); for (x = 3; x <= 10; x++) put(x, 11);
      for (y = 9; y <= 19; y++) { put(4, y); put(9, y); }
      [[18, 3], [19, 3], [17, 4], [20, 4], [17, 5], [20, 5], [18, 6], [19, 6]].forEach(function (p) { put(p[0], p[1]); });
      for (i = 0; i < 4; i++) put((i * 10 + 5 + (t >> 2)) % 44, (t + i * 6) % 20);
      for (x = 0; x < 44; x += 2) put(x, 20);
    } else {
      for (i = 0; i < 6; i++) put(i * 7 + 3, 22 - ((t + i * 5) % 22));
      [3, 13, 24, 38].forEach(function (x0, k) { for (var yy = 17; yy <= 23; yy++) put(x0 + (((yy + (t >> 1) + k) % 4) < 2 ? 0 : 1), yy); });
      var sx = 44 - ((t >> 1) % 64);
      for (x = 0; x < 11; x++) { put(sx + x, 4); put(sx + x, 6); } for (x = 1; x < 10; x++) put(sx + x, 5);
      put(sx + 4, 3); put(sx + 5, 3); put(sx - 1, 5); put(sx + 11, 5);
    }
  }
  var px = 9, sw = 14;
  function draw() {
    var grid = new Uint8Array(W * H);
    var put = function (x, y) { if (x >= 0 && y >= 0 && x < W && y < H && !grid[y * W + x]) grid[y * W + x] = 1; };
    var ink = function (x, y) { if (x >= 0 && y >= 0 && x < W && y < H) grid[y * W + x] = 2; };
    var spr = function (sp, x0, y0) { sp.forEach(function (row, j) { for (var k = 0; k < row.length; k++) if (row[k] === '#') ink(x0 + k, y0 + j); }); };
    var text = function (str, y, x0) {
      str = String(str).toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      var w = str.length * 4 - 1, sx = x0 == null ? Math.floor((W - w) / 2) : x0;
      for (var c = 0; c < str.length; c++) { var g = F[str[c]] || F[' ']; for (var i = 0; i < 15; i++) if (g[i] === '1') ink(sx + c * 4 + (i % 3), y + ((i / 3) | 0)); }
    };
    var tx = TXT[lang] || TXT.pt;
    if (s.on && s.tela !== null) {
      var t = s.tela;
      if (t === 0) { text(tx.hoje, 2); text(s.hoje + ' ' + tx.pag, 9); spr(BOOK, 19, 16); }
      else if (t === 1) {
        if (s.pag < 4) { text(tx.med[s.pag], 4); var v = [s.fome, s.energia, s.humor, Math.min(4, Math.floor(s.pages / 25))][s.pag]; for (var hh = 0; hh < 4; hh++) spr(hh < v ? HEART : HEART0, 8 + hh * 7, 13); }
        else { text(tx.fase, 4); text(tx.ph[s.phase], 13); }
      }
      else if (t === 3) { text(tx.jogo, 5); text(tx.breve, 14); }
      else if (t === 4) { text(BOOKS[s.book].short, 2); for (var i2 = 4; i2 < 40; i2++) { ink(i2, 10); ink(i2, 15); } for (var j2 = 11; j2 < 15; j2++) { ink(4, j2); ink(39, j2); } var w2 = Math.round(34 * ((s.pages % 176) / 176)); for (var i3 = 0; i3 < w2; i3++) for (var j3 = 11; j3 < 15; j3++) ink(5 + i3, j3); text(Math.floor(s.pages / 10) + ' ' + tx.ref, 18); }
      else if (t === 5) { text(tx.roupas, 5); text(tx.breve, 14); }
      else if (t === 6) { text(tx.mapa, 1); MAP.forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (row[x] === '#') put(8 + x, 8 + y); });
        Object.keys(s.visited).forEach(function (k) { if (k !== BOOKS[s.book].id || s.tick % 2) MAPK[k].forEach(function (p) { ink(8 + p[0], 8 + p[1]); }); });
        text(Object.keys(s.visited).length + '/17', 18); }
      else if (t === 7) { text(tx.aten, 3); text(s.fome <= 1 ? tx.fome : tx.ok, 11); if (s.fome <= 1) text(tx.leia, 18); }
    } else if (s.on) {
      scene(put);
      var sp = sprite(), sh = sp.length; sw = sp[0].length;
      var span = 28 - sw, walk = (s.tick >> 1) % (span * 2);
      px = s.feed > 0 || s.sleeping || (s.phase === 1 && !s.secret) ? 9 : 3 + (walk < span ? walk : span * 2 - walk);
      if (reduce && !(s.feed > 0)) px = 9;
      var py = 19 - sh + 1 - (s.phase === 2 && !s.sleeping && !s.secret ? 2 + ((s.tick >> 1) % 2) : 0);
      var wob = s.phase === 1 && !s.sleeping && !s.secret && (s.tick >> 1) % 4 === 0 ? 1 : 0;
      spr(sp, px + wob, py);
      if (s.feed > 0) { var bx = px + sw + 1, cut = s.bites * 2; BOOK.forEach(function (row, j) { for (var k = cut; k < row.length; k++) if (row[k] === '#') ink(bx + k - cut, 15 + j); }); }
    }
    var off = !s.on, dark = s.sleeping && s.tela === null, flashOn = s.flash > 0 && s.flash % 2 === 1, gold = s.secret > 0;
    var bg = off ? '#a4a98f' : dark ? '#8c9470' : gold ? '#e6d27a' : '#c9cfa0';
    var cOff = off ? '#9ea38a' : dark ? '#7e8662' : gold ? '#d9c56c' : '#bcc293', cMid = dark ? '#6f7656' : gold ? '#c0aa4e' : '#9aa474', cInk = dark ? '#3b4428' : gold ? '#4a3a08' : '#2f3a1f';
    document.getElementById('k-lcd').style.background = bg;
    cx.fillStyle = bg; cx.fillRect(0, 0, cv.width, cv.height);
    for (var k2 = 0; k2 < W * H; k2++) {
      var v2 = grid[k2], c = off ? cOff : flashOn ? (v2 === 2 ? '#c9cfa0' : '#2f3a1f') : v2 === 2 ? cInk : v2 === 1 ? cMid : cOff;
      cx.fillStyle = c; cx.fillRect((k2 % W) * CELL + 0.5, ((k2 / W) | 0) * CELL + 0.5, CELL - 1, CELL - 1);
    }
    var bub = document.getElementById('k-bubble'), z = document.getElementById('k-z'), msg = document.getElementById('k-msg');
    var showB = s.on && s.tela === null && s.bubble && s.tick < s.bubbleUntil;
    if (showB) { if (bub.textContent !== s.bubble || bub.hidden) { bub.textContent = s.bubble; bub.hidden = false; bub.classList.remove('popin'); void bub.offsetWidth; bub.classList.add('popin'); }
      bub.style.left = Math.max(2, Math.min(56, (px / W) * 100 - 4)) + '%'; } else bub.hidden = true;
    z.hidden = !(s.on && s.sleeping && s.tela === null); z.style.left = Math.min(88, ((px + sw) / W) * 100) + '%';
    var showM = s.on && s.msg && s.tick < s.msgUntil; msg.hidden = !showM; if (showM) msg.textContent = s.msg;
    document.getElementById('k-led').style.background = !s.on ? '#4b4f63' : s.sleeping ? '#e8b93c' : '#e8423c';
    var alerta = s.fome <= 1 && s.sel !== 7;
    root.querySelectorAll('.icons .ic').forEach(function (el) { var i = +el.dataset.ic; el.classList.toggle('on', i === s.sel); el.classList.toggle('alerta', i === 7 && alerta); });
    root.querySelector('.irow-top').style.visibility = root.querySelector('.irow-bot').style.visibility = s.on ? 'visible' : 'hidden';
  }
  function hearts(n) { return '♥'.repeat(n) + '♡'.repeat(4 - n); }
  function meters() {
    var sab = Math.min(4, Math.floor(s.pages / 25)), ph = ['k.ph0', 'k.ph1', 'k.ph2'][s.phase];
    var pct = s.phase === 2 ? 100 : Math.round(((s.pages % 40) / 40) * 100);
    var m = document.getElementById('k-meters'); m.innerHTML = '';
    [['k.fome', s.fome], ['k.energia', s.energia], ['k.humor', s.humor], ['k.sab', sab]].forEach(function (r) {
      var d = document.createElement('div'); d.className = 'm';
      var a = document.createElement('span'); a.textContent = tr(r[0]);
      var b = document.createElement('span'); b.className = 'h'; b.textContent = hearts(r[1]); b.setAttribute('aria-label', r[1] + '/4');
      d.appendChild(a); d.appendChild(b); m.appendChild(d);
    });
    var row = document.createElement('div'); row.className = 'phase';
    var n = document.createElement('span'); n.className = 'pn'; n.textContent = tr(ph);
    var bar = document.createElement('span'); bar.className = 'pb'; var fill = document.createElement('i'); fill.style.width = pct + '%'; bar.appendChild(fill);
    var pg = document.createElement('span'); pg.textContent = s.pages + ' ' + tr('k.pg');
    row.appendChild(n); row.appendChild(bar); row.appendChild(pg); m.appendChild(row);
  }
  function bookButtons() {
    var box = root.querySelector('.book-btns'); box.innerHTML = '';
    BOOKS.forEach(function (b, i) {
      var el = document.createElement('button'); el.type = 'button'; el.className = 'bk'; el.setAttribute('aria-pressed', i === s.book ? 'true' : 'false');
      var c = document.createElement('span'); c.className = 'c'; c.textContent = b.country[lang];
      var t = document.createElement('span'); t.className = 't'; t.textContent = b.title[lang];
      var a = document.createElement('span'); a.className = 'a'; a.textContent = b.author;
      el.appendChild(c); el.appendChild(t); el.appendChild(a);
      el.addEventListener('click', function () { pickBook(i); });
      box.appendChild(el);
    });
  }
  function say(text, n) { s.bubble = text; s.bubbleUntil = s.tick + (n || 9); }
  function pickBook(i) {
    var b = BOOKS[i]; s.book = i; s.sleeping = false; s.feed = 0; s.tela = null; s.visited[b.id] = 1;
    say(b.hi, 10); s.msg = tr('k.bookmsg') + b.title[lang].toUpperCase(); s.msgUntil = s.tick + 12;
    SFX.book(); bookButtons(); save(); draw();
  }
  function petIt() { if (!s.on || s.sleeping || s.tela !== null) return; s.humor = Math.min(4, s.humor + 1); say(BOOKS[s.book].hi); SFX.hi(); meters(); draw(); }
  // Easter egg igual ao do app: A A B B A B A B gira o console e mostra o verso. Cartucho: 1º toque tira, 2º encaixa e desvira.
  var SEQ_VERSO = 'AABBABAB', seqVerso = '', gb = root.querySelector('.gb');
  function somCartucho(sai) {
    var a = audio(); if (!a) return;
    try {
      var t0 = a.currentTime, sr = a.sampleRate;
      var ruido = function (t, dur, freq, q, vol, f2) {
        var n = Math.max(1, Math.floor(sr * dur)), buf = a.createBuffer(1, n, sr), d = buf.getChannelData(0);
        for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (f2 ? Math.sin(Math.PI * i / n) * (0.6 + 0.4 * Math.random()) : Math.pow(1 - i / n, 3));
        var src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
        src.buffer = buf; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(freq, t0 + t);
        if (f2) f.frequency.exponentialRampToValueAtTime(f2, t0 + t + dur);
        g.gain.value = vol; src.connect(f); f.connect(g); g.connect(a.destination); src.start(t0 + t);
      };
      var toc = function (t, f1, f2, dur, vol) {
        var o = a.createOscillator(), g = a.createGain(); o.type = 'sine';
        o.frequency.setValueAtTime(f1, t0 + t); o.frequency.exponentialRampToValueAtTime(f2, t0 + t + dur);
        g.gain.setValueAtTime(vol, t0 + t); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + dur);
        o.connect(g); g.connect(a.destination); o.start(t0 + t); o.stop(t0 + t + dur + 0.01);
      };
      var ping = function (t, f, dur, vol) {
        var o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t0 + t); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + dur);
        o.connect(g); g.connect(a.destination); o.start(t0 + t); o.stop(t0 + t + dur + 0.01);
      };
      var clique = function (t, forte) {
        ruido(t, 0.0018, 5200, 0.8, forte ? 1.6 : 1.1); ruido(t, 0.0012, 9000, 0.7, forte ? 0.7 : 0.45);
        ping(t, 4300, 0.018, forte ? 0.05 : 0.035); toc(t, 420, 300, 0.012, forte ? 0.06 : 0.04);
      };
      if (sai) { clique(0, false); clique(0.055, true); ruido(0.08, 0.14, 1200, 1.4, 0.1, 2600); }
      else { ruido(0, 0.12, 2600, 1.4, 0.1, 1200); toc(0.125, 170, 80, 0.07, 0.16); clique(0.13, true); clique(0.165, false); toc(0.17, 260, 140, 0.03, 0.06); }  // o "toc" grave da fita assentando no fundo e o clique da trava, como nos consoles de cartucho
    } catch (e) { /* sem som */ }
  }
  function virarConsole() {
    if (gb.classList.contains('girando')) return;
    var costas = document.getElementById('k-costas'), cart = document.getElementById('k-cart');
    var verso = !gb.classList.contains('verso');
    gb.style.transition = 'none'; gb.classList.remove('plano'); gb.classList.add('girando'); void gb.offsetWidth; gb.style.transition = '';
    gb.classList.toggle('verso', verso);
    if (verso) { s.bubble = ''; draw(); }
    tone(700, 0.09, 0, 0.03); tone(1100, 0.09, 0.2, 0.03);
    costas.setAttribute('aria-hidden', String(!verso)); cart.tabIndex = verso ? 0 : -1;
    setTimeout(function () {
      gb.style.transition = 'none'; gb.classList.remove('girando');
      if (verso) { gb.classList.add('plano'); tone(2400, 0.05, 0, 0.03, 'sine'); cart.focus({ preventScroll: true }); }
      else { costas.classList.remove('solto', 'pondo'); say(BOOKS[s.book].hi, 8); SFX.thanks(); draw(); }
      void gb.offsetWidth; gb.style.transition = '';
    }, 980);
  }
  function tocarCartucho() {
    var costas = document.getElementById('k-costas');
    if (gb.classList.contains('girando') || costas.classList.contains('pondo')) return;
    if (!costas.classList.contains('solto')) { costas.classList.add('solto'); somCartucho(true); return; }
    costas.classList.remove('solto'); costas.classList.add('pondo');
    setTimeout(function () { somCartucho(false); }, 420);
    setTimeout(function () { costas.classList.remove('pondo'); virarConsole(); }, 900);
  }
  document.getElementById('k-cart').addEventListener('click', tocarCartucho);
  function press(k) {
    if (gb.classList.contains('verso') || gb.classList.contains('girando')) return;
    if (!s.on) { SFX.nope(); return; }
    seqVerso = 'AB'.indexOf(k) >= 0 ? (seqVerso + k).slice(-SEQ_VERSO.length) : '';
    if (seqVerso === SEQ_VERSO) { seqVerso = ''; setTimeout(virarConsole, 150); }
    var b = BOOKS[s.book];
    if (s.tela !== null) {
      if (k === 'B') { s.tela = null; SFX.click(); }
      else if (s.tela === 1 && (k === 'R' || k === 'D')) { s.pag = (s.pag + 1) % 5; SFX.move(); }
      else if (s.tela === 1 && (k === 'L' || k === 'U')) { s.pag = (s.pag + 4) % 5; SFX.move(); }
      else SFX.click();
    }
    else if (k === 'R') { s.sel = s.sel < 0 ? 0 : s.sel - s.sel % 4 + (s.sel % 4 + 1) % 4; SFX.move(); }
    else if (k === 'L') { s.sel = s.sel < 0 ? 3 : s.sel - s.sel % 4 + (s.sel % 4 + 3) % 4; SFX.move(); }
    else if (k === 'U' || k === 'D') { s.sel = s.sel < 0 ? (k === 'U' ? 0 : 4) : (s.sel + 4) % 8; SFX.move(); }
    else if (k === 'B') { s.sel = -1; s.bubble = ''; SFX.click(); }
    else if (k === 'A' && s.sel < 0) { SFX.click(); }
    else if (k === 'A') {
      if (s.sel === 0) { if (s.sleeping) { say('Zzz…'); SFX.nope(); } else if (s.feed === 0) { s.feed = 9; s.bites = 0; s.bubble = ''; SFX.click(); } else SFX.click(); }
      else if (s.sel === 2) { s.sleeping = !s.sleeping; s.feed = 0; say(s.sleeping ? b.night : b.day); (s.sleeping ? SFX.sleep : SFX.hi)(); }
      else { s.tela = s.sel; s.pag = 0; SFX.click(); }
    }
    draw();
  }
  root.querySelectorAll('[data-k]').forEach(function (b) {
    var map = { up: 'U', down: 'D', left: 'L', right: 'R', a: 'A', b: 'B' };
    b.addEventListener('click', function () {
      if (b.dataset.k === 'reset') { var t = s.tick; s = initial(); s.tick = t; s.msg = 'RESET'; s.msgUntil = t + 8; SFX.reset(); bookButtons(); meters(); setSwitches(); save(); draw(); return; }
      press(map[b.dataset.k]);
    });
  });
  cv.addEventListener('click', petIt);
  root.querySelector('.gb').addEventListener('keydown', function (e) {
    var map = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D', a: 'A', A: 'A', b: 'B', B: 'B', Enter: 'A', Escape: 'B' };
    if (map[e.key] && e.target.tagName !== 'INPUT') { e.preventDefault(); press(map[e.key]); }
  });
  function setSwitches() {
    document.getElementById('k-power').setAttribute('aria-pressed', s.on ? 'true' : 'false');
    document.getElementById('k-sound').setAttribute('aria-pressed', soundOn ? 'true' : 'false');
  }
  document.getElementById('k-power').addEventListener('click', function () { s.on = !s.on; s.feed = 0; s.bubble = ''; s.tela = null; (s.on ? SFX.on : SFX.off)(); setSwitches(); save(); draw(); });
  document.getElementById('k-sound').addEventListener('click', function () { soundOn = !soundOn; setSwitches(); if (soundOn) SFX.click(); });

  var visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(root);
  setInterval(function () {
    if (!visible || document.hidden) return;
    s.tick++;
    if (welcomeBack && s.tick === 3) { welcomeBack = false; s.msg = tr('k.back'); s.msgUntil = s.tick + 14; say(BOOKS[s.book].hi, 10); }
    if (s.tick % 40 === 0) save();
    if (s.secret > 0) s.secret--;
    if (s.on) {
      if (s.feed > 0) {
        s.feed--;
        if (s.feed % 3 === 1) { s.bites++; SFX.bite(); }
        if (s.feed === 0) {
          s.pages += 10; s.hoje += 10; s.bites = 0; s.fome = Math.min(4, s.fome + 1);
          var ph = Math.min(2, Math.floor(s.pages / 40));
          if (ph > s.phase) { s.phase = ph; s.flash = 8; s.msg = tr(ph === 1 ? 'k.ev1' : 'k.ev2'); s.msgUntil = s.tick + 16; SFX.evolve(); }
          else { s.msg = '+10 ' + tr('k.pg'); s.msgUntil = s.tick + 8; SFX.thanks(); }
          say(BOOKS[s.book].thanks, 10); meters(); save();
        }
      }
      if (s.flash > 0) s.flash--;
      if (s.tick % 60 === 59 && !s.sleeping) { s.fome = Math.max(0, s.fome - 1); meters(); }
      if (s.sleeping && s.tick % 12 === 11) { s.energia = Math.min(4, s.energia + 1); meters(); }
    }
    draw();
  }, 250);

  /* ---------- troca de língua ---------- */
  function onLang(l, t) {
    lang = l; tr = t || tr;
    document.querySelectorAll('img[data-c2]').forEach(function (el) { var b = 'assets/img/c2/' + el.dataset.c2 + '-' + l, q = '?v=' + FKV; el.srcset = b + '-sm.webp' + q + ' ' + el.width + 'w, ' + b + '.webp' + q + ' ' + (el.width * 2) + 'w'; el.src = b + '.webp' + q; });
    cars.forEach(function (c) { if (c.__update) c.__update(); });
    if (root) { bookButtons(); meters(); draw(); }
    if (window.__fkDrawLang) window.__fkDrawLang();
  }
  window.__fkOnLang = onLang;
  if (window.__fkApply) window.__fkApply();
})();
