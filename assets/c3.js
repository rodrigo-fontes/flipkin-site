/* FlipKin · estante interativa + cartucho de fundador (nome só no aparelho) e compartilhamento */
(function () {
  'use strict';
  var lang = 'pt', reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function t(k) { return window.__fkT ? window.__fkT(k) : k; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ================= estante ================= */
  var MAP = [
    '....####.######......###.###################....',
    '..##########.##.....##.####################..##.',
    '.############.#......#.#####################.#..',
    '..##########.........######################.....',
    '...#########........###########.##########......',
    '....#######.........##########...######.##......',
    '.....#####..........##.#######....###....#......',
    '......###.........##########......##...........#',
    '.......##.........###########.....#..#........##',
    '........##........############.......##.........',
    '........####.......##########.......##.##.......',
    '.........#####.......########...........#.......',
    '.........######.......######...........###......',
    '..........######......#####.........#######.....',
    '...........#####.......####........#########....',
    '...........####........###.........#########....',
    '............###.........##..........###..###....',
    '............##.......................#.....#..#.',
    '............##...............................##.',
    '.............#..................................'];
  var SPOT = { br: [[13, 12], [14, 12], [13, 13], [14, 13], [14, 14]], fr: [[22, 4], [23, 4], [22, 5]], jp: [[43, 4], [43, 5], [42, 6]] };
  var PAGES = { br: 256, jp: 176, fr: 432 };
  var shelf = document.getElementById('shelf'), svg = document.getElementById('wmap');
  if (shelf && svg) {
    var NS = 'http://www.w3.org/2000/svg', C = 10;
    svg.setAttribute('viewBox', '0 0 ' + MAP[0].length * C + ' ' + MAP.length * C);
    MAP.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (r[x] === '#') { var e = document.createElementNS(NS, 'rect'); e.setAttribute('x', x * C + 1); e.setAttribute('y', y * C + 1); e.setAttribute('width', C - 2); e.setAttribute('height', C - 2); e.setAttribute('class', 'land'); svg.appendChild(e); } });
    var spots = {};
    Object.keys(SPOT).forEach(function (id) {
      var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'spot'); g.dataset.id = id;
      SPOT[id].forEach(function (p) { var e = document.createElementNS(NS, 'rect'); e.setAttribute('x', p[0] * C); e.setAttribute('y', p[1] * C); e.setAttribute('width', C); e.setAttribute('height', C); g.appendChild(e); });
      var pin = document.createElementNS(NS, 'path'), p0 = SPOT[id][0];
      pin.setAttribute('d', 'M' + (p0[0] * C + 5) + ' ' + (p0[1] * C - 2) + 'l-7 -12h14z'); pin.setAttribute('class', 'pin'); g.appendChild(pin);
      svg.appendChild(g); spots[id] = g;
    });
    var read = {}; try { read = JSON.parse(get('flipkin.estante.v1') || '{}') || {}; } catch (e) { read = {}; }
    var toast = document.getElementById('ach'), toastT;
    function achieve(key) {
      toast.querySelector('p b').textContent = t('e.a' + key + 't'); toast.querySelector('p > span').textContent = t('e.a' + key + 'd');
      toast.hidden = false; toast.classList.remove('show'); void toast.offsetWidth; toast.classList.add('show');
      clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove('show'); }, 4200);
      if (window.FK_SFX) window.FK_SFX();
    }
    function update(changed) {
      var ids = Object.keys(read).filter(function (k) { return read[k]; }), n = ids.length;
      shelf.querySelectorAll('[data-book]').forEach(function (b) {
        var on = !!read[b.dataset.book]; b.classList.toggle('done', on);
        var btn = b.querySelector('button'); btn.setAttribute('aria-pressed', String(on)); btn.textContent = t(on ? 'e.done' : 'e.mark');
      });
      Object.keys(spots).forEach(function (id) { spots[id].classList.toggle('on', !!read[id]); });
      document.getElementById('e-n').textContent = n + '/3';
      document.getElementById('e-p').textContent = ids.reduce(function (a, k) { return a + PAGES[k]; }, 0).toLocaleString(lang === 'en' ? 'en' : lang === 'es' ? 'es' : 'pt-BR');
      document.getElementById('e-c').textContent = n;
      document.getElementById('e-bar').style.width = (n / 3 * 100) + '%';
      if (changed && read[changed]) { achieve(n === 3 ? '3' : n === 2 ? '2' : '1'); if (window.FK_CONSOLE) window.FK_CONSOLE.visit(changed); }
    }
    shelf.querySelectorAll('[data-book] button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.closest('[data-book]').dataset.book; read[id] = !read[id]; set('flipkin.estante.v1', JSON.stringify(read)); update(id);
      });
    });
    document.getElementById('e-reset').addEventListener('click', function () { read = {}; set('flipkin.estante.v1', '{}'); update(); });
    var upShelf = function () { update(); };
  }

  /* ================= fundador ================= */
  var cv = document.getElementById('fd-canvas'), F = window.FK_FOUNDER;
  var fdName = document.getElementById('fd-name'), style = get('flipkin.capa') || 'plataforma', pos = 0, link = '';
  function TT() {
    return { you: t('fd.you'), sleeveTop: t('fd.sleeveTop'), limited: t('fd.limited'), founder: t('fd.founder'), founderTag: t('fd.tag'), shareLine: t('fd.shareLine'), shareCta: t('fd.shareCta'),
      genre: { plataforma: t('fd.g0'), rpg: t('fd.g1'), corrida: t('fd.g2'), nave: t('fd.g3') } };
  }
  function nm() { return (fdName.value || '').replace(/\s+/g, ' ').trim().slice(0, 18); }
  function num() { return pos || 0; }
  function paint() {
    if (!cv || !F) return;
    F.draw(cv, nm(), style, num(), TT(), 'card');
    cv.setAttribute('aria-label', t('fd.alt').replace('{name}', nm() || t('fd.you')).replace('{style}', TT().genre[style]));
    document.querySelectorAll('[data-style]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.style === style)); });
  }
  if (cv && F) {
    fdName.value = get('flipkin.nome') || '';
    fdName.addEventListener('input', function () { set('flipkin.nome', fdName.value.slice(0, 18)); paint(); });
    document.querySelectorAll('[data-style]').forEach(function (b) { b.addEventListener('click', function () { style = b.dataset.style; set('flipkin.capa', style); paint(); }); });
    document.getElementById('fd-shuffle').addEventListener('click', function () { var s = F.styles; style = s[(s.indexOf(style) + 1 + Math.floor(Math.random() * 3)) % 4]; set('flipkin.capa', style); paint(); });
    window.addEventListener('fk:joined', function (e) { pos = e.detail.posicao || 0; link = e.detail.link || ''; document.getElementById('fd-share-box').hidden = false; paint(); });
    function blob(cb) { var c = document.createElement('canvas'); c.width = 900; c.height = 1200; F.draw(c, nm(), style, num(), TT(), 'share'); c.toBlob(cb, 'image/png'); }
    function file() { return 'flipkin-' + (nm() || 'fundador').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.png'; }
    document.getElementById('fd-share').addEventListener('click', function () {
      blob(function (b) {
        var f = new File([b], file(), { type: 'image/png' }), text = t('fd.msg') + (link ? ' ' + link : ' ' + location.origin + location.pathname);
        if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: 'FlipKin', text: text }).catch(function () {});
        else { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = file(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }
      });
    });
    document.getElementById('fd-down').addEventListener('click', function () {
      blob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = file(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); });
    });
    if (document.fonts && document.fonts.load) Promise.all(["24px 'Russo One'", "16px Silkscreen", "12px 'Press Start 2P'"].map(function (f) { return document.fonts.load(f); })).then(paint, paint);
  }

  var prev = window.__fkOnLang;
  window.__fkOnLang = function (l) { if (prev) prev(l); lang = l; if (upShelf) upShelf(); paint(); };
  if (window.__fkApply) window.__fkApply();
})();
