/* ==========================================================================
   BAHAA JAHA — COMMERCIAL PORTFOLIO ENGINE (2026)
   - Arabic (RTL) Default + Instant EN / ع Toggle (Preserves Exact Scroll Position!)
   - 9 Flagship Curated Real Projects + Instant Category Filter Tabs
   - Slide-Over Project Drawer with Pre-Filled Project-Specific WhatsApp CTA
   - 3 CRM Landing Routes (/developers, /brands, /partners) Sharing 1 Engine
   - 2-Click Interactive Closing Box (WhatsApp + 1-Field Quick Callback)
   ========================================================================== */
(function () {
  'use strict';

  var WA_PHONE = '966582707520';
  var html = document.documentElement;
  var rootPrefix = html.getAttribute('data-asset-prefix') || '.';
  var crmRoute = html.getAttribute('data-crm-route') || 'main';
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function asset(rel) {
    return rootPrefix.replace(/\/$/, '') + '/' + rel.replace(/^\.?\//, '');
  }

  /* ------------------------------------------------------------------------
     1. CURATED FLAGSHIP REAL PROJECTS (9 WORKS — ZERO WEAK LINKS)
     ------------------------------------------------------------------------ */
  var PROJECTS = [
    {
      id: 'crown-prince-facade',
      cat: 'arch',
      statusAr: 'مشروع سكني · واجهات 3D',
      statusEn: 'Residential · 3D Facade',
      catAr: 'عمارة وواجهات',
      catEn: 'Architecture & Facades',
      titleAr: 'واجهة مسكن ولي العهد',
      titleEn: 'Crown Prince Residence',
      hookAr: 'خصوصية نهارية كاملة وهيبة حجرية وإضاءة معمارية ترفع قيمة العقار ليلاً.',
      hookEn: 'Daytime privacy paired with sculptural limestone and nocturnal architectural lighting.',
      challengeAr: 'تحويل واجهة سكنية تقليدية إلى حضور معماري فاخر يوازن بين الخصوصية السعودية والجاذبية الفورية.',
      challengeEn: 'Elevating a conventional residential elevation into a prestige facade balancing Saudi privacy and curb value.',
      solutionAr: 'تكوين كتلي نظيف من الحجر الطبيعي وشرائح الخشب العمودية مع إضاءة مخفية مدروسة لليل والنهار.',
      solutionEn: 'Clean limestone massing paired with vertical timber slats and calibrated day-to-night architectural grazing.',
      deliverablesAr: 'تصميم الواجهة الكامل · بدائل السور والمدخل · لقطات 3D نهارية وليلية للتسويق والتنفيذ',
      deliverablesEn: 'Full facade design · Gate & forecourt options · Photoreal day & night 3D visuals',
      tagsAr: ['واجهة حجرية', 'إضاءة ليلية', 'ريندر تسويقي'],
      tagsEn: ['Limestone Facade', 'Night Lighting', 'Sales 3D'],
      cover: 'assets/works/arch-cp-night.webp',
      gallery: [
        'assets/works/arch-cp-night.webp',
        'assets/works/arch-cp-closed.webp',
        'assets/works/arch-cp-courtyard.webp',
        'assets/works/arch-cp-xray.webp'
      ]
    },
    {
      id: 'mavna-majlis',
      cat: 'arch',
      statusAr: 'دراسة تصميمية / Design Concept',
      statusEn: 'Design Concept',
      catAr: 'عمارة وواجهات',
      catEn: 'Architecture & Facades',
      titleAr: 'فيلا المجلس والفناء — مافنا',
      titleEn: 'MAVNA Majlis & Courtyard',
      hookAr: 'ضيافة سعودية معاصرة تربط المجلس بالحوش وظلال المشربية في تجربة معيشية دافئة.',
      hookEn: 'Contemporary Saudi hospitality linking the majlis to a shaded stone courtyard.',
      challengeAr: 'خلق مجلس عائلي وضيوفي حديث يتنفس بضوء الشمس الطبيعي دون التفريط بالوقار والخصوصية.',
      challengeEn: 'Designing a contemporary Saudi majlis bathed in filtered daylight without sacrificing gravitas or privacy.',
      solutionAr: 'ربط بصري مفتوح مع الفناء الداخلي، مشربيات معدنية دقيقة، وتناغم خامات الحجر والخشب الطبيعي.',
      solutionEn: 'Direct visual continuity with the inner courtyard, fine metal mashrabiya screens, and warm natural stone.',
      deliverablesAr: 'التوزيع المعماري · التصميم الداخلي للمجلس · لوحة الخامات والمواد الجاهزة للتنفيذ',
      deliverablesEn: 'Spatial layout · Majlis interior design · Buildable materials & finishes schedule',
      tagsAr: ['عمارة داخلية', 'مجلس سعودي', 'جدول خامات'],
      tagsEn: ['Interior Architecture', 'Saudi Majlis', 'Materials BOQ'],
      cover: 'assets/works/arch-mavna-majlis.webp',
      gallery: [
        'assets/works/arch-mavna-majlis.webp',
        'assets/works/arch-mavna-facade.webp',
        'assets/works/arch-mavna-courtyard.webp',
        'assets/works/arch-mavna-screen.webp',
        'assets/works/arch-mavna-materials.webp'
      ]
    },
    {
      id: 'forma-studio',
      cat: 'brand',
      statusAr: 'هوية مكتملة · مطبوعات',
      statusEn: 'Full Brand System',
      catAr: 'هويات وتغليف',
      catEn: 'Identities & Packaging',
      titleAr: 'هوية استوديو فورما (FORMA)',
      titleEn: 'FORMA Studio Brand World',
      hookAr: 'شعار هندسي وقصّات بارزة بحافة قرمزية تفرض هيبة العلامة وتبرر تسعيرها العالي.',
      hookEn: 'Precision geometric mark and vermilion-edged die-cut print built to command premium pricing.',
      challengeAr: 'بناء هوية استوديو إبداعي تبتعد عن الرتابة وتُقنع عملاء الصفقات الكبيرة من أول بطاقة أو عرض.',
      challengeEn: 'Creating a studio brand with unmistakable physical presence that wins high-ticket trust at first touch.',
      solutionAr: 'نظام تباين صارم (أسود مطفي + برتقالي قرمزي حاد)، قصّات هندسية ملموسة، ودليل تطبيقات شامل.',
      solutionEn: 'High-contrast matte obsidian & vermilion system, tactile die-cut stationery, and strict brand architecture.',
      deliverablesAr: 'الشعار والهوية البصرية · مطبوعات وحفر بارز · ملفات مطابع ودليل استخدام كامل',
      deliverablesEn: 'Logo & visual system · Tactile print & packaging · Production-ready brand masters',
      tagsAr: ['هوية بصرية', 'تغليف ومطبوعات', 'دليل علامة'],
      tagsEn: ['Brand Identity', 'Tactile Print', 'Brand Guide'],
      cover: 'assets/works/brand-forma-1.webp',
      gallery: [
        'assets/works/brand-forma-1.webp',
        'assets/works/brand-forma-2.webp',
        'assets/works/brand-forma-3.webp'
      ]
    },
    {
      id: 'villa-courtyard-pool',
      cat: 'arch',
      statusAr: 'دراسة تصميمية / Design Concept',
      statusEn: 'Design Concept',
      catAr: 'عمارة وواجهات',
      catEn: 'Architecture & Facades',
      titleAr: 'فيلا الحوش والمسبح',
      titleEn: 'Sunlit Courtyard Pool Villa',
      hookAr: 'امتداد الصالة نحو المسبح عبر بوابات زجاجية سوداء تبيع أسلوب الحياة قبل الحفر.',
      hookEn: 'Indoor-outdoor living framed by slim black-steel glazing built to sell off-plan.',
      challengeAr: 'تصميم فيلا سكنية للمطورين العقاريين تخطف المشتري بصرياً وتبرّر سعراً أعلى للمتر في السوق.',
      challengeEn: 'Designing a developer villa that immediately commands higher price-per-square-meter off-plan.',
      solutionAr: 'فتح الواجهة الداخلية بالكامل على المسبح مع كتل حجرية وخشبية متداخلة ودراسة ظل نهارية حقيقية.',
      solutionEn: 'Seamless pool-edge living room, interlocking stone & timber volumes, and Gulf daylight calibration.',
      deliverablesAr: 'تصميم الفيلا والفناء · لقطات تسويق عقاري 3D · تصور المعيشة الداخلية والخارجية',
      deliverablesEn: 'Villa & pool architecture · Off-plan marketing 3D · Interior-exterior visualization',
      tagsAr: ['فلل فاخرة', 'تسويق عقاري 3D', 'تصميم فناء'],
      tagsEn: ['Luxury Villa', 'Developer 3D', 'Courtyard Design'],
      cover: 'assets/works/arch-v2-pool.webp',
      gallery: [
        'assets/works/arch-v2-pool.webp',
        'assets/works/arch-v2-living.webp',
        'assets/works/arch-v2-exterior.webp'
      ]
    },
    {
      id: 'jaha-architecture',
      cat: 'brand',
      statusAr: 'هوية معمارية متكاملة',
      statusEn: 'Architectural Brand',
      catAr: 'هويات وتغليف',
      catEn: 'Identities & Packaging',
      titleAr: 'جاها للعمارة (JAHA)',
      titleEn: 'JAHA Architectural Craft',
      hookAr: 'توقيع خطي حيّ («المكان يبدأ بخط») محفور على الخشب والجلد والورق القطني.',
      hookEn: 'Hand-crafted signature mark executed across oak, leather, and cotton debossing.',
      challengeAr: 'ترجمة الحرفية المعمارية الهادئة إلى هوية ملموسة تعكس الفخامة دون صخب بصري.',
      challengeEn: 'Translating architectural discipline into a tactile brand world without visual noise.',
      solutionAr: 'ابتكار علامة خطية خاصة متكاملة مع خامات البناء الفعلية (خشب، حجر، معدن، ورق قطني).',
      solutionEn: 'Bespoke linear mark paired directly with physical construction materials and blind debossing.',
      deliverablesAr: 'الشعار والتوقيع الخاص · تطبيقات الخامات والمطبوعات · منظومة الهوية الكاملة',
      deliverablesEn: 'Signature mark · Material & print applications · Complete visual identity system',
      tagsAr: ['توقيع خاص', 'خامات فاخرة', 'هوية مكاتب'],
      tagsEn: ['Signature Mark', 'Luxury Materials', 'Firm Identity'],
      cover: 'assets/works/brand-jaha-2.webp',
      gallery: [
        'assets/works/brand-jaha-2.webp',
        'assets/works/brand-jaha-1.webp',
        'assets/works/brand-jaha-3.webp'
      ]
    },
    {
      id: 'make-odd',
      cat: 'sys',
      statusAr: 'منصّة رقمية وهوية',
      statusEn: 'Digital Platform & Brand',
      catAr: 'أنظمة وتجارب رقمية',
      catEn: 'AI & Digital Systems',
      titleAr: 'منصّة ميك أود (Make Odd)',
      titleEn: 'Make Odd Studio Platform',
      hookAr: 'مساحة عمل عربية وتجربة رقمية تفاعلية بشخصية 3D تختصر رحلة العميل من الفكرة للتنفيذ.',
      hookEn: 'Arabic-first interactive studio platform with a 3D mascot compressing brief-to-launch.',
      challengeAr: 'بناء واجهة رقمية تجمع إدارة المشاريع، الهوية، والمحتوى في تجربة عربية جذابة وسريعة الإقناع.',
      challengeEn: 'Building an Arabic-first workspace unifying brand, web, and delivery into one fast experience.',
      solutionAr: 'تصميم تجربة مستخدم واضحة، هوية جريئة بشخصية 3D مميزة، وتدفق سريع يحوّل الزائر لطلب فوري.',
      solutionEn: 'Clean conversion UX, bold 3D character identity, and frictionless start-your-project flow.',
      deliverablesAr: 'تصميم تجربة المستخدم UX/UI · الموقع التفاعلي · الهوية البصرية والشخصية ثلاثية الأبعاد',
      deliverablesEn: 'UX/UI product design · Interactive web platform · Brand world & 3D character',
      tagsAr: ['منصة ويب', 'تجربة UX عربية', 'شخصية 3D'],
      tagsEn: ['Web Platform', 'Arabic UX', '3D Mascot'],
      cover: 'assets/works/sys-makeodd-1.webp',
      gallery: [
        'assets/works/sys-makeodd-1.webp',
        'assets/works/brand-make-odd-1.webp',
        'assets/works/sys-makeodd-2.webp',
        'assets/works/sys-makeodd-3.webp'
      ]
    },
    {
      id: 'mavna-brand-system',
      cat: 'brand',
      statusAr: 'هوية وبروفايل شركة',
      statusEn: 'Corporate Identity',
      catAr: 'هويات وتغليف',
      catEn: 'Identities & Packaging',
      titleAr: 'هوية وبروفايل مافنا (MAVNA)',
      titleEn: 'MAVNA Identity & Monograph',
      hookAr: 'هوية مقاولات وتطوير عقاري بأدوات موقع حقيقية وبروفايل يحسم ثقة المناقصات.',
      hookEn: 'Real-estate & build identity anchored in physical site craft and tender-winning monographs.',
      challengeAr: 'إخراج شركة تطوير ومقاولات من القالب التقليدي إلى براند معماري موثوق يرفع قيمتها أمام المستثمرين.',
      challengeEn: 'Moving a real-estate developer out of generic corporate templates into an architectural brand.',
      solutionAr: 'هوية هندسية حادة ممتدة من أدوات الموقع الميدانية إلى كتاب المشاريع وقوالب العروض الاستثمارية.',
      solutionEn: 'Sharp geometric identity spanning site gear, architectural monographs, and investor pitch decks.',
      deliverablesAr: 'الهوية البصرية الكاملة · بروفايل الشركة وكتاب المشاريع · قوالب العروض والمطبوعات',
      deliverablesEn: 'Complete brand identity · Company monograph · Investor & tender presentation kit',
      tagsAr: ['تطوير عقاري', 'بروفايل شركة', 'هوية ميدانية'],
      tagsEn: ['Real Estate Brand', 'Company Profile', 'Site Collateral'],
      cover: 'assets/works/brand-mavna-brand-2.webp',
      gallery: [
        'assets/works/brand-mavna-brand-2.webp',
        'assets/works/brand-mavna-brand-1.webp'
      ]
    },
    {
      id: 'relay-system',
      cat: 'sys',
      statusAr: 'نظام رقمي وواجهات AI',
      statusEn: 'AI Review System',
      catAr: 'أنظمة وتجارب رقمية',
      catEn: 'AI & Digital Systems',
      titleAr: 'نظام ريلاي (RELAY)',
      titleEn: 'RELAY Creative Operating UI',
      hookAr: 'واجهات تشغيل ومراجعة عربية فائقة الوضوح لإدارة المخرجات الإبداعية والقرارات الفورية.',
      hookEn: 'High-clarity Arabic review and production operating interface across studio screens.',
      challengeAr: 'تشتت مراجعة الملفات الإبداعية والمعمارية بين رسائل متفرقة يبطّئ الاعتماد ويكلف وقتاً ومالاً.',
      challengeEn: 'Eliminating scattered creative feedback loops that delay client sign-off and production.',
      solutionAr: 'تصميم نظام شاشات مظلم عالي التباين يعرض الخيارات والمراحل بوضوح فوري بالعربية والإنجليزية.',
      solutionEn: 'High-contrast dark operating interface built for rapid bilingual review and client approval.',
      deliverablesAr: 'تصميم واجهات النظام UI/UX · نظام التصميم (Design System) · الهوية التشغيلية',
      deliverablesEn: 'System UI/UX · Component design tokens · Operational brand language',
      tagsAr: ['أنظمة AI', 'واجهات تشغيل', 'عربي RTL'],
      tagsEn: ['AI Workflow', 'Product UI', 'Arabic RTL'],
      cover: 'assets/works/brand-relay-1.webp',
      gallery: [
        'assets/works/brand-relay-1.webp',
        'assets/works/sys-relay-1.webp',
        'assets/works/brand-relay-2.webp',
        'assets/works/sys-relay-2.webp'
      ]
    },
    {
      id: 'phvse-bsnslab',
      cat: 'brand',
      statusAr: 'براندات جريئة · 3D',
      statusEn: 'Bold Venture Brands',
      catAr: 'هويات وتغليف',
      catEn: 'Identities & Packaging',
      titleAr: 'فيز وبزنس لاب (PHVSE / BSNS LAB)',
      titleEn: 'PHVSE & BSNS LAB',
      hookAr: 'هويات شبابية جريئة وشخصيات 3D تخطف الانتباه في السوشل وتبني مجتمعاً حول البراند.',
      hookEn: 'High-energy venture identities and custom 3D characters engineered to dominate social feeds.',
      challengeAr: 'إطلاق علامات تجارية في سوق مزدحم تتطلب تميّزاً بصرياً فورياً يُحفظ من أول نظرة.',
      challengeEn: 'Launching new ventures in crowded feeds where instant visual memorability decides growth.',
      solutionAr: 'رموز بصرية صارخة، تغليف ومنتجات ملموسة، وشخصيات 3D جاهزة للحملات والإعلانات.',
      solutionEn: 'Unmistakable graphic marks, physical merchandise/packaging, and campaign-ready 3D mascots.',
      deliverablesAr: 'الهوية البصرية الجريئة · تصميم المنتجات والتغليف · شخصيات 3D وأنظمة الإطلاق',
      deliverablesEn: 'Bold visual identity · Physical product & packaging · 3D character & launch system',
      tagsAr: ['براندينق جريء', 'منتجات وتغليف', 'شخصيات 3D'],
      tagsEn: ['Bold Branding', 'Packaging & Merch', '3D Characters'],
      cover: 'assets/works/brand-phvse-1.webp',
      gallery: [
        'assets/works/brand-phvse-1.webp',
        'assets/works/brand-phvse-2.webp',
        'assets/works/brand-bsns-lab-1.webp',
        'assets/works/brand-bsns-lab-2.webp'
      ]
    }
  ];

  // Dedicated Track Work Sets (Main shows all 9; each track landing page shows its focused flagship works!)
  var ROUTE_ORDER = {
    main: [
      'crown-prince-facade', 'forma-studio', 'mavna-majlis', 'make-odd',
      'villa-courtyard-pool', 'jaha-architecture', 'mavna-brand-system', 'relay-system', 'phvse-bsnslab'
    ],
    developers: [
      'crown-prince-facade', 'mavna-majlis', 'villa-courtyard-pool', 'jaha-architecture', 'mavna-brand-system'
    ],
    brands: [
      'forma-studio', 'phvse-bsnslab', 'jaha-architecture', 'mavna-brand-system', 'make-odd'
    ],
    partners: [
      'relay-system', 'make-odd', 'forma-studio', 'crown-prince-facade', 'mavna-brand-system'
    ]
  };

  function orderedProjects() {
    var ids = ROUTE_ORDER[crmRoute] || ROUTE_ORDER.main;
    var map = {};
    PROJECTS.forEach(function (p) { map[p.id] = p; });
    return ids.map(function (id) { return map[id]; }).filter(Boolean);
  }

  function currentLang() {
    return html.getAttribute('data-lang') || 'ar';
  }

  function buildWaUrl(text) {
    return 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(text);
  }

  /* ------------------------------------------------------------------------
     2. LANGUAGE SWITCH (AR RTL DEFAULT <-> EN LTR — PRESERVES SCROLL EXACTLY!)
     ------------------------------------------------------------------------ */
  function setLang(lang, keepScroll) {
    var next = lang === 'en' ? 'en' : 'ar';
    var savedY = window.scrollY;
    html.setAttribute('data-lang', next);
    html.setAttribute('lang', next);
    html.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr');

    var titleMap = {
      main: { ar: 'بهاء جاها — المكان · الهوية · الأنظمة الذكية', en: 'Bahaa Jaha — Spaces · Identities · AI Systems' },
      developers: { ar: 'بهاء جاها للمطورين العقاريين — واجهات وفلل وهويات تبيع قبل الحفر', en: 'Bahaa Jaha for Developers — Architecture & Brands That Sell Off-Plan' },
      brands: { ar: 'بهاء جاها للمشاريع التجارية — هويات ومكان يرفع قيمة براندك', en: 'Bahaa Jaha for Brands — Bold Identities & Commercial Spaces' },
      partners: { ar: 'بهاء جاها لشركاء العقار والهندسة — ذراعك الإبداعي والتقني', en: 'Bahaa Jaha for Partners — Creative, 3D & AI Execution Arm' },
      book: { ar: 'بهاء جاها — احجز استشارة مجانية', en: 'Bahaa Jaha — Book a Free Consultation' }
    };
    var tm = titleMap[crmRoute] || titleMap.main;
    document.title = next === 'ar' ? tm.ar : tm.en;

    try { localStorage.setItem('bj_site_lang', next); } catch (e) {}

    renderWorks(activeFilter);
    renderHeroStrip();
    syncClosingWhatsApp();
    if (typeof syncShowcaseLang === 'function') syncShowcaseLang();
    if (typeof syncBookerLang === 'function') syncBookerLang();
    if (callbackInput) {
      callbackInput.setAttribute(
        'placeholder',
        next === 'ar'
          ? 'الاسم + رقم الجوال (مثال: محمد 05XXXXXXXX)'
          : 'Name + Phone (e.g. Mohammed +966 5X XXX XXXX)'
      );
    }
    if (openProjectId) renderDrawerContent(openProjectId);

    if (keepScroll) {
      requestAnimationFrame(function () {
        window.scrollTo({ top: savedY, behavior: 'instant' });
      });
    }
  }

  // Respect URL ?lang=en|ar first, else saved preference, else Arabic default (Saudi Mobile-First!)
  var urlLang = new URLSearchParams(window.location.search).get('lang');
  var initLang = 'ar';
  if (urlLang === 'en' || urlLang === 'ar') {
    initLang = urlLang;
  } else {
    try {
      var stored = localStorage.getItem('bj_site_lang');
      if (stored === 'en' || stored === 'ar') initLang = stored;
    } catch (e) {}
  }

  document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(currentLang() === 'ar' ? 'en' : 'ar', true);
    });
  });

  /* ------------------------------------------------------------------------
     3. AWWWARDS-GRADE CINEMA SCROLL CHOREOGRAPHY ENGINE
        - Spring-damped scroll inertia (liquid silk on mouse wheel & trackpad)
        - Decoupled fast-shrink BAHAA JAHA logo dock (never drags big over face!)
        - 3D Figurine continuous spin + subtle dolly-in + cover-sheet depth recession
        - 3 Editorial Chapters with staggered per-line kinetic reveal & optical rack-focus blur
     ------------------------------------------------------------------------ */
  var headerEl = document.querySelector('.bj-header');
  var spinCanvas = document.getElementById('bj-spin-canvas');
  var spinRunway = document.getElementById('bj-tbp-runway');
  var tbpSticky = document.getElementById('bj-tbp-sticky');
  var spinStage = document.getElementById('bj-spin-stage');
  var studioAura = document.getElementById('bj-studio-aura');
  var morphLogo = document.getElementById('bj-morph-logo');
  var morphLogoImg = morphLogo ? morphLogo.querySelector('img') : null;
  var logoSubEl = document.getElementById('bj-logo-sub');
  var beatEls = Array.prototype.slice.call(document.querySelectorAll('[data-beat]'));
  var railSegs = Array.prototype.slice.call(document.querySelectorAll('[data-rail] i'));
  var chapterRailEl = document.getElementById('bj-chapter-rail');
  var spinDegEl = document.getElementById('bj-spin-deg');
  var heroHudEl = document.getElementById('bj-hero-hud');
  var toyPills = Array.prototype.slice.call(document.querySelectorAll('[data-toy-variant]'));

  // Cache staggered children per beat for zero-GC 120fps animation
  var beatStaggers = beatEls.map(function (el) {
    return Array.prototype.slice.call(el.querySelectorAll('[data-stagger]'));
  });

  var FRAME_COUNT = 60;
  var TOTAL_ROTATIONS = 2.5; // Continuous smooth spin across the entire hero scroll!
  var activeVariant = 'dark'; // Permanently locked to Dark 3D figurine!
  var frameCache = { light: new Array(FRAME_COUNT), dark: new Array(FRAME_COUNT) };
  var preloadedVariants = { light: false, dark: false };
  var smoothScrolled = -1;
  var targetScrolled = 0;
  var currentTurnF = 0;
  var lastDrawnIdx = -1;
  var lastDrawnVar = '';
  var spinRaf = 0;

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function smoothstep(e0, e1, x) {
    var t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  }
  function easeOutQuart(t) {
    t = clamp01(t);
    return 1 - Math.pow(1 - t, 4);
  }
  function easeOutCubic(t) {
    t = clamp01(t);
    return 1 - Math.pow(1 - t, 3);
  }
  function easeInOutCubic(t) {
    t = clamp01(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function frameUrl(variant, idx) {
    return asset('assets/spin-' + variant + '/f_' + pad2(idx) + '.webp?v=spin1');
  }

  function drawFrame(variant, idx) {
    if (!spinCanvas) return;
    var ctx = spinCanvas.getContext('2d');
    if (!ctx) return;
    var arr = frameCache[variant];
    var img = arr[idx];
    if (!img || !img.complete || !img.naturalWidth) {
      for (var d = 1; d < FRAME_COUNT; d++) {
        var fwd = arr[(idx + d) % FRAME_COUNT];
        if (fwd && fwd.complete && fwd.naturalWidth) { img = fwd; break; }
        var bwd = arr[(idx - d + FRAME_COUNT) % FRAME_COUNT];
        if (bwd && bwd.complete && bwd.naturalWidth) { img = bwd; break; }
      }
    }
    if (!img || !img.complete || !img.naturalWidth) return;
    if (idx === lastDrawnIdx && variant === lastDrawnVar) return;
    ctx.clearRect(0, 0, spinCanvas.width, spinCanvas.height);
    ctx.drawImage(img, 0, 0, spinCanvas.width, spinCanvas.height);
    lastDrawnIdx = idx;
    lastDrawnVar = variant;
  }

  function preloadVariant(variant) {
    if (preloadedVariants[variant]) return;
    preloadedVariants[variant] = true;
    var arr = frameCache[variant];

    var f0 = new Image();
    f0.decoding = 'async';
    f0.onload = function () {
      if (activeVariant === variant && lastDrawnIdx <= 0) drawFrame(variant, 0);
    };
    f0.src = frameUrl(variant, 0);
    arr[0] = f0;

    var order = [];
    for (var step = 3; step >= 1; step -= 2) {
      for (var i = 1; i < FRAME_COUNT; i++) {
        if ((step === 3 && i % 3 === 0) || (step === 1 && i % 3 !== 0)) order.push(i);
      }
    }
    order.forEach(function (idx) {
      var im = new Image();
      im.decoding = 'async';
      im.onload = function () {
        var curIdx = ((Math.round(currentTurnF) % FRAME_COUNT) + FRAME_COUNT) % FRAME_COUNT;
        if (activeVariant === variant && curIdx === idx) {
          lastDrawnIdx = -1;
          drawFrame(variant, idx);
        }
      };
      im.src = frameUrl(variant, idx);
      arr[idx] = im;
    });
  }

  // Unified Cinema Runway Phases across normalized scroll p in [0 .. 1]:
  // [0.000 .. 0.215]: Dark 3D Hero (Logo Dock + 4 Monumental Single-Line Statements)
  // [0.212 .. 0.268]: Cinema Exposure Bloom (3D Figurine shrinks & blurs away -> white light floods screen -> manifesto appears)
  // [0.268 .. 1.000]: Exact onlines.com.ar Word Reveal -> thirdandgrove Portal -> 300-Frame Full-HD MAVNA Walkthrough
  var darkHeroEl = document.getElementById('bj-dark-hero');
  var heroScrimEl = darkHeroEl ? darkHeroEl.querySelector('.bj-cinema-scrim') : null;
  var heroAuraEl = document.getElementById('bj-studio-aura');
  var bloomEl = document.getElementById('bj-exposure-bloom');
  var quoteBlock = document.getElementById('manifesto');
  var quoteSticky = document.getElementById('bj-quote-sticky');
  var quoteDots = document.getElementById('bj-quote-dots');
  var quoteContent = document.getElementById('bj-quote-content');
  var walkPortal = document.getElementById('bj-walk-portal');
  var walkCanvas = document.getElementById('bj-walk-canvas');
  var brandSheet = document.getElementById('bj-brand-sheet');
  var brandCanvas = document.getElementById('bj-brand-canvas');
  var quoteWordGroups = { ar: { title: [], sub: [] }, en: { title: [], sub: [] } };

  var WALK_COUNT = 300;
  var WALK_STOP_FRAME = 138; // Exact symmetrical MAVNA staircase arrival dead-center in front of viewer!
  var walkFrames = new Array(WALK_COUNT);
  var walkPreloadStarted = false;
  var walkDrawnIdx = -1;
  var walkCurrentIdx = 0;

  var BRAND_COUNT = 35;
  var BRAND_FPS = 3.0; // Exact 0.333s/cut cadence of V3-Tight36-WebsiteLoop (35 cuts = 11.67s seamless infinite loop!)
  var brandMode = (window.innerHeight > window.innerWidth) ? 'mob' : 'desk';
  var brandFrames = { desk: new Array(BRAND_COUNT), mob: new Array(BRAND_COUNT) };
  var brandPreloaded = { desk: false, mob: false };
  var brandDrawnIdx = -1;
  var brandDrawnMode = '';
  var brandCurrentIdx = 0;
  var brandLoopRaf = 0;
  var brandLoopActive = false;
  var brandLoopStartTs = 0;
  var brandLoopPhase = 0;

  var HERO_END = 0.305;
  var BLOOM_START = 0.302;
  var BLOOM_END = 0.368;

  var BEAT_WINDOWS = [
    { start: 0.17, holdIn: 0.24, holdOut: 0.31, end: 0.39 }, // بهدوء العمارة،
    { start: 0.36, holdIn: 0.43, holdOut: 0.50, end: 0.58 }, // وجرأة الهوية،
    { start: 0.55, holdIn: 0.62, holdOut: 0.69, end: 0.77 }, // وسرعة الذكاء الصناعي..
    { start: 0.74, holdIn: 0.81, holdOut: 0.89, end: 0.99 }  // أبني مشروعك بعقل واحد.
  ];

  function pad3(n) { return n < 10 ? '00' + n : n < 100 ? '0' + n : '' + n; }
  function walkUrl(idx) { return asset('assets/mavna-walk/w_' + pad3(idx) + '.webp?v=walk2'); }
  function brandUrl(mode, idx) {
    return asset((mode === 'mob' ? 'assets/brand-reel-mob/b_' : 'assets/brand-reel/b_') + pad3(idx) + '.webp?v=brand3');
  }
  function easeInOutSine(t) { return 0.5 - 0.5 * Math.cos(Math.PI * clamp01(t)); }

  function resizeWalkCanvas() {
    if (!quoteSticky) return;
    var cw = quoteSticky.clientWidth || window.innerWidth || 1440;
    var ch = quoteSticky.clientHeight || window.innerHeight || 900;
    var newMode = ch > cw ? 'mob' : 'desk';
    if (newMode !== brandMode) {
      brandMode = newMode;
      brandDrawnIdx = -1;
      preloadBrandFrames(brandMode);
    }
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5, 1920 / Math.max(cw, ch, 1));
    var w = Math.max(1, Math.round(cw * dpr));
    var h = Math.max(1, Math.round(ch * dpr));
    if (walkCanvas && (walkCanvas.width !== w || walkCanvas.height !== h)) {
      walkCanvas.width = w;
      walkCanvas.height = h;
      walkDrawnIdx = -1;
    }
    if (brandCanvas) {
      var bwSrc = (brandSheet && brandSheet.clientWidth) || cw;
      var bhSrc = (brandSheet && brandSheet.clientHeight) || ch;
      var bdpr = Math.min(window.devicePixelRatio || 1, 1.5, 1920 / Math.max(bwSrc, bhSrc, 1));
      var bw = Math.max(1, Math.round(bwSrc * bdpr));
      var bh = Math.max(1, Math.round(bhSrc * bdpr));
      if (brandCanvas.width !== bw || brandCanvas.height !== bh) {
        brandCanvas.width = bw;
        brandCanvas.height = bh;
        brandDrawnIdx = -1;
      }
    }
  }

  function stepBrandLoop(ts) {
    brandLoopRaf = 0;
    if (!brandLoopActive || document.hidden || reduceMotion) return;
    if (!brandLoopStartTs) brandLoopStartTs = ts;
    var elapsed = (ts - brandLoopStartTs) / 1000;
    var nextIdx = Math.floor(brandLoopPhase + elapsed * BRAND_FPS) % BRAND_COUNT;
    drawBrandFrame(nextIdx);
    brandLoopRaf = requestAnimationFrame(stepBrandLoop);
  }

  function setBrandLoopRunning(shouldRun) {
    if (reduceMotion) {
      drawBrandFrame(0);
      return;
    }
    if (shouldRun === brandLoopActive) return;
    brandLoopActive = shouldRun;
    if (shouldRun) {
      brandLoopStartTs = 0;
      if (!brandLoopRaf) brandLoopRaf = requestAnimationFrame(stepBrandLoop);
    } else {
      brandLoopPhase = brandCurrentIdx;
      brandLoopStartTs = 0;
      if (brandLoopRaf) {
        cancelAnimationFrame(brandLoopRaf);
        brandLoopRaf = 0;
      }
    }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (brandLoopRaf) {
        cancelAnimationFrame(brandLoopRaf);
        brandLoopRaf = 0;
      }
      brandLoopPhase = brandCurrentIdx;
      brandLoopStartTs = 0;
    } else if (brandLoopActive && !brandLoopRaf && !reduceMotion) {
      brandLoopRaf = requestAnimationFrame(stepBrandLoop);
    }
  });

  function findNearestBrandImg(mode, idx) {
    var arr = brandFrames[mode];
    var img = arr[idx];
    if (img && img.complete && img.naturalWidth) return img;
    for (var d = 1; d < BRAND_COUNT; d++) {
      var fwd = arr[idx + d];
      if (fwd && fwd.complete && fwd.naturalWidth) return fwd;
      var bwd = arr[idx - d];
      if (bwd && bwd.complete && bwd.naturalWidth) return bwd;
    }
    return null;
  }

  function drawBrandFrame(idx) {
    if (!brandCanvas) return;
    idx = Math.max(0, Math.min(BRAND_COUNT - 1, idx));
    brandCurrentIdx = idx;
    if (idx === brandDrawnIdx && brandMode === brandDrawnMode) return;

    var img = findNearestBrandImg(brandMode, idx);
    if (!img) return;
    var ctx = brandCanvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    var w = brandCanvas.width;
    var h = brandCanvas.height;
    var sw = img.naturalWidth;
    var sh = img.naturalHeight;
    // 100% edge-to-edge full-screen cover on BOTH desktop (16:9 native) and mobile (9:16 portrait native!)
    var scale = Math.max(w / sw, h / sh);
    var dw = sw * scale;
    var dh = sh * scale;
    var x = (w - dw) * 0.5;
    var y = (h - dh) * 0.5;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#0b0b0d';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, sw, sh, x, y, dw, dh);
    brandDrawnIdx = idx;
    brandDrawnMode = brandMode;
  }

  function preloadBrandFrames(mode) {
    mode = mode || brandMode;
    if (brandPreloaded[mode] || !brandCanvas) return;
    brandPreloaded[mode] = true;
    var arr = brandFrames[mode];

    function loadOne(idx) {
      if (arr[idx]) return;
      var im = new Image();
      im.decoding = 'async';
      im.onload = function () {
        if (brandMode === mode && (brandDrawnIdx < 0 || brandCurrentIdx === idx)) {
          brandDrawnIdx = -1;
          drawBrandFrame(brandCurrentIdx);
        }
      };
      im.src = brandUrl(mode, idx);
      arr[idx] = im;
    }

    loadOne(0);
    for (var a = 10; a < BRAND_COUNT; a += 10) loadOne(a);
    loadOne(BRAND_COUNT - 1);

    setTimeout(function () {
      for (var b = 3; b < BRAND_COUNT; b += 3) loadOne(b);
    }, 450);

    setTimeout(function () {
      var cursor = 1;
      function loadChunk() {
        var end = Math.min(BRAND_COUNT, cursor + 16);
        for (var c = cursor; c < end; c++) loadOne(c);
        cursor = end;
        if (cursor < BRAND_COUNT) setTimeout(loadChunk, 65);
      }
      loadChunk();
    }, 950);
  }

  function findNearestWalkImg(idx) {
    var img = walkFrames[idx];
    if (img && img.complete && img.naturalWidth) return img;
    for (var d = 1; d < WALK_COUNT; d++) {
      var fwd = walkFrames[idx + d];
      if (fwd && fwd.complete && fwd.naturalWidth) return fwd;
      var bwd = walkFrames[idx - d];
      if (bwd && bwd.complete && bwd.naturalWidth) return bwd;
    }
    return null;
  }

  function drawWalkFrame(idx) {
    if (!walkCanvas) return;
    idx = Math.max(0, Math.min(WALK_COUNT - 1, idx));
    walkCurrentIdx = idx;
    if (idx === walkDrawnIdx) return;

    var img = findNearestWalkImg(idx);
    if (!img) return;

    var ctx = walkCanvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    var w = walkCanvas.width;
    var h = walkCanvas.height;
    var sw = img.naturalWidth;
    var sh = img.naturalHeight;
    var tall = h > w;
    var n = (idx / (WALK_COUNT - 1)) * 591;

    var cover = Math.max(w / sw, h / sh);
    var contain = Math.min(w / sw, h / sh);
    var reveal = smoothstep(467, 579, n);
    var scale = tall ? (cover + (contain - cover) * reveal) : cover;
    var dw = sw * scale;
    var dh = sh * scale;

    var suiteFocus = tall ? (-0.14 * smoothstep(357, 379, n) * (1 - smoothstep(411, 431, n))) : 0;
    var x = (w - dw) * (tall ? (0.5 + suiteFocus) : 0.5);

    var openingFraming = 1 - smoothstep(0, 72, n);
    var centre = 0.475
      + 0.115 * openingFraming
      + 0.050 * smoothstep(110, 175, n)
      + 0.030 * smoothstep(394, 428, n)
      - 0.030 * smoothstep(506, 566, n);
    var y = tall ? (h - dh) * 0.5 : Math.min(0, Math.max(h - dh, h * 0.5 - dh * centre));

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#090909';
    ctx.fillRect(0, 0, w, h);

    // Single razor-sharp integer frame blit (ZERO double-draw ghosting, ZERO Safari GPU stutter!)
    if (tall && y > 0.5) {
      var band = Math.round(sh * 0.14);
      var strips = 6;
      var bandH = band * dh / sh;
      for (var s = 0; s < strips; s++) {
        var a = s / strips, b = (s + 1) / strips;
        var off = band * a, sl = band * (b - a);
        var st = Math.floor(bandH * a + y * (1 - Math.pow(1 - a, 2)));
        var en = Math.ceil(bandH * b + y * (1 - Math.pow(1 - b, 2)));
        ctx.drawImage(img, 0, off, sw, sl, x, st, dw, Math.max(1, en - st));
        ctx.drawImage(img, 0, sh - off - sl, sw, sl, x, h - en, dw, Math.max(1, en - st));
      }
      var midT = Math.floor(y + bandH);
      var midB = Math.ceil(y + dh - bandH);
      ctx.drawImage(img, 0, band, sw, sh - 2 * band, x, midT, dw, Math.max(1, midB - midT));
    } else {
      ctx.drawImage(img, 0, 0, sw, sh, x, y, dw, dh);
    }

    walkDrawnIdx = idx;
  }

  function preloadWalkFrames() {
    if (walkPreloadStarted || !walkCanvas) return;
    walkPreloadStarted = true;

    function loadOne(idx) {
      if (walkFrames[idx]) return;
      var im = new Image();
      im.decoding = 'async';
      im.onload = function () {
        if (walkDrawnIdx < 0 || walkCurrentIdx === idx) {
          walkDrawnIdx = -1;
          drawWalkFrame(walkCurrentIdx);
        }
      };
      im.src = walkUrl(idx);
      walkFrames[idx] = im;
    }

    // Load MAVNA frames 0..145 (only up to staircase handoff -> 2x faster!)
    var maxWalkPreload = Math.min(WALK_COUNT, WALK_STOP_FRAME + 8);
    loadOne(0);
    for (var a = 10; a < maxWalkPreload; a += 10) loadOne(a);
    loadOne(WALK_STOP_FRAME);

    setTimeout(function () {
      for (var b = 3; b < maxWalkPreload; b += 3) loadOne(b);
    }, 240);

    setTimeout(function () {
      var cursor = 1;
      function loadChunk() {
        var end = Math.min(maxWalkPreload, cursor + 16);
        for (var c = cursor; c < end; c++) loadOne(c);
        cursor = end;
        if (cursor < maxWalkPreload) setTimeout(loadChunk, 55);
      }
      loadChunk();
    }, 550);
  }

  function initQuoteWords() {
    if (!quoteBlock) return;
    ['title', 'sub'].forEach(function (groupKey) {
      var groupEl = quoteBlock.querySelector('[data-quote-group="' + groupKey + '"]');
      if (!groupEl) return;
      ['ar', 'en'].forEach(function (langKey) {
        var span = groupEl.querySelector('[data-quote-words="' + langKey + '"]');
        if (!span) return;
        var rawText = (span.textContent || '').trim();
        if (!rawText) return;
        var words = rawText.split(/\s+/);
        span.innerHTML = words.map(function (w) {
          return '<span class="bj-quote-word">' + w + '</span>';
        }).join(' ');
        quoteWordGroups[langKey][groupKey] = Array.prototype.slice.call(span.querySelectorAll('.bj-quote-word'));
      });
    });

    quoteBlock.classList.add('is-animating');
    if (reduceMotion) {
      ['ar', 'en'].forEach(function (l) {
        quoteWordGroups[l].title.concat(quoteWordGroups[l].sub).forEach(function (el) {
          el.classList.add('is-revealed');
        });
      });
    }
  }

  var isTouchDevice = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || ('ontouchstart' in window);
  var lastViewportW = window.innerWidth || 1440;
  var lockedStickyH = (quoteSticky && quoteSticky.offsetHeight) || window.innerHeight || 900;

  function renderUnifiedCinema(p, rect) {
    if (!spinRunway) return;
    var vw = window.innerWidth || 1440;
    // Use constant lockedStickyH on mobile so iOS Safari URL bar expansion/collapse NEVER causes vertical jump/jitter!
    var vh = isTouchDevice ? lockedStickyH : ((quoteSticky && quoteSticky.offsetHeight) || window.innerHeight || 900);
    var headerH = 64;

    var maxScroll = Math.max(1, spinRunway.offsetHeight - vh);
    // Exact p where #bj-brand-sheet (at margin-top: -100svh) touches the bottom of the viewport!
    var pEnter = Math.max(0.75, (maxScroll - vh) / maxScroll);
    var preP = clamp01(p / pEnter);

    var hP = clamp01(preP / HERO_END);                                    // 0 -> 1 across Dark 3D Hero
    var tB = clamp01((preP - BLOOM_START) / (BLOOM_END - BLOOM_START));   // 0 -> 1 across Smooth #000 -> #FFF crossfade
    var mP = clamp01((preP - BLOOM_END) / (1.0 - BLOOM_END));             // 0 -> 1 across Manifesto -> Portal -> MAVNA Staircase

    // 1) GIANT BAHAA JAHA -> FAST-SHRINK + SILKY ARCHED DOCK INTO EXACT HEADER CENTER
    if (morphLogo && morphLogoImg) {
      var logoW = morphLogoImg.offsetWidth || Math.min(vw * 0.88, 1120);
      var logoH = morphLogoImg.offsetHeight || (logoW * (174 / 758));
      var targetW = vw < 640 ? 96 : 112;
      var scaleEnd = targetW / Math.max(1, logoW);

      var yStart = Math.round(vh * 0.76 - logoH * 0.5);
      var yEnd = Math.round(headerH * 0.5 - logoH * 0.5);

      var rawLogo = reduceMotion ? 1 : clamp01(hP / 0.19);
      var tScale = easeOutQuart(rawLogo);
      var tY = easeInOutCubic(rawLogo);

      var yCur = yStart + (yEnd - yStart) * tY;
      var sCur = 1.0 + (scaleEnd - 1.0) * tScale;
      var flightBlur = (reduceMotion || isTouchDevice) ? 0 : Math.sin(rawLogo * Math.PI) * 1.4;

      morphLogo.style.transform = 'translate3d(-50%, ' + yCur.toFixed(1) + 'px, 0) scale(' + sCur.toFixed(4) + ')';
      morphLogo.style.filter = flightBlur > 0.12 ? 'blur(' + flightBlur.toFixed(2) + 'px)' : 'none';
    }

    // Dissolve «جدة · السعودية» below giant logo on first scroll
    if (logoSubEl) {
      var subFade = reduceMotion ? 0 : (1.0 - smoothstep(0.0, 0.09, hP));
      var subLift = (1.0 - subFade) * -14;
      logoSubEl.style.opacity = subFade.toFixed(3);
      logoSubEl.style.transform = 'translate3d(-50%, ' + subLift.toFixed(1) + 'px, 0)';
      logoSubEl.style.filter = subFade < 0.98 ? 'blur(' + ((1 - subFade) * 6).toFixed(1) + 'px)' : 'none';
    }

    // 2) DARK 3D FIGURINE SPIN + SMOOTH SHRINK & BLUR DISSOLVE + EXACT MADEINHAUS.COM 0.8s EASE-IN-OUT LIQUID COLOR MELT!
    var pSpin = clamp01(p / BLOOM_END);
    var spinFrame = reduceMotion ? 0 : (pSpin * FRAME_COUNT * TOTAL_ROTATIONS);
    var spinIdx = ((Math.round(spinFrame) % FRAME_COUNT) + FRAME_COUNT) % FRAME_COUNT;
    if (p < BLOOM_END + 0.02) {
      drawFrame('dark', spinIdx);
    }

    if (spinStage && !reduceMotion) {
      var dollyIn = 0.95 + 0.08 * easeOutCubic(clamp01(hP / 0.24)); // 0.95 -> 1.03 as logo docks
      var breath = Math.sin(pSpin * Math.PI * 2) * 0.01;
      var tShrink = smoothstep(0.0, 0.36, tB); // Figurine, scrim & aura vanish completely inside pure #000000 BEFORE background melts!
      var figScale = (dollyIn + breath) * (1.0 - 0.28 * easeInOutCubic(tShrink));
      var figBlur = easeInOutCubic(tShrink) * 22.0;
      var figOp = 1.0 - smoothstep(0.05, 0.34, tB);

      spinStage.style.transform = 'scale(' + figScale.toFixed(4) + ')';
      spinStage.style.filter = figBlur > 0.2 ? ('blur(' + figBlur.toFixed(1) + 'px)') : 'none';
      spinStage.style.opacity = figOp.toFixed(3);
      if (heroScrimEl) heroScrimEl.style.opacity = figOp.toFixed(3);
      if (heroAuraEl) heroAuraEl.style.opacity = figOp.toFixed(3);
    }

    // Velvet perceptual S-curve color melt (0.75s cubic-bezier(0.76,0,0.24,1)) — sweeps cleanly #000 -> #FFF with ZERO scrim split & ZERO text flash!
    var isStageWhite = tB >= 0.36;
    html.style.setProperty('--cinema-bg', isStageWhite ? '#ffffff' : '#000000');
    if (darkHeroEl) {
      darkHeroEl.classList.toggle('is-stage-white', isStageWhite);
    }
    if (quoteBlock) {
      quoteBlock.classList.toggle('is-stage-white', isStageWhite);
    }

    // 3) 4 MONUMENTAL SINGLE-LINE STATEMENTS (ALL 4 DISSOLVE SOFTLY BEFORE FACE!)
    beatEls.forEach(function (el, idx) {
      var w = BEAT_WINDOWS[idx];
      var children = beatStaggers[idx] || [];
      if (!w) return;

      if (reduceMotion) {
        var show = idx === 0 && tB < 0.5;
        el.style.opacity = show ? '1' : '0';
        el.style.filter = 'none';
        el.style.transform = 'translate3d(-50%, ' + Math.round(vh * 0.62) + 'px, 0)';
        return;
      }

      var raw = (hP - w.start) / (w.end - w.start);
      if (raw <= 0 || raw >= 1) {
        el.style.opacity = '0';
        el.style.filter = 'blur(12px)';
        el.style.transform = 'translate3d(-50%, ' + Math.round(raw <= 0 ? vh * 0.88 : vh * 0.36) + 'px, 0) scale(0.94)';
        return;
      }

      var tEnter = clamp01((hP - w.start) / (w.holdIn - w.start));
      var tHold = clamp01((hP - w.holdIn) / (w.holdOut - w.holdIn));
      var tExit = clamp01((hP - w.holdOut) / (w.end - w.holdOut));

      var yEnter = vh * 0.82;
      var yReadStart = vh * 0.66;
      var yReadEnd = vh * 0.58;
      var yExit = vh * 0.40;

      var yPos;
      if (hP < w.holdIn) {
        yPos = yEnter + (yReadStart - yEnter) * easeOutCubic(tEnter);
      } else if (hP < w.holdOut) {
        yPos = yReadStart + (yReadEnd - yReadStart) * tHold;
      } else {
        yPos = yReadEnd + (yExit - yReadEnd) * easeInOutCubic(tExit);
      }

      var opIn = smoothstep(0.0, 0.85, tEnter);
      var opOut = 1.0 - smoothstep(0.05, 0.95, tExit);
      var opacity = clamp01(opIn * opOut);

      var blurIn = (1.0 - easeOutCubic(tEnter)) * 7.0;
      var blurOut = easeInOutCubic(tExit) * 16.0;
      var blurPx = blurIn + blurOut;
      var sc = 1.0 - (1.0 - easeOutCubic(tEnter)) * 0.03 - easeInOutCubic(tExit) * 0.06;

      el.style.opacity = opacity.toFixed(3);
      el.style.filter = blurPx > 0.18 ? 'blur(' + blurPx.toFixed(1) + 'px)' : 'none';
      el.style.transform = 'translate3d(-50%, ' + yPos.toFixed(1) + 'px, 0) scale(' + sc.toFixed(4) + ')';

      children.forEach(function (child) {
        var stEase = easeOutCubic(tEnter);
        var dy = (1.0 - stEase) * 24;
        child.style.opacity = stEase.toFixed(3);
        child.style.transform = 'translate3d(0, ' + dy.toFixed(1) + 'px, 0)';
      });
    });

    // 4) PURE WHITE STAGE -> NONSTOP FLUID PORTAL -> MAVNA TO STAIRCASE
    //    Followed immediately by the naturally-scrolling High-Speed Looping Brand Identities Band rising OVER the staircase
    //    and gliding straight up into Selected Works with ZERO stop!
    // mP in [0 .. 1] (from white manifesto arrival right up to the exact pixel #bj-brand-sheet enters from bottom!):
    // [0.00 .. 0.28]: Exact onlines.com.ar word-by-word illumination (ends cleanly on «استثنائية.»)
    // [0.28 .. 0.56]: SINGLE CONTINUOUS NONSTOP GLIDE of MAVNA portal from bottom edge -> vertical monolith -> Full Screen (ZERO pauses!)
    // [0.52 .. 1.00]: Full-Screen MAVNA Courtyard -> Living Room -> Kitchen -> STAIRCASE dead-center (w_000 -> w_138)
    var pWords = clamp01(mP / 0.28);
    var pOpen = clamp01((mP - 0.28) / 0.28);       // ONE single continuous nonstop curve 0 -> 1!
    var pExpand = clamp01((pOpen - 0.50) / 0.50);  // Width bloom second half of the continuous glide
    var pWalk = clamp01((mP - 0.52) / 0.48);       // Courtyard -> Staircase (w_000 .. w_138)

    // Measure live position of the Rising Full-Screen Reel -> Shrink-to-Center -> MadeInHaus Giant Title + Passing Cards Showcase
    var hausWorksEl = document.getElementById('works');
    var hasHausWorks = !!(hausWorksEl && hausWorksEl.classList.contains('bj-haus-works'));
    var reelRunwayEl = document.getElementById('bj-haus-reel-runway');
    var hwRect = hasHausWorks ? hausWorksEl.getBoundingClientRect() : null;
    var reelRect = reelRunwayEl ? reelRunwayEl.getBoundingClientRect() : null;
    var brandRect = brandSheet ? brandSheet.getBoundingClientRect() : null;
    var entryTop = hwRect ? hwRect.top : (brandRect ? brandRect.top : vh * 2);
    var brandCoverP = clamp01((vh - entryTop) / Math.max(1, vh));
    var reelRunwaySpan = reelRunwayEl ? Math.max(1, reelRunwayEl.offsetHeight - vh) : 1;
    var reelP = reelRect ? clamp01(-reelRect.top / reelRunwaySpan) : 0;
    var brandNearOrVisible = reelRect
      ? (reelRect.top < vh * 1.35 && reelRect.bottom > -vh * 0.2)
      : (brandRect ? (brandRect.top < vh * 1.35 && brandRect.bottom > -vh * 0.2) : false);

    // Drive Shrink-to-Center Showreel + MadeInHaus Sticky Giant Title & Passing Cards on every frame!
    if (hasHausWorks && typeof updateHausWorks === 'function') {
      updateHausWorks(reelP, vw, vh);
    }

    // Header Auto-Contrast Across the ENTIRE Page:
    // - Automatic difference blend ONLY while the full-screen looping reel fills the top edge (reelP < 0.08)
    // - Crisp black ink as soon as the reel shrinks into the centered card over #f3f3ef!
    var brandAtHeader = reelRect
      ? (reelRect.top <= 42 && reelRect.bottom > 42 && reelP < 0.08)
      : (brandRect ? (brandRect.top <= 42 && brandRect.bottom > 42) : false);
    var aboveBrand = hwRect ? (hwRect.top > 42) : (brandRect ? (brandRect.top > 42) : (rect.bottom > 34));
    var onWhiteRunway = aboveBrand && isStageWhite && (pExpand < 0.55);
    var onLightSection = false;
    if (!aboveBrand && !brandAtHeader) {
      var lightSecs = document.querySelectorAll('[data-surface="light"]');
      for (var ls = 0; ls < lightSecs.length; ls++) {
        var lr = lightSecs[ls].getBoundingClientRect();
        if (lr.top <= 42 && lr.bottom > 42) {
          onLightSection = true;
          break;
        }
      }
    }
    document.body.classList.toggle('is-on-white', onWhiteRunway || onLightSection);
    document.body.classList.toggle('is-diff-header', brandAtHeader);

    // Run continuous 35-cut Showreel loop whenever Card 1 is approaching or visible!
    setBrandLoopRunning(brandNearOrVisible);

    if (reduceMotion) return;

    // Word-by-word illumination (exact onlines.com.ar 70% / 30% split)
    var pTitle = clamp01(pWords / 0.70);
    var pSub = clamp01((pWords - 0.70) / 0.30);
    ['ar', 'en'].forEach(function (l) {
      var tWords = quoteWordGroups[l].title;
      var sWords = quoteWordGroups[l].sub;
      var tCount = Math.ceil(pTitle * tWords.length);
      var sCount = Math.ceil(pSub * sWords.length);
      for (var i = 0; i < tWords.length; i++) {
        tWords[i].classList.toggle('is-revealed', i < tCount);
      }
      for (var j = 0; j < sWords.length; j++) {
        sWords[j].classList.toggle('is-revealed', j < sCount);
      }
    });

    // Manifesto arrival (gated cleanly by isStageWhite + 440ms CSS delay so ghost text NEVER flashes light-on-gray!)
    if (quoteContent) {
      var blendActive = mP >= 0.282 && pExpand < 0.85;
      quoteContent.classList.toggle('is-blend-diff', blendActive);

      var textOut = smoothstep(0.15, 0.82, pExpand);
      var textOp = isStageWhite ? (1.0 - textOut) : 0;
      var scOut = 1.0 - 0.04 * textOut;

      quoteContent.style.opacity = textOp.toFixed(3);
      quoteContent.style.filter = 'none';
      quoteContent.style.transform = textOut > 0.005 ? ('scale(' + scOut.toFixed(4) + ')') : 'none';
    }

    // SINGLE CONTINUOUS NONSTOP PORTAL GLIDE (ZERO TWO-STEP PAUSE!)
    if (walkPortal) {
      if (mP <= 0.275) {
        walkPortal.style.opacity = '0';
      } else {
        var portalOp = smoothstep(0.28, 0.32, mP);
        walkPortal.style.opacity = portalOp.toFixed(3);

        var isMob = vw < 768;
        var monoW = isMob ? Math.min(vw * 0.78, 320) : Math.min(vw * 0.30, 420);

        // ONE continuous smooth curve from bottom edge straight up to top = 0 (never pauses in the middle!)
        var tTop = easeInOutSine(pOpen);
        var topPx = (vh + 16) * (1 - tTop);
        // Bottom edge lifts gently from 26px -> 0px continuously alongside
        var botPx = (isMob ? 22 : 28) * (1 - smoothstep(0.18, 0.92, pOpen));
        // Width holds sleek rounded monolith while rising behind text, then blooms smoothly to 100% Full Screen!
        var tWide = easeInOutSine(smoothstep(0.42, 1.0, pOpen));
        var curW = monoW + (vw - monoW) * tWide;
        var sidePx = Math.max(0, (vw - curW) * 0.5);
        var radPx = 20 * (1 - smoothstep(0.62, 1.0, pOpen));

        var clip = 'inset(' + topPx.toFixed(1) + 'px ' + sidePx.toFixed(1) + 'px ' + botPx.toFixed(1) + 'px ' + sidePx.toFixed(1) + 'px round ' + radPx.toFixed(1) + 'px)';
        walkPortal.style.clipPath = clip;
        walkPortal.style.webkitClipPath = clip;

        // Subtle zoom settle on entry + gentle depth recession as the High-Speed Brand Band glides UP OVER the staircase!
        if (walkCanvas) {
          var zIn = 1.05 - 0.05 * easeOutCubic(pExpand);
          var zRecede = 1.0 - 0.06 * easeInOutCubic(brandCoverP);
          var totZ = zIn * zRecede;
          walkCanvas.style.transform = Math.abs(totZ - 1.0) > 0.001 ? ('scale(' + totZ.toFixed(4) + ')') : 'none';
          walkCanvas.style.filter = brandCoverP > 0.02 ? ('brightness(' + (1 - 0.42 * brandCoverP).toFixed(3) + ')') : 'none';
        }
      }
    }

    if (quoteDots) {
      var dotsOp = isStageWhite ? (1.0 - smoothstep(0.18, 0.72, pExpand)) : 0;
      quoteDots.style.opacity = dotsOp.toFixed(2);
    }

    // Act 4: Drive MAVNA Villa Walkthrough from Courtyard & Pool -> Staircase dead-center (w_000 .. w_138)
    if (mP > 0.27 && brandCoverP < 0.99) {
      drawWalkFrame(Math.round(pWalk * WALK_STOP_FRAME));
    }
  }

  var cinemaSmoothP = -1;

  function tickCinema() {
    spinRaf = 0;
    if (!spinRunway) return;

    var vh = isTouchDevice ? lockedStickyH : ((quoteSticky && quoteSticky.offsetHeight) || window.innerHeight || 900);
    var sy = Math.max(0, window.scrollY || window.pageYOffset || 0);
    var maxScroll = Math.max(1, spinRunway.offsetHeight - vh);
    var targetP = clamp01(sy / maxScroll);
    var rect = { top: -sy, bottom: spinRunway.offsetHeight - sy };

    // On mobile/touch: lock 1:1 directly to iOS/Android native 120Hz compositor momentum (ZERO lag/jitter!).
    // On desktop mouse/trackpad: crisp tight single-stage 0.34 smoothing.
    if (cinemaSmoothP < 0 || reduceMotion || isTouchDevice) {
      cinemaSmoothP = targetP;
    } else {
      var diff = targetP - cinemaSmoothP;
      if (Math.abs(diff) < 0.00004) {
        cinemaSmoothP = targetP;
      } else {
        cinemaSmoothP += diff * 0.34;
        spinRaf = requestAnimationFrame(tickCinema);
      }
    }

    renderUnifiedCinema(cinemaSmoothP, rect);
  }

  function onCinemaScroll() {
    if (!spinRaf) {
      spinRaf = requestAnimationFrame(tickCinema);
    }
  }

  if (spinCanvas && spinRunway) {
    preloadVariant('dark');
    initQuoteWords();
    resizeWalkCanvas();
    preloadWalkFrames();
    preloadBrandFrames();
    window.addEventListener('scroll', onCinemaScroll, { passive: true });
    window.addEventListener('resize', function () {
      var curW = window.innerWidth || 1440;
      // Ignore vertical-only iOS Safari address-bar resizes on touch devices (kills 100% of mobile scroll shake!)
      if (isTouchDevice && Math.abs(curW - lastViewportW) < 4) return;
      lastViewportW = curW;
      lockedStickyH = (quoteSticky && quoteSticky.offsetHeight) || window.innerHeight || 900;
      resizeWalkCanvas();
      onCinemaScroll();
    }, { passive: true });
    if (morphLogoImg && !morphLogoImg.complete) {
      morphLogoImg.addEventListener('load', onCinemaScroll);
    }
    tickCinema();

    // Interactive cursor-lit 56px dot halo on desktop (exact onlines.com.ar touch!)
    if (quoteSticky && quoteDots && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
      var dotRaf = 0;
      var dotX = 0, dotY = 0;
      quoteSticky.addEventListener('mouseenter', function () {
        quoteDots.classList.add('is-active');
      });
      quoteSticky.addEventListener('mouseleave', function () {
        quoteDots.classList.remove('is-active');
      });
      quoteSticky.addEventListener('mousemove', function (e) {
        var r = quoteDots.getBoundingClientRect();
        dotX = e.clientX - r.left;
        dotY = e.clientY - r.top;
        if (!dotRaf) {
          dotRaf = requestAnimationFrame(function () {
            dotRaf = 0;
            quoteDots.style.setProperty('--dot-x', dotX.toFixed(0) + 'px');
            quoteDots.style.setProperty('--dot-y', dotY.toFixed(0) + 'px');
            quoteDots.style.setProperty('--dot-lit-x', dotX.toFixed(0) + 'px');
            quoteDots.style.setProperty('--dot-lit-y', dotY.toFixed(0) + 'px');
          });
        }
      }, { passive: true });
    }
    // Subpage lightweight header auto-contrast (for /developers/, /brands/, /partners/ where #bj-tbp-runway is absent)
  } else {
    var syncSubHeader = function () {
      var lightSecs = document.querySelectorAll('[data-surface="light"]');
      var onLight = false;
      for (var ls = 0; ls < lightSecs.length; ls++) {
        var lr = lightSecs[ls].getBoundingClientRect();
        if (lr.top <= 42 && lr.bottom > 42) {
          onLight = true;
          break;
        }
      }
      document.body.classList.toggle('is-on-white', onLight);
    };
    window.addEventListener('scroll', syncSubHeader, { passive: true });
    window.addEventListener('resize', syncSubHeader, { passive: true });
    syncSubHeader();
  }

  function playHeroVideo() {}

  /* ------------------------------------------------------------------------
     4. HERO 4-SHOT RAPID VISUAL PROOF STRIP
     ------------------------------------------------------------------------ */
  var heroStripEl = document.getElementById('bj-hero-strip');
  function renderHeroStrip() {
    if (!heroStripEl) return;
    var isAr = currentLang() === 'ar';
    var top4 = orderedProjects().slice(0, 4);
    heroStripEl.innerHTML = top4.map(function (p) {
      var title = isAr ? p.titleAr : p.titleEn;
      return (
        '<button type="button" class="bj-strip-thumb" data-open-project="' + p.id + '" aria-label="' + title + '">' +
          '<img src="' + asset(p.cover) + '" alt="' + title + '" loading="eager" decoding="async" />' +
          '<span class="bj-strip-cap">' + title + '</span>' +
        '</button>'
      );
    }).join('');
  }

  /* ------------------------------------------------------------------------
     5B. MADEINHAUS.COM GIANT STICKY TITLE + PASSING ROUNDED CARDS SHOWCASE
         (Identical vertical scroll experience on Desktop & Mobile!)
     ------------------------------------------------------------------------ */
  var hausWorksRoot = document.getElementById('works');
  var isHausMode = !!(hausWorksRoot && hausWorksRoot.classList.contains('bj-haus-works'));
  var updateHausWorks = null;
  var syncShowcaseLang = null;

  if (isHausMode) {
    var hausStickyEl = document.getElementById('bj-haus-sticky');
    var hausSubEl = document.getElementById('bj-haus-sub');
    var hausTitleEl = document.getElementById('bj-haus-title');
    var hausCounterEl = document.getElementById('bj-haus-counter');
    var hausReelFrameEl = document.getElementById('bj-sc-frame');
    var hausTrackEl = document.getElementById('bj-haus-track');
    var hausCursorEl = document.getElementById('bj-haus-cursor');
    var hausCursorPillEl = document.getElementById('bj-haus-cursor-pill');

    var HAUS_SLIDES = [
      {
        id: null,
        subAr: 'عمارة · هويات · أنظمة ذكية',
        subEn: 'Spaces · Identities · AI',
        giantAr: 'أعمال<br/>مختارة',
        giantEn: 'SELECTED<br/>WORKS',
        pillAr: 'تصفح المشاريع ↓',
        pillEn: 'EXPLORE WORKS ↓'
      },
      {
        id: 'crown-prince-facade',
        subAr: 'عمارة وواجهات',
        subEn: 'Architecture & Facades',
        giantAr: 'مسكن<br/>ولي العهد',
        giantEn: 'CROWN<br/>PRINCE',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'forma-studio',
        subAr: 'هويات وتغليف',
        subEn: 'Brand Identity',
        giantAr: 'استوديو<br/>فورما',
        giantEn: 'FORMA<br/>STUDIO',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'mavna-majlis',
        subAr: 'عمارة داخلية ومجلس',
        subEn: 'Interior Architecture',
        giantAr: 'فيلا<br/>مافنا',
        giantEn: 'MAVNA<br/>VILLA',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'make-odd',
        subAr: 'أنظمة ومواقع رقمية',
        subEn: 'Digital Experience',
        giantAr: 'ميك<br/>أود',
        giantEn: 'MAKE<br/>+ ODD',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'villa-courtyard-pool',
        subAr: 'عمارة وواجهات',
        subEn: 'Residential Villa',
        giantAr: 'فيلا<br/>الفناء',
        giantEn: 'COURTYARD<br/>VILLA',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'phvse-bsnslab',
        subAr: 'هويات جريئة و 3D',
        subEn: 'Venture Brands',
        giantAr: 'فيز ×<br/>بزنس لاب',
        giantEn: 'PHVSE ×<br/>BSNS LAB',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      }
    ];

    var hausTotal = HAUS_SLIDES.length;
    var hausActiveIdx = 0;
    var hausSwapTimer = 0;
    var hausItemEls = [];

    function renderHausCards() {
      if (!hausTrackEl) return;
      var isAr = currentLang() === 'ar';
      var projMap = {};
      PROJECTS.forEach(function (p) { projMap[p.id] = p; });

      hausTrackEl.innerHTML = HAUS_SLIDES.slice(1).map(function (s, i) {
        var p = projMap[s.id];
        if (!p) return '';
        var slideNum = i + 1;
        var label = isAr ? p.titleAr : p.titleEn;
        var pill = isAr ? s.pillAr : s.pillEn;
        return (
          '<li class="bj-haus-item" data-haus-idx="' + slideNum + '">' +
            '<button type="button" class="bj-haus-card" data-open-project="' + p.id + '" data-pill-ar="' + s.pillAr + '" data-pill-en="' + s.pillEn + '" aria-label="' + label + '">' +
              '<img src="' + asset(p.cover) + '" alt="' + label + '" loading="lazy" decoding="async" />' +
              '<span class="bj-haus-mob-pill">' + pill + '</span>' +
            '</button>' +
          '</li>'
        );
      }).join('');

      hausItemEls = Array.prototype.slice.call(hausTrackEl.querySelectorAll('.bj-haus-item'));
    }

    function setHausBackdropText(idx) {
      var s = HAUS_SLIDES[idx] || HAUS_SLIDES[0];
      var isAr = currentLang() === 'ar';
      if (hausSubEl) hausSubEl.textContent = isAr ? s.subAr : s.subEn;
      if (hausTitleEl) hausTitleEl.innerHTML = isAr ? s.giantAr : s.giantEn;
      if (hausCounterEl) hausCounterEl.textContent = '( ' + (idx + 1) + ' / ' + hausTotal + ' )';
    }

    function switchHausIndex(nextIdx, immediate) {
      nextIdx = Math.max(0, Math.min(hausTotal - 1, nextIdx));
      if (nextIdx === hausActiveIdx && !immediate) return;
      hausActiveIdx = nextIdx;

      if (immediate || reduceMotion || !hausStickyEl) {
        setHausBackdropText(nextIdx);
        return;
      }

      clearTimeout(hausSwapTimer);
      hausStickyEl.classList.add('is-swapping');
      hausSwapTimer = setTimeout(function () {
        setHausBackdropText(hausActiveIdx);
        requestAnimationFrame(function () {
          hausStickyEl.classList.remove('is-swapping');
        });
      }, 170);
    }

    updateHausWorks = function (reelP, vw, vh) {
      // 1) Shrink Card 1 (Full-Screen Looping Showreel) into Wide 16:10 Cinema (Desktop) / Tall 4:5 Poster (Mobile)!
      var shrinkT = reduceMotion ? 1 : easeInOutCubic(clamp01(reelP / 0.82));
      if (hausReelFrameEl) {
        var isMob = vw < 768;
        var targetW = vw >= 1024 ? Math.min(680, vw * 0.48) : (vw >= 768 ? Math.min(580, vw * 0.68) : Math.min(336, vw * 0.82));
        var targetH = isMob ? (targetW * (5 / 4)) : (targetW * (10 / 16));
        var side = ((vw - targetW) * 0.5) * shrinkT;
        var targetTop = isMob ? (vh * 0.31) : (vh * 0.36);
        var targetBot = Math.max(0, vh - targetTop - targetH);
        var topPx = targetTop * shrinkT;
        var botPx = targetBot * shrinkT;
        var rad = 14 * shrinkT;
        var clip = 'inset(' + topPx.toFixed(1) + 'px ' + side.toFixed(1) + 'px ' + botPx.toFixed(1) + 'px ' + side.toFixed(1) + 'px round ' + rad.toFixed(1) + 'px)';
        hausReelFrameEl.style.clipPath = clip;
        hausReelFrameEl.style.webkitClipPath = clip;
      }

      // 2) Detect which vertically passing card is approaching/occupying center (exact madeinhaus.com trigger!)
      var chosen = 0;
      for (var i = 0; i < hausItemEls.length; i++) {
        var ir = hausItemEls[i].getBoundingClientRect();
        if (ir.top < vh * 0.74) {
          chosen = i + 1;
        }
      }
      switchHausIndex(chosen, false);
    };

    syncShowcaseLang = function () {
      renderHausCards();
      setHausBackdropText(hausActiveIdx);
    };

    renderHausCards();
    setHausBackdropText(0);

    // Clicking the shrunk showreel card smoothly scrolls down to Card 2 (first flagship project!)
    if (hausReelFrameEl) {
      hausReelFrameEl.addEventListener('click', function () {
        if (hausItemEls[0]) {
          hausItemEls[0].scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'center' });
        }
      });
    }

    // Nav "الأعمال" jumps straight to the settled shrunk "أعمال مختارة" frame!
    document.querySelectorAll('a[href="#works"]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var reelEl = document.getElementById('bj-haus-reel-runway');
        if (!reelEl) return;
        var vh = isTouchDevice ? lockedStickyH : window.innerHeight || 900;
        var baseTop = reelEl.getBoundingClientRect().top + window.scrollY;
        var span = Math.max(1, reelEl.offsetHeight - vh);
        window.scrollTo({ top: Math.round(baseTop + span * 0.85), behavior: reduceMotion ? 'instant' : 'smooth' });
      });
    });

    // Desktop Floating White Pill Cursor over .bj-haus-card (Exact madeinhaus.com!)
    if (hausCursorEl && hausCursorPillEl && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var hcX = -200, hcY = -200;
      var hcShow = false;
      window.addEventListener('pointermove', function (ev) {
        hcX = ev.clientX;
        hcY = ev.clientY;
        var card = ev.target && ev.target.closest ? ev.target.closest('.bj-haus-card') : null;
        if (card) {
          var isAr = currentLang() === 'ar';
          hausCursorPillEl.textContent = card.getAttribute(isAr ? 'data-pill-ar' : 'data-pill-en') || (isAr ? 'عرض المشروع ←' : 'VIEW PROJECT →');
          if (!hcShow) {
            hcShow = true;
            hausCursorEl.classList.add('is-visible');
          }
          hausCursorEl.style.transform = 'translate3d(' + hcX.toFixed(0) + 'px, ' + hcY.toFixed(0) + 'px, 0)';
        } else if (hcShow) {
          hcShow = false;
          hausCursorEl.classList.remove('is-visible');
        }
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     5. SELECTED WORKS GRID + INSTANT FILTER TABS (USED ON SUBPAGES /developers /brands /partners)
     ------------------------------------------------------------------------ */
  var activeFilter = 'all';
  var worksGridEl = document.getElementById('bj-works-grid');
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));

  function renderWorks(filter) {
    activeFilter = filter || 'all';
    if (!worksGridEl) return;
    var isAr = currentLang() === 'ar';
    var list = orderedProjects().filter(function (p) {
      return activeFilter === 'all' || p.cat === activeFilter;
    });

    tabButtons.forEach(function (t) {
      var isAct = t.getAttribute('data-filter') === activeFilter;
      t.classList.toggle('is-active', isAct);
      t.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    worksGridEl.innerHTML = list.map(function (p) {
      var title = isAr ? p.titleAr : p.titleEn;
      var cat = isAr ? p.catAr : p.catEn;
      var arrow = isAr ? '←' : '→';
      return (
        '<article class="bj-work-card bj-reveal is-in" tabindex="0" role="button" data-open-project="' + p.id + '" aria-label="' + title + '">' +
          '<div class="bj-work-media">' +
            '<img src="' + asset(p.cover) + '" alt="' + title + '" loading="lazy" decoding="async" />' +
          '</div>' +
          '<div class="bj-work-body">' +
            '<div class="bj-work-top">' +
              '<h3 class="bj-work-title">' + title + '</h3>' +
              '<span class="bj-arrow-pill" aria-hidden="true">' + arrow + '</span>' +
            '</div>' +
            '<span class="bj-work-type">' + cat + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderWorks(btn.getAttribute('data-filter'));
    });
  });

  /* ------------------------------------------------------------------------
     6. SLIDE-OVER PROJECT DRAWER (ZERO PAGE LEAVE + PRE-FILLED WHATSAPP CTA)
     ------------------------------------------------------------------------ */
  var drawerEl = document.getElementById('bj-drawer');
  var backdropEl = document.getElementById('bj-drawer-backdrop');
  var drawerScrollEl = document.getElementById('bj-drawer-scroll');
  var drawerCtaEl = document.getElementById('bj-drawer-cta');
  var drawerKickerEl = document.getElementById('bj-drawer-kicker');
  var openProjectId = null;

  function renderDrawerContent(projectId) {
    var p = PROJECTS.find(function (x) { return x.id === projectId; });
    if (!p || !drawerScrollEl) return;
    var isAr = currentLang() === 'ar';
    var title = isAr ? p.titleAr : p.titleEn;
    var cat = isAr ? p.catAr : p.catEn;
    var status = isAr ? p.statusAr : p.statusEn;

    if (drawerKickerEl) {
      drawerKickerEl.textContent = cat + ' · ' + status;
    }

    drawerScrollEl.innerHTML =
      '<h2 class="bj-drawer-title">' + title + '</h2>' +
      '<div class="bj-drawer-brief">' +
        '<div class="bj-brief-row">' +
          '<span class="bj-brief-key">' + (isAr ? 'الفكرة / التحدي' : 'Challenge') + '</span>' +
          '<span class="bj-brief-val">' + (isAr ? p.challengeAr : p.challengeEn) + '</span>' +
        '</div>' +
        '<div class="bj-brief-row">' +
          '<span class="bj-brief-key">' + (isAr ? 'الحل التصميمي' : 'Design Solution') + '</span>' +
          '<span class="bj-brief-val">' + (isAr ? p.solutionAr : p.solutionEn) + '</span>' +
        '</div>' +
        '<div class="bj-brief-row">' +
          '<span class="bj-brief-key">' + (isAr ? 'المخرجات' : 'Deliverables') + '</span>' +
          '<span class="bj-brief-val">' + (isAr ? p.deliverablesAr : p.deliverablesEn) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="bj-drawer-gallery">' +
        p.gallery.map(function (imgPath, i) {
          return '<figure><img src="' + asset(imgPath) + '" alt="' + title + ' — ' + (i + 1) + '" loading="eager" decoding="async" /></figure>';
        }).join('') +
      '</div>';

    if (drawerCtaEl) {
      var msg = isAr
        ? 'السلام عليكم بهاء، شفت مشروع «' + p.titleAr + '» في موقعك وعجبني هذا المستوى — حاب أطلب تصور مشابه لمشروعي.'
        : 'Hi Bahaa, I just viewed "' + p.titleEn + '" on your portfolio and love this level — I would like to request a similar direction for my project.';
      drawerCtaEl.setAttribute('href', buildWaUrl(msg));
      drawerCtaEl.textContent = isAr
        ? 'عاجبك هذا المستوى؟ اطلب تصور مشابه لمشروعك ←'
        : 'Like this level? Request a similar concept on WhatsApp →';
    }
  }

  function openDrawer(projectId) {
    openProjectId = projectId;
    renderDrawerContent(projectId);
    if (drawerScrollEl) drawerScrollEl.scrollTop = 0;
    if (backdropEl) backdropEl.classList.add('is-open');
    if (drawerEl) {
      drawerEl.classList.add('is-open');
      drawerEl.setAttribute('aria-hidden', 'false');
    }
    html.style.overflow = 'hidden';
  }

  function closeDrawer() {
    openProjectId = null;
    if (backdropEl) backdropEl.classList.remove('is-open');
    if (drawerEl) {
      drawerEl.classList.remove('is-open');
      drawerEl.setAttribute('aria-hidden', 'true');
    }
    html.style.overflow = '';
  }

  document.addEventListener('click', function (ev) {
    var card = ev.target.closest('[data-open-project]');
    if (card) {
      ev.preventDefault();
      openDrawer(card.getAttribute('data-open-project'));
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      closeDrawer();
      setMobMenu(false);
    }
    if ((ev.key === 'Enter' || ev.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-open-project')) {
      ev.preventDefault();
      openDrawer(document.activeElement.getAttribute('data-open-project'));
    }
  });

  if (backdropEl) backdropEl.addEventListener('click', closeDrawer);
  var drawerCloseBtn = document.getElementById('bj-drawer-close');
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);

  /* ------------------------------------------------------------------------
     7. INTERACTIVE 2-CLICK CLOSING BOX (WHATSAPP + 1-FIELD CALLBACK)
     ------------------------------------------------------------------------ */
  var scopeChips = Array.prototype.slice.call(document.querySelectorAll('[data-scope]'));
  var closingWaBtn = document.getElementById('bj-closing-wa');
  var callbackForm = document.getElementById('bj-callback-form');
  var callbackInput = document.getElementById('bj-callback-input');
  var callbackStatus = document.getElementById('bj-callback-status');

  var SCOPE_COPY = {
    arch: {
      ar: 'واجهة / فيلا / تصميم معماري',
      en: 'Facade / Villa / Architecture'
    },
    brand: {
      ar: 'هوية بصرية وتغليف جريء',
      en: 'Bold Brand Identity & Packaging'
    },
    full: {
      ar: 'مشروع كامل: مكان + هوية من عقل واحد',
      en: 'Full Project: Space + Brand Identity'
    },
    ai: {
      ar: 'نظام ذكاء صناعي / موقع تفاعلي',
      en: 'AI System / Interactive Website'
    }
  };

  var selectedScope = crmRoute === 'brands' ? 'brand' : (crmRoute === 'developers' ? 'arch' : (crmRoute === 'partners' ? 'ai' : 'full'));

  function syncClosingWhatsApp() {
    scopeChips.forEach(function (chip) {
      var isSel = chip.getAttribute('data-scope') === selectedScope;
      chip.classList.toggle('is-selected', isSel);
      chip.setAttribute('aria-pressed', isSel ? 'true' : 'false');
    });
    if (!closingWaBtn) return;
    var isAr = currentLang() === 'ar';
    var sc = SCOPE_COPY[selectedScope] || SCOPE_COPY.full;
    var msg = isAr
      ? 'السلام عليكم بهاء، اخترت مسار («' + sc.ar + '») من موقعك وحاب نبدأ بمكالمة التشخيص السريعة.'
      : 'Hi Bahaa, I selected "' + sc.en + '" on your site and would like to schedule a quick 15-min diagnostic call.';
    closingWaBtn.setAttribute('href', buildWaUrl(msg));
  }

  scopeChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      selectedScope = chip.getAttribute('data-scope') || 'full';
      syncClosingWhatsApp();
    });
  });

  // Clicking "Commission Space / Identity / AI / Unite" inside #services pre-selects that exact scope in #start!
  document.querySelectorAll('[data-pick-scope]').forEach(function (link) {
    link.addEventListener('click', function () {
      var sc = link.getAttribute('data-pick-scope');
      if (sc && SCOPE_COPY[sc]) {
        selectedScope = sc;
        syncClosingWhatsApp();
      }
    });
  });

  // Lightweight Editorial Scroll Reveal (fires once, zero scroll-jacking!)
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.bj-reveal'));
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var revIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            revIo.unobserve(en.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '0px 0px 120px 0px' });
      revealEls.forEach(function (el) { revIo.observe(el); });
    }
  }

  if (callbackForm && callbackInput && callbackStatus) {
    callbackForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var val = (callbackInput.value || '').trim();
      var isAr = currentLang() === 'ar';
      if (val.length < 5) {
        callbackStatus.textContent = isAr
          ? 'اكتب اسمك ورقم جوالك بشكل واضح عشان نتصل فيك اليوم.'
          : 'Please enter your name and phone number so we can call you today.';
        callbackInput.focus();
        return;
      }
      var sc = SCOPE_COPY[selectedScope] || SCOPE_COPY.full;
      try {
        var existing = JSON.parse(localStorage.getItem('bj_callbacks') || '[]');
        existing.push({ scope: selectedScope, contact: val, route: crmRoute, ts: new Date().toISOString() });
        localStorage.setItem('bj_callbacks', JSON.stringify(existing));
      } catch (e) {}

      var msg = isAr
        ? 'طلب اتصال اليوم من الموقع:\nالمسار: ' + sc.ar + '\nالاسم والجوال: ' + val
        : 'Callback request today:\nScope: ' + sc.en + '\nName & Phone: ' + val;

      callbackStatus.innerHTML = isAr
        ? 'تم تسجيل طلبك! لإرسال رقمك فوراً على واتساب بهاء بضغطة واحدة: <a href="' + buildWaUrl(msg) + '" target="_blank" rel="noopener noreferrer" style="color:#d9381e;font-weight:600;text-decoration:underline;">تأكيد عبر واتساب ←</a>'
        : 'Request saved! Tap once to confirm instantly via WhatsApp: <a href="' + buildWaUrl(msg) + '" target="_blank" rel="noopener noreferrer" style="color:#d9381e;font-weight:600;text-decoration:underline;">Send on WhatsApp →</a>';
      callbackInput.value = '';
    });
  }

  /* ------------------------------------------------------------------------
     9B. CAL.COM-STYLE INTERACTIVE FREE CONSULTATION SCHEDULER (/book/)
     ------------------------------------------------------------------------ */
  var bookerEl = document.getElementById('bj-booker');
  var syncBookerLang = null;

  if (bookerEl) {
    var calMonthEl = document.getElementById('bj-cal-month');
    var calPrevBtn = document.getElementById('bj-cal-prev');
    var calNextBtn = document.getElementById('bj-cal-next');
    var calWeekdaysEl = document.getElementById('bj-cal-weekdays');
    var calDaysEl = document.getElementById('bj-cal-days');
    var calDayLabelEl = document.getElementById('bj-cal-day-label');
    var calSlotsEl = document.getElementById('bj-cal-slots');
    var calTzSel = document.getElementById('bj-cal-tz');
    var calFmtBtns = Array.prototype.slice.call(document.querySelectorAll('[data-cal-fmt]'));
    var calChosenBox = document.getElementById('bj-cal-chosen-box');
    var calSummaryTz = document.getElementById('bj-cal-summary-tz');
    var calForm = document.getElementById('bj-cal-form');
    var bkNameEl = document.getElementById('bj-bk-name');
    var bkPhoneEl = document.getElementById('bj-bk-phone');
    var bkNotesEl = document.getElementById('bj-bk-notes');
    var bkErrEl = document.getElementById('bj-cal-err');
    var bkBackBtn = document.getElementById('bj-bk-back');
    var bkTrackBtns = Array.prototype.slice.call(document.querySelectorAll('[data-bk-track]'));
    var doneSummaryEl = document.getElementById('bj-cal-done-summary');
    var doneWaEl = document.getElementById('bj-done-wa');
    var doneGcalEl = document.getElementById('bj-done-gcal');
    var doneIcsBtn = document.getElementById('bj-done-ics');
    var doneResetBtn = document.getElementById('bj-done-reset');

    var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    var MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var WDAYS_SHORT_AR = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
    var WDAYS_SHORT_EN = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    var WDAYS_FULL_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    var WDAYS_FULL_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    // Standard Riyadh working consultation slots (hours in GMT+3, minutes)
    var BASE_SLOTS_AST = [
      [11, 0], [11, 30], [13, 0], [14, 0], [16, 0], [17, 0], [19, 0], [20, 0], [21, 0]
    ];

    var todayRaw = new Date();
    var todayMid = new Date(todayRaw.getFullYear(), todayRaw.getMonth(), todayRaw.getDate());

    function isDayAvailable(d) {
      if (d < todayMid) return false;
      if (d.getDay() === 5) return false; // Friday off (Saudi weekend)
      return true;
    }

    function firstAvailableFrom(start) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      for (var i = 0; i < 30; i++) {
        if (isDayAvailable(d)) return d;
        d.setDate(d.getDate() + 1);
      }
      return d;
    }

    var bkSelectedDate = firstAvailableFrom(todayMid);
    var bkViewYear = bkSelectedDate.getFullYear();
    var bkViewMonth = bkSelectedDate.getMonth();
    var bkFmt = '12';
    var bkSelectedSlot = null; // [hourAST, minAST]
    var bkLastConfirmed = null;

    var urlTrack = (new URLSearchParams(window.location.search).get('track') || '').toLowerCase();
    var bkTrack = SCOPE_COPY[urlTrack] ? urlTrack : 'full';

    function syncBkTracks() {
      bkTrackBtns.forEach(function (b) {
        var on = b.getAttribute('data-bk-track') === bkTrack;
        b.classList.toggle('is-selected', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    bkTrackBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        bkTrack = b.getAttribute('data-bk-track') || 'full';
        syncBkTracks();
      });
    });
    syncBkTracks();

    function getTzOffset() {
      if (!calTzSel) return 3;
      var opt = calTzSel.options[calTzSel.selectedIndex];
      return opt ? parseFloat(opt.getAttribute('data-offset') || '3') : 3;
    }

    function getTzLabel() {
      if (!calTzSel) return 'Asia/Riyadh (GMT+3)';
      var opt = calTzSel.options[calTzSel.selectedIndex];
      return opt ? opt.textContent : 'Asia/Riyadh (GMT+3)';
    }

    function formatClock(hourAST, minAST, addMins) {
      var offsetDiff = getTzOffset() - 3;
      var total = (hourAST + offsetDiff) * 60 + minAST + (addMins || 0);
      total = ((total % 1440) + 1440) % 1440;
      var h = Math.floor(total / 60);
      var m = total % 60;
      var mm = (m < 10 ? '0' : '') + m;
      if (bkFmt === '24') {
        return (h < 10 ? '0' : '') + h + ':' + mm;
      }
      var ampm = h >= 12 ? 'pm' : 'am';
      var h12 = h % 12;
      if (h12 === 0) h12 = 12;
      return h12 + ':' + mm + ampm;
    }

    function formatDayHeader(d, isAr) {
      if (isAr) {
        return WDAYS_FULL_AR[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS_AR[d.getMonth()];
      }
      var n = d.getDate();
      var suf = (n % 10 === 1 && n !== 11) ? 'st' : (n % 10 === 2 && n !== 12) ? 'nd' : (n % 10 === 3 && n !== 13) ? 'rd' : 'th';
      return WDAYS_FULL_EN[d.getDay()] + ' ' + n + suf;
    }

    function formatFullDate(d, isAr) {
      if (isAr) {
        return WDAYS_FULL_AR[d.getDay()] + '، ' + d.getDate() + ' ' + MONTHS_AR[d.getMonth()] + ' ' + d.getFullYear();
      }
      return WDAYS_FULL_EN[d.getDay()] + ', ' + MONTHS_EN[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
    }

    function renderBooker() {
      var isAr = currentLang() === 'ar';
      if (calMonthEl) {
        calMonthEl.innerHTML = (isAr ? MONTHS_AR[bkViewMonth] : MONTHS_EN[bkViewMonth]) + '<span>' + bkViewYear + '</span>';
      }
      if (calPrevBtn) {
        var atMin = (bkViewYear === todayMid.getFullYear() && bkViewMonth === todayMid.getMonth());
        calPrevBtn.disabled = atMin;
      }
      if (calNextBtn) {
        var maxD = new Date(todayMid.getFullYear(), todayMid.getMonth() + 3, 1);
        calNextBtn.disabled = (bkViewYear > maxD.getFullYear() || (bkViewYear === maxD.getFullYear() && bkViewMonth >= maxD.getMonth()));
      }
      if (calWeekdaysEl) {
        var wds = isAr ? WDAYS_SHORT_AR : WDAYS_SHORT_EN;
        calWeekdaysEl.innerHTML = wds.map(function (w) { return '<span>' + w + '</span>'; }).join('');
      }
      if (calDaysEl) {
        var firstDow = new Date(bkViewYear, bkViewMonth, 1).getDay();
        var daysInMonth = new Date(bkViewYear, bkViewMonth + 1, 0).getDate();
        var cells = [];
        for (var e = 0; e < firstDow; e++) cells.push('<span></span>');
        for (var day = 1; day <= daysInMonth; day++) {
          var dt = new Date(bkViewYear, bkViewMonth, day);
          var avail = isDayAvailable(dt);
          var isToday = dt.getTime() === todayMid.getTime();
          var isSel = dt.getTime() === bkSelectedDate.getTime();
          var cls = 'bj-cal-day' + (avail ? ' is-avail' : '') + (isToday ? ' is-today' : '') + (isSel ? ' is-selected' : '');
          cells.push(
            '<button type="button" class="' + cls + '" data-cal-day="' + day + '"' + (avail ? '' : ' disabled') + '>' + day + '</button>'
          );
        }
        calDaysEl.innerHTML = cells.join('');
      }
      if (calDayLabelEl) {
        calDayLabelEl.textContent = formatDayHeader(bkSelectedDate, isAr);
      }
      if (calSlotsEl) {
        calSlotsEl.innerHTML = BASE_SLOTS_AST.map(function (sl, i) {
          return (
            '<button type="button" class="bj-cal-slot-btn" data-slot-idx="' + i + '">' +
              '<span class="bj-cal-slot-dot" aria-hidden="true"></span>' +
              '<span>' + formatClock(sl[0], sl[1], 0) + '</span>' +
            '</button>'
          );
        }).join('');
      }
      if (bkNameEl) bkNameEl.placeholder = isAr ? 'محمد العتيبي' : 'Alex Mercer';
      if (bkNotesEl) bkNotesEl.placeholder = isAr ? 'اكتب فكرة مختصرة عن المشروع أو المدينة أو الموعد المستهدف...' : 'Share a quick note about your project, city, or target launch...';
      if (bkSelectedSlot && calChosenBox) {
        var range = formatClock(bkSelectedSlot[0], bkSelectedSlot[1], 0) + ' – ' + formatClock(bkSelectedSlot[0], bkSelectedSlot[1], 15);
        calChosenBox.innerHTML =
          '<span>' + formatFullDate(bkSelectedDate, isAr) + '</span>' +
          '<span dir="ltr">' + range + '</span>';
      }
      if (calSummaryTz) calSummaryTz.textContent = getTzLabel();
    }

    syncBookerLang = renderBooker;

    if (calDaysEl) {
      calDaysEl.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-cal-day]');
        if (!btn || btn.disabled) return;
        var day = parseInt(btn.getAttribute('data-cal-day'), 10);
        bkSelectedDate = new Date(bkViewYear, bkViewMonth, day);
        renderBooker();
      });
    }

    if (calPrevBtn) {
      calPrevBtn.addEventListener('click', function () {
        var d = new Date(bkViewYear, bkViewMonth - 1, 1);
        bkViewYear = d.getFullYear();
        bkViewMonth = d.getMonth();
        renderBooker();
      });
    }

    if (calNextBtn) {
      calNextBtn.addEventListener('click', function () {
        var d = new Date(bkViewYear, bkViewMonth + 1, 1);
        bkViewYear = d.getFullYear();
        bkViewMonth = d.getMonth();
        renderBooker();
      });
    }

    calFmtBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        bkFmt = btn.getAttribute('data-cal-fmt') || '12';
        calFmtBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderBooker();
      });
    });

    if (calTzSel) {
      calTzSel.addEventListener('change', renderBooker);
    }

    if (calSlotsEl) {
      calSlotsEl.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-slot-idx]');
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-slot-idx'), 10);
        bkSelectedSlot = BASE_SLOTS_AST[idx];
        bookerEl.setAttribute('data-step', 'form');
        if (bkErrEl) bkErrEl.textContent = '';
        renderBooker();
        if (bkNameEl) bkNameEl.focus();
      });
    }

    if (bkBackBtn) {
      bkBackBtn.addEventListener('click', function () {
        bookerEl.setAttribute('data-step', 'pick');
      });
    }

    function toUtcStamp(dateObj, hourAST, minAST, addMins) {
      var utcMs = Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), hourAST - 3, minAST + (addMins || 0), 0);
      var u = new Date(utcMs);
      function pad(n) { return (n < 10 ? '0' : '') + n; }
      return '' + u.getUTCFullYear() + pad(u.getUTCMonth() + 1) + pad(u.getUTCDate()) + 'T' + pad(u.getUTCHours()) + pad(u.getUTCMinutes()) + '00Z';
    }

    if (calForm) {
      calForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var isAr = currentLang() === 'ar';
        var name = (bkNameEl && bkNameEl.value || '').trim();
        var phone = (bkPhoneEl && bkPhoneEl.value || '').trim();
        var notes = (bkNotesEl && bkNotesEl.value || '').trim();

        if (name.length < 2) {
          if (bkErrEl) bkErrEl.textContent = isAr ? 'فضلاً اكتب اسمك الكامل.' : 'Please enter your name.';
          if (bkNameEl) bkNameEl.focus();
          return;
        }
        if (phone.length < 7) {
          if (bkErrEl) bkErrEl.textContent = isAr ? 'فضلاً اكتب رقم جوال صحيح للتواصل وتأكيد الرابط.' : 'Please enter a valid WhatsApp / phone number.';
          if (bkPhoneEl) bkPhoneEl.focus();
          return;
        }
        if (bkErrEl) bkErrEl.textContent = '';

        var sc = SCOPE_COPY[bkTrack] || SCOPE_COPY.full;
        var slot = bkSelectedSlot || BASE_SLOTS_AST[0];
        var dateTxt = formatFullDate(bkSelectedDate, isAr);
        var timeRange = formatClock(slot[0], slot[1], 0) + ' – ' + formatClock(slot[0], slot[1], 15);
        var tzLbl = getTzLabel();
        var startUtc = toUtcStamp(bkSelectedDate, slot[0], slot[1], 0);
        var endUtc = toUtcStamp(bkSelectedDate, slot[0], slot[1], 15);

        bkLastConfirmed = { name: name, phone: phone, notes: notes, track: sc, dateTxt: dateTxt, timeRange: timeRange, tzLbl: tzLbl, startUtc: startUtc, endUtc: endUtc };

        try {
          var saved = JSON.parse(localStorage.getItem('bj_consultations') || '[]');
          saved.push({ name: name, phone: phone, track: bkTrack, date: dateTxt, time: timeRange, tz: tzLbl, notes: notes, ts: new Date().toISOString() });
          localStorage.setItem('bj_consultations', JSON.stringify(saved));
        } catch (e) {}

        var waMsg = isAr
          ? 'السلام عليكم بهاء، حجزت استشارة مجانية (15 دقيقة) عبر موقعك:\n• التاريخ: ' + dateTxt + '\n• الوقت: ' + timeRange + ' (' + tzLbl + ')\n• المسار: ' + sc.ar + '\n• الاسم: ' + name + '\n• الجوال: ' + phone + (notes ? '\n• نبذة: ' + notes : '')
          : 'Hi Bahaa, I booked a free 15-min consultation via your website:\n• Date: ' + dateTxt + '\n• Time: ' + timeRange + ' (' + tzLbl + ')\n• Track: ' + sc.en + '\n• Name: ' + name + '\n• Phone: ' + phone + (notes ? '\n• Notes: ' + notes : '');

        if (doneWaEl) doneWaEl.setAttribute('href', buildWaUrl(waMsg));

        var gcalTitle = isAr ? 'استشارة مجانية — بهاء جاها' : 'Free Consultation — Bahaa Jaha';
        var gcalDetails = (isAr ? 'مسار المشروع: ' + sc.ar : 'Project Track: ' + sc.en) + (notes ? '\n' + notes : '') + '\nWhatsApp: +966 58 270 7520';
        var gcalUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
          '&text=' + encodeURIComponent(gcalTitle) +
          '&dates=' + startUtc + '/' + endUtc +
          '&details=' + encodeURIComponent(gcalDetails) +
          '&location=' + encodeURIComponent('Google Meet');
        if (doneGcalEl) doneGcalEl.setAttribute('href', gcalUrl);

        if (doneSummaryEl) {
          doneSummaryEl.innerHTML =
            '<div class="bj-cal-done-row"><span>' + (isAr ? 'التاريخ' : 'Date') + '</span><strong>' + dateTxt + '</strong></div>' +
            '<div class="bj-cal-done-row"><span>' + (isAr ? 'الوقت' : 'Time') + '</span><strong dir="ltr">' + timeRange + ' · ' + tzLbl + '</strong></div>' +
            '<div class="bj-cal-done-row"><span>' + (isAr ? 'المسار' : 'Track') + '</span><strong>' + (isAr ? sc.ar : sc.en) + '</strong></div>' +
            '<div class="bj-cal-done-row"><span>' + (isAr ? 'الاسم' : 'Name') + '</span><strong>' + name + '</strong></div>';
        }

        bookerEl.setAttribute('data-step', 'done');
      });
    }

    if (doneIcsBtn) {
      doneIcsBtn.addEventListener('click', function () {
        if (!bkLastConfirmed) return;
        var b = bkLastConfirmed;
        var ics = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Bahaa Jaha//Consultation//EN',
          'BEGIN:VEVENT',
          'DTSTART:' + b.startUtc,
          'DTEND:' + b.endUtc,
          'SUMMARY:Free Consultation — Bahaa Jaha',
          'DESCRIPTION:15-min consultation (' + b.track.en + ') · WhatsApp +966 58 270 7520',
          'LOCATION:Google Meet',
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');
        var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'bahaa-jaha-consultation.ics';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }

    if (doneResetBtn) {
      doneResetBtn.addEventListener('click', function () {
        bookerEl.setAttribute('data-step', 'pick');
      });
    }

    renderBooker();
  }

  /* ------------------------------------------------------------------------
     9. SCROLL-DRIVEN STANDING -> SITTING CINEMATIC WORLD FOOTER (84 WEBP FRAMES)
        - Starts standing beside the brushed-steel chair as footer enters
        - Smoothly turns, steps back, sits down & crosses legs by 100% bottom scroll!
        - Desktop hover parallax + mobile dynamic horizontal tracking (zero jitter!)
     ------------------------------------------------------------------------ */
  var footEl = document.getElementById('bj-footer');
  var footSticky = document.getElementById('bj-ft-sticky');
  var footCanvas = document.getElementById('bj-ft-canvas');
  var backTopBtn = document.getElementById('bj-back-top');

  if (backTopBtn) {
    backTopBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
    });
  }

  if (footEl && footCanvas) {
    var FT_COUNT = 72;
    var ftFrames = new Array(FT_COUNT);
    var ftPreloadStarted = false;
    var ftDrawnIdx = -1;
    var ftCurrentIdx = reduceMotion ? (FT_COUNT - 1) : 0;
    var ftSmoothP = reduceMotion ? 1 : -1;
    var ftRaf = 0;
    var ftLastW = window.innerWidth || 1440;
    var ftLockedH = (footSticky && footSticky.offsetHeight) || window.innerHeight || 900;
    var ftHoverX = 0;
    var ftHoverY = 0;

    function ftPad2(n) { return n < 10 ? '0' + n : '' + n; }
    function ftUrl(idx) { return asset('assets/footer-sit/s_' + ftPad2(idx) + '.webp?v=sit4k'); }

    function resizeFootCanvas() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      var rect = (footSticky || footEl).getBoundingClientRect();
      var w = Math.max(320, Math.round(rect.width || window.innerWidth || 1440));
      var h = Math.max(320, Math.round(isTouchDevice ? ftLockedH : (rect.height || window.innerHeight || 900)));
      if (footCanvas.width !== Math.round(w * dpr) || footCanvas.height !== Math.round(h * dpr)) {
        footCanvas.width = Math.round(w * dpr);
        footCanvas.height = Math.round(h * dpr);
        ftDrawnIdx = -1;
      }
    }

    function findNearestFootImg(idx) {
      var img = ftFrames[idx];
      if (img && img.complete && img.naturalWidth) return img;
      for (var d = 1; d < FT_COUNT; d++) {
        var bwd = ftFrames[idx - d];
        if (bwd && bwd.complete && bwd.naturalWidth) return bwd;
        var fwd = ftFrames[idx + d];
        if (fwd && fwd.complete && fwd.naturalWidth) return fwd;
      }
      return null;
    }

    function drawFootFrame(idx, prog) {
      idx = Math.max(0, Math.min(FT_COUNT - 1, idx));
      ftCurrentIdx = idx;
      var img = findNearestFootImg(idx);
      if (!img) return;
      if (idx === ftDrawnIdx && !isTouchDevice) return;

      var ctx = footCanvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      var w = footCanvas.width;
      var h = footCanvas.height;
      var sw = img.naturalWidth;
      var sh = img.naturalHeight;
      var scale = Math.max(w / sw, h / sh);
      var dw = sw * scale;
      var dh = sh * scale;

      var tall = h > w;
      // On portrait mobile: Bahaa starts right in front of chair (54.5%) and settles with crossed sneaker centered (52.5%)!
      var fx = tall ? (0.545 - 0.02 * clamp01(prog || 0)) : 0.50;
      var fy = tall ? 0.43 : 0.45;
      var x = Math.min(0, Math.max(w - dw, w * 0.5 - dw * fx));
      var y = Math.min(0, Math.max(h - dh, h * 0.5 - dh * fy));

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, sw, sh, x, y, dw, dh);
      ftDrawnIdx = idx;
    }

    function preloadFootFrames() {
      if (ftPreloadStarted) return;
      ftPreloadStarted = true;

      function loadOne(idx) {
        if (ftFrames[idx]) return;
        var im = new Image();
        im.decoding = 'async';
        im.onload = function () {
          if (ftDrawnIdx < 0 || ftCurrentIdx === idx) {
            ftDrawnIdx = -1;
            drawFootFrame(ftCurrentIdx, Math.max(0, ftSmoothP));
          }
        };
        im.src = ftUrl(idx);
        ftFrames[idx] = im;
      }

      // First & last frames immediately, then keyframes every 6, then every 2, then all 84
      loadOne(0);
      loadOne(FT_COUNT - 1);
      for (var a = 6; a < FT_COUNT; a += 6) loadOne(a);

      setTimeout(function () {
        for (var b = 2; b < FT_COUNT; b += 2) loadOne(b);
      }, 220);

      setTimeout(function () {
        var cursor = 1;
        function chunk() {
          var end = Math.min(FT_COUNT, cursor + 14);
          for (var c = cursor; c < end; c++) loadOne(c);
          cursor = end;
          if (cursor < FT_COUNT) setTimeout(chunk, 55);
        }
        chunk();
      }, 520);
    }

    function tickFoot() {
      ftRaf = 0;
      var vh = isTouchDevice ? ftLockedH : ((footSticky && footSticky.offsetHeight) || window.innerHeight || 900);
      var r = footEl.getBoundingClientRect();

      // Start preloading well before the user reaches the consultation section so ALL 72 frames are cached in RAM!
      if (r.top < vh * 4.5) preloadFootFrames();

      // Start sitting the instant footer enters from bottom (r.top = 96% vh)
      // and FINISH sitting + crossing legs just BEFORE footer fills 100% of screen (r.top = 6% vh)!
      // Zero extra sticky scroll length — when footer fills screen, he is already seated & settled!
      var startTop = vh * 0.96;
      var endTop = vh * 0.06;
      var targetP = reduceMotion ? 1 : clamp01((startTop - r.top) / Math.max(1, startTop - endTop));

      if (ftSmoothP < 0 || reduceMotion || isTouchDevice) {
        ftSmoothP = targetP;
      } else {
        var diff = targetP - ftSmoothP;
        if (Math.abs(diff) < 0.0004) {
          ftSmoothP = targetP;
        } else {
          ftSmoothP += diff * 0.26;
          ftRaf = requestAnimationFrame(tickFoot);
        }
      }

      if (r.top < vh * 1.4 && r.bottom > -vh * 0.2) {
        var idx = Math.round(ftSmoothP * (FT_COUNT - 1));
        drawFootFrame(idx, ftSmoothP);
      }
    }

    function onFootScroll() {
      if (!ftRaf) ftRaf = requestAnimationFrame(tickFoot);
    }

    if (!reduceMotion && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
      footEl.addEventListener('mousemove', function (e) {
        var r = footEl.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        var ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
        ftHoverX = -nx * 14;
        ftHoverY = -ny * 8;
        footCanvas.style.transform = 'translate3d(' + ftHoverX.toFixed(1) + 'px, ' + ftHoverY.toFixed(1) + 'px, 0) scale(1.04)';
      }, { passive: true });

      footEl.addEventListener('mouseleave', function () {
        ftHoverX = 0;
        ftHoverY = 0;
        footCanvas.style.transform = 'translate3d(0px, 0px, 0) scale(1.04)';
      });
    }

    resizeFootCanvas();
    window.addEventListener('scroll', onFootScroll, { passive: true });
    window.addEventListener('resize', function () {
      var cw = window.innerWidth || 1440;
      if (isTouchDevice && Math.abs(cw - ftLastW) < 4) return;
      ftLastW = cw;
      ftLockedH = (footSticky && footSticky.offsetHeight) || window.innerHeight || 900;
      resizeFootCanvas();
      onFootScroll();
    }, { passive: true });

    // Kick off gentle initial frame load on subpages (/book/, /developers/) where footer is closer
    if (crmRoute !== 'main') preloadFootFrames();
    tickFoot();
  }

  /* ------------------------------------------------------------------------
     8. MOBILE DRAWER & SIGNATURE TRACKING EYES
     ------------------------------------------------------------------------ */
  var mobDrawer = document.getElementById('bj-mob-drawer');
  var mobOpen = document.getElementById('bj-mob-open');
  var mobClose = document.getElementById('bj-mob-close');

  function setMobMenu(open) {
    if (!mobDrawer || !mobOpen) return;
    mobDrawer.classList.toggle('is-open', open);
    mobDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    mobOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
    html.style.overflow = open ? 'hidden' : '';
  }

  if (mobOpen) mobOpen.addEventListener('click', function () { setMobMenu(true); });
  if (mobClose) mobClose.addEventListener('click', function () { setMobMenu(false); });
  if (mobDrawer) {
    mobDrawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMobMenu(false); });
    });
  }

  var eyesWrap = document.querySelector('[data-bj="eyes"]');
  var pupils = eyesWrap ? Array.prototype.slice.call(eyesWrap.querySelectorAll('[data-bj="pupil"]')) : [];
  if (!reduceMotion && eyesWrap && pupils.length) {
    window.addEventListener('pointermove', function (ev) {
      var rect = eyesWrap.getBoundingClientRect();
      if (!rect.width) return;
      var angle = Math.atan2(ev.clientY - (rect.top + rect.height * 0.5), ev.clientX - (rect.left + rect.width * 0.5));
      var dist = Math.min(3.0, Math.hypot(ev.clientX - rect.left, ev.clientY - rect.top) / 55);
      var tx = (Math.cos(angle) * dist).toFixed(2);
      var ty = (Math.sin(angle) * dist).toFixed(2);
      for (var i = 0; i < pupils.length; i++) {
        pupils[i].style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
      }
    }, { passive: true });

    (function blinkLoop() {
      setTimeout(function () {
        if (!document.hidden) {
          eyesWrap.classList.add('is-blinking');
          setTimeout(function () { eyesWrap.classList.remove('is-blinking'); }, 115);
        }
        blinkLoop();
      }, 2800 + Math.random() * 3600);
    })();
  }

  /* ------------------------------------------------------------------------
     9. INITIALIZE IMMEDIATELY (ZERO PRELOADER, INSTANT PAINT)
     ------------------------------------------------------------------------ */
  setLang(initLang, false);
  playHeroVideo();
})();
