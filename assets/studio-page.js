/* ==========================================================================
   BAHAA JAHA — PHOTOREAL JEDDAH HERO + SEAMLESS 1080p 3D COMMERCIAL MORPH (v2026_tbp49)
   - Photoreal Jeddah Corniche Night Hero + Live Red Sea Shimmer + Hex Drone Word
   - Seamless 3-Clip 1080p Apple-Studio 3D Commercial Morph:
       Clip 1: Travertine Villa Scale Model -> Explodes into Floating Layers
       Clip 2: Exploded Villa Layers -> Matte-Obsidian FORMA Box + Signal-Orange Cards
       Clip 3: FORMA Luxury Box -> Smoked Glass & Titanium AI Monolith (#00E1B3)
   - Zero procedural wireframe dots · Zero scroll-jacking · Zero dead voids!
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  var pageType = html.getAttribute('data-studio-page');
  if (!pageType) return;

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

  // Ultra-quiet 2px top scroll hairline
  var barWrap = document.createElement('div');
  barWrap.className = 'st-scroll-bar';
  barWrap.setAttribute('aria-hidden', 'true');
  var barFill = document.createElement('i');
  barWrap.appendChild(barFill);
  document.body.appendChild(barWrap);

  /* ------------------------------------------------------------------------
     THE 3 SEAMLESS 1080p GOOGLE-FLOW APPLE COMMERCIAL MORPH CHAPTERS
     ------------------------------------------------------------------------ */
  var COMMERCIAL_CLIPS = [
    {
      clip: 'assets/morph-video/clip1.mp4',
      accent: '#e8b84a',
      dockEn: '01 Villa → Explode',
      dockAr: '01 الفيلا ← تفكيك',
      kickerEn: '01 · SPACE & ARCHITECTURE',
      kickerAr: '01 · المكان والعمارة',
      titleEn: 'Architecture that sells before excavation.',
      titleAr: 'عمارة ترفع قيمة المتر قبل تحفر الأرض.',
      bodyEn: 'Watch the travertine villa separate into floating architectural layers — roof, bronze Mashrabiya, majlis & pool — delivered in 4K and printed as a 3D scale model.',
      bodyAr: 'شاهد فيلا الترافرتين تتفكك لطبقاتها المعمارية بالهواء — السقف، المشربية البرونزية، المجلس والمسبح — تُسلّم بدقة 4K ومجسّم 3D مطبوع.',
      href: '../developers/',
      linkEn: 'Explore Space Track →',
      linkAr: 'ادخل مسار المكان ←',
      projectId: 'arch-athar'
    },
    {
      clip: 'assets/morph-video/clip2.mp4',
      accent: '#ff4f1a',
      dockEn: '02 Explode → Brand Box',
      dockAr: '02 التحوّل ← صندوق فورما',
      kickerEn: '02 · BRAND IDENTITY & PRINT',
      kickerAr: '02 · الهوية البصرية والتغليف',
      titleEn: 'Identities that justify your price.',
      titleAr: 'هويات تبرّر سعرك قبل تتكلم.',
      bodyEn: 'The architectural layers fold inward and transform directly into FORMA’s matte-obsidian rigid box opening to reveal glowing Signal-Orange die-cut cards.',
      bodyAr: 'تنطوي طبقات العمارة وتتحول مباشرة لصندوق فورما الأسود المطفي وهو يفتح ببطاقاته ذات الحافة البرتقالية البارزة — فخامة تُحس من أول لمسة.',
      href: '../brands/',
      linkEn: 'Explore Identity Track →',
      linkAr: 'ادخل مسار الهوية ←',
      projectId: 'brand-forma'
    },
    {
      clip: 'assets/morph-video/clip3.mp4',
      accent: '#00e1b3',
      dockEn: '03 Brand Box → AI OS',
      dockAr: '03 الصندوق ← الأنظمة الذكية',
      kickerEn: '03 · AI PRODUCTION SYSTEMS',
      kickerAr: '03 · الأنظمة الذكية ووكلاء AI',
      titleEn: 'Weeks of work. Shipped in days.',
      titleAr: 'شغل شهور. يُسلّم في أيام.',
      bodyEn: 'The luxury packaging closes and morphs into our smoked-crystal & titanium AI spatial monolith — powering custom agents and interactive websites 3× faster.',
      bodyAr: 'ينغلق الصندوق ويتحول لمنصّة الزجاج والتيتانيوم والإشارة الفيروزية للأنظمة الذكية — وكلاء ذكاء صناعي ومواقع تفاعلية تنجز شغلك أسرع ٣ أضعاف.',
      href: '../partners/',
      linkEn: 'Explore AI Systems →',
      linkAr: 'ادخل مسار الأنظمة ←',
      projectId: 'sys-relay'
    }
  ];

  var PAGE_META = {
    all: {
      heroWord: 'ONE MIND',
      startClip: 0,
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
          subEn: 'Approved brand worlds — zero stock templates, pure tactile craft.',
          subAr: 'هويات بصرية معتمدة بصفر قوالب جاهزة وبحضور مطبوع يفرض نفسه.',
          href: '../brands/',
          linkEn: 'Open Identity Page →',
          linkAr: 'صفحة الهويات ←',
          speed: -16,
          frames: [
            { img: 'assets/works/p04-forma/cover.webp', pid: 'brand-forma', lblEn: 'FORMA STUDIO', lblAr: 'استوديو فورما' },
            { img: 'assets/works/p04-forma/g_13.webp', pid: 'brand-forma', lblEn: 'FORMA System', lblAr: 'نظام فورما' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA STUDIO', lblAr: 'مافنا ستوديو' },
            { img: 'assets/works/p01-mavna/g_01.webp', pid: 'brand-mavna', lblEn: 'MAVNA Handover Box', lblAr: 'صندوق مافنا' },
            { img: 'assets/works/p02-phvse/cover.webp', pid: 'brand-phvse', lblEn: 'PHVSE Stage World', lblAr: 'هوية فيز' },
            { img: 'assets/works/p02-phvse/g_01.webp', pid: 'brand-phvse', lblEn: 'PHVSE · BIT Character', lblAr: 'شخصية BIT' },
            { img: 'assets/works/p03-relay/cover.webp', pid: 'brand-relay', lblEn: 'RELAY Brand', lblAr: 'هوية ريلاي' }
          ]
        },
        {
          color: '#00e1b3',
          nameEn: '03 · AI & Digital Systems',
          nameAr: '03 · الأنظمة الذكية ووكلاء AI',
          subEn: 'Native Arabic platforms & AI workflows running real daily operations.',
          subAr: 'منصّات عربية ووكلاء ذكاء صناعي تعمل فعلياً لتسريع الإنتاج والمبيعات.',
          href: '../partners/',
          linkEn: 'Open AI Systems Page →',
          linkAr: 'صفحة الأنظمة الذكية ←',
          speed: 20,
          frames: [
            { img: 'assets/works/p10-relay-sys/cover.webp', pid: 'sys-relay', lblEn: 'RELAY Production OS', lblAr: 'نظام ريلاي' },
            { img: 'assets/works/p10-relay-sys/g_03.webp', pid: 'sys-relay', lblEn: 'Multi-Device Sync', lblAr: 'تزامن الأجهزة' },
            { img: 'assets/works/p09-makeodd/cover.webp', pid: 'sys-makeodd', lblEn: 'MAKE+ODD Platform', lblAr: 'منصّة ميك أود' },
            { img: 'assets/works/p09-makeodd/g_27.webp', pid: 'sys-makeodd', lblEn: 'Architectural 3D UI', lblAr: 'الاستوديو المعماري' },
            { img: 'assets/works/p10-relay-sys/g_06.webp', pid: 'sys-relay', lblEn: 'Approval Gate', lblAr: 'بوابة الاعتماد' },
            { img: 'assets/works/p10-relay-sys/g_08.webp', pid: 'sys-relay', lblEn: '3D Handover Pack', lblAr: 'تسليم 3D' }
          ]
        }
      ]
    },
    space: {
      heroWord: 'SPACE',
      startClip: 0,
      strips: [
        {
          color: '#e8b84a',
          nameEn: 'Private Villas & Interiors',
          nameAr: 'الفلل الخاصة والتصميم الداخلي',
          subEn: 'Exterior architecture, night lighting & interior majlis speaking one language.',
          subAr: 'تكامل الواجهة والإضاءة الليلية والمجلس الداخلي بلغة معمارية واحدة.',
          href: '../book/?track=arch',
          linkEn: 'Book Free Call →',
          linkAr: 'احجز استشارة ←',
          speed: 18,
          frames: [
            { img: 'assets/works/p05-athar/cover.webp', pid: 'arch-athar', lblEn: 'ATHAR Exterior', lblAr: 'خارج أثر' },
            { img: 'assets/works/p05-athar/g_02.webp', pid: 'arch-athar', lblEn: 'ATHAR Majlis', lblAr: 'مجلس أثر' },
            { img: 'assets/works/p05-athar/g_05.webp', pid: 'arch-athar', lblEn: 'ATHAR Courtyard', lblAr: 'فناء أثر' },
            { img: 'assets/works/p06-naseem/cover.webp', pid: 'arch-naseem', lblEn: 'NASEEM Pool', lblAr: 'مسبح نسيم' },
            { img: 'assets/works/p06-naseem/g_01.webp', pid: 'arch-naseem', lblEn: 'NASEEM Living', lblAr: 'صالة نسيم' },
            { img: 'assets/works/p06-naseem/g_03.webp', pid: 'arch-naseem', lblEn: 'NASEEM Night', lblAr: 'نسيم ليلاً' }
          ]
        },
        {
          color: '#5eb3ff',
          nameEn: 'Facades, Apartments & Landmarks',
          nameAr: 'الواجهات والعمائر ومقرات الأعمال',
          subEn: 'Designed to elevate price per square meter and close off-plan buyers faster.',
          subAr: 'مصمّمة لرفع سعر المتر وتقفيل مبيعات الوحدات على الخارطة بشكل أسرع.',
          href: '../studio/',
          linkEn: 'All Services →',
          linkAr: 'كل الخدمات ←',
          speed: -16,
          frames: [
            { img: 'assets/works/p07-riwaq/cover.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Facade', lblAr: 'واجهة رواق' },
            { img: 'assets/works/p07-riwaq/g_02.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Lobby', lblAr: 'ردهة رواق' },
            { img: 'assets/works/p08-madar/cover.webp', pid: 'arch-madar', lblEn: 'MADAR Dusk', lblAr: 'مقر مدار' },
            { img: 'assets/works/p08-madar/g_03.webp', pid: 'arch-madar', lblEn: 'MADAR Interior', lblAr: 'استقبال مدار' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA Project Brand', lblAr: 'هوية مافنا' }
          ]
        }
      ]
    },
    brand: {
      heroWord: 'BRAND',
      startClip: 1,
      strips: [
        {
          color: '#ff4f1a',
          nameEn: 'FORMA & MAVNA — Tactile Print',
          nameAr: 'فورما ومافنا — الطباعة والفخامة',
          subEn: 'Matte obsidian, Signal Orange painted edges & travertine handover editions.',
          subAr: 'أسود مطفي وحواف برتقالية بارزة وصناديق تسليم بطابع معماري فاخر.',
          href: '../book/?track=brand',
          linkEn: 'Book Free Call →',
          linkAr: 'احجز استشارة ←',
          speed: 18,
          frames: [
            { img: 'assets/works/p04-forma/cover.webp', pid: 'brand-forma', lblEn: 'FORMA Print', lblAr: 'فورما' },
            { img: 'assets/works/p04-forma/g_04.webp', pid: 'brand-forma', lblEn: 'FORMA Stationery', lblAr: 'قرطاسية فورما' },
            { img: 'assets/works/p04-forma/g_13.webp', pid: 'brand-forma', lblEn: 'FORMA System', lblAr: 'نظام فورما' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA Identity', lblAr: 'هوية مافنا' },
            { img: 'assets/works/p01-mavna/g_01.webp', pid: 'brand-mavna', lblEn: 'MAVNA Box', lblAr: 'صندوق مافنا' }
          ]
        },
        {
          color: '#b8f24a',
          nameEn: 'PHVSE & RELAY — Culture & Tech',
          nameAr: 'فيز وريلاي — الثقافة والتقنية',
          subEn: 'High-voltage visual languages built to lead social feeds and modern companies.',
          subAr: 'لغات بصرية جريئة مصمّمة لتتصدر السوشل وشركات التقنية الحديثة.',
          href: '../studio/',
          linkEn: 'All Services →',
          linkAr: 'كل الخدمات ←',
          speed: -16,
          frames: [
            { img: 'assets/works/p02-phvse/cover.webp', pid: 'brand-phvse', lblEn: 'PHVSE Stage', lblAr: 'مسرح فيز' },
            { img: 'assets/works/p02-phvse/g_01.webp', pid: 'brand-phvse', lblEn: 'PHVSE BIT', lblAr: 'شخصية BIT' },
            { img: 'assets/works/p02-phvse/g_07.webp', pid: 'brand-phvse', lblEn: 'PHVSE Vinyl', lblAr: 'فينيل فيز' },
            { img: 'assets/works/p03-relay/cover.webp', pid: 'brand-relay', lblEn: 'RELAY Arabic', lblAr: 'ريلاي عربي' },
            { img: 'assets/works/p03-relay/g_12.webp', pid: 'brand-relay', lblEn: 'RELAY Pack', lblAr: 'تغليف ريلاي' }
          ]
        }
      ]
    },
    ai: {
      heroWord: 'SYSTEMS',
      startClip: 2,
      strips: [
        {
          color: '#00e1b3',
          nameEn: 'RELAY — Autonomous Studio OS',
          nameAr: 'ريلاي — نظام الإنتاج الذكي',
          subEn: 'From scattered WhatsApp messages to structured briefs and 48-hour delivery.',
          subAr: 'من فوضى رسائل الواتساب إلى بريف منظّم وتسليم في ٤٨ ساعة.',
          href: '../book/?track=ai',
          linkEn: 'Book Free Call →',
          linkAr: 'احجز استشارة ←',
          speed: 18,
          frames: [
            { img: 'assets/works/p10-relay-sys/cover.webp', pid: 'sys-relay', lblEn: 'RELAY Board', lblAr: 'لوحة ريلاي' },
            { img: 'assets/works/p10-relay-sys/g_03.webp', pid: 'sys-relay', lblEn: 'Multi-Device', lblAr: 'متعدد الأجهزة' },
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
     1. MOUNT PHOTOREAL JEDDAH WATERFRONT + HEX DRONE-LIGHT SKY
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

  function updateHeroAndFinale() {
    var vh = window.innerHeight || 900;
    var sy = window.scrollY || 0;
    var docSpan = Math.max(1, document.documentElement.scrollHeight - vh);
    barFill.style.setProperty('--p', clamp01(sy / docSpan).toFixed(4));

    var heroP = clamp01(sy / Math.max(1, vh * 0.85));
    if (heroTopEl) {
      heroTopEl.style.transform = 'translate3d(0,' + (-heroP * 40).toFixed(1) + 'px,0)';
      heroTopEl.style.opacity = String(Math.max(0, 1 - heroP * 1.45).toFixed(3));
    }
    if (heroBotEl) {
      heroBotEl.style.transform = 'translate3d(0,' + (heroP * 24).toFixed(1) + 'px,0)';
      heroBotEl.style.opacity = String(Math.max(0, 1 - heroP * 1.6).toFixed(3));
    }

    if (!engine) return;

    var finRect = finaleEl ? finaleEl.getBoundingClientRect() : null;
    var inFinale = finRect && finRect.top < vh * 0.94 && finRect.bottom > vh * 0.06;
    if (inFinale) {
      var enterP = smoothstep(vh * 0.94, vh * 0.14, finRect.top);
      var leaveP = smoothstep(0, vh * 0.42, finRect.bottom);
      var skyVis = Math.min(enterP, leaveP);
      engine.setHeroState({ fade: skyVis, disperse: (1 - skyVis) * 0.4, scale: 0.94 + skyVis * 0.06, heroBg: skyVis });
      return;
    }

    var heroVis = Math.pow(Math.max(0, 1 - heroP * 1.15), 1.3);
    engine.setHeroState({
      fade: heroVis,
      disperse: heroP * 0.9,
      scale: 1.0 + heroP * 0.08,
      heroBg: heroVis
    });
  }

  var scrollRaf = 0;
  var scrollVel = 0;
  var lastScrollY = window.scrollY || 0;
  window.addEventListener('scroll', function () {
    var curY = window.scrollY || 0;
    scrollVel = Math.max(-28, Math.min(28, (curY - lastScrollY) * 0.35));
    lastScrollY = curY;
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(function () {
        scrollRaf = 0;
        updateHeroAndFinale();
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updateHeroAndFinale, { passive: true });
  updateHeroAndFinale();

  /* ------------------------------------------------------------------------
     2. SEAMLESS 3-CLIP 1080p APPLE-STUDIO 3D COMMERCIAL MORPH PLAYER
     ------------------------------------------------------------------------ */
  var runwayEl = document.getElementById('st-morph-runway');
  var storiesEl = document.getElementById('st-stories');
  var actCopyEl = document.getElementById('st-act-copy');
  var actKickerEl = document.getElementById('st-act-kicker');
  var actTitleEl = document.getElementById('st-act-title');
  var actBodyEl = document.getElementById('st-act-body');
  var actLinkEl = document.getElementById('st-act-link');
  var reelWrapEl = document.getElementById('st-reel-wrap');

  var videos = [];
  var segEls = [];
  var activeClipIdx = cfg.startClip || 0;
  var isPlaying = true;
  var dockEl = null;

  if (reelWrapEl) {
    reelWrapEl.innerHTML = '';
    COMMERCIAL_CLIPS.forEach(function (c, idx) {
      var v = document.createElement('video');
      v.className = 'st-cinema-video' + (idx === activeClipIdx ? ' is-active' : '');
      v.src = asset(c.clip);
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.setAttribute('muted', '');
      v.preload = 'auto';
      if (idx === 0) v.poster = asset('assets/morph-video/poster.jpg');
      v.addEventListener('ended', function () {
        if (!isPlaying) return;
        switchClip((idx + 1) % COMMERCIAL_CLIPS.length, true);
      });
      reelWrapEl.appendChild(v);
      videos.push(v);
    });
  }

  if (storiesEl) {
    storiesEl.innerHTML = COMMERCIAL_CLIPS.map(function (c, i) {
      return '<button type="button" class="st-story-seg" data-clip-jump="' + i + '" aria-label="Chapter ' + (i + 1) + '"><i></i></button>';
    }).join('');
    segEls = Array.prototype.slice.call(storiesEl.querySelectorAll('.st-story-seg'));
    segEls.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        switchClip(idx, true);
      });
    });
  }

  var morphSticky = runwayEl ? runwayEl.querySelector('.st-morph-sticky') : null;
  if (morphSticky) {
    dockEl = document.createElement('div');
    dockEl.className = 'st-morph-dock';
    dockEl.id = 'st-morph-dock';
    morphSticky.appendChild(dockEl);
  }

  function renderDock() {
    if (!dockEl) return;
    var ar = isAr();
    var playLbl = isPlaying
      ? (ar ? '⏸ إيقاف مؤقت' : '⏸ Pause')
      : (ar ? '▶ شغّل التحوّل الكامل' : '▶ Play Full Morph');
    var btns = COMMERCIAL_CLIPS.map(function (c, i) {
      var lbl = ar ? c.dockAr : c.dockEn;
      return '<button type="button" class="st-dock-btn' + (i === activeClipIdx ? ' is-active' : '') + '" data-clip-jump="' + i + '">' + lbl + '</button>';
    }).join('');
    dockEl.innerHTML = '<button type="button" class="st-dock-play" data-dock-toggle>' + playLbl + '</button>' + btns;
  }

  function applyChapterCopy(idx) {
    var c = COMMERCIAL_CLIPS[idx];
    var ar = isAr();
    if (actCopyEl) actCopyEl.style.setProperty('--act-accent', c.accent);
    if (reelWrapEl) reelWrapEl.setAttribute('data-open-project', c.projectId);
    if (actKickerEl) actKickerEl.textContent = ar ? c.kickerAr : c.kickerEn;
    if (actTitleEl) actTitleEl.textContent = ar ? c.titleAr : c.titleEn;
    if (actBodyEl) actBodyEl.textContent = ar ? c.bodyAr : c.bodyEn;
    if (actLinkEl) {
      actLinkEl.href = c.href;
      actLinkEl.textContent = ar ? c.linkAr : c.linkEn;
    }
  }

  function switchClip(idx, shouldPlay) {
    idx = ((idx % COMMERCIAL_CLIPS.length) + COMMERCIAL_CLIPS.length) % COMMERCIAL_CLIPS.length;
    activeClipIdx = idx;
    if (shouldPlay !== undefined) isPlaying = shouldPlay;

    videos.forEach(function (v, i) {
      var active = i === idx;
      v.classList.toggle('is-active', active);
      if (active) {
        try { v.currentTime = 0; } catch (e) {}
        if (isPlaying) {
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          v.pause();
        }
      } else {
        v.pause();
        try { v.currentTime = 0; } catch (e) {}
      }
    });

    applyChapterCopy(idx);
    renderDock();
  }

  if (dockEl) {
    dockEl.addEventListener('click', function (ev) {
      var tBtn = ev.target.closest('[data-dock-toggle]');
      if (tBtn) {
        isPlaying = !isPlaying;
        var curV = videos[activeClipIdx];
        if (curV) {
          if (isPlaying) {
            var p = curV.play();
            if (p && p.catch) p.catch(function () {});
          } else {
            curV.pause();
          }
        }
        renderDock();
        return;
      }
      var jBtn = ev.target.closest('[data-clip-jump]');
      if (jBtn) {
        switchClip(parseInt(jBtn.getAttribute('data-clip-jump'), 10) || 0, true);
      }
    });
  }

  // Sync Stories progress bar smoothly with live 1080p video playback!
  function syncVideoProgress() {
    var curV = videos[activeClipIdx];
    if (curV && curV.duration > 0) {
      var frac = clamp01(curV.currentTime / curV.duration);
      segEls.forEach(function (s, i) {
        var v = i < activeClipIdx ? 1 : (i === activeClipIdx ? frac : 0);
        s.style.setProperty('--v', v.toFixed(3));
      });
    }
    requestAnimationFrame(syncVideoProgress);
  }
  requestAnimationFrame(syncVideoProgress);

  // Autoplay cleanly when the 3D Commercial Stage enters viewport, pause when far offscreen!
  applyChapterCopy(activeClipIdx);
  renderDock();
  if (runwayEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var vis = entries[0].isIntersecting;
      var curV = videos[activeClipIdx];
      if (!curV) return;
      if (vis && isPlaying) {
        var p = curV.play();
        if (p && p.catch) p.catch(function () {});
      } else if (!vis) {
        curV.pause();
      }
    }, { threshold: 0.25 }).observe(runwayEl);
  } else {
    switchClip(activeClipIdx, true);
  }

  /* ------------------------------------------------------------------------
     3. VELVET-SMOOTH FULL-BLEED 4K CINEMA STRIPS (MAGNETIC FOCUS ON HOVER)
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
      document.querySelectorAll('.st-dia').forEach(function (el) { el.classList.add('is-lit'); });
      document.querySelectorAll('.st-reveal, .st-step').forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add(e.target.classList.contains('st-dia') ? 'is-lit' : 'is-in');
          }
        });
      }, { threshold: 0.16 });
    }
    document.querySelectorAll('.st-dia, .st-reveal, .st-step').forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  renderFilmstrips();

  var lastTick = performance.now();
  function animateFilmstrips(now) {
    var dt = Math.min(0.05, (now - lastTick) * 0.001);
    lastTick = now;
    scrollVel *= 0.90;
    for (var i = 0; i < stripControllers.length; i++) {
      var c = stripControllers[i];
      if (!c.paused) {
        var half = c.track.scrollWidth * 0.5;
        if (half > 40) {
          var dir = c.speed >= 0 ? 1 : -1;
          c.x -= (c.speed + scrollVel * 1.6 * dir) * dt;
          if (c.x <= -half) c.x += half;
          if (c.x > 0) c.x -= half;
          c.track.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px,0,0)';
        }
      }
    }
    requestAnimationFrame(animateFilmstrips);
  }
  requestAnimationFrame(animateFilmstrips);

  /* ------------------------------------------------------------------------
     4. FAQ ACCORDION + LANG SYNC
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
    applyChapterCopy(activeClipIdx);
    renderDock();
    renderFilmstrips();
  };
})();
