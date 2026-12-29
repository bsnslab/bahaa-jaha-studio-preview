/* ==========================================================================
   BAHAA JAHA — HERO MOTION, HALFTONE PARTICLE MORPH & MENU CONTROLLER
   Portrait -> Expanding Silver Halftone Dots -> "جاهز تشوف أعمالي؟"
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = !!(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  /* ------------------------------------------------------------------------
     1. BRIEF SEAL LOADER (NEVER BLOCKS > 450ms)
     ------------------------------------------------------------------------ */
  var pl = document.querySelector('[data-hd="pl"]');
  var plDone = false;

  function dismissLoader() {
    if (plDone || !pl) return;
    plDone = true;
    pl.classList.add('is-done');
    pl.setAttribute('aria-hidden', 'true');
  }

  if (reduceMotion) {
    dismissLoader();
  } else {
    var loadReady = Promise.all([
      document.fonts ? document.fonts.ready.catch(function () {}) : Promise.resolve(),
      new Promise(function (resolve) {
        if (document.readyState === 'complete') return resolve();
        window.addEventListener('load', resolve, { once: true });
      })
    ]);
    var hardCap = new Promise(function (resolve) {
      setTimeout(resolve, 420);
    });
    Promise.race([loadReady, hardCap]).then(function () {
      requestAnimationFrame(dismissLoader);
    });
  }

  /* ------------------------------------------------------------------------
     2. BILINGUAL SWITCH (EN <-> AR RTL, PERSISTED)
     ------------------------------------------------------------------------ */
  var html = document.documentElement;
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-toggle]'));
  var onLangChangeCallbacks = [];

  function setLang(lang) {
    var next = lang === 'ar' ? 'ar' : 'en';
    html.setAttribute('data-lang', next);
    html.setAttribute('lang', next);
    html.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr');
    document.title =
      next === 'ar'
        ? 'بهاء جاها — المكان، الهوية، المنصّة'
        : 'Bahaa Jaha — Spaces, Brands & Systems';
    try {
      localStorage.setItem('bj_tjn_lang', next);
    } catch (e) {}
    onLangChangeCallbacks.forEach(function (cb) {
      cb(next);
    });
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
     3. HEADER SCROLL STATE & 3-PANEL OVERLAY MENU
     ------------------------------------------------------------------------ */
  var bar = document.querySelector('[data-hd="bar"]');
  var openBtn = document.querySelector('[data-hd="open"]');
  var closeBtn = document.querySelector('[data-hd="close"]');
  var menu = document.getElementById('bj-menu');
  var navLinks = menu ? Array.prototype.slice.call(menu.querySelectorAll('[data-nav]')) : [];
  var isOpen = false;
  var lastFocus = null;

  function setMenuOpen(open) {
    if (!menu || !openBtn) return;
    isOpen = !!open;
    menu.classList.toggle('is-open', isOpen);
    menu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    html.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen) {
      lastFocus = document.activeElement;
      if (closeBtn) {
        try {
          closeBtn.focus({ preventScroll: true });
        } catch (e) {}
      }
    } else if (lastFocus && lastFocus !== document.body) {
      try {
        lastFocus.focus({ preventScroll: true });
      } catch (e) {}
    }
  }

  if (openBtn) {
    openBtn.addEventListener('click', function () {
      setMenuOpen(!isOpen);
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      setMenuOpen(false);
    });
  }
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });
  window.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && isOpen) setMenuOpen(false);
  });

  /* ------------------------------------------------------------------------
     4. HERO TIMELINE + HALFTONE PARTICLE MORPH ENGINE
        Beat 1 (0.00-0.28): Clean 1:1 Portrait -> Full-Bleed Zoom + Headline Part
        Beat 2 (0.25-0.48): Portrait -> Expanding Silver Halftone Dots
        Beat 3 (0.48-0.84): Dots Swirl & Morph into "جاهز تشوف أعمالي؟"
        Beat 4 (0.80-1.00): Living Typographic Lock + Interactive Mouse Dust
     ------------------------------------------------------------------------ */
  var hero = document.querySelector('[data-bj="hero"]');
  var stage = hero ? hero.querySelector('[data-hr="stage"]') : null;
  var media = hero ? hero.querySelector('[data-hr="media"]') : null;
  var bg = hero ? hero.querySelector('[data-hr="bg"]') : null;
  var portraitImg = hero ? hero.querySelector('[data-hr="portrait"]') : null;
  var shade = hero ? hero.querySelector('[data-hr="shade"]') : null;
  var canvas = hero ? hero.querySelector('[data-hr="canvas"]') : null;
  var ctx = canvas ? canvas.getContext('2d') : null;
  var headline = hero ? hero.querySelector('[data-hr="headline"]') : null;
  var hlTops = hero ? Array.prototype.slice.call(hero.querySelectorAll('.bj-hl-top')) : [];
  var hlBots = hero ? Array.prototype.slice.call(hero.querySelectorAll('.bj-hl-bot')) : [];
  var intro = hero ? hero.querySelector('[data-hr="intro"]') : null;
  var finale = hero ? hero.querySelector('[data-hr="finale"]') : null;
  var finaleTitle = hero ? hero.querySelector('[data-hr="finale-title"]') : null;
  var progressFill = hero ? hero.querySelector('[data-hr="progress"]') : null;

  var raf = null;
  var targetP = 0;
  var smoothP = 0;
  var mouseScreenX = -9999;
  var mouseScreenY = -9999;
  var animClock = 0;

  // Particle buffers (flat typed arrays for 60fps zero-GC performance)
  var P = {
    ready: false,
    count: 0,
    vw: 0,
    vh: 0,
    dpr: 1,
    lang: '',
    sx: null,
    sy: null,
    sr: null,
    sa: null,
    tx: null,
    ty: null,
    tr: null,
    isText: null,
    delay: null,
    arcX: null,
    arcY: null,
    phase: null,
    warm: null
  };

  function clamp01(v) {
    return Math.min(1, Math.max(0, v));
  }

  function easeOutQuint(t) {
    return 1 - Math.pow(1 - t, 5);
  }

  function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  // Deterministic pseudo-random helper so particle patterns stay consistent & refined
  function hash01(i) {
    var x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function buildParticles() {
    if (!canvas || !ctx || !portraitImg || !portraitImg.complete || !portraitImg.naturalWidth || !stage) {
      return;
    }

    var vw = stage.clientWidth || document.documentElement.clientWidth || 1440;
    var vh = Math.min(window.innerHeight || 900, 1200);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var lang = html.getAttribute('data-lang') || 'en';
    var isMob = vw < 768;

    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = vw + 'px';
    canvas.style.height = vh + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1) Sample the portrait at its EXACT full-bleed handoff geometry (p ~ 0.30)
    var offImg = document.createElement('canvas');
    offImg.width = vw;
    offImg.height = vh;
    var ictx = offImg.getContext('2d', { willReadFrequently: true });
    ictx.fillStyle = '#000000';
    ictx.fillRect(0, 0, vw, vh);

    // Match `.bj-hero-bg` inset: -3% + `object-fit: cover; object-position: 50% 0%` + handoff dolly scale (1.10)
    var handoffScale = isMob ? 1.04 : 1.11;
    var originY = isMob ? vh * 0.08 : vh * 0.22;
    var boxW = vw * 1.06;
    var boxH = vh * 1.06;
    var imgW = portraitImg.naturalWidth;
    var imgH = portraitImg.naturalHeight;
    var coverScale = Math.max(boxW / imgW, boxH / imgH);
    var drawW = imgW * coverScale;
    var drawH = imgH * coverScale;
    var drawX = (vw - drawW) * 0.5;
    var drawY = -vh * 0.03 + (isMob ? 10 : 0);

    ictx.save();
    ictx.translate(vw * 0.5, originY);
    ictx.scale(handoffScale, handoffScale);
    ictx.translate(-vw * 0.5, -originY);
    ictx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
    ictx.restore();

    var imgData = ictx.getImageData(0, 0, vw, vh).data;
    var step = isMob ? 7 : 10;
    var srcDots = [];

    for (var y = Math.floor(step * 0.5); y < vh; y += step) {
      for (var x = Math.floor(step * 0.5); x < vw; x += step) {
        var idx = (y * vw + x) * 4;
        var lum = (imgData[idx] * 0.30 + imgData[idx + 1] * 0.59 + imgData[idx + 2] * 0.11) / 255;
        if (lum > 0.085) {
          srcDots.push({
            x: x,
            y: y,
            r: (isMob ? 0.75 : 0.95) + Math.pow(lum, 0.85) * (isMob ? 2.45 : 3.35),
            a: Math.min(1, 0.28 + lum * 0.82),
            lum: lum
          });
        }
      }
    }

    // 2) Sample the exact rendered typography targets for "جاهز تشوف أعمالي؟" / "READY TO SEE MY WORK?"
    var offTxt = document.createElement('canvas');
    offTxt.width = vw;
    offTxt.height = vh;
    var tctx = offTxt.getContext('2d', { willReadFrequently: true });
    tctx.clearRect(0, 0, vw, vh);

    var textStr = lang === 'ar' ? 'جاهز تشوف أعمالي؟' : 'READY TO SEE MY WORK?';
    var fontSize = lang === 'ar'
      ? Math.max(32, Math.min(94, vw * (isMob ? 0.088 : 0.062)))
      : Math.max(32, Math.min(114, vw * (isMob ? 0.095 : 0.072)));

    if (finaleTitle) {
      var fcs = window.getComputedStyle(finaleTitle);
      var parsed = parseFloat(fcs.fontSize);
      if (parsed && parsed > 20) fontSize = parsed;
    }

    tctx.fillStyle = '#ffffff';
    tctx.textAlign = 'center';
    tctx.textBaseline = 'middle';
    tctx.direction = lang === 'ar' ? 'rtl' : 'ltr';
    tctx.font =
      lang === 'ar'
        ? '700 ' + fontSize.toFixed(1) + 'px "IBM Plex Sans Arabic", sans-serif'
        : '700 ' + fontSize.toFixed(1) + 'px "BJAHAEditorial", "IBM Plex Sans", sans-serif';

    // Align vertically PIXEL-EXACT with the real DOM `.bj-finale-title` center
    var textY = vh * 0.485;
    if (finaleTitle) {
      var fr = finaleTitle.getBoundingClientRect();
      if (fr && fr.height > 10) {
        textY = fr.top + fr.height * 0.5;
      }
    }
    tctx.fillText(textStr, vw * 0.5, textY);

    var txtData = tctx.getImageData(0, 0, vw, vh).data;
    var tStep = isMob ? 3 : 4;
    var targets = [];
    for (var ty = 0; ty < vh; ty += tStep) {
      for (var tx = 0; tx < vw; tx += tStep) {
        var alpha = txtData[(ty * vw + tx) * 4 + 3];
        if (alpha > 125) {
          targets.push({ x: tx, y: ty });
        }
      }
    }

    // Subsample targets smoothly if too dense (keep crisp ~1,900-2,600 text particles)
    var maxTextPts = isMob ? 1500 : 2500;
    if (targets.length > maxTextPts) {
      var stride = targets.length / maxTextPts;
      var slim = [];
      for (var k = 0; k < maxTextPts; k++) {
        slim.push(targets[Math.floor(k * stride)]);
      }
      targets = slim;
    }

    // Ensure enough source portrait dots to cover every text target densely
    var totalCount = Math.max(srcDots.length, targets.length);
    var maxTotal = isMob ? 2400 : 3800;
    if (totalCount > maxTotal) {
      // Keep all text targets + sample brightest/evenly spaced portrait dots
      srcDots.sort(function (a, b) { return b.lum - a.lum; });
      srcDots = srcDots.slice(0, maxTotal);
      totalCount = Math.max(srcDots.length, targets.length);
    }

    // Sort both arrays smoothly along horizontal bands so dots glide cleanly without chaotic crossing
    srcDots.sort(function (a, b) {
      return Math.floor(a.y / 60) - Math.floor(b.y / 60) || a.x - b.x;
    });
    targets.sort(function (a, b) {
      return Math.floor(a.y / 40) - Math.floor(b.y / 40) || a.x - b.x;
    });

    P.count = totalCount;
    P.vw = vw;
    P.vh = vh;
    P.dpr = dpr;
    P.lang = lang;
    P.sx = new Float32Array(totalCount);
    P.sy = new Float32Array(totalCount);
    P.sr = new Float32Array(totalCount);
    P.sa = new Float32Array(totalCount);
    P.tx = new Float32Array(totalCount);
    P.ty = new Float32Array(totalCount);
    P.tr = new Float32Array(totalCount);
    P.isText = new Uint8Array(totalCount);
    P.delay = new Float32Array(totalCount);
    P.arcX = new Float32Array(totalCount);
    P.arcY = new Float32Array(totalCount);
    P.phase = new Float32Array(totalCount);
    P.warm = new Uint8Array(totalCount);

    var nSrc = srcDots.length || 1;
    var nTgt = targets.length;
    var cx = vw * 0.5;
    var cy = vh * 0.46;

    for (var i = 0; i < totalCount; i++) {
      var sd = srcDots[i % nSrc] || { x: cx, y: cy, r: 1.8, a: 0.7 };
      var jx = i >= nSrc ? (hash01(i * 3 + 1) - 0.5) * 6 : 0;
      var jy = i >= nSrc ? (hash01(i * 3 + 2) - 0.5) * 6 : 0;
      P.sx[i] = sd.x + jx;
      P.sy[i] = sd.y + jy;
      P.sr[i] = sd.r;
      P.sa[i] = i >= nSrc ? sd.a * 0.55 : sd.a;

      if (i < nTgt) {
        var tg = targets[i];
        P.tx[i] = tg.x + (hash01(i * 7 + 3) - 0.5) * 1.4;
        P.ty[i] = tg.y + (hash01(i * 7 + 5) - 0.5) * 1.4;
        P.tr[i] = (isMob ? 1.15 : 1.55) + hash01(i * 11) * (isMob ? 0.55 : 0.85);
        P.isText[i] = 1;
      } else {
        // Excess portrait dots expand gently into a sparse ambient silver dust field around the statement
        var ang = hash01(i * 13 + 1) * Math.PI * 2;
        var rad = (isMob ? 150 : 280) + hash01(i * 17 + 2) * (isMob ? 260 : 540);
        P.tx[i] = cx + Math.cos(ang) * rad * 1.35;
        P.ty[i] = cy + Math.sin(ang) * rad * 0.72;
        P.tr[i] = 0.7 + hash01(i * 19) * 1.1;
        P.isText[i] = 0;
      }

      var dist = Math.hypot(P.sx[i] - cx, P.sy[i] - cy) / Math.max(vw * 0.55, 1);
      P.delay[i] = Math.min(0.22, dist * 0.16 + hash01(i * 23) * 0.08);

      // Smooth organic swirl arc perpendicular to motion vector
      var dx = P.tx[i] - P.sx[i];
      var dy = P.ty[i] - P.sy[i];
      var swirlDir = hash01(i * 29) > 0.5 ? 1 : -1;
      var swirlMag = (0.14 + hash01(i * 31) * 0.24) * swirlDir;
      P.arcX[i] = -dy * swirlMag + (hash01(i * 37) - 0.5) * 65;
      P.arcY[i] = dx * swirlMag + (hash01(i * 41) - 0.5) * 55;
      P.phase[i] = hash01(i * 43) * Math.PI * 2;
      P.warm[i] = hash01(i * 47) > 0.78 ? 1 : 0;
    }

    P.ready = true;
    scheduleUpdate();
  }

  function drawParticles(p, vw, vh) {
    if (!ctx || !P.ready) return;
    ctx.clearRect(0, 0, vw, vh);

    // Phase 1: Halftone Portrait Expansion (p: 0.24 -> 0.50) — portrait turns to dots & grows!
    var expandAmt = easeInOutCubic(clamp01((p - 0.26) / 0.26));
    var radialScale = 1.0 + 0.26 * expandAmt;
    var dotBloom = 1.0 + 0.38 * Math.sin(Math.PI * clamp01((p - 0.26) / 0.34));

    // Phase 2: Morph into "جاهز تشوف أعمالي؟" (p: 0.44 -> 0.84)
    var morphRaw = clamp01((p - 0.44) / 0.40);

    // Phase 3: Dots melt cleanly into razor-sharp DOM typography (p: 0.85 -> 0.96)
    var lockT = easeOutQuint(clamp01((p - 0.85) / 0.11));

    var cx = vw * 0.5;
    var cy = vh * 0.46;
    var mouseActive = mouseScreenX > -100 && p > 0.35;
    var repRadius = vw < 768 ? 70 : 125;
    var repRadiusSq = repRadius * repRadius;

    var count = P.count;
    var sx = P.sx, sy = P.sy, sr = P.sr, sa = P.sa;
    var tx = P.tx, ty = P.ty, tr = P.tr;
    var isText = P.isText, delay = P.delay, arcX = P.arcX, arcY = P.arcY;
    var phase = P.phase, warm = P.warm;

    // Two batched passes (ivory silver dots + champagne accent dots) for ultra-fast rendering
    for (var pass = 0; pass < 2; pass++) {
      ctx.fillStyle = pass === 0 ? '#f3f1ec' : '#c8b89a';
      for (var i = 0; i < count; i++) {
        if (warm[i] !== pass) continue;

        // Per-particle staggered morph progress
        var localM = clamp01((morphRaw - delay[i]) / (1 - delay[i]));
        var m = easeInOutQuart(localM);

        // Start coordinate expands gently outward during Beat 2 ("ويبدء يكبر شوي")
        var ex = cx + (sx[i] - cx) * radialScale;
        var ey = cy + (sy[i] - cy) * radialScale;

        // Curved swirl path into target glyph coordinate
        var arc = Math.sin(Math.PI * m);
        var x = ex + (tx[i] - ex) * m + arcX[i] * arc;
        var y = ey + (ty[i] - ey) * m + arcY[i] * arc;

        // Subtle living micro-drift
        var driftAmp = (1 - lockT * 0.65) * (isText[i] ? 1.4 : 4.2) * (0.25 + 0.75 * expandAmt);
        x += Math.cos(animClock * 1.1 + phase[i]) * driftAmp;
        y += Math.sin(animClock * 0.95 + phase[i]) * driftAmp;

        // Interactive cursor magnetic scatter / shimmer
        if (mouseActive) {
          var mdx = x - mouseScreenX;
          var mdy = y - mouseScreenY;
          var d2 = mdx * mdx + mdy * mdy;
          if (d2 < repRadiusSq && d2 > 1) {
            var dist = Math.sqrt(d2);
            var force = (1 - dist / repRadius) * (isText[i] ? 26 : 42);
            x += (mdx / dist) * force;
            y += (mdy / dist) * force;
          }
        }

        // Radius transitions from portrait halftone radius -> blooming dot -> crisp letter dot
        var r = (sr[i] * dotBloom) * (1 - m) + tr[i] * m;

        // Alpha: text dots shine brightly while forming "جاهز تشوف أعمالي؟" then melt seamlessly into solid DOM type;
        // ambient dust dots stay softly glowing & cursor-reactive around the statement
        var alpha;
        if (isText[i]) {
          alpha = sa[i] * (1 - m) + (0.98 * (1 - lockT)) * m;
        } else {
          alpha = sa[i] * (1 - m) + 0.26 * m;
        }

        if (alpha <= 0.02 || r <= 0.2) continue;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function readTargetProgress() {
    if (!hero || !stage) return 0;
    var vh = Math.min(window.innerHeight || 900, 1200);
    stage.style.height = vh + 'px';
    hero.style.height = (reduceMotion ? vh : Math.round(vh * 3.2)) + 'px';
    var total = hero.offsetHeight - vh;
    var top = hero.getBoundingClientRect().top;
    return total > 0 ? clamp01(-top / total) : 0;
  }

  function renderFrame() {
    raf = null;
    if (!hero || !stage || !media) return;

    var vh = Math.min(window.innerHeight || 900, 1200);
    var vw = stage.clientWidth || document.documentElement.clientWidth || 1440;
    var isFine = !reduceMotion && window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    var isMob = vw < 768;

    targetP = reduceMotion ? 0 : readTargetProgress();

    // Silky inertial cinema-dolly damping
    var pDiff = targetP - smoothP;
    if (Math.abs(pDiff) < 0.0005 || reduceMotion) {
      smoothP = targetP;
    } else {
      smoothP += pDiff * 0.14;
    }

    var p = smoothP;
    animClock += 0.018;

    // Header transitions to solid once aperture expands past 10%
    if (bar) {
      bar.classList.toggle('is-solid', p > 0.10);
    }

    // 1) Beat 1: Clean borderless aperture expands to full-bleed (p: 0.00 -> 0.28)
    var expandT = easeInOutQuart(clamp01(p / 0.28));
    var w0 = Math.min(430, vw * 0.74);
    var h0 = w0;
    media.style.width = (w0 + (vw - w0) * expandT).toFixed(2) + 'px';
    media.style.height = (h0 + (vh - h0) * expandT).toFixed(2) + 'px';
    media.style.transform = 'translate3d(-50%, -50%, 0)';

    // Cross-fade HTML portrait -> Halftone Dots Canvas smoothly across p: 0.25 -> 0.37
    var handoffT = easeInOutCubic(clamp01((p - 0.25) / 0.12));
    var mediaOp = 1 - handoffT;
    media.style.opacity = mediaOp.toFixed(3);
    media.style.visibility = mediaOp < 0.01 ? 'hidden' : 'visible';

    // Inner portrait zoom during Beat 1 (matches handoffScale in buildParticles!)
    var zoomT = easeOutQuint(clamp01(p / 0.30));
    var dollyScale = 1 + (isMob ? 0.04 : 0.11) * zoomT;
    var py = isMob ? 10 * zoomT : 0;
    if (bg) {
      bg.style.transformOrigin = isMob ? '50% 8%' : '50% 22%';
      bg.style.transform =
        'translate3d(0px, ' + py.toFixed(2) + 'px, 0) scale(' + dollyScale.toFixed(4) + ')';
      bg.style.filter = 'brightness(' + (0.96 + 0.08 * zoomT).toFixed(3) + ') contrast(' + (1.02 + 0.06 * zoomT).toFixed(3) + ')';
    }

    if (shade) {
      shade.style.opacity = (0.72 * (1 - handoffT)).toFixed(3);
    }

    // 2) Beat 1 Opening Headline parts like cinema curtains (p: 0.02 -> 0.24)
    var partT = easeInOutQuart(clamp01((p - 0.02) / 0.22));
    var hlOp = clamp01(1 - Math.pow(partT, 1.25));
    var hlScale = 1 + 0.26 * partT;
    var hlBlur = (partT * 9).toFixed(2);
    var splitY = (isMob ? 64 : 112) * partT;

    if (headline) {
      headline.style.transform = 'none';
      headline.style.visibility = hlOp < 0.01 ? 'hidden' : 'visible';
    }
    hlTops.forEach(function (el) {
      el.style.opacity = hlOp.toFixed(3);
      el.style.transform = 'translate3d(0, ' + (-splitY).toFixed(2) + 'px, 0) scale(' + hlScale.toFixed(4) + ')';
      el.style.filter = partT > 0.02 ? 'blur(' + hlBlur + 'px)' : 'none';
    });
    hlBots.forEach(function (el) {
      el.style.opacity = hlOp.toFixed(3);
      el.style.transform = 'translate3d(0, ' + (splitY * 1.08).toFixed(2) + 'px, 0) scale(' + hlScale.toFixed(4) + ')';
      el.style.filter = partT > 0.02 ? 'blur(' + hlBlur + 'px)' : 'none';
    });

    // 3) Intro paragraph & corners glide away early (p: 0 -> 0.14)
    if (intro) {
      var introT = clamp01(p / 0.14);
      var io = 1 - introT;
      intro.style.opacity = io.toFixed(3);
      intro.style.transform = 'translate3d(0, ' + (18 * introT).toFixed(2) + 'px, 0)';
      intro.style.visibility = io < 0.02 ? 'hidden' : 'visible';
    }

    // 4) Canvas Particle Morph Layer (visible across p: 0.24 -> 1.00)
    if (canvas) {
      var canvasOp = easeInOutCubic(clamp01((p - 0.24) / 0.10));
      canvas.style.opacity = canvasOp.toFixed(3);
      if (canvasOp > 0.01) {
        drawParticles(p, vw, vh);
      } else if (ctx) {
        ctx.clearRect(0, 0, vw, vh);
      }
    }

    // 5) Act II Particle-Born Statement ("جاهز تشوف أعمالي؟") melts in right after dots lock (p: 0.85 -> 0.96)
    if (finale) {
      var finT = easeOutQuint(clamp01((p - 0.85) / 0.11));
      finale.style.opacity = finT.toFixed(3);
      finale.classList.toggle('is-active', finT > 0.55);
      finale.setAttribute('aria-hidden', finT > 0.55 ? 'false' : 'true');
    }

    // 6) Hairline progress bar
    if (progressFill) {
      progressFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }

    // Keep animating while damping OR while living particle canvas is visible
    var stillDamping = Math.abs(targetP - smoothP) >= 0.0005;
    var particlesAlive = !reduceMotion && p > 0.24;

    if (stillDamping || particlesAlive) {
      raf = requestAnimationFrame(renderFrame);
    }
  }

  function scheduleUpdate() {
    if (!raf) raf = requestAnimationFrame(renderFrame);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });

  var resizeTimer = null;
  window.addEventListener(
    'resize',
    function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        buildParticles();
        scheduleUpdate();
      }, 120);
    },
    { passive: true }
  );

  if (!reduceMotion && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      function (ev) {
        mouseScreenX = ev.clientX;
        mouseScreenY = ev.clientY;
        if (smoothP > 0.24) scheduleUpdate();
      },
      { passive: true }
    );
    window.addEventListener('pointerleave', function () {
      mouseScreenX = -9999;
      mouseScreenY = -9999;
    });
  }

  // Rebuild text particle targets immediately when switching EN <-> AR
  onLangChangeCallbacks.push(function () {
    requestAnimationFrame(function () {
      buildParticles();
      scheduleUpdate();
    });
  });

  function initParticlesWhenReady() {
    var imgWait = new Promise(function (resolve) {
      if (!portraitImg || (portraitImg.complete && portraitImg.naturalWidth > 0)) return resolve();
      portraitImg.addEventListener('load', resolve, { once: true });
      portraitImg.addEventListener('error', resolve, { once: true });
    });
    var fontWait = document.fonts ? document.fonts.ready.catch(function () {}) : Promise.resolve();
    Promise.all([imgWait, fontWait]).then(function () {
      buildParticles();
      smoothP = readTargetProgress();
      targetP = smoothP;
      renderFrame();
    });
  }

  smoothP = readTargetProgress();
  targetP = smoothP;
  renderFrame();
  initParticlesWhenReady();
})();
