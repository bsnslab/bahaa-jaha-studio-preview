/* ==========================================================================
   BAHAA JAHA — ULTRA-CALM KINETIC DRONE-LIGHT CONTROLLER (v2026_tbp44)
   - Clean Jeddah Corniche Hero + Transparent Jeddah Sky Window Finale
   - Clean alternating 4K Live Cinema <-> 3D Drone-Light Vortex Morph (ZERO overlap!)
   - Velvet-smooth full-bleed 4K Cinema Strips (clicking any frame opens full Case Study!)
   - Zero fake prompt boxes, zero blurry dot-mosaics, zero floating-pill collisions!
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

  function buildMavnaFrames() {
    var out = [];
    for (var i = 0; i < 300; i += 6) {
      var s = String(i);
      while (s.length < 3) s = '0' + s;
      out.push('assets/mavna-walk/w_' + s + '.webp');
    }
    return out;
  }
  function buildBrandReelFrames() {
    var out = [];
    for (var i = 0; i < 35; i++) {
      var s = String(i);
      while (s.length < 3) s = '0' + s;
      out.push('assets/brand-reel/b_' + s + '.webp');
    }
    return out;
  }

  var MAVNA_FRAMES = buildMavnaFrames();
  var BRAND_FRAMES = buildBrandReelFrames();

  var CONFIGS = {
    all: {
      heroWord: 'ONE MIND',
      heroAccent: [0.96, 0.82, 0.56],
      shapes: ['hero', 'villa', 'brandbox', 'aiportal'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#e8b84a',
          kickerEn: '01 · SPACE',
          kickerAr: '01 · المكان',
          titleEn: 'Architecture that sells off-plan.',
          titleAr: 'عمارة ترفع قيمة المشروع قبل الحفر.',
          bodyEn: 'Villas, modern facades, Saudi interiors, 4K walkthroughs, and a printed 3D scale model.',
          bodyAr: 'فلل، واجهات عصرية، تصميم داخلي ومجالس، جولات 4K ومجسّم 3D مطبوع لمشروعك.',
          href: '../developers/',
          linkEn: 'Explore Space →',
          linkAr: 'استعرض مسار المكان ←',
          reelType: 'mavna',
          frames: MAVNA_FRAMES,
          projectId: 'arch-athar'
        },
        {
          shapeIdx: 2,
          accent: '#ff4f1a',
          kickerEn: '02 · IDENTITY',
          kickerAr: '02 · الهوية',
          titleEn: 'Identities that command premium.',
          titleAr: 'هويات جريئة تبرّر سعرك من أول لمسة.',
          bodyEn: 'Custom wordmarks, bespoke typography, 3D mascots, and tactile print editions.',
          bodyAr: 'شعارات مرسومة بدقة، خطوط مخصصة، شخصيات 3D، وتغليف ومطبوعات فاخرة.',
          href: '../brands/',
          linkEn: 'Explore Identity →',
          linkAr: 'استعرض مسار الهوية ←',
          reelType: 'brandreel',
          frames: BRAND_FRAMES,
          projectId: 'brand-forma'
        },
        {
          shapeIdx: 3,
          accent: '#00e1b3',
          kickerEn: '03 · AI SYSTEMS',
          kickerAr: '03 · الأنظمة الذكية',
          titleEn: 'Systems built 3× faster.',
          titleAr: 'أنظمة ذكية تختصر الشهور لأيام.',
          bodyEn: 'Interactive websites and custom AI workflows tailored around your real business.',
          bodyAr: 'مواقع تفاعلية ووكلاء ذكاء صناعي مبنيون خصيصاً لتسريع المبيعات والإنتاج.',
          href: '../partners/',
          linkEn: 'Explore AI Systems →',
          linkAr: 'استعرض الأنظمة الذكية ←',
          reelType: 'sequence',
          frames: ['assets/works/p10-relay-sys/cover.webp', 'assets/works/p10-relay-sys/g_03.webp', 'assets/works/p09-makeodd/g_27.webp', 'assets/works/p10-relay-sys/g_06.webp', 'assets/works/p09-makeodd/cover.webp'],
          projectId: 'sys-relay'
        }
      ],
      strips: [
        {
          color: '#e8b84a',
          nameEn: '01 · Space & Architecture',
          nameAr: '01 · المكان والعمارة',
          subEn: 'ATHAR · NASEEM · RIWAQ · MADAR',
          subAr: 'فيلا أثر · فيلا نسيم · رواق · مقر مدار',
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
          subEn: 'FORMA · MAVNA · PHVSE · RELAY',
          subAr: 'فورما · مافنا · فيز · ريلاي',
          href: '../brands/',
          linkEn: 'Open Identity Page →',
          linkAr: 'صفحة الهويات ←',
          speed: -16,
          frames: [
            { img: 'assets/works/p04-forma/cover.webp', pid: 'brand-forma', lblEn: 'FORMA STUDIO', lblAr: 'استوديو فورما' },
            { img: 'assets/works/p04-forma/g_13.webp', pid: 'brand-forma', lblEn: 'FORMA Identity System', lblAr: 'نظام فورما' },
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
          subEn: 'RELAY Production OS · MAKE+ODD Native Studio',
          subAr: 'نظام ريلاي الذكي · منصّة ميك أود',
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
      heroAccent: [0.96, 0.80, 0.50],
      shapes: ['hero', 'villa', 'roshan', 'lantern'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#e8b84a',
          kickerEn: '01 · PRIVATE VILLAS',
          kickerAr: '01 · الفلل الخاصة',
          titleEn: 'Privacy outside. Sunlight within.',
          titleAr: 'خصوصية من الشارع. وضوء في قلب البيت.',
          bodyEn: 'Limestone courtyards, bronze screens, and double-height Saudi majlis spaces walked through in 4K.',
          bodyAr: 'أفنية ترافرتينية ومشربيات برونزية ومجالس مرتفعة تستعرضها بجولة 4K قبل الحفر.',
          href: '../book/?track=arch',
          linkEn: 'Book Villa Call →',
          linkAr: 'احجز استشارة فيلتك ←',
          reelType: 'mavna',
          frames: MAVNA_FRAMES,
          projectId: 'arch-athar'
        },
        {
          shapeIdx: 2,
          accent: '#d4a36a',
          kickerEn: '02 · CONTEMPORARY FACADES',
          kickerAr: '02 · الواجهات الحجازية المعاصرة',
          titleEn: 'Living roshan craft for Jeddah.',
          titleAr: 'رواشين ساج متحركة بروح جدة.',
          bodyEn: 'Folding teak louvers, pale limestone proportions, and shaded balconies engineered for coastal sun.',
          bodyAr: 'درفات ساج قابلة للطي وحجر جيري فاتح وشرفات مظلّلة مصمّمة لشمس الساحل.',
          href: '../book/?track=arch',
          linkEn: 'Discuss Your Facade →',
          linkAr: 'ناقش واجهة مشروعك ←',
          reelType: 'sequence',
          frames: ['assets/works/p07-riwaq/cover.webp', 'assets/works/p07-riwaq/g_01.webp', 'assets/works/p07-riwaq/g_02.webp', 'assets/works/p07-riwaq/g_04.webp'],
          projectId: 'arch-riwaq'
        },
        {
          shapeIdx: 3,
          accent: '#5eb3ff',
          kickerEn: '03 · NIGHT LIGHTING & LANDMARKS',
          kickerAr: '03 · الإضاءة الليلية ومقرات الأعمال',
          titleEn: 'A lantern that reads from afar.',
          titleAr: 'فانوس معماري يُقرأ إيقاعه من بعيد.',
          bodyEn: 'Calibrated 2700K architectural grazing, executive interiors, and printed 3D scale models.',
          bodyAr: 'إضاءة معمارية 2700K، مكاتب تنفيذية، ومجسّم 3D مطبوع لمشروعك.',
          href: '../book/?track=arch',
          linkEn: 'Book Developer Call →',
          linkAr: 'احجز مكالمة مطورين ←',
          reelType: 'sequence',
          frames: ['assets/works/p08-madar/cover.webp', 'assets/works/p08-madar/g_03.webp', 'assets/works/p06-naseem/g_03.webp', 'assets/works/p08-madar/g_05.webp'],
          projectId: 'arch-madar'
        }
      ],
      strips: [
        {
          color: '#e8b84a',
          nameEn: 'Private Villas & Interiors',
          nameAr: 'الفلل الخاصة والتصميم الداخلي',
          subEn: 'ATHAR · NASEEM — Tap any frame to open the full 4K case study',
          subAr: 'فيلا أثر · فيلا نسيم — اضغط على أي لقطة لفتح الملف الكامل',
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
          nameAr: 'الواجهات ومقرات الأعمال',
          subEn: 'RIWAQ · MADAR · MAVNA Project Identity',
          subAr: 'مشروع رواق · مقر مدار · وهوية مافنا',
          href: '../studio/',
          linkEn: 'All Services →',
          linkAr: 'كل الخدمات ←',
          speed: -16,
          frames: [
            { img: 'assets/works/p07-riwaq/cover.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Facade', lblAr: 'واجهة رواق' },
            { img: 'assets/works/p07-riwaq/g_02.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Lobby', lblAr: 'ردهة رواق' },
            { img: 'assets/works/p08-madar/cover.webp', pid: 'arch-madar', lblEn: 'MADAR Dusk', lblAr: 'مقر مدار' },
            { img: 'assets/works/p08-madar/g_03.webp', pid: 'arch-madar', lblEn: 'MADAR Interior', lblAr: 'استقبال مدار' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA Hoarding', lblAr: 'هوية مافنا' }
          ]
        }
      ]
    },

    brand: {
      heroWord: 'BRAND',
      heroAccent: [1.0, 0.34, 0.14],
      shapes: ['hero', 'brandbox', 'mascot', 'aiportal'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#ff4f1a',
          kickerEn: '01 · WORDMARKS & PRINT',
          kickerAr: '01 · الشعارات والمطبوعات',
          titleEn: 'Show. Never claim.',
          titleAr: 'اختلافك، له حضور يُحس قبل يُقرأ.',
          bodyEn: 'Custom drawn vector marks, bespoke typography, and tactile painted-edge print editions.',
          bodyAr: 'شعارات مرسومة بدقة، خطوط مخصصة، وحواف مطبوعة بارزة ترفع هيبة علامتك.',
          href: '../book/?track=brand',
          linkEn: 'Book Identity Call →',
          linkAr: 'احجز استشارة هويتك ←',
          reelType: 'brandreel',
          frames: BRAND_FRAMES,
          projectId: 'brand-forma'
        },
        {
          shapeIdx: 2,
          accent: '#b8f24a',
          kickerEn: '02 · MASCOTS & STAGE WORLDS',
          kickerAr: '02 · الشخصيات وعوالم المسارح',
          titleEn: 'Built to own stages and feeds.',
          titleAr: 'هويات جريئة تخطف المسارح والسوشل.',
          bodyEn: 'Unified geometric character bibles, concert LED visuals, vinyl sleeves, and merch.',
          bodyAr: 'شخصيات 3D وبكسل بشبكة هندسية واحدة تمتد لشاشات المسارح والتغليف.',
          href: '../book/?track=brand',
          linkEn: 'Create a Brand World →',
          linkAr: 'ابنِ عالم علامتك ←',
          reelType: 'sequence',
          frames: ['assets/works/p02-phvse/cover.webp', 'assets/works/p02-phvse/g_01.webp', 'assets/works/p02-phvse/g_07.webp', 'assets/works/p02-phvse/g_14.webp'],
          projectId: 'brand-phvse'
        },
        {
          shapeIdx: 3,
          accent: '#00e1b3',
          kickerEn: '03 · BILINGUAL SYSTEMS',
          kickerAr: '03 · أنظمة عربية وإنجليزية',
          titleEn: 'One colour. One clear signal.',
          titleAr: 'لون واحد، لمعنى واحد لا يُخطئ.',
          bodyEn: 'Arabic & Latin posters, packaging, signage, and practical brand books built to scale.',
          bodyAr: 'بوسترات ثنائية اللغة، تغليف، لافتات، ودليل هوية عملي جاهز للتوسع.',
          href: '../book/?track=brand',
          linkEn: 'Start Your Rebrand →',
          linkAr: 'ابدأ تطوير هويتك ←',
          reelType: 'sequence',
          frames: ['assets/works/p03-relay/cover.webp', 'assets/works/p03-relay/g_08.webp', 'assets/works/p03-relay/g_12.webp', 'assets/works/p01-mavna/g_01.webp'],
          projectId: 'brand-relay'
        }
      ],
      strips: [
        {
          color: '#ff4f1a',
          nameEn: 'FORMA & MAVNA — Tactile Print',
          nameAr: 'فورما ومافنا — الطباعة والفخامة',
          subEn: 'Vector wordmarks · Painted-edge stationery · Handover monographs',
          subAr: 'شعارات فيكتور · حواف مطبوعة · صناديق تسليم فاخرة',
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
          subEn: 'BIT Character · Stage LEDs · Bilingual Arabic Posters',
          subAr: 'شخصية BIT · شاشات مسارح · بوسترات عربية',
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
      heroAccent: [0.0, 0.90, 0.72],
      shapes: ['hero', 'aiportal', 'brandbox', 'villa'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#00e1b3',
          kickerEn: '01 · AI WORKFLOWS',
          kickerAr: '01 · وكلاء الذكاء الصناعي',
          titleEn: 'The system prepares. You decide.',
          titleAr: 'النظام يجهّز الشغل. وفريقك يقرّر.',
          bodyEn: 'Structured brief intake, parallel AI agents, and instant mobile sign-off gates.',
          bodyAr: 'تنظيم البريف، وكلاء يعملون بالتوازي، واعتماد فوري من الجوال بدون فوضى.',
          href: '../book/?track=ai',
          linkEn: 'Book AI Call →',
          linkAr: 'احجز استشارة نظامك ←',
          reelType: 'sequence',
          frames: ['assets/works/p10-relay-sys/cover.webp', 'assets/works/p10-relay-sys/g_09.webp', 'assets/works/p10-relay-sys/g_07.webp', 'assets/works/p10-relay-sys/g_06.webp', 'assets/works/p10-relay-sys/g_08.webp'],
          projectId: 'sys-relay'
        },
        {
          shapeIdx: 2,
          accent: '#dfff24',
          kickerEn: '02 · NATIVE ARABIC PLATFORMS',
          kickerAr: '02 · منصّات وتطبيقات عربية',
          titleEn: 'Built like a flagship native app.',
          titleAr: 'واجهات بمستوى التطبيقات العالمية.',
          bodyEn: 'Dual dark & light RTL workspaces uniting creative operations, 3D tools, and client portals.',
          bodyAr: 'مساحات عمل عربية داكنة وفاتحة تجمع إدارة المشاريع والمراجعة وأدوات الـ 3D.',
          href: '../book/?track=ai',
          linkEn: 'Build Your Platform →',
          linkAr: 'ابنِ منصّتك العربية ←',
          reelType: 'sequence',
          frames: ['assets/works/p09-makeodd/cover.webp', 'assets/works/p09-makeodd/g_27.webp', 'assets/works/p09-makeodd/g_14.webp', 'assets/works/p09-makeodd/g_21.webp'],
          projectId: 'sys-makeodd'
        },
        {
          shapeIdx: 3,
          accent: '#5eb3ff',
          kickerEn: '03 · INTERACTIVE WEB & CRM',
          kickerAr: '03 · مواقع تفاعلية ومسارات CRM',
          titleEn: 'Websites engineered to close.',
          titleAr: 'مواقع تفاعلية مصمّمة لتقفيل الصفقات.',
          bodyEn: 'Fast mobile-first sites with bespoke WebGL motion and direct WhatsApp & call booking.',
          bodyAr: 'مواقع سريعة الجوال أولاً بلمسة WebGL حية وحجز مباشر عبر واتساب.',
          href: '../book/?track=ai',
          linkEn: 'Launch Your Site →',
          linkAr: 'أطلق موقعك التفاعلي ←',
          reelType: 'mavna',
          frames: MAVNA_FRAMES,
          projectId: 'sys-relay'
        }
      ],
      strips: [
        {
          color: '#00e1b3',
          nameEn: 'RELAY — Autonomous Studio OS',
          nameAr: 'ريلاي — نظام الإنتاج الذكي',
          subEn: 'Brief intake · Parallel AI agents · Mobile approval & 3D delivery',
          subAr: 'بريف منظّم · وكلاء ذكيون · اعتماد من الجوال وتسليم 3D',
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
          subEn: 'Dark & light RTL product UI · 2D-to-3D Architectural Studio',
          subAr: 'واجهات عربية داكنة وفاتحة · الاستوديو المعماري الذكي',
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

  var cfg = CONFIGS[pageType] || CONFIGS.all;

  /* ------------------------------------------------------------------------
     1. MOUNT WEBGL2 DRONE-LIGHT ENGINE + JEDDAH WATERFRONT SKYLINE
     ------------------------------------------------------------------------ */
  var canvas = document.getElementById('st-drone-canvas');
  var engine = (canvas && window.BJDroneEngine)
    ? window.BJDroneEngine.mount(canvas, {
        heroWord: cfg.heroWord,
        heroAccent: cfg.heroAccent,
        shapes: cfg.shapes
      })
    : null;

  /* ------------------------------------------------------------------------
     2. CLEAN SCROLL DIRECTOR: ZERO OVERLAP BETWEEN 4K CINEMA & 3D DRONES!
     ------------------------------------------------------------------------ */
  var runwayEl = document.getElementById('st-morph-runway');
  var finaleEl = document.getElementById('st-finale');
  var storiesEl = document.getElementById('st-stories');
  var actCopyEl = document.getElementById('st-act-copy');
  var actKickerEl = document.getElementById('st-act-kicker');
  var actTitleEl = document.getElementById('st-act-title');
  var actBodyEl = document.getElementById('st-act-body');
  var actLinkEl = document.getElementById('st-act-link');
  var reelWrapEl = document.getElementById('st-reel-wrap');
  var reelCanvasEl = document.getElementById('st-reel-canvas');

  var acts = cfg.acts;
  var segEls = [];
  var activeActIdx = -1;
  var activeLocalP = 0;

  var reelCache = {};
  function getImg(rel) {
    var src = asset(rel);
    if (!reelCache[src]) {
      var im = new Image();
      im.decoding = 'async';
      im.src = src;
      reelCache[src] = im;
    }
    return reelCache[src];
  }
  acts.forEach(function (a) {
    for (var k = 0; k < Math.min(8, a.frames.length); k++) getImg(a.frames[k]);
  });

  if (storiesEl) {
    storiesEl.innerHTML = acts.map(function (a, i) {
      return '<button type="button" class="st-story-seg" data-story-jump="' + i + '" aria-label="Act ' + (i + 1) + '"><i></i></button>';
    }).join('');
    segEls = Array.prototype.slice.call(storiesEl.querySelectorAll('.st-story-seg'));
    segEls.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (!runwayEl) return;
        var vh = window.innerHeight || 900;
        var top = runwayEl.getBoundingClientRect().top + window.scrollY;
        var span = Math.max(1, runwayEl.offsetHeight - vh);
        var target = top + ((idx + 0.45) / acts.length) * span;
        window.scrollTo({ top: Math.round(target), behavior: 'smooth' });
      });
    });
  }

  function applyActContent(idx) {
    idx = Math.max(0, Math.min(acts.length - 1, idx));
    var a = acts[idx];
    var ar = isAr();
    if (actCopyEl) actCopyEl.style.setProperty('--act-accent', a.accent);
    if (reelWrapEl) reelWrapEl.setAttribute('data-open-project', a.projectId);
    if (actKickerEl) actKickerEl.textContent = ar ? a.kickerAr : a.kickerEn;
    if (actTitleEl) actTitleEl.textContent = ar ? a.titleAr : a.titleEn;
    if (actBodyEl) actBodyEl.textContent = ar ? a.bodyAr : a.bodyEn;
    if (actLinkEl) {
      actLinkEl.href = a.href;
      actLinkEl.textContent = ar ? a.linkAr : a.linkEn;
    }
    for (var k = 0; k < a.frames.length; k++) getImg(a.frames[k]);
  }

  // Crisp 4K Live Cinema Reel (ZERO scanlines, ZERO dots, 100% pure 4K clarity!)
  var reelCtx = reelCanvasEl ? reelCanvasEl.getContext('2d') : null;
  var runwayInView = true;

  function renderLiveReel(now) {
    if (runwayInView && activeActIdx >= 0 && reelCtx && reelCanvasEl) {
      var a = acts[activeActIdx];
      var t = now * 0.001;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var rw = reelCanvasEl.clientWidth || 760;
      var rh = reelCanvasEl.clientHeight || 475;
      var pw = Math.round(rw * dpr);
      var ph = Math.round(rh * dpr);
      if (reelCanvasEl.width !== pw || reelCanvasEl.height !== ph) {
        reelCanvasEl.width = pw;
        reelCanvasEl.height = ph;
      }

      var fIdx = 0;
      if (a.reelType === 'mavna') {
        var p = clamp01((activeLocalP - 0.14) / 0.62);
        fIdx = Math.floor(((p * 0.82 + ((t * 0.06) % 0.18)) % 1) * a.frames.length);
      } else if (a.reelType === 'brandreel') {
        fIdx = Math.floor(t * 6.0) % a.frames.length;
      } else {
        fIdx = Math.floor(t * 0.72) % a.frames.length;
      }

      var im = getImg(a.frames[fIdx]);
      if (im && im.complete && im.naturalWidth > 0) {
        var scale = Math.max(pw / im.naturalWidth, ph / im.naturalHeight);
        var dw = im.naturalWidth * scale;
        var dh = im.naturalHeight * scale;
        reelCtx.drawImage(im, (pw - dw) * 0.5, (ph - dh) * 0.5, dw, dh);
      }
    }
    requestAnimationFrame(renderLiveReel);
  }
  requestAnimationFrame(renderLiveReel);

  function updateMorphOnScroll() {
    if (!engine) return;
    var vh = window.innerHeight || 900;
    var vw = window.innerWidth || 1440;
    var isMob = vw < 900;
    var sy = window.scrollY || 0;

    // Closing Transparent Jeddah Sky Window (#st-finale)
    var finRect = finaleEl ? finaleEl.getBoundingClientRect() : null;
    var inFinale = finRect && finRect.top < vh * 0.92 && finRect.bottom > vh * 0.08;
    if (inFinale) {
      runwayInView = false;
      var enterP = clamp01((vh - finRect.top) / (vh * 0.75));
      var leaveP = clamp01(finRect.bottom / (vh * 0.45));
      var skyVis = Math.min(enterP, leaveP);
      engine.setTransition(0, 0, 0, {
        shiftX: 0, rotY: 0, scale: isMob ? 0.96 : 1.0, fade: skyVis, heroBg: skyVis
      });
      return;
    }

    if (!runwayEl) {
      engine.setTransition(0, 0, 0, { shiftX: 0, fade: 1, scale: 1, heroBg: 1 });
      return;
    }

    var rRect = runwayEl.getBoundingClientRect();
    var span = Math.max(1, runwayEl.offsetHeight - vh);
    var heroOutP = clamp01(sy / Math.max(1, vh * 0.92));
    var runP = clamp01(-rRect.top / span);

    // Phase 1: Jeddah Waterfront Hero -> Morph smoothly into Act 0 3D Drone Formation
    if (rRect.top > 0) {
      runwayInView = heroOutP > 0.6;
      var dirShift = isMob ? 0 : (isAr() ? -0.52 : 0.52);
      var jeddahAlpha = Math.pow(Math.max(0, 1 - heroOutP * 1.15), 1.35);
      engine.setTransition(0, acts[0].shapeIdx, heroOutP, {
        shiftX: dirShift * heroOutP,
        rotY: heroOutP * 0.35,
        scale: 1.0 - 0.1 * heroOutP,
        fade: 1.0,
        heroBg: jeddahAlpha
      });
      if (activeActIdx !== 0) {
        activeActIdx = 0;
        applyActContent(0);
      }
      if (reelWrapEl) reelWrapEl.classList.remove('is-live');
      segEls.forEach(function (s) { s.style.setProperty('--v', '0'); });
      return;
    }

    // Phase 3: Past runway -> Clean 0% opacity on WebGL2 over pure #000 band
    if (rRect.bottom < vh) {
      runwayInView = rRect.bottom > 100;
      var exitFade = clamp01(rRect.bottom / Math.max(1, vh * 0.7));
      var lastShape = acts[acts.length - 1].shapeIdx;
      var dirEnd = isMob ? 0 : (isAr() ? -0.52 : 0.52);
      engine.setTransition(lastShape, lastShape, 0, {
        shiftX: dirEnd, rotY: 0.35, scale: 0.9, fade: exitFade, heroBg: 0
      });
      segEls.forEach(function (s) { s.style.setProperty('--v', '1'); });
      return;
    }

    // Phase 2: CLEAN ALTERNATION — 100% Crisp 4K Cinema OR 100% Luminous 3D Drone Vortex Morph (NEVER overlapping!)
    runwayInView = true;
    var scaled = runP * acts.length;
    var actIdx = Math.min(acts.length - 1, Math.floor(scaled));
    var localP = scaled - actIdx;
    activeLocalP = localP;

    if (actIdx !== activeActIdx) {
      activeActIdx = actIdx;
      applyActContent(actIdx);
    }

    segEls.forEach(function (s, i) {
      var fill = i < actIdx ? 1 : (i === actIdx ? clamp01(localP) : 0);
      s.style.setProperty('--v', fill.toFixed(3));
    });

    var nextIdx = Math.min(acts.length - 1, actIdx + 1);
    var morphT = actIdx < acts.length - 1 ? clamp01((localP - 0.72) / 0.28) : 0;
    var dirShiftX = isMob ? 0 : (isAr() ? -0.52 : 0.52);

    // During localP 0.20..0.72: 4K Reel is 100% crisp, Drone Particles cleanly fade OUT to 0.0 (zero messy double-exposure!)
    // During localP 0.72..1.00 (and 0.00..0.20): 4K Reel dissolves OUT, 3D Drone Vortex bursts to 100% brilliance!
    var showReel = localP > 0.20 && localP < 0.72;
    if (reelWrapEl) reelWrapEl.classList.toggle('is-live', showReel);

    var pFade = showReel ? 0.0 : 1.0;
    engine.setTransition(acts[actIdx].shapeIdx, acts[nextIdx].shapeIdx, morphT, {
      shiftX: dirShiftX,
      rotY: 0.25 + localP * 0.45,
      scale: isMob ? 0.76 : 0.88,
      fade: pFade,
      heroBg: 0
    });
  }

  var scrollRaf = 0;
  var scrollVel = 0;
  var lastScrollY = window.scrollY || 0;
  function onScroll() {
    var curY = window.scrollY || 0;
    scrollVel = Math.max(-28, Math.min(28, (curY - lastScrollY) * 0.35));
    lastScrollY = curY;
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(function () {
        scrollRaf = 0;
        updateMorphOnScroll();
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  applyActContent(0);
  updateMorphOnScroll();

  /* ------------------------------------------------------------------------
     3. VELVET-SMOOTH FULL-BLEED 4K CINEMA STRIPS (100% CRISP, ZERO MUD!)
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
        '<div class="st-pack-row" style="--spec-c:' + st.color + ';">' +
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
          c.x -= (c.speed + scrollVel * 1.4 * dir) * dt;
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
     4. SCROLL-TRIGGERED .st-dia LIGHT SWEEPS + FAQ ACCORDION + LANG SYNC
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add('is-lit');
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.st-dia').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.st-dia').forEach(function (el) { el.classList.add('is-lit'); });
  }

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
    applyActContent(Math.max(0, activeActIdx));
    renderFilmstrips();
    updateMorphOnScroll();
  };
})();
