const DESIGN_LOGOS = [
      {
        id: 'nr', name: 'NADER RIZQ', yr: '2026', type: 'Personal Monogram',
        story: 'Dual-discipline monogram uniting a geometric n-r ligature with an organic corner pebble anchor.',
        cover: BLACK_LOGO,
        versions: [
          { label: '01 // Primary Monogram', img: BLACK_LOGO }
        ]
      },
      {
        id: 'nisaq', name: 'NISAQ | نِساق', yr: '2026', type: 'Event & Marketing Identity',
        story: 'Interlocking geometric Arabic mark with negative-space rounded square built for corporate stages and campaigns.',
        cover: LOGO_NISAQ_ICON,
        versions: [
          { label: '01 // Icon Mark (ن)', img: LOGO_NISAQ_ICON },
          { label: '02 // Primary Arabic Lockup', img: LOGO_NISAQ_FULL }
        ]
      },
      {
        id: 'sdeem', name: 'SADIM | سديم', yr: '2026', type: 'Luxury Abaya House',
        story: 'Split-axis 8-point star emblem paired with classic calligraphic Arabic and fluid English wordmarks.',
        cover: LOGO_SDEEM_ICON,
        versions: [
          { label: '01 // Star Emblem', img: LOGO_SDEEM_ICON },
          { label: '02 // Arabic Full Lockup', img: LOGO_SDEEM_AR },
          { label: '03 // English Signature', img: LOGO_SDEEM_EN }
        ]
      },
      {
        id: 'pocket-mouse', name: 'POCKET MOUSE', yr: '2026', type: 'Dot-Matrix Tech Mark',
        story: 'Minimalist circular dot-matrix icon echoing precision hardware and wireless Android-to-PC telemetry.',
        cover: LOGO_PM,
        versions: [
          { label: '01 // App Icon Mark', img: LOGO_PM }
        ]
      },
      {
        id: 'alnaeem', name: 'ALNAEEM | النعيم', yr: '2026', type: 'Coffee Brand Identity',
        story: 'Hand-drawn coffee bean emblem framed in bilingual Arabic & English badge lockups.',
        cover: LOGO_ALNAEEM_GA, monoBadge: true,
        versions: [
          { label: '01 // Arabic Badge (Dark)', img: LOGO_ALNAEEM_GA, monoBadge: true },
          { label: '02 // English Badge (Dark)', img: LOGO_ALNAEEM_GE, monoBadge: true },
          { label: '03 // Arabic Badge (Light)', img: LOGO_ALNAEEM_BA, monoBadge: true },
          { label: '04 // English Badge (Light)', img: LOGO_ALNAEEM_BE, monoBadge: true }
        ]
      },
      {
        id: 'tikka-arab', name: 'TIKKA ARAB | تكة عرب', yr: '2026', type: 'Restaurant Wordmark',
        story: 'Bold stacked geometric Arabic typography engineered for grill signage and vibrant packaging.',
        cover: LOGO_TIKKA,
        versions: [
          { label: '01 // Primary Arabic Mark', img: LOGO_TIKKA }
        ]
      },
      {
        id: 'jamra-jameed', name: 'JAMRA & JAMEED | جمرة وجميد', yr: '2026', type: 'Restaurant Wordmark',
        story: 'Warm modernist Kufic-inspired logotype balancing heritage culinary character with crisp geometry.',
        cover: LOGO_JAMRA,
        versions: [
          { label: '01 // Primary Wordmark', img: LOGO_JAMRA }
        ]
      },
      {
        id: 'shaffaf', name: 'SHAFFAF | شفاف', yr: '2026', type: 'Bilingual Brand Mark',
        story: 'Symmetrical Arabic-English lockup expressing clarity, balance, and contemporary trust.',
        cover: LOGO_SHAFFAF,
        versions: [
          { label: '01 // Bilingual Primary Lockup', img: LOGO_SHAFFAF }
        ]
      },
      {
        id: 'mawhiba', name: 'MAWHIBA | موهبة', yr: '2026', type: 'Emblem Mark',
        story: 'Fluid four-point star emblem capturing creative spark, talent, and upward momentum.',
        cover: LOGO_MAWHIBA,
        versions: [
          { label: '01 // Star Emblem', img: LOGO_MAWHIBA }
        ]
      },
      {
        id: 'gdg-just', name: 'GDG JUST', yr: '2026', type: 'Tech Community Mark',
        story: 'Circular developer bracket badge crafted for Google Developer Group events at JUST.',
        cover: LOGO_GDG,
        versions: [
          { label: '01 // Community Emblem', img: LOGO_GDG }
        ]
      },
      {
        id: 'yalla', name: 'YALLA | يلا', yr: '2026', type: 'Events & Social App Mark',
        story: 'Chunky dimensional geometric Arabic letterform built for bold digital & print presence.',
        cover: LOGO_YELO,
        versions: [
          { label: '01 // Primary Wordmark', img: LOGO_YELO }
        ]
      },
      {
        id: 'weblixity', name: 'WEBLIXITY', yr: '2026', type: 'Web Studio Mark',
        story: 'Fluid organic W monogram expressing dynamic motion, connectivity, and modern web craft.',
        cover: LOGO_WEBLIXITY,
        versions: [
          { label: '01 // Primary Icon Mark', img: LOGO_WEBLIXITY }
        ]
      },
      {
        id: 'rhythm', name: 'RHYTHM', yr: '2026', type: 'Media Player Mark',
        story: 'Layered organic soundwave rings visualizing continuous audio flow and harmonic rhythm.',
        cover: LOGO_RHYTHM,
        versions: [
          { label: '01 // Soundwave Emblem', img: LOGO_RHYTHM }
        ]
      },
      {
        id: 'nateq', name: 'NATEQ | ناطق', yr: '2026', type: 'Voice & Audio Identity',
        story: 'Geometric Arabic wordmark paired with a rounded sound-bar icon built for clarity and voice tech.',
        cover: LOGO_NATEQ_ICON,
        versions: [
          { label: '01 // Standalone Icon', img: LOGO_NATEQ_ICON },
          { label: '02 // Primary Arabic Wordmark', img: LOGO_NATEQ_FULL }
        ]
      },
      {
        id: 'jpc', name: 'JPC', yr: '2026', type: 'Tech Community Mark',
        story: 'Binary code-inspired geometric monogram representing programming precision and developer culture.',
        cover: LOGO_JPC,
        versions: [
          { label: '01 // Primary Tech Lockup', img: LOGO_JPC }
        ]
      },
      {
        id: 'inwi', name: 'INWI', yr: '2026', type: 'AI Builder Wordmark',
        story: 'Continuous-curve rounded monogram designed for INWI (inwi.ai), expressing human-friendly AI creation.',
        cover: LOGO_1212,
        versions: [
          { label: '01 // Primary Wordmark', img: LOGO_1212 }
        ]
      },
      {
        id: 'freud-dental', name: 'FREUD DENTAL', yr: '2026', type: 'Clinic Identity',
        story: 'Sculptural minimalist tooth emblem paired with soft sparkle accents and full clinic lockup.',
        cover: LOGO_DENTAL_ICON,
        versions: [
          { label: '01 // Icon Mark', img: LOGO_DENTAL_ICON },
          { label: '02 // Full Horizontal Lockup', img: LOGO_DENTAL_FULL }
        ]
      },
      {
        id: 'clarity', name: 'CLARITY', yr: '2026', type: 'Minimalist Emblem',
        story: 'Soft-gradient four-point optical aperture balancing precision geometry with serene simplicity.',
        cover: LOGO_CLARITY,
        versions: [
          { label: '01 // Optical Aperture Mark', img: LOGO_CLARITY }
        ]
      },
      {
        id: '700hp', name: '700 HORSE POWER', yr: '2026', type: 'Automotive Emblem',
        story: 'High-energy rearing stallion crest paired with bold stencil numerals and condensed lettering.',
        cover: LOGO_700HP,
        versions: [
          { label: '01 // Full Crest Lockup', img: LOGO_700HP }
        ]
      }
      ,
      {
        id: 'radiance', name: 'RADIANCE', yr: '2026', type: 'Luxury Jewellery Rebrand',
        story: 'Concentric diamond monogram & 1938-inspired serif wordmark for Radiance Jewellery by Hakoura.',
        cover: LOGO_RAD_ICON,
        versions: [
          { label: '01 // Diamond Icon Mark', img: LOGO_RAD_ICON },
          { label: '02 // Primary Wordmark', img: LOGO_RAD_WORD },
          { label: '03 // Full Stacked Lockup', img: LOGO_RAD_FULL }
        ]
      }
    ];

    const DESIGN_UIUX = [
      {
        id: 'palpet-ui', title: 'PALPET', mode: 'mobile', tag: 'MOBILE-ONLY // 8 CURATED SCREENS • PET CARE ECOSYSTEM',
        screens: [
          { tag: '01 // ONBOARDING', mobTitle: "Adopt, don't shop", mobImg: PALPET_UI_1 },
          { tag: '02 // HOME', mobTitle: 'Who needs you today?', mobImg: PALPET_UI_2 },
          { tag: '03 // ADOPT GRID', mobTitle: 'Meet your new pal', mobImg: PALPET_UI_3 },
          { tag: '04 // PET DETAIL', mobTitle: 'Mix • Request to adopt', mobImg: PALPET_UI_4 },
          { tag: '05 // LOST & FOUND', mobTitle: 'Help Lily get home', mobImg: PALPET_UI_5 },
          { tag: '06 // VET CLINICS', mobTitle: 'Care Clinic & Ika Vet', mobImg: PALPET_UI_6 },
          { tag: '07 // BOOKING', mobTitle: 'Book a stay • Pals Shelter', mobImg: PALPET_UI_7 },
          { tag: '08 // PROFILE', mobTitle: 'Stats, Bookings & Posts', mobImg: PALPET_UI_8 }
        ]
      },
      {
        id: 'yalla-ui', title: 'YALLA | يلا', logo: LOGO_YALLA, mode: 'mobile', tag: 'MOBILE-ONLY // 9 SCREENS • DARK ARABIC SOCIAL APP',
        screens: [
          { tag: '01 // WELCOME', mobTitle: 'ابدأ رحلتك مع يلا', mobImg: YALLA_UI_1 },
          { tag: '02 // SIGN IN', mobTitle: 'تسجيل الدخول', mobImg: YALLA_UI_2 },
          { tag: '03 // EVENTS', mobTitle: 'الفعاليات • Feed', mobImg: YALLA_UI_3 },
          { tag: '04 // FRIENDS', mobTitle: 'الأصدقاء والقصص', mobImg: YALLA_UI_4 },
          { tag: '05 // DISCOVER', mobTitle: 'إكتشف • Grid', mobImg: YALLA_UI_5 },
          { tag: '06 // AI PLANNER', mobTitle: 'المخطط الذكي', mobImg: YALLA_UI_6 },
          { tag: '07 // REWARDS', mobTitle: 'متجر النقاط', mobImg: YALLA_UI_7 },
          { tag: '08 // MESSAGES', mobTitle: 'الرسائل والمحادثات', mobImg: YALLA_UI_8 },
          { tag: '09 // PROFILE', mobTitle: 'الملف الشخصي', mobImg: YALLA_UI_9 }
        ]
      },
      {
        id: 'pm-dual-ui', title: 'POCKET MOUSE | DUAL ECOSYSTEM', logo: LOGO_PM, mode: 'dual', tag: 'DUAL // 3 DESKTOP + 7 MOBILE SCREENS',
        deskScreens: [
          { tag: '01 // DASHBOARD', title: 'SERVER DASHBOARD', img: PM_DSK_1 },
          { tag: '02 // DEVICES', title: 'CONNECTED DEVICES', img: PM_DSK_2 },
          { tag: '03 // SETTINGS', title: 'TRANSPORT SETTINGS', img: PM_DSK_3 }
        ],
        mobScreens: [
          { tag: '01 // TRACKPAD', title: 'Trackpad', img: PM_MOB_1 },
          { tag: '02 // NAVIGATION', title: 'Navigation', img: PM_MOB_2 },
          { tag: '03 // PLAYBACK', title: 'Playback', img: PM_MOB_3 },
          { tag: '04 // KEYBOARD', title: 'Keyboard', img: PM_MOB_4 },
          { tag: '05 // VOLUME', title: 'Volume', img: PM_MOB_5 },
          { tag: '06 // SENSITIVITY', title: 'Sensitivity', img: PM_MOB_6 },
          { tag: '07 // SETTINGS', title: 'Settings', img: PM_MOB_7 }
        ]
      },
      {
        id: 'geopoly-ui', title: 'GEOPOLY | جيوبولي', mode: 'mobile', tag: 'MOBILE-ONLY // 8 SCREENS • NEO-BRUTALIST RTL',
        screens: [
          { tag: '01 // HOME', mobTitle: 'الرئيسية • Modes', mobImg: GEO_UI_1 },
          { tag: '02 // PIN COUNTRY', mobTitle: 'حدد الدولة • Map', mobImg: GEO_UI_2 },
          { tag: '03 // CONNECT', mobTitle: 'اربط الدول • Path', mobImg: GEO_UI_3 },
          { tag: '04 // SHAPE', mobTitle: 'شكل الدولة • Outline', mobImg: GEO_UI_4 },
          { tag: '05 // FLAG', mobTitle: 'علم أي دولة • Quiz', mobImg: GEO_UI_5 },
          { tag: '06 // ATLAS', mobTitle: 'أطلس الدول • 196', mobImg: GEO_UI_6 },
          { tag: '07 // SHOP', mobTitle: 'المتجر والملف • Store', mobImg: GEO_UI_7 },
          { tag: '08 // BADGES', mobTitle: 'التحديات والأوسمة', mobImg: GEO_UI_8 }
        ]
      },
      {
        id: 'inwi-ui', title: 'INWI | AI BUILDER', logo: LOGO_1212, mode: 'desktop', tag: 'DESKTOP-ONLY // 9 CHATBOT + 4 LANDING PAGE',
        screens: [
          { tag: "01 // LET'S BUILD", deskTitle: 'Prompt Launch Canvas', img: INWI_UI_1, group: 'ACTUAL CHATBOT' },
          { tag: '02 // PREVIEW', deskTitle: 'Dashboard Project Preview', img: INWI_UI_2, group: 'ACTUAL CHATBOT' },
          { tag: '03 // SCHEMA', deskTitle: 'Database Schema Diagram', img: INWI_UI_3, group: 'ACTUAL CHATBOT' },
          { tag: '04 // PROCESS FLOW', deskTitle: 'Process Flow Diagram', img: INWI_UI_4, group: 'ACTUAL CHATBOT' },
          { tag: '05 // LIVE UI', deskTitle: 'Live UI Canvas', img: INWI_UI_5, group: 'ACTUAL CHATBOT' },
          { tag: '06 // FULL PREVIEW', deskTitle: 'Expanded Project Preview', img: INWI_UI_6, group: 'ACTUAL CHATBOT' },
          { tag: '07 // FULL SCHEMA', deskTitle: 'Expanded Schema Diagram', img: INWI_UI_7, group: 'ACTUAL CHATBOT' },
          { tag: '08 // FULL FLOW', deskTitle: 'Expanded Process Flow', img: INWI_UI_8, group: 'ACTUAL CHATBOT' },
          { tag: '09 // FULL UI', deskTitle: 'Expanded Live UI Canvas', img: INWI_UI_9, group: 'ACTUAL CHATBOT' },
          { tag: '01 // HERO', deskTitle: 'Describe It • Watch It Build', img: INWI_LP_1, group: 'LANDING PAGE' },
          { tag: '02 // PLATFORM', deskTitle: 'Think • Prompt • Generate', img: INWI_LP_2, group: 'LANDING PAGE' },
          { tag: '03 // OUTCOMES', deskTitle: 'Tabbed Outcomes Showcase', img: INWI_LP_3, group: 'LANDING PAGE' },
          { tag: '04 // PRICING', deskTitle: 'Plans & Footer (Free / Pro / Max)', img: INWI_LP_4, group: 'LANDING PAGE' }
        ],
        groups: [
          { key: 'ACTUAL CHATBOT', label: 'PART 01 // ACTUAL CHATBOT • APP SCREENS (9)', start: 0, count: 9 },
          { key: 'LANDING PAGE', label: 'PART 02 // LANDING PAGE • MARKETING SITE (4)', start: 9, count: 4 }
        ]
      },
      {
        id: 'clarity-ui', title: 'CLARITY HR | AI HR PLATFORM', logo: LOGO_CLARITY, mode: 'desktop', tag: 'DESKTOP-ONLY // 11 SCREENS • GLASSMORPHIC RTL HR + AI',
        screens: [
          { tag: '01 // LOGIN', deskTitle: 'تسجيل الدخول • القيادة بوضوح', img: CLARITY_UI_1 },
          { tag: '02 // EMPLOYEES', deskTitle: 'قائمة الموظفين • CRUD + Pagination', img: CLARITY_UI_2 },
          { tag: '03 // ADD EMPLOYEE', deskTitle: 'إضافة موظف • Department-Aware Form', img: CLARITY_UI_3 },
          { tag: '04 // DASHBOARD', deskTitle: 'لوحة البيانات • KPIs & ApexCharts', img: CLARITY_UI_4 },
          { tag: '05 // EXPORT REPORT', deskTitle: 'تخصيص التقرير • Filtered UTF-8 CSV', img: CLARITY_UI_5 },
          { tag: '06 // AI UPLOAD', deskTitle: 'تحليل السيرة الذاتية • PDF Dropzone', img: CLARITY_UI_6 },
          { tag: '07 // AI THINKING', deskTitle: 'التحليل الذكي • Local Ollama Pipeline', img: CLARITY_UI_7 },
          { tag: '08 // CANDIDATES', deskTitle: 'سجل الكفاءات • Ranked Match Scores', img: CLARITY_UI_8 },
          { tag: '09 // AI REPORT', deskTitle: 'تقرير التوصية الشامل للمرشح', img: CLARITY_UI_9 },
          { tag: '10 // USER ADMIN', deskTitle: 'إدارة الصلاحيات • Owner Protected', img: CLARITY_UI_10 },
          { tag: '11 // PROFILE MENU', deskTitle: 'الحساب الشخصي وتسجيل الخروج', img: CLARITY_UI_11 }
        ]
      }
    ];

    const DESIGN_BRANDS = [
      {
        num: '01', name: 'NISAQ | نِساق', yr: '2026',
        desc: 'Modern marketing & corporate events brand identity uniting a geometric interlocking Arabic monogram, signature Lime-and-Carbon palette, compact event iconography, and full spatial/print guidelines.',
        colors: ['#A2C851', '#161716', '#9B9A9A', '#C9C8C8'], type: 'Zain Mobile Swashes + GE SS Two',
        gallery: [
          { src: NISAQ_STAGE, caption: '01 // Keynote Stage & Pattern', orient: 'wide' },
          { src: NISAQ_VIP, caption: '02 // VIP Event Box & Embossing', orient: 'square' },
          { src: NISAQ_BOOTH, caption: '03 // Exhibition Booth Spatial', orient: 'wide' },
          { src: NISAQ_WALL, caption: '04 // 3D Metallic Reception Sign', orient: 'square' }
        ]
      },
      {
        num: '02', name: 'SADIM | سديم', yr: '2026',
        desc: 'Luxury Arabian & Emirati abaya fashion house blending timeless heritage with Midnight Violet, Soft Linen, delicate gold accents, and a signature split-star emblem.',
        colors: ['#3B2A45', '#5B526B', '#EAE2D7', '#9F8154', '#4E5B5F'], type: 'Zaatar-Regular + GE SS Two',
        gallery: [
          { src: SDEEM_BOX, caption: '01 // Luxury Gift Box & Foil', orient: 'wide' },
          { src: SDEEM_STORE, caption: '02 // Boutique Showroom', orient: 'wide' },
          { src: SDEEM_STAR, caption: '03 // Brushed Star Emblem', orient: 'square' },
          { src: SDEEM_EMBROID, caption: '04 // Embroidered Abaya Detail', orient: 'square' },
          { src: SDEEM_LOOK, caption: '05 // Editorial Lookbook', orient: 'wide' }
        ]
      },
      {
        num: '03', name: 'TIKKA ARAB | تكة عرب', yr: '2026',
        desc: 'Bold Arabian grill & street-food restaurant identity built around a custom geometric Arabic wordmark, punchy crimson-and-gold palette, packaging system, custom food iconography stickers, delivery fleet wrap, illuminated signage, and embroidered staff uniforms.',
        colors: ['#E01414', '#ECC874', '#1A1A1A', '#F4EEE0'], type: 'Custom Arabic Lettering + Cairo',
        gallery: [
          { src: TIKKA_PACK, caption: '01 // Packaging Kit & Takeaway System', orient: 'wide' },
          { src: TIKKA_SIGN, caption: '02 // Illuminated Outdoor Lightbox Sign', orient: 'wide' },
          { src: TIKKA_SYSTEM, caption: '03 // Primary Wordmark & Food Iconography', orient: 'wide' },
          { src: TIKKA_CAR, caption: '04 // Branded Delivery Fleet Wrap', orient: 'wide' },
          { src: TIKKA_POLO, caption: '05 // Embroidered Staff Uniform Polo', orient: 'wide' }
        ]
      },
      {
        num: '04', name: 'RADIANCE JEWELLERY', yr: '2026', layout: 'rad5',
        desc: 'Minimal luxury rebranding concept for Radiance Jewellery by Hakoura (Est. 1938). Built around a concentric diamond mark used as the signature brand pattern, refined serif typography (The Night Watch) referencing the letter E from the original 1938 sign, deep burgundy packaging, boutique stationery, and a cohesive Instagram identity.',
        colors: ['#662838', '#915C6B', '#EFE9EB', '#FFFFFF'], type: 'The Night Watch',
        gallery: [
          { src: RAD_BOX, caption: '01 // Rigid Velvet Jewelry Box', orient: 'wide' },
          { src: RAD_BAG, caption: '02 // Burgundy Boutique Bag (Debossed)', orient: 'wide' },
          { src: RAD_INSTA, caption: '05 // Instagram Profile (Full View)', orient: 'tall' },
          { src: RAD_SYS, caption: '03 // Primary Lockup & Highlight Icons', orient: 'wide' },
          { src: RAD_STAT, caption: '04 // Foil Card & Care Stationery', orient: 'wide' }
        ]
      }
      ,
      {
        num: '05', name: 'WEBLIXITY', yr: '2026',
        desc: 'Digital agency & web experiences brand built to help businesses stand out online. Anchored on an organic geometric W mark, neon-lime & carbon charcoal palette, custom repeating pattern, Freedom typography, and bold physical touchpoints.',
        colors: ['#80FF72', '#171717', '#FFFFFF'], type: 'Freedom',
        gallery: [
          { src: WB_COVER, caption: '01 // Brand Hero & Identity Reveal', orient: 'wide' },
          { src: WB_OFFICE, caption: '02 // Conference Room Signage', orient: 'wide' },
          { src: WB_CARDS, caption: '03 // Business Cards & Envelope', orient: 'wide' },
          { src: WB_SYS, caption: '04 // Primary Mark & Highlight Icons', orient: 'wide' },
          { src: WB_MUG, caption: '05 // Neon Brand Merchandise', orient: 'wide' }
        ]
      },
      {
        num: '06', name: 'YALLA | يلا', yr: '2026',
        desc: 'Social events & AI trip-planning app identity tailored to personal tastes and real community discovery across Jordan. Built around a bold geometric Arabic mark, radiant sunset-to-ember palette, Tajawal typography, outdoor Petra campaign, and spatial poster mockups.',
        colors: ['#D3302B', '#F65D3D', '#FFC965', '#0B0B0C'], type: 'Tajawal (Regular / Bold / ExtraBold)',
        gallery: [
          { src: YALLA_BR_1, caption: '01 // App Icon Hero & Gradient', orient: 'wide' },
          { src: YALLA_BR_2, caption: '02 // Subway Tile Lightbox Campaign', orient: 'wide' },
          { src: YALLA_BR_3, caption: '03 // Studio Framed Poster', orient: 'wide' },
          { src: YALLA_BR_4, caption: '04 // Yalla AI Companion Hero', orient: 'wide' },
          { src: YALLA_BR_5, caption: '05 // Petra Outdoor Billboard', orient: 'wide' },
          { src: YALLA_BR_6, caption: '06 // Brand Merch & Event Kit', orient: 'wide' }
        ]
      }
      ,
      {
        num: '07', name: 'INWI AI', yr: '2026',
        desc: 'Human-centered AI builder identity (inwi.ai) crafted around fluid continuous-curve roundness, deep midnight violet, and electric lavender | turning natural prompts into full apps, schemas, and flows.',
        colors: ['#7B2EFF', '#1A0B36', '#CFC4F0', '#FFFFFF'],
        type: 'Arial Rounded MT Bold',
        gallery: [
          { src: INWI_HERO, caption: '01 // 3D Glass Ribbon Hero Visual', orient: 'wide' },
          { src: INWI_STAGE, caption: '02 // Keynote Launch Auditorium', orient: 'wide' },
          { src: INWI_BOARD, caption: '03 // Brand Identity & Color System', orient: 'contain' }
        ]
      }
    ];

    const DESIGN_POSTERS = [
      { tag: '01 // DIGITAL COLLAGE', title: 'STARRY EYE | VAN GOGH', spec: 'Editorial Art Poster • Designed by Nader', img: POSTER_1_STARRY, dark: true },
      { tag: '02 // ARABIC TYPOGRAPHY', title: "DON'T OVERTHINK IT", spec: 'Concept Poster • Don\'t Overthink It', img: POSTER_2_ORBIT, dark: true },
      { tag: '03 // ATMOSPHERIC ART', title: 'WHO YOU\'RE', spec: 'Narrative Poster • Does He Still Know Who You\'re', img: POSTER_3_WHO, dark: true }
    ];

    const DESIGN_SOCIAL = [
      {
        id: 'car_nisaq', type: 'NISAQ | نِساق // 4 ARABIC CAMPAIGN POSTS',
        slides: [
          { num: '01 / 04', title: 'نصنع اللحظات', sub: 'هوية العلامة وتصميم الفعاليات • Carbon & Lime', img: NISAQ_POST_1, dark: true },
          { num: '02 / 04', title: 'حضور يفرض نفسه', sub: 'نظام الهوية البصرية • Yellow Green Grid', img: NISAQ_POST_2, dark: false },
          { num: '03 / 04', title: 'إصدار التغليف الخاص', sub: 'تجربة كبار الشخصيات • Print & Foil Direction', img: NISAQ_POST_3, dark: true },
          { num: '04 / 04', title: 'حضور استثنائي بالمعارض', sub: 'تصميم مساحات // 2026 • Exhibition Booth', img: NISAQ_POST_4, dark: true }
        ]
      },
      {
        id: 'car_pm', type: 'POCKET MOUSE // CAMPAIGN 4:5',
        slides: [
          { num: '01 / 03', title: 'TRACKPAD.', sub: 'Your Phone. Your Control.', img: PM_SOC_1, dark: true },
          { num: '02 / 03', title: '02 / WIRELESS.', sub: 'Pocket Mouse Windows Companion', img: PM_SOC_2, dark: true },
          { num: '03 / 03', title: 'POCKETMOUSE.APP', sub: 'Instagram Grid & Brand Presence', img: PM_SOC_3, dark: true }
        ]
      }
      ,
      {
        id: 'car_radiance', type: 'RADIANCE // 9-POST FEED CAMPAIGN',
        slides: [
          { num: '01 / 09', title: 'RADIATE YOUR LEGACY', sub: 'Editorial Campaign | Burgundy', img: RAD_POST_1, dark: true },
          { num: '02 / 09', title: 'RADIANCE BY HAKOURA', sub: 'Signature Wordmark Feature', img: RAD_POST_2, dark: true },
          { num: '03 / 09', title: 'UNIQUENESS CRAFTED TO LAST', sub: 'Statement Hand Jewelry', img: RAD_POST_3, dark: true },
          { num: '04 / 09', title: 'STERLING PAVÉ RINGS', sub: 'Macro Stone Detail', img: RAD_POST_4, dark: true },
          { num: '05 / 09', title: 'HERITAGE SINCE 1938', sub: 'Original Ghattas & Hakoura Sign', img: RAD_POST_5, dark: true },
          { num: '06 / 09', title: 'EMERALD & GOLD STACK', sub: 'Curated Handwear Look', img: RAD_POST_6, dark: true },
          { num: '07 / 09', title: 'PEARL KNOT EARRINGS', sub: 'Sculptural Pearl Drop', img: RAD_POST_7, dark: true },
          { num: '08 / 09', title: 'LAYERED CHAIN EDIT', sub: 'Minimal Pearl Backdrop', img: RAD_POST_8, dark: true },
          { num: '09 / 09', title: 'MEDALLION NECKLACE', sub: 'Dual-Chain Gold Statement', img: RAD_POST_9, dark: true }
        ]
      }
      ,
      {
        id: 'car_weblixity', type: 'WEBLIXITY // 8-POST FEED CAMPAIGN',
        slides: [
          { num: '01 / 08', title: 'WEBLIXITY LAUNCH', sub: 'Brand Wordmark & Laptop Hero', img: WB_POST_1, dark: true },
          { num: '02 / 08', title: 'موقعك هو منصتك للعالم', sub: 'Arabic Brand Statement', img: WB_POST_2, dark: true },
          { num: '03 / 08', title: 'التميّز يبدأ من موقع يشبهك', sub: 'Editorial Web Messaging', img: WB_POST_3, dark: true },
          { num: '04 / 08', title: 'TOP ONE STORE', sub: 'E-Commerce Website Showcase', img: WB_POST_4, dark: true },
          { num: '05 / 08', title: 'SHAWARMA 7 WEB', sub: 'Desktop + Mobile Showcase', img: WB_POST_5, dark: true },
          { num: '06 / 08', title: 'YALLA LAUNCH PAGE', sub: 'Mobile Pre-Launch Concept', img: WB_POST_6, dark: true },
          { num: '07 / 08', title: 'RAMADAN KAREEM', sub: 'Seasonal Brand Greeting', img: WB_POST_7, dark: true },
          { num: '08 / 08', title: 'EID MUBARAK', sub: 'Seasonal Neon Dome Visual', img: WB_POST_8, dark: true }
        ]
      }
    ];

    function buildRealLogoGeometry(stageEl) {
      if (!stageEl) return;
      const imgEl = stageEl.querySelector('.loupe-mark-img');
      if (!imgEl) return;
      const draw = () => {
        stageEl.querySelectorAll('.loupe-geo-layer').forEach(n => n.remove());
        const sr = stageEl.getBoundingClientRect();
        const ir = imgEl.getBoundingClientRect();
        if (!sr.width || !sr.height || !ir.width || !ir.height) return;
        const W = sr.width, H = sr.height;
        const x = ir.left - sr.left, y = ir.top - sr.top;
        const w = ir.width, h = ir.height;
        const cx = x + w / 2, cy = y + h / 2;
        const rad = Math.hypot(w, h) * 0.5;
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        g.setAttribute('viewBox', `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`);
        g.setAttribute('class', 'loupe-geo-layer');
        g.innerHTML = `
          <line x1="0" y1="${cy.toFixed(1)}" x2="${W.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="currentColor" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="3 3"/>
          <line x1="${cx.toFixed(1)}" y1="0" x2="${cx.toFixed(1)}" y2="${H.toFixed(1)}" stroke="currentColor" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="3 3"/>
          <line x1="${(x+w/3).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x+w/3).toFixed(1)}" y2="${(y+h).toFixed(1)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>
          <line x1="${(x+2*w/3).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x+2*w/3).toFixed(1)}" y2="${(y+h).toFixed(1)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>
          <line x1="${x.toFixed(1)}" y1="${(y+h/3).toFixed(1)}" x2="${(x+w).toFixed(1)}" y2="${(y+h/3).toFixed(1)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>
          <line x1="${x.toFixed(1)}" y1="${(y+2*h/3).toFixed(1)}" x2="${(x+w).toFixed(1)}" y2="${(y+2*h/3).toFixed(1)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="none" stroke="currentColor" stroke-opacity="0.62" stroke-width="1"/>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" fill="none" stroke="currentColor" stroke-opacity="0.30" stroke-width="1" stroke-dasharray="2 3"/>
          ${[[x,y],[x+w,y],[x,y+h],[x+w,y+h],[cx,y],[cx,y+h],[x,cy],[x+w,cy],[cx,cy]].map(([ax,ay]) =>
            `<rect x="${(ax-2.5).toFixed(1)}" y="${(ay-2.5).toFixed(1)}" width="5" height="5" fill="currentColor" fill-opacity="0.92"/>`
          ).join('')}`;
        stageEl.appendChild(g);
      };
      if (imgEl.complete && imgEl.naturalWidth) requestAnimationFrame(draw);
      else imgEl.addEventListener('load', () => requestAnimationFrame(draw), { once: true });
    }
