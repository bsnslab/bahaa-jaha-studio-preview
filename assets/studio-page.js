/* ==========================================================================
   BAHAA JAHA — 100% KINETIC DRONE-LIGHT CONTROLLER (2026)
   Zero static portfolio grids:
   1. Jeddah Waterfront Hero + Closing Transparent Sky Window (re-emerges at finale!)
   2. Scroll-Driven 3D WebGL2 Vortex Morph + Live Typing Prompt + Frameless Motion Reels
      (60-frame MAVNA walkthrough · 35-cut Brand Showreel · Live Timeline & Dot Waveform)
   3. Full-Bleed Infinitely Drifting Cinematic Filmstrips (scroll-accelerated!)
   4. Live 3,200-Orb RGB Drone-Light Particle Matrix Stage (every project in live LEDs!)
      + Hardware Pad Board + "Play All" Auto-Morph Tour + Subtle Web Audio Synth
   5. Staggered Animated Workflow (Live Progress · Typing Terminal · Autoplaying Reel)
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

  /* ------------------------------------------------------------------------
     DOT-MATRIX SVG DIGITS FOR CIRCULATING-BEAM PLACAR COUNTER
     ------------------------------------------------------------------------ */
  var DOT_MAP = {
    '0': ['0110','1001','1001','1001','1001','1001','0110'],
    '1': ['0010','0110','0010','0010','0010','0010','0111'],
    '2': ['0110','1001','0001','0010','0100','1000','1111'],
    '3': ['1110','0001','0001','0110','0001','0001','1110'],
    '4': ['1001','1001','1001','1111','0001','0001','0001'],
    '5': ['1111','1000','1110','0001','0001','1001','0110'],
    '6': ['0110','1000','1110','1001','1001','1001','0110'],
    '7': ['1111','0001','0010','0100','0100','0100','0100'],
    '8': ['0110','1001','1001','0110','1001','1001','0110'],
    '9': ['0110','1001','1001','0111','0001','0010','1100']
  };

  function renderDotDigits(str) {
    return String(str).split('').map(function (ch) {
      var grid = DOT_MAP[ch] || DOT_MAP['0'];
      var circles = [];
      for (var r = 0; r < 7; r++) {
        for (var c = 0; c < 4; c++) {
          if (grid[r][c] === '1') {
            circles.push('<circle cx="' + (c * 5 + 3) + '" cy="' + (r * 5 + 3) + '" r="1.8" fill="#ffffff"/>');
          }
        }
      }
      return '<svg viewBox="0 0 22 36" aria-hidden="true">' + circles.join('') + '</svg>';
    }).join('');
  }

  document.querySelectorAll('[data-dot-digits]').forEach(function (el) {
    el.innerHTML = renderDotDigits(el.getAttribute('data-dot-digits') || '10');
  });

  /* ------------------------------------------------------------------------
     PAGE CONFIGURATIONS (HERO · MORPH ACTS WITH LIVE REELS · FILMSTRIPS · MATRIX)
     ------------------------------------------------------------------------ */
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
      shapes: ['hero', 'villa', 'brandbox', 'mascot', 'aiportal'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#e8b84a',
          kickerEn: '01 · SPACE & ARCHITECTURE',
          kickerAr: '01 · المكان والعمارة',
          titleEn: 'Architecture that sells before breaking ground.',
          titleAr: 'عمارة ترفع قيمة المشروع قبل تحفر الأرض.',
          bodyEn: 'Private villas, Saudi facades, and sunlit interiors — conceived as one world, walked through in 4K, and delivered with a scale 3D model.',
          bodyAr: 'فلل خاصة، واجهات سعودية، ومجالس — تُصمّم كعالم واحد وتُستعرض بجولة 4K حتى آخر مخطط ومجسّم 3D.',
          promptEn: 'Walk me from the sunlit courtyard pool straight into the private desert villa',
          promptAr: 'خذني بجولة من فناء المسبح المشمس مباشرة إلى داخل الفيلا والمجلس',
          reelType: 'mavna',
          frames: MAVNA_FRAMES,
          projectId: 'arch-athar',
          capEn: 'MAVNA 4K Walkthrough · Scroll-Synced Cinema',
          capAr: 'جولة فيلا مافنا 4K · متزامنة مع السكرول',
          teleEn: '300 FRAMES · 4K ARCHITECTURAL WALKTHROUGH',
          teleAr: '٣٠٠ إطار · جولة معمارية بدقة 4K',
          waveMode: 'timeline'
        },
        {
          shapeIdx: 2,
          accent: '#ff4f1a',
          kickerEn: '02 · BRAND IDENTITY & PRINT',
          kickerAr: '02 · الهوية البصرية والمطبوعات',
          titleEn: 'Show. Never claim.',
          titleAr: 'اختلافك، له حضور ملموس.',
          bodyEn: 'Custom wordmarks, disciplined palettes, bespoke typefaces, and tactile print editions built to justify your premium at first touch.',
          bodyAr: 'شعارات مرسومة بدقة، خطوط مخصصة، وحواف مطبوعة وتغليف يبرّر سعرك من أول لمسة.',
          promptEn: 'Cut a fast kinetic brand reel uniting FORMA, MAVNA, PHVSE & RELAY',
          promptAr: 'اعرض لقطات سريعة للهويات المعتمدة فورما ومافنا وفيز وريلاي في مشهد واحد',
          reelType: 'brandreel',
          frames: BRAND_FRAMES,
          projectId: 'brand-forma',
          capEn: '35-Cut Identity Showreel · Approved Brands',
          capAr: 'عرض ٣٥ لقطة · الهويات البصرية المعتمدة',
          teleEn: '35 KINETIC CUTS · ALL APPROVED VECTOR MASTERS',
          teleAr: '٣٥ لقطة حركية · جميع الشعارات المعتمدة',
          waveMode: 'cuts'
        },
        {
          shapeIdx: 3,
          accent: '#b8f24a',
          kickerEn: '03 · MASCOTS & CULTURE WORLDS',
          kickerAr: '03 · الشخصيات والعوالم الجريئة',
          titleEn: 'Every move adds resolution.',
          titleAr: 'هويات جريئة وشخصيات 3D تخطف المسرح.',
          bodyEn: 'One 12×13 pixel grid powering mascots, stage LED visuals, vinyl sleeves, and studio hardware built to dominate culture feeds.',
          bodyAr: 'شبكة بكسل واحدة تحكم شخصية BIT وشاشات المسارح والأسطوانات ومعدات الاستوديو.',
          promptEn: 'Build a bold pixel music brand with a 3D mascot across stage LEDs & vinyl',
          promptAr: 'اصنع هوية موسيقية بشخصية بكسل BIT تمتد من شاشات المسرح إلى الفينيل',
          reelType: 'sequence',
          frames: ['assets/works/p02-phvse/cover.webp', 'assets/works/p02-phvse/g_01.webp', 'assets/works/p02-phvse/g_04.webp', 'assets/works/p02-phvse/g_07.webp', 'assets/works/p02-phvse/g_10.webp', 'assets/works/p02-phvse/g_14.webp'],
          projectId: 'brand-phvse',
          capEn: 'PHVSE · Stage LED & BIT Character World',
          capAr: 'هوية فيز · المسرح وعالم شخصية BIT',
          teleEn: 'LIVE STAGE PULSE · 12×13 PIXEL BIT CHARACTER GRID',
          teleAr: 'نبض المسرح الحي · شبكة شخصية BIT الهندسية',
          waveMode: 'equalizer'
        },
        {
          shapeIdx: 4,
          accent: '#00e1b3',
          kickerEn: '04 · AI PRODUCTION SYSTEMS',
          kickerAr: '04 · الأنظمة الذكية ووكلاء AI',
          titleEn: 'The system prepares. You decide.',
          titleAr: 'النظام يجهّز. وفريقك يقرّر.',
          bodyEn: 'Interactive web platforms and custom AI agent workflows built around your team — compressing months of scattered revisions into days.',
          bodyAr: 'مواقع تفاعلية ووكلاء ذكاء صناعي مبنيون على أدواتك — تختصر شهور المتابعة والتعديلات إلى أيام.',
          promptEn: 'Build an AI production OS from brief intake to instant mobile approval & 3D delivery',
          promptAr: 'ابنِ نظام إنتاج ذكي يمتد من البريف حتى الاعتماد من الجوال والتسليم 3D',
          reelType: 'sequence',
          frames: ['assets/works/p10-relay-sys/cover.webp', 'assets/works/p10-relay-sys/g_09.webp', 'assets/works/p10-relay-sys/g_07.webp', 'assets/works/p10-relay-sys/g_06.webp', 'assets/works/p10-relay-sys/g_08.webp', 'assets/works/p09-makeodd/g_27.webp'],
          projectId: 'sys-relay',
          capEn: 'RELAY OS & MAKE+ODD · Live AI Pipelines',
          capAr: 'نظام ريلاي وميك أود · أنظمة الإنتاج الذكية',
          teleEn: '4 AUTONOMOUS STAGES · 3× FASTER EXECUTION',
          teleAr: '٤ مراحل مؤتمتة · سرعة تنفيذ ٣ أضعاف',
          waveMode: 'timeline'
        }
      ],
      strips: [
        {
          id: 'space',
          color: '#e8b84a',
          nameEn: 'Space & Architecture',
          nameAr: 'المكان والعمارة',
          subEn: 'Private villas · Facades · Saudi interiors · 3D scale models',
          subAr: 'فلل خاصة · واجهات · تصميم داخلي · مجسّمات 3D',
          descEn: 'From limestone desert courtyards and folding Hijazi teak roshans to blue-hour corporate headquarters — conceived exterior-to-interior so your project commands top value before breaking ground.',
          descAr: 'من فلل الفناء الترافرتينية والرواشين الحجازية المعاصرة إلى مقرات الأعمال المضاءة وقت الغسق — نصمّم الخارج والداخل كعالم واحد يرفع سعر المتر قبل الحفر.',
          promptEn: '"Design a private villa & interior that sells off-plan on first sight"',
          promptAr: '«صمّم لي فيلا وواجهة وتصميم داخلي يرفع قيمة المشروع من أول نظرة»',
          href: '../developers/',
          linkEn: 'Enter Space Experience →',
          linkAr: 'ادخل تجربة مسار العمارة ←',
          speed: 34,
          frames: [
            { img: 'assets/works/p05-athar/cover.webp', pid: 'arch-athar', lblEn: 'ATHAR Villa', lblAr: 'فيلا أثر' },
            { img: 'assets/works/p05-athar/g_02.webp', pid: 'arch-athar', lblEn: 'ATHAR Majlis', lblAr: 'مجلس أثر' },
            { img: 'assets/works/p06-naseem/cover.webp', pid: 'arch-naseem', lblEn: 'NASEEM Pool', lblAr: 'فيلا نسيم' },
            { img: 'assets/works/p06-naseem/g_03.webp', pid: 'arch-naseem', lblEn: 'NASEEM Night', lblAr: 'نسيم ليلاً' },
            { img: 'assets/works/p07-riwaq/cover.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Roshan', lblAr: 'مشروع رواق' },
            { img: 'assets/works/p07-riwaq/g_02.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Lobby', lblAr: 'ردهة رواق' },
            { img: 'assets/works/p08-madar/cover.webp', pid: 'arch-madar', lblEn: 'MADAR HQ', lblAr: 'مقر مدار' },
            { img: 'assets/works/p08-madar/g_03.webp', pid: 'arch-madar', lblEn: 'MADAR Reception', lblAr: 'استقبال مدار' }
          ]
        },
        {
          id: 'brand',
          color: '#ff4f1a',
          nameEn: 'Brand Identity & Print',
          nameAr: 'الهوية البصرية والتغليف',
          subEn: 'Custom wordmarks · Bespoke typography · Tactile packaging · Mascots',
          subAr: 'شعارات مرسومة · خطوط مخصصة · تغليف ومطبوعات · شخصيات 3D',
          descEn: 'Approved visual systems with zero stock templates. Precision vector marks, painted-edge print editions, stage visuals, and practical brand books built to justify premium pricing immediately.',
          descAr: 'أنظمة هوية معتمدة بصفر قوالب جاهزة — شعارات فيكتور هندسية، حواف مطبوعة بارزة، شاشات مسارح، ودليل هوية عملي يبرّر سعرك من أول لمسة.',
          promptEn: '"Build a bold identity system that makes competitors disappear"',
          promptAr: '«ابنِ لي هوية بصرية جريئة تفرض حضور علامتي وتفصلها عن السوق»',
          href: '../brands/',
          linkEn: 'Enter Identity Experience →',
          linkAr: 'ادخل تجربة مسار الهوية ←',
          speed: -30,
          frames: [
            { img: 'assets/works/p04-forma/cover.webp', pid: 'brand-forma', lblEn: 'FORMA Print', lblAr: 'فورما' },
            { img: 'assets/works/p04-forma/g_13.webp', pid: 'brand-forma', lblEn: 'FORMA System', lblAr: 'نظام فورما' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA Brand', lblAr: 'هوية مافنا' },
            { img: 'assets/works/p01-mavna/g_01.webp', pid: 'brand-mavna', lblEn: 'MAVNA Box', lblAr: 'صندوق مافنا' },
            { img: 'assets/works/p02-phvse/cover.webp', pid: 'brand-phvse', lblEn: 'PHVSE Stage', lblAr: 'مسرح فيز' },
            { img: 'assets/works/p02-phvse/g_01.webp', pid: 'brand-phvse', lblEn: 'PHVSE BIT', lblAr: 'شخصية BIT' },
            { img: 'assets/works/p03-relay/cover.webp', pid: 'brand-relay', lblEn: 'RELAY Posters', lblAr: 'بوسترات ريلاي' },
            { img: 'assets/works/p03-relay/g_12.webp', pid: 'brand-relay', lblEn: 'RELAY Tape', lblAr: 'قرطاسية ريلاي' }
          ]
        },
        {
          id: 'ai',
          color: '#00e1b3',
          nameEn: 'AI & Digital Systems',
          nameAr: 'الأنظمة الذكية ووكلاء AI',
          subEn: 'WebGL flagship sites · Native Arabic platforms · AI production agents',
          subAr: 'مواقع WebGL تفاعلية · منصّات عربية · وكلاء ذكاء صناعي',
          descEn: 'We engineer living interactive websites and custom AI production pipelines tailored to your real business operations — turning scattered WhatsApp chats into structured briefs and 3× faster delivery.',
          descAr: 'نبرمج مواقع تفاعلية حية وأنظمة وكلاء ذكاء صناعي مخصصة لشغلك الفعلي — تحوّل فوضى المحادثات إلى خط إنتاج منظّم أسرع ٣ أضعاف.',
          promptEn: '"Automate our brief, production & client approval into one clean OS"',
          promptAr: '«أتمت البريف والإنتاج واعتماد العملاء في نظام واحد سريع وواضح»',
          href: '../partners/',
          linkEn: 'Enter AI Systems Experience →',
          linkAr: 'ادخل تجربة الأنظمة الذكية ←',
          speed: 38,
          frames: [
            { img: 'assets/works/p10-relay-sys/cover.webp', pid: 'sys-relay', lblEn: 'RELAY OS', lblAr: 'نظام ريلاي' },
            { img: 'assets/works/p10-relay-sys/g_03.webp', pid: 'sys-relay', lblEn: 'Multi-Device', lblAr: 'متعدد الأجهزة' },
            { img: 'assets/works/p09-makeodd/cover.webp', pid: 'sys-makeodd', lblEn: 'MAKE+ODD', lblAr: 'ميك أود' },
            { img: 'assets/works/p09-makeodd/g_27.webp', pid: 'sys-makeodd', lblEn: '3D Studio UI', lblAr: 'استوديو 3D' },
            { img: 'assets/works/p10-relay-sys/g_06.webp', pid: 'sys-relay', lblEn: 'Approval Gate', lblAr: 'بوابة الاعتماد' },
            { img: 'assets/works/p10-relay-sys/g_08.webp', pid: 'sys-relay', lblEn: '3D Delivery', lblAr: 'تسليم 3D' },
            { img: 'assets/works/p09-makeodd/g_14.webp', pid: 'sys-makeodd', lblEn: 'RTL Workspace', lblAr: 'مساحة عمل عربية' }
          ]
        }
      ],
      matrixIds: ['arch-athar', 'brand-forma', 'arch-naseem', 'sys-makeodd', 'brand-mavna', 'arch-riwaq', 'brand-phvse', 'sys-relay', 'arch-madar', 'brand-relay'],
      miniReel: ['assets/works/p05-athar/cover.webp', 'assets/works/p04-forma/cover.webp', 'assets/works/p06-naseem/g_03.webp', 'assets/works/p02-phvse/cover.webp', 'assets/works/p10-relay-sys/cover.webp']
    },

    space: {
      heroWord: 'SPACE',
      heroAccent: [0.96, 0.80, 0.50],
      shapes: ['hero', 'villa', 'roshan', 'lantern'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#e8b84a',
          kickerEn: '01 · COURTYARD WALKTHROUGH',
          kickerAr: '01 · جولة الفيلا والفناء',
          titleEn: 'Privacy outside. Sunlight within.',
          titleAr: 'خصوصية من الشارع. وضوء في قلب البيت.',
          bodyEn: 'Walk from the sunlit pool courtyard straight into a double-height travertine majlis — calibrated before a single stone is laid.',
          bodyAr: 'امشِ من فناء المسبح المشمس مباشرة نحو المجلس الترافرتيني مزدوج الارتفاع قبل أن تبدأ أعمال الحفر.',
          promptEn: 'Walk from the courtyard pool straight into the double-height majlis',
          promptAr: 'امشِ من فناء المسبح مباشرة نحو المجلس الداخلي المرتفع',
          reelType: 'mavna',
          frames: MAVNA_FRAMES,
          projectId: 'arch-athar',
          capEn: 'MAVNA 4K Walkthrough · Live Scroll Scrub',
          capAr: 'جولة مافنا 4K · متزامنة مع السكرول',
          teleEn: '300 FRAMES · COURTYARD TO INTERIOR FLOW',
          teleAr: '٣٠٠ إطار · انسيابية الخارج مع الداخل',
          waveMode: 'timeline'
        },
        {
          shapeIdx: 2,
          accent: '#d4a36a',
          kickerEn: '02 · CONTEMPORARY HIJAZI ROSHAN',
          kickerAr: '02 · عمارة حجازية معاصرة',
          titleEn: 'Living teak shutters built for Jeddah.',
          titleAr: 'رواشين ساج متحركة بروح جدة المعاصرة.',
          bodyEn: 'Pale limestone facades paired with folding teak screens, recessed stone lobbies, and sea-breeze roof terraces.',
          bodyAr: 'واجهات حجر جيري فاتح بدرفات ساج قابلة للطي وردهات فاخرة وشرفات تطل على نسمة البحر.',
          promptEn: 'Revive the Hijazi roshan with folding teak louvers & limestone lobby',
          promptAr: 'أحيِ الروشان الحجازي بدرفات ساج متحركة وردهة حجرية فاخرة',
          reelType: 'sequence',
          frames: ['assets/works/p07-riwaq/cover.webp', 'assets/works/p07-riwaq/g_01.webp', 'assets/works/p07-riwaq/g_02.webp', 'assets/works/p07-riwaq/g_04.webp', 'assets/works/p07-riwaq/g_06.webp'],
          projectId: 'arch-riwaq',
          capEn: 'RIWAQ Residence · Facade & Stone Lobby',
          capAr: 'مشروع رواق · الواجهة والردهة الحجرية',
          teleEn: 'HIJAZI ROSHAN STUDY · DAYLIGHT & SHADING',
          teleAr: 'دراسة الرواشين · الظل والخصوصية',
          waveMode: 'cuts'
        },
        {
          shapeIdx: 3,
          accent: '#5eb3ff',
          kickerEn: '03 · BLUE-HOUR LANDMARKS',
          kickerAr: '03 · مقرات الأعمال والإضاءة الليلية',
          titleEn: 'A lantern that reads from afar.',
          titleAr: 'فانوس معماري يُقرأ إيقاعه من بعيد.',
          bodyEn: 'Full-height limestone fins with calibrated 2700K evening grazing, bronze canopies, and serene executive interiors.',
          bodyAr: 'زعانف حجر جيري بإضاءة مسائية دافئة 2700K ومظلة برونزية واستقبال ومكاتب تنفيذية فاخرة.',
          promptEn: 'Design a three-storey corporate HQ in limestone & bronze glowing at dusk',
          promptAr: 'صمّم مقر أعمال بالحجر الجيري والبرونز يتألّق وقت الغسق',
          reelType: 'sequence',
          frames: ['assets/works/p08-madar/cover.webp', 'assets/works/p08-madar/g_01.webp', 'assets/works/p08-madar/g_03.webp', 'assets/works/p08-madar/g_05.webp', 'assets/works/p06-naseem/g_03.webp'],
          projectId: 'arch-madar',
          capEn: 'MADAR Corporate HQ · Dusk & Reception',
          capAr: 'مقر مدار · الغسق وبهو الاستقبال',
          teleEn: '2700K ARCHITECTURAL LIGHTING · BLUE HOUR',
          teleAr: 'إضاءة معمارية 2700K · الساعة الزرقاء',
          waveMode: 'equalizer'
        }
      ],
      strips: [
        {
          id: 'villas',
          color: '#e8b84a',
          nameEn: 'Private Villas & Interiors',
          nameAr: 'الفلل الخاصة والتصميم الداخلي',
          subEn: 'ATHAR · NASEEM · Exterior + Majlis + Pool',
          subAr: 'فيلا أثر · فيلا نسيم · الخارج والمجلس والمسبح',
          descEn: 'Complete architectural worlds where facade massing, natural light, courtyard trees, and interior furniture speak one disciplined language.',
          descAr: 'عوالم معمارية متكاملة تتناغم فيها الكتلة والضوء الطبيعي والأشجار والأثاث الداخلي بلغة واحدة هادئة.',
          promptEn: '"Unite exterior architecture, night lighting & interior majlis under one mind"',
          promptAr: '«وحّد الواجهة والإضاءة الليلية والمجلس الداخلي تحت رؤية واحدة»',
          href: '../book/?track=arch',
          linkEn: 'Book Villa Consultation →',
          linkAr: 'احجز استشارة فيلتك ←',
          speed: 32,
          frames: [
            { img: 'assets/works/p05-athar/cover.webp', pid: 'arch-athar', lblEn: 'ATHAR Courtyard', lblAr: 'فناء أثر' },
            { img: 'assets/works/p05-athar/g_02.webp', pid: 'arch-athar', lblEn: 'ATHAR Majlis', lblAr: 'مجلس أثر' },
            { img: 'assets/works/p05-athar/g_05.webp', pid: 'arch-athar', lblEn: 'ATHAR Detail', lblAr: 'تفاصيل أثر' },
            { img: 'assets/works/p06-naseem/cover.webp', pid: 'arch-naseem', lblEn: 'NASEEM Day', lblAr: 'نسيم نهاراً' },
            { img: 'assets/works/p06-naseem/g_01.webp', pid: 'arch-naseem', lblEn: 'NASEEM Living', lblAr: 'صالة نسيم' },
            { img: 'assets/works/p06-naseem/g_03.webp', pid: 'arch-naseem', lblEn: 'NASEEM Dusk', lblAr: 'نسيم غسقاً' }
          ]
        },
        {
          id: 'commercial',
          color: '#5eb3ff',
          nameEn: 'Facades, Apartments & HQ Landmarks',
          nameAr: 'الواجهات والعمائر ومقرات الأعمال',
          subEn: 'RIWAQ · MADAR · MAVNA Project Identity',
          subAr: 'رواق · مقر مدار · وهوية مافنا العقارية',
          descEn: 'Designed for Saudi real-estate developers who want off-plan buyers convinced on first glance — including optional permitting through our partner engineering office and printed 3D models.',
          descAr: 'مصمّمة للمطورين العقاريين لرفع سعر المتر والبيع على الخارطة من أول عرض — شاملة إمكانية الرخص عبر مكتب شريك والمجسّم الـ 3D المطبوع.',
          promptEn: '"Elevate our project facade & branding so units sell before excavation"',
          promptAr: '«ارفع مستوى الواجهة وهوية المشروع لتنبع الوحدات قبل الحفر»',
          href: '../studio/',
          linkEn: 'Explore All Services →',
          linkAr: 'عرض كل الخدمات ←',
          speed: -28,
          frames: [
            { img: 'assets/works/p07-riwaq/cover.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Facade', lblAr: 'واجهة رواق' },
            { img: 'assets/works/p07-riwaq/g_02.webp', pid: 'arch-riwaq', lblEn: 'RIWAQ Entry', lblAr: 'مدخل رواق' },
            { img: 'assets/works/p08-madar/cover.webp', pid: 'arch-madar', lblEn: 'MADAR Dusk', lblAr: 'مقر مدار' },
            { img: 'assets/works/p08-madar/g_03.webp', pid: 'arch-madar', lblEn: 'MADAR Interior', lblAr: 'استقبال مدار' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA Hoarding', lblAr: 'سياج مافنا' },
            { img: 'assets/works/p01-mavna/g_01.webp', pid: 'brand-mavna', lblEn: 'MAVNA Handover', lblAr: 'صندوق التسليم' }
          ]
        }
      ],
      matrixIds: ['arch-athar', 'arch-naseem', 'arch-riwaq', 'arch-madar', 'brand-mavna'],
      miniReel: ['assets/works/p05-athar/cover.webp', 'assets/works/p06-naseem/g_03.webp', 'assets/works/p07-riwaq/cover.webp', 'assets/works/p08-madar/cover.webp']
    },

    brand: {
      heroWord: 'BRAND',
      heroAccent: [1.0, 0.34, 0.14],
      shapes: ['hero', 'brandbox', 'mascot', 'aiportal'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#ff4f1a',
          kickerEn: '01 · 35-CUT IDENTITY SHOWREEL',
          kickerAr: '01 · شريط الهويات المعتمدة',
          titleEn: 'Find the difference. Give it presence.',
          titleAr: 'اختلافك، له حضور يُحس قبل يُقرأ.',
          bodyEn: 'Custom wordmarks, Signal-Orange painted edges, travertine monographs, and tactile stationery engineered to justify premium pricing.',
          bodyAr: 'شعارات مرسومة بدقة، حواف برتقالية بارزة، وقرطاسية فاخرة ترفع قيمة علامتك من أول لمسة.',
          promptEn: 'Cut a fast kinetic reel of our approved Saudi brand systems & print craft',
          promptAr: 'اعرض لقطات سريعة لأقوى الهويات السعودية والمطبوعات الفاخرة',
          reelType: 'brandreel',
          frames: BRAND_FRAMES,
          projectId: 'brand-forma',
          capEn: '35-Cut Brand Showreel · FORMA · MAVNA · PHVSE · RELAY',
          capAr: 'شريط الهويات الحركي · فورما · مافنا · فيز · ريلاي',
          teleEn: '35 APPROVED BRAND FRAMES · ZERO TEMPLATES',
          teleAr: '٣٥ إطار هوية معتمد · صفر قوالب جاهزة',
          waveMode: 'cuts'
        },
        {
          shapeIdx: 2,
          accent: '#b8f24a',
          kickerEn: '02 · CHARACTER WORLDS & STAGE',
          kickerAr: '02 · الشخصيات وعوالم المسارح',
          titleEn: 'Built to own stages and feeds.',
          titleAr: 'هويات تخطف المسارح والسوشل من أول نظرة.',
          bodyEn: 'One unified 12×13 pixel grid governing logo, BIT mascot, vinyl packaging, and concert LED walls.',
          bodyAr: 'شبكة بكسل واحدة تحكم الشعار وشخصية BIT والأسطوانات وشاشات الحفلات والمسارح.',
          promptEn: 'Build a bold music identity with a pixel mascot across vinyl & stage LEDs',
          promptAr: 'ابنِ هوية موسيقية جريئة بشخصية بكسل تمتد للفينيل وشاشات المسارح',
          reelType: 'sequence',
          frames: ['assets/works/p02-phvse/cover.webp', 'assets/works/p02-phvse/g_01.webp', 'assets/works/p02-phvse/g_04.webp', 'assets/works/p02-phvse/g_08.webp', 'assets/works/p02-phvse/g_14.webp'],
          projectId: 'brand-phvse',
          capEn: 'PHVSE · BIT Character & Concert Stage',
          capAr: 'فيز · شخصية BIT وشاشات المسرح',
          teleEn: 'BIT CHARACTER BIBLE · 12×13 GEOMETRIC GRID',
          teleAr: 'دليل شخصية BIT · شبكة هندسية 12×13',
          waveMode: 'equalizer'
        },
        {
          shapeIdx: 3,
          accent: '#00e1b3',
          kickerEn: '03 · DISCIPLINED TECH IDENTITIES',
          kickerAr: '03 · هويات التقنية والأنظمة',
          titleEn: 'One colour. One unmistakable signal.',
          titleAr: 'لون واحد، لمعنى واحد لا يُخطئ.',
          bodyEn: 'Bilingual Arabic & Latin poster systems, handover tape, signage, and digital marks engineered for rapid company scale.',
          bodyAr: 'بوسترات ثنائية اللغة، شريط تسليم، لافتات مكاتب، وشعارات تقنية مصمّمة للتوسّع السريع.',
          promptEn: 'Create a sharp bilingual tech identity built around one electric turquoise signal',
          promptAr: 'ابتكر هوية تقنية حادة مبنية حول إشارة فيروزية واحدة لا تُخطئ',
          reelType: 'sequence',
          frames: ['assets/works/p03-relay/cover.webp', 'assets/works/p03-relay/g_04.webp', 'assets/works/p03-relay/g_08.webp', 'assets/works/p03-relay/g_12.webp', 'assets/works/p04-forma/g_13.webp'],
          projectId: 'brand-relay',
          capEn: 'RELAY · Bilingual Posters & Stationery',
          capAr: 'ريلاي · البوسترات العربية والقرطاسية',
          teleEn: 'BILINGUAL ARABIC + LATIN · PRINT & DIGITAL',
          teleAr: 'عربي وإنجليزي متناغم · طباعة ورقمي',
          waveMode: 'timeline'
        }
      ],
      strips: [
        {
          id: 'luxury-print',
          color: '#ff4f1a',
          nameEn: 'FORMA & MAVNA — Tactile Studio Worlds',
          nameAr: 'فورما ومافنا — عوالم الطباعة والفخامة',
          subEn: 'Vector wordmarks · Painted-edge print · Architectural monographs',
          subAr: 'شعارات هندسية · حواف مطبوعة · صناديق تسليم فاخرة',
          descEn: 'From FORMA’s matte obsidian and Signal Orange die-cut stationery to MAVNA’s travertine stone-and-carmine architectural handover box.',
          descAr: 'من أسود فورما المطفي وحوافه البرتقالية البارزة إلى صندوق تسليم مافنا بلون الترافرتين والأحمر القرمزي.',
          promptEn: '"Make our brand feel unforgettable the moment a client holds our card"',
          promptAr: '«خلّ علامتنا تترك أثراً لا يُنسى من لحظة مسك العميل لبطاقتنا»',
          href: '../book/?track=brand',
          linkEn: 'Book Identity Call →',
          linkAr: 'احجز استشارة هويتك ←',
          speed: 32,
          frames: [
            { img: 'assets/works/p04-forma/cover.webp', pid: 'brand-forma', lblEn: 'FORMA Edge', lblAr: 'فورما' },
            { img: 'assets/works/p04-forma/g_04.webp', pid: 'brand-forma', lblEn: 'FORMA Print', lblAr: 'مطبوعات فورما' },
            { img: 'assets/works/p04-forma/g_13.webp', pid: 'brand-forma', lblEn: 'FORMA System', lblAr: 'نظام فورما' },
            { img: 'assets/works/p01-mavna/cover.webp', pid: 'brand-mavna', lblEn: 'MAVNA Site', lblAr: 'مافنا' },
            { img: 'assets/works/p01-mavna/g_01.webp', pid: 'brand-mavna', lblEn: 'MAVNA Box', lblAr: 'صندوق مافنا' },
            { img: 'assets/works/p01-mavna/g_05.webp', pid: 'brand-mavna', lblEn: 'MAVNA Book', lblAr: 'كتاب مافنا' }
          ]
        },
        {
          id: 'bold-culture',
          color: '#b8f24a',
          nameEn: 'PHVSE & RELAY — Culture, Stage & Tech',
          nameAr: 'فيز وريلاي — الثقافة والمسرح والتقنية',
          subEn: '3D & Pixel Mascots · Stage LEDs · Bilingual Arabic Posters',
          subAr: 'شخصيات 3D وبكسل · شاشات مسارح · بوسترات عربية جريئة',
          descEn: 'High-voltage visual languages built to own live concerts, social feeds, and modern software teams without losing precision.',
          descAr: 'لغات بصرية عالية الطاقة مصمّمة لتتصدر المسارح والسوشل وشركات التقنية الحديثة بدون فقدان الانضباط.',
          promptEn: '"Create a bold brand world with its own character & unmistakable energy"',
          promptAr: '«اصنع عالم علامة جريء له شخصيته الخاصة وطاقته الواضحة»',
          href: '../studio/',
          linkEn: 'Explore All Services →',
          linkAr: 'عرض كل الخدمات ←',
          speed: -30,
          frames: [
            { img: 'assets/works/p02-phvse/cover.webp', pid: 'brand-phvse', lblEn: 'PHVSE Stage', lblAr: 'مسرح فيز' },
            { img: 'assets/works/p02-phvse/g_01.webp', pid: 'brand-phvse', lblEn: 'PHVSE BIT', lblAr: 'شخصية BIT' },
            { img: 'assets/works/p02-phvse/g_07.webp', pid: 'brand-phvse', lblEn: 'PHVSE Vinyl', lblAr: 'فينيل فيز' },
            { img: 'assets/works/p03-relay/cover.webp', pid: 'brand-relay', lblEn: 'RELAY Arabic', lblAr: 'ريلاي عربي' },
            { img: 'assets/works/p03-relay/g_08.webp', pid: 'brand-relay', lblEn: 'RELAY OOH', lblAr: 'لوحات ريلاي' },
            { img: 'assets/works/p03-relay/g_12.webp', pid: 'brand-relay', lblEn: 'RELAY Pack', lblAr: 'تغليف ريلاي' }
          ]
        }
      ],
      matrixIds: ['brand-forma', 'brand-mavna', 'brand-phvse', 'brand-relay', 'sys-makeodd'],
      miniReel: ['assets/works/p04-forma/cover.webp', 'assets/works/p01-mavna/cover.webp', 'assets/works/p02-phvse/cover.webp', 'assets/works/p03-relay/cover.webp']
    },

    ai: {
      heroWord: 'SYSTEMS',
      heroAccent: [0.0, 0.90, 0.72],
      shapes: ['hero', 'aiportal', 'brandbox', 'villa'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#00e1b3',
          kickerEn: '01 · AUTONOMOUS AI PIPELINES',
          kickerAr: '01 · خطوط إنتاج الذكاء الصناعي',
          titleEn: 'From scattered chats to one clear signal.',
          titleAr: 'من فوضى المحادثات إلى إشارة قرار واحدة.',
          bodyEn: 'Structured day-one brief intake, parallel AI agents preparing drafts & QA, and instant mobile Turquoise approvals.',
          bodyAr: 'تنظيم البريف من اليوم الأول، وكلاء ذكيون يجهّزون المسودات بالتوازي، وإشارة فيروزية واحدة لاعتمادك.',
          promptEn: 'Build an AI production board that automates drafts & pings my phone when it is my turn',
          promptAr: 'ابنِ لوحة إنتاج ذكية تجهّز المسودات وتنبهني على جوالي لحظة القرار',
          reelType: 'sequence',
          frames: ['assets/works/p10-relay-sys/cover.webp', 'assets/works/p10-relay-sys/g_09.webp', 'assets/works/p10-relay-sys/g_07.webp', 'assets/works/p10-relay-sys/g_06.webp', 'assets/works/p10-relay-sys/g_08.webp'],
          projectId: 'sys-relay',
          capEn: 'RELAY Production OS · 4 Autonomous Stages',
          capAr: 'نظام ريلاي · ٤ مراحل إنتاج مؤتمتة',
          teleEn: 'BRIEF -> AI AGENTS -> APPROVAL -> 3D DELIVERY',
          teleAr: 'البريف ← الوكلاء ← الاعتماد ← التسليم 3D',
          waveMode: 'timeline'
        },
        {
          shapeIdx: 2,
          accent: '#dfff24',
          kickerEn: '02 · NATIVE ARABIC RTL PLATFORMS',
          kickerAr: '02 · منصّات وتطبيقات عربية فاخرة',
          titleEn: 'Built like a flagship native app.',
          titleAr: 'تجربة بمستوى تطبيقات iOS الفاخرة.',
          bodyEn: 'Dual dark & light workspaces uniting studio operations, live review decks, and 2D-to-3D architectural generation tools.',
          bodyAr: 'مساحات عمل داكنة وفاتحة تجمع إدارة المشاريع والمراجعة المباشرة والاستوديو المعماري الذكي.',
          promptEn: 'Design an Arabic-first operating system uniting four creative studios in one app',
          promptAr: 'صمّم نظام تشغيل عربي يجمع أربعة استوديوهات إبداعية في تطبيق واحد',
          reelType: 'sequence',
          frames: ['assets/works/p09-makeodd/cover.webp', 'assets/works/p09-makeodd/g_27.webp', 'assets/works/p09-makeodd/g_14.webp', 'assets/works/p09-makeodd/g_08.webp', 'assets/works/p09-makeodd/g_21.webp'],
          projectId: 'sys-makeodd',
          capEn: 'MAKE+ODD · Arabic-First Creative OS',
          capAr: 'ميك أود · نظام الاستوديو العربي',
          teleEn: 'DUAL DARK/LIGHT RTL · ARCHITECTURAL ENGINE',
          teleAr: 'واجهات عربية داكنة وفاتحة · محرك معماري',
          waveMode: 'cuts'
        },
        {
          shapeIdx: 3,
          accent: '#5eb3ff',
          kickerEn: '03 · WEBGL & HIGH-CONVERSION FUNNELS',
          kickerAr: '03 · مواقع WebGL ومسارات CRM',
          titleEn: 'Web experiences engineered to close.',
          titleAr: 'مواقع تفاعلية مصمّمة لتقفيل الصفقات.',
          bodyEn: 'Mobile-first interactive sites with real WebGL motion, segmented CRM landing pages per buyer type, and instant booking.',
          bodyAr: 'مواقع سريعة بلمسة WebGL حية وصفحات هبوط مخصصة لكل شريحة عملاء وحجز مباشر في ١٥ ثانية.',
          promptEn: 'Launch an interactive WebGL studio & CRM route system that ships 3× faster',
          promptAr: 'أطلق موقع WebGL تفاعلي ومسارات مبيعات مخصصة تنفّذ أسرع ٣ أضعاف',
          reelType: 'mavna',
          frames: MAVNA_FRAMES,
          projectId: 'sys-relay',
          capEn: 'Real-Time WebGL & Scroll-Engineered Experiences',
          capAr: 'تجارب WebGL حية ومواقع تفاعلية بالسكرول',
          teleEn: '60FPS MOBILE-FIRST · ZERO-FRICTION CONVERSION',
          teleAr: '٦٠ إطاراً بالجوال · تحويل مباشر بدون تعقيد',
          waveMode: 'equalizer'
        }
      ],
      strips: [
        {
          id: 'relay-os',
          color: '#00e1b3',
          nameEn: 'RELAY — Autonomous Studio OS',
          nameAr: 'ريلاي — نظام تشغيل الإنتاج الذكي',
          subEn: 'Brief intake · Parallel AI agents · Mobile Turquoise sign-off',
          subAr: 'بريف منظّم · وكلاء يعملون بالتوازي · اعتماد من الجوال',
          descEn: 'Built to eliminate the bottlenecks of creative and real-estate agencies: agents do the heavy lifting, your team sees only the decisions that matter.',
          descAr: 'بُني للقضاء على بطء المكاتب والوكالات: الوكلاء الذكيون يجهّزون الشغل الثقيل، وفريقك يرى فقط لحظة القرار والاعتماد.',
          promptEn: '"Compress our team’s 3-week delivery loop down to 48 hours"',
          promptAr: '«اختصر دورة تسليم فريقنا من ٣ أسابيع إلى ٤٨ ساعة»',
          href: '../book/?track=ai',
          linkEn: 'Book AI Systems Call →',
          linkAr: 'احجز استشارة نظامك ←',
          speed: 34,
          frames: [
            { img: 'assets/works/p10-relay-sys/cover.webp', pid: 'sys-relay', lblEn: 'RELAY Board', lblAr: 'لوحة ريلاي' },
            { img: 'assets/works/p10-relay-sys/g_03.webp', pid: 'sys-relay', lblEn: 'Multi-Device', lblAr: 'تزامن الأجهزة' },
            { img: 'assets/works/p10-relay-sys/g_06.webp', pid: 'sys-relay', lblEn: 'Your Turn', lblAr: 'بوابة دورك' },
            { img: 'assets/works/p10-relay-sys/g_07.webp', pid: 'sys-relay', lblEn: 'AI Agents', lblAr: 'الوكلاء الذكيون' },
            { img: 'assets/works/p10-relay-sys/g_08.webp', pid: 'sys-relay', lblEn: '3D Handover', lblAr: 'تسليم 3D' },
            { img: 'assets/works/p10-relay-sys/g_09.webp', pid: 'sys-relay', lblEn: 'Brief Intake', lblAr: 'استقبال البريف' }
          ]
        },
        {
          id: 'makeodd-os',
          color: '#dfff24',
          nameEn: 'MAKE+ODD — Arabic Native Platform',
          nameAr: 'ميك أود — المنصّة الإبداعية العربية',
          subEn: 'Native RTL UI · 2D-to-3D Architectural Engine · Client Portals',
          subAr: 'واجهات عربية نيتيف · محرك معماري ذكي · بوابات مراجعة',
          descEn: 'A calm, flagship-grade Arabic workspace unifying architectural visualization, brand boards, and real-time client reviews in dark & light themes.',
          descAr: 'مساحة عمل عربية بمستوى التطبيقات العالمية تجمع الإخراج المعماري ولوحات الهوية ومراجعة العملاء في وضعين داكن وفاتح.',
          promptEn: '"Build a flagship Arabic digital product our clients love opening"',
          promptAr: '«ابنِ لنا منتجاً رقمياً عربياً فخماً يستمتع العميل بفتحه يومياً»',
          href: '../studio/',
          linkEn: 'Explore All Services →',
          linkAr: 'عرض كل الخدمات ←',
          speed: -30,
          frames: [
            { img: 'assets/works/p09-makeodd/cover.webp', pid: 'sys-makeodd', lblEn: 'MAKE+ODD', lblAr: 'ميك أود' },
            { img: 'assets/works/p09-makeodd/g_08.webp', pid: 'sys-makeodd', lblEn: 'Workspace', lblAr: 'مساحة العمل' },
            { img: 'assets/works/p09-makeodd/g_14.webp', pid: 'sys-makeodd', lblEn: 'RTL System', lblAr: 'نظام عربي' },
            { img: 'assets/works/p09-makeodd/g_21.webp', pid: 'sys-makeodd', lblEn: 'Review Mode', lblAr: 'وضع المراجعة' },
            { img: 'assets/works/p09-makeodd/g_27.webp', pid: 'sys-makeodd', lblEn: 'Arch Engine', lblAr: 'المحرك المعماري' }
          ]
        }
      ],
      matrixIds: ['sys-relay', 'sys-makeodd', 'brand-relay', 'arch-madar', 'brand-forma'],
      miniReel: ['assets/works/p10-relay-sys/cover.webp', 'assets/works/p09-makeodd/g_27.webp', 'assets/works/p10-relay-sys/g_06.webp', 'assets/works/p10-relay-sys/g_03.webp']
    }
  };

  var cfg = CONFIGS[pageType] || CONFIGS.all;

  /* ------------------------------------------------------------------------
     1. MOUNT WEBGL2 DRONE-LIGHT PARTICLE MORPH ENGINE + JEDDAH WATERFRONT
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
     2. SCROLL DIRECTOR: JEDDAH HERO -> 3D VORTEX + LIVE REELS -> JEDDAH FINALE!
     ------------------------------------------------------------------------ */
  var runwayEl = document.getElementById('st-morph-runway');
  var finaleEl = document.getElementById('st-finale');
  var storiesEl = document.getElementById('st-stories');
  var actKickerEl = document.getElementById('st-act-kicker');
  var actTitleEl = document.getElementById('st-act-title');
  var actBodyEl = document.getElementById('st-act-body');
  var actPromptEl = document.getElementById('st-act-prompt');
  var promptPillEl = document.getElementById('st-prompt-pill');
  var actCopyEl = document.getElementById('st-act-copy');
  var reelWrapEl = document.getElementById('st-reel-wrap');
  var reelCanvasEl = document.getElementById('st-reel-canvas');
  var reelCapEl = document.getElementById('st-reel-cap');
  var reelBadgeEl = document.getElementById('st-reel-badge');
  var telemetryEl = document.getElementById('st-telemetry');
  var waveCanvasEl = document.getElementById('st-wave-canvas');
  var teleLeftEl = document.getElementById('st-tele-left');
  var teleRightEl = document.getElementById('st-tele-right');
  var floatPillEl = document.querySelector('.st-float-pill');

  var acts = cfg.acts;
  var segEls = [];
  var activeActIdx = -1;
  var activeLocalP = 0;

  // Preload reel image pools smoothly in background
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
    // Prime first 8 frames of every act immediately so there is zero blank flash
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
        var target = top + ((idx + 0.50) / acts.length) * span;
        window.scrollTo({ top: Math.round(target), behavior: 'smooth' });
      });
    });
  }

  // Live Typing Prompt Controller
  var typeTimer = 0;
  function typePrompt(fullText) {
    clearTimeout(typeTimer);
    if (!actPromptEl || !promptPillEl) return;
    promptPillEl.classList.remove('is-sent');
    var i = 0;
    function step() {
      i += 2;
      if (i >= fullText.length) {
        actPromptEl.innerHTML = fullText;
        promptPillEl.classList.add('is-sent');
        return;
      }
      actPromptEl.innerHTML = fullText.slice(0, i) + '<span class="st-prompt-cursor"></span>';
      typeTimer = setTimeout(step, 26);
    }
    step();
  }

  function applyActContent(idx) {
    idx = Math.max(0, Math.min(acts.length - 1, idx));
    var a = acts[idx];
    var ar = isAr();
    if (actCopyEl) actCopyEl.style.setProperty('--act-accent', a.accent);
    if (reelWrapEl) {
      reelWrapEl.style.setProperty('--act-accent', a.accent);
      reelWrapEl.setAttribute('data-open-project', a.projectId);
    }
    if (actKickerEl) actKickerEl.innerHTML = '<span class="st-act-dot"></span><span>' + (ar ? a.kickerAr : a.kickerEn) + '</span>';
    if (actTitleEl) actTitleEl.textContent = ar ? a.titleAr : a.titleEn;
    if (actBodyEl) actBodyEl.textContent = ar ? a.bodyAr : a.bodyEn;
    typePrompt(ar ? a.promptAr : a.promptEn);
    if (reelCapEl) reelCapEl.textContent = ar ? a.capAr : a.capEn;
    if (reelBadgeEl) reelBadgeEl.textContent = ar ? 'افتح ملف المشروع ←' : 'Open Case Study →';
    if (teleLeftEl) teleLeftEl.textContent = ar ? a.teleAr : a.teleEn;
    // Lazy-warm remaining frames of the active act
    for (var k = 0; k < a.frames.length; k++) getImg(a.frames[k]);
  }

  // Live Frameless Kinetic Reel & Telemetry Renderer (runs only while runway is visible!)
  var reelCtx = reelCanvasEl ? reelCanvasEl.getContext('2d') : null;
  var waveCtx = waveCanvasEl ? waveCanvasEl.getContext('2d') : null;
  var runwayInView = true;

  function renderLiveReelAndWave(now) {
    if (runwayInView && activeActIdx >= 0 && reelCtx && reelCanvasEl) {
      var a = acts[activeActIdx];
      var t = now * 0.001;
      var rw = reelCanvasEl.clientWidth || 720;
      var rh = reelCanvasEl.clientHeight || 420;
      if (reelCanvasEl.width !== rw || reelCanvasEl.height !== rh) {
        reelCanvasEl.width = rw;
        reelCanvasEl.height = rh;
      }

      var fIdx = 0;
      if (a.reelType === 'mavna') {
        // Blends scroll position + gentle forward glide so it feels alive even when paused!
        var p = clamp01((activeLocalP - 0.15) / 0.65);
        fIdx = Math.floor(((p * 0.8 + ((t * 0.08) % 0.2)) % 1) * a.frames.length);
      } else if (a.reelType === 'brandreel') {
        // High-energy kinetic brand cuts (8.5 cuts/sec!)
        fIdx = Math.floor(t * 7.5) % a.frames.length;
      } else {
        // Crisp editorial sequence (1 cut every 1.25s)
        fIdx = Math.floor(t * 0.85) % a.frames.length;
      }

      var im = getImg(a.frames[fIdx]);
      if (im && im.complete && im.naturalWidth > 0) {
        var scale = Math.max(rw / im.naturalWidth, rh / im.naturalHeight);
        var dw = im.naturalWidth * scale;
        var dh = im.naturalHeight * scale;
        reelCtx.drawImage(im, (rw - dw) * 0.5, (rh - dh) * 0.5, dw, dh);
        // Subtle living Drone-Light halftone shimmer over the kinetic reel
        reelCtx.fillStyle = 'rgba(0, 0, 0, 0.12)';
        for (var gy = 3; gy < rh; gy += 6) {
          reelCtx.fillRect(0, gy, rw, 1);
        }
      }

      // Live Telemetry Waveform / Cut Timeline Canvas underneath!
      if (waveCtx && waveCanvasEl) {
        var ww = waveCanvasEl.clientWidth || 720;
        var wh = waveCanvasEl.clientHeight || 28;
        if (waveCanvasEl.width !== ww || waveCanvasEl.height !== wh) {
          waveCanvasEl.width = ww;
          waveCanvasEl.height = wh;
        }
        waveCtx.clearRect(0, 0, ww, wh);
        var playX = ((t * 0.18) % 1) * ww;

        if (a.waveMode === 'equalizer') {
          var cols = Math.floor(ww / 7);
          for (var c = 0; c < cols; c++) {
            var bx = c * 7 + 2;
            var amp = 0.25 + 0.72 * Math.abs(Math.sin(t * 4.2 + c * 0.34) * Math.cos(t * 2.1 - c * 0.19));
            var dots = Math.max(1, Math.round(amp * 5));
            for (var d = 0; d < dots; d++) {
              waveCtx.fillStyle = d >= 3 ? a.accent : 'rgba(255,255,255,0.65)';
              waveCtx.fillRect(bx, wh - 4 - d * 4.5, 3, 2.5);
            }
          }
        } else if (a.waveMode === 'cuts') {
          // Exact Sharingan-style synchronized cut ticks + moving playhead!
          waveCtx.fillStyle = 'rgba(255,255,255,0.16)';
          waveCtx.fillRect(8, wh * 0.5 - 1, ww - 16, 2);
          var ticks = 14;
          for (var tk = 1; tk < ticks; tk++) {
            var tx = (tk / ticks) * ww;
            waveCtx.fillStyle = tx < playX ? a.accent : 'rgba(255,255,255,0.42)';
            waveCtx.fillRect(tx, 5, 2, wh - 10);
          }
          waveCtx.fillStyle = '#ffffff';
          waveCtx.fillRect(playX, 2, 2.5, wh - 4);
        } else {
          // Architectural / AI timeline track + pulsing progress dot-bars
          waveCtx.fillStyle = 'rgba(255,255,255,0.12)';
          waveCtx.fillRect(8, wh * 0.5 - 1, ww - 16, 2);
          waveCtx.fillStyle = a.accent;
          waveCtx.fillRect(8, wh * 0.5 - 1, Math.max(4, playX - 8), 2);
          for (var s = 0; s < 4; s++) {
            var sx = 12 + (s / 3) * (ww - 24);
            waveCtx.beginPath();
            waveCtx.arc(sx, wh * 0.5, 3.2, 0, 6.28);
            waveCtx.fillStyle = sx <= playX ? a.accent : 'rgba(255,255,255,0.35)';
            waveCtx.fill();
          }
        }
        if (teleRightEl) {
          var fDisp = String(fIdx + 1);
          while (fDisp.length < 2) fDisp = '0' + fDisp;
          teleRightEl.textContent = 'LIVE · ' + fDisp + '/' + a.frames.length;
        }
      }
    }
    requestAnimationFrame(renderLiveReelAndWave);
  }
  requestAnimationFrame(renderLiveReelAndWave);

  function updateMorphOnScroll() {
    if (!engine) return;
    var vh = window.innerHeight || 900;
    var vw = window.innerWidth || 1440;
    var isMob = vw < 900;
    var sy = window.scrollY || 0;

    // Check if Closing Transparent Jeddah Sky Window (#st-finale) or Pad Grid (#st-pad-grid) is on screen!
    var finRect = finaleEl ? finaleEl.getBoundingClientRect() : null;
    var inFinale = finRect && finRect.top < vh * 0.92 && finRect.bottom > vh * 0.08;
    var padRect = padGridEl ? padGridEl.getBoundingClientRect() : null;
    var overPads = padRect && padRect.top < vh - 12 && padRect.bottom > vh - 120;

    if (floatPillEl) {
      var showPill = sy > vh * 0.55 && !inFinale && !overPads;
      floatPillEl.classList.toggle('is-visible', showPill);
    }

    // PHASE 4: TRANSPARENT JEDDAH SKY WINDOW FINALE (Jeddah + King Fahd Fountain + Drone Word RE-EMERGES!)
    if (inFinale) {
      runwayInView = false;
      var enterP = clamp01((vh - finRect.top) / (vh * 0.75));
      var leaveP = clamp01(finRect.bottom / (vh * 0.45));
      var skyVis = Math.min(enterP, leaveP);
      engine.setTransition(0, 0, 0, {
        shiftX: 0,
        rotY: 0,
        scale: isMob ? 0.96 : 1.0,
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

    // PHASE 1: JEDDAH CORNICHE HERO -> EXPLODES INTO ACT 0 3D VORTEX
    if (rRect.top > 0) {
      runwayInView = heroOutP > 0.55;
      var dirShift = isMob ? 0 : (isAr() ? -0.46 : 0.46);
      var jeddahAlpha = Math.pow(Math.max(0, 1 - heroOutP * 1.15), 1.35);
      engine.setTransition(0, acts[0].shapeIdx, heroOutP, {
        shiftX: dirShift * heroOutP,
        rotY: heroOutP * 0.35,
        scale: 1.0 - 0.08 * heroOutP,
        fade: 1.0,
        heroBg: jeddahAlpha
      });
      if (activeActIdx !== 0) {
        activeActIdx = 0;
        applyActContent(0);
      }
      if (reelWrapEl) reelWrapEl.classList.remove('is-live');
      if (telemetryEl) telemetryEl.classList.remove('is-live');
      segEls.forEach(function (s) { s.style.setProperty('--v', '0'); });
      return;
    }

    // PHASE 3: PAST MORPH RUNWAY -> FADE DRONE CANVAS TO 0 OVER SOLID #000 BAND
    if (rRect.bottom < vh) {
      runwayInView = rRect.bottom > 100;
      var exitFade = clamp01(rRect.bottom / Math.max(1, vh * 0.72));
      var lastShape = acts[acts.length - 1].shapeIdx;
      var dirEnd = isMob ? 0 : (isAr() ? -0.46 : 0.46);
      engine.setTransition(lastShape, lastShape, 0, {
        shiftX: dirEnd,
        rotY: 0.4,
        scale: 0.92,
        fade: exitFade,
        heroBg: 0
      });
      segEls.forEach(function (s) { s.style.setProperty('--v', '1'); });
      return;
    }

    // PHASE 2: INSIDE STICKY 3D VORTEX MORPH + LIVE MOTION REEL SHOWCASE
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
    var morphT = actIdx < acts.length - 1 ? clamp01((localP - 0.74) / 0.26) : 0;
    var dirShiftX = isMob ? 0 : (isAr() ? -0.46 : 0.46);

    // Frameless Live Motion Reel materializes smoothly in the sweet spot, then dissolves back into 3D Drone Vortex!
    var showReel = localP > 0.24 && localP < 0.74;
    if (reelWrapEl) reelWrapEl.classList.toggle('is-live', showReel);
    if (telemetryEl) telemetryEl.classList.toggle('is-live', showReel);

    var pFade = showReel ? 0.36 : 1.0;
    engine.setTransition(acts[actIdx].shapeIdx, acts[nextIdx].shapeIdx, morphT, {
      shiftX: dirShiftX,
      rotY: 0.24 + localP * 0.48,
      scale: isMob ? 0.80 : 0.94,
      fade: pFade,
      heroBg: 0
    });
  }

  var scrollRaf = 0;
  var scrollVel = 0;
  var lastScrollY = window.scrollY || 0;
  function onScroll() {
    var curY = window.scrollY || 0;
    scrollVel = Math.max(-45, Math.min(45, (curY - lastScrollY) * 0.55));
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
     3. INFINITE FULL-BLEED CINEMATIC FILMSTRIPS (EXACT MATHEUS #pack .tira!)
     ------------------------------------------------------------------------ */
  var packEl = document.getElementById('st-pack-list');
  var stripControllers = [];

  function renderFilmstrips() {
    if (!packEl || !cfg.strips) return;
    var ar = isAr();
    stripControllers = [];

    packEl.innerHTML = cfg.strips.map(function (st, sIdx) {
      // Duplicate frames twice for seamless infinite horizontal loop!
      var doubled = st.frames.concat(st.frames);
      var framesHtml = doubled.map(function (f) {
        var lbl = ar ? f.lblAr : f.lblEn;
        return (
          '<button type="button" class="st-strip-frame" data-open-project="' + f.pid + '" aria-label="' + lbl + '">' +
            '<img src="' + asset(f.img) + '" alt="' + lbl + '" loading="lazy" decoding="async" />' +
            '<span class="st-strip-tag">' + lbl + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="st-pack-row" style="--spec-c:' + st.color + ';">' +
          '<div class="st-strip-outer" data-strip-idx="' + sIdx + '">' +
            '<div class="st-strip-track" data-strip-track="' + sIdx + '">' + framesHtml + '</div>' +
          '</div>' +
          '<div class="bj-container">' +
            '<div class="st-spec">' +
              '<div class="st-spec-left">' +
                '<h3 class="st-spec-name">' + (ar ? st.nameAr : st.nameEn) + '</h3>' +
                '<span class="st-spec-sub">' + (ar ? st.subAr : st.subEn) + '</span>' +
                '<a href="' + st.href + '" class="st-spec-link">' + (ar ? st.linkAr : st.linkEn) + '</a>' +
              '</div>' +
              '<div class="st-spec-right">' +
                '<p class="st-spec-desc">' + (ar ? st.descAr : st.descEn) + '</p>' +
                '<span class="st-spec-prompt">' + (ar ? st.promptAr : st.promptEn) + '</span>' +
              '</div>' +
            '</div>' +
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
          c.x -= (c.speed + scrollVel * 2.4 * dir) * dt;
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
     4. LIVE 3,200-ORB RGB DRONE-LIGHT MATRIX BOARD (ALL 10 PROJECTS IN DRONE LEDS!)
     ------------------------------------------------------------------------ */
  var mosaicCanvas = document.getElementById('st-mosaic-canvas');
  var padGridEl = document.getElementById('st-pad-grid');
  var matIdxEl = document.getElementById('st-matrix-idx');
  var matTitleEl = document.getElementById('st-matrix-title');
  var matOpenBtn = document.getElementById('st-matrix-open');
  var matSoundBtn = document.getElementById('st-matrix-sound');

  var mosaicProjs = [];
  var activePadIdx = 0;
  var autoPlaying = false;
  var autoTimer = 0;
  var soundOn = false;
  var audioCtx = null;

  function playSynthPulse(idx) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      var freqs = [196, 220, 246.9, 261.6, 293.7, 329.6, 349.2, 392, 440, 493.9];
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freqs[idx % freqs.length], audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freqs[idx % freqs.length] * 1.5, audioCtx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.24);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } catch (e) {}
  }

  // Live 3,200-Orb Drone-Light Particle Renderer
  var mCtx = mosaicCanvas ? mosaicCanvas.getContext('2d') : null;
  var mCols = (window.innerWidth || 1024) < 768 ? 52 : 76;
  var mRows = (window.innerWidth || 1024) < 768 ? 30 : 42;
  var mCount = mCols * mRows;
  var orbs = [];
  for (var oi = 0; oi < mCount; oi++) {
    orbs.push({
      x: Math.random(), y: Math.random(),
      tx: (oi % mCols + 0.5) / mCols,
      ty: (Math.floor(oi / mCols) + 0.5) / mRows,
      r: 220, g: 225, b: 240,
      tr: 220, tg: 225, tb: 240,
      l: 0.4, tl: 0.4,
      seed: Math.random() * 6.28
    });
  }
  var mMouse = { x: -10, y: -10, active: false };
  var mBurst = 0;

  if (mosaicCanvas) {
    mosaicCanvas.addEventListener('pointermove', function (ev) {
      var rect = mosaicCanvas.getBoundingClientRect();
      mMouse.x = (ev.clientX - rect.left) / Math.max(1, rect.width);
      mMouse.y = (ev.clientY - rect.top) / Math.max(1, rect.height);
      mMouse.active = true;
    });
    mosaicCanvas.addEventListener('pointerleave', function () { mMouse.active = false; });
    mosaicCanvas.addEventListener('click', function () {
      var p = mosaicProjs[activePadIdx];
      if (p && window.BJ_OPEN_PROJECT) window.BJ_OPEN_PROJECT(p.id);
    });
  }

  var sampleCache = {};
  function sampleProjectToOrbs(proj) {
    if (!proj) return;
    var src = asset(proj.cover);
    mBurst = 1.0;

    function applySamples(data) {
      for (var i = 0; i < mCount; i++) {
        var o = orbs[i];
        var d4 = i * 4;
        var r = data[d4], g = data[d4 + 1], b = data[d4 + 2];
        var lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        // Boost saturation & luminosity slightly so drone LEDs pop vividly on #000!
        o.tr = Math.min(255, Math.round(r * 1.18 + 18));
        o.tg = Math.min(255, Math.round(g * 1.18 + 18));
        o.tb = Math.min(255, Math.round(b * 1.18 + 20));
        o.tl = Math.max(0.14, Math.pow(lum, 0.72));
        // Scatter briefly on switch so all 3,200 orbs visibly morph!
        o.x += (Math.cos(o.seed * 3.1) * 0.08);
        o.y += (Math.sin(o.seed * 2.7) * 0.08);
      }
    }

    if (sampleCache[src]) {
      applySamples(sampleCache[src]);
      return;
    }

    var im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = function () {
      try {
        var sc = document.createElement('canvas');
        sc.width = mCols;
        sc.height = mRows;
        var sctx = sc.getContext('2d');
        // Center-crop cover into mCols x mRows
        var ratio = Math.max(mCols / im.naturalWidth, mRows / im.naturalHeight);
        var dw = im.naturalWidth * ratio;
        var dh = im.naturalHeight * ratio;
        sctx.drawImage(im, (mCols - dw) * 0.5, (mRows - dh) * 0.5, dw, dh);
        var px = sctx.getImageData(0, 0, mCols, mRows).data;
        sampleCache[src] = px;
        applySamples(px);
      } catch (e) {}
    };
    im.src = src;
  }

  var matrixInView = false;
  if (mosaicCanvas && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      matrixInView = entries[0].isIntersecting;
    }, { rootMargin: '200px' }).observe(mosaicCanvas);
  } else {
    matrixInView = true;
  }

  function renderMosaic(now) {
    if (matrixInView && mCtx && mosaicCanvas) {
      var t = now * 0.001;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = mosaicCanvas.clientWidth || 960;
      var h = mosaicCanvas.clientHeight || 480;
      if (mosaicCanvas.width !== Math.round(w * dpr) || mosaicCanvas.height !== Math.round(h * dpr)) {
        mosaicCanvas.width = Math.round(w * dpr);
        mosaicCanvas.height = Math.round(h * dpr);
      }
      mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mCtx.fillStyle = '#020204';
      mCtx.fillRect(0, 0, w, h);

      mBurst *= 0.90;
      var baseRad = Math.min(w / mCols, h / mRows) * 0.44;

      for (var i = 0; i < mCount; i++) {
        var o = orbs[i];
        o.x += (o.tx - o.x) * 0.12;
        o.y += (o.ty - o.y) * 0.12;
        o.r += (o.tr - o.r) * 0.12;
        o.g += (o.tg - o.g) * 0.12;
        o.b += (o.tb - o.b) * 0.12;
        o.l += (o.tl - o.l) * 0.12;

        var px = o.x * w + Math.sin(t * 1.4 + o.seed) * 1.1;
        var py = o.y * h + Math.cos(t * 1.2 + o.seed) * 1.1;

        if (mMouse.active) {
          var dx = px - mMouse.x * w;
          var dy = py - mMouse.y * h;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110 && dist > 0.1) {
            var push = (1 - dist / 110) * 18;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }

        var shimmer = 0.85 + 0.15 * Math.sin(t * 2.8 + o.seed * 4);
        var rad = Math.max(0.9, baseRad * (0.38 + o.l * 0.72) * shimmer);
        mCtx.fillStyle = 'rgb(' + (o.r | 0) + ',' + (o.g | 0) + ',' + (o.b | 0) + ')';
        mCtx.beginPath();
        mCtx.arc(px, py, rad, 0, 6.283);
        mCtx.fill();
      }
    }
    requestAnimationFrame(renderMosaic);
  }
  requestAnimationFrame(renderMosaic);

  // Decorative mini vector waveforms inside each pad
  function padWaveSvg(seed) {
    var bars = [];
    for (var b = 0; b < 9; b++) {
      var bh = 4 + Math.round((Math.sin(seed * 2.1 + b * 1.3) * 0.5 + 0.5) * 11);
      bars.push('<rect x="' + (b * 5) + '" y="' + (16 - bh) * 0.5 + '" width="2.4" height="' + bh + '" rx="1.2" fill="currentColor"/>');
    }
    return '<svg class="st-pad-wave" viewBox="0 0 44 16" aria-hidden="true">' + bars.join('') + '</svg>';
  }

  function selectPad(idx, fromAuto) {
    if (!mosaicProjs.length) return;
    activePadIdx = ((idx % mosaicProjs.length) + mosaicProjs.length) % mosaicProjs.length;
    var p = mosaicProjs[activePadIdx];
    var ar = isAr();
    sampleProjectToOrbs(p);
    playSynthPulse(activePadIdx);

    var num = (activePadIdx + 1 < 10 ? '0' : '') + (activePadIdx + 1);
    if (matIdxEl) matIdxEl.textContent = num;
    if (matTitleEl) matTitleEl.textContent = ar ? p.titleAr : p.titleEn;
    if (matOpenBtn) matOpenBtn.setAttribute('data-open-project', p.id);

    if (padGridEl) {
      padGridEl.querySelectorAll('.st-pad[data-pad-idx]').forEach(function (el) {
        var isMe = parseInt(el.getAttribute('data-pad-idx'), 10) === activePadIdx;
        el.classList.toggle('is-active', isMe);
        el.classList.remove('is-playing');
        if (isMe && autoPlaying) {
          void el.offsetWidth;
          el.classList.add('is-playing');
        }
      });
    }

    if (!fromAuto && autoPlaying) {
      stopAutoPlay();
    }
  }

  function stopAutoPlay() {
    autoPlaying = false;
    clearTimeout(autoTimer);
    var playBtn = padGridEl ? padGridEl.querySelector('[data-pad-play]') : null;
    if (playBtn) {
      playBtn.innerHTML = isAr()
        ? '▶ تشغيل الكل (' + mosaicProjs.length + ')'
        : '▶ Play All ' + mosaicProjs.length;
    }
    if (padGridEl) {
      padGridEl.querySelectorAll('.st-pad.is-playing').forEach(function (el) {
        el.classList.remove('is-playing');
      });
    }
  }

  function startAutoPlay() {
    autoPlaying = true;
    var playBtn = padGridEl ? padGridEl.querySelector('[data-pad-play]') : null;
    if (playBtn) {
      playBtn.innerHTML = isAr() ? '■ إيقاف العرض' : '■ Stop Tour';
    }
    function next() {
      if (!autoPlaying) return;
      selectPad(activePadIdx + 1, true);
      autoTimer = setTimeout(next, 3400);
    }
    selectPad(activePadIdx, true);
    autoTimer = setTimeout(next, 3400);
  }

  function renderMatrixBoard() {
    if (!padGridEl) return;
    var all = window.BJ_PROJECTS || [];
    if (!all.length) {
      setTimeout(renderMatrixBoard, 60);
      return;
    }
    var map = {};
    all.forEach(function (p) { map[p.id] = p; });
    mosaicProjs = cfg.matrixIds.map(function (id) { return map[id]; }).filter(Boolean);
    var ar = isAr();

    var padsHtml = mosaicProjs.map(function (p, i) {
      var num = (i + 1 < 10 ? '0' : '') + (i + 1);
      var title = ar ? p.titleAr : p.titleEn;
      var cat = ar ? p.catAr : p.catEn;
      return (
        '<button type="button" class="st-pad' + (i === activePadIdx ? ' is-active' : '') + '" data-pad-idx="' + i + '">' +
          '<span class="st-pad-fill" aria-hidden="true"></span>' +
          '<div class="st-pad-top">' +
            '<span class="st-pad-num" dir="ltr">' + num + '</span>' +
            padWaveSvg(i + 1) +
          '</div>' +
          '<div>' +
            '<div class="st-pad-name">' + title + '</div>' +
            '<div class="st-pad-cat">' + cat + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var playLabel = autoPlaying
      ? (ar ? '■ إيقاف العرض' : '■ Stop Tour')
      : (ar ? '▶ تشغيل الكل (' + mosaicProjs.length + ')' : '▶ Play All ' + mosaicProjs.length);

    padGridEl.innerHTML = padsHtml +
      '<button type="button" class="st-pad st-pad--play" data-pad-play>' + playLabel + '</button>';

    selectPad(activePadIdx, true);
  }

  if (padGridEl) {
    padGridEl.addEventListener('click', function (ev) {
      var playBtn = ev.target.closest('[data-pad-play]');
      if (playBtn) {
        if (autoPlaying) stopAutoPlay(); else startAutoPlay();
        return;
      }
      var pad = ev.target.closest('[data-pad-idx]');
      if (pad) {
        selectPad(parseInt(pad.getAttribute('data-pad-idx'), 10) || 0, false);
      }
    });
  }

  if (matSoundBtn) {
    matSoundBtn.addEventListener('click', function () {
      soundOn = !soundOn;
      var ar = isAr();
      matSoundBtn.textContent = soundOn
        ? (ar ? 'الصوت: مفعّل ♫' : 'Sound: On ♫')
        : (ar ? 'تفعيل الصوت ♫' : 'Sound On ♫');
      if (soundOn) playSynthPulse(activePadIdx);
    });
  }

  renderMatrixBoard();

  /* ------------------------------------------------------------------------
     5. SCROLL-TRIGGERED .st-dia LIGHT SWEEPS + ANIMATED #como + AUTO MINI REEL
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add(e.target.classList.contains('st-dia') ? 'is-lit' : 'is-in');
        }
      });
    }, { threshold: 0.18 });
    document.querySelectorAll('.st-dia, .st-how-col').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.st-dia').forEach(function (el) { el.classList.add('is-lit'); });
    document.querySelectorAll('.st-how-col').forEach(function (el) { el.classList.add('is-in'); });
  }

  var miniImg = document.getElementById('st-mini-reel-img');
  if (miniImg && cfg.miniReel && cfg.miniReel.length > 1) {
    var mIdx = 0;
    setInterval(function () {
      mIdx = (mIdx + 1) % cfg.miniReel.length;
      miniImg.style.opacity = '0.2';
      setTimeout(function () {
        miniImg.src = asset(cfg.miniReel[mIdx]);
        miniImg.style.opacity = '1';
      }, 220);
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     6. FAQ ACCORDION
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

  /* ------------------------------------------------------------------------
     7. SYNC ON LANGUAGE TOGGLE
     ------------------------------------------------------------------------ */
  window.BJ_SYNC_STUDIO_LANG = function () {
    applyActContent(Math.max(0, activeActIdx));
    renderFilmstrips();
    renderMatrixBoard();
    updateMorphOnScroll();
  };
})();
