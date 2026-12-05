/* FlipKin · celular: botão fixo da lista e blocos recolhidos (só abaixo de 700 px) */
(function () {
  'use strict';
  var mq = window.matchMedia ? matchMedia('(max-width:700px)') : { matches: false };
  var play = document.getElementById('jogar'), faq = document.querySelector('.faq');
  var bar = document.getElementById('mcta'), opened = { play: false, faq: false };

  function fold() {
    if (play) play.classList.toggle('m-fold', mq.matches && !opened.play);
    if (faq) faq.classList.toggle('m-fold', mq.matches && !opened.faq);
  }
  fold();
  if (mq.addEventListener) mq.addEventListener('change', fold);

  var bp = document.getElementById('m-play'), bf = document.getElementById('m-faq');
  if (bp) bp.addEventListener('click', function () {
    opened.play = true; fold(); bp.setAttribute('aria-expanded', 'true');
    var c = document.getElementById('console'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  if (bf) bf.addEventListener('click', function () { opened.faq = true; fold(); bf.setAttribute('aria-expanded', 'true'); });

  /* barra fixa: some enquanto o botão do topo ou o formulário estão na tela */
  if (bar && 'IntersectionObserver' in window) {
    var seen = {}, upd = function () { bar.classList.toggle('on', !(seen.top || seen.form)); };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target === topBtn ? 'top' : 'form'] = e.isIntersecting; });
      upd();
    });
    var topBtn = document.querySelector('.hero .ctas'), form = document.getElementById('lista');
    seen.top = true; upd();
    if (topBtn) io.observe(topBtn); if (form) io.observe(form);
  } else if (bar) { bar.classList.add('on'); }
})();
