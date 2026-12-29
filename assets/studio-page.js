/* ==========================================================================
   BAHAA JAHA — 9.5+ CONTINUOUS CINEMA MOTION CONTROLLER (v2026_tbp46)
   - Continuous Scroll Crystallization (3D Drone Vortex <-> Crisp 4K Cinema)
   - Smooth Ken Burns Drift + Optical Cross-Dissolve between 4K plates
   - Lerped Velvet Frame Scrubbing on MAVNA 4K Walkthrough
   - Hero Depth Parallax + Self-Drawing Hairline Steps + Top Scroll Hairline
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
    var t = clamp01((x - a) / Math.max(0.0001, b - a));
    return t * t * (3 - 2 * t);
  }

  // Inject ultra-quiet 2px scroll progress hairline at very top edge
  var barWrap = document.createElement('div');
  barWrap.className = 'st-scroll-bar';
  barWrap.setAttribute('aria-hidden', 'true');
  var barFill = document.createElement('i');
  barWrap.appendChild(barFill);
  document.body.appendChild(barWrap);

  function buildMavnaFrames() {
    var out = [];
    for (var i = 0; i < 300; i += 5) {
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
      shapes: ['hero', 'villa', 'brandbox', 'mascot', 'aiportal'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#e8b84a',
          dockEn: '01 Villa',
          dockAr: '01 الفيلا',
          kickerEn: '01 · SPACE & ARCHITECTURE',
          kickerAr: '01 · المكان والعمارة',
          titleEn: 'Buildings that sell before excavation.',
          titleAr: 'عمارة ترفع قيمة المتر قبل تحفر الأرض.',
          bodyEn: 'Watch the villa explode into architectural layers — roof, limestone facade, bronze louvers & pool — built in 4K and printed in 3D.',
          bodyAr: 'شاهد الفيلا تتفكك لطبقاتها المعمارية — السقف، الترافرتين، المشربية، والمسبح — تُسلّم بدقة 4K ومجسّم 3D مطبوع.',
          href: '../developers/',
          linkEn: 'Explore Space Track →',
          linkAr: 'ادخل مسار المكان ←',
          reelType: 'mavna',
          frames: MAVNA_FRAMES,
          projectId: 'arch-athar'
        },
        {
          shapeIdx: 2,
          accent: '#ff4f1a',
          dockEn: '02 Brand Box',
          dockAr: '02 الهوية',
          kickerEn: '02 · IDENTITY & PRINT',
          kickerAr: '02 · الهوية البصرية والتغليف',
          titleEn: 'Identities that justify your price.',
          titleAr: 'هويات تبرّر سعرك قبل تتكلم.',
          bodyEn: 'The architecture dissolves into FORMA’s obsidian presentation box & flying Signal-Orange die-cut cards.',
          bodyAr: 'تتحول العمارة لصندوق فورما المطفي وبطاقاته ذات الحافة البرتقالية البارزة — هويات تفرض هيبتها من أول لمسة.',
          href: '../brands/',
          linkEn: 'Explore Identity Track →',
          linkAr: 'ادخل مسار الهوية ←',
          reelType: 'brandreel',
          frames: BRAND_FRAMES,
          projectId: 'brand-forma'
        },
        {
          shapeIdx: 3,
          accent: '#b8f24a',
          dockEn: '03 Mascot',
          dockAr: '03 الشخصية',
          kickerEn: '03 · 3D MASCOTS & CULTURE',
          kickerAr: '03 · الشخصيات والعوالم الجريئة',
          titleEn: 'Worlds built to own stages & feeds.',
          titleAr: 'شخصيات 3D وعوالم تخطف المسرح والسوشل.',
          bodyEn: 'The packaging bursts into PHVSE’s 3D pixel BIT character, neon headphones & spinning vinyl grooves.',
          bodyAr: 'ينفجر الصندوق إلى شخصية BIT الثلاثية الأبعاد مع سماعات النيون والفينيل الدوّار على شبكة هندسية واحدة.',
          href: '../brands/',
          linkEn: 'See Brand Worlds →',
          linkAr: 'شاهد عوالم الهويات ←',
          reelType: 'sequence',
          frames: ['assets/works/p02-phvse/cover.webp', 'assets/works/p02-phvse/g_01.webp', 'assets/works/p02-phvse/g_07.webp', 'assets/works/p02-phvse/g_14.webp'],
          projectId: 'brand-phvse'
        },
        {
          shapeIdx: 4,
          accent: '#00e1b3',
          dockEn: '04 AI Portal',
          dockAr: '04 الأنظمة',
          kickerEn: '04 · AI PRODUCTION SYSTEMS',
          kickerAr: '04 · الأنظمة الذكية ووكلاء AI',
          titleEn: 'Weeks of work. Shipped in days.',
          titleAr: 'شغل شهور. يُسلّم في أيام.',
          bodyEn: 'Re-wires mid-air into MAKE+ODD’s luminous portal, RELAY’s interlocking bars & orbiting autonomous AI agents.',
          bodyAr: 'تُعاد صياغتها بالهواء لبوابة ميك أود وشريطي ريلاي المتداخلين ومدارات الوكلاء الذكيين — لتسريع شغلك ٣ أضعاف.',
          href: '../partners/',
          linkEn: 'Explore AI Systems →',
          linkAr: 'ادخل الأنظمة الذكية ←',
          reelType: 'sequence',
          frames: ['assets/works/p10-relay-sys/cover.webp', 'assets/works/p09-makeodd/g_27.webp', 'assets/works/p10-relay-sys/g_03.webp', 'assets/works/p10-relay-sys/g_06.webp'],
          projectId: 'sys-relay'
        }
      ],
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
      heroAccent: [0.96, 0.80, 0.50],
      shapes: ['hero', 'villa', 'roshan', 'lantern'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#e8b84a',
          dockEn: '01 Villa',
          dockAr: '01 الفيلا',
          kickerEn: '01 · COURTYARD VILLAS',
          kickerAr: '01 · فلل الفناء الخاصة',
          titleEn: 'Privacy outside. Sunlight within.',
          titleAr: 'خصوصية من الشارع. وضوء في قلب البيت.',
          bodyEn: 'Warm travertine massing, recessed thresholds, and a double-height majlis walked through in 4K before excavation begins.',
          bodyAr: 'ترافرتين دافئ، مدخل غائر، ومجلس مزدوج الارتفاع تمشي بداخله بدقة 4K قبل تبدأ أعمال الحفر.',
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
          dockEn: '02 Roshan',
          dockAr: '02 الروشان',
          kickerEn: '02 · CONTEMPORARY HIJAZI',
          kickerAr: '02 · واجهات حجازية معاصرة',
          titleEn: 'Living roshan craft built for Jeddah.',
          titleAr: 'رواشين ساج متحركة بروح جدة.',
          bodyEn: 'Pale limestone proportions paired with folding teak louvers and shaded balconies tuned to coastal sun and privacy.',
          bodyAr: 'حجر جيري فاتح مع درفات ساج قابلة للطي وشرفات مظلّلة مصمّمة لشمس الساحل والخصوصية السعودية.',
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
          dockEn: '03 Lantern HQ',
          dockAr: '03 الفانوس',
          kickerEn: '03 · BLUE-HOUR LANDMARKS',
          kickerAr: '03 · الإضاءة الليلية ومقرات الأعمال',
          titleEn: 'A lantern whose rhythm reads from afar.',
          titleAr: 'فانوس معماري يُقرأ إيقاعه من بعيد.',
          bodyEn: 'Calibrated 2700K evening grazing, stone-and-walnut executive lobbies, and a printed 3D scale model ready for investors.',
          bodyAr: 'إضاءة معمارية مسائية 2700K، مكاتب تنفيذية، ومجسّم 3D مطبوع جاهز لعرضه على المستثمرين والمشترين.',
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
      heroAccent: [1.0, 0.34, 0.14],
      shapes: ['hero', 'brandbox', 'mascot', 'aiportal'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#ff4f1a',
          dockEn: '01 Brand Box',
          dockAr: '01 الصندوق',
          kickerEn: '01 · WORDMARKS & PRINT',
          kickerAr: '01 · الشعارات والمطبوعات',
          titleEn: 'Show. Never claim.',
          titleAr: 'اختلافك، له حضور يُحس قبل يُقرأ.',
          bodyEn: 'Precision vector wordmarks, painted-edge stationery, and tactile boxes crafted so buyers feel your premium at first touch.',
          bodyAr: 'شعارات مرسومة بدقة هندسية وحواف مطبوعة بارزة وصناديق تسليم تخلي عميلك يحس بفخامة علامتك من أول لمسة.',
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
          dockEn: '02 BIT Mascot',
          dockAr: '02 الشخصية',
          kickerEn: '02 · MASCOTS & STAGE WORLDS',
          kickerAr: '02 · الشخصيات وعوالم المسارح',
          titleEn: 'Built to own stages and feeds.',
          titleAr: 'هويات جريئة تخطف المسارح والسوشل.',
          bodyEn: 'One 12×13 geometric grid powering characters, vinyl packaging, acoustic hardware, and live concert LED stages.',
          bodyAr: 'شبكة هندسية واحدة تحكم الشخصية والأسطوانات والتغليف وشاشات الحفلات لتبني مجتمعاً حقيقياً حول علامتك.',
          href: '../book/?track=brand',
          linkEn: 'Build a Brand World →',
          linkAr: 'ابنِ عالم علامتك ←',
          reelType: 'sequence',
          frames: ['assets/works/p02-phvse/cover.webp', 'assets/works/p02-phvse/g_01.webp', 'assets/works/p02-phvse/g_07.webp', 'assets/works/p02-phvse/g_14.webp'],
          projectId: 'brand-phvse'
        },
        {
          shapeIdx: 3,
          accent: '#00e1b3',
          dockEn: '03 Signal',
          dockAr: '03 الإشارة',
          kickerEn: '03 · BILINGUAL SYSTEMS',
          kickerAr: '03 · أنظمة عربية وإنجليزية',
          titleEn: 'One colour. One clear signal.',
          titleAr: 'لون واحد، لمعنى واحد لا يُخطئ.',
          bodyEn: 'Sharp Arabic & Latin poster systems, wayfinding signage, and practical brand books built to scale without dilution.',
          bodyAr: 'بوسترات عربية وإنجليزية حادة، لافتات مكاتب، ودليل هوية عملي يضمن ثبات علامتك مهما توسّعت.',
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
      heroAccent: [0.0, 0.90, 0.72],
      shapes: ['hero', 'aiportal', 'brandbox', 'villa'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#00e1b3',
          dockEn: '01 AI Portal',
          dockAr: '01 البوابة',
          kickerEn: '01 · AI WORKFLOWS',
          kickerAr: '01 · وكلاء الذكاء الصناعي',
          titleEn: 'The system prepares. You decide.',
          titleAr: 'النظام يجهّز الشغل. وفريقك يقرّر.',
          bodyEn: 'Structured brief intake, parallel AI agents drafting & QA-checking outputs, and instant mobile Turquoise approvals.',
          bodyAr: 'بريف منظّم من أول رسالة، وكلاء يعملون بالتوازي لتجهيز المسودات، واعتماد فوري من جوالك بدون فوضى.',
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
          dockEn: '02 Arabic OS',
          dockAr: '02 المنصّة',
          kickerEn: '02 · NATIVE ARABIC PLATFORMS',
          kickerAr: '02 · منصّات وتطبيقات عربية',
          titleEn: 'Native software craft in Arabic.',
          titleAr: 'واجهات عربية بمستوى التطبيقات العالمية.',
          bodyEn: 'Calm dark & light RTL workspaces uniting studio operations, 2D-to-3D architectural tools, and live client reviews.',
          bodyAr: 'مساحات عمل عربية داكنة وفاتحة تجمع إدارة المشاريع والمراجعة المباشرة وأدوات الـ 3D بسلاسة فائقة.',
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
          dockEn: '03 WebGL',
          dockAr: '03 الويب',
          kickerEn: '03 · INTERACTIVE WEB & CRM',
          kickerAr: '03 · مواقع تفاعلية ومسارات CRM',
          titleEn: 'Websites engineered to close.',
          titleAr: 'مواقع تفاعلية مصمّمة لتقفيل الصفقات.',
          bodyEn: 'Fast mobile-first sites with live WebGL motion, segmented buyer landing pages, and instant WhatsApp & call booking.',
          bodyAr: 'مواقع سريعة الجوال أولاً بلمسة WebGL حية وصفحات هبوط مخصصة لكل شريحة عملاء وحجز مباشر عبر واتساب.',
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
     2. CONTINUOUS SCROLL CRYSTALLIZATION + KEN BURNS CROSS-DISSOLVE ENGINE
     ------------------------------------------------------------------------ */
  var heroTopEl = document.querySelector('.st-hero-top');
  var heroBotEl = document.querySelector('.st-hero-bottom');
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
  var targetLocalP = 0;
  var smoothLocalP = 0;

  // One-Click Continuous Showreel Player ("Play Full Morph" -> Villa -> Explode -> 2s 4K Flash -> Box -> Mascot -> AI!)
  var dockEl = document.createElement('div');
  dockEl.className = 'st-morph-dock';
  dockEl.id = 'st-morph-dock';
  var morphSticky = runwayEl ? runwayEl.querySelector('.st-morph-sticky') : null;
  if (morphSticky) morphSticky.appendChild(dockEl);

  var playMode = false;
  var playProgress = 0; // 0..1 across all acts continuously
  var playLastTs = 0;
  var jumpAnim = null;

  function renderDock() {
    if (!dockEl) return;
    var ar = isAr();
    var playLbl = playMode
      ? (ar ? '■ إيقاف العرض' : '■ Pause Morph')
      : (ar ? '▶ شغّل التحوّل الكامل' : '▶ Play Full Morph');
    var btns = acts.map(function (a, i) {
      var lbl = ar ? (a.dockAr || ('0' + (i + 1))) : (a.dockEn || ('0' + (i + 1)));
      var actCls = i === Math.max(0, activeActIdx) ? ' is-active' : '';
      return '<button type="button" class="st-dock-btn' + actCls + '" data-dock-idx="' + i + '">' + lbl + '</button>';
    }).join('');
    dockEl.innerHTML = '<button type="button" class="st-dock-play" data-dock-play>' + playLbl + '</button>' + btns;
  }

  function applyShowcaseProgress(runP) {
    if (!engine) return;
    var vw = window.innerWidth || 1440;
    var isMob = vw < 900;
    runP = clamp01(runP);
    var scaled = runP * acts.length;
    var actIdx = Math.min(acts.length - 1, Math.floor(scaled));
    var localP = scaled - actIdx;
    targetLocalP = localP;

    if (actIdx !== activeActIdx) {
      activeActIdx = actIdx;
      applyActContent(actIdx);
      renderDock();
    }

    segEls.forEach(function (s, i) {
      var fill = i < actIdx ? 1 : (i === actIdx ? clamp01(localP) : 0);
      s.style.setProperty('--v', fill.toFixed(3));
    });

    var isLast = actIdx === acts.length - 1;
    var nextIdx = Math.min(acts.length - 1, actIdx + 1);

    // 82% GIANT 3D EXPLODING DRONE SCULPTURE / 18% BRIEF 2-SECOND REAL 4K PROOF FLASH!
    // 0.00..0.24 -> Giant 3D Sculpture Assembles & Orbits Center-Stage (100% Drones, explode = 0)
    // 0.24..0.46 -> 3D EXPLODED-VIEW FLEX (layers separate in 3D space!)
    // 0.46..0.62 -> BRIEF 2s REAL 4K PROOF FLASH in center -> IMMEDIATELY shatters back into drones!
    // 0.62..1.00 -> FULL 3D HELICAL VORTEX TRANSFORMATION into Next Giant Sculpture!
    var explodeAmt = smoothstep(0.20, 0.42, localP) * (1.0 - smoothstep(0.68, 0.86, localP));
    var flashIn = smoothstep(0.43, 0.50, localP);
    var flashOut = 1.0 - smoothstep(0.56, 0.64, localP);
    var reelVis = flashIn * flashOut;
    // Drones stay visible & glowing around the brief 4K flash, then blaze to 100% on shatter & vortex!
    var droneVis = 1.0 - reelVis * 0.68;

    var morphT = isLast ? 0 : smoothstep(0.64, 0.98, localP);

    if (reelWrapEl) {
      var rScale = 0.82 + flashIn * 0.18 + (1 - flashOut) * 0.14;
      var rBlur = (1 - reelVis) * 14;
      reelWrapEl.style.opacity = reelVis.toFixed(3);
      reelWrapEl.style.transform = 'translate(-50%, -48%) scale(' + rScale.toFixed(4) + ')';
      reelWrapEl.style.filter = rBlur > 0.2 ? ('blur(' + rBlur.toFixed(1) + 'px)') : 'none';
      reelWrapEl.style.pointerEvents = reelVis > 0.45 ? 'auto' : 'none';
    }

    if (actCopyEl) {
      var copyIn = smoothstep(0.0, 0.12, localP);
      var copyOut = isLast ? 1.0 : (1.0 - smoothstep(0.86, 0.99, localP));
      var cVis = copyIn * copyOut;
      var cY = (1 - copyIn) * 18 - (1 - copyOut) * 18;
      actCopyEl.style.opacity = cVis.toFixed(3);
      actCopyEl.style.transform = 'translate3d(0,' + cY.toFixed(1) + 'px,0)';
      actCopyEl.style.filter = cVis < 0.95 ? ('blur(' + ((1 - cVis) * 5).toFixed(1) + 'px)') : 'none';
    }

    // MONUMENTAL 3D SCULPTURE (slight 10% desktop offset away from caption for 100% crisp text contrast!)
    var deskShift = isMob ? 0 : (isAr() ? -0.18 : 0.18);
    engine.setTransition(acts[actIdx].shapeIdx, acts[nextIdx].shapeIdx, morphT, {
      shiftX: deskShift,
      rotY: 0.30 + localP * 1.15,
      scale: isMob ? 0.96 : 1.18,
      fade: droneVis,
      explode: explodeAmt,
      heroBg: 0
    });
  }

  dockEl.addEventListener('click', function (ev) {
    var pBtn = ev.target.closest('[data-dock-play]');
    if (pBtn) {
      playMode = !playMode;
      jumpAnim = null;
      if (playMode) {
        playLastTs = performance.now();
        if (playProgress > 0.95) playProgress = 0.02;
      }
      renderDock();
      return;
    }
    var idxBtn = ev.target.closest('[data-dock-idx]');
    if (idxBtn) {
      var targetIdx = parseInt(idxBtn.getAttribute('data-dock-idx'), 10) || 0;
      playMode = false;
      var targetP = (targetIdx + 0.34) / acts.length; // Lands cleanly on Exploded-View showcase!
      jumpAnim = { from: playProgress, to: targetP, t0: performance.now(), dur: 1150 };
      renderDock();
    }
  });

  function tickAutoMorph(now) {
    if (playMode) {
      var dt = Math.min(0.05, (now - playLastTs) * 0.001);
      playLastTs = now;
      playProgress = (playProgress + dt / (acts.length * 3.8)) % 1;
      applyShowcaseProgress(playProgress);
    } else if (jumpAnim) {
      var u = clamp01((now - jumpAnim.t0) / jumpAnim.dur);
      var e = u * u * (3 - 2 * u);
      playProgress = jumpAnim.from + (jumpAnim.to - jumpAnim.from) * e;
      applyShowcaseProgress(playProgress);
      if (u >= 1) jumpAnim = null;
    }
    requestAnimationFrame(tickAutoMorph);
  }
  requestAnimationFrame(tickAutoMorph);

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
    for (var k = 0; k < Math.min(10, a.frames.length); k++) getImg(a.frames[k]);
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
        var target = top + ((idx + 0.44) / acts.length) * span;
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

  // Helper: cover-draw an image with subtle Ken Burns zoom & alpha!
  function drawCover(ctx, im, pw, ph, zoom, alpha) {
    if (!im || !im.complete || !im.naturalWidth) return;
    var baseScale = Math.max(pw / im.naturalWidth, ph / im.naturalHeight);
    var sc = baseScale * (zoom || 1);
    var dw = im.naturalWidth * sc;
    var dh = im.naturalHeight * sc;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(im, (pw - dw) * 0.5, (ph - dh) * 0.5, dw, dh);
    ctx.restore();
  }

  var reelCtx = reelCanvasEl ? reelCanvasEl.getContext('2d') : null;
  var runwayInView = true;

  function renderLiveReel(now) {
    // Velvet lerp on scroll progress for buttery MAVNA frame scrubbing!
    smoothLocalP += (targetLocalP - smoothLocalP) * 0.14;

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

      if (a.reelType === 'mavna') {
        // Lerped smooth walkthrough frame + gentle crossfade to next frame for liquid 60fps flow!
        var p = clamp01((smoothLocalP - 0.10) / 0.68);
        var exact = (((p * 0.84 + ((t * 0.045) % 0.16)) % 1) * (a.frames.length - 1));
        var i0 = Math.floor(exact);
        var i1 = Math.min(a.frames.length - 1, i0 + 1);
        var frac = exact - i0;
        drawCover(reelCtx, getImg(a.frames[i0]), pw, ph, 1.02, 1);
        if (frac > 0.02) drawCover(reelCtx, getImg(a.frames[i1]), pw, ph, 1.02, frac);
      } else if (a.reelType === 'brandreel') {
        // High-craft rhythmic brand showreel with ultra-fast optical crossfade
        var exactB = (t * 4.8) % a.frames.length;
        var b0 = Math.floor(exactB);
        var b1 = (b0 + 1) % a.frames.length;
        var bf = smoothstep(0.65, 1.0, exactB - b0);
        drawCover(reelCtx, getImg(a.frames[b0]), pw, ph, 1.0 + (exactB - b0) * 0.03, 1);
        if (bf > 0.01) drawCover(reelCtx, getImg(a.frames[b1]), pw, ph, 1.0, bf);
      } else {
        // Editorial Ken Burns slow zoom (1.00 -> 1.07) + silky 550ms cross-dissolve between 4K plates!
        var dur = 2.6;
        var pos = (t / dur) % a.frames.length;
        var s0 = Math.floor(pos);
        var s1 = (s0 + 1) % a.frames.length;
        var local = pos - s0; // 0..1 inside this plate
        var zoom0 = 1.0 + local * 0.065;
        var blend = smoothstep(0.76, 1.0, local);
        drawCover(reelCtx, getImg(a.frames[s0]), pw, ph, zoom0, 1);
        if (blend > 0.005) {
          drawCover(reelCtx, getImg(a.frames[s1]), pw, ph, 1.0 + (1 - blend) * 0.015, blend);
        }
      }
    }
    requestAnimationFrame(renderLiveReel);
  }
  requestAnimationFrame(renderLiveReel);

  function updateMorphOnScroll() {
    var vh = window.innerHeight || 900;
    var vw = window.innerWidth || 1440;
    var isMob = vw < 900;
    var sy = window.scrollY || 0;
    var docSpan = Math.max(1, document.documentElement.scrollHeight - vh);
    barFill.style.setProperty('--p', clamp01(sy / docSpan).toFixed(4));

    // Hero depth parallax on scroll out
    var heroP = clamp01(sy / Math.max(1, vh * 0.78));
    if (heroTopEl) {
      heroTopEl.style.transform = 'translate3d(0,' + (-heroP * 44).toFixed(1) + 'px,0)';
      heroTopEl.style.opacity = String(Math.max(0, 1 - heroP * 1.45).toFixed(3));
    }
    if (heroBotEl) {
      heroBotEl.style.transform = 'translate3d(0,' + (heroP * 26).toFixed(1) + 'px,0)';
      heroBotEl.style.opacity = String(Math.max(0, 1 - heroP * 1.6).toFixed(3));
    }

    if (!engine) return;

    // Closing Transparent Jeddah Sky Window (#st-finale)
    var finRect = finaleEl ? finaleEl.getBoundingClientRect() : null;
    var inFinale = finRect && finRect.top < vh * 0.94 && finRect.bottom > vh * 0.06;
    if (inFinale) {
      runwayInView = false;
      var enterP = smoothstep(vh * 0.94, vh * 0.14, finRect.top);
      var leaveP = smoothstep(0, vh * 0.42, finRect.bottom);
      var skyVis = Math.min(enterP, leaveP);
      engine.setTransition(0, 0, 0, {
        shiftX: 0,
        rotY: 0,
        scale: (isMob ? 0.92 : 0.95) + skyVis * 0.05,
        fade: skyVis,
        heroBg: skyVis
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

    // Phase 1: Jeddah Waterfront Hero -> Lifts off & swirls right into GIANT Center-Stage Act 0 Sculpture!
    if (rRect.top > 0) {
      playMode = false;
      jumpAnim = null;
      runwayInView = heroOutP > 0.55;
      var jeddahAlpha = Math.pow(Math.max(0, 1 - heroOutP * 1.18), 1.35);
      engine.setTransition(0, acts[0].shapeIdx, heroOutP, {
        shiftX: 0,
        rotY: heroOutP * 0.45,
        scale: (isMob ? 0.96 : 1.0) + heroOutP * (isMob ? 0.0 : 0.18),
        fade: 1.0,
        explode: 0,
        heroBg: jeddahAlpha
      });
      if (activeActIdx !== 0) {
        activeActIdx = 0;
        applyActContent(0);
        renderDock();
      }
      if (reelWrapEl) {
        reelWrapEl.style.opacity = '0';
        reelWrapEl.style.transform = 'translate(-50%, -48%) scale(0.84)';
        reelWrapEl.style.filter = 'blur(12px)';
      }
      if (actCopyEl) {
        var cIn = smoothstep(0.45, 0.95, heroOutP);
        actCopyEl.style.opacity = cIn.toFixed(3);
        actCopyEl.style.transform = 'translate3d(0,' + ((1 - cIn) * 24).toFixed(1) + 'px,0)';
      }
      segEls.forEach(function (s) { s.style.setProperty('--v', '0'); });
      return;
    }

    // Phase 3: Past runway -> Clean 0% opacity over solid #000 band
    if (rRect.bottom < vh) {
      playMode = false;
      jumpAnim = null;
      runwayInView = rRect.bottom > 100;
      var exitFade = smoothstep(0, vh * 0.65, rRect.bottom);
      var lastShape = acts[acts.length - 1].shapeIdx;
      engine.setTransition(lastShape, lastShape, 0, {
        shiftX: 0, rotY: 0.45, scale: isMob ? 0.96 : 1.18, fade: exitFade, explode: 0, heroBg: 0
      });
      segEls.forEach(function (s) { s.style.setProperty('--v', '1'); });
      return;
    }

    // Phase 2: GIANT 3D EXPLODING DRONE SCULPTURES + BRIEF 2s 4K PROOF FLASH!
    runwayInView = true;
    if (!playMode && !jumpAnim) {
      playProgress = runP;
      applyShowcaseProgress(runP);
    }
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
  renderDock();
  updateMorphOnScroll();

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

  /* ------------------------------------------------------------------------
     4. INTERSECTION OBSERVER (.st-dia LIGHT SWEEPS · .st-reveal · .st-step)
     ------------------------------------------------------------------------ */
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
     5. FAQ ACCORDION + LANG SYNC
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
    applyActContent(Math.max(0, activeActIdx));
    renderDock();
    renderFilmstrips();
    updateMorphOnScroll();
  };
})();
