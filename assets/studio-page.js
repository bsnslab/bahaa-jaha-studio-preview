/* ==========================================================================
   BAHAA JAHA — DRONE-LIGHT STUDIO LANDING CONTROLLER (2026)
   Powers: /studio/ (all) · /developers/ (space) · /brands/ (brand) · /partners/ (ai)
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
     PAGE CONFIGURATIONS (HERO DRONE WORD · 3D MORPH ACTS · INTERACTIVE CONSOLE)
     ------------------------------------------------------------------------ */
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
          bodyEn: 'Private villas, residential facades, and Saudi interiors — conceived as one world, visualized in 4K, and delivered down to the scale model.',
          bodyAr: 'فلل خاصة، واجهات سكنية، ومجالس سعودية — تُصمّم كعالم واحد وتُعرض بدقة 4K حتى آخر مخطط تنفيذي ومجسّم 3D.',
          promptEn: 'Design a private desert courtyard villa in warm travertine with bronze screens',
          promptAr: 'صمّم فيلا فناء خاصة بحجر الترافرتين الدافئ ومشربيات برونزية',
          img: 'assets/works/p05-athar/cover.webp',
          projectId: 'arch-athar',
          capEn: 'ATHAR Residence · Exterior & Majlis',
          capAr: 'فيلا أثر · الخارج والمجلس الداخلي'
        },
        {
          shapeIdx: 2,
          accent: '#ff4f1a',
          kickerEn: '02 · BRAND IDENTITY & PRINT',
          kickerAr: '02 · الهوية البصرية والمطبوعات',
          titleEn: 'Show. Never claim.',
          titleAr: 'اختلافك، له حضور ملموس.',
          bodyEn: 'Custom wordmarks, disciplined palettes, bespoke typefaces, and tactile print editions built to justify your premium at first touch.',
          bodyAr: 'شعارات مرسومة بدقة، خطوط مخصصة، وحواف مطبوعة وتغليف يبرّر سعرك ويقنع عميلك من أول لمسة.',
          promptEn: 'Build an obsidian studio identity with Signal Orange die-cut edges & print system',
          promptAr: 'ابنِ هوية استوديو بأسود مطفي وحواف برتقالية بارزة ونظام مطبوعات متكامل',
          img: 'assets/works/p04-forma/cover.webp',
          projectId: 'brand-forma',
          capEn: 'FORMA STUDIO · Official Brand System',
          capAr: 'استوديو فورما · نظام الهوية الكامل'
        },
        {
          shapeIdx: 3,
          accent: '#b8f24a',
          kickerEn: '03 · MASCOTS & CULTURE WORLDS',
          kickerAr: '03 · الشخصيات والعوالم الجريئة',
          titleEn: 'Every move adds resolution.',
          titleAr: 'هويات جريئة وشخصيات 3D تخطف المسرح.',
          bodyEn: 'Pixel & 3D character bibles, stage LED visuals, packaging, and campaign worlds engineered to dominate social feeds and build real communities.',
          bodyAr: 'شخصيات 3D وبكسل بشبكة هندسية واحدة، شاشات مسارح، وتغليف يبني مجتمعاً حقيقياً حول علامتك.',
          promptEn: 'Create a pixel-built music brand with a 12×13 mascot across stage LEDs & vinyl',
          promptAr: 'اصنع هوية موسيقية بشخصية بكسل BIT تمتد من شاشات المسرح إلى الفينيل',
          img: 'assets/works/p02-phvse/cover.webp',
          projectId: 'brand-phvse',
          capEn: 'PHVSE · Stage LED & BIT Character World',
          capAr: 'هوية فيز · المسرح وعالم شخصية BIT'
        },
        {
          shapeIdx: 4,
          accent: '#00e1b3',
          kickerEn: '04 · AI PRODUCTION SYSTEMS',
          kickerAr: '04 · الأنظمة الذكية ووكلاء AI',
          titleEn: 'The system prepares. You decide.',
          titleAr: 'النظام يجهّز. وفريقك يقرّر.',
          bodyEn: 'Interactive web platforms and custom AI workflows built around your team’s tools — compressing months of scattered revisions into days.',
          bodyAr: 'مواقع تفاعلية ووكلاء ذكاء صناعي مبنيون على أدواتك الحالية — تختصر شهور التعديلات والمتابعة إلى أيام.',
          promptEn: 'Build an AI production OS from brief intake to instant mobile sign-off & 3D delivery',
          promptAr: 'ابنِ نظام إنتاج بالذكاء الصناعي يمتد من البريف حتى الاعتماد الفوري والتسليم 3D',
          img: 'assets/works/p10-relay-sys/cover.webp',
          projectId: 'sys-relay',
          capEn: 'RELAY Production OS · Web & Mobile Pipeline',
          capAr: 'نظام ريلاي · لوحة الإنتاج وتطبيق دورك'
        }
      ],
      consoleItems: [
        {
          titleEn: 'Architecture · Day to Night',
          titleAr: 'العمارة · تحوّل النهار والليل',
          subEn: 'NASEEM Coastal Pool Villa · Exterior & Evening Glow',
          subAr: 'فيلا نسيم الساحلية · الواجهة والإضاءة المسائية',
          img: 'assets/works/p06-naseem/g_03.webp',
          projectId: 'arch-naseem',
          metaEn: '4K Architectural Visualization · Open full 8-plate case study →',
          metaAr: 'إخراج معماري 4K · افتح ملف المشروع الكامل (٨ لقطات) ←'
        },
        {
          titleEn: 'Architecture · Interior Majlis',
          titleAr: 'العمارة · الداخل والمجلس السعودي',
          subEn: 'ATHAR Courtyard Villa · Filtered Daylight & Bronze Screens',
          subAr: 'فيلا أثر · ضوء العصر والمشربيات البرونزية',
          img: 'assets/works/p05-athar/g_02.webp',
          projectId: 'arch-athar',
          metaEn: 'Unified Exterior + Interior Architecture · Open case study →',
          metaAr: 'تكامل الخارج والداخل بلغة واحدة · افتح المشروع ←'
        },
        {
          titleEn: 'Identity · Tactile Print & Site',
          titleAr: 'الهوية · المطبوعات وحضور الموقع',
          subEn: 'MAVNA STUDIO · Poché Wordmark & Site Hoarding',
          subAr: 'مافنا ستوديو · الشعار الهندسي وسياج الموقع',
          img: 'assets/works/p01-mavna/cover.webp',
          projectId: 'brand-mavna',
          metaEn: 'Official SVG Wordmark + Interactive Palette · Open case study →',
          metaAr: 'شعار فيكتور رسمي ولوحة ألوان تفاعلية · افتح المشروع ←'
        },
        {
          titleEn: 'AI Systems · 3D Studio OS',
          titleAr: 'الأنظمة الذكية · استوديو ميك أود',
          subEn: 'MAKE+ODD · Arabic-First Desktop & Architectural Engine',
          subAr: 'ميك أود · التطبيق النيتيف والاستوديو المعماري',
          img: 'assets/works/p09-makeodd/g_27.webp',
          projectId: 'sys-makeodd',
          metaEn: 'Bilingual RTL Web & Native Workspace · Open case study →',
          metaAr: 'واجهات عربية وإنجليزية داكنة وفاتحة · افتح المشروع ←'
        }
      ],
      worksFilter: 'all'
    },

    space: {
      heroWord: 'SPACE',
      heroAccent: [0.96, 0.80, 0.50],
      shapes: ['hero', 'villa', 'roshan', 'lantern'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#e8b84a',
          kickerEn: '01 · PRIVATE COURTYARD VILLAS',
          kickerAr: '01 · فلل الفناء الخاصة',
          titleEn: 'Privacy outside. Sunlight within.',
          titleAr: 'خصوصية من الشارع. وضوء في قلب البيت.',
          bodyEn: 'Warm honey travertine massing, recessed thresholds, bronze screens, and a double-height majlis gathered around an olive courtyard.',
          bodyAr: 'ترافرتين عسلي هادئ، مدخل غائر، مشربيات برونزية، ومجلس مزدوج الارتفاع يلتف حول فناء شجرة الزيتون.',
          promptEn: 'Design a two-storey courtyard villa with complete street privacy & sunlit majlis',
          promptAr: 'صمّم فيلا فناء من طابقين بخصوصية كاملة من الشارع ومجلس يقرأ الضوء',
          img: 'assets/works/p05-athar/g_02.webp',
          projectId: 'arch-athar',
          capEn: 'ATHAR Residence · Double-Height Majlis',
          capAr: 'فيلا أثر · المجلس بعد العصر'
        },
        {
          shapeIdx: 2,
          accent: '#d4a36a',
          kickerEn: '02 · CONTEMPORARY HIJAZI ARCHITECTURE',
          kickerAr: '02 · عمارة حجازية معاصرة',
          titleEn: 'Living roshan shutters built for today.',
          titleAr: 'رواشين ساج متحركة بروح جدة المعاصرة.',
          bodyEn: 'Four-storey boutique apartments framed in pale limestone with folding teak screens, recessed stone lobby, and sea-view roof terrace.',
          bodyAr: 'مبنى شقق بوتيكي بحجر جيري فاتح ودرفات ساج قابلة للطي تمنح الساكن شرفة مزروعة بخصوصية تامة.',
          promptEn: 'Revive the Hijazi roshan with folding teak screens and a travertine entry lobby',
          promptAr: 'أحيِ الروشان الحجازي بدرفات ساج قابلة للطي وردهة حجرية فاخرة',
          img: 'assets/works/p07-riwaq/cover.webp',
          projectId: 'arch-riwaq',
          capEn: 'RIWAQ Residence · Morning Facade',
          capAr: 'مشروع رواق · الواجهة في الصباح'
        },
        {
          shapeIdx: 3,
          accent: '#5eb3ff',
          kickerEn: '03 · CORPORATE LANDMARKS & LIGHTING',
          kickerAr: '03 · مقرات الأعمال والإضاءة الليلية',
          titleEn: 'A lantern whose rhythm reads from afar.',
          titleAr: 'فانوس معماري يُقرأ إيقاعه من بعيد.',
          bodyEn: 'Full-height cream limestone fins with calibrated 2700K evening grazing, bronze canopy, and serene stone-and-walnut executive interiors.',
          bodyAr: 'زعانف حجر جيري كريمي بإضاءة مسائية دافئة ومظلة برونزية واستقبال ومكاتب تنفيذية فاخرة.',
          promptEn: 'Create a three-storey corporate HQ in limestone & bronze that glows at blue hour',
          promptAr: 'صمّم مقر أعمال من ثلاث طوابق بالحجر الجيري والبرونز يتألّق وقت الغسق',
          img: 'assets/works/p08-madar/cover.webp',
          projectId: 'arch-madar',
          capEn: 'MADAR Corporate HQ · Blue-Hour Reflection',
          capAr: 'مقر مدار · انعكاس الساعة الزرقاء'
        }
      ],
      consoleItems: [
        {
          titleEn: 'NASEEM · Daytime Poolside',
          titleAr: 'فيلا نسيم · النهار والمسبح',
          subEn: 'Crisp white lime plaster, teak louvers & coral stone plinth',
          subAr: 'جص أبيض ناصع، شرائح ساج، وقاعدة حجر مرجاني',
          img: 'assets/works/p06-naseem/cover.webp',
          projectId: 'arch-naseem',
          metaEn: 'Daylight Exterior Study · Click to open full case study →',
          metaAr: 'دراسة الواجهة النهارية · اضغط لفتح ملف المشروع ←'
        },
        {
          titleEn: 'NASEEM · After Sunset Glow',
          titleAr: 'فيلا نسيم · إضاءة بعد الغروب',
          subEn: 'Calibrated architectural night lighting mirrored across the pool',
          subAr: 'إضاءة معمارية مسائية تنعكس بهدوء على صفحة الماء',
          img: 'assets/works/p06-naseem/g_03.webp',
          projectId: 'arch-naseem',
          metaEn: 'Night Lighting Calibration · Click to open full case study →',
          metaAr: 'دراسة الإضاءة الليلية · اضغط لفتح ملف المشروع ←'
        },
        {
          titleEn: 'NASEEM · Double-Height Living',
          titleAr: 'فيلا نسيم · الصالة الداخلية العالية',
          subEn: 'Seamless glass connection between living space, palms & water',
          subAr: 'امتداد زجاجي مباشر بين الصالة والنخيل والمسبح',
          img: 'assets/works/p06-naseem/g_01.webp',
          projectId: 'arch-naseem',
          metaEn: 'Interior Architecture · Click to open full case study →',
          metaAr: 'التصميم الداخلي · اضغط لفتح ملف المشروع ←'
        },
        {
          titleEn: 'MADAR · Executive Reception',
          titleAr: 'مقر مدار · بهو الاستقبال التنفيذي',
          subEn: 'Honed limestone, warm bronze, and floor-to-ceiling twilight glazing',
          subAr: 'حجر جيري مصقول وبرونز وإطلالة زجاجية كاملة على الغسق',
          img: 'assets/works/p08-madar/g_03.webp',
          projectId: 'arch-madar',
          metaEn: 'Corporate Interior · Click to open full case study →',
          metaAr: 'الداخل التنفيذي · اضغط لفتح ملف المشروع ←'
        }
      ],
      worksFilter: 'developers'
    },

    brand: {
      heroWord: 'BRAND',
      heroAccent: [1.0, 0.34, 0.14],
      shapes: ['hero', 'brandbox', 'mascot', 'aiportal'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#ff4f1a',
          kickerEn: '01 · STUDIO & LUXURY IDENTITIES',
          kickerAr: '01 · هويات الاستوديوهات والعلامات الفاخرة',
          titleEn: 'Find the difference. Give it presence.',
          titleAr: 'اختلافك، له حضور يُحس قبل يُقرأ.',
          bodyEn: 'Custom drawn wordmarks, bespoke typefaces, and painted-edge tactile print that elevate perceived value before a single pitch slide opens.',
          bodyAr: 'شعارات مرسومة بدقة، خطوط مخصصة، وحواف برتقالية وقصّات بارزة تفرض هيبة علامتك من أول بطاقة.',
          promptEn: 'Design a matte-black studio brand with Signal Orange edges & custom wide display type',
          promptAr: 'صمّم هوية استوديو بأسود مطفي وحواف برتقالية وخط عرض مخصص',
          img: 'assets/works/p04-forma/cover.webp',
          projectId: 'brand-forma',
          capEn: 'FORMA STUDIO · Signal Orange Edge Print',
          capAr: 'استوديو فورما · حافة البطاقات البرتقالية'
        },
        {
          shapeIdx: 2,
          accent: '#b8f24a',
          kickerEn: '02 · BOLD CULTURE & CHARACTER WORLDS',
          kickerAr: '02 · الهويات الجريئة وعوالم الشخصيات',
          titleEn: 'Built to own stages and feeds.',
          titleAr: 'هويات تخطف المسارح والسوشل من أول نظرة.',
          bodyEn: 'One unified pixel grid powering wordmarks, mascots, vinyl sleeves, acoustic walls, and concert LED stages.',
          bodyAr: 'شبكة بكسل واحدة تحكم الشعار وشخصية BIT والأسطوانات ومعدات الاستوديو وشاشات المسارح.',
          promptEn: 'Build a bold music & studio identity around a 12×13 pixel character & neon accents',
          promptAr: 'ابنِ هوية موسيقية جريئة حول شخصية بكسل 12×13 وألوان نيون حادة',
          img: 'assets/works/p02-phvse/g_01.webp',
          projectId: 'brand-phvse',
          capEn: 'PHVSE · BIT Character & Retro Studio',
          capAr: 'فيز · شخصية BIT وعالم الاستوديو'
        },
        {
          shapeIdx: 3,
          accent: '#00e1b3',
          kickerEn: '03 · DISCIPLINED TECH & CORPORATE SYSTEMS',
          kickerAr: '03 · هويات الشركات والأنظمة الحديثة',
          titleEn: 'One colour. One unmistakable meaning.',
          titleAr: 'لون واحد، لمعنى واحد لا يُخطئ.',
          bodyEn: 'Architectural precision across stationery, bilingual poster series, wayfinding signage, and packaging built for rapid scale.',
          bodyAr: 'انضباط بصري يمتد من القرطاسية والبوسترات ثنائية اللغة إلى لافتات المكاتب والتغليف.',
          promptEn: 'Create a sharp bilingual tech identity built around two overlapping handoff bars',
          promptAr: 'ابتكر هوية تقنية حادة مبنية على شريط التبادل المتداخل ولون فيروزي واحد',
          img: 'assets/works/p03-relay/cover.webp',
          projectId: 'brand-relay',
          capEn: 'RELAY · Bilingual Poster Series',
          capAr: 'ريلاي · سلسلة البوسترات العربية'
        }
      ],
      consoleItems: [
        {
          titleEn: 'FORMA · Matte Black & Signal Orange',
          titleAr: 'فورما · الأسود المطفي والبرتقالي',
          subEn: '#0C0C0C · #FF4F1A · #F2EFE9 · FORMA Wide',
          subAr: '#0C0C0C · #FF4F1A · #F2EFE9 · خط FORMA Wide',
          img: 'assets/works/p04-forma/g_13.webp',
          projectId: 'brand-forma',
          metaEn: 'Master Brand System Board · Open 15-plate case study →',
          metaAr: 'لوحة النظام البصري المعتمدة · افتح ملف الهوية ←'
        },
        {
          titleEn: 'MAVNA · Travertine & Carmine Poché',
          titleAr: 'مافنا · الترافرتين والأحمر القرمزي',
          subEn: '#15120F · #EAE3D6 · #A3271F · MAVNA Line',
          subAr: '#15120F · #EAE3D6 · #A3271F · خط MAVNA Line',
          img: 'assets/works/p01-mavna/g_01.webp',
          projectId: 'brand-mavna',
          metaEn: 'Architectural Monograph & Handover Box · Open case study →',
          metaAr: 'صندوق الأعمال المختارة والتسليم · افتح ملف الهوية ←'
        },
        {
          titleEn: 'PHVSE · Ink Black, Lime & Signal Pink',
          titleAr: 'فيز · الأسود واللايم والوردي النيون',
          subEn: '#000000 · #B8F24A · #FF4F81 · BIT 12×13 Grid',
          subAr: '#000000 · #B8F24A · #FF4F81 · شبكة BIT 12×13',
          img: 'assets/works/p02-phvse/cover.webp',
          projectId: 'brand-phvse',
          metaEn: 'Stage LED, Vinyl & Studio Hardware · Open case study →',
          metaAr: 'شاشة المسرح ومعدات الاستوديو · افتح ملف الهوية ←'
        },
        {
          titleEn: 'RELAY · Obsidian & Signal Turquoise',
          titleAr: 'ريلاي · الأسود والفيروزي الكهربائي',
          subEn: '#0F0F13 · #00E1B3 · #F3F3F3 · RELAY Display',
          subAr: '#0F0F13 · #00E1B3 · #F3F3F3 · خط RELAY',
          img: 'assets/works/p03-relay/g_12.webp',
          projectId: 'brand-relay',
          metaEn: 'Handover Tape, Stationery & OOH · Open case study →',
          metaAr: 'شريط التسليم والقرطاسية · افتح ملف الهوية ←'
        }
      ],
      worksFilter: 'brands'
    },

    ai: {
      heroWord: 'SYSTEMS',
      heroAccent: [0.0, 0.90, 0.72],
      shapes: ['hero', 'aiportal', 'brandbox', 'villa'],
      acts: [
        {
          shapeIdx: 1,
          accent: '#00e1b3',
          kickerEn: '01 · AI PRODUCTION PIPELINES',
          kickerAr: '01 · أنظمة الإنتاج بالذكاء الصناعي',
          titleEn: 'From scattered chats to one clear signal.',
          titleAr: 'من فوضى المحادثات إلى إشارة قرار واحدة.',
          bodyEn: 'Structured day-one brief intake, autonomous agents drafting variations & QA checks, and instant Turquoise approval gates on desktop & mobile.',
          bodyAr: 'تنظيم البريف من اليوم الأول، وكلاء ذكيون يجهّزون الخيارات والفحوصات، وإشارة فيروزية واحدة لاعتماد فريقك.',
          promptEn: 'Build an AI production board that automates drafts & pings my phone when it is my turn',
          promptAr: 'ابنِ لوحة إنتاج ذكية تجهّز المسودات وتنبهني على جوالي لحظة القرار',
          img: 'assets/works/p10-relay-sys/cover.webp',
          projectId: 'sys-relay',
          capEn: 'RELAY OS · Live Production Board',
          capAr: 'نظام ريلاي · لوحة الإنتاج الحية'
        },
        {
          shapeIdx: 2,
          accent: '#dfff24',
          kickerEn: '02 · NATIVE ARABIC RTL PLATFORMS',
          kickerAr: '02 · منصّات وتطبيقات عربية متكاملة',
          titleEn: 'Built like a flagship native app.',
          titleAr: 'تجربة بمستوى تطبيقات iOS الفاخرة.',
          bodyEn: 'Dual dark & light workspaces uniting studio operations, interactive visual boards, live client review decks, and 2D-to-3D architectural tools.',
          bodyAr: 'مساحات عمل داكنة وفاتحة تجمع إدارة المشاريع، لوحات الإلهام، المراجعة المباشرة، والاستوديو المعماري.',
          promptEn: 'Design a calm Arabic-first operating system uniting four creative studios in one app',
          promptAr: 'صمّم نظام تشغيل عربي هادئ يجمع أربعة استوديوهات إبداعية في تطبيق واحد',
          img: 'assets/works/p09-makeodd/g_27.webp',
          projectId: 'sys-makeodd',
          capEn: 'MAKE+ODD · 2.4K Architectural Studio UI',
          capAr: 'ميك أود · واجهة الاستوديو المعماري'
        },
        {
          shapeIdx: 3,
          accent: '#5eb3ff',
          kickerEn: '03 · HIGH-CONVERSION WEB & CRM ROUTES',
          kickerAr: '03 · مواقع تفاعلية ومسارات مبيعات CRM',
          titleEn: 'Web experiences engineered to close.',
          titleAr: 'مواقع تفاعلية مصمّمة لتقفيل الصفقات.',
          bodyEn: 'Fast mobile-first websites with custom WebGL craft, segmented landing routes per client type, and zero-friction WhatsApp & calendar booking.',
          bodyAr: 'مواقع سريعة الجوال أولاً بلمسة WebGL تفاعلية ومسارات هبوط مخصصة لكل شريحة عملاء وحجز فوري.',
          promptEn: 'Launch a multi-device interactive web & approval system that ships 3× faster',
          promptAr: 'أطلق موقعاً تفاعلياً ونظام اعتماد متعدد الأجهزة يختصر زمن التنفيذ ٣ أضعاف',
          img: 'assets/works/p10-relay-sys/g_03.webp',
          projectId: 'sys-relay',
          capEn: 'RELAY · Multi-Device Studio Ecosystem',
          capAr: 'ريلاي · تزامن اللابتوب والجوال'
        }
      ],
      consoleItems: [
        {
          titleEn: '01 · Structured Brief Intake',
          titleAr: '01 · استقبال البريف المنظّم',
          subEn: 'Every message or call becomes a complete brief with zero missing inputs',
          subAr: 'كل طلب أو اجتماع يتحوّل لبريف متكامل بدون نواقص من اليوم الأول',
          img: 'assets/works/p10-relay-sys/g_09.webp',
          projectId: 'sys-relay',
          metaEn: 'Stage 01 · RELAY Intake UI · Open full case study →',
          metaAr: 'المرحلة 01 · واجهة البريف · افتح المشروع ←'
        },
        {
          titleEn: '02 · Autonomous AI Agents Running',
          titleAr: '02 · الوكلاء الذكيون يجهّزون المخرجات',
          subEn: 'Parallel agents produce drafts, checks, and comparisons in minutes',
          subAr: 'وكلاء يعملون بالتوازي لتجهيز المسودات والمقارنات والفحوصات في دقائق',
          img: 'assets/works/p10-relay-sys/g_07.webp',
          projectId: 'sys-relay',
          metaEn: 'Stage 02 · Live Agents Pipeline · Open full case study →',
          metaAr: 'المرحلة 02 · خط إنتاج الوكلاء · افتح المشروع ←'
        },
        {
          titleEn: '03 · Team Decision Round ("Your Turn")',
          titleAr: '03 · جولة قرار الفريق («دورك»)',
          subEn: 'Turquoise signal highlights only what needs human taste & sign-off',
          subAr: 'إشارة فيروزية واحدة تبرز فقط ما ينتظر قرارك البشري واعتمادك',
          img: 'assets/works/p10-relay-sys/g_06.webp',
          projectId: 'sys-relay',
          metaEn: 'Stage 03 · Visual Approval Board · Open full case study →',
          metaAr: 'المرحلة 03 · لوحة الاعتماد البصري · افتح المشروع ←'
        },
        {
          titleEn: '04 · Organized 3D & Asset Delivery',
          titleAr: '04 · التسليم المنظّم ومجسّمات 3D',
          subEn: 'Final verified files, 3D views, and archives packaged automatically',
          subAr: 'ملفات نهائية مفحوصة ومخرجات 3D وأرشيف منظّم جاهز للتسليم',
          img: 'assets/works/p10-relay-sys/g_08.webp',
          projectId: 'sys-relay',
          metaEn: 'Stage 04 · Final Delivery Pack · Open full case study →',
          metaAr: 'المرحلة 04 · حزمة التسليم النهائي · افتح المشروع ←'
        }
      ],
      worksFilter: 'partners'
    }
  };

  var cfg = CONFIGS[pageType] || CONFIGS.all;

  /* ------------------------------------------------------------------------
     1. MOUNT WEBGL2 DRONE-LIGHT PARTICLE MORPH ENGINE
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
     2. SCROLL-DRIVEN MORPH DIRECTOR + STORIES PROGRESS + 4K MATERIALIZE
     ------------------------------------------------------------------------ */
  var runwayEl = document.getElementById('st-morph-runway');
  var storiesEl = document.getElementById('st-stories');
  var actKickerEl = document.getElementById('st-act-kicker');
  var actTitleEl = document.getElementById('st-act-title');
  var actBodyEl = document.getElementById('st-act-body');
  var actPromptEl = document.getElementById('st-act-prompt');
  var actCopyEl = document.getElementById('st-act-copy');
  var matCardEl = document.getElementById('st-mat-card');
  var matImgEl = document.getElementById('st-mat-img');
  var matCapEl = document.getElementById('st-mat-cap');
  var matBadgeEl = document.getElementById('st-mat-badge');

  var acts = cfg.acts;
  var segEls = [];
  var activeActIdx = -1;
  var floatPillEl = document.querySelector('.st-float-pill');

  // Preload all morph act & console images immediately so rapid scroll never shows stale frames
  var preloadedImgs = [];
  acts.forEach(function (a) {
    var im = new Image();
    im.decoding = 'async';
    im.src = asset(a.img);
    preloadedImgs.push(im);
  });
  if (cfg.consoleItems) {
    cfg.consoleItems.forEach(function (c) {
      var im = new Image();
      im.decoding = 'async';
      im.src = asset(c.img);
      preloadedImgs.push(im);
    });
  }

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
        var target = top + ((idx + 0.52) / acts.length) * span;
        window.scrollTo({ top: Math.round(target), behavior: 'smooth' });
      });
    });
  }

  function applyActContent(idx) {
    idx = Math.max(0, Math.min(acts.length - 1, idx));
    var a = acts[idx];
    var ar = isAr();
    if (actCopyEl) actCopyEl.style.setProperty('--act-accent', a.accent);
    if (matCardEl) {
      matCardEl.style.setProperty('--act-accent', a.accent);
      matCardEl.setAttribute('data-open-project', a.projectId);
    }
    if (actKickerEl) actKickerEl.innerHTML = '<span class="st-act-dot"></span><span>' + (ar ? a.kickerAr : a.kickerEn) + '</span>';
    if (actTitleEl) actTitleEl.textContent = ar ? a.titleAr : a.titleEn;
    if (actBodyEl) actBodyEl.textContent = ar ? a.bodyAr : a.bodyEn;
    if (actPromptEl) actPromptEl.textContent = ar ? a.promptAr : a.promptEn;
    if (matImgEl) {
      var nextSrc = asset(a.img);
      if (matImgEl.getAttribute('data-src') !== nextSrc) {
        matImgEl.setAttribute('data-src', nextSrc);
        var cached = preloadedImgs.find(function (im) { return im.getAttribute('src') === nextSrc && im.complete && im.naturalWidth > 0; });
        if (cached) {
          matImgEl.style.opacity = '1';
          matImgEl.src = nextSrc;
        } else {
          matImgEl.style.opacity = '0';
          matImgEl.onload = function () {
            if (matImgEl.getAttribute('data-src') === nextSrc) matImgEl.style.opacity = '1';
          };
          matImgEl.src = nextSrc;
        }
      }
      matImgEl.alt = ar ? a.capAr : a.capEn;
    }
    if (matCapEl) matCapEl.textContent = ar ? a.capAr : a.capEn;
    if (matBadgeEl) matBadgeEl.textContent = ar ? 'افتح المشروع ←' : 'Open Case Study →';
  }

  function updateMorphOnScroll() {
    if (!engine) return;
    var vh = window.innerHeight || 900;
    var vw = window.innerWidth || 1440;
    var isMob = vw < 900;
    var sy = window.scrollY || 0;

    if (floatPillEl) {
      floatPillEl.classList.toggle('is-visible', sy > vh * 0.52);
    }

    if (!runwayEl) {
      engine.setTransition(0, 0, 0, { shiftX: 0, fade: 1, scale: 1 });
      return;
    }

    var rRect = runwayEl.getBoundingClientRect();
    var span = Math.max(1, runwayEl.offsetHeight - vh);
    var heroOutP = clamp01(sy / Math.max(1, vh * 0.92));
    var runP = clamp01(-rRect.top / span);

    // Phase 1: Hero Skyline (Jeddah Waterfront) -> Morph smoothly into Act 0 3D Shape as runway enters!
    if (rRect.top > 0) {
      var dirShift = isMob ? 0 : (isAr() ? -0.46 : 0.46);
      var jeddahAlpha = Math.pow(Math.max(0, 1 - heroOutP * 1.18), 1.35);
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
      if (matCardEl) matCardEl.classList.remove('is-materialized');
      segEls.forEach(function (s) { s.style.setProperty('--v', '0'); });
      return;
    }

    // Phase 3: Past runway -> smoothly fade WebGL2 drone canvas out so below-the-fold is pure crisp #000!
    if (rRect.bottom < vh) {
      var exitFade = clamp01(rRect.bottom / Math.max(1, vh * 0.85));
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

    // Phase 2: Inside "In Action" Sticky Morph Showcase!
    var scaled = runP * acts.length;
    var actIdx = Math.min(acts.length - 1, Math.floor(scaled));
    var localP = scaled - actIdx; // 0..1 inside this act

    if (actIdx !== activeActIdx) {
      activeActIdx = actIdx;
      applyActContent(actIdx);
    }

    segEls.forEach(function (s, i) {
      var fill = i < actIdx ? 1 : (i === actIdx ? clamp01(localP) : 0);
      s.style.setProperty('--v', fill.toFixed(3));
    });

    // Morph happens smoothly in the final 24% of each act -> bursts into next 3D shape!
    var nextIdx = Math.min(acts.length - 1, actIdx + 1);
    var morphT = actIdx < acts.length - 1 ? clamp01((localP - 0.76) / 0.24) : 0;
    var dirShiftX = isMob ? 0 : (isAr() ? -0.48 : 0.48);

    // Real 4K Project Photo materializes out of the 3D Drone Lights during localP 0.34 .. 0.74!
    var showPhoto = localP > 0.34 && localP < 0.76;
    if (matCardEl) {
      matCardEl.classList.toggle('is-materialized', showPhoto);
    }

    // Subtle dimming of particles slightly behind materialized 4K photo so photo pops crystal-clear, then full flare on vortex morph!
    var pFade = showPhoto ? 0.42 : 1.0;
    engine.setTransition(acts[actIdx].shapeIdx, acts[nextIdx].shapeIdx, morphT, {
      shiftX: dirShiftX,
      rotY: 0.28 + localP * 0.45,
      scale: isMob ? 0.78 : 0.92,
      fade: pFade,
      heroBg: 0
    });
  }

  var scrollRaf = 0;
  function onScroll() {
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
     3. HANDS-ON INTERACTIVE STUDIO CONSOLE
     ------------------------------------------------------------------------ */
  var conControlsEl = document.getElementById('st-console-controls');
  var conImgEl = document.getElementById('st-con-img');
  var conMediaEl = document.getElementById('st-con-media');
  var conFootTitleEl = document.getElementById('st-con-foot-title');
  var conFootMetaEl = document.getElementById('st-con-foot-meta');
  var conIdx = 0;

  function renderConsole() {
    if (!conControlsEl || !cfg.consoleItems) return;
    var ar = isAr();
    conControlsEl.innerHTML = cfg.consoleItems.map(function (item, i) {
      var act = i === conIdx ? ' is-active' : '';
      return (
        '<button type="button" class="st-con-btn' + act + '" data-con-idx="' + i + '">' +
          '<span class="st-con-btn-main">' +
            '<span class="st-con-btn-title">' + (ar ? item.titleAr : item.titleEn) + '</span>' +
            '<span class="st-con-btn-sub">' + (ar ? item.subAr : item.subEn) + '</span>' +
          '</span>' +
          '<span class="st-con-pulse" aria-hidden="true"></span>' +
        '</button>'
      );
    }).join('');
    var cur = cfg.consoleItems[conIdx] || cfg.consoleItems[0];
    if (conImgEl) {
      conImgEl.src = asset(cur.img);
      conImgEl.alt = ar ? cur.titleAr : cur.titleEn;
    }
    if (conMediaEl) conMediaEl.setAttribute('data-open-project', cur.projectId);
    if (conFootTitleEl) conFootTitleEl.textContent = ar ? cur.titleAr : cur.titleEn;
    if (conFootMetaEl) conFootMetaEl.textContent = ar ? cur.metaAr : cur.metaEn;
  }

  if (conControlsEl) {
    conControlsEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-con-idx]');
      if (!btn) return;
      conIdx = parseInt(btn.getAttribute('data-con-idx'), 10) || 0;
      renderConsole();
    });
    renderConsole();
  }

  /* ------------------------------------------------------------------------
     4. DRONE-LIGHT DOT-MATRIX PROJECT GALLERY (POWERED BY SHARED BJ_PROJECTS!)
     ------------------------------------------------------------------------ */
  var droneGridEl = document.getElementById('st-drone-grid');
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-st-filter]'));
  var activeCat = 'all';

  var ROUTE_SETS = {
    all: ['arch-athar', 'brand-forma', 'arch-naseem', 'sys-makeodd', 'brand-mavna', 'arch-riwaq', 'brand-phvse', 'sys-relay', 'arch-madar', 'brand-relay'],
    developers: ['arch-athar', 'arch-naseem', 'arch-riwaq', 'arch-madar', 'brand-mavna'],
    brands: ['brand-forma', 'brand-mavna', 'brand-phvse', 'brand-relay', 'sys-makeodd'],
    partners: ['sys-relay', 'sys-makeodd', 'brand-relay', 'arch-madar', 'brand-forma']
  };

  function renderDroneGallery() {
    if (!droneGridEl) return;
    var allProjs = window.BJ_PROJECTS || [];
    if (!allProjs.length) {
      setTimeout(renderDroneGallery, 60);
      return;
    }
    var ar = isAr();
    var ids = ROUTE_SETS[cfg.worksFilter] || ROUTE_SETS.all;
    var map = {};
    allProjs.forEach(function (p) { map[p.id] = p; });
    var list = ids.map(function (id) { return map[id]; }).filter(Boolean).filter(function (p) {
      return activeCat === 'all' || p.cat === activeCat;
    });

    filterBtns.forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-st-filter') === activeCat);
    });

    droneGridEl.innerHTML = list.map(function (p, i) {
      var title = ar ? p.titleAr : p.titleEn;
      var cat = ar ? p.catAr : p.catEn;
      var hook = ar ? p.hookAr : p.hookEn;
      var cnt = p.gallery ? p.gallery.length : 1;
      var arUnit = (cnt >= 3 && cnt <= 10) ? 'لقطات' : 'لقطة';
      var cntLbl = ar ? (cnt + ' ' + arUnit) : (cnt + ' plates');
      var num = (i + 1 < 10 ? '0' : '') + (i + 1);
      return (
        '<article class="st-drone-card" tabindex="0" role="button" data-open-project="' + p.id + '" aria-label="' + title + '">' +
          '<div class="st-drone-media">' +
            '<span class="st-drone-idx" dir="ltr">' + num + '</span>' +
            '<span class="st-drone-count">' + cntLbl + '</span>' +
            '<img src="' + asset(p.cover) + '" alt="' + title + '" loading="lazy" decoding="async" />' +
            '<span class="st-drone-dots" aria-hidden="true"></span>' +
            '<span class="st-drone-scan" aria-hidden="true"></span>' +
          '</div>' +
          '<div class="st-drone-body">' +
            '<div class="st-drone-top">' +
              '<h3 class="st-drone-title">' + title + '</h3>' +
              '<span class="st-drone-cat">' + cat + '</span>' +
            '</div>' +
            '<p class="st-drone-hook">' + hook + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      activeCat = b.getAttribute('data-st-filter') || 'all';
      renderDroneGallery();
    });
  });

  renderDroneGallery();

  /* ------------------------------------------------------------------------
     5. FAQ ACCORDION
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
     6. SYNC ON LANGUAGE TOGGLE (CALLED FROM site.js!)
     ------------------------------------------------------------------------ */
  window.BJ_SYNC_STUDIO_LANG = function () {
    applyActContent(Math.max(0, activeActIdx));
    renderConsole();
    renderDroneGallery();
    updateMorphOnScroll();
  };
})();
