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
      if (key === 'software.frontend') { o.badge = o.badge || d.year; o.highlights = o.highlights || []; o.engineering = o.engineering || ''; o.note = o.note || ''; if (changed) o.frames = list(o.frames, shot); }
      return o;
    }
    const esc = t => String(t || '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
    const url = u => /^https?:\/\//.test(u || '') ? u : '';
    // New Full-Stack / Back-End / Mobile projects appear under the built-in showcase
    let extra = {};
    const native = window.renderCustomEngCategory;
    window.renderCustomEngCategory = function (cat) {
      const done = native(cat);
      const more = cat === 'fullstack' ? [...(extra.fullstack || []), ...(extra.backend || [])] : cat === 'mobile' ? extra.mobile || [] : [];
      document.getElementById('tracks-wrap').insertAdjacentHTML('beforeend', more.map(d => `<div class="eng-card" style="margin-top:22px;padding:22px;">
        <h3>${esc(d.title)}</h3><p>${esc(d.sub)}</p><p>${esc(d.desc)}</p>
        ${d.problem ? `<p><b>Problem:</b> ${esc(d.problem)}</p>` : ''}${d.solution ? `<p><b>Solution:</b> ${esc(d.solution)}</p>` : ''}
        <p class="font-mono">${esc((d.tags || []).join(' • '))}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">${(d.images || []).map(m => `<img src="${esc(m.src)}" alt="${esc(m.cap)}" loading="lazy" style="max-width:100%;height:220px;object-fit:contain;">`).join('')}</div>
        <p>${url(d.url) ? `<a href="${esc(d.url)}" target="_blank" rel="noopener">Live</a> ` : ''}${url(d.github) ? `<a href="${esc(d.github)}" target="_blank" rel="noopener">GitHub</a>` : ''}</p></div>`).join(''));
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
