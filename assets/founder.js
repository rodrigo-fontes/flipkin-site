/* FlipKin · cartucho prateado de fundador e capinha gerada (estojo nas proporções 105 × 170 × 11 mm, cantos arredondados) (desenho em canvas, também usado para compartilhar). */
(function () {
  'use strict';
  var FONT_T = "'Russo One', system-ui, sans-serif", FONT_P = "'Press Start 2P', monospace", FONT_S = "Silkscreen, monospace", FONT_C = "Inter, system-ui, sans-serif";
  var STYLES = ['plataforma', 'rpg', 'corrida', 'nave'];
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function px(g, x, y, s, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), s, s); }
  function sprite(g, rows, x, y, s, c) { rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] === '#') px(g, x + i * s, y + j * s, s, c); }); }
  function fitText(g, text, font, max, start) { var size = start; do { g.font = font.replace('{s}', size); size -= 2; } while (g.measureText(text).width > max && size > 10); return size + 2; }

  /* ---- artes da capinha, inspiradas em gêneros de jogos dos anos 80 e 90 (desenhos originais) ---- */
  var ART = {
    plataforma: function (g, x, y, w, h, R) {
      g.fillStyle = '#5ec8ff'; g.fillRect(x, y, w, h);
      for (var c = 0; c < 4; c++) { var cx = x + R() * w, cy = y + 40 + R() * h * 0.35; ['.####.', '######', '.####.'].forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] === '#') px(g, cx + i * 14, cy + j * 14, 14, '#fff'); }); }
      g.fillStyle = '#4fae32'; g.beginPath(); g.ellipse(x + w * 0.25, y + h, w * 0.4, h * 0.32, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#3d9126'; g.beginPath(); g.ellipse(x + w * 0.8, y + h, w * 0.35, h * 0.26, 0, Math.PI, 0); g.fill();
      for (var b = 0; b < 5; b++) { g.fillStyle = b % 2 ? '#e8823c' : '#d4682a'; g.fillRect(x + w * 0.18 + b * 46, y + h * 0.5, 44, 44); g.strokeStyle = '#7a3a12'; g.lineWidth = 3; g.strokeRect(x + w * 0.18 + b * 46, y + h * 0.5, 44, 44); }
      for (var s = 0; s < 6; s++) sprite(g, ['..#..', '.###.', '#####', '.###.', '..#..'], x + 60 + R() * (w - 120), y + h * 0.3 + R() * h * 0.15, 6, '#ffd23f');
      g.fillStyle = '#8a5a2b'; g.fillRect(x, y + h - 54, w, 54); for (var t = 0; t < w; t += 36) { g.fillStyle = '#6e4520'; g.fillRect(x + t, y + h - 54, 18, 18); }
    },
    rpg: function (g, x, y, w, h, R) {
      var gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#1d1b4a'); gr.addColorStop(1, '#6a3fa8'); g.fillStyle = gr; g.fillRect(x, y, w, h);
      for (var i = 0; i < 40; i++) px(g, x + R() * w, y + R() * h * 0.6, 4, 'rgba(255,255,255,' + (0.4 + R() * 0.6) + ')');
      g.fillStyle = '#fdfaf0'; g.beginPath(); g.arc(x + w * 0.78, y + h * 0.2, 46, 0, 7); g.fill(); g.fillStyle = '#1d1b4a'; g.beginPath(); g.arc(x + w * 0.78 + 18, y + h * 0.2 - 8, 40, 0, 7); g.fill();
      g.fillStyle = '#2e2b6e'; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x + w * 0.3, y + h * 0.45); g.lineTo(x + w * 0.55, y + h * 0.7); g.lineTo(x + w * 0.8, y + h * 0.4); g.lineTo(x + w, y + h * 0.6); g.lineTo(x + w, y + h); g.fill();
      var cx = x + w * 0.42, cy = y + h * 0.42; g.fillStyle = '#14123a';
      [[0, 60, 40, 120], [50, 30, 30, 150], [90, 70, 60, 110], [160, 40, 30, 140], [-40, 90, 40, 90]].forEach(function (t) { g.fillRect(cx + t[0], cy + t[1], t[2], t[3]); for (var k = 0; k < t[2]; k += 12) g.fillRect(cx + t[0] + k, cy + t[1] - 10, 7, 10); });
      for (var wnd = 0; wnd < 6; wnd++) px(g, cx + 10 + wnd * 30, cy + 110 + (wnd % 2) * 30, 8, '#ffd23f');
      g.strokeStyle = '#e0b52f'; g.lineWidth = 10; g.strokeRect(x + 14, y + 14, w - 28, h - 28); g.lineWidth = 3; g.strokeRect(x + 28, y + 28, w - 56, h - 56);
    },
    corrida: function (g, x, y, w, h) {
      var gr = g.createLinearGradient(0, y, 0, y + h * 0.55); gr.addColorStop(0, '#2a1458'); gr.addColorStop(1, '#ff6b8b'); g.fillStyle = gr; g.fillRect(x, y, w, h * 0.55);
      g.save(); g.beginPath(); g.rect(x, y, w, h * 0.55); g.clip();
      for (var i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'transparent' : (i < 4 ? '#ffd23f' : '#ff8a4c'); if (i % 2 === 0) { g.beginPath(); g.rect(x + w / 2 - 150, y + h * 0.22 + i * 16, 300, 12); g.save(); g.clip(); g.beginPath(); g.arc(x + w / 2, y + h * 0.55, 150, 0, 7); g.fill(); g.restore(); } }
      g.restore();
      g.fillStyle = '#1d1b3a'; g.fillRect(x, y + h * 0.55, w, h * 0.45);
      g.strokeStyle = '#ff4f9a'; g.lineWidth = 3;
      for (var l = 0; l < 12; l++) { var ty = y + h * 0.55 + Math.pow(l / 12, 1.8) * h * 0.45; g.beginPath(); g.moveTo(x, ty); g.lineTo(x + w, ty); g.stroke(); }
      for (var v = -6; v <= 6; v++) { g.beginPath(); g.moveTo(x + w / 2 + v * 14, y + h * 0.55); g.lineTo(x + w / 2 + v * 120, y + h); g.stroke(); }
      g.fillStyle = '#2ec4b6'; g.beginPath(); g.moveTo(x + w / 2 - 40, y + h * 0.55); g.lineTo(x + w / 2 + 40, y + h * 0.55); g.lineTo(x + w / 2 + 230, y + h); g.lineTo(x + w / 2 - 230, y + h); g.globalAlpha = 0.25; g.fill(); g.globalAlpha = 1;
      [[0.12, 1], [0.86, -1]].forEach(function (p) { var bx = x + w * p[0], by = y + h * 0.55; g.fillStyle = '#14123a'; g.fillRect(bx - 4, by - 120, 8, 120); for (var f = 0; f < 5; f++) { g.beginPath(); g.ellipse(bx + (f - 2) * 22, by - 120 + Math.abs(f - 2) * 10, 30, 8, (f - 2) * 0.5, 0, 7); g.fill(); } });
      sprite(g, ['..######..', '.##....##.', '##########', '#.######.#', '##.####.##', '##......##'], x + w / 2 - 60, y + h * 0.76, 12, '#e85a3c'); g.fillStyle = '#ffd23f'; g.fillRect(x + w / 2 - 60 + 12, y + h * 0.76 + 36, 12, 12); g.fillRect(x + w / 2 - 60 + 96, y + h * 0.76 + 36, 12, 12);
    },
    nave: function (g, x, y, w, h, R) {
      g.fillStyle = '#0b0a22'; g.fillRect(x, y, w, h);
      for (var i = 0; i < 90; i++) px(g, x + R() * w, y + R() * h, R() > 0.85 ? 6 : 3, R() > 0.7 ? '#c9c2ff' : '#fff');
      g.fillStyle = '#7b5bd6'; g.beginPath(); g.arc(x + w * 0.75, y + h * 0.28, 80, 0, 7); g.fill();
      g.fillStyle = '#5b3fc4'; g.beginPath(); g.arc(x + w * 0.75 + 20, y + h * 0.28 + 16, 60, 0, 7); g.fill();
      g.strokeStyle = '#ffd23f'; g.lineWidth = 8; g.beginPath(); g.ellipse(x + w * 0.75, y + h * 0.28, 130, 26, -0.3, 0, 7); g.stroke();
      sprite(g, ['....##....', '...####...', '...#..#...', '..######..', '.##.##.##.', '##########', '#.#.##.#.#', '..#....#..'], x + w * 0.3, y + h * 0.58, 12, '#e2deff');
      for (var s = 0; s < 3; s++) g.fillStyle = '#ff4f9a', g.fillRect(x + w * 0.3 + 54, y + h * 0.52 - s * 40, 8, 22);
      for (var e = 0; e < 3; e++) sprite(g, ['..#..', '.###.', '##.##', '.###.', '..#..'], x + 80 + e * 150, y + 90 + (e % 2) * 40, 8, '#4fae32');
    }
  };

  function sleeve(g, X, Y, W, H, name, style, num, T) {
    var R = rng(hash(name + style));
    g.save();
    rr(g, X, Y, W, H, 6); g.fillStyle = '#14123a'; g.fill(); g.clip();
    var ax = X + 26, ay = Y + 130, aw = W - 52, ah = H - 330;
    g.save(); g.beginPath(); g.rect(ax, ay, aw, ah); g.clip(); ART[style](g, ax, ay, aw, ah, R); g.restore();
    g.fillStyle = '#e85a3c'; g.fillRect(X, Y, W, 104);
    g.fillStyle = '#fdfaf0'; g.font = '30px ' + FONT_S; g.textBaseline = 'middle'; g.fillText('FLIPKIN', X + 30, Y + 38);
    g.font = '18px ' + FONT_S; g.fillText(T.sleeveTop, X + 30, Y + 76);
    g.textAlign = 'right'; g.font = '16px ' + FONT_P; g.fillText('Nº ' + (num ? String(num).padStart(4, '0') : '????'), X + W - 30, Y + 52); g.textAlign = 'left';
    ['#ffd23f', '#4fae32', '#3aa6e8', '#fdfaf0'].forEach(function (c, i) { g.fillStyle = c; g.fillRect(X + W - 150 + i * 30, Y + 82, 22, 10); });
    var by = Y + H - 200; g.fillStyle = 'rgba(20,18,58,0.92)'; g.fillRect(X, by, W, 200);
    var label = name ? name.toUpperCase() : T.you; var sz = fitText(g, label, '{s}px ' + FONT_T, W - 60, 92);
    var grad = g.createLinearGradient(0, by + 40, 0, by + 40 + sz); grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.48, '#e9e6ff'); grad.addColorStop(0.5, '#8f82ff'); grad.addColorStop(0.75, '#c9c2ff'); grad.addColorStop(1, '#ffffff');
    g.save(); g.translate(X + 30, by + 30); g.transform(1, 0, -0.2, 1, 0, 0); g.font = sz + 'px ' + FONT_T; g.textBaseline = 'top';
    g.fillStyle = '#e85a3c'; g.fillText(label, 8 + 10, 8); g.fillStyle = '#2e2b6e'; g.fillText(label, 5 + 10, 5); g.fillStyle = grad; g.fillText(label, 10, 0); g.restore();
    var fs = 20; g.textBaseline = 'alphabetic';
    do { g.font = fs + 'px ' + FONT_S; fs -= 1; } while (g.measureText(T.genre[style]).width + g.measureText(T.limited).width + 30 > W - 60 && fs > 10);
    g.fillStyle = '#c9c2ff'; g.fillText(T.genre[style], X + 30, by + 170);
    g.textAlign = 'right'; g.fillStyle = '#ffd23f'; g.fillText(T.limited, X + W - 30, by + 170); g.textAlign = 'left';
    g.restore();
  }


  /* ---- a capinha como objeto de verdade: caixa de papelão impressa, com espessura, textura, luz e sombra suave ---- */
  var NOISE = null;
  function noise(g) {
    if (NOISE) return NOISE;
    var c = document.createElement('canvas'); c.width = c.height = 160; var x = c.getContext('2d'), d = x.createImageData(160, 160), R = rng(7);
    for (var i = 0; i < d.data.length; i += 4) { var v = 110 + R() * 140 | 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 26 + R() * 30 | 0; }
    x.putImageData(d, 0, 0);
    for (var f = 0; f < 260; f++) { x.fillStyle = 'rgba(' + (R() > 0.5 ? '255,255,255' : '0,0,0') + ',' + (0.05 + R() * 0.07) + ')'; x.fillRect(R() * 160, R() * 160, 1 + R() * 9, 1); }
    NOISE = g.createPattern(c, 'repeat'); return NOISE;
  }
  function boxed(g, X, Y, W, H, D, paint) {
    var off = document.createElement('canvas'); off.width = W; off.height = H; var o = off.getContext('2d'); paint(o, 0, 0);
    var dy = D * 0.55;
    g.save();
    g.shadowColor = 'rgba(8,6,28,0.55)'; g.shadowBlur = 34; g.shadowOffsetX = 18; g.shadowOffsetY = 24;
    g.beginPath(); g.moveTo(X + 6, Y); g.lineTo(X + W, Y); g.lineTo(X + W + D, Y + dy); g.lineTo(X + W + D, Y + H + dy); g.lineTo(X + D, Y + H + dy); g.lineTo(X, Y + H); g.closePath(); g.fillStyle = '#2a2650'; g.fill();
    g.restore();
    // lateral: a impressão continua na dobra, mais escura
    g.save(); g.beginPath(); g.moveTo(X + W, Y + 3); g.lineTo(X + W + D, Y + dy + 3); g.lineTo(X + W + D, Y + H + dy - 3); g.lineTo(X + W, Y + H - 3); g.closePath(); g.clip();
    g.drawImage(off, W - 2, 0, 2, H, X + W, Y, D, H + dy); var sd = g.createLinearGradient(X + W, 0, X + W + D, 0); sd.addColorStop(0, 'rgba(0,0,0,0.42)'); sd.addColorStop(1, 'rgba(0,0,0,0.62)'); g.fillStyle = sd; g.fillRect(X + W, Y, D, H + dy);
    g.fillStyle = noise(g); g.fillRect(X + W, Y, D, H + dy); g.restore();
    // base: a borda do papelão
    g.save(); g.beginPath(); g.moveTo(X + 3, Y + H); g.lineTo(X + W, Y + H); g.lineTo(X + W + D, Y + H + dy); g.lineTo(X + D + 3, Y + H + dy); g.closePath(); g.clip();
    g.drawImage(off, 0, H - 2, W, 2, X, Y + H, W + D, dy); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(X, Y + H, W + D, dy); g.restore();
    // frente impressa
    g.save(); rr(g, X, Y, W, H, 6); g.clip(); g.drawImage(off, X, Y);
    g.globalCompositeOperation = 'overlay'; g.fillStyle = noise(g); g.fillRect(X, Y, W, H); g.globalCompositeOperation = 'source-over';
    var lg = g.createLinearGradient(X, Y, X + W, Y + H); lg.addColorStop(0, 'rgba(255,255,255,0.16)'); lg.addColorStop(0.45, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(0,0,0,0.26)'); g.fillStyle = lg; g.fillRect(X, Y, W, H);
    g.save(); g.translate(X + W * 0.22, Y); g.transform(1, 0, -0.42, 1, 0, 0); var sp = g.createLinearGradient(0, 0, W * 0.34, 0); sp.addColorStop(0, 'rgba(255,255,255,0)'); sp.addColorStop(0.5, 'rgba(255,255,255,0.11)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sp; g.fillRect(0, 0, W * 0.34, H); g.restore();
    var vg = g.createRadialGradient(X + W * 0.4, Y + H * 0.35, W * 0.2, X + W * 0.5, Y + H * 0.5, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.22)'); g.fillStyle = vg; g.fillRect(X, Y, W, H);
    g.restore();
    // quinas gastas e o vinco da dobra
    g.save(); rr(g, X + 1, Y + 1, W - 2, H - 2, 6); g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 1.5; g.stroke();
    g.beginPath(); g.moveTo(X + W, Y + 2); g.lineTo(X + W, Y + H - 2); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1.2; g.stroke(); g.restore();
  }


  /* ---- caixa em perspectiva (3/4), como foto de caixa de console: frente impressa + lombada com os nomes ---- */
  function spineArt(o, D, H, name, style, num, T) {
    o.fillStyle = '#14123a'; o.fillRect(0, 0, D, H);
    o.fillStyle = '#e85a3c'; o.fillRect(0, 0, D, 104);
    o.save(); o.translate(D / 2, 52); o.rotate(-Math.PI / 2); o.fillStyle = '#fdfaf0'; o.font = '22px ' + FONT_S; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText('FLIPKIN', 0, 0); o.restore();
    ['#ffd23f', '#4fae32', '#3aa6e8', '#fdfaf0'].forEach(function (c, i) { o.fillStyle = c; o.fillRect(D / 2 - 26 + i * 14, 118, 10, 6); });
    var label = (name ? name.toUpperCase() : T.you);
    o.save(); o.translate(D / 2 + 4, H * 0.47); o.rotate(-Math.PI / 2);
    var sz = fitText(o, label, '{s}px ' + FONT_T, H * 0.42, Math.min(52, D * 0.62));
    o.font = sz + 'px ' + FONT_T; o.textAlign = 'center'; o.textBaseline = 'middle';
    o.fillStyle = '#e85a3c'; o.fillText(label, 3, 3); o.fillStyle = '#ffffff'; o.fillText(label, 0, 0);
    o.font = '13px ' + FONT_S; o.fillStyle = '#c9c2ff'; o.fillText(T.sleeveTop, 0, -sz * 0.5 - 16 > -D / 2 ? sz * 0.5 + 16 : 0);
    o.restore();
    o.save(); o.translate(D / 2, H * 0.47 + H * 0.26 + 30); o.rotate(-Math.PI / 2); o.font = '12px ' + FONT_S; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#c9c2ff'; o.fillText(T.genre[style], 0, 0); o.restore();
    o.fillStyle = '#fdfaf0'; o.fillRect(8, H - 120, D - 16, 58); o.fillStyle = '#14123a'; o.font = '11px ' + FONT_S; o.textAlign = 'center'; o.textBaseline = 'middle';
    o.fillText('FK', D / 2, H - 103); o.fillText(num ? String(num).padStart(4, '0') : '????', D / 2, H - 80);
    sprite(o, ['..#..', '.###.', '#####', '.###.', '..#..'], D / 2 - 10, H - 46, 4, '#ffd23f');
  }

  function caseInsert(o, W, H, name, style, num, T) {
    // estojo plástico (o encarte fica dentro, com borda do estojo em volta)
    sleeve(o, 0, 0, W, H, name, style, num, T);
  }
  function thinSpine(o, D, H, name, style, num, T) {
    o.fillStyle = '#14123a'; o.fillRect(0, 0, D, H);
    o.fillStyle = '#e85a3c'; o.fillRect(0, 0, D, 101);
    o.save(); o.translate(D / 2, 55); o.rotate(-Math.PI / 2); o.fillStyle = '#fdfaf0'; o.font = '17px ' + FONT_S; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText('FLIPKIN', 0, 0); o.restore();
    var label = (name ? name.toUpperCase() : T.you);
    o.save(); o.translate(D / 2 + 1, H * 0.46); o.rotate(-Math.PI / 2);
    var sz = fitText(o, label, '{s}px ' + FONT_T, H * 0.5, 30); o.font = sz + 'px ' + FONT_T; o.textAlign = 'center'; o.textBaseline = 'middle';
    o.fillStyle = '#e85a3c'; o.fillText(label, 2, 2); o.fillStyle = '#fff'; o.fillText(label, 0, 0); o.restore();
    o.save(); o.translate(D / 2, H - 110); o.rotate(-Math.PI / 2); o.font = '11px ' + FONT_S; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#ffd23f'; o.fillText('FK ' + (num ? String(num).padStart(4, '0') : '????'), 0, 0); o.restore();
    sprite(o, ['..#..', '.###.', '#####', '.###.', '..#..'], D / 2 - 10, H - 50, 4, '#ffd23f');
  }
  function box3d(g, X, Y, MW, MH, W, D, H, front, spine, plastic) {
    var th = 0.26, f = 1e6, c = Math.cos(th), sn = Math.sin(th);
    function P(x, z) { var X1 = x * c + z * sn, Z1 = -x * sn + z * c, k = f / (f - Z1); return { x: X1 * k, k: k }; }
    var a = P(-W / 2, -D / 2), b = P(-W / 2, D / 2), e = P(W / 2, D / 2);
    var minX = a.x, maxX = e.x, maxK = Math.max(a.k, b.k, e.k), scl = Math.min(MW / (maxX - minX), MH / (H * maxK));
    var ox = X - minX * scl, oy = Y + MH / 2;
    var fo = document.createElement('canvas'); fo.width = W; fo.height = H; front(fo.getContext('2d'));
    var so = document.createElement('canvas'); so.width = D; so.height = H; spine(so.getContext('2d'));
    function face(src, n, pt, shade) {
      var prev = null;
      for (var i = 0; i <= n; i++) {
        var q = pt(i / n), sx = ox + q.x * scl, hh = H * q.k * scl;
        if (prev) { var w = sx - prev.sx; if (w > 0) { g.drawImage(src, (i - 1) * src.width / n, 0, src.width / n, H, prev.sx, oy - prev.hh / 2, w + 0.6, Math.max(prev.hh, hh)); } }
        prev = { sx: sx, hh: hh };
      }
      return prev;
    }
    // sombra no chão
    g.save(); var gx0 = ox + a.x * scl, gx1 = ox + e.x * scl, gy = oy + H * maxK * scl / 2;
    g.shadowColor = 'rgba(8,6,28,0.6)'; g.shadowBlur = 40; g.shadowOffsetX = 26; g.shadowOffsetY = 10;
    g.beginPath(); g.moveTo(gx0 + 10, oy - H * a.k * scl / 2 + 20); g.lineTo(gx1 - 4, oy - H * e.k * scl / 2 + 20); g.lineTo(gx1 - 4, oy + H * e.k * scl / 2 - 4); g.lineTo(gx0 + 10, oy + H * a.k * scl / 2 - 4); g.closePath(); g.fillStyle = '#1d1b3a'; g.fill(); g.restore();
    // sombra de contato: faixa escura e estreita sob a base, mais forte onde o estojo encosta na superfície
    g.save(); var cy = gy + 2, cw0 = (gx1 - gx0);
    g.translate(gx0 + cw0 / 2, cy); g.scale(1, 0.05); var cgr = g.createRadialGradient(0, 0, 0, 0, 0, cw0 * 0.62); cgr.addColorStop(0, 'rgba(10,6,30,0.75)'); cgr.addColorStop(0.7, 'rgba(10,6,30,0.35)'); cgr.addColorStop(1, 'rgba(10,6,30,0)'); g.fillStyle = cgr; g.beginPath(); g.arc(0, 0, cw0 * 0.62, 0, 7); g.fill(); g.restore();
    var G = g, L = document.createElement('canvas'); L.width = G.canvas.width; L.height = G.canvas.height; g = L.getContext('2d');
    // lombada
    face(so, D, function (u) { return P(-W / 2, -D / 2 + u * D); });
    g.save(); g.beginPath(); var s0 = P(-W / 2, -D / 2), s1 = P(-W / 2, D / 2);
    g.moveTo(ox + s0.x * scl, oy - H * s0.k * scl / 2); g.lineTo(ox + s1.x * scl, oy - H * s1.k * scl / 2); g.lineTo(ox + s1.x * scl, oy + H * s1.k * scl / 2); g.lineTo(ox + s0.x * scl, oy + H * s0.k * scl / 2); g.closePath(); g.clip();
    var sg = g.createLinearGradient(ox + s0.x * scl, 0, ox + s1.x * scl, 0); sg.addColorStop(0, 'rgba(0,0,0,0.38)'); sg.addColorStop(1, 'rgba(0,0,0,0.16)'); g.fillStyle = sg; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    g.globalCompositeOperation = 'overlay'; g.fillStyle = noise(g); g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore();
    // frente
    face(fo, Math.round(W / 2), function (u) { return P(-W / 2 + u * W, D / 2); });
    var f0 = P(-W / 2, D / 2), f1 = P(W / 2, D / 2);
    function frontPath() { g.beginPath(); g.moveTo(ox + f0.x * scl, oy - H * f0.k * scl / 2); g.lineTo(ox + f1.x * scl, oy - H * f1.k * scl / 2); g.lineTo(ox + f1.x * scl, oy + H * f1.k * scl / 2); g.lineTo(ox + f0.x * scl, oy + H * f0.k * scl / 2); g.closePath(); }
    g.save(); frontPath(); g.clip();
    g.globalCompositeOperation = 'overlay'; g.fillStyle = noise(g); g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.globalCompositeOperation = 'source-over';
    var x0 = ox + f0.x * scl, x1 = ox + f1.x * scl;
    var lg = g.createLinearGradient(x0, 0, x1, 0); lg.addColorStop(0, 'rgba(255,255,255,0.14)'); lg.addColorStop(0.55, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(0,0,0,0.2)'); g.fillStyle = lg; g.fillRect(x0, 0, x1 - x0, g.canvas.height);
    var sp = g.createLinearGradient(x0 + (x1 - x0) * 0.15, oy - 300, x0 + (x1 - x0) * 0.55, oy + 300); sp.addColorStop(0, 'rgba(255,255,255,0)'); sp.addColorStop(0.5, 'rgba(255,255,255,0.12)'); sp.addColorStop(0.62, 'rgba(255,255,255,0.03)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sp; g.fillRect(x0, 0, x1 - x0, g.canvas.height);
    g.restore();
    // arestas: a dobra entre lombada e frente pega luz; contorno levemente gasto
    g.save(); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0, oy - H * f0.k * scl / 2); g.lineTo(x0, oy + H * f0.k * scl / 2); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 1.4, oy - H * f0.k * scl / 2); g.lineTo(x0 + 1.4, oy + H * f0.k * scl / 2); g.stroke(); g.restore();
    var out = { scl: scl, x1: x1, bottom: oy + H * f1.k * scl / 2, kf: (f0.k + f1.k) / 2 };
    var rad = W * 0.04 * scl, pts = [[ox + s0.x * scl, oy - H * s0.k * scl / 2], [x1, oy - H * f1.k * scl / 2], [x1, oy + H * f1.k * scl / 2], [ox + s0.x * scl, oy + H * s0.k * scl / 2]];
    if (plastic) {   // filme plástico por cima: reflexo largo, brilho na borda e cantos arredondados do estojo
      g.save(); frontPath(); g.clip();
      var rf = g.createLinearGradient(x0, oy - 420, x1, oy + 420); rf.addColorStop(0, 'rgba(255,255,255,0.22)'); rf.addColorStop(0.28, 'rgba(255,255,255,0.05)'); rf.addColorStop(0.3, 'rgba(255,255,255,0)'); rf.addColorStop(0.7, 'rgba(255,255,255,0)'); rf.addColorStop(0.72, 'rgba(255,255,255,0.08)'); rf.addColorStop(1, 'rgba(255,255,255,0.02)'); g.fillStyle = rf; g.fillRect(x0, 0, x1 - x0, g.canvas.height);
      g.restore();
      // textura fina do plástico (leve granulado) e bisel: luz no alto e na esquerda, sombra embaixo e na direita
      g.save(); frontPath(); g.clip(); g.globalAlpha = 0.5; g.globalCompositeOperation = 'soft-light'; g.fillStyle = noise(g); g.fillRect(x0, 0, x1 - x0, g.canvas.height); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      var fh2 = H * f0.k * scl, bt = oy - fh2 / 2, bb = oy + fh2 / 2;
      var tg = g.createLinearGradient(0, bt, 0, bt + 16); tg.addColorStop(0, 'rgba(255,255,255,0.32)'); tg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = tg; g.fillRect(x0, bt, x1 - x0, 16);
      var bg2 = g.createLinearGradient(0, bb - 20, 0, bb); bg2.addColorStop(0, 'rgba(0,0,0,0)'); bg2.addColorStop(1, 'rgba(0,0,0,0.32)'); g.fillStyle = bg2; g.fillRect(x0, bb - 20, x1 - x0, 20);
      var rg = g.createLinearGradient(x1 - 14, 0, x1, 0); rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(0,0,0,0.3)'); g.fillStyle = rg; g.fillRect(x1 - 14, bt, 14, fh2);
      var lg2 = g.createLinearGradient(x0, 0, x0 + 12, 0); lg2.addColorStop(0, 'rgba(255,255,255,0.22)'); lg2.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = lg2; g.fillRect(x0, bt, 12, fh2);
      // segundo reflexo, faixa estreita na diagonal, como luz de janela
      g.save(); g.translate(x0 + (x1 - x0) * 0.55, bt); g.transform(1, 0, -0.5, 1, 0, 0); var sg3 = g.createLinearGradient(0, 0, 38, 0); sg3.addColorStop(0, 'rgba(255,255,255,0)'); sg3.addColorStop(0.5, 'rgba(255,255,255,0.10)'); sg3.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sg3; g.fillRect(0, 0, 38, fh2); g.restore();
      g.restore();
    }
    g = G; g.save(); g.beginPath();   // cantos arredondados do estojo
    for (var i = 0; i < 4; i++) { var A = pts[(i + 3) % 4], B = pts[i], C = pts[(i + 1) % 4]; if (i === 0) g.moveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2); g.arcTo(B[0], B[1], C[0], C[1], rad); }
    g.closePath(); g.clip(); g.drawImage(L, 0, 0); g.restore();
    return out;
  }

  function silverCart(g, X, Y, S, name, num, T) {
    // Mesma forma do cartucho do console (app): faixa de estrias com "FLIPKIN" em relevo, rótulo rebaixado e seta; só o material é prata.
    var w = 250 * S, h = 289 * S, rt = 2.4 * S, rb = 5.6 * S;
    g.save(); g.translate(X, Y);
    g.beginPath(); g.moveTo(rt, 0); g.lineTo(w - rt, 0); g.arcTo(w, 0, w, rt, rt); g.lineTo(w, h - rb); g.arcTo(w, h, w - rb, h, rb); g.lineTo(rb, h); g.arcTo(0, h, 0, h - rb, rb); g.lineTo(0, rt); g.arcTo(0, 0, rt, 0, rt); g.closePath();
    var met = g.createLinearGradient(0, 0, w, h); met.addColorStop(0, '#f4f6fb'); met.addColorStop(0.25, '#b9c0cc'); met.addColorStop(0.5, '#eef1f6'); met.addColorStop(0.75, '#9aa3b2'); met.addColorStop(1, '#dfe4ec');
    g.save(); g.shadowColor = 'rgba(8,6,28,0.5)'; g.shadowBlur = 26 * S; g.shadowOffsetX = 12 * S; g.shadowOffsetY = 16 * S; g.fillStyle = met; g.fill(); g.restore(); g.fillStyle = met; g.fill(); g.strokeStyle = 'rgba(40,44,60,0.35)'; g.lineWidth = 2 * S; g.stroke();
    var rh = h * 0.24;
    for (var r = rh * 0.22; r < rh * 0.82; r += 8 * S) { g.fillStyle = 'rgba(40,44,60,0.2)'; g.fillRect(w * 0.03, r, w * 0.94, 2.2 * S); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(w * 0.03, r + 2.2 * S, w * 0.94, 1 * S); }
    g.font = (12.8 * S) + 'px ' + FONT_S; var pw = g.measureText('FLIPKIN').width + 40 * S, ph = 12.8 * S + 12 * S;
    rr(g, w / 2 - pw / 2 - 5.6 * S, rh / 2 - ph / 2 - 5.6 * S, pw + 11.2 * S, ph + 11.2 * S, (ph + 11.2 * S) / 2); g.fillStyle = '#c3c9d4'; g.fill();
    rr(g, w / 2 - pw / 2, rh / 2 - ph / 2, pw, ph, ph / 2); g.fillStyle = '#b3bac6'; g.fill(); g.strokeStyle = 'rgba(40,44,60,0.25)'; g.lineWidth = 1.5 * S; g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillText('FLIPKIN', w / 2 + 1 * S, rh / 2 + 1 * S); g.fillStyle = '#8a94a8'; g.fillText('FLIPKIN', w / 2, rh / 2); g.textAlign = 'left';
    var lx = w * 0.08, ly = rh + 4 * S, lw = w * 0.84, lh = h - ly - 29 * S;
    rr(g, lx, ly, lw, lh, 3 * S); g.fillStyle = '#7d8696'; g.fill();
    var ix = lx + 5 * S, iy = ly + 5 * S, iw = lw - 10 * S, ih = lh - 10 * S;
    var bg = g.createLinearGradient(0, iy, 0, iy + ih); bg.addColorStop(0, '#1d1b3a'); bg.addColorStop(1, '#4a3aa8'); g.fillStyle = bg; g.fillRect(ix, iy, iw, ih);
    g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip();
    for (var k = 0; k < 14; k++) { g.strokeStyle = 'rgba(201,194,255,' + (0.08 + (k % 3) * 0.05) + ')'; g.lineWidth = 3 * S; g.beginPath(); g.moveTo(ix + iw / 2, iy + ih * 0.55); g.lineTo(ix + iw / 2 + Math.cos(k / 14 * 6.283) * iw, iy + ih * 0.55 + Math.sin(k / 14 * 6.283) * iw); g.stroke(); }
    g.fillStyle = '#c0c7d4'; g.fillRect(ix, iy, iw, 18 * S); g.fillStyle = '#1d1b3a'; g.font = (9 * S) + 'px ' + FONT_S; g.textBaseline = 'middle'; g.fillText(T.founderTag, ix + 6 * S, iy + 9 * S);
    g.textAlign = 'right'; g.fillText('Nº ' + (num ? String(num).padStart(4, '0') : '????'), ix + iw - 6 * S, iy + 9 * S); g.textAlign = 'left';
    var label = name ? name.toUpperCase() : T.you, sz = fitText(g, label, '{s}px ' + FONT_T, iw - 20 * S, 34 * S);
    var grad = g.createLinearGradient(0, iy + 70 * S, 0, iy + 70 * S + sz); grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.5, '#c9d1de'); grad.addColorStop(0.52, '#8a94a8'); grad.addColorStop(1, '#ffffff');
    g.font = sz + 'px ' + FONT_T; g.textBaseline = 'top'; g.textAlign = 'center';
    g.fillStyle = '#e85a3c'; g.fillText(label, ix + iw / 2 + 3 * S, iy + 72 * S); g.fillStyle = grad; g.fillText(label, ix + iw / 2, iy + 69 * S);
    g.font = (8 * S) + 'px ' + FONT_S; g.fillStyle = '#c9c2ff'; g.fillText(T.founder, ix + iw / 2, iy + 120 * S);
    sprite(g, ['..#..', '.###.', '#####', '.###.', '..#..'], ix + iw / 2 - 10 * S, iy + 140 * S, 4 * S, '#ffd23f');
    g.restore(); g.textAlign = 'left';
    g.fillStyle = '#8a94a8'; g.beginPath(); g.moveTo(w / 2 - 13.6 * S, h - 21 * S); g.lineTo(w / 2 + 13.6 * S, h - 21 * S); g.lineTo(w / 2, h - 9 * S); g.fill();
    g.restore();
  }

  function draw(canvas, name, style, num, T, mode) {
    var g = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    g.clearRect(0, 0, W, H);
    if (mode === 'share') {
      var gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#14123a'); gr.addColorStop(0.5, '#5b3fc4'); gr.addColorStop(1, '#ff8a4c'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      for (var y = 0; y < H; y += 6) { g.fillStyle = 'rgba(255,255,255,0.03)'; g.fillRect(0, y, W, 2); }
      g.fillStyle = '#fff'; g.font = '64px ' + FONT_T; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText('FlipKin', W / 2, 50);
      g.font = '28px ' + FONT_C; g.fillStyle = '#e2deff'; g.fillText(T.shareLine, W / 2, 132); g.textAlign = 'left';
      var bs = box3d(g, 90, 190, 600, 880, 531, 56, 860, function (o) { caseInsert(o, 531, 860, name, style, num, T); }, function (o) { thinSpine(o, 56, 860, name, style, num, T); }, true);
      var cws = 531 * (57 / 105) * bs.scl * bs.kf; silverCart(g, 556, 700, cws / 250, name, num, T);
      g.fillStyle = '#1d1b3a'; g.font = '26px ' + FONT_S; g.textAlign = 'center'; g.fillText(T.shareCta, W / 2, H - 70); g.textAlign = 'left';
    } else {
      // escala real: estojo 105 × 170 × 11 mm e cartucho 57 × 66 mm
      var bx = box3d(g, 8, 30, 430, 745, 500, 52, 810, function (o) { caseInsert(o, 500, 810, name, style, num, T); }, function (o) { thinSpine(o, 52, 810, name, style, num, T); }, true);
      var cw = 500 * (57 / 105) * bx.scl * bx.kf, S = cw / 250;
      silverCart(g, 378, 462, S, name, num, T);
    }
  }
  window.FK_FOUNDER = { draw: draw, styles: STYLES, hash: hash };
})();
