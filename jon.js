/* ==========================================================================
   BAHAA JAHA — 2026 PORTFOLIO CONTROLLER (TRACKING EYES, BILINGUAL, MENU)
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  var reduceMotion = !!(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Trigger crisp Framer-style entrance immediately once DOM is painted
  requestAnimationFrame(function () {
    document.body.classList.add('is-ready');
  });

  // Ensure seamless 360° turntable video autoplays cleanly across Safari / Chrome / iOS
  var heroVideo = document.querySelector('[data-jh="hero-video"]');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    if (reduceMotion) {
      heroVideo.pause();
    } else {
      var p = heroVideo.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {});
      }
    }
  }

  /* ------------------------------------------------------------------------
     1. BILINGUAL SWITCH (EN <-> AR RTL, PERSISTED)
     ------------------------------------------------------------------------ */
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-toggle]'));

  function setLang(lang) {
    var next = lang === 'ar' ? 'ar' : 'en';
    html.setAttribute('data-lang', next);
    html.setAttribute('lang', next);
    html.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr');
    document.title =
      next === 'ar'
        ? 'بهاء جاها — أعمالي 2026'
        : 'Bahaa Jaha — 2026 Portfolio';
    try {
      localStorage.setItem('bj_tjn_lang', next);
    } catch (e) {}
  }

  try {
    var saved = localStorage.getItem('bj_tjn_lang');
    if (saved === 'ar' || saved === 'en') setLang(saved);
  } catch (e) {}

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cur = html.getAttribute('data-lang') || 'en';
      setLang(cur === 'en' ? 'ar' : 'en');
    });
  });

  /* ------------------------------------------------------------------------
     2. ICONIC MOUSE-TRACKING & BLINKING EYES (EXACT JONHOWELL.COM INTERACTION)
     ------------------------------------------------------------------------ */
  var eyesWrap = document.querySelector('[data-jh="eyes"]');
  var pupils = eyesWrap ? Array.prototype.slice.call(eyesWrap.querySelectorAll('[data-jh="pupil"]')) : [];

  if (!reduceMotion && eyesWrap && pupils.length) {
    var maxOffset = 3.2;

    window.addEventListener(
      'pointermove',
      function (ev) {
        var rect = eyesWrap.getBoundingClientRect();
        var cx = rect.left + rect.width * 0.5;
        var cy = rect.top + rect.height * 0.5;
        var dx = ev.clientX - cx;
        var dy = ev.clientY - cy;
        var angle = Math.atan2(dy, dx);
        var dist = Math.min(maxOffset, Math.hypot(dx, dy) / 48);
        var tx = (Math.cos(angle) * dist).toFixed(2);
        var ty = (Math.sin(angle) * dist).toFixed(2);
        for (var i = 0; i < pupils.length; i++) {
          pupils[i].style.transform = 'translate3d(' + tx + 'px, ' + ty + 'px, 0)';
        }
      },
      { passive: true }
    );

    function scheduleBlink() {
      var wait = 2600 + Math.random() * 3800;
      setTimeout(function () {
        if (!document.hidden) {
          eyesWrap.classList.add('is-blinking');
          setTimeout(function () {
            eyesWrap.classList.remove('is-blinking');
          }, 115);
        }
        scheduleBlink();
      }, wait);
    }
    scheduleBlink();
  }

  /* ------------------------------------------------------------------------
     3. MINIMAL MOBILE MENU
     ------------------------------------------------------------------------ */
  var mobMenu = document.getElementById('jh-mob-menu');
  var mobOpen = document.querySelector('[data-jh="mob-open"]');
  var mobClose = document.querySelector('[data-jh="mob-close"]');
  var mobLinks = mobMenu ? Array.prototype.slice.call(mobMenu.querySelectorAll('[data-mob-nav]')) : [];

  function setMobOpen(open) {
    if (!mobMenu || !mobOpen) return;
    mobMenu.classList.toggle('is-open', open);
    mobMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    mobOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
    html.style.overflow = open ? 'hidden' : '';
  }

  if (mobOpen) mobOpen.addEventListener('click', function () { setMobOpen(true); });
  if (mobClose) mobClose.addEventListener('click', function () { setMobOpen(false); });
  mobLinks.forEach(function (l) { l.addEventListener('click', function () { setMobOpen(false); }); });
  window.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') setMobOpen(false); });
})();
