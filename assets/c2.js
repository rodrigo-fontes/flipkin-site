/* FlipKin · landing conceito 2: imagens por língua, carrosséis e o console jogável com som. */
(function () {
  'use strict';
  var FKV = '__V__';  // trocado pela versão na publicação
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'pt', tr = function (k) { return k; };

  /* ---------- aparecer ao rolar ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    var rv = [].slice.call(document.querySelectorAll('.sec .wrap > *'));
    rv.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (el) { io.observe(el); });
    // rede de segurança: nada fica apagado (impressão, âncora longe, aba em segundo plano)
    var tudo = function () { rv.forEach(function (el) { el.classList.add('in'); }); };
    window.addEventListener('beforeprint', tudo);
    setTimeout(function () { rv.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight * 1.2) el.classList.add('in'); }); }, 2500);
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

  /* ---------- console: o mesmo do app, copiado tal e qual (assets/console/app.html, gerado por ferramentas/vendorar_console.py) ---------- */
  var root = document.getElementById('console');
  if (!root) { window.__fkOnLang = onLang; if (window.__fkApply) window.__fkApply(); return; }
  var frame = document.getElementById('gb-frame'), frameLang = '';
  // pais e idioma no formato que o app entende (a Traça fala o idioma do livro e mostra o país no cenário)
  var BOOKS = [
    { id: 'br', short: 'CASMURRO', pais: 'Brasil', idioma: 'pt', country: { pt: 'BRASIL', en: 'BRAZIL', es: 'BRASIL' }, title: { pt: 'Dom Casmurro', en: 'Dom Casmurro', es: 'Dom Casmurro' }, author: 'Machado de Assis, 1899' },
    { id: 'jp', short: 'BOTCHAN', pais: 'Japão', idioma: 'ja', country: { pt: 'JAPÃO', en: 'JAPAN', es: 'JAPÓN' }, title: { pt: 'Botchan', en: 'Botchan', es: 'Botchan' }, author: 'Natsume Sōseki, 1906' },
    { id: 'fr', short: 'VERNE', pais: 'França', idioma: 'fr', country: { pt: 'FRANÇA', en: 'FRANCE', es: 'FRANCIA' }, title: { pt: 'Vinte Mil Léguas Submarinas', en: 'Twenty Thousand Leagues Under the Seas', es: 'Veinte mil leguas de viaje submarino' }, author: 'Jules Verne, 1870' }
  ];
  var book = 0, frameReady = false;
  function sendBook(greet) {
    var b = BOOKS[book]; if (!frameReady || !frame.contentWindow) return;
    frame.contentWindow.postMessage({ fk: 'livro', pais: b.pais, idioma: b.idioma, titulo: b.title.pt, curto: b.short, ola: !!greet }, location.origin);
  }
  frame.addEventListener('load', function () { frameReady = true; sendBook(false); });
  function setFrame() {   // o texto do aparelho segue a língua da página (recarrega só quando a língua muda)
    if (frameLang === lang) return;
    frameLang = lang; frameReady = false;
    frame.src = 'assets/console/app.html?l=' + lang + '&v=' + FKV;
  }
  function bookButtons() {
    var box = root.querySelector('.book-btns'); box.innerHTML = '';
    BOOKS.forEach(function (b, i) {
      var el = document.createElement('button'); el.type = 'button'; el.className = 'bk'; el.setAttribute('aria-pressed', i === book ? 'true' : 'false');
      var c = document.createElement('span'); c.className = 'c'; c.textContent = b.country[lang];
      var t = document.createElement('span'); t.className = 't'; t.textContent = b.title[lang];
      var a = document.createElement('span'); a.className = 'a'; a.textContent = b.author;
      el.appendChild(c); el.appendChild(t); el.appendChild(a);
      el.addEventListener('click', function () { book = i; bookButtons(); sendBook(true); });
      box.appendChild(el);
    });
  }
  window.FK_CONSOLE = { visit: function () {} };
  /* ---------- troca de língua ---------- */
  function onLang(l, t) {
    lang = l; tr = t || tr;
    document.querySelectorAll('img[data-c2]').forEach(function (el) { var b = 'assets/img/c2/' + el.dataset.c2 + '-' + l, q = '?v=' + FKV; el.srcset = b + '-sm.webp' + q + ' ' + el.width + 'w, ' + b + '.webp' + q + ' ' + (el.width * 2) + 'w'; el.src = b + '.webp' + q; });
    cars.forEach(function (c) { if (c.__update) c.__update(); });
    if (root) { bookButtons(); setFrame(); }
    if (window.__fkDrawLang) window.__fkDrawLang();
  }
  window.__fkOnLang = onLang;
  if (window.__fkApply) window.__fkApply();
})();
