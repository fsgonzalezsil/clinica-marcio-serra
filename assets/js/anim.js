(function () {
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cabeçalho compacta ao rolar
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('rolou', window.scrollY > 12); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Revelação ao rolar
  var alvos = [
    '.section-head', '.area', '.feature > .plate', '.feature-media', '.photos', '.split > .prose',
    '.person', '.t-group-head', '.t-item', '.member', '.article', '.contact > div',
    '.cta .plate', '.treatment-img', '.aside-box', '.form'
  ];
  var els = document.querySelectorAll(alvos.join(','));
  // atraso em cascata entre irmãos do mesmo grupo
  els.forEach(function (el) {
    var irmaos = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.matches(alvos.join(',')); });
    el.style.setProperty('--i', Math.min(irmaos.indexOf(el), 6));
    el.setAttribute('data-reveal', '');
  });

  if (reduz || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('visto'); });
    return;
  }
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('visto'); obs.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach(function (el) { obs.observe(el); });
})();
