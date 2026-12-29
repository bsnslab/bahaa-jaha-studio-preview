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
     1. CURATED FLAGSHIP REAL PROJECTS (10 APPROVED WORKS — FULL EDITORIAL CASE STUDIES)
        Powered by authentic approved Brand Briefs, Official Vector Logos & MAVNA Monograph
     ------------------------------------------------------------------------ */
  var PROJECTS = [
    {
      id: 'arch-athar',
      cat: 'arch',
      track: 'arch',
      theme: {
        bg: '#f6f2ea', surface: '#ece5d9', ink: '#15120f',
        muted: 'rgba(21,18,15,0.62)', line: 'rgba(21,18,15,0.12)',
        accent: '#9b7348', accentInk: '#ffffff', barBg: 'rgba(246,242,234,0.9)'
      },
      statusAr: 'عمارة وتصميم داخلي · سكن خاص',
      statusEn: 'Architecture & Interior · Private Residence',
      catAr: 'عمارة وتصميم داخلي',
      catEn: 'Architecture & Interiors',
      titleAr: 'فيلا أثر (ATHAR)',
      titleEn: 'ATHAR Residence',
      hookAr: 'واجهة تحفظ خصوصية البيت، ومدخل غائر يجعل الوصول إليه لحظة مستقلة عن الشارع.',
      hookEn: 'A private street frontage gives way to a recessed entrance, setting arrival apart from the street.',
      manifestoAr: '«في قلبه فناء مفتوح على السماء حول شجرة زيتون، تلتف حوله الصالة والمجلس.»',
      manifestoEn: '“At its heart, a courtyard open to the sky around an olive tree, with the living room and majlis gathered round it.”',
      essayAr: 'بيت من طابقين في كتلة واحدة من الترافرتين بلون العسل، يقف خلف جدار حجري هادئ وبوابة من شرائح البرونز. نوافذه ضيقة وعميقة، تعلو كلّاً منها شاشة برونزية بشبكة مربعات دقيقة تحفظ الداخل وتُسقط الضوء نقاطاً على الأرض، ليعيش البيت بين هدوء الحجر ودفء الظل طوال اليوم.',
      essayEn: 'A two-storey house in a single volume of honey travertine, set behind a quiet stone wall and a gate of bronze slats. Its windows are narrow and deep, each crowned by a bronze screen in a fine square grid that keeps the rooms private and lets light fall in points across the floor.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Typology', vAr: 'سكن خاص · فيلا فناء', vEn: 'Private Courtyard Residence' },
        { kAr: 'البرنامج الفراغي', kEn: 'Programme', vAr: 'مجلس، صالة عائلية، فناء داخلي', vEn: 'Majlis, family living room, inner courtyard' },
        { kAr: 'الخامات الرئيسية', kEn: 'Materials', vAr: 'ترافرتين عسلي، برونز، بلوط، كتان', vEn: 'Honey travertine, bronze, oak, linen' },
        { kAr: 'نطاق العمل', kEn: 'Scope', vAr: 'التصميم المعماري · الداخل · الإخراج البصري', vEn: 'Architecture · Interiors · 4K Visualization' }
      ],
      dnaLabelAr: 'لوحة الخامات والضوء',
      dnaLabelEn: 'Material & Light Palette',
      swatches: [
        { nameAr: 'ترافرتين عسلي', nameEn: 'Honey Travertine', hex: '#D6C2A3' },
        { nameAr: 'برونز مؤكسد', nameEn: 'Aged Bronze', hex: '#5A4331' },
        { nameAr: 'بلوط دافئ', nameEn: 'Warm Oak', hex: '#9E7852' },
        { nameAr: 'كتان طبيعي', nameEn: 'Raw Linen', hex: '#EDE6D9' }
      ],
      typeSpecAr: 'العمارة والضوء: فتحات عميقة + مشربيات برونزية مربعة',
      typeSpecEn: 'Light Grammar: Deep reveals + fine bronze grid screens',
      pillars: [
        { n: '01', tAr: 'خصوصية الشارع', tEn: 'Street Privacy', dAr: 'واجهة صمّاء هادئة تفصل الداخل عن الضجيج.', dEn: 'Quiet stone wall separating home from street.' },
        { n: '02', tAr: 'فناء السماء', tEn: 'Sky Courtyard', dAr: 'شجرة زيتون في قلب البيت توحّد الصالة والمجلس.', dEn: 'Central olive courtyard linking living and majlis.' },
        { n: '03', tAr: 'هندسة الظل', tEn: 'Shaded Daylight', dAr: 'شاشات برونزية تصفّي شمس العصر إلى نقوش دافئة.', dEn: 'Bronze screens filtering harsh sun into calm patterns.' }
      ],
      tagsAr: ['فيلا فناء', 'تصميم داخلي', 'ترافرتين وبرونز', 'إخراج 4K'],
      tagsEn: ['Courtyard Villa', 'Interior Design', 'Travertine & Bronze', '4K Renders'],
      cover: 'assets/works/p05-athar/cover.webp',
      coverCapAr: 'الباب إطاراً للشارع — عتبة المدخل الغائر',
      coverCapEn: 'The door frames the street — recessed entry threshold',
      chapters: [
        {
          num: '01',
          tAr: 'الكتلة الخارجية ولحظة الوصول',
          tEn: 'Exterior Massing & Arrival',
          noteAr: 'تكوين حجري هادئ يقرأ ظل الأشجار وحركة الشمس في آخر النهار.',
          noteEn: 'A calm travertine volume calibrated for acacia shadow and late-afternoon sun.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p05-athar/g_01.webp', capAr: 'البيت من الشارع في آخر الشمس', capEn: 'The house from the street in the last sun' }] },
            { type: 'pair', items: [
              { src: 'assets/works/p05-athar/g_05.webp', capAr: 'الوصول نحو المدخل الغائر', capEn: 'Arrival toward the recessed threshold' },
              { src: 'assets/works/p05-athar/g_06.webp', capAr: 'ظل الأكاسيا على الحجر الجيري', capEn: 'Acacia shadow across honey travertine' }
            ] }
          ]
        },
        {
          num: '02',
          tAr: 'الداخل: المجلس وصالة الضوء',
          tEn: 'Interiors: The Majlis & Living Room',
          noteAr: 'اتساع مزدوج الارتفاع يوازن بين وقار الضيافة السعودية ونعومة الضوء المصفّى.',
          noteEn: 'Double-height serenity balancing Saudi hospitality gravitas with filtered natural light.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p05-athar/g_02.webp', capAr: 'المجلس بعد العصر', capEn: 'The majlis, late afternoon' }] },
            { type: 'full', items: [{ src: 'assets/works/p05-athar/g_03.webp', capAr: 'خيط الشمس في الصالة العائلية', capEn: 'A shaft of sun in the family living room' }] }
          ]
        },
        {
          num: '03',
          tAr: 'الفناء وتفاصيل الحرفية',
          tEn: 'Courtyard & Architectural Details',
          noteAr: 'كل فتحة وشاشة برونزية مرسومة بمقياس يقرأ الضوء قبل الزينة.',
          noteEn: 'Every opening and bronze screen proportioned around daylight and privacy.',
          spreads: [
            { type: 'trio', items: [
              { src: 'assets/works/p05-athar/g_04.webp', capAr: 'الفناء نحو السماء', capEn: 'The courtyard, looking up' },
              { src: 'assets/works/p05-athar/g_07.webp', capAr: 'الشاشة البرونزية المثقّبة', capEn: 'The perforated bronze screen' },
              { src: 'assets/works/p05-athar/g_08.webp', capAr: 'النافذة العميقة في الكتلة', capEn: 'The deep-set window reveal' }
            ] }
          ]
        }
      ],
      gallery: [
        'assets/works/p05-athar/cover.webp', 'assets/works/p05-athar/g_01.webp', 'assets/works/p05-athar/g_02.webp',
        'assets/works/p05-athar/g_03.webp', 'assets/works/p05-athar/g_04.webp', 'assets/works/p05-athar/g_05.webp',
        'assets/works/p05-athar/g_06.webp', 'assets/works/p05-athar/g_07.webp', 'assets/works/p05-athar/g_08.webp'
      ]
    },
    {
      id: 'brand-forma',
      cat: 'brand',
      track: 'brand',
      logo: 'assets/brand-logos/forma-light.svg',
      theme: {
        bg: '#0c0c0c', surface: '#151517', ink: '#f2efe9',
        muted: 'rgba(242,239,233,0.62)', line: 'rgba(242,239,233,0.12)',
        accent: '#ff4f1a', accentInk: '#ffffff', barBg: 'rgba(12,12,12,0.9)'
      },
      statusAr: 'هوية بصرية متكاملة · استراتيجية ومطبوعات',
      statusEn: 'Complete Brand Identity · Strategy & Print',
      catAr: 'هويات بصرية',
      catEn: 'Brand Identity',
      titleAr: 'استوديو فورما (FORMA)',
      titleEn: 'FORMA STUDIO',
      hookAr: 'اختلافك، له حضور — هوية استوديو إبداعي تُقاس بأعمالها لا بكثرة الكلام.',
      hookEn: 'Find the difference. Give it presence — a strategy, identity, and digital studio judged strictly by its work.',
      manifestoAr: '«اختلافك، له حضور. SHOW, DON’T CLAIM.»',
      manifestoEn: '“Find the difference. Give it presence. SHOW, DON’T CLAIM.”',
      essayAr: 'بُنيت هوية FORMA STUDIO لتقف بثقة بجانب أفضل الوكالات العالمية. شعار مرسوم يدوياً من سطرين بمسافة ثابتة لا تتغير، وحرف O يتمدّد عبر خطه المستقيم ليصنع إطاراً حياً للمطبوعات والبطاقات المقصوصة بحواف برتقالية بارزة تفرض حضورها من أول لمسة.',
      essayEn: 'FORMA STUDIO is built to stand next to the best international agencies and be judged by its work alone. A custom two-line drawn wordmark paired with an extending O-frame, bespoke FORMA Wide typography, matte obsidian surfaces, and razor-sharp Signal Orange edge painting.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Discipline', vAr: 'هوية بصرية ونظام طباعة', vEn: 'Brand Identity & Type System' },
        { kAr: 'الفكرة المركزية', kEn: 'Core Idea', vAr: 'حرف O القابل للتمدّد كإطار عرض', vEn: 'Extending O-frame as a showcase window' },
        { kAr: 'الخطوط المعتمدة', kEn: 'Typography', vAr: 'FORMA Wide (خاص) + IBM Plex Arabic', vEn: 'FORMA Wide (Custom) + IBM Plex Arabic' },
        { kAr: 'المخرجات', kEn: 'Deliverables', vAr: 'الشعار · النظام البصري · المطبوعات · الشارع', vEn: 'Wordmark · Brand System · Tactile Print · OOH' }
      ],
      dnaLabelAr: 'الألوان الرسمية للهوية (اضغط للنسخ)',
      dnaLabelEn: 'Official Brand Palette (Click to Copy)',
      swatches: [
        { nameAr: 'أسود حبري', nameEn: 'Ink Black', hex: '#0C0C0C' },
        { nameAr: 'برتقالي إشارة', nameEn: 'Signal Orange', hex: '#FF4F1A' },
        { nameAr: 'أبيض ورقي', nameEn: 'Paper White', hex: '#F2EFE9' },
        { nameAr: 'رمادي رمادي', nameEn: 'Ash', hex: '#8C8781' }
      ],
      typeSpecAr: 'الخطوط: FORMA Wide (مرسوم من الشعار) · IBM Plex Sans Arabic',
      typeSpecEn: 'Typeface: FORMA Wide (drawn from mark) · IBM Plex Sans Arabic',
      pillars: [
        { n: '01', tAr: 'أثبت لا تدّعِ', tEn: 'Show, Don’t Claim', dAr: 'لغة واثقة ومختصرة تترك العمل يتحدث أولاً.', dEn: 'Confident, minimal voice letting craft lead.' },
        { n: '02', tAr: 'حرفية ملموسة', tEn: 'Tactile Craft', dAr: 'حواف برتقالية مطلية وقوالب معدنية وورق ثقيل.', dEn: 'Painted orange edges, metal blocks & heavy stock.' },
        { n: '03', tAr: 'نظام قابل للتوسّع', tEn: 'Living System', dAr: 'من بطاقة العمل إلى لافتات الواجهة وبوستر الشارع.', dEn: 'Scales from die-cut cards to facade fins & OOH.' }
      ],
      tagsAr: ['هوية استوديو', 'خط مخصص', 'قصّات بارزة', 'مطبوعات فاخرة'],
      tagsEn: ['Studio Identity', 'Custom Type', 'Die-Cut Print', 'Signal Orange'],
      cover: 'assets/works/p04-forma/cover.webp',
      coverCapAr: 'حافة البطاقات المطلية بالبرتقالي القرمزي — Signal Orange',
      coverCapEn: 'Card stack close-up with signature Signal Orange edge painting',
      chapters: [
        {
          num: '01',
          tAr: 'نظام الهوية والمطبوعات الملموسة',
          tEn: 'Identity System & Tactile Print',
          noteAr: 'الورق الأسود المطفي والقصّات الحقيقية تجعل أول لمسة للهوية لا تُنسى.',
          noteEn: 'Matte obsidian paper, die-cut apertures, and Signal Orange accents engineered for first touch.',
          spreads: [
            { type: 'pair', cls: 'is-sq-pair', items: [
              { src: 'assets/works/p04-forma/g_01.webp', capAr: 'بطاقات العمل بفتحة حرف O وحافة برتقالية', capEn: 'Die-cut business cards with orange edge' },
              { src: 'assets/works/p04-forma/g_13.webp', capAr: 'لوحة النظام البصري المعتمدة — Brand System', capEn: 'Approved Brand System Master Board' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p04-forma/g_02.webp', capAr: 'مفتاح المسافة البرتقالي — مساحة للأفكار', capEn: 'Orange space bar — Room for ideas' },
              { src: 'assets/works/p04-forma/g_04.webp', capAr: 'حقيبة البورتفوليو الجلدية للاستوديو', capEn: 'Black leather studio portfolio case' }
            ] },
            { type: 'pair', items: [
              { src: 'assets/works/p04-forma/g_05.webp', capAr: 'كتاب بروفات الاستوديو المطبوع', capEn: 'Studio proof book with orange interior' },
              { src: 'assets/works/p04-forma/g_06.webp', capAr: 'قالب الطباعة المعدني المحفور', capEn: 'Cast metal letterpress printing block' }
            ] }
          ]
        },
        {
          num: '02',
          tAr: 'الحضور في الشارع والعمارة والاستوديو',
          tEn: 'Street, Spatial & Studio Presence',
          noteAr: 'امتداد الشعار والرمز المعماري من الورق إلى الواجهات والشارع والإضاءة.',
          noteEn: 'Extending the wordmark and O-frame from print into architecture, street posters, and studio light.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p04-forma/g_03.webp', capAr: 'بوستر الشارع — SHOW, DON’T CLAIM.', capEn: 'Street wall poster — SHOW, DON’T CLAIM.' }] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p04-forma/g_08.webp', capAr: 'لوحة الأكريليك المعدنية بحافة مضيئة', capEn: 'Brushed acrylic sign with glowing orange edge' },
              { src: 'assets/works/p04-forma/g_17.webp', capAr: 'شريط بطاقات الاستوديو المقصوصة', capEn: 'Studio die-cut card strip' }
            ] },
            { type: 'trio', items: [
              { src: 'assets/works/p04-forma/g_09.webp', capAr: 'حروف الهوية بين زعانف الواجهة', capEn: 'Lettering framed between facade fins' },
              { src: 'assets/works/p04-forma/g_10.webp', capAr: 'رمز O المنفوخ في فناء الاستوديو', capEn: 'Inflatable O installation in the courtyard' },
              { src: 'assets/works/p04-forma/g_12.webp', capAr: 'حقيبة القماش للاستوديو', capEn: 'Heavy cotton studio tote bag' }
            ] },
            { type: 'pair', cls: 'is-sq-pair', items: [
              { src: 'assets/works/p04-forma/g_14.webp', capAr: 'منضدة الحرف — عرض الأدوات المطبوعة', capEn: 'The craft bench — physical studio artifacts' },
              { src: 'assets/works/p04-forma/g_15.webp', capAr: 'نافذة العرض — إطار O الحي', capEn: 'Show window — the living O frame' }
            ] }
          ]
        }
      ],
      gallery: [
        'assets/works/p04-forma/cover.webp', 'assets/works/p04-forma/g_01.webp', 'assets/works/p04-forma/g_13.webp',
        'assets/works/p04-forma/g_02.webp', 'assets/works/p04-forma/g_04.webp', 'assets/works/p04-forma/g_05.webp',
        'assets/works/p04-forma/g_06.webp', 'assets/works/p04-forma/g_03.webp', 'assets/works/p04-forma/g_08.webp',
        'assets/works/p04-forma/g_17.webp', 'assets/works/p04-forma/g_09.webp', 'assets/works/p04-forma/g_10.webp',
        'assets/works/p04-forma/g_12.webp', 'assets/works/p04-forma/g_14.webp', 'assets/works/p04-forma/g_15.webp'
      ]
    },
    {
      id: 'arch-naseem',
      cat: 'arch',
      track: 'arch',
      theme: {
        bg: '#f7f8f8', surface: '#ebeef0', ink: '#101619',
        muted: 'rgba(16,22,25,0.62)', line: 'rgba(16,22,25,0.12)',
        accent: '#1f5c6e', accentInk: '#ffffff', barBg: 'rgba(247,248,248,0.9)'
      },
      statusAr: 'عمارة وتصميم داخلي · سكن خاص ساحلي',
      statusEn: 'Architecture & Interior · Coastal Residence',
      catAr: 'عمارة وتصميم داخلي',
      catEn: 'Architecture & Interiors',
      titleAr: 'فيلا نسيم (NASEEM)',
      titleEn: 'NASEEM Coastal Villa',
      hookAr: 'بيت أبيض يلتقي بالماء؛ تنفتح صالته العالية على مسبح طويل، وتحفظ شرائح الخشب خصوصية الطابق العلوي.',
      hookEn: 'A white house that meets the water: its tall living room opens onto a long pool, while timber slats keep the upper floor private.',
      manifestoAr: '«كتلتان من الجص الأبيض على قاعدة من الحجر المرجاني، وسقف رقيق يمتد ليظلّل الزجاج.»',
      manifestoEn: '“Two volumes of white lime plaster resting on coral stone beneath a thin roof reaching far out to shade the glass.”',
      essayAr: 'يلتف الطابق العلوي بشاشات من شرائح خشب الساج الطولية، تنزلق في مواضع لتُدخل النسيم والضوء وتمنح الغرف خصوصية كاملة. وعلى الشارع جدار أبيض عالٍ وبوابة من الخشب، وخلفهما النخيل والفل والجهنمية في حوار هادئ بين البياض والماء.',
      essayEn: 'The upper floor is wrapped in slender teak-slat screens that slide open to invite breeze and light while protecting privacy. On the street, a calm white wall and timber gate conceal palms, frangipani, and bougainvillea around a serene poolside courtyard.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Typology', vAr: 'سكن خاص · فيلا مسبح', vEn: 'Private Coastal Pool Villa' },
        { kAr: 'البرنامج الفراغي', kEn: 'Programme', vAr: 'صالة بارتفاع طابقين، مسبح، حديقة', vEn: 'Double-height living room, pool, garden' },
        { kAr: 'الخامات الرئيسية', kEn: 'Materials', vAr: 'جص أبيض، حجر مرجاني، ساج، زجاج', vEn: 'White lime plaster, coral stone, teak, glass' },
        { kAr: 'نطاق العمل', kEn: 'Scope', vAr: 'العمارة والواجهات · الداخل · ليل ونهار 4K', vEn: 'Architecture · Interiors · Day & Night 4K' }
      ],
      dnaLabelAr: 'لوحة الخامات الساحلية',
      dnaLabelEn: 'Coastal Material Palette',
      swatches: [
        { nameAr: 'جص أبيض ناصع', nameEn: 'White Lime Plaster', hex: '#F3F2EE' },
        { nameAr: 'خشب ساج طبيعي', nameEn: 'Natural Teak', hex: '#8F5A32' },
        { nameAr: 'حجر مرجاني', nameEn: 'Coral Stone', hex: '#D8CFC1' },
        { nameAr: 'عمق المسبح', nameEn: 'Pool Slate', hex: '#285A69' }
      ],
      typeSpecAr: 'التكوين: انفتاح زجاجي مزدوج الارتفاع + كاسرات شمس من الساج',
      typeSpecEn: 'Composition: Double-height pool glazing + sliding teak louvers',
      pillars: [
        { n: '01', tAr: 'البيت والماء', tEn: 'Water Continuity', dAr: 'صالة بارتفاع طابقين تطل مباشرة على صفحة المسبح.', dEn: 'Two-storey living space opening directly to water.' },
        { n: '02', tAr: 'شرائح الساج', tEn: 'Sliding Teak', dAr: 'تحكم ذكي بالنسيم والخصوصية في الطابق العلوي.', dEn: 'Slender louvers regulating breeze and upper privacy.' },
        { n: '03', tAr: 'خامة محلية', tEn: 'Local Coral Stone', dAr: 'قاعدة من الحجر المرجاني تمنح البياض دفئاً وأصالة.', dEn: 'Coral stone plinth anchoring white plaster to the coast.' }
      ],
      tagsAr: ['فيلا مسبح', 'صالة مزدوجة', 'حجر مرجاني', 'تصميم داخلي'],
      tagsEn: ['Pool Villa', 'Double-Height Living', 'Coral Stone', 'Coastal Design'],
      cover: 'assets/works/p06-naseem/cover.webp',
      coverCapAr: 'البيت على صفحة الماء — الواجهة والمسبح',
      coverCapEn: 'The house on the water — main pool facade',
      chapters: [
        {
          num: '01',
          tAr: 'الداخل المفتوح على الماء والدرج النحتي',
          tEn: 'Double-Height Living & Sculptural Stair',
          noteAr: 'رحابة داخلية تغمرها إضاءة النهار وظلال شرائح الساج الممتدة على الجدران.',
          noteEn: 'Airy interior spaces filled with daylight and linear shadows cast by teak louvers.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p06-naseem/g_01.webp', capAr: 'الصالة العالية المفتوحة على المسبح والنخيل', capEn: 'The tall living room opening onto pool and palms' }] },
            { type: 'pair', items: [
              { src: 'assets/works/p06-naseem/g_02.webp', capAr: 'الدرج في ظل الشرائح الخشبية', capEn: 'The stair in the shade of the timber slats' },
              { src: 'assets/works/p06-naseem/g_05.webp', capAr: 'على حافة المسبح بين الظل والماء', capEn: 'At the edge of the pool' }
            ] }
          ]
        },
        {
          num: '02',
          tAr: 'الواجهة والخامات وإضاءة المساء',
          tEn: 'Street Wall, Materials & Evening Glow',
          noteAr: 'تحوّل هادئ من إشراقة البياض في الصباح إلى دفء الإضاءة المنعكسة على الماء بعد الغروب.',
          noteEn: 'Shifting from crisp morning plaster to warm architectural illumination over water at dusk.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p06-naseem/g_04.webp', capAr: 'الجدار الأبيض والبوابة الخشبية على الشارع', capEn: 'The white wall and timber gate on the street' }] },
            { type: 'pair', items: [
              { src: 'assets/works/p06-naseem/g_06.webp', capAr: 'تفاصيل شرائح الساج الطولية', capEn: 'Slender teak louver detailing' },
              { src: 'assets/works/p06-naseem/g_07.webp', capAr: 'الحجر المرجاني وغصن الفل', capEn: 'Coral stone and frangipani' }
            ] },
            { type: 'full', items: [{ src: 'assets/works/p06-naseem/g_03.webp', capAr: 'بعد الغروب — انعكاس الفيلا على المسبح', capEn: 'After sunset — warm evening reflection' }] }
          ]
        }
      ],
      gallery: [
        'assets/works/p06-naseem/cover.webp', 'assets/works/p06-naseem/g_01.webp', 'assets/works/p06-naseem/g_02.webp',
        'assets/works/p06-naseem/g_05.webp', 'assets/works/p06-naseem/g_04.webp', 'assets/works/p06-naseem/g_06.webp',
        'assets/works/p06-naseem/g_07.webp', 'assets/works/p06-naseem/g_03.webp'
      ]
    },
    {
      id: 'sys-makeodd',
      cat: 'sys',
      track: 'ai',
      logo: 'assets/brand-logos/makeodd-light.svg',
      theme: {
        bg: '#0b0b0b', surface: '#141416', ink: '#f6f4ef',
        muted: 'rgba(246,244,239,0.62)', line: 'rgba(246,244,239,0.12)',
        accent: '#dfff24', accentInk: '#0b0b0b', barBg: 'rgba(11,11,11,0.9)'
      },
      statusAr: 'منصّة تشغيل ذكية · تطبيق ويب ونيتيف',
      statusEn: 'Studio Operating System · Web & Native App',
      catAr: 'أنظمة وتجارب رقمية',
      catEn: 'AI & Digital Systems',
      titleAr: 'نظام ميك أود (MAKE+ODD)',
      titleEn: 'MAKE+ODD Operating System',
      hookAr: 'البيت التشغيلي الذي يجمع إدارة الاستوديو، المراجعة البصرية، والعمارة والهويات في تطبيق واحد.',
      hookEn: 'The daily operating home unifying studio brands, client review, architectural boards, and delivery.',
      manifestoAr: '«GOOD TO BE ODD — تشغيل كل البراندات والمشاريع من مساحة عمل واحدة.»',
      manifestoEn: '“GOOD TO BE ODD — running every brand from first inquiry to final delivery in one calm workspace.”',
      essayAr: 'MAKE+ODD هو المظلّة والنظام اليومي الذي يجمع تشغيل استوديوهات FORMA و MAVNA و RELAY داخل تجربة عربية وإنجليزية مصممة بهدوء تطبيقات iOS الفاخرة. يضم مساحات المشاريع، محادثات الاستوديو، لوحات الإلهام والمراجعة، والاستوديو المعماري التفاعلي مع عالم ثلاثي الأبعاد مميز.',
      essayEn: 'MAKE+ODD is both the parent house behind FORMA, MAVNA, and RELAY and the team’s daily operating system. Designed with the calm precision of a luxury native app, it unites Arabic/English project workspaces, visual boards, live studio threads, an architectural 2D-to-3D workspace, and a tactile 3D product world.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Platform', vAr: 'نظام تشغيل استوديوهات ومنصة AI', vEn: 'AI Studio OS & Digital Platform' },
        { kAr: 'البيئات', kEn: 'Surfaces', vAr: 'تطبيق نيتيف · منصّة ويب · جوال', vEn: 'Native Desktop · Web App · Mobile' },
        { kAr: 'الخطوط المعتمدة', kEn: 'Typography', vAr: 'Archivo (إنجليزي) + Readex Pro (عربي)', vEn: 'Archivo (Latin) + Readex Pro (Arabic)' },
        { kAr: 'المخرجات', kEn: 'Deliverables', vAr: 'تصميم UI/UX · عالم 3D · التطبيق النيتيف', vEn: 'Product UI/UX · 3D World · Native App' }
      ],
      dnaLabelAr: 'لوحة ألوان النظام المعتمدة',
      dnaLabelEn: 'Official System Palette',
      swatches: [
        { nameAr: 'أسود الاستوديو', nameEn: 'Studio Black', hex: '#0B0B0B' },
        { nameAr: 'أصفر لايم', nameEn: 'Acid Lime', hex: '#DFFF24' },
        { nameAr: 'وردي فاقع', nameEn: 'Signal Pink', hex: '#FD2780' },
        { nameAr: 'أبيض دافئ', nameEn: 'Warm White', hex: '#F6F4EF' }
      ],
      typeSpecAr: 'الإحساس: هادئ، مصقول، واحترافي بمستوى تطبيقات iOS الفاخرة',
      typeSpecEn: 'Feel: Calm, refined, and razor-sharp like a flagship native app',
      pillars: [
        { n: '01', tAr: 'مساحة واحدة', tEn: 'One Operation', dAr: 'المبيعات والمشاريع والمراجعة والتسليم في مكان واحد.', dEn: 'Sales, production, review, and delivery under one roof.' },
        { n: '02', tAr: 'الاستوديو المعماري', tEn: 'Arch Studio UI', dAr: 'عرض المساقط والريندر وتجربة العميل بوضوح فوري.', dEn: 'Interactive floorplans, 3D studies, and client review.' },
        { n: '03', tAr: 'ثنائية اللغة RTL', tEn: 'Native Arabic RTL', dAr: 'واجهات عربية وإنجليزية مصممة من الصفر للوضعين الداكن والفاتح.', dEn: 'True bilingual dark & light modes built Arabic-first.' }
      ],
      tagsAr: ['نظام تشغيل AI', 'تطبيق نيتيف', 'عربي RTL', 'شخصية 3D'],
      tagsEn: ['Studio OS', 'Native App', 'Arabic RTL', '3D World'],
      cover: 'assets/works/p09-makeodd/cover.webp',
      coverCapAr: 'بوابة أود المضيئة — العالم ثلاثي الأبعاد للمنصة',
      coverCapEn: 'Odd Window World — 3D visual portal for the platform',
      chapters: [
        {
          num: '01',
          tAr: 'المنصّة ومساحة الاستوديو (الوضعان الداكن والفاتح)',
          tEn: 'Platform & Studio Workspace (Dark & Light Modes)',
          noteAr: 'تجربة واضحة تتكيّف بين الوضعين الداكن والفاتح مع تركيز بصري كامل على المخرجات.',
          noteEn: 'Dual-theme product architecture keeping creative deliverables front and center.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p09-makeodd/g_22.webp', capAr: 'شاشة لوحة الأعمال على Studio Display', capEn: 'Studio operations dashboard on display' }] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p09-makeodd/g_02.webp', capAr: 'الصفحة الرئيسية — الوضع الداكن', capEn: 'Platform landing — Dark mode' },
              { src: 'assets/works/p09-makeodd/g_03.webp', capAr: 'الصفحة الرئيسية — الوضع الفاتح', capEn: 'Platform landing — Light mode' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p09-makeodd/g_04.webp', capAr: 'مساحة عمل الاستوديو والمراجعة — داكن', capEn: 'Studio review workspace — Dark' },
              { src: 'assets/works/p09-makeodd/g_05.webp', capAr: 'مساحة عمل الاستوديو والمراجعة — فاتح', capEn: 'Studio review workspace — Light' }
            ] }
          ]
        },
        {
          num: '02',
          tAr: 'التطبيق النيتيف والاستوديو المعماري',
          tEn: 'Native Desktop App & Architectural Engine',
          noteAr: 'واجهات تشغيل عربية فعلية لإدارة المشاريع واللوحات والمخططات ثلاثية الأبعاد.',
          noteEn: 'Live Arabic-first desktop interfaces for projects, moodboards, canvases, and 3D residences.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p09-makeodd/g_27.webp', capAr: 'واجهة الاستوديو المعماري بدقة 2.4K', capEn: 'Architectural Studio Platform UI (2.4K)' }] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p09-makeodd/g_14.webp', capAr: 'لوحة النظرة العامة والمشاريع — عربي', capEn: 'Overview & active projects — Arabic UI' },
              { src: 'assets/works/p09-makeodd/g_15.webp', capAr: 'مساحة العمل والمحادثة الذكية', capEn: 'AI studio workspace & live thread' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p09-makeodd/g_16.webp', capAr: 'لوحات الإلهام والفرز البصري', capEn: 'Visual inspiration & reference boards' },
              { src: 'assets/works/p09-makeodd/g_17.webp', capAr: 'مساحة الكانفس التفاعلية', capEn: 'Interactive studio canvas' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p09-makeodd/g_11.webp', capAr: 'إدارة ملف المشروع المعماري', capEn: 'Architectural project workspace' },
              { src: 'assets/works/p09-makeodd/g_12.webp', capAr: 'معاينة المسقط ثلاثي الأبعاد داخل النظام', capEn: '3D cutaway floorplan viewer inside app' }
            ] }
          ]
        },
        {
          num: '03',
          tAr: 'العالم البصري وشخصية أود',
          tEn: '3D Product World & Brand Ecosystem',
          noteAr: 'ربط الهوية ثلاثية الأبعاد بمساحات العمل الأربع في منظومة واحدة.',
          noteEn: 'Connecting the 3D Odd character and four studio brands into one unmistakable visual world.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p09-makeodd/g_01.webp', capAr: 'عالم ميك أود ثلاثي الأبعاد', capEn: 'MAKE+ODD 3D Studio World' }] },
            { type: 'pair', cls: 'is-sq-pair', items: [
              { src: 'assets/works/p09-makeodd/g_21.webp', capAr: 'وصلة مساحات العمل الأربع (FORMA · MAVNA · RELAY · BSNS)', capEn: 'The Plus linking all four studio brands' },
              { src: 'assets/works/p09-makeodd/g_23.webp', capAr: 'شخصية أود ثلاثية الأبعاد — الإضاءة الداكنة', capEn: '3D Odd character — dark studio study' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p09-makeodd/g_06.webp', capAr: 'بوابة عرض ومراجعة العميل', capEn: 'Client review & sign-off deck' },
              { src: 'assets/works/p09-makeodd/g_25.webp', capAr: 'عدسة اختيار اللقطات — Shot Selection', capEn: 'Editorial shot selection table' }
            ] }
          ]
        }
      ],
      gallery: [
        'assets/works/p09-makeodd/cover.webp', 'assets/works/p09-makeodd/g_22.webp', 'assets/works/p09-makeodd/g_02.webp',
        'assets/works/p09-makeodd/g_03.webp', 'assets/works/p09-makeodd/g_04.webp', 'assets/works/p09-makeodd/g_05.webp',
        'assets/works/p09-makeodd/g_27.webp', 'assets/works/p09-makeodd/g_14.webp', 'assets/works/p09-makeodd/g_15.webp',
        'assets/works/p09-makeodd/g_16.webp', 'assets/works/p09-makeodd/g_17.webp', 'assets/works/p09-makeodd/g_11.webp',
        'assets/works/p09-makeodd/g_12.webp', 'assets/works/p09-makeodd/g_01.webp', 'assets/works/p09-makeodd/g_21.webp',
        'assets/works/p09-makeodd/g_23.webp', 'assets/works/p09-makeodd/g_06.webp', 'assets/works/p09-makeodd/g_25.webp'
      ]
    },
    {
      id: 'brand-mavna',
      cat: 'brand',
      track: 'brand',
      logo: 'assets/brand-logos/mavna-light.svg',
      theme: {
        bg: '#15120f', surface: '#1e1a16', ink: '#eae3d6',
        muted: 'rgba(234,227,214,0.62)', line: 'rgba(234,227,214,0.13)',
        accent: '#a3271f', accentInk: '#f7f4ee', barBg: 'rgba(21,18,15,0.92)'
      },
      statusAr: 'هوية معمارية كاملة · مطبوعات وموقع ومجسّمات',
      statusEn: 'Architectural Brand · Print, Site & Models',
      catAr: 'هويات بصرية',
      catEn: 'Brand Identity',
      titleAr: 'هوية مافنا (MAVNA)',
      titleEn: 'MAVNA STUDIO',
      hookAr: 'عمارة تُصمّم حولك — هوية استوديو معماري مبنية على منطق القطاع الهندسي: ما يُقطع يُملأ مصمتاً وكل ما سواه خط.',
      hookEn: 'Private architecture, personally considered — built on the two weights of an architectural drawing: solid poché and hairline.',
      manifestoAr: '«مشروع متكامل، حتى آخر مخطط تنفيذي — وعند التسليم، بيتك بين يديك.»',
      manifestoEn: '“PRIVATE ARCHITECTURE. PERSONALLY CONSIDERED — A complete project, down to the last executive drawing.”',
      essayAr: 'في الرسم المعماري وزنان فقط: ما يُقطع يُملأ مصمتاً (Poché)، وكل ما سواه خط رفيع. على هذا المبدأ بُنيت هوية MAVNA STUDIO بالكامل — خمسة أحرف مصمتة بلا فراغات داخلية، لوحة ألوان من الترافرتين والأسود والأحمر القرمزي، وتجربة تسليم مادية تضم أسطوانات المخططات وكتاب الأعمال ومجسّم المشروع.',
      essayEn: 'An architect’s drawing has two weights only: what is cut is solid poché, everything else is a hairline. MAVNA’s entire identity stands on that rule — five solid letterforms with zero counters, a travertine-obsidian-carmine palette, and museum-grade handover editions spanning plan tubes, scale rulers, monographs, and physical models.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Discipline', vAr: 'هوية استوديو معماري فاخر', vEn: 'Luxury Architecture Studio Brand' },
        { kAr: 'الفكرة المركزية', kEn: 'Core Idea', vAr: 'ثنائية القطاع المعماري (مصمت + خط)', vEn: 'Architectural poché solid + hairline' },
        { kAr: 'الخطوط المعتمدة', kEn: 'Typography', vAr: 'MAVNA Line (عربي/إنجليزي) + IBM Plex', vEn: 'MAVNA Line (Bilingual) + IBM Plex' },
        { kAr: 'المخرجات', kEn: 'Deliverables', vAr: 'الشعار · أدوات المخططات · كتاب الأعمال · الموقع', vEn: 'Wordmark · Plan Kit · Monograph · Site' }
      ],
      dnaLabelAr: 'الألوان الرسمية للهوية (اضغط للنسخ)',
      dnaLabelEn: 'Official Brand Palette (Click to Copy)',
      swatches: [
        { nameAr: 'أسود بُوشيه', nameEn: 'Rich Black / Poché', hex: '#15120F' },
        { nameAr: 'حجر ترافرتين', nameEn: 'Travertine', hex: '#EAE3D6' },
        { nameAr: 'أحمر قرمزي', nameEn: 'Carmine Accent', hex: '#A3271F' },
        { nameAr: 'أبيض ورقي', nameEn: 'Paper White', hex: '#F7F4EE' }
      ],
      typeSpecAr: 'سؤال البداية المعتمد: «كم شخص يجتمع على سفرتكم يوم الجمعة؟»',
      typeSpecEn: 'Signature Question: “How many gather at your table on Friday?”',
      pillars: [
        { n: '01', tAr: 'منطق القطاع', tEn: 'Poché Logic', dAr: 'شعار مصمت بلا فراغات كجدار مقطوع في المخطط.', dEn: 'Solid counterless wordmark drawn like cut plan walls.' },
        { n: '02', tAr: 'إصدار التسليم', tEn: 'Handover Edition', dAr: 'كتاب أعمال، أسطوانات مخططات، ومجسّم يحمل اسم المالك.', dEn: 'Monograph, plan tubes & scale model for every owner.' },
        { n: '03', tAr: 'حضور الموقع', tEn: 'Site Authority', dAr: 'سياج موقع ولافتات معمارية تفرض هيبة المشروع قبل اكتماله.', dEn: 'Architectural hoardings and banners commanding the site.' }
      ],
      tagsAr: ['هوية معمارية', 'مخططات ومجسّمات', 'كتاب أعمال', 'لوحات موقع'],
      tagsEn: ['Architecture Brand', 'Models & Plans', 'Monograph', 'Site Hoarding'],
      cover: 'assets/works/p01-mavna/cover.webp',
      coverCapAr: 'سياج الموقع المعماري — MAVNA Site Hoarding',
      coverCapEn: 'Architectural site hoarding in Rich Black & Carmine',
      chapters: [
        {
          num: '01',
          tAr: 'إصدار الأعمال المختارة وصندوق التسليم',
          tEn: 'Selected Works Edition & Handover Boxes',
          noteAr: 'تجربة تسليم مادية فاخرة تضع قصة المشروع بين يدي المالك.',
          noteEn: 'Physical handover artifacts crafted in linen, travertine, matte black, and carmine edges.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p01-mavna/g_01.webp', capAr: 'صندوق الأعمال المختارة على حجر الترافرتين', capEn: 'Selected Works slipcase box on travertine' },
              { src: 'assets/works/p01-mavna/g_02.webp', capAr: 'الصندوق الأسود بحواف قرمزية', capEn: 'Matte black handover box with carmine edges' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p01-mavna/g_03.webp', capAr: 'ملف الأعمال المجلّد بالأحمر القرمزي', capEn: 'Carmine bound architectural folio' },
              { src: 'assets/works/p01-mavna/g_06.webp', capAr: 'كتاب الأعمال المختارة على القاعدة الحجرية', capEn: 'Selected Works monograph on stone plinth' }
            ] }
          ]
        },
        {
          num: '02',
          tAr: 'أدوات المعماري والمخططات والمجسّمات',
          tEn: 'Drafting Artifacts, Plans & Scale Models',
          noteAr: 'الهوية تعيش فوق المخطط الحقيقي، المسطرة المعمارية، ومجسّمات الدراسة.',
          noteEn: 'The identity living directly on construction sheets, scale rulers, and architectural section models.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p01-mavna/g_04.webp', capAr: 'أسطوانات المخططات ولوحة المسقط التنفيذي', capEn: 'Drawing tubes and executive plan sheet' }] },
            { type: 'pair', cls: 'is-sq-pair', items: [
              { src: 'assets/works/p01-mavna/g_08.webp', capAr: 'تسليم لوحة المخطط المعماري', capEn: 'Architectural plan sheet handover' },
              { src: 'assets/works/p01-mavna/g_10.webp', capAr: 'المسطرة المعمارية بخط قرمزي فوق المخطط', capEn: 'Scale ruler on architectural drawings' }
            ] },
            { type: 'trio', items: [
              { src: 'assets/works/p01-mavna/g_09.webp', capAr: 'أسطوانة حفظ المخططات', capEn: 'Branded architectural drawing tube' },
              { src: 'assets/works/p01-mavna/g_11.webp', capAr: 'مجسّم القطاع المعماري', capEn: 'Architectural section model' },
              { src: 'assets/works/p01-mavna/g_12.webp', capAr: 'مجسّم الجدار المتحرّك', capEn: 'Moving wall study model' }
            ] }
          ]
        },
        {
          num: '03',
          tAr: 'الحضور الميداني والملصقات وسؤال الجمعة',
          tEn: 'Site Signage, Posters & Editorial Language',
          noteAr: 'لغة تبدأ بالإنسان («كم شخص يجتمع على سفرتكم يوم الجمعة؟») قبل أي جدار.',
          noteEn: 'A human-first architectural voice extending across site banners, signage, and A1 posters.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p01-mavna/g_05.webp', capAr: 'لافتة مدخل استوديو مافنا على الترافرتين', capEn: 'MAVNA studio entrance plaque on travertine' },
              { src: 'assets/works/p01-mavna/g_07.webp', capAr: 'بانر المخطط المعماري في أرض الموقع', capEn: 'Large-format plan banner on site' }
            ] },
            { type: 'trio', items: [
              { src: 'assets/works/p01-mavna/g_15.webp', capAr: 'لافتة سفرة الجمعة — 14 مقعداً', capEn: 'The Friday Table architectural poster' },
              { src: 'assets/works/p01-mavna/g_16.webp', capAr: 'بوستر «وسّعوا السفرة»', capEn: 'Arabic A1 editorial poster' },
              { src: 'assets/works/p01-mavna/g_17.webp', capAr: 'اختبار روشان رواق المعماري', capEn: 'RIWAQ roshan material study' }
            ] },
            { type: 'pair', cls: 'is-sq-pair', items: [
              { src: 'assets/works/p01-mavna/g_19.webp', capAr: 'أثر — الكتلة والمقطع', capEn: 'ATHAR — Mass & Section editorial' },
              { src: 'assets/works/p01-mavna/g_20.webp', capAr: 'قاعدة القطاع: ما يُقطع يُملأ مصمتاً', capEn: 'Section manifesto — solid poché & hairline' }
            ] }
          ]
        }
      ],
      gallery: [
        'assets/works/p01-mavna/cover.webp', 'assets/works/p01-mavna/g_01.webp', 'assets/works/p01-mavna/g_02.webp',
        'assets/works/p01-mavna/g_03.webp', 'assets/works/p01-mavna/g_06.webp', 'assets/works/p01-mavna/g_04.webp',
        'assets/works/p01-mavna/g_08.webp', 'assets/works/p01-mavna/g_10.webp', 'assets/works/p01-mavna/g_09.webp',
        'assets/works/p01-mavna/g_11.webp', 'assets/works/p01-mavna/g_12.webp', 'assets/works/p01-mavna/g_05.webp',
        'assets/works/p01-mavna/g_07.webp', 'assets/works/p01-mavna/g_15.webp', 'assets/works/p01-mavna/g_16.webp',
        'assets/works/p01-mavna/g_17.webp', 'assets/works/p01-mavna/g_19.webp', 'assets/works/p01-mavna/g_20.webp'
      ]
    },
    {
      id: 'arch-riwaq',
      cat: 'arch',
      track: 'arch',
      theme: {
        bg: '#f5f1e9', surface: '#ebe4d8', ink: '#181410',
        muted: 'rgba(24,20,16,0.62)', line: 'rgba(24,20,16,0.12)',
        accent: '#82512a', accentInk: '#ffffff', barBg: 'rgba(245,241,233,0.9)'
      },
      statusAr: 'عمارة وتصميم داخلي · شقق سكنية',
      statusEn: 'Architecture & Interior · Apartments',
      catAr: 'عمارة وتصميم داخلي',
      catEn: 'Architecture & Interiors',
      titleAr: 'مشروع رواق (RIWAQ)',
      titleEn: 'RIWAQ Residence',
      hookAr: 'شرفات مأهولة خلف رواشين معاصرة؛ واجهة تمنح الساكن مساحة خارجية بقدر من الخصوصية.',
      hookEn: 'Planted balconies sit behind contemporary timber screens, offering an outdoor room with measured privacy.',
      manifestoAr: '«درفات قابلة للطي من خشب الساج، تُفتح للصباح وتُغلق للخصوصية.»',
      manifestoEn: '“Folding teak screens — fine lattice above, vertical slats below — opened to the morning and closed for privacy.”',
      essayAr: 'عمارة سكنية من أربعة طوابق في أطر من الحجر الجيري الفاتح. لكل شقة شرفة مزروعة خلف درفات قابلة للطي من خشب الساج، شبك ناعم في أعلاها وشرائح طولية في أسفلها. ويدخل الساكنون من ردهة غائرة بأبواب خشبية عالية ودرج حجري عريض بين أحواض الزيتون، مع سطح مزروع يطلّ على الأفق.',
      essayEn: 'A four-storey apartment building framed in pale limestone. Each residence enjoys a planted balcony behind folding teak screens, welcoming morning breezes while safeguarding privacy. Arrivals pass through a recessed timber-and-stone lobby flanked by olive trees, crowned by a planted roof terrace.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Typology', vAr: 'عمارة شقق سكنية بوتيكية', vEn: 'Boutique Apartment Building' },
        { kAr: 'البرنامج الفراغي', kEn: 'Programme', vAr: 'شقق بشرفات مزروعة، ردهة، سطح', vEn: 'Planted-balcony apartments, lobby, roof terrace' },
        { kAr: 'الخامات الرئيسية', kEn: 'Materials', vAr: 'حجر جيري فاتح، خشب ساج، زجاج', vEn: 'Pale limestone, teak timber, glass' },
        { kAr: 'نطاق العمل', kEn: 'Scope', vAr: 'الواجهات والروشانات · الردهة والوحدات · السطح', vEn: 'Facade & Roshan · Lobby & Units · Roof Terrace' }
      ],
      dnaLabelAr: 'لوحة الخامات الحجازية المعاصرة',
      dnaLabelEn: 'Contemporary Hijazi Palette',
      swatches: [
        { nameAr: 'حجر جيري فاتح', nameEn: 'Pale Limestone', hex: '#E5DCCB' },
        { nameAr: 'خشب ساج دافئ', nameEn: 'Warm Teak', hex: '#7C4B27' },
        { nameAr: 'أخضر الزيتون', nameEn: 'Olive Foliage', hex: '#5A6848' },
        { nameAr: 'ظل الردهة', nameEn: 'Lobby Umber', hex: '#2F251E' }
      ],
      typeSpecAr: 'النظام المعماري: إطارات حجرية + درفات ساج متحركة (شبك علوي + شرائح سفلية)',
      typeSpecEn: 'Facade System: Limestone frames + folding dual-weave teak shutters',
      pillars: [
        { n: '01', tAr: 'روشان حيّ', tEn: 'Living Roshan', dAr: 'درفات متحركة تتغير واجهة المبنى مع حياة ساكنيه.', dEn: 'Folding shutters letting the facade breathe with residents.' },
        { n: '02', tAr: 'ردهة ترحيب', tEn: 'Recessed Lobby', dAr: 'مدخل حجري هادئ بأبواب خشبية عالية وأحواض زيتون.', dEn: 'Shaded stone lobby with tall timber doors and olive planters.' },
        { n: '03', tAr: 'سطح مشترك', tEn: 'Sky Roof Terrace', dAr: 'جلسات خارجية مزروعة بإطلالة مفتوحة على البحر والمدينة.', dEn: 'Planted rooftop terrace overlooking sea and city.' }
      ],
      tagsAr: ['عمارة حجازية', 'روشان معاصر', 'ردهة داخلية', 'تراس علوي'],
      tagsEn: ['Hijazi Modern', 'Folding Roshan', 'Lobby Interior', 'Roof Terrace'],
      cover: 'assets/works/p07-riwaq/cover.webp',
      coverCapAr: 'الواجهة في الصباح — إيقاع الحجر الجيري ودرفات الساج',
      coverCapEn: 'The facade in the morning — limestone rhythm and teak shutters',
      chapters: [
        {
          num: '01',
          tAr: 'الداخل والردهة الرئيسية',
          tEn: 'Interior Living & Main Lobby',
          noteAr: 'درفات الساج تفتح الغرفة على النخيل والصباح، وردهة المدخل تستقبل الساكن بوقار الحجر والخشب.',
          noteEn: 'Folding shutters open living spaces to morning palms, anchored by a monumental timber-and-stone lobby.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p07-riwaq/g_01.webp', capAr: 'من الداخل إلى الشرفة عبر درفات الساج المفتوحة', capEn: 'From inside to the balcony through folding teak screens' }] },
            { type: 'full', items: [{ src: 'assets/works/p07-riwaq/g_02.webp', capAr: 'الردهة الرئيسية — الحجر الجيري والأبواب الخشبية', capEn: 'The main lobby — pale limestone and tall timber doors' }] }
          ]
        },
        {
          num: '02',
          tAr: 'تفاصيل الروشان وتراس السطح',
          tEn: 'Timber Craft & Rooftop Terrace',
          noteAr: 'قراءة قريبة لحرفية الخشب والنقش المعماري صعوداً إلى جلسات السطح المفتوحة.',
          noteEn: 'Close-up joinery of the dual-pattern teak screens ascending to the planted sea-view roof.',
          spreads: [
            { type: 'pair', items: [
              { src: 'assets/works/p07-riwaq/g_04.webp', capAr: 'الشرفات نحو السماء', capEn: 'Balconies, looking up' },
              { src: 'assets/works/p07-riwaq/g_05.webp', capAr: 'صباح على الشرفة المزروعة', capEn: 'Morning on the planted balcony' }
            ] },
            { type: 'pair', items: [
              { src: 'assets/works/p07-riwaq/g_06.webp', capAr: 'درفتا الساج — الشبك العلوي والشرائح السفلية', capEn: 'The two teak leaves — lattice above, slats below' },
              { src: 'assets/works/p07-riwaq/g_07.webp', capAr: 'على الرصيف أمام المدخل الغائر', capEn: 'On the pavement before the recessed entry' }
            ] },
            { type: 'full', items: [{ src: 'assets/works/p07-riwaq/g_03.webp', capAr: 'السطح — تراس مزروع مطلّ على الأفق', capEn: 'The roof terrace overlooking the horizon' }] }
          ]
        }
      ],
      gallery: [
        'assets/works/p07-riwaq/cover.webp', 'assets/works/p07-riwaq/g_01.webp', 'assets/works/p07-riwaq/g_02.webp',
        'assets/works/p07-riwaq/g_04.webp', 'assets/works/p07-riwaq/g_05.webp', 'assets/works/p07-riwaq/g_06.webp',
        'assets/works/p07-riwaq/g_07.webp', 'assets/works/p07-riwaq/g_03.webp'
      ]
    },
    {
      id: 'brand-phvse',
      cat: 'brand',
      track: 'brand',
      logo: 'assets/brand-logos/phvse-light.svg',
      mascot: 'assets/brand-logos/phvse-bit.png',
      theme: {
        bg: '#050507', surface: '#101014', ink: '#f4f0e6',
        muted: 'rgba(244,240,230,0.64)', line: 'rgba(244,240,230,0.12)',
        accent: '#b8f24a', accentInk: '#050507', barBg: 'rgba(5,5,7,0.92)'
      },
      statusAr: 'هوية جريئة · موسيقى وثقافة وشخصية BIT',
      statusEn: 'Bold Brand World · Music, Culture & BIT',
      catAr: 'هويات بصرية',
      catEn: 'Brand Identity',
      titleAr: 'هوية فيز (PHVSE)',
      titleEn: 'PHVSE Brand World',
      hookAr: 'عالم موسيقي مبني بالكامل على شبكة بكسل واحدة: الشعار، شخصية BIT، والخط الخاص عبر المسرح والاستوديو.',
      hookEn: 'A pixel-built music universe where the wordmark, BIT mascot, and custom typeface share one exact grid.',
      manifestoAr: '«EVERY MOVE ADDS RESOLUTION — أربعة أجنحة تحت شبكة بكسل واحدة.»',
      manifestoEn: '“EVERY MOVE ADDS RESOLUTION — Records · Studio · LEVEL UP · BIT.”',
      essayAr: 'تعمل PHVSE كمنظومة موسيقية وثقافية متكاملة عبر أربعة أسماء: PHVSE Records للإنتاج، PHVSE Studio للتسجيل، مجتمع LEVEL UP لمسيرة الفنانين، وشخصية BIT البكسلية المبنية على شبكة 12×13 مع خط PHVSE BIT Text الخاص. نظام صاخب ومنضبط ينبض بالحركة على شاشات المسارح والأسطوانات ومعدات الصوت.',
      essayEn: 'PHVSE operates through four unified divisions — PHVSE Records, PHVSE Studio, the LEVEL UP music-career community, and BIT, a custom pixel character drawn on a 12×13 grid. Built around the custom PHVSE BIT Text typeface and an electric black-cream-lime-pink palette across stage LEDs, vinyl, cassettes, and studio gear.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Discipline', vAr: 'هوية موسيقية وشخصية علامة', vEn: 'Music Brand & Mascot System' },
        { kAr: 'أقسام العلامة', kEn: 'Divisions', vAr: 'Records · Studio · LEVEL UP · BIT', vEn: 'Records · Studio · LEVEL UP · BIT' },
        { kAr: 'الخطوط المعتمدة', kEn: 'Typography', vAr: 'PHVSE BIT Text (خاص) + Inter', vEn: 'PHVSE BIT Text (Custom) + Inter' },
        { kAr: 'المخرجات', kEn: 'Deliverables', vAr: 'الشعار · شخصية BIT · المسرح · معدات الاستوديو', vEn: 'Wordmark · BIT Mascot · Stage · Studio Gear' }
      ],
      dnaLabelAr: 'الألوان الرسمية لفيز (اضغط للنسخ)',
      dnaLabelEn: 'Official PHVSE Palette (Click to Copy)',
      swatches: [
        { nameAr: 'أسود حبري', nameEn: 'Ink Black', hex: '#000000' },
        { nameAr: 'لايم كهربائي', nameEn: 'Electric Lime', hex: '#B8F24A' },
        { nameAr: 'وردي نيون', nameEn: 'Signal Pink', hex: '#FF4F81' },
        { nameAr: 'كريمي دافئ', nameEn: 'Cream', hex: '#F4F0E6' },
        { nameAr: 'أزرق سماوي', nameEn: 'Sky Blue', hex: '#4FB3FF' },
        { nameAr: 'أصفر شمسي', nameEn: 'Sun Yellow', hex: '#FFC83D' }
      ],
      typeSpecAr: 'الشخصية: BIT مرسومة على شبكة 12 × 13 بكسل بتعابير حية',
      typeSpecEn: 'Mascot: BIT built on a strict 12 × 13 pixel grid with live expressions',
      pillars: [
        { n: '01', tAr: 'شبكة بكسل موحّدة', tEn: 'One Pixel Grid', dAr: 'الشعار والخط والشخصية يتقاسمون نفس الوحدة الهندسية.', dEn: 'Wordmark, typeface, and BIT share one exact grid.' },
        { n: '02', tAr: 'أربع منصّات', tEn: 'Four Divisions', dAr: 'نظام مرن يجمع Records و Studio و LEVEL UP و BIT.', dEn: 'Flexible architecture across label, studio & community.' },
        { n: '03', tAr: 'ثقافة ملموسة', tEn: 'Physical Culture', dAr: 'من شاشات المسارح الضخمة إلى الفينيل والكاسيت والستيكرز.', dEn: 'From stage LED walls to vinyl sleeves, gear & passes.' }
      ],
      tagsAr: ['هوية موسيقية', 'شخصية BIT', 'مسارح ومعدات', 'خط بكسل خاص'],
      tagsEn: ['Music Identity', 'BIT Mascot', 'Stage & Gear', 'Custom Pixel Type'],
      cover: 'assets/works/p02-phvse/cover.webp',
      coverCapAr: 'شاشة المسرح LED — الحضور الحي لعلامة PHVSE',
      coverCapEn: 'Stage LED Wall — live concert presence of PHVSE',
      chapters: [
        {
          num: '01',
          tAr: 'عالم BIT والإصدارات الموسيقية',
          tEn: 'BIT Character World & Music Releases',
          noteAr: 'شخصية BIT البكسلية والأسطوانات وسماعات المسرح تبني هوية لا تشبه أحداً.',
          noteEn: 'BIT mascot, vinyl editions, in-ear monitors, and division lockups built for immediate cultural recognition.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p02-phvse/g_01.webp', capAr: 'شخصية BIT على الشاشة الريترو في الاستوديو', capEn: 'BIT mascot glowing on a retro studio monitor' },
              { src: 'assets/works/p02-phvse/g_02.webp', capAr: 'غلاف أسطوانة الفينيل — PHVSE Records', capEn: 'Vinyl record sleeve — PHVSE Records' }
            ] },
            { type: 'pair', cls: 'is-sq-pair', items: [
              { src: 'assets/works/p02-phvse/g_16.webp', capAr: 'سماعات المراقبة المسرحية المخصصة', capEn: 'Custom stage in-ear monitors' },
              { src: 'assets/works/p02-phvse/g_19.webp', capAr: 'شخصية BIT وبطاقة الجلسة — شبكة 12×13', capEn: 'BIT expressions & session pass' }
            ] },
            { type: 'pair', cls: 'is-sq-pair', items: [
              { src: 'assets/works/p02-phvse/g_10.webp', capAr: 'كاسيت LEVEL UP باللايم والأسود', capEn: 'LEVEL UP edition studio cassette' },
              { src: 'assets/works/p02-phvse/g_20.webp', capAr: 'أقسام العلامة — Records · Studio · LEVEL UP', capEn: 'Brand architecture — Records · Studio · LEVEL UP' }
            ] }
          ]
        },
        {
          num: '02',
          tAr: 'معدات الاستوديو وتفاصيل الصوت',
          tEn: 'Studio Hardware & Acoustic Collateral',
          noteAr: 'تطبيق الهوية على أدق تفاصيل غرفة التسجيل من وحدات المزج إلى جدار العزل.',
          noteEn: 'Bringing the identity onto mixing faders, beat pads, patch cables, tape reels, and acoustic walls.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p02-phvse/g_05.webp', capAr: 'كابل التوصيل الوردي — Signal Pink', capEn: 'Studio patch cable with Signal Pink accent' },
              { src: 'assets/works/p02-phvse/g_06.webp', capAr: 'بكرة الشريط الرئيسي — Master Tape Reel', capEn: 'Analog master tape reel' }
            ] },
            { type: 'pair', cls: 'is-sq-pair', items: [
              { src: 'assets/works/p02-phvse/g_03.webp', capAr: 'وحدة المزج الصوتي — Mixing Fader', capEn: 'Console mixing fader in Electric Lime' },
              { src: 'assets/works/p02-phvse/g_04.webp', capAr: 'لوحة الإيقاع — Beat Pad', capEn: 'Illuminated studio beat pad' }
            ] },
            { type: 'trio', items: [
              { src: 'assets/works/p02-phvse/g_07.webp', capAr: 'فلتر المايكروفون في الاستوديو', capEn: 'Studio microphone pop filter' },
              { src: 'assets/works/p02-phvse/g_08.webp', capAr: 'جدار العزل الصوتي المعماري', capEn: 'Acoustic diffuser studio wall' },
              { src: 'assets/works/p02-phvse/g_09.webp', capAr: 'حقيبة معدات التسجيل والجولات', capEn: 'Touring recording gear flight case' }
            ] }
          ]
        },
        {
          num: '03',
          tAr: 'مجتمع LEVEL UP والملصقات',
          tEn: 'LEVEL UP Community & Collectibles',
          noteAr: 'مساحة مجتمع الفنانين، بطاقات الجلسات، وبوستر اختبار الصوت.',
          noteEn: 'Artist workspace graphics, session passes, BIT stickers, and Sound Check posters.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p02-phvse/g_17.webp', capAr: 'خطة الإصدار الموسيقي — FINISH THE TRACK · BUILD THE PLAN · PRESS PLAY', capEn: 'LEVEL UP music release workflow' }] },
            { type: 'trio', items: [
              { src: 'assets/works/p02-phvse/g_12.webp', capAr: 'بطاقة جلسة الاستوديو', capEn: 'Backstage session pass' },
              { src: 'assets/works/p02-phvse/g_13.webp', capAr: 'ملصق شخصية BIT', capEn: 'Die-cut BIT sticker' },
              { src: 'assets/works/p02-phvse/g_15.webp', capAr: 'بوستر SOUND CHECK', capEn: 'SOUND CHECK pixel equalizer poster' }
            ] }
          ]
        }
      ],
      gallery: [
        'assets/works/p02-phvse/cover.webp', 'assets/works/p02-phvse/g_01.webp', 'assets/works/p02-phvse/g_02.webp',
        'assets/works/p02-phvse/g_16.webp', 'assets/works/p02-phvse/g_19.webp', 'assets/works/p02-phvse/g_10.webp',
        'assets/works/p02-phvse/g_20.webp', 'assets/works/p02-phvse/g_05.webp', 'assets/works/p02-phvse/g_06.webp',
        'assets/works/p02-phvse/g_03.webp', 'assets/works/p02-phvse/g_04.webp', 'assets/works/p02-phvse/g_07.webp',
        'assets/works/p02-phvse/g_08.webp', 'assets/works/p02-phvse/g_09.webp', 'assets/works/p02-phvse/g_17.webp',
        'assets/works/p02-phvse/g_12.webp', 'assets/works/p02-phvse/g_13.webp', 'assets/works/p02-phvse/g_15.webp'
      ]
    },
    {
      id: 'sys-relay',
      cat: 'sys',
      track: 'ai',
      logo: 'assets/brand-logos/relay-sig.svg',
      theme: {
        bg: '#0b0d11', surface: '#13161c', ink: '#f3f3f3',
        muted: 'rgba(243,243,243,0.62)', line: 'rgba(243,243,243,0.12)',
        accent: '#00e1b3', accentInk: '#0b0d11', barBg: 'rgba(11,13,17,0.92)'
      },
      statusAr: 'نظام إنتاج بالذكاء الصناعي · تطبيق ومنصّة',
      statusEn: 'AI Production OS · Multi-Device Product',
      catAr: 'أنظمة وتجارب رقمية',
      catEn: 'AI & Digital Systems',
      titleAr: 'نظام ريلاي (RELAY System)',
      titleEn: 'RELAY Production OS',
      hookAr: 'النظام يجهّز. فريقك يقرّر — نظام إنتاج بالذكاء الصناعي يمتد من البريف حتى التسليم على مقاس فريقك.',
      hookEn: 'The system prepares. Your team decides — AI production pipelines built around your team from brief to delivery.',
      manifestoAr: '«النظام يجهّز ما يتكرر في كل مرحلة، ويضيء الفيروزي فقط عندما يصبح القرار: دورك.»',
      manifestoEn: '“One colour, one meaning: Turquoise lights up only where a human decision waits — Your Turn.”',
      essayAr: 'تبني RELAY نظام الإنتاج الذكي لمكاتب العمارة ووكالات البراندينق والتسويق فوق أدواتها الحالية: يحوّل كل طلب إلى بريف منظّم، يشغّل الوكلاء الذكيين لتجهيز المسودات والمقارنات والمقاسات، ثم يسلم القرار للفريق بإشارة فيروزية واضحة («دورك») ليخرج التسليم مرتباً ومؤرشفاً دون أن يعتمد النظام شيئاً نيابة عن الإنسان.',
      essayEn: 'RELAY builds custom AI production systems for architecture firms, branding studios, and marketing teams on top of the tools they already use. Agents handle intake, drafts, comparisons, and QA checks across desktop and mobile, lighting up Turquoise exclusively at human approval gates so teams ship 3× faster without losing taste.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Product', vAr: 'نظام إنتاج ووكلاء ذكاء صناعي', vEn: 'AI Production Operating System' },
        { kAr: 'المسارات', kEn: 'Pipeline', vAr: '01 البريف · 02 الوكلاء · 03 القرار والتسليم', vEn: '01 Intake · 02 Agents · 03 Decision & Delivery' },
        { kAr: 'قاعدة الواجهة', kEn: 'UI Rule', vAr: 'لون واحد لمعنى واحد: الفيروزي = دورك', vEn: 'One colour, one meaning: Turquoise = Your Turn' },
        { kAr: 'الأجهزة', kEn: 'Surfaces', vAr: 'لوحة الويب · تطبيق الجوال · شاشات الاجتماعات', vEn: 'Web Board · Mobile App · Studio Review Screens' }
      ],
      dnaLabelAr: 'نظام إشارات الواجهة (اضغط للنسخ)',
      dnaLabelEn: 'Interface Signal Tokens (Click to Copy)',
      swatches: [
        { nameAr: 'فيروزي الإشارة (دورك)', nameEn: 'Signal Turquoise', hex: '#00E1B3' },
        { nameAr: 'أخضر مطبوع', nameEn: 'Persian Green', hex: '#00B99B' },
        { nameAr: 'أسود التشغيل', nameEn: 'Rich Black', hex: '#0F0F13' },
        { nameAr: 'رمادي الوكلاء', nameEn: 'Battleship Gray', hex: '#848486' }
      ],
      typeSpecAr: 'الخطوط: RELAY Bar Display + RELAY Arabic Display + IBM Plex Sans Arabic',
      typeSpecEn: 'Type: RELAY Bar Display + RELAY Arabic Display + IBM Plex Sans Arabic',
      pillars: [
        { n: '01', tAr: 'استقبال البريف', tEn: '01 Intake', dAr: 'كل رسالة أو اجتماع يتحول فوراً لبريف منظّم بلا نواقص.', dEn: 'Every message or call becomes a structured brief on day one.' },
        { n: '02', tAr: 'إنتاج الوكلاء', tEn: '02 Production', dAr: 'الوكلاء يجهّزون المسودات والخيارات والمقارنات والفحوصات.', dEn: 'Agents prepare drafts, variations, comparisons & checks.' },
        { n: '03', tAr: 'القرار والتسليم', tEn: '03 Your Turn', dAr: 'إشارة فيروزية واحدة للاعتماد، وتسليم نهائي مرتّب ومؤرشف.', dEn: 'One turquoise signal to approve, leaving delivery archived.' }
      ],
      tagsAr: ['وكلاء AI', 'تطبيق دورك', 'عربي RTL', 'مكاتب عمارة ووكالات'],
      tagsEn: ['AI Agents', 'Your Turn App', 'Arabic RTL', 'Studio Pipeline'],
      cover: 'assets/works/p10-relay-sys/cover.webp',
      coverCapAr: 'لوحة الإنتاج الحية على اللابتوب — RELAY Production Board',
      coverCapEn: 'Live RELAY Production Board on desktop',
      chapters: [
        {
          num: '01',
          tAr: 'المنظومة عبر الأجهزة (لابتوب · جوال · غرفة المراجعة)',
          tEn: 'Multi-Device Studio Ecosystem',
          noteAr: 'سواء كنت في المكتب أو في الموقع أو في اجتماع فريق، القرار يصلك بضغطة واحدة.',
          noteEn: 'Seamless handoff between desktop production boards, mobile approvals, and team review rooms.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p10-relay-sys/g_01.webp', capAr: 'تطبيق «دورك» على الجوال — اعتماد فوري', capEn: '“Your Turn” mobile app for instant approvals' },
              { src: 'assets/works/p10-relay-sys/g_02.webp', capAr: 'الموقع التعريفي للنظام على سطح المكتب', capEn: 'RELAY platform desktop website' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p10-relay-sys/g_03.webp', capAr: 'تزامن اللابتوب والجوال في مساحة المعماري', capEn: 'Synchronized laptop & mobile studio workflow' },
              { src: 'assets/works/p10-relay-sys/g_05.webp', capAr: 'شاشة مراجعة الفريق واتخاذ القرار', capEn: 'Executive team review & decision room' }
            ] }
          ]
        },
        {
          num: '02',
          tAr: 'رحلة التشغيل داخل الواجهة: من البريف للتسليم ثلاثي الأبعاد',
          tEn: 'Inside the UI: Intake → Agents → Decision → 3D Delivery',
          noteAr: 'أربع شاشات فعلية تشرح كيف يتحول الطلب إلى مخرج معتمد بسرعة ٣ أضعاف السوق.',
          noteEn: 'Four core product interfaces showing how autonomous agents prepare work for rapid human sign-off.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p10-relay-sys/g_09.webp', capAr: '01 / بريف جديد — تنظيم المتطلبات من اليوم الأول', capEn: '01 / Structured brief intake interface' },
              { src: 'assets/works/p10-relay-sys/g_07.webp', capAr: '02 / الوكلاء يعملون — متابعة التقدم لحظة بلحظة', capEn: '02 / Live AI agents execution pipeline' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p10-relay-sys/g_06.webp', capAr: '03 / قرار الفريق — مقارنة الخيارات والاعتماد', capEn: '03 / Team decision & visual comparison round' },
              { src: 'assets/works/p10-relay-sys/g_08.webp', capAr: '04 / جاهز للتسليم — مخرجات ومجسّمات 3D منظمة', capEn: '04 / Ready for delivery — 3D & final asset pack' }
            ] }
          ]
        },
        {
          num: '03',
          tAr: 'رؤية محطة المراجعة والشاشات المتعددة',
          tEn: 'Review Station & Command Vision',
          noteAr: 'تجسيد بصري لمركز التحكم الإبداعي الذي يرفع سقف ما يستطيع فريقك إنتاجه.',
          noteEn: 'Visualizing the multi-screen command environment that raises the ceiling of what a team can ship.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p10-relay-sys/g_11.webp', capAr: 'محطة مراجعة الأفكار — نافذة القرار', capEn: 'Idea review station — the approval window' },
              { src: 'assets/works/p10-relay-sys/g_12.webp', capAr: 'جدار الشاشات المحيطي — مركز التحكم', capEn: 'Multi-screen command wall vision' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p10-relay-sys/g_13.webp', capAr: 'حلقة التتابع وتدفق المراحل', capEn: 'Circular stage handoff flow' },
              { src: 'assets/works/p10-relay-sys/g_14.webp', capAr: 'منظومة العرض المتعددة للوكلاء', capEn: 'Parallel agent output gallery' }
            ] }
          ]
        }
      ],
      gallery: [
        'assets/works/p10-relay-sys/cover.webp', 'assets/works/p10-relay-sys/g_01.webp', 'assets/works/p10-relay-sys/g_02.webp',
        'assets/works/p10-relay-sys/g_03.webp', 'assets/works/p10-relay-sys/g_05.webp', 'assets/works/p10-relay-sys/g_09.webp',
        'assets/works/p10-relay-sys/g_07.webp', 'assets/works/p10-relay-sys/g_06.webp', 'assets/works/p10-relay-sys/g_08.webp',
        'assets/works/p10-relay-sys/g_11.webp', 'assets/works/p10-relay-sys/g_12.webp', 'assets/works/p10-relay-sys/g_13.webp',
        'assets/works/p10-relay-sys/g_14.webp'
      ]
    },
    {
      id: 'arch-madar',
      cat: 'arch',
      track: 'arch',
      theme: {
        bg: '#0b111c', surface: '#131b2b', ink: '#f2efea',
        muted: 'rgba(242,239,234,0.62)', line: 'rgba(242,239,234,0.13)',
        accent: '#d5a760', accentInk: '#0b111c', barBg: 'rgba(11,17,28,0.92)'
      },
      statusAr: 'عمارة وتصميم داخلي · مبنى مكاتب ومقر أعمال',
      statusEn: 'Architecture & Interior · Corporate HQ',
      catAr: 'عمارة وتصميم داخلي',
      catEn: 'Architecture & Interiors',
      titleAr: 'مقر مدار (MADAR)',
      titleEn: 'MADAR Corporate HQ',
      hookAr: 'إيقاع حجري منتظم يوحّد المكاتب، ويمنح المدخل الزجاجي عنواناً واضحاً على الشارع.',
      hookEn: 'A measured rhythm of stone unifies the offices and gives the glazed entrance a clear street presence.',
      manifestoAr: '«ومع المساء يصير المبنى فانوساً يُقرأ إيقاعه من بعيد.»',
      manifestoEn: '“At dusk the building becomes a lantern whose rhythm reads from afar.”',
      essayAr: 'مكعب من ثلاثة طوابق في الحجر الجيري الكريمي، تنتظم واجهاته بزعانف حجرية عميقة متساوية تمتد بكامل الارتفاع وتؤطّر نوافذ زجاجية طويلة. في منتصف الواجهة الطويلة مظلة برونزية رقيقة فوق المدخل، وفي الداخل استقبال ومكاتب تنفيذية من الحجر والبرونز والخشب الدافئ.',
      essayEn: 'A three-storey cube in cream limestone, its facades ordered by deep full-height stone fins framing tall bays of glass. A slender bronze canopy marks the central street entrance; inside, stone, bronze, and warm timber create a serene executive reception and boardroom overlooking the twilight skyline.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Typology', vAr: 'مبنى مكاتب ومقر أعمال رئيسي', vEn: 'Corporate Offices & Headquarters' },
        { kAr: 'البرنامج الفراغي', kEn: 'Programme', vAr: 'مكاتب، استقبال، مدخل بمظلة برونزية', vEn: 'Executive offices, reception, canopied entry' },
        { kAr: 'الخامات الرئيسية', kEn: 'Materials', vAr: 'حجر جيري كريمي، زجاج، برونز', vEn: 'Cream limestone, structural glass, bronze' },
        { kAr: 'نطاق العمل', kEn: 'Scope', vAr: 'العمارة والإضاءة الليلية · الاستقبال والمكاتب', vEn: 'Architecture & Lighting · Lobby & Offices' }
      ],
      dnaLabelAr: 'لوحة الخامات والإضاءة الليلية',
      dnaLabelEn: 'Twilight Material & Lighting Palette',
      swatches: [
        { nameAr: 'حجر جيري كريمي', nameEn: 'Cream Limestone', hex: '#E3D4B8' },
        { nameAr: 'سماء الساعة الزرقاء', nameEn: 'Blue-Hour Sky', hex: '#142642' },
        { nameAr: 'برونز معماري', nameEn: 'Architectural Bronze', hex: '#C69550' },
        { nameAr: 'خشب الجوز', nameEn: 'Executive Walnut', hex: '#63422B' }
      ],
      typeSpecAr: 'الإضاءة المعمارية: غسل ضوئي دافئ 2700K على طول الزعانف الحجرية',
      typeSpecEn: 'Lighting Strategy: Warm 2700K grazing up full-height limestone fins',
      pillars: [
        { n: '01', tAr: 'إيقاع الزعانف', tEn: 'Measured Rhythm', dAr: 'أعمدة حجرية عميقة توحّد المبنى وتكسر وهج الشمس.', dEn: 'Deep vertical stone fins unifying mass and shading glass.' },
        { n: '02', tAr: 'فانوس المساء', tEn: 'Dusk Lantern', dAr: 'إضاءة دافئة تحوّل المقر إلى معلم واضح على الشارع ليلاً.', dEn: 'Calibrated twilight glow turning the HQ into a landmark.' },
        { n: '03', tAr: 'الداخل التنفيذي', tEn: 'Executive Calm', dAr: 'استقبال وقاعات اجتماعات تجمع الحجر والبرونز والزجاج.', dEn: 'Stone, bronze, and walnut reception and boardrooms.' }
      ],
      tagsAr: ['مقر أعمال', 'إضاءة معمارية', 'بهو استقبال', 'مكاتب تنفيذية'],
      tagsEn: ['Corporate HQ', 'Twilight Lighting', 'Executive Lobby', 'Boardrooms'],
      cover: 'assets/works/p08-madar/cover.webp',
      coverCapAr: 'انعكاس — مقر مدار على صفحة الماء وقت الغسق',
      coverCapEn: 'Reflection — MADAR HQ mirrored across water at blue hour',
      chapters: [
        {
          num: '01',
          tAr: 'الواجهة وإيقاع الحجر في الساعة الزرقاء',
          tEn: 'Facade & Stone Rhythm at Blue Hour',
          noteAr: 'تناغم بين عمق الحجر الجيري الدافئ والسماء الزرقاء الداكنة عند الغسق.',
          noteEn: 'Warm illuminated limestone fins balanced against deep sapphire blue-hour skies.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p08-madar/g_01.webp', capAr: 'مدار في الساعة الزرقاء — منظور الزاوية', capEn: 'MADAR at blue hour — corner perspective' },
              { src: 'assets/works/p08-madar/g_02.webp', capAr: 'الواجهة الرئيسية والمظلة البرونزية', capEn: 'The main facade and bronze entry canopy' }
            ] },
            { type: 'trio', items: [
              { src: 'assets/works/p08-madar/g_05.webp', capAr: 'تحت المظلة البرونزية للمدخل', capEn: 'Under the bronze entrance canopy' },
              { src: 'assets/works/p08-madar/g_06.webp', capAr: 'الزعانف الحجرية نحو السماء', capEn: 'The limestone fins, looking up' },
              { src: 'assets/works/p08-madar/g_07.webp', capAr: 'تفصيل التقاء الحجر والزجاج', capEn: 'Stone and glass junction detail' }
            ] }
          ]
        },
        {
          num: '02',
          tAr: 'الداخل التنفيذي: الاستقبال والمكاتب',
          tEn: 'Executive Interiors: Reception & Offices',
          noteAr: 'هدوء بصري من الحجر الجيري والخشب وإطلالات زجاجية طويلة تؤطّر أفق المساء.',
          noteEn: 'Serene interiors of honed stone and walnut framing tall bays of twilight views.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p08-madar/g_03.webp', capAr: 'بهو الاستقبال — الحجر والبرونز والزجاج', capEn: 'The reception lobby — stone, bronze, and glass' },
              { src: 'assets/works/p08-madar/g_04.webp', capAr: 'قاعة المكاتب والاجتماعات بإطلالة الغسق', capEn: 'The executive office and boardroom at dusk' }
            ] }
          ]
        }
      ],
      gallery: [
        'assets/works/p08-madar/cover.webp', 'assets/works/p08-madar/g_01.webp', 'assets/works/p08-madar/g_02.webp',
        'assets/works/p08-madar/g_05.webp', 'assets/works/p08-madar/g_06.webp', 'assets/works/p08-madar/g_07.webp',
        'assets/works/p08-madar/g_03.webp', 'assets/works/p08-madar/g_04.webp'
      ]
    },
    {
      id: 'brand-relay',
      cat: 'brand',
      track: 'brand',
      logo: 'assets/brand-logos/relay-light.svg',
      theme: {
        bg: '#0f0f13', surface: '#18181f', ink: '#f3f3f3',
        muted: 'rgba(243,243,243,0.62)', line: 'rgba(243,243,243,0.12)',
        accent: '#00e1b3', accentInk: '#0f0f13', barBg: 'rgba(15,15,19,0.92)'
      },
      statusAr: 'هوية بصرية معتمدة · مطبوعات وحملات وميدان',
      statusEn: 'Approved Brand Identity · Print & OOH',
      catAr: 'هويات بصرية',
      catEn: 'Brand Identity',
      titleAr: 'هوية ريلاي (RELAY)',
      titleEn: 'RELAY Brand Identity',
      hookAr: 'عنصر واحد يصنع الهوية كلها: الشريط المتداخل — حيث يلتقي السعي بالتسليم وتُفتح نافذة القرار.',
      hookEn: 'One element builds the entire identity: two overlapping bars framing the exchange zone where every handoff raises the work.',
      manifestoAr: '«نرفع سقف ما تستطيع إنتاجه — لون واحد، لمعنى واحد: الدور عليك.»',
      manifestoEn: '“We raise the ceiling of what you can produce — one colour, one meaning: Your Turn.”',
      essayAr: 'في سباق التتابع يمرّر العدّاء العصا داخل «منطقة التبادل» حيث يتقاطع العدّاءان. من هذه اللحظة صُمّمت هوية RELAY: شريط واحد يعني «دورك» (مؤشر RELAY_)، وشريطان متداخلان يصعد الثاني منهما أعلى من الأول ليصنعا نافذة مقطوعة يظهر فيها العمل. الفيروزي لا يُستخدم للزينة أبداً؛ بل يضيء فقط عندما تنتظر المرحلة قرارك.',
      essayEn: 'In a relay race, the baton passes inside the exchange zone where two runners overlap. RELAY’s entire identity is constructed from that single geometric bar: overlapping bars stepping upward to cut a clean window where work is approved. Ink and paper carry everything; Turquoise appears strictly when a decision awaits you.',
      meta: [
        { kAr: 'التصنيف', kEn: 'Discipline', vAr: 'هوية بصرية كاملة ومطبوعات', vEn: 'Full Visual Identity & Print' },
        { kAr: 'الفكرة المركزية', kEn: 'Core Idea', vAr: 'شريط التبادل ونافذة القرار الصاعدة', vEn: 'Ascending exchange bar & decision window' },
        { kAr: 'الخطوط المعتمدة', kEn: 'Typography', vAr: 'RELAY Bar & Arabic Display + IBM Plex', vEn: 'RELAY Bar & Arabic Display + IBM Plex' },
        { kAr: 'المخرجات', kEn: 'Deliverables', vAr: 'الشعار · البوسترات · القرطاسية · اللافتات', vEn: 'Logo Family · Posters · Stationery · Signage' }
      ],
      dnaLabelAr: 'الألوان الرسمية لريلاي (اضغط للنسخ)',
      dnaLabelEn: 'Official RELAY Palette (Click to Copy)',
      swatches: [
        { nameAr: 'فيروزي (دورك)', nameEn: 'Turquoise (Your Turn)', hex: '#00E1B3' },
        { nameAr: 'أخضر فارسي', nameEn: 'Persian Green', hex: '#00B99B' },
        { nameAr: 'أسود غني', nameEn: 'Rich Black', hex: '#0F0F13' },
        { nameAr: 'دخان أبيض', nameEn: 'White Smoke', hex: '#F3F3F3' }
      ],
      typeSpecAr: 'القاعدة البصرية: الفيروزي لا يزيّن؛ يضيء فقط عند لحظة القرار والتسليم',
      typeSpecEn: 'Visual Law: Turquoise never decorates; it signals your turn and delivery only',
      pillars: [
        { n: '01', tAr: 'منطقة التبادل', tEn: 'Exchange Zone', dAr: 'شريطان متداخلان يصنعان نافذة حقيقية لعرض المخرجات.', dEn: 'Two overlapping bars cutting a window for live work.' },
        { n: '02', tAr: 'صعود كل مرحلة', tEn: 'Every Handoff Rises', dAr: 'الشريط الثاني أعلى دائماً: كل تسليم يرفع جودة المشروع.', dEn: 'The second bar sits higher: every handoff elevates craft.' },
        { n: '03', tAr: 'انضباط لوني صارم', tEn: 'Color Discipline', dAr: 'الحبر والورق يحملان الهوية، والفيروزي إشارة نقية للقرار.', dEn: 'Ink and paper carry the world; turquoise signals action.' }
      ],
      tagsAr: ['هوية تقنية', 'بوسترات ثنائية', 'قرطاسية وتغليف', 'لافتات مكاتب'],
      tagsEn: ['Tech Identity', 'Bilingual Posters', 'Stationery & Tape', 'Wayfinding'],
      cover: 'assets/works/p03-relay/cover.webp',
      coverCapAr: 'سلسلة البوسترات العربية — «نرفع سقف ما تستطيع إنتاجه · الدور عليك»',
      coverCapEn: 'Arabic poster series — “Raise your ceiling · Your Turn”',
      chapters: [
        {
          num: '01',
          tAr: 'لحظة التبادل والقرطاسية والتغليف',
          tEn: 'The Handoff, Stationery & Delivery Kit',
          noteAr: 'بطاقات العمل، مقترح النظام، ملف البريف، وشريط التسليم الفيروزي.',
          noteEn: 'Tactile print artifacts translating the baton handoff into cards, proposals, folders, and delivery tape.',
          spreads: [
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p03-relay/g_02.webp', capAr: 'لحظة تبادل بطاقة العمل', capEn: 'Business card handoff' },
              { src: 'assets/works/p03-relay/g_03.webp', capAr: 'منظومة القرطاسية والمراسلات الرسمية', capEn: 'Complete corporate stationery suite' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p03-relay/g_04.webp', capAr: 'كتيّب مقترح بناء نظام الإنتاج', capEn: 'Production system proposal book' },
              { src: 'assets/works/p03-relay/g_05.webp', capAr: 'ملف البريف المنظّم', capEn: 'Structured project brief folder' }
            ] },
            { type: 'full', items: [{ src: 'assets/works/p03-relay/g_12.webp', capAr: 'صندوق التسليم وشريط RELAY DELIVERED الفيروزي', capEn: 'Handover box sealed with Turquoise delivery tape' }] }
          ]
        },
        {
          num: '02',
          tAr: 'الحضور الميداني والملصقات ولافتات المكتب',
          tEn: 'Posters, Wayfinding & Environmental Presence',
          noteAr: 'امتداد الهوية إلى جدار الاستقبال، غرف المراجعة، بطاقات الفريق، واللوحات.',
          noteEn: 'Extending the bar language across reception walls, review rooms, team passes, and posters.',
          spreads: [
            { type: 'full', items: [{ src: 'assets/works/p03-relay/g_07.webp', capAr: 'جدار الاستقبال — حضور هادئ ومنضبط', capEn: 'Minimalist studio reception wall' }] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p03-relay/g_06.webp', capAr: 'سلسلة البوسترات الإنجليزية — YOUR TURN / HANDOFF', capEn: 'Latin poster series — YOUR TURN / HANDOFF' },
              { src: 'assets/works/p03-relay/g_13.webp', capAr: 'منطقة التبادل — أصل الفكرة البصرية', capEn: 'The Exchange Zone — visual concept poster' }
            ] },
            { type: 'pair', cls: 'is-land-pair', items: [
              { src: 'assets/works/p03-relay/g_10.webp', capAr: 'شاشة العرض التنفيذي للعملاء', capEn: 'Executive presentation room display' },
              { src: 'assets/works/p03-relay/g_11.webp', capAr: 'لافتة الفعاليات والمعارض', capEn: 'Exhibition roll-up banner' }
            ] },
            { type: 'trio', items: [
              { src: 'assets/works/p03-relay/g_08.webp', capAr: 'لافتة غرفة المراجعة — Review 02', capEn: 'Review Room architectural signage' },
              { src: 'assets/works/p03-relay/g_09.webp', capAr: 'بطاقة فريق المراجعة', capEn: 'Review team lanyard pass' },
              { src: 'assets/works/p03-relay/g_15.webp', capAr: 'نسختا محضر الاستلام والتسليم', capEn: 'Dual handover & sign-off forms' }
            ] }
          ]
        }
      ],
      gallery: [
        'assets/works/p03-relay/cover.webp', 'assets/works/p03-relay/g_02.webp', 'assets/works/p03-relay/g_03.webp',
        'assets/works/p03-relay/g_04.webp', 'assets/works/p03-relay/g_05.webp', 'assets/works/p03-relay/g_12.webp',
        'assets/works/p03-relay/g_07.webp', 'assets/works/p03-relay/g_06.webp', 'assets/works/p03-relay/g_13.webp',
        'assets/works/p03-relay/g_10.webp', 'assets/works/p03-relay/g_11.webp', 'assets/works/p03-relay/g_08.webp',
        'assets/works/p03-relay/g_09.webp', 'assets/works/p03-relay/g_15.webp'
      ]
    }
  ];

  // Dedicated Track Work Sets (Main shows all 10; each track landing page shows its focused flagship works!)
  var ROUTE_ORDER = {
    main: [
      'arch-athar', 'brand-forma', 'arch-naseem', 'sys-makeodd', 'brand-mavna',
      'arch-riwaq', 'brand-phvse', 'sys-relay', 'arch-madar', 'brand-relay'
    ],
    developers: [
      'arch-athar', 'arch-naseem', 'arch-riwaq', 'arch-madar', 'brand-mavna'
    ],
    brands: [
      'brand-forma', 'brand-mavna', 'brand-phvse', 'brand-relay', 'sys-makeodd'
    ],
    partners: [
      'sys-relay', 'sys-makeodd', 'brand-relay', 'arch-madar', 'brand-forma'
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

    try { localStorage.setItem('bj_site_lang_v2', next); } catch (e) {}

    renderWorks(activeFilter);
    renderHeroStrip();
    syncClosingWhatsApp();
    if (typeof syncShowcaseLang === 'function') syncShowcaseLang();
    if (typeof syncBookerLang === 'function') syncBookerLang();
    if (typeof window.BJ_SYNC_STUDIO_LANG === 'function') window.BJ_SYNC_STUDIO_LANG();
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

  // Respect URL ?lang=en|ar first, else saved preference, else English default!
  var urlLang = new URLSearchParams(window.location.search).get('lang');
  var initLang = 'en';
  if (urlLang === 'en' || urlLang === 'ar') {
    initLang = urlLang;
  } else {
    try {
      var stored = localStorage.getItem('bj_site_lang_v2');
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
    var maxDpr = isInAppWebView ? 1.25 : 1.5;
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr, 1920 / Math.max(cw, ch, 1));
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
      var bdpr = Math.min(window.devicePixelRatio || 1, maxDpr, 1920 / Math.max(bwSrc, bhSrc, 1));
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

    // Load MAVNA frames 0..145 (in-app WebViews stride by 2 to cut decoded bitmap RAM by 50% and prevent WKWebView Jetsam!)
    var maxWalkPreload = Math.min(WALK_COUNT, WALK_STOP_FRAME + 8);
    var walkStride = isInAppWebView ? 2 : 1;
    loadOne(0);
    for (var a = 10; a < maxWalkPreload; a += 10) loadOne(a);
    loadOne(WALK_STOP_FRAME);

    setTimeout(function () {
      for (var b = 4; b < maxWalkPreload; b += 4) loadOne(b);
    }, isInAppWebView ? 420 : 240);

    setTimeout(function () {
      var cursor = walkStride;
      function loadChunk() {
        var end = Math.min(maxWalkPreload, cursor + (isInAppWebView ? 12 : 16));
        for (var c = cursor; c < end; c += walkStride) loadOne(c);
        cursor = end;
        if (cursor < maxWalkPreload) setTimeout(loadChunk, isInAppWebView ? 85 : 55);
      }
      loadChunk();
    }, isInAppWebView ? 850 : 550);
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
  var isInAppWebView = /(Instagram|FBAN|FBAV|Twitter|X-iOS|BytedanceWebview|musical_ly|TikTok|LinkedInApp|Snapchat)/i.test((navigator && navigator.userAgent) || '');
  if (isInAppWebView) html.classList.add('is-inapp-wv');

  function readVisibleVH() {
    var vv = window.visualViewport;
    var vvH = (vv && (!vv.scale || Math.abs(vv.scale - 1) < 0.05)) ? vv.height : 0;
    var winH = window.innerHeight || 0;
    var docH = html.clientHeight || 0;
    var cand = vvH || winH || docH || 900;
    if (winH > 240 && cand > winH + 4) cand = winH;
    return Math.max(320, Math.round(cand));
  }

  function applyAppVH(px) {
    html.style.setProperty('--bj-vh', px + 'px');
  }

  var lastViewportW = window.innerWidth || 1440;
  var lockedStickyH = readVisibleVH();
  applyAppVH(lockedStickyH);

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
      var figBlur = isTouchDevice ? 0 : (easeInOutCubic(tShrink) * 22.0);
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
        el.style.filter = isTouchDevice ? 'none' : 'blur(12px)';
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
      var blurPx = isTouchDevice ? 0 : (blurIn + blurOut);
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

    // Manifesto arrival (gated cleanly by isStageWhite; on touch/in-app WebViews fade cleanly without GPU difference-blend glitches over canvas!)
    if (quoteContent) {
      var useDiffBlend = !(isTouchDevice || isInAppWebView);
      var blendActive = useDiffBlend && mP >= 0.282 && pExpand < 0.85;
      quoteContent.classList.toggle('is-blend-diff', blendActive);

      var textOut = useDiffBlend ? smoothstep(0.15, 0.82, pExpand) : smoothstep(0.02, 0.48, pOpen);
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
          walkCanvas.style.filter = (!isTouchDevice && brandCoverP > 0.02) ? ('brightness(' + (1 - 0.42 * brandCoverP).toFixed(3) + ')') : 'none';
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
    if (isInAppWebView) {
      setTimeout(function () {
        preloadWalkFrames();
        preloadBrandFrames();
      }, 320);
    } else {
      preloadWalkFrames();
      preloadBrandFrames();
    }
    window.addEventListener('scroll', onCinemaScroll, { passive: true });
    function syncCinemaViewport(force) {
      var curW = window.innerWidth || 1440;
      var curH = readVisibleVH();
      var widthChanged = Math.abs(curW - lastViewportW) >= 4;
      var sheetResized = Math.abs(curH - lockedStickyH) > 68;
      var topSettleShrink = ((window.scrollY || window.pageYOffset || 0) < 48) && (Math.abs(curH - lockedStickyH) > 14);
      if (!force && isTouchDevice && !widthChanged && !sheetResized && !topSettleShrink) return;
      lastViewportW = curW;
      lockedStickyH = curH;
      applyAppVH(lockedStickyH);
      resizeWalkCanvas();
      onCinemaScroll();
    }
    window.addEventListener('resize', function () { syncCinemaViewport(false); }, { passive: true });
    window.addEventListener('orientationchange', function () { setTimeout(function () { syncCinemaViewport(true); }, 120); }, { passive: true });
    window.addEventListener('pageshow', function () { syncCinemaViewport(true); }, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', function () { syncCinemaViewport(false); }, { passive: true });
    }
    setTimeout(function () { syncCinemaViewport(false); }, 140);
    setTimeout(function () { syncCinemaViewport(false); }, 460);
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
        id: 'arch-athar',
        subAr: 'عمارة وتصميم داخلي',
        subEn: 'Architecture & Interiors',
        giantAr: 'فيلا<br/>أثر',
        giantEn: 'ATHAR<br/>VILLA',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'brand-forma',
        subAr: 'هوية بصرية كاملة',
        subEn: 'Brand Identity',
        giantAr: 'استوديو<br/>فورما',
        giantEn: 'FORMA<br/>STUDIO',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'arch-naseem',
        subAr: 'عمارة وتصميم داخلي',
        subEn: 'Coastal Pool Villa',
        giantAr: 'فيلا<br/>نسيم',
        giantEn: 'NASEEM<br/>VILLA',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'sys-makeodd',
        subAr: 'منصّة ونظام ذكاء صناعي',
        subEn: 'AI Studio Platform',
        giantAr: 'ميك<br/>أود',
        giantEn: 'MAKE<br/>+ ODD',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'brand-mavna',
        subAr: 'هوية معمارية كاملة',
        subEn: 'Architectural Brand',
        giantAr: 'هوية<br/>مافنا',
        giantEn: 'MAVNA<br/>BRAND',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'arch-riwaq',
        subAr: 'عمارة حجازية وتصميم داخلي',
        subEn: 'Hijazi Architecture',
        giantAr: 'مشروع<br/>رواق',
        giantEn: 'RIWAQ<br/>RESIDENCE',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'brand-phvse',
        subAr: 'هوية جريئة وموسيقى',
        subEn: 'Music & Culture Brand',
        giantAr: 'هوية<br/>فيز',
        giantEn: 'PHVSE<br/>BRAND',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'sys-relay',
        subAr: 'نظام إنتاج بالذكاء الصناعي',
        subEn: 'AI Production OS',
        giantAr: 'نظام<br/>ريلاي',
        giantEn: 'RELAY<br/>SYSTEM',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'arch-madar',
        subAr: 'عمارة ومقرات أعمال',
        subEn: 'Corporate Architecture',
        giantAr: 'مقر<br/>مدار',
        giantEn: 'MADAR<br/>HQ',
        pillAr: 'عرض المشروع ←',
        pillEn: 'VIEW PROJECT →'
      },
      {
        id: 'brand-relay',
        subAr: 'هوية بصرية وحملات',
        subEn: 'Tech Brand Identity',
        giantAr: 'هوية<br/>ريلاي',
        giantEn: 'RELAY<br/>BRAND',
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
        var targetTop = isMob ? (vh * 0.28) : (vh * 0.36);
        var targetW = vw >= 1024 ? Math.min(680, vw * 0.48) : (vw >= 768 ? Math.min(580, vw * 0.68) : Math.min(336, vw * 0.82, vh * 0.464));
        var targetH = isMob ? Math.min(targetW * (5 / 4), Math.max(200, vh - targetTop - 56)) : (targetW * (10 / 16));
        if (isMob && targetH < targetW * (5 / 4)) targetW = targetH * (4 / 5);
        var side = ((vw - targetW) * 0.5) * shrinkT;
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

      // 3) CINEMATIC EXIT OF LAST CARD (11/11 RELAY BRAND) + VELVET BLACK MELT -> RESFLOW TRACKS -> RISING WHITE CURTAIN
      var lastItem = hausItemEls.length ? hausItemEls[hausItemEls.length - 1] : null;
      var lastCard = lastItem ? lastItem.querySelector('.bj-haus-card') : null;
      var hausStageEl = hausStickyEl ? hausStickyEl.querySelector('.bj-haus-stage') : null;
      var tracksZone = document.getElementById('bj-tracks-zone');
      var rfSection = document.getElementById('services');
      var rfWrap = document.getElementById('bj-rf-wrap');
      var startSec = document.getElementById('start');

      if (lastCard && hausStageEl) {
        var lcr = lastCard.getBoundingClientRect();
        // As the final card sweeps up OVER the pinned RELAY BRAND title, dissolve the title & counter cleanly WITH the card!
        var wipeT = reduceMotion ? 0 : clamp01((vh * 0.48 - lcr.bottom) / Math.max(1, vh * 0.30));
        if (wipeT > 0.002) {
          var wOp = (1 - wipeT).toFixed(3);
          var wBlur = (wipeT * 8).toFixed(1);
          var wY = (-wipeT * 18).toFixed(1);
          hausStageEl.style.opacity = wOp;
          hausStageEl.style.filter = isTouchDevice ? 'none' : ('blur(' + wBlur + 'px)');
          hausStageEl.style.transform = 'translate3d(0,' + wY + 'px,0)';
          if (hausCounterEl) hausCounterEl.style.opacity = wOp;
        } else {
          hausStageEl.style.opacity = '';
          hausStageEl.style.filter = '';
          hausStageEl.style.transform = '';
          if (hausCounterEl) hausCounterEl.style.opacity = '';
        }

        // Smooth Velvet Black Melt (#f3f3ef -> #08080a) right as the final card finishes clearing the title!
        var meltDark = lcr.bottom < vh * 0.24;
        if (hausWorksRoot) {
          hausWorksRoot.classList.toggle('is-melting-dark', meltDark);
          hausWorksRoot.setAttribute('data-surface', meltDark ? 'dark' : 'light');
        }
        if (tracksZone) {
          tracksZone.classList.toggle('is-melting-dark', meltDark);
        }
        if (rfSection) {
          var sr = rfSection.getBoundingClientRect();
          var stageIn = meltDark && sr.top < vh * 0.86;
          if (stageIn) rfSection.classList.add('is-stage-in');
          else if (sr.top > vh * 1.15) rfSection.classList.remove('is-stage-in');
        }
      }

      // 4) While the White Consultation Curtain (#start) rises OVER the pinned black Tracks page, add gentle cinema depth recession!
      if (rfWrap && startSec) {
        var stR = startSec.getBoundingClientRect();
        var riseP = reduceMotion ? 0 : clamp01((vh - stR.top) / Math.max(1, vh));
        if (riseP > 0.002 && riseP < 1.02) {
          var sc = (1 - 0.045 * easeInOutCubic(riseP)).toFixed(4);
          var op = (1 - 0.52 * easeInOutCubic(riseP)).toFixed(3);
          rfWrap.style.transform = 'scale(' + sc + ')';
          rfWrap.style.opacity = op;
        } else {
          rfWrap.style.transform = '';
          rfWrap.style.opacity = '';
        }
      }
    };

    /* ------------------------------------------------------------------------
       5C. RESFLOW.IN-INSPIRED INTERACTIVE 3-TRACKS ENGINE (NORMAL MODE ONLY)
       ------------------------------------------------------------------------ */
    var rfRoot = document.getElementById('services');
    var rfStage = document.getElementById('bj-rf-stage');
    var rfChipsEl = document.getElementById('bj-rf-chips');
    var rfStepLabelEl = document.getElementById('bj-rf-step-label');
    var rfTitleEl = document.getElementById('bj-rf-title');
    var rfDescEl = document.getElementById('bj-rf-stage-desc');
    var rfCtaEl = document.getElementById('bj-rf-stage-cta');
    var rfCtaTxtEl = document.getElementById('bj-rf-stage-cta-txt');
    var rfNowEl = document.getElementById('bj-rf-now');
    var rfCardEls = Array.prototype.slice.call(document.querySelectorAll('[data-rf-card]'));

    var RF_TRACKS = {
      space: {
        num: '01',
        href: './developers/',
        stepAr: 'مسار 01 · المكان',
        stepEn: 'TRACK 01 · SPACE',
        titleAr: 'المكان',
        titleEn: 'SPACE',
        orbitTitleAr: 'المكان والعمارة',
        orbitTitleEn: 'Space & Architecture',
        descAr: 'عمارة، واجهات، وتصميم داخلي ومجسّم 3D مطبوع يرفع قيمة مشروعك قبل الحفر.',
        descEn: 'Architecture, limestone facades, interiors & 3D scale models built to sell off-plan.',
        ctaAr: 'استكشف أعمال المكان ←',
        ctaEn: 'Explore Space Works →',
        nowAr: 'المسار النشط الآن: المكان والعمارة',
        nowEn: 'NOW EXPLORING: SPACE & ARCHITECTURE',
        chipsAr: ['واجهات 4K', 'فلل ومساكن', 'تصميم داخلي', 'مجسّم 3D مطبوع', 'إضاءة ليلية', 'رخص عبر مكتب شريك'],
        chipsEn: ['4K Facades', 'Private Villas', 'Saudi Interiors', '3D Scale Model', 'Night Lighting', 'Partner Permits']
      },
      identity: {
        num: '02',
        href: './brands/',
        stepAr: 'مسار 02 · الهوية',
        stepEn: 'TRACK 02 · IDENTITY',
        titleAr: 'الهوية',
        titleEn: 'IDENTITY',
        orbitTitleAr: 'الهوية والبراندينق',
        orbitTitleEn: 'Identity & Branding',
        descAr: 'هويات بصرية جريئة، خطوط مخصصة، وتغليف ومطبوعات تبرّر سعرك من أول نظرة.',
        descEn: 'Bold bilingual brand worlds, custom typography & tactile print that earn your premium.',
        ctaAr: 'استكشف أعمال الهويات ←',
        ctaEn: 'Explore Identity Works →',
        nowAr: 'المسار النشط الآن: الهوية والبراندينق',
        nowEn: 'NOW EXPLORING: IDENTITY & BRANDING',
        chipsAr: ['أنظمة هويات', 'خطوط مخصصة', 'تغليف ومطبوعات', 'شخصيات 3D', 'دليل علامة', 'حملات إطلاق'],
        chipsEn: ['Brand Systems', 'Custom Type', 'Tactile Print', '3D Mascots', 'Brand Guides', 'Launch Campaigns']
      },
      ai: {
        num: '03',
        href: './partners/',
        stepAr: 'مسار 03 · الأنظمة الذكية',
        stepEn: 'TRACK 03 · AI SYSTEMS',
        titleAr: 'الأنظمة الذكية',
        titleEn: 'AI SYSTEMS',
        orbitTitleAr: 'الأنظمة الذكية و AI',
        orbitTitleEn: 'AI & Digital Systems',
        descAr: 'مواقع تفاعلية ووكلاء ذكاء صناعي مبنيون على أدوات فريقك لمضاعفة سرعة الإنتاج والمبيعات.',
        descEn: 'Interactive web platforms & AI production pipelines built around your team to ship 3× faster.',
        ctaAr: 'استكشف الأنظمة الذكية ←',
        ctaEn: 'Explore AI Systems →',
        nowAr: 'المسار النشط الآن: الأنظمة الذكية و AI',
        nowEn: 'NOW EXPLORING: AI & DIGITAL SYSTEMS',
        chipsAr: ['وكلاء AI', 'مواقع تفاعلية', 'تطبيقات نيتيف', 'لوحات مراجعة', 'مسارات CRM', 'سرعة تنفيذ ×3'],
        chipsEn: ['AI Agents', 'Interactive Web', 'Native Apps', 'Review Boards', 'CRM Pipelines', '3× Faster Ship']
      }
    };

    var rfActiveKey = 'space';
    var rfBounceTimer = 0;

    function renderRfTrack(key, animate) {
      var data = RF_TRACKS[key] || RF_TRACKS.space;
      rfActiveKey = key;
      var isAr = currentLang() === 'ar';
      if (rfRoot) rfRoot.setAttribute('data-rf-track', key);

      rfCardEls.forEach(function (c) {
        var on = c.getAttribute('data-rf-card') === key;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      function applyText() {
        if (rfStepLabelEl) rfStepLabelEl.textContent = isAr ? data.stepAr : data.stepEn;
        if (rfTitleEl) rfTitleEl.textContent = isAr ? data.titleAr : data.titleEn;
        if (rfDescEl) rfDescEl.textContent = isAr ? data.descAr : data.descEn;
        if (rfCtaEl) rfCtaEl.setAttribute('href', data.href);
        if (rfCtaTxtEl) rfCtaTxtEl.textContent = isAr ? data.ctaAr : data.ctaEn;
        if (rfNowEl) rfNowEl.textContent = isAr ? data.nowAr : data.nowEn;
        if (rfChipsEl) {
          var chips = isAr ? data.chipsAr : data.chipsEn;
          rfChipsEl.innerHTML = chips.map(function (ch) {
            return '<span class="bj-rf-chip">' + ch + '</span>';
          }).join('');
        }
      }

      if (animate && rfStage && !reduceMotion) {
        clearTimeout(rfBounceTimer);
        rfStage.classList.add('is-bouncing');
        rfBounceTimer = setTimeout(function () {
          applyText();
          requestAnimationFrame(function () {
            rfStage.classList.remove('is-bouncing');
          });
        }, 160);
      } else {
        applyText();
      }
    }

    if (rfRoot && rfStage) {
      renderRfTrack('space', false);
      rfCardEls.forEach(function (card) {
        card.addEventListener('click', function (ev) {
          if (ev.target && ev.target.closest('a')) return;
          var k = card.getAttribute('data-rf-card');
          card.classList.add('is-squish');
          setTimeout(function () { card.classList.remove('is-squish'); }, 180);
          renderRfTrack(k, k !== rfActiveKey);
        });
        card.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            var k = card.getAttribute('data-rf-card');
            renderRfTrack(k, k !== rfActiveKey);
          }
        });
      });
    }

    syncShowcaseLang = function () {
      renderHausCards();
      setHausBackdropText(hausActiveIdx);
      if (rfRoot && rfStage) renderRfTrack(rfActiveKey, false);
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
      var hook = isAr ? p.hookAr : p.hookEn;
      var arrow = isAr ? '←' : '→';
      var count = p.gallery ? p.gallery.length : 1;
      var arUnit = (count >= 3 && count <= 10) ? 'لقطات' : 'لقطة';
      var badgeTxt = isAr ? (count + ' ' + arUnit + ' · افتح المشروع') : (count + ' plates · View Case');
      return (
        '<article class="bj-work-card bj-reveal is-in" tabindex="0" role="button" data-open-project="' + p.id + '" aria-label="' + title + '">' +
          '<div class="bj-work-media">' +
            '<span class="bj-work-badge">' + badgeTxt + '</span>' +
            '<img src="' + asset(p.cover) + '" alt="' + title + '" loading="lazy" decoding="async" />' +
          '</div>' +
          '<div class="bj-work-body">' +
            '<div class="bj-work-top">' +
              '<h3 class="bj-work-title">' + title + '</h3>' +
              '<span class="bj-arrow-pill" aria-hidden="true">' + arrow + '</span>' +
            '</div>' +
            '<span class="bj-work-type">' + cat + '</span>' +
            '<p class="bj-work-hook">' + hook + '</p>' +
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
     6. FULL-IMMERSION EDITORIAL CASE STUDY OVERLAY + LIGHTBOX + DEEP LINKS
     ------------------------------------------------------------------------ */
  var drawerEl = document.getElementById('bj-drawer');
  var backdropEl = document.getElementById('bj-drawer-backdrop');
  var drawerHeadEl = drawerEl ? drawerEl.querySelector('.bj-drawer-head') : null;
  var drawerFootEl = drawerEl ? drawerEl.querySelector('.bj-drawer-foot') : null;
  var drawerScrollEl = document.getElementById('bj-drawer-scroll');
  var drawerCtaEl = document.getElementById('bj-drawer-cta');
  var drawerKickerEl = document.getElementById('bj-drawer-kicker');
  var openProjectId = null;
  var csImages = [];

  // Upgrade drawer head controls (Prev/Next + Lang + Close) & footer Book button once
  var csPrevBtn = null, csNextBtn = null, csLangBtn = null, csBookBtn = null;
  if (drawerHeadEl) {
    var existingClose = document.getElementById('bj-drawer-close');
    var actWrap = document.createElement('div');
    actWrap.className = 'bj-cs-head-actions';
    actWrap.innerHTML =
      '<button type="button" class="bj-cs-nav-btn" id="bj-cs-prev" aria-label="Previous project">‹</button>' +
      '<button type="button" class="bj-cs-nav-btn" id="bj-cs-next" aria-label="Next project">›</button>' +
      '<button type="button" class="bj-cs-lang-pill" id="bj-cs-lang" aria-label="Toggle language">EN</button>';
    if (existingClose) actWrap.appendChild(existingClose);
    drawerHeadEl.appendChild(actWrap);
    csPrevBtn = document.getElementById('bj-cs-prev');
    csNextBtn = document.getElementById('bj-cs-next');
    csLangBtn = document.getElementById('bj-cs-lang');
    if (csLangBtn) {
      csLangBtn.addEventListener('click', function () {
        setLang(currentLang() === 'ar' ? 'en' : 'ar', true);
      });
    }
  }
  if (drawerFootEl) {
    csBookBtn = document.createElement('a');
    csBookBtn.className = 'bj-cs-book-btn';
    csBookBtn.href = asset('book/');
    drawerFootEl.appendChild(csBookBtn);
  }

  // Create Fullscreen Lightbox once
  var lbEl = document.createElement('div');
  lbEl.className = 'bj-lightbox';
  lbEl.setAttribute('role', 'dialog');
  lbEl.setAttribute('aria-modal', 'true');
  lbEl.setAttribute('aria-hidden', 'true');
  lbEl.innerHTML =
    '<span class="bj-lb-count" id="bj-lb-count"></span>' +
    '<button type="button" class="bj-lb-close" id="bj-lb-close">✕</button>' +
    '<button type="button" class="bj-lb-prev" id="bj-lb-prev" aria-label="Previous image">‹</button>' +
    '<img id="bj-lb-img" src="" alt="" />' +
    '<div class="bj-lb-cap" id="bj-lb-cap"></div>' +
    '<button type="button" class="bj-lb-next" id="bj-lb-next" aria-label="Next image">›</button>';
  document.body.appendChild(lbEl);
  var lbImgEl = document.getElementById('bj-lb-img');
  var lbCapEl = document.getElementById('bj-lb-cap');
  var lbCountEl = document.getElementById('bj-lb-count');
  var lbIdx = -1;

  function renderLightbox() {
    if (lbIdx < 0 || !csImages.length) return;
    var item = csImages[lbIdx];
    lbImgEl.src = item.src;
    lbImgEl.alt = item.cap || '';
    lbCapEl.textContent = item.cap || '';
    lbCountEl.textContent = (lbIdx + 1) + ' / ' + csImages.length;
  }

  function openLightbox(idx) {
    if (!csImages.length) return;
    lbIdx = Math.max(0, Math.min(csImages.length - 1, idx));
    renderLightbox();
    lbEl.classList.add('is-open');
    lbEl.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lbIdx = -1;
    lbEl.classList.remove('is-open');
    lbEl.setAttribute('aria-hidden', 'true');
  }

  function stepLightbox(dir) {
    if (lbIdx < 0 || !csImages.length) return;
    lbIdx = (lbIdx + dir + csImages.length) % csImages.length;
    renderLightbox();
  }

  document.getElementById('bj-lb-close').addEventListener('click', closeLightbox);
  document.getElementById('bj-lb-prev').addEventListener('click', function () { stepLightbox(-1); });
  document.getElementById('bj-lb-next').addEventListener('click', function () { stepLightbox(1); });
  lbEl.addEventListener('click', function (ev) {
    if (ev.target === lbEl) closeLightbox();
  });

  function applyProjectTheme(p) {
    if (!drawerEl || !p || !p.theme) return;
    var t = p.theme;
    drawerEl.style.setProperty('--cs-bg', t.bg);
    drawerEl.style.setProperty('--cs-surface', t.surface);
    drawerEl.style.setProperty('--cs-ink', t.ink);
    drawerEl.style.setProperty('--cs-muted', t.muted);
    drawerEl.style.setProperty('--cs-line', t.line);
    drawerEl.style.setProperty('--cs-accent', t.accent);
    drawerEl.style.setProperty('--cs-accent-ink', t.accentInk);
    drawerEl.style.setProperty('--cs-bar-bg', t.barBg);
  }

  function getProjectSequence() {
    return orderedProjects();
  }

  function stepProject(dir) {
    var seq = getProjectSequence();
    if (!seq.length || !openProjectId) return;
    var cur = seq.findIndex(function (x) { return x.id === openProjectId; });
    if (cur < 0) cur = 0;
    var next = seq[(cur + dir + seq.length) % seq.length];
    if (next) openDrawer(next.id);
  }

  if (csPrevBtn) csPrevBtn.addEventListener('click', function () { stepProject(-1); });
  if (csNextBtn) csNextBtn.addEventListener('click', function () { stepProject(1); });

  function renderDrawerContent(projectId) {
    var p = PROJECTS.find(function (x) { return x.id === projectId; });
    if (!p || !drawerScrollEl) return;
    applyProjectTheme(p);

    var isAr = currentLang() === 'ar';
    var seq = getProjectSequence();
    var idx = seq.findIndex(function (x) { return x.id === projectId; });
    var nextProj = seq[(Math.max(0, idx) + 1) % seq.length];
    var title = isAr ? p.titleAr : p.titleEn;
    var cat = isAr ? p.catAr : p.catEn;
    var status = isAr ? p.statusAr : p.statusEn;
    var hook = isAr ? p.hookAr : p.hookEn;
    var manifesto = isAr ? (p.manifestoAr || '') : (p.manifestoEn || '');
    var essay = isAr ? (p.essayAr || p.hookAr) : (p.essayEn || p.hookEn);

    if (drawerKickerEl) {
      var numStr = idx >= 0 ? (pad2(idx + 1) + ' / ' + pad2(seq.length) + ' · ') : '';
      drawerKickerEl.textContent = numStr + cat + ' · ' + title;
    }
    if (csLangBtn) {
      csLangBtn.textContent = isAr ? 'EN' : 'عربي';
    }

    csImages = [];
    function pushImg(relPath, capText) {
      var fullUrl = asset(relPath);
      var i = csImages.length;
      csImages.push({ src: fullUrl, cap: capText || title });
      return i;
    }

    var coverCap = isAr ? (p.coverCapAr || title) : (p.coverCapEn || title);
    var heroImgIdx = pushImg(p.cover, coverCap);

    var brandLogoHtml = '';
    if (p.logo) {
      brandLogoHtml =
        '<div class="bj-cs-brand-mark">' +
          '<img src="' + asset(p.logo) + '" alt="' + title + '" />' +
          (p.mascot ? '<img src="' + asset(p.mascot) + '" alt="" class="bj-cs-mascot" />' : '') +
        '</div>';
    }

    var metaHtml = (p.meta || []).map(function (m) {
      return (
        '<div class="bj-cs-meta-col">' +
          '<span class="bj-cs-meta-k">' + (isAr ? m.kAr : m.kEn) + '</span>' +
          '<span class="bj-cs-meta-v">' + (isAr ? m.vAr : m.vEn) + '</span>' +
        '</div>'
      );
    }).join('');

    var pillarsHtml = (p.pillars || []).map(function (pl) {
      return (
        '<div class="bj-cs-pillar">' +
          '<span class="bj-cs-pillar-num" dir="ltr">' + pl.n + '</span>' +
          '<span class="bj-cs-pillar-t">' + (isAr ? pl.tAr : pl.tEn) + '</span>' +
          '<span class="bj-cs-pillar-d">' + (isAr ? pl.dAr : pl.dEn) + '</span>' +
        '</div>'
      );
    }).join('');

    var swatchesHtml = (p.swatches || []).map(function (sw) {
      return (
        '<button type="button" class="bj-cs-swatch" data-copy-hex="' + sw.hex + '" title="' + (isAr ? 'اضغط لنسخ كود اللون' : 'Click to copy Hex') + '">' +
          '<span class="bj-cs-swatch-chip" style="background:' + sw.hex + ';"></span>' +
          '<span class="bj-cs-swatch-info">' +
            '<span class="bj-cs-swatch-name">' + (isAr ? sw.nameAr : sw.nameEn) + '</span>' +
            '<span class="bj-cs-swatch-hex" dir="ltr">' + sw.hex + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    var tagsHtml = (isAr ? p.tagsAr : p.tagsEn || []).map(function (tg) {
      return '<span class="bj-cs-tag">' + tg + '</span>';
    }).join('');

    var chaptersHtml = (p.chapters || []).map(function (ch) {
      var spreadsHtml = (ch.spreads || []).map(function (sp) {
        var spCls = 'bj-cs-spread bj-cs-spread--' + (sp.type || 'full') + (sp.cls ? (' ' + sp.cls) : '');
        var figs = (sp.items || []).map(function (it) {
          var cap = isAr ? (it.capAr || '') : (it.capEn || '');
          var lbI = pushImg(it.src, cap);
          var loadAttr = lbI < 4 ? 'eager' : 'lazy';
          return (
            '<figure class="bj-cs-fig">' +
              '<div class="bj-cs-fig-box" data-lb-idx="' + lbI + '">' +
                '<img src="' + asset(it.src) + '" alt="' + (cap || title) + '" loading="' + loadAttr + '" decoding="async" />' +
              '</div>' +
              (cap ? '<figcaption><span>' + cap + '</span></figcaption>' : '') +
            '</figure>'
          );
        }).join('');
        return '<div class="' + spCls + '">' + figs + '</div>';
      }).join('');

      return (
        '<section class="bj-cs-chapter">' +
          '<div class="bj-cs-chap-head">' +
            '<h3 class="bj-cs-chap-title">' +
              '<span class="bj-cs-chap-num" dir="ltr">' + ch.num + '</span>' +
              '<span>' + (isAr ? ch.tAr : ch.tEn) + '</span>' +
            '</h3>' +
            (ch.noteAr ? '<p class="bj-cs-chap-note">' + (isAr ? ch.noteAr : ch.noteEn) + '</p>' : '') +
          '</div>' +
          spreadsHtml +
        '</section>'
      );
    }).join('');

    var nextHtml = '';
    if (nextProj && nextProj.id !== p.id) {
      var nTitle = isAr ? nextProj.titleAr : nextProj.titleEn;
      var nCat = isAr ? nextProj.catAr : nextProj.catEn;
      nextHtml =
        '<button type="button" class="bj-cs-next" data-open-project="' + nextProj.id + '">' +
          '<div class="bj-cs-next-meta">' +
            '<span class="bj-cs-next-label">' + (isAr ? 'المشروع التالي ←' : 'NEXT CASE STUDY →') + '</span>' +
            '<h3 class="bj-cs-next-title">' + nTitle + '</h3>' +
            '<span class="bj-cs-next-cat">' + nCat + '</span>' +
          '</div>' +
          '<div class="bj-cs-next-thumb"><img src="' + asset(nextProj.cover) + '" alt="' + nTitle + '" loading="lazy" decoding="async" /></div>' +
        '</button>';
    }

    drawerScrollEl.innerHTML =
      '<div class="bj-cs-wrap">' +
        '<header class="bj-cs-hero-head">' +
          brandLogoHtml +
          '<span class="bj-cs-eyebrow"><span class="bj-cs-accent-dot"></span><span>' + status + '</span></span>' +
          '<h2 class="bj-drawer-title">' + title + '</h2>' +
          '<p class="bj-cs-lead">' + hook + '</p>' +
        '</header>' +

        '<figure class="bj-cs-hero-frame" data-lb-idx="' + heroImgIdx + '">' +
          '<img src="' + asset(p.cover) + '" alt="' + coverCap + '" loading="eager" decoding="async" />' +
          '<span class="bj-cs-zoom-hint">' + (isAr ? 'اضغط للتكبير ⤢' : 'Click to zoom ⤢') + '</span>' +
        '</figure>' +

        '<div class="bj-cs-meta">' + metaHtml + '</div>' +

        '<section class="bj-cs-dna">' +
          '<div class="bj-cs-story">' +
            (manifesto ? '<blockquote class="bj-cs-manifesto">' + manifesto + '</blockquote>' : '') +
            '<p class="bj-cs-essay">' + essay + '</p>' +
            (pillarsHtml ? '<div class="bj-cs-pillars">' + pillarsHtml + '</div>' : '') +
          '</div>' +
          '<aside class="bj-cs-dna-card">' +
            '<span class="bj-cs-dna-label">' + (isAr ? (p.dnaLabelAr || 'نظام الألوان') : (p.dnaLabelEn || 'Color System')) + '</span>' +
            '<div class="bj-cs-swatches">' + swatchesHtml + '</div>' +
            (p.typeSpecAr ? '<div class="bj-cs-type-box"><span class="bj-cs-dna-label">' + (isAr ? 'الهندسة البصرية' : 'Visual System') + '</span><span class="bj-cs-type-sample">' + (isAr ? p.typeSpecAr : p.typeSpecEn) + '</span></div>' : '') +
            (tagsHtml ? '<div class="bj-cs-tags">' + tagsHtml + '</div>' : '') +
          '</aside>' +
        '</section>' +

        '<div class="bj-cs-chapters">' + chaptersHtml + '</div>' +
        nextHtml +
      '</div>';

    if (drawerCtaEl) {
      var msg = isAr
        ? 'السلام عليكم بهاء، شفت مشروع «' + p.titleAr + '» في موقعك وعجبني هذا المستوى — حاب أطلب تصور مشابه لمشروعي.'
        : 'Hi Bahaa, I just viewed "' + p.titleEn + '" on your portfolio and love this level — I would like to request a similar direction for my project.';
      drawerCtaEl.setAttribute('href', buildWaUrl(msg));
      drawerCtaEl.textContent = isAr
        ? 'عاجبك هذا المستوى؟ اطلب تصور مشابه ←'
        : 'Like this level? Request similar on WhatsApp →';
    }
    if (csBookBtn) {
      csBookBtn.href = asset('book/?track=' + (p.track || 'full'));
      csBookBtn.textContent = isAr ? 'احجز استشارة مجانية' : 'Book a Free Call';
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
    try {
      if (window.location.hash !== '#project=' + projectId) {
        history.replaceState(null, '', '#project=' + projectId);
      }
    } catch (e) {}
  }

  window.BJ_PROJECTS = PROJECTS;
  window.BJ_OPEN_PROJECT = openDrawer;

  function closeDrawer() {
    closeLightbox();
    openProjectId = null;
    if (backdropEl) backdropEl.classList.remove('is-open');
    if (drawerEl) {
      drawerEl.classList.remove('is-open');
      drawerEl.setAttribute('aria-hidden', 'true');
    }
    html.style.overflow = '';
    try {
      if (window.location.hash && window.location.hash.indexOf('#project=') === 0) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch (e) {}
  }

  // Click handlers inside case study: Zoom Lightbox & Copy Color Hex
  if (drawerScrollEl) {
    drawerScrollEl.addEventListener('click', function (ev) {
      var sw = ev.target.closest('[data-copy-hex]');
      if (sw) {
        var hex = sw.getAttribute('data-copy-hex');
        if (hex && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hex).catch(function () {});
        }
        var hexEl = sw.querySelector('.bj-cs-swatch-hex');
        if (hexEl) {
          var prev = hexEl.textContent;
          hexEl.textContent = currentLang() === 'ar' ? 'تم النسخ ✓' : 'Copied ✓';
          setTimeout(function () { hexEl.textContent = prev; }, 1100);
        }
        return;
      }
      var fig = ev.target.closest('[data-lb-idx]');
      if (fig) {
        var idx = parseInt(fig.getAttribute('data-lb-idx'), 10);
        if (!isNaN(idx)) openLightbox(idx);
      }
    });
  }

  document.addEventListener('click', function (ev) {
    var card = ev.target.closest('[data-open-project]');
    if (card) {
      ev.preventDefault();
      openDrawer(card.getAttribute('data-open-project'));
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (lbIdx >= 0) {
      if (ev.key === 'Escape') { closeLightbox(); return; }
      if (ev.key === 'ArrowRight') { stepLightbox(1); return; }
      if (ev.key === 'ArrowLeft') { stepLightbox(-1); return; }
      return;
    }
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

  // Support direct shareable project links (#project=arch-athar etc.) + live hashchange
  function syncProjectHash() {
    var h = window.location.hash || '';
    if (h.indexOf('#project=') === 0) {
      var pid = decodeURIComponent(h.slice(9));
      if (PROJECTS.some(function (x) { return x.id === pid; }) && openProjectId !== pid) {
        openDrawer(pid);
      }
    } else if (openProjectId) {
      closeDrawer();
    }
  }
  window.addEventListener('hashchange', syncProjectHash);
  setTimeout(syncProjectHash, 120);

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
        var gcalDetails = (isAr ? 'مسار المشروع: ' + sc.ar : 'Project Track: ' + sc.en) + (notes ? '\n' + notes : '') + '\nEmail: hi@bahaajaha.com\nWhatsApp: +966 58 270 7520';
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
          'DESCRIPTION:15-min consultation (' + b.track.en + ') · hi@bahaajaha.com · WhatsApp +966 58 270 7520',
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
    var ftLockedH = readVisibleVH();
    var ftHoverX = 0;
    var ftHoverY = 0;

    function ftPad2(n) { return n < 10 ? '0' + n : '' + n; }
    function ftUrl(idx) { return asset('assets/footer-sit/s_' + ftPad2(idx) + '.webp?v=sit4k'); }

    function resizeFootCanvas() {
      var dpr = Math.min(window.devicePixelRatio || 1, isInAppWebView ? 1.35 : (isTouchDevice ? 1.75 : 2.5));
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
    function syncFootViewport(force) {
      var cw = window.innerWidth || 1440;
      var ch = readVisibleVH();
      var widthChanged = Math.abs(cw - ftLastW) >= 4;
      var sheetResized = Math.abs(ch - ftLockedH) > 68;
      if (!force && isTouchDevice && !widthChanged && !sheetResized) return;
      ftLastW = cw;
      ftLockedH = ch;
      applyAppVH(ftLockedH);
      resizeFootCanvas();
      onFootScroll();
    }
    window.addEventListener('resize', function () { syncFootViewport(false); }, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', function () { syncFootViewport(false); }, { passive: true });
    }
    setTimeout(function () { syncFootViewport(false); }, 180);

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
