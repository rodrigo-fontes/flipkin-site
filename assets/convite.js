/* FlipKin · botões de compartilhar o link de convite (Issue #1455). Só links comuns, sem script de terceiros. */
(function () {
  'use strict';
  var IC = {
    wa: '<path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.4-.2-2.4.7.7-2.3-.2-.4A8 8 0 0 1 12 4zm-3 4c-.3 0-.7.2-.9.6-.3.5-.5 1.1-.2 1.9.5 1.3 1.6 2.8 3.4 3.9 1.2.7 2.2 1 3 .9.7-.1 1.4-.7 1.5-1.4l-.1-.4-1.8-.9-.5.1-.6.7c-.8-.3-1.6-.9-2.2-1.7l-.2-.4.6-.7.1-.4-.9-2c-.1-.2-.2-.2-.4-.2z"/>',
    tg: '<path fill="#fff" d="M21 3 2 10.5l5.5 2L10 20l3-4 4.5 3.5zM9 12.5l9-6.5-7 7z"/>',
    x: '<path fill="#fff" d="M3 3h5l4.2 5.7L17 3h3l-6.5 7.4L21 21h-5l-4.5-6L6.3 21H3.5l7-8z"/>',
    fb: '<path fill="#fff" d="M14 22v-8h3l.5-3.5H14V8.3c0-1 .4-1.8 1.9-1.8H18V3.3C17.6 3.25 16.5 3 15.3 3 12.5 3 10.5 4.7 10.5 7.8v2.7h-3V14h3v8z"/>',
    em: '<path fill="#fff" d="M2 5h20v14H2zm2 2v1.2l8 5 8-5V7zm16 3.6-8 5-8-5V17h16z"/>',
    cp: '<path fill="#1d1b3a" d="M8 2h12v14H8zm2 2v10h8V4zM4 8h2v12h10v2H4z"/>',
    sh: '<path fill="#1d1b3a" d="M18 2a3 3 0 1 1-2.4 4.8L9 10.3a3 3 0 0 1 0 3.4l6.6 3.5A3 3 0 1 1 15 19l-.1-.5-6.3-3.4a3 3 0 1 1 0-6.2l6.3-3.4L15 5a3 3 0 0 1 3-3z"/>',
    ig: '<defs><linearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#f58529"/><stop offset=".5" stop-color="#dd2a7b"/><stop offset="1" stop-color="#ff7a4d"/></linearGradient></defs><path fill="url(#igGrad)" fill-rule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM7 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zM12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM17.5 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>'
  };

  function celular() {
    return !!((window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent || ''));
  }

  function links(link, msg, rotuloEmail) {
    var m = encodeURIComponent(msg), u = encodeURIComponent(link);
    return [
      ['wa', 'WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(msg + ' ' + link), true],
      ['tg', 'Telegram', 'https://t.me/share/url?url=' + u + '&text=' + m, true],
      ['x', 'X', 'https://x.com/intent/post?text=' + m + '&url=' + u, true],
      ['fb', 'Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u, true],
      ['em', rotuloEmail, 'mailto:?subject=FlipKin&body=' + encodeURIComponent(msg + ' ' + link), false]
    ];
  }

  function el(tag, cls, rot, icone) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (icone) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = IC[icone]; e.appendChild(s); }
    e.appendChild(document.createTextNode(rot));
    return e;
  }

  // o.redes: fileira; o.aviso: <p aria-live>; o.campo: <input readonly>; o.t: função de texto.
  function montar(o) {
    var t = o.t, link = o.campo.value, msg = t('ref.msg'), cel = celular(), timer;
    o.redes.textContent = '';
    function avisar(chave) { o.aviso.textContent = '✓ ' + t(chave); clearTimeout(timer); timer = setTimeout(function () { o.aviso.textContent = ''; }, 4000); }
    function copiar() {
      var fim = function () { avisar('ref.copied'); };
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(link).then(fim, function () { o.campo.select(); });
      o.campo.select(); try { document.execCommand('copy'); fim(); } catch (e) {}
      return Promise.resolve();
    }
    var tem = !!navigator.share;
    if (cel && tem) {
      var sh = el('button', 'unico', t('ref.share'), 'sh'); sh.type = 'button';
      sh.addEventListener('click', function () {
        navigator.share({ title: 'FlipKin', text: msg, url: link }).catch(function (e) { if (!e || e.name !== 'AbortError') copiar(); });
      });
      o.redes.appendChild(sh);
    } else {
      links(link, msg, t('ref.mail')).forEach(function (l) {
        var a = el('a', l[0], l[1], l[0]); a.href = l[2];
        if (l[3]) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        o.redes.appendChild(a);
      });
      var cp = el('button', 'cp', t('ref.copy'), 'cp'); cp.type = 'button';
      cp.addEventListener('click', copiar); o.redes.appendChild(cp);
    }
    if (cel) {
      var ig = el('button', 'ig', 'Instagram', 'ig'); ig.type = 'button';
      ig.addEventListener('click', function () {
        copiar().then(function () { avisar('ref.igok'); try { location.href = 'instagram://app'; } catch (e) {} });
      });
      o.redes.appendChild(ig);
    }
  }

  window.FK_CONVITE = { montar: montar, celular: celular, links: links };
})();
