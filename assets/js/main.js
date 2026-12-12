/* Zihan Tan — homepage interactions (no dependencies). */
(function () {
  'use strict';
  window.__ztReady = true;

  var root = document.documentElement;
  var STORE_KEY = 'zt-lang';
  var META = {
    en: {
      title: 'Zihan Tan · Wuhan University',
      desc: 'Zihan Tan (谭子函) is a Ph.D. student at the School of Computer Science, Wuhan University, working on self-improving AI, trustworthy AI, data mining and agent benchmarks.'
    },
    zh: {
      title: '谭子函 · 武汉大学',
      desc: '谭子函（Zihan Tan），武汉大学计算机学院博士研究生，研究自我改进 AI、可信 AI、数据挖掘与智能体评测。'
    }
  };

  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function save(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* private mode */ } }

  /* ---------- language ---------- */
  function setLang(lang, persist) {
    lang = lang === 'zh' ? 'zh' : 'en';
    root.setAttribute('data-lang', lang);
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = META[lang].title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', META[lang].desc);
    $all('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    if (persist) {
      save(STORE_KEY, lang);
      try {
        var url = new URL(window.location.href);
        if (lang === 'zh') url.searchParams.set('lang', 'zh'); else url.searchParams.delete('lang');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* file:// or old browser */ }
    }
  }
  setLang(root.getAttribute('data-lang'), false);
  $all('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang'), true); });
  });

  /* ---------- mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function closeMenu() {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') !== 'true';
      menuBtn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !e.target.closest('.topbar')) closeMenu();
    });
  }

  /* ---------- long author lists ---------- */
  $all('.authors[data-collapse]').forEach(function (p) {
    var btn = p.querySelector('.au-btn');
    if (!btn) return;
    p.classList.add('is-collapsed');
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var collapsed = p.classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', String(!collapsed));
    });
  });

  /* ---------- publication filters ---------- */
  var chips = $all('[data-filter]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      $all('[data-topic]').forEach(function (item) {
        var show = f === 'all' || item.getAttribute('data-topic') === f;
        item.hidden = !show;
        if (show) item.classList.add('in');
      });
      $all('[data-group]').forEach(function (g) {
        g.hidden = !g.querySelector('[data-topic]:not([hidden])');
      });
    });
  });

  /* ---------- figure lightbox ---------- */
  var dlg = document.getElementById('lightbox');
  if (dlg) {
    var dImg = dlg.querySelector('img');
    var dCap = dlg.querySelector('figcaption');
    var lastTrigger = null;
    var close = function () { if (dlg.open) dlg.close(); };
    $all('.pub__fig').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var img = btn.querySelector('img');
        lastTrigger = btn;
        dImg.src = img.currentSrc || img.src;
        dImg.alt = img.alt;
        dCap.textContent = btn.getAttribute('data-caption') || '';
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else window.open(dImg.src, '_blank', 'noopener');
      });
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.lb__close')) close(); });
    dlg.addEventListener('close', function () { if (lastTrigger) lastTrigger.focus({ preventScroll: true }); });
  }

  /* ---------- reveal on scroll + active section in nav ---------- */
  var reveals = $all('.reveal, .nsfc');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });

    var links = {};
    $all('.nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
        if (links[en.target.id]) links[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $all('main > section[id], footer[id]').forEach(function (s) { spy.observe(s); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();
