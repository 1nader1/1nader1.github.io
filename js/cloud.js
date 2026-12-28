// Visit and click counters for the admin dashboard (+ Firebase Analytics)
(function () {
  try {
    if (!window.firebase) return;
    const admin = !!localStorage.getItem('ns_admin');
    firebase.initializeApp({
      apiKey: 'AIzaSyBcLHUKj10kvaInR6Lu2Ofpi7to_-9UJx8',
      authDomain: 'nader-portfolio-dash.firebaseapp.com',
      projectId: 'nader-portfolio-dash',
      appId: '1:686716541023:web:2bfe2d17b3d37a694e23ea',
      measurementId: 'G-M4QYEML15Q'
    });
    const db = firebase.firestore();
    let ga = null;
    try { ga = firebase.analytics(); } catch (e) {}
    const add = fields => {
      if (admin) return;
      const day = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Amman' });
      db.collection('stats').doc(day).set(fields, { merge: true }).catch(() => {});
    };
    const one = () => firebase.firestore.FieldValue.increment(1);
    if (!admin && !sessionStorage.getItem('ns_visit')) {
      sessionStorage.setItem('ns_visit', '1');
      add({ visits: one(), [innerWidth < 800 ? 'mobile' : 'desktop']: one() });
    }
    const click = name => {
      add({ clicks: one(), items: { [name]: one() } });
      if (ga && !admin) ga.logEvent('portfolio_click', { item: name });
    };
    document.addEventListener('click', e => {
      const row = e.target.closest('.filter-row');
      const m = row && /selectFilter\('(\w+)'\)/.exec(row.getAttribute('onclick') || '');
      if (m) return click((location.hash === '#/eng' ? 'eng' : 'design') + '_' + m[1]);
      const a = e.target.closest('a[href]');
      const link = a && /^mailto:|^tel:|github\.com|linkedin\.com|behance\.net|instagram\.com/.exec(a.href);
      const card = e.target.closest('[id^="des-ui-"],[id^="fe-card-"],.eng-card,.poster-frame,.b-gal-card,.loupe-grid>*,.social-vertical-grid>*');
      if (card) {
        const i = [...card.parentNode.children].indexOf(card), p = card.matches('.loupe-grid>*') ? DESIGN_LOGOS[i] : card.matches('.social-vertical-grid>*') ? DESIGN_SOCIAL[i] : card.matches('.poster-frame') ? DESIGN_POSTERS[i] : null;
        const name = p ? p.name || p.title || p.type : (/openPosterLb\('(.*?) \/\//.exec(card.getAttribute('onclick') || '') || [])[1] || (card.querySelector('h2,h3,h4') || {}).textContent;
        if (name) click('project_' + name.trim().slice(0, 40));
      }
      if (link) click('link_' + link[0].replace(/:|\.com|\.net/g, ''));
    }, true);
    // Contact forms -> dashboard inbox
    document.addEventListener('submit', e => {
      const call = e.target.id === 'ledger-call-form';
      if (!call && e.target.id !== 'ledger-email-form') return;
      const v = id => (document.getElementById(id) || {}).value || '';
      const on = q => [...document.querySelectorAll(q + ' .l-chip.active')].map(x => x.textContent.trim()).join(', ');
      const p = call ? 'lc' : 'le';
      db.collection('inquiries').add({
        from: v(p + '-name').trim().slice(0, 100), email: v(p + '-email').trim().slice(0, 150),
        topic: (call ? on('#lc-topics') + ' - ' + on('#lc-slots') : on('#le-services') + ' - ' + on('#le-timeline')).slice(0, 200),
        message: v('le-note').slice(0, call ? 0 : 2000), world: location.hash === '#/eng' ? 'SOFTWARE' : 'DESIGN',
        type: call ? 'Call' : 'Brief', unread: true, createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }).catch(() => {});
    }, true);

    // Projects and texts from the dashboard. On any failure the files stay as they are.
    const paths = v => { const out = []; (function walk(x) { if (typeof x === 'string') { if (/^(assets\/|https:\/\/res\.cloudinary)/.test(x) && !out.includes(x)) out.push(x); } else if (x && typeof x === 'object') Object.values(x).forEach(walk); })(v); return out; };
    function build(d, scope) {
      const o = d.raw ? JSON.parse(d.raw) : {}, imgs = d.images || [], src = imgs.map(m => m.src), key = scope + '.' + d.cat;
      const changed = paths(o).join() !== src.join();
      const list = (old, make) => imgs.map((m, i) => (old || []).find(x => paths(x).includes(m.src)) || make(m, i));
      const set = (k, val) => { if (val !== undefined && val !== '') o[k] = val; };
      o.id = o.id || d.id; set('yr', d.year);
      set(o.name !== undefined || /design\.(branding|logos)/.test(key) ? 'name' : 'title', d.title);
      set(/design\.(logos|branding)|social/.test(key) ? 'type' : key === 'software.frontend' ? 'eyebrow' : key === 'design.posters' ? 'spec' : 'sub', d.sub);
      set(key === 'design.logos' ? 'story' : key === 'software.frontend' ? 'overview' : 'desc', d.desc);
      set('problem', d.problem); set('solution', d.solution);
      if (scope === 'software') { o.stack = d.tags || []; o.num = o.num || String(d.order + 1).padStart(2, '0'); o.liveUrl = d.url || ''; o.githubUrl = d.github || ''; }
      const shot = (m, i) => ({ tag: m.cap || String(i + 1), title: m.cap || '', img: m.src, fit: 'contain' });
      if (key === 'design.logos' && changed) { o.cover = src[0]; o.versions = list(o.versions, m => ({ label: m.cap, img: m.src })); }
      if (key === 'design.branding') { o.colors = o.colors || []; if (changed) o.gallery = list(o.gallery, m => ({ src: m.src, caption: m.cap, orient: 'landscape' })); }
      if (key === 'design.posters') { o.tag = o.tag || d.title; if (changed) o.img = src[0]; }
      if (key === 'design.social' && changed) o.slides = list(o.slides, (m, i) => ({ num: i + 1, title: m.cap, sub: '', img: m.src }));
      if (key === 'design.uiux') { o.mode = o.mode || 'mobile'; o.tag = o.tag || d.sub || ''; if (changed) { o.screens = list(o.screens, m => ({ tag: m.cap, mobTitle: m.cap, mobImg: m.src })); delete o.deskScreens; delete o.mobScreens; delete o.groups; } }
      if (key === 'software.uiux') { o.problem = o.problem || ''; o.solution = o.solution || ''; if (changed) { o.screens = list(o.screens, shot); delete o.groups; } }
      if (key === 'software.frontend') { o.badge = o.badge || initials(d.title); o.title = esc(o.title); if (d.highlights !== undefined) o.highlights = lines(d.highlights); set('engineering', d.engineering); o.highlights = o.highlights || []; o.engineering = o.engineering || ''; o.overview = o.overview || ''; o.note = o.note || ''; if (changed) o.frames = list(o.frames, shot); }
      if (d.icon) { o.icon = d.icon; if (d.cat === 'uiux') { o.logo = d.icon; o.noMono = true; o.logoMonoCls = ''; } }
      return o;
    }
    const esc = t => String(t || '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
    const url = u => /^https?:\/\//.test(u || '') ? u : '';
    // New Full-Stack / Back-End / Mobile projects appear under the built-in showcase
    let extra = {};
    const native = window.renderCustomEngCategory;
    const initials = t => String(t || '').split(/[\s|]+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const lines = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean);
    // New projects use the same card template as the built-in ones; empty parts are removed
    function techCard(d, i) {
      const key = 'x' + String(d.id).replace(/[^\w-]/g, ''), base = d.cat === 'mobile' ? 1 : 2;
      TECH_PROJECTS[key] = { id: key, catKey: d.cat, num: String(base + i + 1).padStart(2, '0'), eyebrow: esc(d.sub), title: esc(d.title),
        badgeType: 'text', badgeImg: esc(d.icon), badgeText: esc(initials(d.title)), repoUrl: url(d.github),
        metrics: [{ k: 'Year', v: esc(d.year) }, { k: 'Screens', v: (d.images || []).length }],
        overview: { problem: esc(d.problem), solution: esc(d.solution || d.desc), highlights: lines(d.highlights).map(esc), stack: (d.tags || []).map(esc) },
        ...extras(d) };
      const box = document.createElement('div');
      box.innerHTML = renderTechShowcaseCard(key);
      const t = TECH_PROJECTS[key], has = { arch: t.archNodes.length, data: t.dataCode || t.dataRows.length, adr: t.adrs.length };
      box.querySelectorAll('button.ts-btn-pill').forEach(x => x.remove());
      Object.keys(has).forEach(k => { if (!has[k]) { box.querySelector('#ts-panel-' + key + '-' + k).remove(); box.querySelector('.ts-tab[onclick*="\'' + k + '\'"]').remove(); } });
      box.querySelectorAll('.ts-tab').forEach((b, n) => { b.textContent = b.textContent.replace(/^0\d/, '0' + (n + 1)); });
      if (!has.arch && !has.data && !has.adr) box.querySelector('.ts-tabs').remove();
      if (t.badgeImg) box.querySelector('.ts-badge').innerHTML = `<img src="${t.badgeImg}" alt="">`;
      if (!url(d.github)) box.querySelectorAll('a.ts-btn-pill').forEach(x => x.remove());
      box.querySelectorAll('.ts-box').forEach(x => { if (!x.querySelector('.ts-text:not(:empty), li, .ts-pill')) x.remove(); });
      const grid = box.querySelector('.ts-ov-grid');
      if (!grid.firstElementChild.children.length) { grid.firstElementChild.remove(); grid.style.gridTemplateColumns = '1fr'; }
      const links = box.querySelector('.ts-head').lastElementChild;
      if (url(d.url)) links.insertAdjacentHTML('afterbegin', `<a class="ts-btn-pill solid font-mono" href="${esc(d.url)}" target="_blank" rel="noopener">Live ↗</a>`);
      box.querySelector('.ts-card').insertAdjacentHTML('beforeend', `<div class="ts-box" style="margin:16px 0 0;"><div class="ts-label font-mono">Screens</div><div style="display:flex;gap:10px;overflow-x:auto;">${(d.images || []).map(m => `<img src="${esc(m.src)}" alt="${esc(m.cap)}" loading="lazy" onclick="openLightbox(this.src,this.closest('.ts-card').querySelector('.ts-title').textContent,this.alt)" style="height:220px;max-width:100%;object-fit:contain;border-radius:10px;cursor:zoom-in;">`).join('')}</div></div>`);
      return box.innerHTML;
    }
    // Optional diagram, data and decision tabs, written as "a | b | c" lines in the dashboard
    const cells = t => lines(t).map(l => l.split('|').map(x => esc(x.trim())));
    function extras(d) {
      const nodes = (d.archOn ? cells(d.arch) : []).slice(0, 8).map(([title, sub = '', desc = ''], n) => ({ title, sub, desc, x: 12 + (n % 4) * 184, y: n < 4 ? 24 : 122, w: 148, h: 62 }));
      return {
        archTitle: 'SYSTEM FLOW', archNodes: nodes,
        archEdges: nodes.slice(1).map((b, n) => { const a = nodes[n]; return a.y === b.y ? `M ${a.x + a.w} ${a.y + 31} L ${b.x} ${b.y + 31}` : `M ${a.x + 74} ${a.y + 62} L ${b.x + 74} ${b.y}`; }),
        dataTabLabel: 'Data', dataLabel: 'Code', dataCode: d.dataOn ? d.code || '' : '', tableTitle: 'Data model', tableCol2: 'Type',
        dataRows: (d.dataOn ? cells(d.rows) : []).map(([op, dir = '', note = '']) => ({ op, dir, note })),
        adrs: (d.adrOn ? cells(d.adr) : []).map(([title, why = '', alt = ''], n) => ({ num: 'ADR ' + (n + 1), title, why, alt }))
      };
    }
    const style = document.createElement('style');
    style.textContent = '.ts-card[id^="tech-card-x"] .ts-inspector>div.font-mono:last-child{display:none!important}.eng-logo img,.ts-badge img{max-width:100%;max-height:100%;object-fit:contain}';
    document.head.appendChild(style);
    let icons = [];
    window.renderCustomEngCategory = function (cat) {
      icons.forEach(d => {
        const t = TECH_PROJECTS[/CLARITY/i.test(d.title) ? 'clarity' : /PALPET/i.test(d.title) ? 'pp' : /POCKET/i.test(d.title) ? 'pm' : ''];
        if (t) { t.badgeType = 'img'; t.badgeImg = d.icon; }
      });
      const done = native(cat);
      const more = cat === 'fullstack' ? [...(extra.fullstack || []), ...(extra.backend || [])] : cat === 'mobile' ? extra.mobile || [] : [];
      const stage = document.querySelector('#tracks-wrap .cat-stage');
      if (stage) stage.insertAdjacentHTML('beforeend', more.map(techCard).join(''));
      more.forEach(d => selectTechNode('x' + String(d.id).replace(/[^\w-]/g, ''), 0));
      ENG_FRONTEND_PROJECTS.forEach(p => { const el = document.querySelector('#fe-card-' + CSS.escape(p.id) + ' .eng-logo'); if (el && p.icon) el.innerHTML = `<img src="${esc(p.icon)}" alt="">`; });
      if (cat === 'frontend') document.querySelectorAll('#tracks-wrap [id^="fe-card-"]').forEach(card => {
        card.querySelectorAll('.nar-item').forEach(n => { const body = n.lastElementChild; if (!body.textContent.trim()) n.remove(); });
        card.querySelectorAll('a.eng-link[href=""]').forEach(x => x.remove());
      });
      return done;
    };
    const fill = (arr, docs, cat, scope) => arr.splice(0, arr.length, ...docs.filter(d => d.cat === cat && (d.images || []).length).map(d => build(d, scope)));
    const load = n => db.collection(n).where('status', '==', 'live').get().then(r => r.docs.map(x => x.data()).sort((a, b) => a.order - b.order));
    Promise.all([load('design'), load('software'), db.collection('settings').doc('site').get()]).then(([de, so, set]) => {
      if (de.length) {
        fill(DESIGN_BRANDS, de, 'branding', 'design'); fill(DESIGN_LOGOS, de, 'logos', 'design'); fill(DESIGN_POSTERS, de, 'posters', 'design');
        fill(DESIGN_SOCIAL, de, 'social', 'design'); fill(DESIGN_UIUX, de, 'uiux', 'design');
        DESIGN_SOCIAL.forEach(x => { socialSlideIdx[x.id] = socialSlideIdx[x.id] || 0; });
      }
      if (so.length) {
        fill(ENG_UI_PROJECTS, so, 'uiux', 'software'); fill(ENG_FRONTEND_PROJECTS, so, 'frontend', 'software');
        icons = so.filter(d => d.raw && d.icon && (d.cat === 'fullstack' || d.cat === 'mobile'));
        so.filter(d => !d.raw).forEach(d => (extra[d.cat] = extra[d.cat] || []).push(d));
      }
      const t = set.data() || {};
      // Values still equal to the dashboard's first defaults leave the site text alone
      const changedText = (k, first) => t[k] && t[k] !== first;
      if (changedText('designTitle', 'SHAPING VISUAL IDENTITIES')) data.design.lines = t.designTitle.split(' ');
      if (changedText('engTitle', 'BUILDING SCALABLE SYSTEMS')) data.eng.lines = t.engTitle.split(' ');
      if (changedText('designSubtitle', 'Graphic Designer • 8 Years Craft')) data.design.kicker = t.designSubtitle;
      if (changedText('engSubtitle', 'Software Engineer • JUST CS ’26')) data.eng.kicker = t.engSubtitle;
      if (t.designBio) data.design.bio = t.designBio;
      if (t.engBio) data.eng.bio = t.engBio;
      const swaps = [['mailto:1nader1nizar1@gmail.com', t.email && 'mailto:' + t.email], ['https://github.com/1nader1', url(t.github)], ['https://linkedin.com/in/nader-rizq', url(t.linkedin)]];
      swaps.forEach(([old, next]) => next && document.querySelectorAll('a[href="' + old + '"]').forEach(a => { a.href = next; }));
      if (currentMode !== 'gateway') renderWorld(currentMode);
    }).catch(() => {});
  } catch (e) {}
})();

// Thank-you dialog after a form is sent successfully
(function () {
  const toast = window.showToast;
  window.showToast = function (msg) {
    if (!/^(Brief sent|Call request sent)/.test(msg)) return toast(msg);
    const d = document.createElement('dialog');
    d.setAttribute('aria-labelledby', 'ty-title');
    d.style.cssText = 'margin:auto;width:min(400px,calc(100% - 32px));padding:32px 24px;border-radius:22px;border:1px solid #2c2c33;background:#111114;color:#fff;text-align:center;';
    d.innerHTML = '<div style="font-size:44px;line-height:1;">✓</div><h3 id="ty-title" style="margin:14px 0 8px;font-size:22px;">Thank you!</h3><p style="margin:0 0 22px;opacity:.75;line-height:1.7;">Your ' + (/^Call/.test(msg) ? 'call request' : 'message') + ' has been received. I’ll reply by email within a few hours.</p><button type="button" autofocus style="border:0;border-radius:999px;background:#fff;color:#000;font-weight:700;padding:11px 34px;cursor:pointer;">Done</button>';
    d.querySelector('button').onclick = () => d.close();
    d.onclose = () => d.remove();
    document.body.appendChild(d);
    d.showModal();
  };
})();

// Live preview: run one copy of the site at a time and stop painting the page behind it
(function () {
  const open = window.openFeLiveModal, close = window.closeFeLiveModal;
  if (!open || !close) return;
  const style = document.createElement('style');
  style.textContent = '.fe-live-modal{backdrop-filter:none;background:#060608}body.live-open #app-scroll-root{visibility:hidden}body.live-open .fe-live-modal{visibility:visible}';
  document.head.appendChild(style);
  let paused = [];
  window.openFeLiveModal = function (url, title) {
    if (!document.body.classList.contains('live-open')) {
      paused = [...document.querySelectorAll('.fe-stage iframe')].map(f => [f, f.src]);
      paused.forEach(([f]) => { f.src = 'about:blank'; });
    }
    document.body.classList.add('live-open');
    open(url, title);
  };
  window.closeFeLiveModal = function () {
    if (!document.body.classList.contains('live-open')) return;
    close();
    document.body.classList.remove('live-open');
    paused.forEach(([f, src]) => { f.src = src; });
    paused = [];
  };
})();

// Share links: ?design or ?software opens the name page already set to that field
(function () {
  const q = new URLSearchParams(location.search);
  const want = q.has('design') ? 'design' : q.has('software') ? 'eng' : null;
  if (want && currentMode === 'gateway' && gwWorld !== want) toggleGatewayWorld();
})();
