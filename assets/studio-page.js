/* ==========================================================================
   BAHAA JAHA — 10/10 APPLE-KEYNOTE SCROLL CHOREOGRAPHY (v2026_tbp51)
   - Hero: Jeddah Corniche 3D Camera Push-In + WebGL2 Z-Tunnel Drone Rush
   - Stage 2: 60fps 108-Frame Scroll-Scrubbed 3D Commercial Morph Canvas
       Frames 000–035: Travertine Villa Scale Model -> Exploded Floating Layers
       Frames 036–071: Exploded Villa -> FORMA Obsidian Luxury Box (#FF4F1A)
       Frames 072–107: FORMA Box -> Smoked Glass & Titanium AI Monolith (#00E1B3)
       + Dynamic Color-Morphing Studio Halo + 3D Mouse Tilt + Auto-Play Tour
   - Stage 3: Word-by-Word Scroll-Lit Headlines + Scroll-Pushed Opposing 4K
       Cinema Strips with Momentum Skew + Custom Desktop Cursor Lens
   - Stage 4: Scroll-Scrubbed Self-Drawing Hairlines on Process Steps
   - Stage 5: Jeddah Sky Window Horizon Pull-Back + Drone Swarm Assembly
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  var pageType = html.getAttribute('data-studio-page');
  if (!pageType) return;

  var REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var rootPrefix = (html.getAttribute('data-asset-prefix') || '..').replace(/\/$/, '');
  function asset(rel) {
    return rootPrefix + '/' + rel.replace(/^\.?\//, '');
  }
  function isAr() {
    return (html.getAttribute('data-lang') || 'en') === 'ar';
  }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function smoothstep(a, b, x) {
    if (Math.abs(b - a) < 0.0001) return x >= b ? 1 : 0;
    var t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  }
  function pad3(n) {
    return n < 10 ? '00' + n : (n < 100 ? '0' + n : String(n));
  }

  // Ultra-quiet 2px top scroll progress hairline
  var barWrap = document.createElement('div');
  barWrap.className = 'st-scroll-bar';
  barWrap.setAttribute('aria-hidden', 'true');
  var barFill = document.createElement('i');
  barWrap.appendChild(barFill);
  document.body.appendChild(barWrap);

  /* ------------------------------------------------------------------------
     THE 3 SEAMLESS SCROLL-SCRUBBED 3D COMMERCIAL MORPH CHAPTERS (108 FRAMES)
     ------------------------------------------------------------------------ */
  var TOTAL_FRAMES = 108;
  var COMMERCIAL_CLIPS = [
    {
      accent: '#e8b84a',
      halo: 'rgba(232, 184, 74, 0.28)',
      dockEn: '01 Villa → Explode',
      dockAr: '01 الفيلا ← تفكيك',
      kickerEn: '01 · SPACE & ARCHITECTURE',
      kickerAr: '01 · المكان والعمارة',
      titleEn: 'Architecture that sells before excavation.',
      titleAr: 'عمارة ترفع قيمة المتر قبل تحفر الأرض.',
      bodyEn: 'Scroll to physically separate the honed-travertine villa into floating architectural layers — roof, bronze Mashrabiya, majlis & pool — delivered in 4K and as a printed 3D model.',
      bodyAr: 'اسحب الشاشة لتفكيك فيلا الترافرتين لطبقاتها المعمارية بالهواء — السقف، المشربية البرونزية، المجلس والمسبح — تُسلّم بدقة 4K ومجسّم 3D مطبوع.',
      href: '../developers/',
      linkEn: 'Explore Space Track →',
      linkAr: 'ادخل مسار المكان ←',
      projectId: 'arch-athar'
    },
    {
      accent: '#ff4f1a',
      halo: 'rgba(255, 79, 26, 0.30)',
      dockEn: '02 Explode → Brand Box',
      dockAr: '02 التحوّل ← صندوق فورما',
      kickerEn: '02 · BRAND IDENTITY & PRINT',
      kickerAr: '02 · الهوية البصرية والتغليف',
      titleEn: 'Identities that justify your price.',
      titleAr: 'هويات تبرّر سعرك قبل تتكلم.',
      bodyEn: 'Keep scrolling as the architectural layers fold inward and morph directly into FORMA’s matte-obsidian rigid box opening to reveal glowing Signal-Orange die-cut cards.',
      bodyAr: 'استمر بالسكرول لتنطوي طبقات العمارة وتتحول مباشرة لصندوق فورما الأسود المطفي وهو يفتح ببطاقاته ذات الحافة البرتقالية البارزة.',
      href: '../brands/',
      linkEn: 'Explore Identity Track →',
      linkAr: 'ادخل مسار الهوية ←',
      projectId: 'brand-forma'
    },
    {
      accent: '#00e1b3',
      halo: 'rgba(0, 225, 179, 0.28)',
      dockEn: '03 Brand Box → AI OS',
      dockAr: '03 الصندوق ← الأنظمة الذكية',
      kickerEn: '03 · AI PRODUCTION SYSTEMS',
      kickerAr: '03 · الأنظمة الذكية ووكلاء AI',
      titleEn: 'Weeks of work. Shipped in days.',
      titleAr: 'شغل شهور. يُسلّم في أيام.',
      bodyEn: 'Finish the transformation as the luxury box morphs into our smoked-crystal & titanium AI monolith — powering bespoke agents and interactive sites 3× faster.',
      bodyAr: 'أكمل السكرول ليتحول الصندوق لمنصّة الزجاج والتيتانيوم والإشارة الفيروزية للأنظمة الذكية — وكلاء ذكاء صناعي ومواقع تفاعلية أسرع ٣ أضعاف.',
      href: '../partners/',
      linkEn: 'Explore AI Systems →',
      linkAr: 'ادخل مسار الأنظمة ←',
      projectId: 'sys-relay'
    }
  ];

  var PAGE_META = {
    all: {
      heroWord: 'ONE MIND',
      strips: [
        {
          color: '#e8b84a',
          nameEn: '01 · Space & Architecture',
          nameAr: '01 · المكان والعمارة',
          subEn: 'Villas, modern facades & Saudi interiors crafted to command top value.',
          subAr: 'فلل خاصة، واجهات عصرية، ومجالس سعودية ترفع قيمة العقار.',
          href: '../developers/',
          linkEn: 'Open Space Page →',
          linkAr: 'صفحة العمارة ←',
          speed: 18,
          frames: [
            { img: 'assets/works/p05-athar/cover.webp', pid: 'arch-athar', lblEn: 'ATHAR Courtyard Villa', lblAr: 'فيلا أثر' },
            { img: 'assets/works/p05-athar/g_02.webp', pid: 'arch-athar', lblEn: 'ATHAR Majlis', lblAr: 'مجلس أثر' },
            { img: 'assets/works/p06-naseem/cover.webp', pid: 'arch-naseem', lblEn: 'NASEEM Pool Villa', lblAr: 'فيلا نسيم' },
            { img: 'assets/works/p06-naseem/g_03.webp', pid: 'arch-naseem', lblEn: 'NASEEM Dusk Glow', lblAr: 'نسيم وقت الغسق' },
            { img: 'assets/works/p07-riwaq/cover.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Hijazi Roshan', lblAr: 'مشروع رواق' },
            { img: 'assets/works/p08-madar/cover.webp', pid: 'arch-madar', lblEn: 'MADAR Corporate HQ', lblAr: 'مقر مدار' },
            { img: 'assets/works/p08-madar/g_03.webp', pid: 'arch-madar', lblEn: 'MADAR Reception', lblAr: 'استقبال مدار' }
          ]
        },
        {
          color: '#ff4f1a',
          nameEn: '02 · Brand Identity & Print',
          nameAr: '02 · الهوية البصرية والتغليف',
          subEn: 'Bold marks, Arabic/Latin type, 3D mascots & tactile print editions.',
          subAr: 'شعارات جريئة، خطوط خاصة، شخصيات 3D، وتغليف فاخر جاهز للمطبعة.',
          href: '../brands/',
          linkEn: 'Open Identity Page →',
          linkAr: 'صفحة الهويات ←',
          speed: -20,
          frames: [
            { img: 'assets/works/p04-forma/cover.webp', pid: 'brand-forma', lblEn: 'FORMA Studio', lblAr: 'فورما' },
            { img: 'assets/works/p04-forma/g_02.webp', pid: 'brand-forma', lblEn: 'FORMA Print System', lblAr: 'مطبوعات فورما' },
            { img: 'assets/works/p02-phvse/cover.webp', pid: 'brand-phvse', lblEn: 'PHVSE 3D Mascot', lblAr: 'شخصية فيز' },
            { img: 'assets/works/p02-phvse/g_01.webp', pid: 'brand-phvse', lblEn: 'PHVSE World', lblAr: 'عالم فيز' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA Architecture', lblAr: 'مافنا' },
            { img: 'assets/works/p03-relay/cover.webp', pid: 'brand-relay', lblEn: 'RELAY Identity', lblAr: 'هوية ريلاي' },
            { img: 'assets/works/p03-relay/g_04.webp', pid: 'brand-relay', lblEn: 'RELAY Packaging', lblAr: 'تغليف ريلاي' }
          ]
        },
        {
          color: '#00e1b3',
          nameEn: '03 · AI & Digital Systems',
          nameAr: '03 · الأنظمة الذكية والمنصّات',
          subEn: 'Interactive WebGL sites, native Arabic apps & custom AI workflows.',
          subAr: 'مواقع تفاعلية، منصّات عربية، ووكلاء ذكاء صناعي لشغلك.',
          href: '../partners/',
          linkEn: 'Open AI Systems Page →',
          linkAr: 'صفحة الأنظمة ←',
          speed: 16,
          frames: [
            { img: 'assets/works/p10-relay-sys/cover.webp', pid: 'sys-relay', lblEn: 'RELAY Production OS', lblAr: 'نظام ريلاي' },
            { img: 'assets/works/p10-relay-sys/g_01.webp', pid: 'sys-relay', lblEn: 'Command Center', lblAr: 'مركز القيادة' },
            { img: 'assets/works/p10-relay-sys/g_04.webp', pid: 'sys-relay', lblEn: 'Mobile Companion', lblAr: 'تطبيق الجوال' },
            { img: 'assets/works/p09-makeodd/cover.webp', pid: 'sys-makeodd', lblEn: 'MAKE+ODD Platform', lblAr: 'منصّة ميك أود' },
            { img: 'assets/works/p09-makeodd/g_08.webp', pid: 'sys-makeodd', lblEn: 'Creative Workspace', lblAr: 'مساحة العمل' },
            { img: 'assets/works/p09-makeodd/g_27.webp', pid: 'sys-makeodd', lblEn: 'Architecture Engine', lblAr: 'المحرك المعماري' }
          ]
        }
      ]
    },
    space: {
      heroWord: 'SPACE',
      strips: [
        {
          color: '#e8b84a',
          nameEn: 'ATHAR & NASEEM — Private Villas',
          nameAr: 'أثر ونسيم — فلل خاصة',
          subEn: 'Honed travertine elevations, courtyards, dusk lighting & Saudi majlis.',
          subAr: 'واجهات ترافرتين، فناء داخلي، إضاءة غسق، ومجالس سعودية معاصرة.',
          href: '../book/?track=arch',
          linkEn: 'Book Architecture Call →',
          linkAr: 'احجز استشارة معمارية ←',
          speed: 18,
          frames: [
            { img: 'assets/works/p05-athar/cover.webp', pid: 'arch-athar', lblEn: 'ATHAR Exterior', lblAr: 'فيلا أثر' },
            { img: 'assets/works/p05-athar/g_01.webp', pid: 'arch-athar', lblEn: 'Courtyard', lblAr: 'الفناء الداخلي' },
            { img: 'assets/works/p05-athar/g_02.webp', pid: 'arch-athar', lblEn: 'Majlis', lblAr: 'المجلس' },
            { img: 'assets/works/p05-athar/g_04.webp', pid: 'arch-athar', lblEn: 'Living Volume', lblAr: 'الصالة الرئيسية' },
            { img: 'assets/works/p06-naseem/cover.webp', pid: 'arch-naseem', lblEn: 'NASEEM Pool', lblAr: 'فيلا نسيم' },
            { img: 'assets/works/p06-naseem/g_03.webp', pid: 'arch-naseem', lblEn: 'Dusk Elevation', lblAr: 'واجهة المساء' },
            { img: 'assets/works/p06-naseem/g_06.webp', pid: 'arch-naseem', lblEn: 'Lounge', lblAr: 'الصالة الداخلية' }
          ]
        },
        {
          color: '#c9a96e',
          nameEn: 'RIWAQ & MADAR — Mixed-Use & HQ',
          nameAr: 'رواق ومدار — تجاري ومقرات',
          subEn: 'Contemporary Hijazi roshan facades & signature corporate interiors.',
          subAr: 'واجهات حجازية معاصرة ومقرات شركات بهوية معمارية واحدة.',
          href: '../studio/',
          linkEn: 'All Services →',
          linkAr: 'كل الخدمات ←',
          speed: -17,
          frames: [
            { img: 'assets/works/p07-riwaq/cover.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Facade', lblAr: 'واجهة رواق' },
            { img: 'assets/works/p07-riwaq/g_01.webp', pid: 'arch-riwaq', lblEn: 'Roshan Detail', lblAr: 'تفاصيل الروشن' },
            { img: 'assets/works/p07-riwaq/g_04.webp', pid: 'arch-riwaq', lblEn: 'Night Glow', lblAr: 'إضاءة ليلية' },
            { img: 'assets/works/p08-madar/cover.webp', pid: 'arch-madar', lblEn: 'MADAR Tower', lblAr: 'برج مدار' },
            { img: 'assets/works/p08-madar/g_02.webp', pid: 'arch-madar', lblEn: 'Executive Floor', lblAr: 'الدور التنفيذي' },
            { img: 'assets/works/p08-madar/g_03.webp', pid: 'arch-madar', lblEn: 'Reception', lblAr: 'الاستقبال' }
          ]
        }
      ]
    },
    brand: {
      heroWord: 'BRAND',
      strips: [
        {
          color: '#ff4f1a',
          nameEn: 'FORMA & MAVNA — Architectural Precision',
          nameAr: 'فورما ومافنا — دقة هندسية وفخامة مطبوعة',
          subEn: 'Custom wordmarks, painted-edge stationery & timeless spatial systems.',
          subAr: 'شعارات مرسومة هندسياً ومطبوعات فاخرة بحواف ملونة وهوية مكانية.',
          href: '../book/?track=brand',
          linkEn: 'Book Identity Call →',
          linkAr: 'احجز استشارة هوية ←',
          speed: 19,
          frames: [
            { img: 'assets/works/p04-forma/cover.webp', pid: 'brand-forma', lblEn: 'FORMA', lblAr: 'فورما' },
            { img: 'assets/works/p04-forma/g_02.webp', pid: 'brand-forma', lblEn: 'Print Spec', lblAr: 'المطبوعات' },
            { img: 'assets/works/p04-forma/g_05.webp', pid: 'brand-forma', lblEn: 'Stationery', lblAr: 'القرطاسية' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA', lblAr: 'مافنا' },
            { img: 'assets/works/p01-mavna/g_02.webp', pid: 'brand-mavna', lblEn: 'Brand Book', lblAr: 'دليل الهوية' },
            { img: 'assets/works/p01-mavna/g_06.webp', pid: 'brand-mavna', lblEn: 'Signage', lblAr: 'اللافتات' }
          ]
        },
        {
          color: '#00e1b3',
          nameEn: 'PHVSE & RELAY — Bold 3D & Tech Brands',
          nameAr: 'فيز وريلاي — هويات جريئة وشخصيات 3D',
          subEn: 'Electric palettes, sculpted 3D mascots & unmistakable Arabic display type.',
          subAr: 'أيقونات 3D مصمّمة بدقة، ألوان جريئة، وخطوط عربية تخطف العين.',
          href: '../studio/',
          linkEn: 'All Services →',
          linkAr: 'كل الخدمات ←',
          speed: -18,
          frames: [
            { img: 'assets/works/p02-phvse/cover.webp', pid: 'brand-phvse', lblEn: 'PHVSE BIT', lblAr: 'فيز' },
            { img: 'assets/works/p02-phvse/g_01.webp', pid: 'brand-phvse', lblEn: '3D Character', lblAr: 'الشخصية' },
            { img: 'assets/works/p02-phvse/g_05.webp', pid: 'brand-phvse', lblEn: 'Merch', lblAr: 'المنتجات' },
            { img: 'assets/works/p03-relay/cover.webp', pid: 'brand-relay', lblEn: 'RELAY', lblAr: 'ريلاي' },
            { img: 'assets/works/p03-relay/g_04.webp', pid: 'brand-relay', lblEn: 'Tactile Box', lblAr: 'التغليف' },
            { img: 'assets/works/p03-relay/g_07.webp', pid: 'brand-relay', lblEn: 'Campaign', lblAr: 'الحملة' }
          ]
        }
      ]
    },
    ai: {
      heroWord: 'SYSTEMS',
      strips: [
        {
          color: '#00e1b3',
          nameEn: 'RELAY OS — AI Production Command Center',
          nameAr: 'نظام ريلاي — غرفة عمليات الإنتاج بالذكاء الصناعي',
          subEn: 'Brief intake, AI agent orchestration, human approvals & instant handover.',
          subAr: 'استقبال البريف، وكلاء ذكاء صناعي، اعتماد بشري، وتسليم فوري.',
          href: '../book/?track=ai',
          linkEn: 'Book AI Systems Call →',
          linkAr: 'احجز استشارة أنظمة ←',
          speed: 18,
          frames: [
            { img: 'assets/works/p10-relay-sys/cover.webp', pid: 'sys-relay', lblEn: 'RELAY OS', lblAr: 'نظام ريلاي' },
            { img: 'assets/works/p10-relay-sys/g_01.webp', pid: 'sys-relay', lblEn: 'Command Center', lblAr: 'مركز القيادة' },
            { img: 'assets/works/p10-relay-sys/g_04.webp', pid: 'sys-relay', lblEn: 'Mobile App', lblAr: 'تطبيق الجوال' },
            { img: 'assets/works/p10-relay-sys/g_06.webp', pid: 'sys-relay', lblEn: 'Approval Gate', lblAr: 'بوابة الاعتماد' },
            { img: 'assets/works/p10-relay-sys/g_07.webp', pid: 'sys-relay', lblEn: 'AI Agents', lblAr: 'الوكلاء الذكيون' },
            { img: 'assets/works/p10-relay-sys/g_08.webp', pid: 'sys-relay', lblEn: '3D Handover', lblAr: 'تسليم 3D' }
          ]
        },
        {
          color: '#dfff24',
          nameEn: 'MAKE+ODD — Native Arabic Workspace',
          nameAr: 'ميك أود — المنصّة الإبداعية العربية',
          subEn: 'Flagship RTL product UI uniting four creative disciplines in one app.',
          subAr: 'تجربة منتج عربي فاخر تجمع أربعة استوديوهات إبداعية في تطبيق واحد.',
          href: '../studio/',
          linkEn: 'All Services →',
          linkAr: 'كل الخدمات ←',
          speed: -16,
          frames: [
            { img: 'assets/works/p09-makeodd/cover.webp', pid: 'sys-makeodd', lblEn: 'MAKE+ODD', lblAr: 'ميك أود' },
            { img: 'assets/works/p09-makeodd/g_08.webp', pid: 'sys-makeodd', lblEn: 'Workspace', lblAr: 'مساحة العمل' },
            { img: 'assets/works/p09-makeodd/g_14.webp', pid: 'sys-makeodd', lblEn: 'RTL System', lblAr: 'نظام عربي' },
            { img: 'assets/works/p09-makeodd/g_27.webp', pid: 'sys-makeodd', lblEn: 'Arch Engine', lblAr: 'المحرك المعماري' }
          ]
        }
      ]
    }
  };

  var cfg = PAGE_META[pageType] || PAGE_META.all;

  /* ------------------------------------------------------------------------
     0. WORD-BY-WORD SCROLL-LIT TYPOGRAPHY PREP (.st-dia) + DESKTOP CURSOR LENS
     ------------------------------------------------------------------------ */
  var litGroups = [];
  function prepareScrollLitTitles() {
    document.querySelectorAll('.st-dia').forEach(function (el) {
      el.querySelectorAll('.t-en, .t-ar').forEach(function (span) {
        if (span.getAttribute('data-split')) return;
        span.setAttribute('data-split', '1');
        var parts = span.innerHTML.split(/(<br\s*\/?>)/gi);
        var out = [];
        parts.forEach(function (part) {
          if (/^<br/i.test(part)) {
            out.push(part);
          } else {
            part.trim().split(/\s+/).forEach(function (w) {
              if (w) out.push('<span class="st-word">' + w + '</span>');
            });
          }
        });
        span.innerHTML = out.join(' ');
      });
      litGroups.push(el);
    });
  }
  prepareScrollLitTitles();

  function updateScrollLitTitles(vh) {
    for (var g = 0; g < litGroups.length; g++) {
      var el = litGroups[g];
      var rect = el.getBoundingClientRect();
      var baseP = REDUCE ? 1 : smoothstep(vh * 0.96, vh * 0.34, rect.top);
      var langClass = isAr() ? '.t-ar .st-word' : '.t-en .st-word';
      var words = el.querySelectorAll(langClass);
      var n = words.length;
      if (!n) continue;
      for (var i = 0; i < n; i++) {
        var start = (i / Math.max(1, n)) * 0.62;
        var end = start + 0.38;
        var wp = smoothstep(start, end, baseP);
        var w = words[i];
        w.style.setProperty('--w-o', (0.16 + wp * 0.84).toFixed(3));
        w.style.setProperty('--w-b', ((1 - wp) * 2.6).toFixed(2) + 'px');
        w.style.setProperty('--w-y', ((1 - wp) * 11).toFixed(1) + 'px');
      }
    }
  }

  // Minimal frosted cursor pill on Desktop when hovering 3D stage or 4K work frames
  var cursorEl = null;
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !REDUCE) {
    cursorEl = document.createElement('div');
    cursorEl.className = 'st-cursor';
    cursorEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursorEl);

    var cx = -120, cy = -120, tx = -120, ty = -120, cursorOn = false;
    window.addEventListener('pointermove', function (ev) {
      tx = ev.clientX + 16;
      ty = ev.clientY + 16;
      var hit = ev.target && ev.target.closest ? ev.target.closest('#st-reel-wrap, .st-strip-frame') : null;
      if (hit) {
        if (!cursorOn) {
          cursorOn = true;
          cursorEl.classList.add('is-on');
        }
        cursorEl.textContent = isAr()
          ? (hit.id === 'st-reel-wrap' ? 'افتح المشروع ↗' : 'استعراض ↗')
          : (hit.id === 'st-reel-wrap' ? 'OPEN CASE ↗' : 'VIEW ↗');
      } else if (cursorOn) {
        cursorOn = false;
        cursorEl.classList.remove('is-on');
      }
    }, { passive: true });

    (function tickCursor() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      if (cursorOn) {
        cursorEl.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0) scale(1)';
      }
      requestAnimationFrame(tickCursor);
    })();
  }

  /* ------------------------------------------------------------------------
     1. MOUNT PHOTOREAL JEDDAH WATERFRONT + WEBGL2 HEX DRONE-LIGHT SKY
     ------------------------------------------------------------------------ */
  var canvas = document.getElementById('st-drone-canvas');
  var engine = (canvas && window.BJDroneEngine)
    ? window.BJDroneEngine.mount(canvas, {
        heroWord: cfg.heroWord,
        jeddahImg: asset('assets/jeddah-skyline-hero.jpg')
      })
    : null;

  var heroTopEl = document.querySelector('.st-hero-top');
  var heroBotEl = document.querySelector('.st-hero-bottom');
  var finaleEl = document.getElementById('st-finale');
  var stepEls = Array.prototype.slice.call(document.querySelectorAll('.st-step'));

  /* ------------------------------------------------------------------------
     2. 60fps 108-FRAME SCROLL-SCRUBBED 3D COMMERCIAL MORPH CANVAS
     ------------------------------------------------------------------------ */
  var runwayEl = document.getElementById('st-morph-runway');
  var morphSticky = runwayEl ? runwayEl.querySelector('.st-morph-sticky') : null;
  var storiesEl = document.getElementById('st-stories');
  var actCopyEl = document.getElementById('st-act-copy');
  var actKickerEl = document.getElementById('st-act-kicker');
  var actTitleEl = document.getElementById('st-act-title');
  var actBodyEl = document.getElementById('st-act-body');
  var actLinkEl = document.getElementById('st-act-link');
  var reelWrapEl = document.getElementById('st-reel-wrap');

  // Inject dynamic color-shifting ambient studio spotlight halo behind 3D stage
  var haloEl = null;
  if (morphSticky) {
    haloEl = document.createElement('div');
    haloEl.className = 'st-morph-halo';
    haloEl.setAttribute('aria-hidden', 'true');
    morphSticky.insertBefore(haloEl, morphSticky.firstChild);
  }

  var morphCanvas = null;
  var morphCtx = null;
  if (reelWrapEl) {
    reelWrapEl.innerHTML = '';
    morphCanvas = document.createElement('canvas');
    morphCanvas.className = 'st-morph-canvas';
    morphCanvas.width = 1440;
    morphCanvas.height = 810;
    reelWrapEl.appendChild(morphCanvas);
    morphCtx = morphCanvas.getContext('2d');
  }

  // Progressive prioritized preloader for all 108 razor-sharp 1440x810 frames
  var frames = new Array(TOTAL_FRAMES);
  var loadedFlags = new Uint8Array(TOTAL_FRAMES);
  var posterImg = new Image();
  posterImg.decoding = 'async';
  posterImg.src = asset('assets/morph-video/poster.jpg');

  function queueFrameLoad(idx) {
    if (frames[idx]) return;
    var im = new Image();
    im.decoding = 'async';
    im.onload = function () {
      loadedFlags[idx] = 1;
      if (idx === Math.round(curFrame)) drawnFrame = -1;
    };
    im.src = asset('assets/morph-seq/m_' + pad3(idx) + '.jpg');
    frames[idx] = im;
  }

  // Pass 1: key anchors & every 4th frame immediately (instant scrubbing in <0.4s!)
  [0, 36, 72, 107].forEach(queueFrameLoad);
  for (var fi = 0; fi < TOTAL_FRAMES; fi += 4) queueFrameLoad(fi);
  // Pass 2: fill in every remaining frame smoothly right after first paint
  setTimeout(function () {
    for (var fi2 = 0; fi2 < TOTAL_FRAMES; fi2++) queueFrameLoad(fi2);
  }, 180);

  function findBestLoaded(idx) {
    if (loadedFlags[idx]) return frames[idx];
    for (var d = 1; d < 24; d++) {
      if (idx - d >= 0 && loadedFlags[idx - d]) return frames[idx - d];
      if (idx + d < TOTAL_FRAMES && loadedFlags[idx + d]) return frames[idx + d];
    }
    return posterImg.complete && posterImg.naturalWidth > 0 ? posterImg : null;
  }

  var segEls = [];
  if (storiesEl) {
    storiesEl.innerHTML = COMMERCIAL_CLIPS.map(function (c, i) {
      return '<button type="button" class="st-story-seg" data-clip-jump="' + i + '" aria-label="Chapter ' + (i + 1) + '"><i></i></button>';
    }).join('');
    segEls = Array.prototype.slice.call(storiesEl.querySelectorAll('.st-story-seg'));
    segEls.forEach(function (btn, idx) {
      btn.addEventListener('click', function () { jumpToChapter(idx); });
    });
  }

  var dockEl = null;
  if (morphSticky) {
    dockEl = document.createElement('div');
    dockEl.className = 'st-morph-dock';
    dockEl.id = 'st-morph-dock';
    morphSticky.appendChild(dockEl);
  }

  var activeChapter = -1;
  var autoPlaying = false;
  var targetFrame = 0;
  var curFrame = 0;
  var drawnFrame = -1;
  var swapTimer = 0;
  var runwayProgress = 0;
  var stageScale = 0.94;
  var mouseTiltX = 0, mouseTiltY = 0, curTiltX = 0, curTiltY = 0;

  window.addEventListener('pointermove', function (ev) {
    var nx = (ev.clientX / (window.innerWidth || 1440) - 0.5) * 2;
    var ny = (ev.clientY / (window.innerHeight || 900) - 0.5) * 2;
    mouseTiltY = nx * 5.2;
    mouseTiltX = -ny * 3.6;
  }, { passive: true });

  function renderDock() {
    if (!dockEl) return;
    var ar = isAr();
    var playLbl = autoPlaying
      ? (ar ? '⏸ إيقاف الجولة' : '⏸ Stop Tour')
      : (ar ? '▶ تشغيل تلقائي' : '▶ Auto-Play');
    var curCh = activeChapter < 0 ? 0 : activeChapter;
    var btns = COMMERCIAL_CLIPS.map(function (c, i) {
      var lbl = ar ? c.dockAr : c.dockEn;
      return '<button type="button" class="st-dock-btn' + (i === curCh ? ' is-active' : '') + '" data-clip-jump="' + i + '">' + lbl + '</button>';
    }).join('');
    dockEl.innerHTML = '<button type="button" class="st-dock-play" data-dock-toggle>' + playLbl + '</button>' + btns;
  }

  function applyChapterCopy(idx, instant) {
    var c = COMMERCIAL_CLIPS[idx];
    if (!c) return;
    var ar = isAr();
    if (actCopyEl) actCopyEl.style.setProperty('--act-accent', c.accent);
    if (haloEl) haloEl.style.setProperty('--halo-color', c.halo);
    if (reelWrapEl) reelWrapEl.setAttribute('data-open-project', c.projectId);

    function commitText() {
      if (actKickerEl) actKickerEl.textContent = ar ? c.kickerAr : c.kickerEn;
      if (actTitleEl) actTitleEl.textContent = ar ? c.titleAr : c.titleEn;
      if (actBodyEl) actBodyEl.textContent = ar ? c.bodyAr : c.bodyEn;
      if (actLinkEl) {
        actLinkEl.href = c.href;
        actLinkEl.textContent = ar ? c.linkAr : c.linkEn;
      }
      if (actCopyEl) actCopyEl.classList.remove('is-swapping');
    }

    clearTimeout(swapTimer);
    if (instant || REDUCE || !actCopyEl) {
      commitText();
    } else {
      actCopyEl.classList.add('is-swapping');
      swapTimer = setTimeout(commitText, 130);
    }
    renderDock();
  }

  function jumpToChapter(idx) {
    autoPlaying = false;
    if (!runwayEl) return;
    var vh = window.innerHeight || 900;
    var topAbs = runwayEl.getBoundingClientRect().top + (window.scrollY || 0);
    var scrollable = Math.max(1, runwayEl.offsetHeight - vh);
    var targets = [0.14, 0.50, 0.88];
    var destY = topAbs + scrollable * (targets[idx] || 0);
    window.scrollTo({ top: destY, behavior: 'smooth' });
  }

  if (dockEl) {
    dockEl.addEventListener('click', function (ev) {
      var tBtn = ev.target.closest('[data-dock-toggle]');
      if (tBtn) {
        autoPlaying = !autoPlaying;
        renderDock();
        return;
      }
      var jBtn = ev.target.closest('[data-clip-jump]');
      if (jBtn) {
        jumpToChapter(parseInt(jBtn.getAttribute('data-clip-jump'), 10) || 0);
      }
    });
  }

  // Stop auto-play immediately the instant user actively scrolls!
  window.addEventListener('wheel', function () {
    if (autoPlaying) { autoPlaying = false; renderDock(); }
  }, { passive: true });
  window.addEventListener('touchmove', function () {
    if (autoPlaying) { autoPlaying = false; renderDock(); }
  }, { passive: true });

  activeChapter = 0;
  applyChapterCopy(0, true);

  /* ------------------------------------------------------------------------
     3. MASTER SCROLL CHOREOGRAPHY (HERO RUSH · MORPH · PROCESS · FINALE)
     ------------------------------------------------------------------------ */
  var scrollVel = 0;
  var stripScrollKick = 0;
  var lastScrollY = window.scrollY || 0;

  function updateScrollChoreography() {
    var vh = window.innerHeight || 900;
    var sy = window.scrollY || 0;
    var docSpan = Math.max(1, document.documentElement.scrollHeight - vh);
    barFill.style.setProperty('--p', clamp01(sy / docSpan).toFixed(4));

    // A. HERO PARALLAX + BLUR DISSOLVE + 3D CAMERA PUSH-IN
    var heroP = clamp01(sy / Math.max(1, vh * 0.88));
    if (heroTopEl) {
      var hScale = 1 - heroP * 0.08;
      var hBlur = REDUCE ? 0 : heroP * 7;
      heroTopEl.style.transform = 'translate3d(0,' + (-heroP * 48).toFixed(1) + 'px,0) scale(' + hScale.toFixed(4) + ')';
      heroTopEl.style.opacity = String(Math.max(0, 1 - heroP * 1.42).toFixed(3));
      heroTopEl.style.filter = hBlur > 0.1 ? ('blur(' + hBlur.toFixed(1) + 'px)') : 'none';
    }
    if (heroBotEl) {
      heroBotEl.style.transform = 'translate3d(0,' + (heroP * 28).toFixed(1) + 'px,0)';
      heroBotEl.style.opacity = String(Math.max(0, 1 - heroP * 1.65).toFixed(3));
    }

    // B. STAGE 2 — 60fps SCROLL-SCRUBBED 108-FRAME 3D MORPH RUNWAY
    if (runwayEl) {
      var rRect = runwayEl.getBoundingClientRect();
      var scrollable = Math.max(1, rRect.height - vh);
      var enterP = smoothstep(vh, 0, rRect.top);
      var p = clamp01(-rRect.top / scrollable);
      runwayProgress = p;
      // Smooth Apple entrance zoom (0.88 -> 1.0) + gentle mid-morph breath!
      var breath = Math.sin(p * Math.PI * 3) * 0.025;
      stageScale = 0.88 + enterP * 0.12 + breath;
      if (!autoPlaying) {
        targetFrame = p * (TOTAL_FRAMES - 1);
      }
      if (haloEl) {
        haloEl.style.setProperty('--halo-op', (0.35 + enterP * 0.65).toFixed(3));
      }
    }

    // C. WORD-BY-WORD SCROLL-LIT TITLES
    updateScrollLitTitles(vh);

    // D. SCROLL-SCRUBBED HAIRLINE PROCESS STEPS
    for (var s = 0; s < stepEls.length; s++) {
      var el = stepEls[s];
      var sRect = el.getBoundingClientRect();
      var sp = REDUCE ? 1 : smoothstep(vh * 0.96 - s * 36, vh * 0.42 - s * 28, sRect.top);
      el.style.setProperty('--step-line', sp.toFixed(3));
      el.style.setProperty('--step-o', (0.14 + sp * 0.86).toFixed(3));
      el.style.setProperty('--step-y', ((1 - sp) * 34).toFixed(1) + 'px');
    }

    // E. JEDDAH WATERFRONT + WEBGL2 DRONE SKY (HERO RUSH vs FINALE ASSEMBLY)
    if (engine) {
      var finRect = finaleEl ? finaleEl.getBoundingClientRect() : null;
      var inFinale = finRect && finRect.top < vh * 0.95 && finRect.bottom > vh * 0.05;
      if (inFinale) {
        var fEnter = smoothstep(vh * 0.95, vh * 0.12, finRect.top);
        var fLeave = smoothstep(0, vh * 0.40, finRect.bottom);
        var skyVis = Math.min(fEnter, fLeave);
        // Pull-back panorama reveal + drone swarm locking cleanly from starlight into formation!
        engine.setHeroState({
          fade: skyVis,
          disperse: (1 - skyVis) * 0.85,
          rush: -0.65,
          scale: 0.94 + skyVis * 0.06,
          heroBg: skyVis,
          bgZoom: 1.15 - skyVis * 0.15,
          bgShiftY: (1 - skyVis) * 18
        });
      } else {
        // 3D Z-tunnel starlight rush past camera + Jeddah Corniche forward push-in!
        var heroVis = Math.pow(Math.max(0, 1 - heroP * 1.12), 1.15);
        engine.setHeroState({
          fade: heroVis,
          disperse: heroP * 1.05,
          rush: 1.0,
          scale: 1.0 + heroP * 0.16,
          heroBg: heroVis,
          bgZoom: 1.0 + heroP * 0.18,
          bgShiftY: -heroP * 28
        });
      }
    }
  }

  var scrollRaf = 0;
  window.addEventListener('scroll', function () {
    var curY = window.scrollY || 0;
    var delta = curY - lastScrollY;
    lastScrollY = curY;
    scrollVel = Math.max(-36, Math.min(36, scrollVel * 0.5 + delta * 0.42));
    stripScrollKick += delta * 0.34;
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(function () {
        scrollRaf = 0;
        updateScrollChoreography();
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollChoreography, { passive: true });

  /* ------------------------------------------------------------------------
     4. VELVET-SMOOTH SCROLL-PUSHED 4K CINEMA STRIPS (WITH MOMENTUM SKEW)
     ------------------------------------------------------------------------ */
  var packEl = document.getElementById('st-pack-list');
  var stripControllers = [];

  function renderFilmstrips() {
    if (!packEl || !cfg.strips) return;
    var ar = isAr();
    stripControllers = [];

    packEl.innerHTML = cfg.strips.map(function (st, sIdx) {
      var doubled = st.frames.concat(st.frames);
      var framesHtml = doubled.map(function (f) {
        var lbl = ar ? f.lblAr : f.lblEn;
        return (
          '<button type="button" class="st-strip-frame" data-open-project="' + f.pid + '" aria-label="' + lbl + '">' +
            '<img src="' + asset(f.img) + '" alt="' + lbl + '" loading="eager" decoding="async" />' +
            '<span class="st-strip-tag">' + lbl + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="st-pack-row st-reveal" style="--spec-c:' + st.color + ';">' +
          '<div class="bj-container">' +
            '<div class="st-row-head">' +
              '<div class="st-row-title-wrap">' +
                '<h3 class="st-row-name">' + (ar ? st.nameAr : st.nameEn) + '</h3>' +
                '<span class="st-row-sub">' + (ar ? st.subAr : st.subEn) + '</span>' +
              '</div>' +
              '<a href="' + st.href + '" class="st-row-go">' + (ar ? st.linkAr : st.linkEn) + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="st-strip-outer" data-strip-idx="' + sIdx + '">' +
            '<div class="st-strip-track" data-strip-track="' + sIdx + '">' + framesHtml + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    cfg.strips.forEach(function (st, idx) {
      var track = packEl.querySelector('[data-strip-track="' + idx + '"]');
      var outer = packEl.querySelector('[data-strip-idx="' + idx + '"]');
      if (!track || !outer) return;
      var ctrl = { track: track, outer: outer, x: 0, speed: st.speed, paused: false };
      outer.addEventListener('pointerenter', function () { ctrl.paused = true; });
      outer.addEventListener('pointerleave', function () { ctrl.paused = false; });
      stripControllers.push(ctrl);
    });

    observeReveals();
  }

  var revealObserver = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.st-reveal').forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) e.target.classList.add('is-in');
        });
      }, { threshold: 0.12 });
    }
    document.querySelectorAll('.st-reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  renderFilmstrips();
  updateScrollChoreography();

  /* ------------------------------------------------------------------------
     5. UNIFIED 60fps ANIMATION LOOP (MORPH CANVAS + TILT + STRIPS + STORIES)
     ------------------------------------------------------------------------ */
  var lastTick = performance.now();
  var tStart = lastTick;

  function masterTick(now) {
    var dt = Math.min(0.05, (now - lastTick) * 0.001);
    lastTick = now;
    var elapsed = (now - tStart) * 0.001;

    // 1. Auto-play tour glides seamlessly across all 108 frames
    if (autoPlaying) {
      targetFrame = (targetFrame + dt * 14.5) % TOTAL_FRAMES;
    }

    // 2. Exponential spring damping on the 108-frame 3D morph canvas
    var diff = targetFrame - curFrame;
    if (Math.abs(diff) > 60) {
      curFrame = targetFrame; // clean wrap on loop
    } else {
      curFrame += diff * (REDUCE ? 1 : 0.16);
    }

    var drawIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(curFrame)));
    if (morphCtx && drawIdx !== drawnFrame) {
      var img = findBestLoaded(drawIdx);
      if (img) {
        morphCtx.fillStyle = '#000000';
        morphCtx.fillRect(0, 0, 1440, 810);
        morphCtx.drawImage(img, 0, 0, 1440, 810);
        drawnFrame = drawIdx;
      }
    }

    // 3. Synchronize top Stories segments & chapter copy from actual displayed frame
    var normP = clamp01(curFrame / (TOTAL_FRAMES - 1));
    var ch = normP < 0.333 ? 0 : (normP < 0.666 ? 1 : 2);
    if (ch !== activeChapter) {
      activeChapter = ch;
      applyChapterCopy(ch, false);
    }
    var segSpan = 1 / COMMERCIAL_CLIPS.length;
    for (var si = 0; si < segEls.length; si++) {
      var segFrac = clamp01((normP - si * segSpan) / segSpan);
      segEls[si].style.setProperty('--v', segFrac.toFixed(3));
    }

    // 4. Living zero-gravity float + smooth 3D pointer tilt on the 3D morph stage
    if (reelWrapEl && !REDUCE) {
      curTiltX += (mouseTiltX - curTiltX) * 0.08;
      curTiltY += (mouseTiltY - curTiltY) * 0.08;
      var floatY = Math.sin(elapsed * 1.45) * 5.5;
      reelWrapEl.style.setProperty('--rx', curTiltX.toFixed(2) + 'deg');
      reelWrapEl.style.setProperty('--ry', curTiltY.toFixed(2) + 'deg');
      reelWrapEl.style.setProperty('--stage-sc', stageScale.toFixed(4));
      reelWrapEl.style.setProperty('--float-y', floatY.toFixed(2) + 'px');
    }

    // 5. Scroll-pushed opposing 4K cinema strips with damped momentum skew
    scrollVel *= 0.90;
    var kickStep = stripScrollKick * 0.18;
    stripScrollKick -= kickStep;
    var skewDeg = REDUCE ? 0 : Math.max(-2.6, Math.min(2.6, scrollVel * 0.095));

    for (var i = 0; i < stripControllers.length; i++) {
      var c = stripControllers[i];
      var half = c.track.scrollWidth * 0.5;
      if (half > 40) {
        var dir = c.speed >= 0 ? 1 : -1;
        if (!c.paused) {
          c.x -= c.speed * dt;
        }
        // Direct physical scroll push even when gently scrolling!
        c.x -= dir * kickStep;
        if (c.x <= -half) c.x += half;
        if (c.x > 0) c.x -= half;
        c.track.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px,0,0) skewX(' + (skewDeg * dir).toFixed(2) + 'deg)';
      }
    }

    requestAnimationFrame(masterTick);
  }
  requestAnimationFrame(masterTick);

  /* ------------------------------------------------------------------------
     6. FAQ ACCORDION + LANG SYNC
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.st-faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.st-faq-item');
      if (!item) return;
      var willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  window.BJ_SYNC_STUDIO_LANG = function () {
    applyChapterCopy(activeChapter < 0 ? 0 : activeChapter, true);
    renderFilmstrips();
    updateScrollChoreography();
  };
})();
