/* NEXA Intelligence — comportamento do site
   1) Aplica os destinos definidos em config.js
   2) Menu mobile acessível
   3) Destaque da seção ativa no menu
   4) Ano no rodapé */
(function () {
  'use strict';

  var cfg = window.NEXA_CONFIG || {};
  var links = cfg.links || {};

  /* ---------- 1. Destinos configuráveis ---------- */
  function buildUrl(key) {
    var value = String(links[key] || '').trim();
    if (!value) return '';
    if (key === 'email') return 'mailto:' + value;
    if (key === 'whatsapp') {
      var digits = value.replace(/\D/g, '');
      if (!digits) return '';
      var text = cfg.whatsappMensagem ? '?text=' + encodeURIComponent(cfg.whatsappMensagem) : '';
      return 'https://wa.me/' + digits + text;
    }
    return /^https:\/\//.test(value) ? value : '';
  }

  document.querySelectorAll('[data-link]').forEach(function (el) {
    var url = buildUrl(el.getAttribute('data-link'));
    if (url) {
      el.setAttribute('href', url);
      el.removeAttribute('aria-disabled');
      el.removeAttribute('title');
      el.classList.remove('is-pending');
      if (/^https?:/.test(url)) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    } else {
      el.removeAttribute('href');
      el.classList.add('is-pending');
      el.setAttribute('aria-disabled', 'true');
      el.setAttribute('title', 'Destino em configuração');
    }
  });

  document.querySelectorAll('[data-text]').forEach(function (el) {
    var key = el.getAttribute('data-text');
    var value = String(links[key] || '').trim();
    if (!value) return;
    el.textContent = key === 'whatsapp' && cfg.whatsappExibicao ? cfg.whatsappExibicao : value;
  });

  document.querySelectorAll('[data-pending-note]').forEach(function (el) {
    el.hidden = Boolean(buildUrl(el.getAttribute('data-pending-note')));
  });

  /* ---------- 2. Menu mobile ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');

  function setOpen(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a[href]')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    var desktop = window.matchMedia('(min-width: 1120px)');
    var onChange = function (e) { if (e.matches) setOpen(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onChange);
  }

  /* ---------- 3. Seção ativa ---------- */
  var navLinks = document.querySelectorAll('.nav__list a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
        var link = byId[entry.target.id];
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  /* ---------- 4. Ano do rodapé ---------- */
  var year = document.getElementById('ano');
  if (year) year.textContent = String(new Date().getFullYear());
})();

/* v1.1 — cabeçalho ao rolar e animação de entrada (v2: inclui soluções) */
(function () {
  'use strict';
  var header = document.querySelector('.header');
  var onScroll = function () { if (header) header.classList.toggle('is-scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var targets = document.querySelectorAll('.section__head, .card, .area-card, .principle, .step, .invest-card, .invest-note, .modality, .benefit, .diag, .contact-item, .faq details, .about__text');
  if (!('IntersectionObserver' in window)) return;
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 3) * 90 + 'ms';
    revealObserver.observe(el);
  });
})();
