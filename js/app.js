let _activeKmSlot = null;
    let _activeKmNode = null;

    function closeKmSheet() {
      const modal = document.getElementById('km-sheet-modal');
      if (!modal) return;
      if (_activeKmSlot && _activeKmNode) {
        _activeKmSlot.parentNode?.insertBefore(_activeKmNode, _activeKmSlot);
        _activeKmSlot.remove();
      }
      _activeKmSlot = null;
      _activeKmNode = null;
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    function openKmSheetByNode(node, titleText) {
      if (!node) return;
      closeKmSheet();
      const modal = document.getElementById('km-sheet-modal');
      const scroll = document.getElementById('km-sheet-scroll');
      const titleEl = document.getElementById('km-sheet-title');
      if (!modal || !scroll) return;
      const isDark = document.getElementById('app-scroll-root')?.classList.contains('dark-world');
      modal.classList.toggle('dark-sheet', !!isDark);
      titleEl.textContent = (titleText || 'PROJECT DETAILS').toUpperCase();
      const placeholder = document.createComment('km-slot');
      node.parentNode.insertBefore(placeholder, node);
      _activeKmSlot = placeholder;
      _activeKmNode = node;
      scroll.innerHTML = '';
      scroll.appendChild(node);
      modal.classList.add('open');
      scroll.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    }

    document.addEventListener('click', (e) => {
      const modal = document.getElementById('km-sheet-modal');
      if (modal && modal.classList.contains('open') && e.target === modal) closeKmSheet();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeKmSheet();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 767) closeKmSheet();
    });

    function _getKmThumbForCard(card) {
      if (card.classList.contains('ui-b-card')) {
        const id = card.id || '';
        const idx = DESIGN_UIUX.findIndex(u => ('des-ui-' + u.id) === id);
        if (idx >= 0 && window._desUiItems && window._desUiItems[idx] && window._desUiItems[idx][0]) {
          const it = window._desUiItems[idx][0];
          const src = it.src || it.img || it.mobImg || '';
          const isPhone = !!it.isPhone || DESIGN_UIUX[idx].mode === 'mobile';
          return { src, kind: isPhone ? 'phone' : 'desk' };
        }
      }
      if (card.classList.contains('eng-card') && (card.id || '').startsWith('eui-card-')) {
        const titleEl = card.querySelector('h3');
        const t = titleEl ? titleEl.textContent.trim() : '';
        const p = (typeof ENG_UI_PROJECTS !== 'undefined') ? ENG_UI_PROJECTS.find(x => t && x.title.toUpperCase() === t.toUpperCase()) : null;
        if (p && p.screens && p.screens[0]) {
          const defIdx = (typeof defaultEngUiIndex === 'function') ? defaultEngUiIndex(p) : 0;
          const sc = p.screens[defIdx] || p.screens[0];
          return { src: sc.img, kind: sc.isPhone ? 'phone' : 'desk' };
        }
      }
      if (card.classList.contains('eng-card') && (card.id || '').startsWith('fe-card-')) {
        const fid = card.id.replace('fe-card-', '');
        const p = (typeof ENG_FRONTEND_PROJECTS !== 'undefined') ? ENG_FRONTEND_PROJECTS.find(x => x.id === fid) : null;
        if (p && p.frames && p.frames[0]) {
          return { src: p.frames[0].img, kind: 'desk' };
        }
      }
      if (card.classList.contains('ts-card')) {
        if (card.id === 'tech-card-clarity') return { src: CLARITY_ICON, kind: 'logo' };
        if (card.id === 'tech-card-pm') return { src: PM_ICON, kind: 'logo' };
        if (card.id === 'tech-card-pp') return { src: '', kind: 'monogram', code: 'P', label: 'PALPET' };
      }
      if (card.classList.contains('brand-bento-block')) {
        const im = card.querySelector('.b-gal-card img');
        if (im && im.src) return { src: im.src, kind: 'cover' };
      }
      const anyImg = card.querySelector('img');
      return { src: anyImg ? anyImg.src : '', kind: 'cover' };
    }

    function buildMobileKnowMoreGrids() {
      closeKmSheet();
      const wrap = document.getElementById('tracks-wrap');
      if (!wrap) return;
      wrap.querySelectorAll('.km-mobile-grid').forEach(g => g.remove());

      const stages = wrap.querySelectorAll('.cat-stage');
      stages.forEach(stage => {
        const cards = [...stage.querySelectorAll(':scope > .brand-bento-block, :scope > .ui-b-card, :scope > .ts-card, :scope > .eng-card')];
        if (!cards.length) return;
        const grid = document.createElement('div');
        grid.className = 'km-mobile-grid';

        cards.forEach((card, i) => {
          const titleEl = card.querySelector('h3');
          const title = titleEl ? titleEl.textContent.trim() : ('PROJECT ' + (i + 1));
          const kickerEl = card.querySelector('.ts-eyebrow, .font-mono');
          let kicker = kickerEl ? kickerEl.textContent.trim() : '';
          if (kicker.length > 34) kicker = kicker.slice(0, 34).trim();
          const numBadge = String(i + 1).padStart(2, '0');
          const thumbInfo = _getKmThumbForCard(card);

          card.classList.add('km-collapsed-inline');

          const tile = document.createElement('div');
          tile.className = 'km-card';
          let thumbHtml = '';
          let thumbCls = '';
          if (thumbInfo.kind === 'logo' && thumbInfo.src) {
            thumbCls = 'km-is-logo';
            thumbHtml = `<img src="${thumbInfo.src}" alt="${title}" loading="lazy" />`;
          } else if (thumbInfo.kind === 'monogram') {
            thumbCls = 'km-is-logo';
            thumbHtml = `<div class="km-logo-monogram"><b class="font-display">${thumbInfo.code}</b><span class="font-mono">${thumbInfo.label}</span></div>`;
          } else if (thumbInfo.kind === 'phone' && thumbInfo.src) {
            thumbCls = 'km-is-phone';
            thumbHtml = `<div class="km-mini-phone"><img src="${thumbInfo.src}" alt="${title}" loading="lazy" /></div>`;
          } else if (thumbInfo.kind === 'desk' && thumbInfo.src) {
            thumbCls = 'km-is-desk';
            thumbHtml = `<div class="km-mini-desk"><div class="km-mini-desk-bar"><i></i><i></i><i></i></div><div class="km-mini-desk-body"><img src="${thumbInfo.src}" alt="${title}" loading="lazy" /></div></div>`;
          } else if (thumbInfo.src) {
            thumbHtml = `<img src="${thumbInfo.src}" alt="${title}" loading="lazy" />`;
          } else {
            thumbCls = 'km-is-logo';
            thumbHtml = `<div class="km-logo-monogram"><b class="font-display">${title.slice(0,2)}</b><span class="font-mono">PROJECT</span></div>`;
          }
          tile.innerHTML = `
            <div class="km-thumb ${thumbCls}">
              ${thumbHtml}
              <span class="km-thumb-badge font-mono">${numBadge}</span>
            </div>
            <div class="km-body">
              <div class="km-kicker font-mono">${kicker || 'CASE STUDY'}</div>
              <div class="km-title font-display">${title}</div>
              <button type="button" class="km-btn font-mono">View</button>
            </div>`;
          tile.addEventListener('click', () => openKmSheetByNode(card, title));
          grid.appendChild(tile);
        });

        const hdr = stage.querySelector(':scope > .cat-header, :scope > .eng-all-sec-head');
        if (hdr) hdr.insertAdjacentElement('afterend', grid);
        else stage.insertBefore(grid, stage.firstChild);
      });
    }

    function renderWorld(mode) {
      const isEng = mode === 'eng';
      const d = data[mode];
      syncContactSection(mode);
      const tip = isEng ? 'Switch to Design' : 'Switch to Software';
      document.getElementById('pebble-tooltip').textContent = tip;
      document.getElementById('pebble-switch-btn').setAttribute('aria-label', tip);
      syncThemeControls();

      const introSec = document.getElementById('intro-section');
      introSec.classList.remove('play');
      document.getElementById('intro-left').innerHTML = `
        <div class="blur-snap font-mono" style="font-size:11px;letter-spacing:0.22em;opacity:0.62;margin-bottom:14px;">${d.kicker}</div>
        <h1 class="intro-h1 font-display">
          <span class="blur-snap d1">${d.lines[0]}</span>
          <span class="blur-snap d2">${d.lines[1]}</span>
          <span class="blur-snap d3">${d.lines[2]}</span>
        </h1>
        <p class="blur-snap d4 intro-bio">${d.bio}</p>
        <div class="laser-rule"></div>
        <div class="exp-row">
          ${d.exp.map(e => `
            <div>
              <div class="exp-val font-display">${e.val}</div>
              <div class="exp-key font-mono">${e.key}</div>
              <div class="exp-desc">${e.desc}</div>
            </div>`).join('')}
        </div>`;
      void introSec.offsetWidth;
      requestAnimationFrame(() => introSec.classList.add('play'));

      document.getElementById('filter-list').innerHTML = d.filters.map(f => {
        const customCounts = { logos: DESIGN_LOGOS.length, ui: DESIGN_UIUX.length, identity: DESIGN_BRANDS.length, posters: DESIGN_POSTERS.length, social: DESIGN_SOCIAL.length };
        const matched = f.key === 'all' ? d.projects : d.projects.filter(p => p.catKey === f.key);
        const engLive = {
          fullstack: [
            { src: CLARITY_ICON, kind: 'logo', monoCls: 'no-invert', alt: TECH_PROJECTS.clarity.title },
            { src: CLARITY_UI_4, kind: 'img', alt: 'Clarity HR Dashboard' },
            { src: PALPET_UI_1, kind: 'portrait', alt: 'PalPet App' },
            { src: CLARITY_UI_8, kind: 'img', alt: 'Clarity Candidates' }
          ],
          frontend: ENG_FRONTEND_PROJECTS.flatMap(p => p.frames.slice(0, 2).map(fr => ({ src: fr.img, kind: 'img', alt: p.title }))),
          mobile: [
            { src: PM_ICON, kind: 'logo', monoCls: 'no-invert', alt: TECH_PROJECTS.pm.title },
            { src: PM_DSK_1, kind: 'img', alt: 'Pocket Mouse Dashboard' },
            { src: PM_MOB_1, kind: 'portrait', alt: 'Pocket Mouse Trackpad' },
            { src: PM_DSK_2, kind: 'img', alt: 'Pocket Mouse Devices' }
          ],
          uiux: ENG_UI_PROJECTS.map(p => {
            const deskSc = p.screens.find(s => !s.isPhone);
            const mobSc = p.screens.find(s => s.isPhone);
            if (deskSc && mobSc) return { kind: 'ui-dual', deskSrc: deskSc.img, mobSrc: mobSc.img, src: deskSc.img, alt: p.title };
            if (deskSc) return { kind: 'ui-desk', src: deskSc.img, alt: p.title };
            if (mobSc) return { kind: 'ui-phone', src: mobSc.img, alt: p.title };
            return null;
          }).filter(Boolean)
        };
        const engCounts = {
          fullstack: 2,
          frontend: ENG_FRONTEND_PROJECTS.length,
          mobile: 1,
          uiux: ENG_UI_PROJECTS.length,
          all: 2 + ENG_FRONTEND_PROJECTS.length + 1 + ENG_UI_PROJECTS.length
        };
        const realCount = mode === 'design'
          ? (f.key === 'all' ? (DESIGN_BRANDS.length + DESIGN_LOGOS.length + DESIGN_POSTERS.length + DESIGN_SOCIAL.length + DESIGN_UIUX.length) : (customCounts[f.key] ?? matched.length))
          : (engCounts[f.key] ?? 0);
        const cStr = realCount < 10 ? `(0${realCount})` : `(${realCount})`;
        const stripItems = (() => {
          const uniq = arr => arr.filter((v, i, a) => {
            if (!v) return false;
            const key = v.kind === 'badge' ? ('badge:' + v.code + ':' + v.label) : v.src;
            if (!key) return false;
            return a.findIndex(x => (x.kind === 'badge' ? ('badge:' + x.code + ':' + x.label) : x.src) === key) === i;
          });
          if (mode === 'design') {
            const brandMains = DESIGN_BRANDS.map(b => ({ src: b.gallery[0].src, kind: 'img', alt: b.name }));
            const logoMains = DESIGN_LOGOS.map(l => ({
              src: l.cover,
              kind: 'logo',
              monoCls: l.monoBadge ? 'mono-badge' : (l.monoSoft ? 'mono-soft' : ''),
              alt: l.name
            }));
            const posterMains = DESIGN_POSTERS.map(pt => ({ src: pt.img, kind: 'portrait', alt: pt.title }));
            const socialMains = DESIGN_SOCIAL.map(c => ({ src: c.slides[0].img, kind: 'portrait', alt: c.type }));
            const uiMains = DESIGN_UIUX.map(u => {
              if (u.mode === 'dual' && u.deskScreens && u.mobScreens) {
                return { kind: 'ui-dual', deskSrc: u.deskScreens[0].img, mobSrc: u.mobScreens[0].img, src: u.deskScreens[0].img, alt: u.title };
              }
              if (u.mode === 'desktop' && u.screens && u.screens[0]) {
                return { kind: 'ui-desk', src: u.screens[0].img, alt: u.title };
              }
              if (u.screens && u.screens[0]) {
                return { kind: 'ui-phone', src: u.screens[0].mobImg || u.screens[0].img, alt: u.title };
              }
              return null;
            }).filter(Boolean);
            if (f.key === 'identity') return uniq(brandMains).slice(0, 8);
            if (f.key === 'logos') return uniq(logoMains).slice(0, 8);
            if (f.key === 'posters') return uniq(posterMains).slice(0, 8);
            if (f.key === 'social') return uniq(socialMains).slice(0, 8);
            if (f.key === 'ui') return uniq(uiMains);
            return uniq([brandMains[0], logoMains[0], posterMains[0], socialMains[0], uiMains[0]].filter(Boolean));
          } else {
            if (f.key === 'all') {
              return uniq([
                engLive.fullstack[0],
                engLive.fullstack[1],
                engLive.frontend[0],
                engLive.mobile[0],
                ...engLive.uiux
              ].filter(Boolean)).slice(0, 8);
            }
            return uniq(engLive[f.key] || []).slice(0, 8);
          }
        })();
        return `
          <div class="filter-row ${activeFilter === f.key ? 'selected' : ''}" onclick="selectFilter('${f.key}')">
            <div class="filter-word-wrap">
              <span class="filter-word font-display">${f.word}</span>
            </div>
            <div class="filter-strip">
              <div class="filter-strip-track">
                ${stripItems.map(t => {
                  if (t.kind === 'ui-dual') {
                    return `<div class="strip-ui-dual" title="${t.alt}"><div class="strip-ui-desk"><div class="strip-ui-desk-bar"><i></i><i></i><i></i></div><img loading="lazy" decoding="async" src="${t.deskSrc}" alt="${t.alt} Desktop" /></div><div class="strip-ui-phone"><img loading="lazy" decoding="async" src="${t.mobSrc}" alt="${t.alt} Mobile" /></div></div>`;
                  }
                  if (t.kind === 'ui-desk') {
                    return `<div class="strip-ui-desk" title="${t.alt}"><div class="strip-ui-desk-bar"><i></i><i></i><i></i></div><img loading="lazy" decoding="async" src="${t.src}" alt="${t.alt}" /></div>`;
                  }
                  if (t.kind === 'ui-phone') {
                    return `<div class="strip-ui-phone" title="${t.alt}"><img loading="lazy" decoding="async" src="${t.src}" alt="${t.alt}" /></div>`;
                  }
                  if (t.kind === 'logo') {
                    return `<div class="strip-logo-tile"><img loading="lazy" decoding="async" class="${t.monoCls || ''}" src="${t.src}" alt="${t.alt}" /></div>`;
                  }
                  if (t.kind === 'badge') {
                    return `<div class="strip-badge-tile"><b class="font-display">${t.code}</b><span class="font-mono">${t.label}</span></div>`;
                  }
                  return `<img loading="lazy" decoding="async" class="${t.kind === 'portrait' ? 'strip-portrait' : ''}" src="${t.src}" alt="${t.alt}" />`;
                }).join('')}
              </div>
            </div>
            <div class="filter-right-meta font-mono">
              <span>${f.label}</span>
            </div>
          </div>`;
      }).join('');

      if (mode === 'eng' && activeFilter) {
        if (renderCustomEngCategory(activeFilter)) {
          buildMobileKnowMoreGrids();
          const doubled = d.partners.concat(d.partners);
          document.getElementById('partners-track').innerHTML = doubled.map(pt => `
            <div class="m-logo-card font-display">${pt.name} <span class="font-mono" style="font-size:10px;opacity:0.55;margin-left:8px;">${pt.yr}</span></div>`).join('');
          document.getElementById('quotes-track').innerHTML = doubled.map(pt => `
            <div class="m-quote-card">
              <div style="font-size:14px;line-height:1.55;opacity:0.9;">${pt.quote}</div>
              <div class="font-mono" style="font-size:10px;opacity:0.6;">${pt.name} • ${pt.person}</div>
            </div>`).join('');
          return;
        }
      }
      if (mode === 'design' && activeFilter) {
        if (renderCustomDesignCategory(activeFilter)) {
          buildMobileKnowMoreGrids();
          const doubled = d.partners.concat(d.partners);
          document.getElementById('partners-track').innerHTML = doubled.map(pt => `
            <div class="m-logo-card font-display">${pt.name} <span class="font-mono" style="font-size:10px;opacity:0.55;margin-left:8px;">${pt.yr}</span></div>`).join('');
          document.getElementById('quotes-track').innerHTML = doubled.map(pt => `
            <div class="m-quote-card">
              <div style="font-size:14px;line-height:1.55;opacity:0.9;">${pt.quote}</div>
              <div class="font-mono" style="font-size:10px;opacity:0.6;">${pt.name} • ${pt.person}</div>
            </div>`).join('');
          return;
        }
      }
      const list = !activeFilter
        ? []
        : (activeFilter === 'all' ? d.projects : d.projects.filter(p => p.catKey === activeFilter));

      document.getElementById('tracks-wrap').innerHTML = list.map((p, idx) => {
        const dockSide = idx % 2 === 0 ? 'left' : 'right';
        const detailSide = dockSide === 'left' ? 'on-right' : 'on-left';
        return `
          <section class="proj-track" data-dock="${dockSide}">
            <div class="proj-sticky">
              <div class="proj-media" id="media-${idx}">
                <img src="${p.img}" alt="${p.title}" />
              </div>
              <div class="proj-details ${detailSide}" id="details-${idx}">
                <div class="proj-num font-mono">${p.num}</div>
                <h2 class="proj-title font-display">${p.title}</h2>
                <p class="proj-desc">${p.desc}</p>
                <div class="proj-tags font-mono">
                  ${p.tags.map(t => `<span class="proj-tag">${t}</span>`).join('')}
                </div>
                <button class="proj-cta font-mono" type="button" onclick="toggleCaseStudy('${p.id}', ${idx})">
                  Explore Case Study ↗
                </button>
              </div>
            </div>
          </section>
          <div class="case-study-drawer" id="cs-${idx}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div class="font-mono" style="font-size:11px;opacity:0.6;">CASE STUDY // ${p.title}</div>
              <button type="button" onclick="toggleCaseStudy('${p.id}', ${idx})" style="background:none;border:1px solid rgba(128,128,128,0.35);color:inherit;padding:5px 14px;border-radius:9999px;cursor:pointer;" class="font-mono">Close ×</button>
            </div>
            <div class="cs-grid">
              <div><div class="font-mono" style="font-size:10px;opacity:0.55;margin-bottom:6px;">01 // PROBLEM</div><div style="font-size:14px;line-height:1.55;">${p.problem || p.desc}</div></div>
              <div><div class="font-mono" style="font-size:10px;opacity:0.55;margin-bottom:6px;">02 // SOLUTION</div><div style="font-size:14px;line-height:1.55;">${p.solution || p.desc}</div></div>
              <div><div class="font-mono" style="font-size:10px;opacity:0.55;margin-bottom:6px;">03 // DECISIONS</div><div style="font-size:14px;line-height:1.55;">${p.choices || p.tags.join(' • ')}</div></div>
            </div>
            <div class="cs-mockups">
              ${(p.mockups || [p.img, p.img, p.img]).map(m => `<img src="${m}" alt="${p.title} visual" />`).join('')}
            </div>
          </div>`;
      }).join('');

      cardStates = list.map(() => ({ p: 0 }));

      const doubled = d.partners.concat(d.partners);
      document.getElementById('partners-track').innerHTML = doubled.map(pt => `
        <div class="m-logo-card font-display">${pt.name} <span class="font-mono" style="font-size:10px;opacity:0.55;margin-left:8px;">${pt.yr}</span></div>`).join('');
      document.getElementById('quotes-track').innerHTML = doubled.map(pt => `
        <div class="m-quote-card">
          <div style="font-size:14px;line-height:1.55;opacity:0.9;">${pt.quote}</div>
          <div class="font-mono" style="font-size:10px;opacity:0.6;">${pt.name} • ${pt.person}</div>
        </div>`).join('');
    }

    function selectFilter(key) {
      dismissJumpBack();
      activeFilter = key;
      renderWorld(currentMode);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const target = document.querySelector('.cat-stage') || document.querySelector('.proj-track') || document.querySelector('.bento-wrap') || document.querySelector('.eng-card');
          if (!target) return;
          const rootRect = root.getBoundingClientRect();
          const tRect = target.getBoundingClientRect();
          const destTop = Math.max(0, (tRect.top - rootRect.top) + root.scrollTop - 88);
          root.scrollTo({ top: destTop, behavior: 'smooth' });
        }, 40);
      });
    }

    function toggleCaseStudy(id, idx) {
      const el = document.getElementById('cs-' + idx);
      if (!el) return;
      el.classList.toggle('open');
      if (el.classList.contains('open')) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function switchMode(targetMode, withBlur = true) {
      if (targetMode === currentMode) return;
      const overlay = document.getElementById('soft-blur-overlay');

      const apply = () => {
        currentMode = targetMode;
        activeFilter = null;
        try { window.location.hash = targetMode === 'gateway' ? '#/' : `#/${targetMode}`; } catch (e) {}

        const isGw = targetMode === 'gateway';
        document.getElementById('view-gateway').classList.toggle('hidden', !isGw);
        document.getElementById('view-world').classList.toggle('active', !isGw);
        document.getElementById('section-nav-bar').classList.toggle('show', !isGw);
        const mobNavEl = document.getElementById('mobile-section-nav');
        if (mobNavEl) mobNavEl.classList.toggle('show', !isGw);
        document.getElementById('theme-override-btn').classList.toggle('show', !isGw);

        root.scrollTo({ top: 0, behavior: 'instant' });

        if (isGw) {
          root.classList.toggle('dark-world', gwWorld === 'eng');
          document.getElementById('nav-logo-img').src = gwWorld === 'eng' ? WHITE_LOGO : BLACK_LOGO;
          const tip = gwWorld === 'design' ? 'Switch to Software' : 'Switch to Design';
          document.getElementById('pebble-tooltip').textContent = tip;
          document.getElementById('pebble-switch-btn').setAttribute('aria-label', tip);
          syncThemeControls();
        } else {
          gwWorld = targetMode;
          root.classList.toggle('dark-world', targetMode === 'eng');
          renderWorld(targetMode);
        }
      };

      if (!withBlur) { apply(); return; }
      overlay.classList.add('active');
      setTimeout(() => {
        apply();
        setTimeout(() => overlay.classList.remove('active'), 140);
      }, 380);
    }

    function closeModals() {
      document.getElementById('contact-modal').classList.remove('open');
    }
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2400);
    }

    document.getElementById('pebble-switch-btn').addEventListener('click', () => {
      if (currentMode === 'gateway') {
        toggleGatewayWorld();
      } else {
        switchMode(currentMode === 'design' ? 'eng' : 'design');
      }
    });
    document.getElementById('gw-enter-btn').addEventListener('click', () => switchMode(gwWorld));
    document.getElementById('nav-home-btn').addEventListener('click', () => switchMode('gateway'));
    function syncThemeControls() {
      const isDark = root.classList.contains('dark-world');
      document.getElementById('nav-logo-img').src = isDark ? WHITE_LOGO : BLACK_LOGO;
      document.getElementById('theme-tooltip').textContent = isDark ? 'Light Mode' : 'Dark Mode';
      document.getElementById('theme-icon-svg').innerHTML = isDark
        ? '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
      drawGwPebbleIcon();
    }

    document.getElementById('theme-override-btn').addEventListener('click', () => {
      root.classList.toggle('dark-world');
      syncThemeControls();
      void root.offsetHeight;
    });

    document.querySelectorAll('#section-nav-bar .snav-link').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
    document.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;
      const btn = event.target.closest('#mobile-section-nav [data-scroll]');
      if (!btn) return;
      const target = document.getElementById(btn.dataset.scroll);
      if (target) {
        const targetTop = target.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - 68;
        root.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
      document.querySelectorAll('#mobile-section-nav [data-scroll]').forEach(link => {
        link.classList.toggle('active', link === btn);
      });
    });

    function bindLedgerChips(id, single) {
      const wrap = document.getElementById(id);
      if (!wrap) return;
      wrap.querySelectorAll('.l-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          if (single) wrap.querySelectorAll('.l-chip').forEach(b => b.classList.remove('active'));
          btn.classList.toggle('active', single ? true : undefined);
        });
      });
    }
    bindLedgerChips('le-services', false);
    bindLedgerChips('le-timeline', true);
    bindLedgerChips('lc-topics', true);
    bindLedgerChips('lc-slots', true);

    document.getElementById('lm-email-btn').addEventListener('click', () => {
      document.getElementById('lm-email-btn').classList.add('active');
      document.getElementById('lm-call-btn').classList.remove('active');
      document.getElementById('ledger-email-form').style.display = 'block';
      document.getElementById('ledger-call-form').style.display = 'none';
    });
    document.getElementById('lm-call-btn').addEventListener('click', () => {
      document.getElementById('lm-call-btn').classList.add('active');
      document.getElementById('lm-email-btn').classList.remove('active');
      document.getElementById('ledger-call-form').style.display = 'block';
      document.getElementById('ledger-email-form').style.display = 'none';
    });

    document.getElementById('ledger-email-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const btn = form.querySelector('button[type="submit"]');
      const origTxt = btn ? btn.textContent : '';
      const services = [...document.querySelectorAll('#le-services .l-chip.active')].map(x => x.textContent).join(', ') || 'General';
      const timeline = document.querySelector('#le-timeline .l-chip.active')?.textContent || 'Flexible';
      const name = document.getElementById('le-name').value.trim();
      const email = document.getElementById('le-email').value.trim();
      const note = document.getElementById('le-note').value.trim();
      const worldTag = currentMode === 'eng' ? 'SOFTWARE' : 'DESIGN';
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      try {
        const res = await fetch('https://formspree.io/f/meakpley', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            _subject: `[${worldTag} INQUIRY] ${services} (${timeline}) | ${name}`,
            type: `${worldTag} Brief`,
            name, email, services, timeline, message: note || '-'
          })
        });
        if (res.ok) {
          showToast('Brief sent! I will reply soon.');
          form.reset();
        } else {
          showToast('Could not send. Please try again.');
        }
      } catch (err) {
        showToast('Network error. Please try again.');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = origTxt; }
      }
    });

    document.getElementById('ledger-call-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const btn = form.querySelector('button[type="submit"]');
      const origTxt = btn ? btn.textContent : '';
      const topic = document.querySelector('#lc-topics .l-chip.active')?.textContent || 'Discovery';
      const slot = document.querySelector('#lc-slots .l-chip.active')?.textContent || 'Flexible';
      const name = document.getElementById('lc-name').value.trim();
      const email = document.getElementById('lc-email').value.trim();
      const worldTag = currentMode === 'eng' ? 'SOFTWARE' : 'DESIGN';
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      try {
        const res = await fetch('https://formspree.io/f/meakpley', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            _subject: `[${worldTag} CALL] ${topic} (${slot}) | ${name}`,
            type: `${worldTag} Call Request`,
            name, email, topic, preferred_slot_gmt3: slot
          })
        });
        if (res.ok) {
          showToast('Call request sent for ' + slot + '!');
          form.reset();
        } else {
          showToast('Could not send. Please try again.');
        }
      } catch (err) {
        showToast('Network error. Please try again.');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = origTxt; }
      }
    });

    root.classList.add('dark-world');
    document.getElementById('nav-logo-img').src = WHITE_LOGO;
    syncThemeControls();
    const h = window.location.hash;
    if (h === '#/design') switchMode('design', false);
    else if (h === '#/eng') switchMode('eng', false);
    requestAnimationFrame(tick);
