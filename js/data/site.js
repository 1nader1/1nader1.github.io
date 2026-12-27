const DEFAULT_DATA = {
      design: {
        kicker: "GRAPHIC DESIGNER • 8 YEARS CRAFT",
        lines: ["SHAPING", "VISUAL", "IDENTITIES"],
        bio: "8 years crafting brand identities, distinctive logos, editorial posters, social campaigns, packaging, and intuitive digital interfaces.",
        exp: [
          { val: "08 YRS", key: "Experience", desc: "Brand & Visual Direction" },
          { val: "20+", key: "Projects", desc: "Custom RTL & Commercial" },
          { val: "UI / UX", key: "Digital Craft", desc: "Web, Mobile & RTL Systems" }
        ],
        filters: [
          { key: 'all', word: 'ALL', label: 'All Works' },
          { key: 'identity', word: 'BRANDING', label: 'Identity & Systems' },
          { key: 'logos', word: 'LOGOS', label: 'Marks & Monograms' },
          { key: 'posters', word: 'POSTERS', label: 'Print & Editorial' },
          { key: 'social', word: 'SOCIAL MEDIA', label: 'Posts & Campaigns' },
          { key: 'ui', word: 'UI / UX', label: 'Digital Experiences' }
        ],
        projects: [],
        partners: [
          { name: 'NISAQ | نِساق', yr: '2026', person: 'Event & Marketing Team', quote: '“From the interlocking Arabic monogram to stage backdrops and VIP boxes, every touchpoint felt cohesive, bold, and ready for scale.”' },
          { name: 'SADIM | سديم', yr: '2026', person: 'Brand Founder', quote: '“Nader captured the elegance of our abaya house with a refined split-star mark, warm heritage palette, and luxury packaging direction.”' },
          { name: 'TIKKA ARAB | تكة عرب', yr: '2026', person: 'Operations & Brand Team', quote: '“Sharp Arabic typography, unmistakable storefront presence, and packaging that turns every order into a memorable brand moment.”' }
        ]
      },
      eng: {
        kicker: "SOFTWARE ENGINEER • FULL-STACK DEVELOPER",
        lines: ["BUILDING", "SCALABLE", "SYSTEMS"],
        bio: "Computer Science graduate engineering Clean Architecture .NET & Angular platforms, real-time apps, and AI workflows.",
        exp: [
          { val: "CS ’26", key: "JUST B.Sc.", desc: "Computer Science" },
          { val: "WEB", key: "Full-Stack", desc: "Angular, .NET & SQL" },
          { val: "MOBILE", key: "Cross-Platform", desc: "Kotlin, WinUI 3 & Flutter" }
        ],
        filters: [
          { key: 'all', word: 'ALL', label: 'All Engineering' },
          { key: 'fullstack', word: 'FULL-STACK', label: 'UI + API + DB' },
          { key: 'frontend', word: 'FRONT-END', label: 'Angular, GSAP & 3D' },
          { key: 'mobile', word: 'MOBILE APP', label: 'Kotlin & Flutter' },
          { key: 'uiux', word: 'UI / UX', label: 'Systems & Screens' }
        ],
        projects: [],
        partners: [
          { name: 'ADSTRA', yr: '2026', person: 'Khaled Bdair — Team Lead', quote: '“Nader consistently showed the ability to understand new concepts quickly and apply them effectively... I highly recommend him for any opportunity related to software development and information technology.”' },
          { name: 'DIMENSIONS', yr: '2024', person: 'Mustafa Dabaibeh — CEO (May–Aug 2024)', quote: '“Nader’s ability to learn and grow was found to be exceptional. He has shown strong analytic skills, problem-solving abilities, and dedication towards his work throughout.”' },
          { name: 'POCKET MOUSE', yr: '2025', person: 'Beta Testers & JUST', quote: '“Zero-friction mDNS pairing and responsive trackpad latency - feels like native hardware.”' }
        ]
      }
    };

    const STORAGE_KEY = 'nader_portfolio_final_v1';
    let data = JSON.parse(JSON.stringify(DEFAULT_DATA));
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.design && parsed.eng) data = parsed;
      }
    } catch (e) {}
    function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {} }

    let currentMode = 'gateway'; // 'gateway' | 'design' | 'eng'
    let gwWorld = 'eng';
    let activeFilter = null; // null = none clicked yet (All is NOT permanently open!)
    let cardStates = [];

    const root = document.getElementById('app-scroll-root');

    function clamp01(v) { return Math.max(0, Math.min(1, v)); }
    function smoothstep(e0, e1, x) { const t = clamp01((x - e0)/(e1 - e0)); return t*t*(3-2*t); }
