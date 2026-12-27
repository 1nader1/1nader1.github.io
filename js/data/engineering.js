const ENG_UI_SCREENS = [
      { tag: '01 // DASHBOARD', title: 'POCKET MOUSE DASHBOARD', sub: 'Wi-Fi binary WebSocket server status & trusted-device controls.', img: PM_DSK_1 },
      { tag: '02 // DEVICES', title: 'CONNECTED DEVICES', sub: 'Trusted paired phones & instant revoke controls.', img: PM_DSK_2 },
      { tag: '03 // SETTINGS', title: 'TRANSPORT SETTINGS', sub: 'Local discovery, listening port & Windows tray behavior.', img: PM_DSK_3 }
    ];
    const ENG_BE_DATA = {
      auth: '{\n  "endpoint": "POST /api/auth/jwt",\n  "status": "200 OK (11ms)",\n  "role": "EngineeringAdmin",\n  "token": "eyJhbGciOiJIUzI1NiIs..."\n}',
      query: '{\n  "endpoint": "GET /api/abp/tenants",\n  "status": "200 OK (9ms)",\n  "isolation": "Strict Multi-Tenant",\n  "modules": ["Identity", "Audit"]\n}'
    };
    const ENG_MOB_SCREENS = [
      { tag: '01 // TRACKPAD', img: PM_MOB_1 },
      { tag: '02 // NAVIGATION', img: PM_MOB_2 },
      { tag: '03 // PLAYBACK', img: PM_MOB_3 },
      { tag: '04 // KEYBOARD', img: PM_MOB_4 },
      { tag: '05 // VOLUME', img: PM_MOB_5 },
      { tag: '06 // SENSITIVITY', img: PM_MOB_6 },
      { tag: '07 // SETTINGS', img: PM_MOB_7 }
    ];

    function setEngFs(mode) {
      const bUi = document.getElementById('efs-ui'), bArch = document.getElementById('efs-arch'), box = document.getElementById('efs-box');
      if (!box) return;
      if (bUi) bUi.classList.toggle('active', mode === 'ui');
      if (bArch) bArch.classList.toggle('active', mode === 'arch');
      box.innerHTML = mode === 'ui'
        ? `<span class="font-mono" style="font-size:10px;opacity:0.6;">16:10 FULL-STACK UI PREVIEW</span><div class="font-display" style="font-size:26px;font-weight:800;">ADSTRA HR DASHBOARD</div><span class="font-mono" style="font-size:11px;opacity:0.7;">Bilingual EN/AR Pipeline &amp; AI Scoring</span>`
        : `<span class="font-mono" style="font-size:10px;opacity:0.6;">SYSTEM LAYERS</span><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:11px;" class="font-mono"><div style="padding:12px;border:1px solid rgba(255,255,255,0.2);border-radius:10px;">Angular 18</div><div style="padding:12px;border:1px solid rgba(255,255,255,0.2);border-radius:10px;">.NET 8 API</div><div style="padding:12px;border:1px solid rgba(255,255,255,0.2);border-radius:10px;">MySQL DB</div></div><span class="font-mono" style="font-size:11px;opacity:0.7;">Clean Architecture + JWT</span>`;
    }
    function setEngBe(btn, k) {
      btn.parentElement.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const el = document.getElementById('ebe-json');
      if (el) el.textContent = ENG_BE_DATA[k];
    }
    function setEngMob(btn, i) {
      btn.parentElement.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const m = ENG_MOB_SCREENS[i];
      const el = document.getElementById('emob-box');
      if (el) {
        if (m.img) {
          el.classList.add('has-img');
          el.innerHTML = `<img class="device-frame-img" src="${m.img}" alt="${m.tag}" />`;
          fitFrameToImage(el, el.querySelector('img'), 'mobile');
        } else {
          el.classList.remove('has-img');
          el.style.aspectRatio = '9 / 19';
          el.innerHTML = `<span class="font-mono" style="font-size:9px;opacity:0.6;">9:19 // ${m.tag}</span><div><div class="font-display" style="font-size:20px;font-weight:800;">${m.title}</div><p style="font-size:11px;opacity:0.75;margin:8px 0 0;">${m.sub}</p></div><div style="padding:10px;border-radius:9999px;background:#FFF;color:#070707;text-align:center;font-size:10px;font-weight:800;">LIVE • 12ms</div>`;
        }
      }
    }
    
    const ENG_UI_PROJECTS = [
      {
        num: '01',
        title: 'PALPET',
        sub: 'PET CARE & ADOPTION APP • 8 CURATED SCREENS',
        monoBadgeText: 'P',
        problem: 'Pet owners and rescuers in Jordan lacked one unified mobile app connecting adoption, lost-and-found alerts, vet clinics, and boarding bookings.',
        solution: 'Designed an end-to-end 38-screen warm cream & golden-amber mobile experience, curated here to the 8 core hero flows from onboarding to booking and profiles.',
        stack: ['Mobile UI/UX', 'Design System', 'Booking Flow', 'Lost & Found', 'Curated 8/38'],
        screens: [
          { tag: '01 // ONBOARDING', title: "Adopt, don't shop", img: PALPET_UI_1, fit: 'contain', isPhone: true },
          { tag: '02 // HOME', title: 'Home Hub & Quick Actions', img: PALPET_UI_2, fit: 'contain', isPhone: true },
          { tag: '03 // ADOPT GRID', title: 'Browse & Filter Pets', img: PALPET_UI_3, fit: 'contain', isPhone: true },
          { tag: '04 // PET DETAIL', title: 'Mix • Profile & Actions', img: PALPET_UI_4, fit: 'contain', isPhone: true },
          { tag: '05 // LOST & FOUND', title: 'Nearby Lost Alerts', img: PALPET_UI_5, fit: 'contain', isPhone: true },
          { tag: '06 // VET CLINICS', title: 'Clinics & Open Status', img: PALPET_UI_6, fit: 'contain', isPhone: true },
          { tag: '07 // BOOKING', title: 'Book a Stay Form', img: PALPET_UI_7, fit: 'contain', isPhone: true },
          { tag: '08 // PROFILE', title: 'User Profile & Stats', img: PALPET_UI_8, fit: 'contain', isPhone: true }
        ]
      },
      {
        num: '02',
        title: 'YALLA | يلا',
        sub: 'ARABIC SOCIAL & EVENTS APP • 9 MOBILE SCREENS',
        logo: LOGO_YALLA,
        problem: 'Local event discovery and social planning lacked a cohesive dark-mode Arabic RTL experience combining feeds, friends, rewards, and an AI planner.',
        solution: 'Engineered 9 modular RTL screens using Tajawal typography, high-contrast orange/red accents, and predictable bottom-nav & card patterns.',
        stack: ['RTL Architecture', 'Mobile UI', 'Tajawal Type', 'AI Planner Flow', 'Design Tokens'],
        screens: [
          { tag: '01 // WELCOME', title: 'Onboarding Welcome', img: YALLA_UI_1, fit: 'contain', isPhone: true },
          { tag: '02 // SIGN IN', title: 'Authentication', img: YALLA_UI_2, fit: 'contain', isPhone: true },
          { tag: '03 // EVENTS', title: 'Events Feed', img: YALLA_UI_3, fit: 'contain', isPhone: true },
          { tag: '04 // FRIENDS', title: 'Friends & Stories', img: YALLA_UI_4, fit: 'contain', isPhone: true },
          { tag: '05 // DISCOVER', title: 'Discover Grid', img: YALLA_UI_5, fit: 'contain', isPhone: true },
          { tag: '06 // AI PLANNER', title: 'Smart AI Planner', img: YALLA_UI_6, fit: 'contain', isPhone: true },
          { tag: '07 // REWARDS', title: 'Points Store', img: YALLA_UI_7, fit: 'contain', isPhone: true },
          { tag: '08 // MESSAGES', title: 'Chats & DMs', img: YALLA_UI_8, fit: 'contain', isPhone: true },
          { tag: '09 // PROFILE', title: 'User Profile', img: YALLA_UI_9, fit: 'contain', isPhone: true }
        ]
      },
      {
        num: '03',
        title: 'POCKET MOUSE | DUAL ECOSYSTEM',
        sub: 'CROSS-PLATFORM REMOTE CONTROL • DESKTOP + MOBILE',
        logo: PM_ICON,
        problem: 'Needed unified UX flows, dark dot-matrix tokens, and low-latency state sync shared between a Windows tray server and an Android controller.',
        solution: 'Architected paired Desktop Dashboard + Mobile Trackpad/Keyboard/Media interfaces with consistent spacing, status badges, and transport settings.',
        stack: ['Kotlin', 'Jetpack Compose', '.NET 8 / WinUI 3', 'AES-256-GCM WS', 'SAS 6-Digit'],
        groups: [
          { key: 'DESKTOP', label: 'WINDOWS COMPANION (3)', start: 0, count: 3 },
          { key: 'MOBILE', label: 'ANDROID CONTROLLER (7)', start: 3, count: 7 }
        ],
        screens: [
          { tag: 'D01 // DASHBOARD', title: 'Server Dashboard', img: PM_DSK_1, fit: 'cover', group: 'DESKTOP' },
          { tag: 'D02 // DEVICES', title: 'Connected Devices', img: PM_DSK_2, fit: 'cover', group: 'DESKTOP' },
          { tag: 'D03 // SETTINGS', title: 'Transport Settings', img: PM_DSK_3, fit: 'cover', group: 'DESKTOP' },
          { tag: 'M01 // TRACKPAD', title: 'Trackpad Surface', img: PM_MOB_1, fit: 'contain', group: 'MOBILE', isPhone: true },
          { tag: 'M02 // NAV', title: 'Navigation Pad', img: PM_MOB_2, fit: 'contain', group: 'MOBILE', isPhone: true },
          { tag: 'M03 // PLAYBACK', title: 'Media Playback', img: PM_MOB_3, fit: 'contain', group: 'MOBILE', isPhone: true },
          { tag: 'M04 // KEYBOARD', title: 'Wireless Keyboard', img: PM_MOB_4, fit: 'contain', group: 'MOBILE', isPhone: true },
          { tag: 'M05 // VOLUME', title: 'Volume Dial', img: PM_MOB_5, fit: 'contain', group: 'MOBILE', isPhone: true },
          { tag: 'M06 // SENSITIVITY', title: 'Cursor Sensitivity', img: PM_MOB_6, fit: 'contain', group: 'MOBILE', isPhone: true },
          { tag: 'M07 // SETTINGS', title: 'Client Settings', img: PM_MOB_7, fit: 'contain', group: 'MOBILE', isPhone: true }
        ]
      },
      {
        num: '04',
        title: 'GEOPOLY | جيوبولي',
        sub: 'RTL GEOGRAPHY GAME UI • 8 MOBILE SCREENS',
        monoBadgeText: 'GP',
        problem: 'Interactive geography trivia games need instant touch clarity and bold visual hierarchy across map pinning, flag quizzes, and atlas browsing in Arabic.',
        solution: 'Built a Neo-Brutalist RTL component system with thick borders, tactile state feedback, 196-country atlas cards, store, and badge progression.',
        stack: ['Game UI/UX', 'RTL Arabic', 'Neo-Brutalist System', 'Interactive Maps', 'Mobile First'],
        screens: [
          { tag: '01 // HOME', title: 'Modes Home', img: GEO_UI_1, fit: 'contain', isPhone: true },
          { tag: '02 // PIN COUNTRY', title: 'Map Pin Mode', img: GEO_UI_2, fit: 'contain', isPhone: true },
          { tag: '03 // CONNECT', title: 'Path Connect', img: GEO_UI_3, fit: 'contain', isPhone: true },
          { tag: '04 // SHAPE', title: 'Outline Quiz', img: GEO_UI_4, fit: 'contain', isPhone: true },
          { tag: '05 // FLAG', title: 'Flag Quiz', img: GEO_UI_5, fit: 'contain', isPhone: true },
          { tag: '06 // ATLAS', title: '196-Country Atlas', img: GEO_UI_6, fit: 'contain', isPhone: true },
          { tag: '07 // SHOP', title: 'Store & Profile', img: GEO_UI_7, fit: 'contain', isPhone: true },
          { tag: '08 // BADGES', title: 'Challenges & Badges', img: GEO_UI_8, fit: 'contain', isPhone: true }
        ]
      },
      {
        num: '05',
        title: 'INWI | AI BUILDER',
        sub: 'AI APP BUILDER • CHATBOT + LANDING PAGE',
        logo: LOGO_1212,
        problem: 'Needed a unified AI workspace where non-technical users prompt ideas and inspect generated previews, DB schemas, process flows, and live UI in one thread.',
        solution: 'Designed an interactive multi-tab canvas (Preview / Schema / Flow / UI) alongside a high-conversion marketing landing page with clear tier pricing.',
        stack: ['Design System', 'Prompt UX', 'Schema Viewer', 'Flow Canvas', 'Responsive Web'],
        groups: [
          { key: 'ACTUAL CHATBOT', label: 'CHATBOT // APP SCREENS (9)', start: 0, count: 9 },
          { key: 'LANDING PAGE', label: 'LANDING PAGE // SITE (4)', start: 9, count: 4 }
        ],
        screens: [
          { tag: "01 // BUILD", title: "Let's Build Prompt Canvas", img: INWI_UI_1, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: '02 // PREVIEW', title: 'Dashboard Project Preview', img: INWI_UI_2, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: '03 // SCHEMA', title: 'Database Schema Diagram', img: INWI_UI_3, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: '04 // FLOW', title: 'Process Flow Diagram', img: INWI_UI_4, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: '05 // UI CANVAS', title: 'Live UI Canvas', img: INWI_UI_5, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: '06 // FULL PREVIEW', title: 'Expanded Project Preview', img: INWI_UI_6, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: '07 // FULL SCHEMA', title: 'Expanded Schema Diagram', img: INWI_UI_7, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: '08 // FULL FLOW', title: 'Expanded Process Flow', img: INWI_UI_8, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: '09 // FULL UI', title: 'Expanded Live UI Canvas', img: INWI_UI_9, fit: 'cover', group: 'ACTUAL CHATBOT' },
          { tag: 'LP 01 // HERO', title: 'Describe It • Watch It Build', img: INWI_LP_1, fit: 'contain', group: 'LANDING PAGE' },
          { tag: 'LP 02 // PLATFORM', title: 'Think • Prompt • Generate', img: INWI_LP_2, fit: 'contain', group: 'LANDING PAGE' },
          { tag: 'LP 03 // OUTCOMES', title: 'Tabbed Outcomes Showcase', img: INWI_LP_3, fit: 'contain', group: 'LANDING PAGE' },
          { tag: 'LP 04 // PRICING', title: 'Plans & Footer (Free / Pro / Max)', img: INWI_LP_4, fit: 'contain', group: 'LANDING PAGE' }
        ]
      },
      {
        num: '06',
        title: 'CLARITY HR | AI HR PLATFORM',
        logo: CLARITY_ICON,
        noMono: true,
        sub: 'Glassmorphic bilingual AR/EN HR management & local AI résumé screening UI (11 desktop screens).',
        problem: 'HR teams need a calm, high-clarity bilingual interface for payroll analytics, employee CRUD, role governance, and AI applicant reviews.',
        solution: 'Designed a frosted glassmorphic RTL-first workspace in Arabic/English with ApexCharts visualizations, Owner-protected admin controls, and dedicated PDF résumé analysis flows.',
        stack: ['Angular 21', 'RTL / LTR Glass UI', 'ApexCharts', 'ngx-translate 17', 'ngx-toastr', 'Ollama UI Flow'],
        screens: [
          { tag: '01 // LOGIN', title: 'Sign In | القيادة بوضوح', img: CLARITY_UI_1, fit: 'cover' },
          { tag: '02 // EMPLOYEES', title: 'Employee Directory & Pagination', img: CLARITY_UI_2, fit: 'cover' },
          { tag: '03 // ADD FORM', title: 'Department-Aware Add Employee', img: CLARITY_UI_3, fit: 'cover' },
          { tag: '04 // DASHBOARD', title: 'Payroll KPIs & ApexCharts', img: CLARITY_UI_4, fit: 'cover' },
          { tag: '05 // CSV EXPORT', title: 'Filtered Report Modal (UTF-8 BOM)', img: CLARITY_UI_5, fit: 'cover' },
          { tag: '06 // AI DROPZONE', title: 'PDF Résumé Upload Zone', img: CLARITY_UI_6, fit: 'cover' },
          { tag: '07 // AI THINKING', title: 'Local LLM Analysis State', img: CLARITY_UI_7, fit: 'cover' },
          { tag: '08 // CANDIDATES', title: 'Ranked Candidates Board', img: CLARITY_UI_8, fit: 'cover' },
          { tag: '09 // AI MODAL', title: 'Full AI Recommendation Report', img: CLARITY_UI_9, fit: 'cover' },
          { tag: '10 // USER ADMIN', title: 'Roles, Freeze & Owner Protection', img: CLARITY_UI_10, fit: 'cover' },
          { tag: '11 // PROFILE', title: 'Account Dropdown & Logout', img: CLARITY_UI_11, fit: 'cover' }
        ]
      }
    ];

    function defaultEngUiIndex(p) {
      if (!p || !p.screens) return 0;
      const phoneIdx = p.screens.findIndex(s => s && s.isPhone);
      return phoneIdx >= 0 ? phoneIdx : 0;
    }
    function setEngUiProj(pIdx, sIdx) {
      const p = ENG_UI_PROJECTS[pIdx];
      const s = p.screens[sIdx];
      const box = document.getElementById(`eui-box-${pIdx}`);
      const splitEl = document.getElementById(`eui-card-split-${pIdx}`);
      const badge = document.getElementById(`eui-grp-${pIdx}`);
      if (splitEl) {
        splitEl.querySelectorAll('.eng-mini-chip').forEach((b) => {
          b.classList.toggle('active', Number(b.getAttribute('data-si')) === sIdx);
        });
      }
      if (badge && s && s.group) {
        const g = p.groups ? p.groups.find(x => x.key === s.group) : null;
        const pos = g ? (sIdx - g.start + 1) : (sIdx + 1);
        const tot = g ? g.count : p.screens.length;
        badge.textContent = `${s.group} • ${String(pos).padStart(2,'0')} / ${String(tot).padStart(2,'0')}`;
      }
      if (box && s) {
        box.removeAttribute('style');
        box.style.cursor = 'zoom-in';
        if (s.isPhone) {
          box.innerHTML = `<div class="ui-b-phone"><img src="${s.img}" alt="${s.title}" style="height:100%;max-height:328px;width:auto;max-width:100%;object-fit:contain;border-radius:18px;display:block;border:3px solid #24242b;" /></div>`;
        } else {
          box.innerHTML = `<img class="ui-b-desk-img" src="${s.img}" alt="${s.title}" />`;
        }
      }
    }

    function setEngUi(btn, i) {
      btn.parentElement.querySelectorAll('.eng-mini-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const s = ENG_UI_SCREENS[i];
      const el = document.getElementById('eui-box');
      if (el) {
        if (s.img) {
          el.classList.add('has-img');
          el.innerHTML = `<img class="device-frame-img" src="${s.img}" alt="${s.title}" />`;
          fitFrameToImage(el, el.querySelector('img'), 'desktop');
        } else {
          el.classList.remove('has-img');
          el.style.aspectRatio = '16 / 9';
          el.innerHTML = `<span class="font-mono" style="font-size:10px;opacity:0.6;">UI/UX SCREEN // ${s.tag}</span><div class="font-display" style="font-size:22px;font-weight:800;">${s.title}</div><span class="font-mono" style="font-size:11px;opacity:0.74;">${s.sub}</span>`;
        }
      }
    }

    const TECH_PROJECTS = {
      clarity: {
        id: 'clarity',
        repoUrl: 'https://github.com/1nader1/CLARITY-HR-System',
        num: '01',
        catKey: 'fullstack',
        badgeType: 'img',
        badgeImg: CLARITY_ICON,
        badgeText: 'CL',
        title: 'CLARITY HR SYSTEM',
        eyebrow: 'FULL-STACK HR + LOCAL AI • ANGULAR 21 ↔ ASP.NET CORE 8 ↔ MYSQL',
        metrics: [
          { k: 'Stack', v: 'Angular 21 + .NET 8' },
          { k: 'Auth & RBAC', v: 'JWT HS256 + 3 Roles' },
          { k: 'Local AI', v: 'Ollama gemma:2b' },
          { k: 'Migrations', v: '5 EF Core + MySQL' }
        ],
        overview: {
          problem: 'Small organizations need a bilingual (Arabic RTL / English LTR) HR portal that enforces strict role-based security, supports instant account deactivation despite stateless JWTs, and screens applicant PDF résumés without sending personal CVs to third-party cloud APIs.',
          solution: 'Engineered a three-tier full-stack platform separating an Angular 21 standalone SPA from an ASP.NET Core 8 Web API and MySQL (HrSystemDb). Added a global MVC action filter for immediate account-freezing enforcement, BCrypt password hashing, ApexCharts payroll analytics, Excel-ready UTF-8 BOM CSV exports, and a privacy-preserving local Ollama (gemma:2b) résumé analyser behind a pluggable IAiService interface.',
          highlights: [
            'Instant JWT revocation via global CheckUserActiveFilter checking IsActive on every authenticated request.',
            'Three-level RBAC (Owner / Manager / User): single protected Owner account cannot be frozen, deleted, or demoted by any API call (including bulk actions).',
            'Privacy-first PDF pipeline: UglyToad.PdfPig extracts text in pure .NET → Ollama gemma:2b returns strict JSON (MatchScore 0–100 + Arabic feedback).',
            '5 versioned EF Core 8 code-first migrations documenting evolution from SQL Server LocalDB to MySQL, roles, AI screening, and account freezing.'
          ],
          stack: ['Angular 21', 'ASP.NET Core 8', 'EF Core 8', 'MySQL (Pomelo)', 'JWT (HS256)', 'BCrypt.Net-Next', 'Ollama (gemma:2b)', 'UglyToad.PdfPig', 'ApexCharts', 'ngx-translate 17', 'ngx-toastr', 'Formspree']
        },
        archTitle: 'Click any node to inspect its real module & security contract',
        archNodes: [
          { id: 'cl-n1', x: 14, y: 70, w: 136, h: 66, title: 'Angular 21 SPA', sub: 'STANDALONE + RTL', role: 'Frontend (src/app)', desc: 'Standalone Angular 21 components using @if/@for control flow, runtime AR/EN switching (ngx-translate 17), ApexCharts payroll dashboard, and RxJS BehaviorSubject auth state.', protocol: 'HTTP + authInterceptor', edgeCase: 'Interceptor attaches Bearer token to all calls except /api/Auth/* and forces logout on 401.' },
          { id: 'cl-n2', x: 170, y: 70, w: 136, h: 66, title: 'Auth & Filter', sub: 'JWT + RBAC GUARD', role: 'CheckUserActiveFilter', desc: 'Validates HS256 JWT signature/issuer/audience/lifetime, enforces [Authorize(Roles)], and re-checks IsActive in MySQL globally on every authenticated request.', protocol: 'Global MVC Filter', edgeCase: 'Frozen or deleted users are rejected immediately with 401 instead of waiting for 24h token expiry.' },
          { id: 'cl-n3', x: 326, y: 70, w: 136, h: 66, title: 'API Controllers', sub: 'CRUD + REPOSITORY', role: 'Backend/Controllers', desc: 'Auth, Employees (via IEmployeeRepository), Users (bulk freeze/activate/delete with Owner guard), and Resume endpoints with Swagger docs.', protocol: 'REST / JSON', edgeCase: 'Public /register hard-codes Role="User" to prevent mass-assignment privilege escalation.' },
          { id: 'cl-n4', x: 482, y: 20, w: 142, h: 64, title: 'AI Pipeline', sub: 'PDFPIG + OLLAMA', role: 'IPdfService / IAiService', desc: 'Concatenates PDF pages via UglyToad.PdfPig and prompts local Ollama (gemma:2b, format:"json") for structured Candidate extraction & Arabic feedback.', protocol: 'HTTP :11434 (Local)', edgeCase: 'Pluggable IAiService lets LocalAiService swap cleanly with GeminiService via one DI line.' },
          { id: 'cl-n5', x: 482, y: 122, w: 142, h: 64, title: 'MySQL DB', sub: 'EF CORE 8 (5 MIGR)', role: 'HrSystemDb', desc: 'Persists Users, Employees, and Candidates with Pomelo MySQL provider and code-first migrations evolved from SQL Server LocalDB.', protocol: 'EF Core Code-First', edgeCase: 'Case-insensitive email uniqueness enforced on both client list and server repository.' }
        ],
        archEdges: ['M150 103 L170 103', 'M306 103 L326 103', 'M462 103 L472 103 L472 52 L482 52', 'M462 103 L472 103 L472 154 L482 154'],
        dataLabel: 'EF Core Migrations & REST API',
        dataTabLabel: 'Data Model & API',
        tableTitle: 'Core Schema & Key Endpoints',
        tableCol2: 'Access / Role',
        dataCode: `// MySQL Entities (HrSystemDb)
Users      : Id, Name, Email, Password(BCrypt), Role, IsActive
Employees  : Id, Name, Position, Email, Salary, Department, Role
Candidates : Id, FullName, Email, AppliedPosition, MatchScore, AiFeedback, AppliedDate

// EF Core 8 Migration Timeline (May–June 2026)
2026-05-24 InitMySqlDb         // Migrated from SQL Server LocalDB
2026-06-03 AddEmployeeRole     // Role column on Employees
2026-06-03 AddRoleToUser       // Role column on Users
2026-06-10 AddCandidatesTable  // AI résumé screening records
2026-06-14 AddIsActiveToUsers  // Instant account freezing flag`,
        dataRows: [
          { op: 'POST /Auth/register & /login', dir: 'Anonymous', note: 'BCrypt hash, generic failure msg, 24h HS256 JWT' },
          { op: 'GET /Employees (CRUD)', dir: 'All / Mgr / Owner', note: 'IEmployeeRepository, duplicate-email guard' },
          { op: 'PUT /Users/toggle-status/{id}', dir: 'Manager, Owner', note: 'Immediate freeze/unfreeze (Owner protected)' },
          { op: 'POST /Users/bulk-action', dir: 'Manager, Owner', note: 'Bulk freeze/activate/delete; rejects if Owner included' },
          { op: 'POST /Resume/upload', dir: 'Signed-in Users', note: 'PdfPig → Ollama gemma:2b JSON → MySQL Candidate' },
          { op: 'GET /Resume/all', dir: 'Signed-in Users', note: 'Ranked candidates ordered by MatchScore DESC' }
        ],
        adrs: [
          { num: 'ADR // 01', title: 'Local Ollama (gemma:2b) + IAiService Abstraction', why: 'Applicant résumés contain sensitive personal data. Running gemma:2b locally keeps CVs on-machine with zero per-request API cost and forces structured JSON output via format:"json".', alt: 'Rejected: Direct hard-coded cloud LLM dependency; GeminiService remains swappable via DI.' },
          { num: 'ADR // 02', title: 'Global CheckUserActiveFilter for JWT Revocation', why: 'Stateless JWTs normally remain valid until expiry. A single-column IsActive check inside a global MVC action filter turns account freezing into instant logout across all endpoints.', alt: 'Rejected: Distributed Redis token blacklist (overkill for small-org scale).' },
          { num: 'ADR // 03', title: 'Protected Owner Super-Role & Hard-Coded User Signup', why: 'Registration always assigns Role="User" to block mass-assignment attacks, and every User Management endpoint refuses to freeze, demote, or delete the single Owner account.', alt: 'Rejected: Client-side-only UI hiding of admin actions.' }
        ]
      },
      pm: {
        id: 'pm',
        repoUrl: 'https://github.com/1nader1/PocketMouse',
        num: '01',
        catKey: 'mobile',
        badgeType: 'img',
        badgeText: 'PM',
        title: 'POCKET MOUSE v0.5.0',
        eyebrow: 'CROSS-PLATFORM REMOTE INPUT • WINDOWS (.NET 8) ↔ ANDROID (KOTLIN)',
        metrics: [
          { k: 'Transport', v: 'Binary WS / mDNS' },
          { k: 'Crypto Auth', v: 'P-256 + AES-GCM' },
          { k: 'Pairing', v: 'SAS 6-Digit Verify' },
          { k: 'Unit Tests', v: '107 C# + 9 Kotlin' }
        ],
        overview: {
          problem: 'Controlling a Windows PC from Android over local Wi-Fi requires secure first-time pairing without QR/static token leaks, resilient mDNS discovery across multi-adapter machines, and instant revocation handling.',
          solution: 'Built a 3-project .NET 8 Windows suite (Core / Platform / Desktop) paired with a 2-module native Android app (protocol-core / app). Uses commit-before-reveal SAS 6-digit pairing, P-256 ECDH auth, HKDF-SHA256 key derivation, and AES-256-GCM encrypted WebSocket frames over private Wi-Fi.',
          highlights: [
            'Deterministic cross-platform test vectors (protocol-v1-auth.json & protocol-v1-sas.json) shared across C# and Kotlin.',
            'Physical Wi-Fi adapter prioritization excludes Hyper-V, WSL, Docker, VMware, and VirtualBox virtual subnets.',
            'Hardware Android volume keys route directly to Windows PC volume only while a session is active.',
            'Start-with-Windows, minimize-to-tray auto-listener, foreground connection notification, and adjustable pointer/scroll/double-tap sensitivity.'
          ],
          stack: ['.NET 8', 'WinUI 3', 'Kotlin', 'Jetpack Compose', 'P-256 ECDH', 'HKDF-SHA256', 'AES-256-GCM', 'OkHttp WS', 'mDNS / NSD', 'DPAPI', 'Android Keystore']
        },
        archTitle: 'Click any node to inspect its real module & security contract',
        archNodes: [
          { id: 'pm-n1', x: 14, y: 70, w: 148, h: 66, title: 'Android App', sub: 'COMPOSE + NSD', role: 'android/app', desc: 'Discovers _pocketmouse._tcp. via Android NSD with strict validation of version, ID, path, port, and private IPv4. Houses trackpad, click strips, pinch-to-zoom, scroll strip, keyboard, media & tools panels.', protocol: 'OkHttp Binary WS (/pm)', edgeCase: '12s WS connect timeout, 5s heartbeat, no Origin header; volume keys revert to phone audio outside a session.' },
          { id: 'pm-n2', x: 192, y: 70, w: 148, h: 66, title: 'protocol-core', sub: 'KOTLIN / JVM', role: 'android/protocol-core', desc: 'Pure Kotlin implementation of P-256 ECDH, RFC 5869 HKDF-SHA256, HMAC-SHA256, commit-before-reveal SAS 6-digit pairing, and AES-256-GCM record framing.', protocol: 'Protocol v1 Encrypted', edgeCase: 'Rejects replay, tampered GCM tags, and oversized frames; verified against shared JSON vectors.' },
          { id: 'pm-n3', x: 370, y: 70, w: 150, h: 66, title: 'PocketMouse.Core', sub: 'C# / .NET 8', role: 'windows/PocketMouse.Core', desc: 'Server-side protocol-v1 validation, EnrollmentCoordinator (SAS), SessionHost, rate limiting, command dispatch, mDNS advertiser, and trusted-device registry.', protocol: 'WebSocket + mDNS', edgeCase: '107 Core tests passing; prioritizes physical Wi-Fi/Ethernet adapters over WSL/Hyper-V/Docker subnets.' },
          { id: 'pm-n4', x: 550, y: 20, w: 158, h: 64, title: 'Desktop UI', sub: 'WINUI 3 + TRAY', role: 'windows/PocketMouse.Desktop', desc: 'WinUI 3 dashboard with tray integration, auto-listener on launch, diagnostics, logs, connected-devices revocation, and SAS 6-digit pairing screen.', protocol: 'Local AppServices', edgeCase: 'QR/static token pairing UI removed; legacy token enrollment disabled by default.' },
          { id: 'pm-n5', x: 550, y: 122, w: 158, h: 64, title: 'Platform Layer', sub: 'SENDINPUT + DPAPI', role: 'windows/PocketMouse.Platform', desc: 'Executes native Windows SendInput mouse/keyboard/media commands, manages firewall helper rules, and persists trusted credentials with Windows DPAPI.', protocol: 'Win32 API / DPAPI', edgeCase: 'Write-through + Flush(true) atomic replace; durable fail-closed revocation marker if removal fails.' }
        ],
        archEdges: ['M162 103 L192 103', 'M340 103 L370 103', 'M520 103 L535 103 L535 52 L550 52', 'M520 103 L535 103 L535 154 L550 154'],
        dataLabel: 'Protocol & Test Vector Layout',
        dataTabLabel: 'Protocol & Modules',
        tableTitle: 'Solution Modules Breakdown',
        tableCol2: 'Layer',
        dataCode: `// Cross-Platform Test Vectors (Real Repo Files)\nshared/test-vectors/\n  ├─ protocol-v1-auth.json  // P-256 ECDH + HKDF + AES-GCM\n  └─ protocol-v1-sas.json   // 6-digit commit-before-reveal SAS\n\n// Transport Endpoint\nService: _pocketmouse._tcp. (mDNS / Android NSD)\nSocket : ws://<lan-ipv4>:<port>/pm  (No Origin header)\nKeep   : 5s encrypted app heartbeat | 12s connect timeout`,
        dataRows: [
          { op: 'PocketMouse.Core', dir: 'Windows (.NET 8)', note: 'Auth, SAS pairing, rate limit, command dispatch' },
          { op: 'PocketMouse.Platform', dir: 'Windows (Win32)', note: 'SendInput, DPAPI atomic store, firewall helper' },
          { op: 'PocketMouse.Desktop', dir: 'WinUI 3 App', note: 'Dashboard, tray, diagnostics, revoke UI' },
          { op: 'protocol-core', dir: 'Kotlin / JVM', note: 'Shared ECDH, HKDF-SHA256, SAS, AES-GCM' },
          { op: 'Keystore Store', dir: 'Android app', note: 'AtomicFile encrypted under noBackupFilesDir' }
        ],
        adrs: [
          { num: 'ADR // 01', title: 'Commit-Before-Reveal SAS Over QR / Tokens', why: 'Replaced legacy QR/copy-token pairing with a 6-digit numeric comparison ceremony (SAS) so both Windows and Android screens explicitly approve trust before storing credentials.', alt: 'Rejected: Static QR codes or manual IP + plaintext token pairing (disabled by default).' },
          { num: 'ADR // 02', title: 'Physical Wi-Fi Adapter Prioritization', why: 'Machines running Hyper-V, WSL, Docker, VMware, or VirtualBox often expose unreachable 172.31.x.x records over mDNS. Filtering to physical Wi-Fi/Ethernet fixed LAN discovery timeouts.', alt: 'Rejected: Binding/advertising the first OS-returned IPv4 interface.' },
          { num: 'ADR // 03', title: 'Fail-Closed Storage & Explicit Revocation', why: 'Both DPAPI (write-through + Flush(true) + atomic replace) and Android Keystore (AtomicFile) fail closed on corruption. "Forget on phone" clears local trust while Windows Revoke terminates sessions.', alt: 'Rejected: Silent fallback to empty store or single-sided delete.' }
        ]
      },
      pp: {
        id: 'pp',
        repoUrl: 'https://github.com/1nader1/PalPet-App-Grad-Project',
        num: '02',
        catKey: 'fullstack',
        badgeType: 'text',
        badgeText: 'P',
        title: 'PALPET | FULL PET CARE PLATFORM',
        eyebrow: 'GRADUATION PROJECT • JUST (WINTER 2025) • CS DEPARTMENT',
        metrics: [
          { k: 'Survey Sample', v: '100 Pet Owners' },
          { k: 'User Demand', v: '87.8% Said Yes' },
          { k: 'Scope', v: '4 Unified Modules' },
          { k: 'UI System', v: '38 Screens (8 Hero)' }
        ],
        overview: {
          problem: 'Regional pet apps operate in disconnected silos (each covering only adoption, lost alerts, or boarding). In our survey (n=95–98), 57.1% struggled to adopt/find pets, 67% needed temporary boarding while traveling, and 50.5% had no effective way to broadcast a lost-pet alert.',
          solution: 'Designed a centralized, bilingual (Arabic & English) mobile platform unifying Pet Adoption, Pet Hoteling, Lost & Found real-time nearby alerts, and Vet Clinic Locator | verified via UML modeling (Use Case, Class, ERD, Sequence Diagrams, and Activity Diagram) under Dr. Qanita Bani-Baker at JUST.',
          highlights: [],
          stack: ['UML & ERD Modeling', 'Requirements Engineering', 'Relational ERD', 'AR / EN Localization', 'Real-Time Alerts', 'Location-Based Search']
        },
        surveyStats: [
          { label: 'Unified 4-in-1 app would be useful (n=98)', val: '87.8%', pct: 87.8 },
          { label: 'Cat owners among respondents (n=80)', val: '72.5%', pct: 72.5 },
          { label: 'Needed temporary boarding while traveling (n=97)', val: '67.0%', pct: 67.0 },
          { label: 'Struggled to adopt or find a pet (n=98)', val: '57.1%', pct: 57.1 },
          { label: 'No effective lost-pet alert method (n=95)', val: '50.5%', pct: 50.5 }
        ],
        archTitle: 'Click any node to inspect the real UML / Sequence contract (palpet_ana.pdf)',
        archNodes: [
          { id: 'pp-n1', x: 14, y: 70, w: 146, h: 66, title: 'Client Layer', sub: 'AR / EN • 38 UI', role: 'Presentation & Flows', desc: 'Supports browsing adoption/hoteling without needing to post, 3-step posting wizard, filters, bookings, and Arabic/English UI across Android & iOS.', protocol: 'Responsive Mobile UI', edgeCase: 'Includes skeleton loading, empty states, inline validation, and confirmation screens.' },
          { id: 'pp-n2', x: 190, y: 70, w: 148, h: 66, title: 'Controllers', sub: 'AUTH / POST / LOST', role: 'Application Logic', desc: 'Coordinates authcontroller (sign up / login), post controller, found pet controller, and lostpetcontroller as modeled in SD Figures 3.4–3.11.', protocol: 'Sequence Flows', edgeCase: 'Only verified users can make bookings or submit lost-pet alerts.' },
          { id: 'pp-n3', x: 368, y: 20, w: 152, h: 64, title: 'Core Entities', sub: 'CLIENT • PET • POST', role: 'Adoption & Lost Domain', desc: 'Models client(client_id, location), pet(pet_id, client_id, breed, health), and post(post_id, pet_id, post_info, date) for adoption and rescue flows.', protocol: 'Relational ERD', edgeCase: 'Links pet ownership and lost/found posts cleanly via foreign keys.' },
          { id: 'pp-n4', x: 368, y: 122, w: 152, h: 64, title: 'Services Domain', sub: 'HOTEL • VET CLINIC', role: 'Boarding & Clinics', desc: 'Tracks hotel(hotel_id, provider_id, space, price, breed_based_hosting) and vet_clinic(clinic_id, location, 24h_availability: BOOLEAN).', protocol: 'Availability Queries', edgeCase: 'Surfaces real-time open/closed clinic status and hotel capacity.' },
          { id: 'pp-n5', x: 550, y: 70, w: 158, h: 66, title: 'System & Alerts', sub: 'SES + NOTI SERVICE', role: 'Backend Orchestrator', desc: 'ses & noti_service handle verifyProfiles(), reviewReports(), displayClinicAvailability(), findUsersNear(location), and real-time push alerts.', protocol: 'Area Notification', edgeCase: 'Matches lost & found reports by area/description; logs termination alerts.' }
        ],
        archEdges: ['M160 103 L190 103', 'M338 103 L353 103 L353 52 L368 52', 'M338 103 L353 103 L353 154 L368 154', 'M520 52 L535 52 L535 103 L550 103', 'M520 154 L535 154 L535 103 L550 103'],
        dataLabel: 'Actual ERD & Lost Alert Flow (palpet_ana.pdf)',
        dataTabLabel: 'ERD & Benchmarks',
        tableTitle: 'Competitor Gap Analysis (Chapter 2, p. 16)',
        tableCol2: 'Coverage',
        dataCode: `// Actual ERD Entities (palpet_ana.pdf, p. 26–27)\nclient     (PK client_id, name, email, password, phone_num, location)\npet        (PK pet_id, FK client_id, name, type, age, breed, health)\npost       (PK post_id, FK pet_id, FK client_id, post_info, date)\nhotel      (PK hotel_id, FK provider_id, location, space, price, breed_based_hosting)\nvet_clinic (PK clinic_id, name, location, phone_num, email, 24h_availability: BOOL)\n\n// Lost Post Sequence (SD 3.11)\nsubmitPost(info) -> saveLostPost() -> findUsersNear(location) -> notifyUsers()`,
        dataRows: [
          { op: 'PalPet (Ours)', dir: '4 / 4 Pillars', note: 'Adopting ✓  Lost/Found ✓  Hoteling ✓  Clinics ✓' },
          { op: 'BFF App', dir: '1 / 4 Pillars', note: 'Adopting only (no Lost, Hotel, Clinics)' },
          { op: 'Where My Paws', dir: '1 / 4 Pillars', note: 'Lost & Found only' },
          { op: 'PetsGuide UAE', dir: '1 / 4 Pillars', note: 'Hoteling directory focus' },
          { op: 'Petco / PawBoost', dir: '1 / 4 Pillars', note: 'Lost & Found only (US / global)' }
        ],
        adrs: [
          { num: 'ADR // 01', title: 'One Unified Ecosystem Over 4 Siloed Apps', why: 'Survey data (n=98) showed 87.8% demand for a single platform and balanced priorities: Hoteling 30.6%, Adoption 23.5%, Lost & Found 23.5%, Vet Clinics 22.4%.', alt: 'Rejected: Single-feature clone of existing regional apps.' },
          { num: 'ADR // 02', title: 'Zero-Friction Browse + Verified Posting', why: 'Users can browse adoption listings and pet hotels immediately without submitting requests, while bookings and lost-pet alerts require verified profiles for safety.', alt: 'Rejected: Gating discovery behind mandatory post/request forms.' },
          { num: 'ADR // 03', title: 'Location-Targeted Real-Time Alert Pipeline', why: '50.5% reported lacking an effective lost-pet alert channel. SD 3.11 runs findUsersNear(location) before dispatching notifications to cut noise outside the search radius.', alt: 'Rejected: Broadcasting every lost alert to the entire user base.' }
        ]
      }
    };

    function escapeTsHtml(str) {
      return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    const ENG_FRONTEND_PROJECTS = [
      {
        id: 'arab-champions',
        num: '01',
        badge: 'AC',
        eyebrow: 'FRONT-END & GSAP STORYTELLING • RTL ARABIC',
        title: 'ARAB CHAMPIONS | أبطال كأس العرب',
        liveUrl: 'https://1nader1.github.io/Arab-champions-website/',
        githubUrl: 'https://github.com/1nader1/Arab-champions-website',
        overview: 'An editorial RTL Arabic web showcase celebrating Jordan’s Nashama journey in the Arab Cup, built as a seamless 7-slide full-viewport storytelling experience.',
        engineering: 'Replaced native scrolling with a locked GSAP timeline state machine (init, nextSlide, goToSlide) featuring directional text-mask reveals, scale-in Ken Burns imagery, and an isAnimating guard preventing mid-transition collisions.',
        highlights: [
          'Responsive hero video switching (desktop.mp4 vs mobile.mp4 via <source media>).',
          'Directional RTL keyboard navigation (ArrowLeft / ArrowDown) + circular #ce1126 floating control.',
          'Arabic typography stack pairing Lalezar display headlines with Cairo, Tajawal & Rubik.'
        ],
        stack: ['HTML5', 'CSS3 (RTL)', 'JavaScript (ES6)', 'GSAP 3.12', 'Responsive Video', 'Lalezar + Cairo'],
        note: 'If your browser blocks external embeds, switch to Frames (6).',
        frames: [
          { tag: '01 // HERO', title: 'المستحيل انتهى هنا | Video Hero', img: FE_AC_1 },
          { tag: '02 // TEAM', title: 'سحرة الميدان | Golden Generation', img: FE_AC_2 },
          { tag: '03 // GROUP', title: 'مجموعة النشامى | Group Stage', img: FE_AC_3 },
          { tag: '04 // MATCHES', title: 'تاريخ المواجهات | Schedule', img: FE_AC_4 },
          { tag: '05 // CROWD', title: 'الفزعة بصوتك | Fans #12', img: FE_AC_5 },
          { tag: '06 // CTA', title: '#شجعهم_بطريقتك | Weblixity', img: FE_AC_6 }
        ]
      },
      {
        id: 'royal-blue',
        num: '02',
        badge: 'RB',
        eyebrow: '3D WEBGL & SCROLL CHOREOGRAPHY • THREE.JS + LENIS',
        title: 'ROYAL BLUE | 3D TITANIUM CARD',
        liveUrl: 'https://1nader1.github.io/Royal-Blue-Crypto/',
        githubUrl: 'https://github.com/1nader1/Royal-Blue-Crypto',
        overview: 'Luxury Arabic RTL fintech landing experience built around a real-time 3D metallic titanium card that rotates, travels, and responds to cursor lighting across scroll sections.',
        engineering: 'Coupled Lenis smooth inertia scrolling to GSAP ScrollTrigger (scrub: 1) to choreograph 4 3D keyframes (p1, p2, p3, footer) over a GLTF card model rendered with ACES Filmic tone mapping and 1,000 additive particles.',
        highlights: [
          'GLTFLoader loads credit_card.glb with metalness 0.95, roughness 0.15 & 4-point cinematic lighting.',
          'Cursor-tracking PointLight, custom difference-blend cursor dot, and magnetic button physics.',
          'Word-by-word blur reveal animations, SVG fractalNoise film grain, and glassmorphic parallax footer.'
        ],
        stack: ['Three.js r128', 'GLTFLoader', 'GSAP ScrollTrigger', 'Lenis Scroll', 'WebGL Shaders', 'HTML5 / CSS3'],
        note: 'If your browser blocks external embeds, switch to Frames (6).',
        frames: [
          { tag: '01 // HERO', title: 'مستقبل الثراء الرقمي | Desktop Hero', img: FE_RB_1 },
          { tag: '02 // BLUE TIER', title: 'اختر مستواك | Royal Blue (1% Cashback)', img: FE_RB_2 },
          { tag: '03 // CRIMSON', title: 'اختر مستواك | Crimson ($19/mo • 3%)', img: FE_RB_3 },
          { tag: '04 // PLATINUM', title: 'اختر مستواك | Platinum ($49/mo • 5%)', img: FE_RB_4 },
          { tag: '05 // FREEZE', title: 'التحكم بيدك | Instant Card Freeze', img: FE_RB_5 },
          { tag: '06 // MOBILE', title: 'تصميم متجاوب للهاتف | Mobile View', img: FE_RB_6, fit: 'contain' }
        ]
      }
    ];
    window._feFrameIdx = {};
    function scaleFeIframes() {
      document.querySelectorAll('.fe-stage').forEach(stage => {
        const ifr = stage.querySelector('iframe.fe-desktop-ifr');
        if (!ifr) return;
        const w = stage.clientWidth || 1;
        const scale = w / 1440;
        ifr.style.transform = `scale(${scale})`;
        stage.style.height = Math.round(810 * scale) + 'px';
        stage.style.aspectRatio = 'auto';
      });
    }
    window.addEventListener('resize', scaleFeIframes);
    if (window.ResizeObserver) {
      window._feRO = new ResizeObserver(() => scaleFeIframes());
    }
    function setFeMode(idx, mode) {
      const p = ENG_FRONTEND_PROJECTS[idx];
      if (!p) return;
      const stage = document.getElementById('fe-stage-' + idx);
      const trayWrap = document.getElementById('fe-tray-wrap-' + idx);
      const bLive = document.getElementById('fe-btn-live-' + idx);
      const bFrames = document.getElementById('fe-btn-frames-' + idx);
      const status = document.getElementById('fe-status-' + idx);
      if (!stage) return;
      if (mode === 'live' && p.liveUrl) {
        if (bLive) bLive.classList.add('active');
        if (bFrames) bFrames.classList.remove('active');
        if (trayWrap) trayWrap.style.display = 'none';
        if (window.innerWidth <= 768) {
          stage.style.height = '';
          stage.style.aspectRatio = '16 / 10';
          if (status) status.textContent = 'Tap to launch full-screen live site';
          stage.innerHTML = `<div class="fe-mob-live-card" onclick="openFeLiveModal('${p.liveUrl}','${p.title.replace(/'/g,"\'")}')"><img src="${p.frames[0].img}" alt="${p.title}" /><div class="fe-mob-live-overlay"><span class="fe-mob-launch-btn">Launch Live Site ⤢</span><span class="font-mono" style="font-size:9.5px;color:#fff;opacity:0.86;">Opens interactive full-screen view</span></div></div>`;
        } else {
          if (status) status.textContent = 'Interactive embed • zero video bloat';
          stage.innerHTML = `<iframe class="fe-desktop-ifr" src="${p.liveUrl}" loading="lazy" title="${p.title}" allow="fullscreen; autoplay" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
          scaleFeIframes();
        }
      } else {
        if (bLive) bLive.classList.remove('active');
        if (bFrames) bFrames.classList.add('active');
        if (trayWrap) trayWrap.style.display = 'block';
        stage.style.height = '';
        stage.style.aspectRatio = '';
        if (status) status.textContent = 'Crisp keyframe gallery';
        setFeFrame(idx, window._feFrameIdx[idx] || 0);
      }
    }
    function setFeFrame(idx, fi) {
      const p = ENG_FRONTEND_PROJECTS[idx];
      if (!p || !p.frames[fi]) return;
      window._feFrameIdx[idx] = fi;
      const stage = document.getElementById('fe-stage-' + idx);
      if (stage) {
        const fr = p.frames[fi];
        stage.innerHTML = `<img src="${fr.img}" alt="${fr.title}" style="cursor:zoom-in;object-fit:${fr.fit || 'cover'};" onclick="openLightbox('${fr.img}','${p.title.replace(/'/g,"\'")}','${fr.title.replace(/'/g,"\'")}')" />`;
      }
      const trayWrap = document.getElementById('fe-tray-wrap-' + idx);
      if (trayWrap) {
        trayWrap.querySelectorAll('.eng-mini-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.fi) === fi));
      }
    }
    function openFeCurrentLb(idx) {
      const p = ENG_FRONTEND_PROJECTS[idx];
      if (!p) return;
      const fi = window._feFrameIdx[idx] || 0;
      const fr = p.frames[fi];
      openLightbox(fr.img, p.title, fr.title);
    }
    function openFeLiveModal(url, title) {
      const modal = document.getElementById('fe-live-modal');
      const ifr = document.getElementById('fe-live-iframe');
      const t = document.getElementById('fe-live-title');
      const ext = document.getElementById('fe-live-ext');
      if (!modal || !ifr) return;
      t.textContent = (title || 'LIVE PREVIEW').toUpperCase();
      ext.href = url;
      ifr.src = url;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeFeLiveModal() {
      const modal = document.getElementById('fe-live-modal');
      const ifr = document.getElementById('fe-live-iframe');
      if (!modal || !ifr) return;
      modal.classList.remove('open');
      ifr.src = 'about:blank';
      document.body.style.overflow = '';
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeFeLiveModal();
    });
