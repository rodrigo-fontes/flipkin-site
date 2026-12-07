/* FlipKin · landing: línguas, pets em pontos, tela de boot e lista de espera. */
(function () {
  'use strict';
  var T = window.FK_I18N || {};
  var PETS = window.FK_PETS || {};
  var CFG = window.FK_CONFIG || {};
  var LANGS = ['pt', 'en', 'es'];
  var HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }

  function pickLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.indexOf(q) > -1) return q;
    var saved = store('fk-lang');
    if (saved && LANGS.indexOf(saved) > -1) return saved;
    var navs = navigator.languages || [navigator.language || 'pt'];
    for (var i = 0; i < navs.length; i++) {
      var l = String(navs[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(l) > -1) return l;
    }
    return 'en';
  }

  var lang = pickLang();
  var CTRL = CFG.controller && CFG.controller.indexOf('__') === -1 ? CFG.controller : 'Rodrigo Fontes';
  function t(key) { var e = T[key]; return e ? (e[lang] || e.pt).replace('__CONTROLADOR__', CTRL) : ''; }

  // Texto com quebra de linha (\n): cada linha vira um bloco próprio, para o navegador equilibrar cada uma.
  function setText(el, s) {
    if (s.indexOf('\n') < 0) { el.textContent = s; return; }
    el.textContent = '';
    s.split('\n').forEach(function (line) {
      var sp = document.createElement('span'); sp.className = 'ln'; sp.textContent = line; el.appendChild(sp);
    });
  }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = HTML_LANG[l];
    var cn = document.querySelector('link[rel=canonical]');
    if (cn) cn.setAttribute('href', 'https://flipkin.com.br/' + (new URLSearchParams(location.search).get('lang') && l !== 'pt' ? '?lang=' + l : ''));
    var sel = document.getElementById('lingua'); if (sel) sel.value = l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { setText(el, t(el.getAttribute('data-i18n'))); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
    document.querySelectorAll('img[data-shot]').forEach(function (el) { el.src = 'assets/img/' + el.dataset.shot + '-' + l + '.webp'; });
    document.querySelectorAll('img[data-real]').forEach(function (el) { el.src = 'assets/img/real/' + el.dataset.real + '-' + l + '.webp'; });
    document.querySelectorAll('video[data-video]').forEach(function (v) {
      var src = 'assets/video/' + v.dataset.video + '-' + l + '.mp4';
      v.poster = 'assets/video/' + v.dataset.video + '-' + l + '.webp';
      if (v.getAttribute('src') !== src) { v.setAttribute('src', src); if (!reduce) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } }
    });
    if (window.__fkRef) window.__fkRef();
    if (window.__fkOnLang) window.__fkOnLang(l, t);
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    var titleKey = document.body.getAttribute('data-title') || 'meta.title';
    document.title = t(titleKey) + (titleKey === 'meta.title' ? '' : ' · FlipKin');
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t('meta.desc'));
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    var sel = document.getElementById('lingua'); if (sel && !sel.dataset.touched) sel.value = l;
    document.querySelectorAll('[data-pet-label]').forEach(function (el) {
      var p = el.getAttribute('data-pet-label').split(':'), s = PETS[p[0]];
      if (!s) return;
      el.textContent = p[1] === 'final' ? s.fases[s.fases.length - 1].nome[l] : s.nome[l];
    });
    document.querySelectorAll('[data-pet-stages]').forEach(function (el) {
      var s = PETS[el.getAttribute('data-pet-stages')]; if (!s) return;
      el.textContent = s.fases.map(function (f) { return f.nome[l]; }).join(' → ');
    });
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var u = new URL(a.getAttribute('href'), location.href); u.searchParams.set('lang', l);
      a.setAttribute('href', u.pathname.split('/').pop() + u.search + u.hash);
    });
    if (window.__fkRelabel) window.__fkRelabel();
  }

  document.querySelectorAll('.langs button').forEach(function (b) {
    b.addEventListener('click', function () {
      store('fk-lang', b.dataset.lang); applyLang(b.dataset.lang);
      var u = new URL(location.href); u.searchParams.set('lang', b.dataset.lang); history.replaceState(null, '', u);
    });
  });

  /* ---------- pets em pontos (mesmos códigos do banco de pets) ---------- */
  var LCD = { bg: '#c9cfa0', ghost: '#bcc293', ink: '#2f3a1f', shadow: 'rgba(47,58,31,.18)' };
  function draw(cv, d, frame, opt) {
    opt = opt || {};
    var W = opt.cols || 32, H = opt.rows || 16, E = opt.cell || 6;
    cv.width = W * E; cv.height = H * E;
    var c = cv.getContext('2d');
    c.fillStyle = LCD.bg; c.fillRect(0, 0, cv.width, cv.height);
    var buf = new Uint8Array(W * H);
    var w = Math.max.apply(null, d.map(function (l) { return l.length; })), h = d.length;
    var ox = Math.floor((W - w) / 2) + (opt.dx || 0);
    var oy = Math.floor((H - h) / 2) + (frame === 'b' ? -1 : 0) + (opt.dy || 0);
    d.forEach(function (l, j) {
      for (var i = 0; i < l.length; i++) {
        var ch = l[i];
        var on = ch === '#' || ch === 'e' || (ch === 'a' && frame === 'a') || (ch === 'b' && frame === 'b') || (ch === 'm' && frame === 'b');
        var x = ox + i, y = oy + j;
        if (on && x >= 0 && y >= 0 && x < W && y < H) buf[y * W + x] = 1;
      }
    });
    (opt.extra || []).forEach(function (p) { if (p[0] >= 0 && p[1] >= 0 && p[0] < W && p[1] < H) buf[p[1] * W + p[0]] = 1; });
    for (var k = 0; k < W * H; k++) {
      var px = (k % W) * E, py = ((k / W) | 0) * E;
      c.fillStyle = LCD.ghost; c.fillRect(px + 0.5, py + 0.5, E - 1, E - 1);
      if (buf[k]) { c.fillStyle = LCD.shadow; c.fillRect(px + 1, py + 1, E - 1, E - 1); c.fillStyle = LCD.ink; c.fillRect(px + 0.5, py + 0.5, E - 1, E - 1); }
    }
  }

  var animated = [];
  function pet(cv, d, opt) { cv.setAttribute('role', 'img'); animated.push({ cv: cv, d: d, opt: opt }); draw(cv, d, 'a', opt); }
  var frame = 'a';
  if (!reduce) setInterval(function () {
    frame = frame === 'a' ? 'b' : 'a';
    animated.forEach(function (p) { if (p.cv.isConnected && p.cv.offsetParent !== null) draw(p.cv, p.d, frame, p.opt); });
  }, 500);

  function last(id) { var s = PETS[id]; return s.fases[s.fases.length - 1].d; }

  // livrinho aberto, em pontos, ao lado do pet
  var BOOK = function (x0, y0) {
    var pts = [], rows = ['.##.##.', '#..#..#', '#..#..#', '.######'];
    rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] === '#') pts.push([x0 + i, y0 + j]); });
    return pts;
  };

  // pets sem rótulo dinâmico: aria-label vem do nome traduzido
  function labelCanvases() {
    document.querySelectorAll('canvas[data-pet]').forEach(function (cv) {
      var p = cv.getAttribute('data-pet').split(':'), s = PETS[p[0]]; if (!s) return;
      var f = p[1] === 'egg' ? s.fases[0] : s.fases[s.fases.length - 1];
      cv.setAttribute('aria-label', f.nome[lang]);
    });
  }
  window.__fkRelabel = labelCanvases;

  document.querySelectorAll('canvas[data-pet]').forEach(function (cv) {
    var p = cv.getAttribute('data-pet').split(':'), s = PETS[p[0]]; if (!s) return;
    var d = p[1] === 'egg' ? s.fases[0].d : last(p[0]);
    var opt = { cols: +cv.dataset.cols || 32, rows: +cv.dataset.rows || 16, cell: +cv.dataset.cell || 6 };
    if (cv.dataset.book) { opt.dx = -5; opt.extra = BOOK(opt.cols - 11, opt.rows - 6); }
    pet(cv, d, opt);
  });

  /* ---------- tela de boot do console ---------- */
  var boot = document.getElementById('scene-boot'), petScene = document.getElementById('scene-pet');
  if (boot && petScene) {
    var showPet = function () { boot.hidden = true; petScene.hidden = false; };
    if (reduce) { showPet(); }
    else {
      var parts = boot.querySelectorAll('[data-step]');
      parts.forEach(function (el) { el.style.visibility = 'hidden'; });
      parts.forEach(function (el) { setTimeout(function () { el.style.visibility = 'visible'; }, +el.dataset.step); });
      setTimeout(showPet, 4200);
    }
  }

  /* ---------- lista de espera + convites ---------- */
  var refIn = (new URLSearchParams(location.search).get('ref') || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16);
  if (refIn) store('fk-ref', refIn); else refIn = store('fk-ref') || '';
  var meu = null; // { codigo, indicacoes }

  function refLink() { return location.origin + location.pathname + '?ref=' + meu.codigo; }
  function showRef() {
    var box = document.getElementById('refbox'); if (!box || !meu) return;
    box.hidden = false;
    var link = refLink();
    document.getElementById('reflink').value = link;
    document.getElementById('refwa').href = 'https://wa.me/?text=' + encodeURIComponent(t('ref.msg') + ' ' + link);
    var n = meu.indicacoes || 0;
    var pos = meu.posicao ? t('ref.pos').replace('{n}', meu.posicao) + ' ' : '';
    document.getElementById('refcount').textContent = pos + (n ? t(n === 1 ? 'ref.one' : 'ref.many').replace('{n}', n) : '');
    var sh = document.getElementById('refshare'); sh.hidden = !navigator.share;
    try { window.dispatchEvent(new CustomEvent('fk:joined', { detail: { posicao: meu.posicao || 0, link: link } })); } catch (e) {}
  }
  window.__fkRef = showRef;
  window.__fkT = t;

  var form = document.getElementById('waitlist');
  if (form) {
    var status = document.getElementById('status'), btn = form.querySelector('button[type=submit]');
    var email = document.getElementById('email'), sel = document.getElementById('lingua');
    var ready = CFG.supabaseUrl && CFG.supabaseUrl.indexOf('__') === -1;
    sel.addEventListener('change', function () { sel.dataset.touched = '1'; });
    var say = function (key, kind) { status.textContent = t(key); status.className = 'status ' + (kind || ''); };

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (form.querySelector('[name=site]').value) { say('wait.ok', 'ok'); form.reset(); return; } // robô
      var v = email.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || v.length > 254) { say('wait.invalid', 'err'); email.setAttribute('aria-invalid', 'true'); email.focus(); return; }
      email.removeAttribute('aria-invalid');
      if (!ready) { say('wait.off', 'err'); return; }
      btn.disabled = true; var label = btn.textContent; btn.textContent = t('wait.sending');
      // Lista com confirmação por e-mail (flipkin, Issue #81): a resposta é sempre a mesma e não diz se o e-mail já
      // estava na lista. O código de convite e a posição chegam só por e-mail ou na página de confirmação.
      fetch(CFG.supabaseUrl.replace(/\/$/, '') + '/functions/v1/lista', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: v, lingua: sel.value, ref: refIn || null, site: '' })
      }).then(function (r) {
        if (r.status === 400) { say('wait.invalid', 'err'); email.setAttribute('aria-invalid', 'true'); return; }
        if (!r.ok) throw new Error('http ' + r.status);
        say('wait.check', 'ok'); form.reset(); sel.value = lang;
        try { window.dispatchEvent(new CustomEvent('fk:joined', { detail: { posicao: 0, link: '' } })); } catch (e) {}
      }).catch(function () { say('wait.error', 'err'); })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });

    var copyBtn = document.getElementById('refcopy');
    copyBtn.addEventListener('click', function () {
      var inp = document.getElementById('reflink'), done = function () { copyBtn.textContent = t('ref.copied'); setTimeout(function () { copyBtn.textContent = t('ref.copy'); }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inp.value).then(done, function () { inp.select(); });
      else { inp.select(); }
    });
    document.getElementById('refshare').addEventListener('click', function () {
      if (navigator.share) navigator.share({ title: 'FlipKin', text: t('ref.msg'), url: refLink() }).catch(function () {});
    });
  }

  /* vídeo: respeita quem prefere menos movimento */
  document.querySelectorAll('video[data-video]').forEach(function (v) {
    if (reduce) { v.removeAttribute('autoplay'); v.controls = true; }
  });

  /* contato */
  document.querySelectorAll('[data-contact]').forEach(function (a) {
    var m = CFG.contactEmail || 'compliance@flipkin.com.br';
    a.href = 'mailto:' + m; if (a.hasAttribute('data-contact-text')) a.textContent = m;
  });

  window.__fkApply = function () { applyLang(lang); };
  applyLang(lang);

  /* Contador de visitas sem cookies (Cloudflare Web Analytics). Só liga se o Secret CF_BEACON existir. */
  (function () {
    var tk = (window.FK_CONFIG || {}).cfBeacon;
    if (!tk || /^__/.test(tk)) return;
    var sc = document.createElement('script');
    sc.defer = true; sc.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    sc.setAttribute('data-cf-beacon', JSON.stringify({ token: tk, spa: false }));
    document.head.appendChild(sc);
  })();
})();
