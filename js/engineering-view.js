function renderTechShowcaseCard(key) {
      const p = TECH_PROJECTS[key];
      if (!p) return '';
      const badgeInner = p.badgeType === 'img'
        ? `<img src="${p.badgeImg || PM_ICON}" alt="${p.title}" />`
        : `<span class="font-display">${p.badgeText}</span>`;
      const rightCol = p.surveyStats
        ? `<div class="ts-box">
             <div class="ts-label font-mono">Primary Research Findings (Survey n=100)</div>
             ${p.surveyStats.map(st => `
               <div class="ts-stat-row">
                 <div class="ts-stat-head"><span>${st.label}</span><strong class="font-mono">${st.val}</strong></div>
                 <div class="ts-stat-track"><div class="ts-stat-fill" style="width:${st.pct}%;"></div></div>
               </div>`).join('')}
           </div>`
        : `<div class="ts-box">
             <div class="ts-label font-mono">Verified Engineering Highlights</div>
             <ul style="margin:0;padding-left:18px;font-size:12.5px;line-height:1.7;">
               ${p.overview.highlights.map(h => `<li>${h}</li>`).join('')}
             </ul>
           </div>`;

      return `
        <section class="ts-card" id="tech-card-${p.id}">
          <div class="ts-head">
            <div class="ts-id">
              <div class="ts-badge">${badgeInner}</div>
              <div>
                <div class="ts-eyebrow font-mono">${p.num} // ${p.eyebrow}</div>
                <h3 class="ts-title font-display">${p.title}</h3>
              </div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <button type="button" class="ts-btn-pill solid font-mono" onclick="jumpToUiProject('${p.id}','${p.title.replace(/'/g,"\'")}','${p.catKey}','tech-card-${p.id}')">View UI ↗</button>
              <a href="${p.repoUrl || 'https://github.com/1nader1'}" target="_blank" rel="noopener noreferrer" class="ts-btn-pill font-mono">GitHub ↗</a>
            </div>
          </div>

          <div class="ts-metrics">
            ${p.metrics.map(m => `<div class="ts-metric"><div class="ts-metric-k font-mono">${m.k}</div><div class="ts-metric-v font-display">${m.v}</div></div>`).join('')}
          </div>

          <div class="ts-tabs" role="tablist">
            <button type="button" class="ts-tab font-mono active" onclick="switchTechTab('${p.id}','overview',this)">01 // Overview</button>
            <button type="button" class="ts-tab font-mono" onclick="switchTechTab('${p.id}','arch',this)">02 // Architecture</button>
            <button type="button" class="ts-tab font-mono" onclick="switchTechTab('${p.id}','data',this)">03 // ${p.dataTabLabel}</button>
            <button type="button" class="ts-tab font-mono" onclick="switchTechTab('${p.id}','adr',this)">04 // Decisions</button>
          </div>

          <div class="ts-panel active" id="ts-panel-${p.id}-overview">
            <div class="ts-ov-grid">
              <div>
                <div class="ts-box"><div class="ts-label font-mono">Problem</div><p class="ts-text">${p.overview.problem}</p></div>
                <div class="ts-box" style="margin-bottom:0;"><div class="ts-label font-mono">Solution &amp; Architecture</div><p class="ts-text">${p.overview.solution}</p></div>
              </div>
              <div>
                ${rightCol}
                <div class="ts-box" style="margin-bottom:0;">
                  <div class="ts-label font-mono">Core Stack &amp; Patterns</div>
                  <div class="ts-pills font-mono">${p.overview.stack.map(s => `<span class="ts-pill">${s}</span>`).join('')}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="ts-panel" id="ts-panel-${p.id}-arch">
            <div class="ts-arch-grid">
              <div class="ts-diagram">
                <div class="ts-label font-mono" style="margin-bottom:10px;">INTERACTIVE DIAGRAM: ${p.archTitle}</div>
                <svg viewBox="0 0 724 206" width="100%" style="min-width:540px;display:block;">
                  <defs>
                    <marker id="ts-arr-${p.id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.6" />
                    </marker>
                  </defs>
                  ${p.archEdges.map(d => `<path class="ts-edge" d="${d}" marker-end="url(#ts-arr-${p.id})" />`).join('')}
                  ${p.archNodes.map((n, ni) => `
                    <g class="ts-node ${ni===0?'active':''}" id="ts-node-${p.id}-${ni}" onclick="selectTechNode('${p.id}',${ni})">
                      <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" />
                      <text class="n-t" x="${n.x + n.w/2}" y="${n.y + 28}" text-anchor="middle">${n.title}</text>
                      <text class="n-s" x="${n.x + n.w/2}" y="${n.y + 46}" text-anchor="middle">${n.sub}</text>
                    </g>`).join('')}
                </svg>
              </div>
              <div class="ts-inspector" id="ts-insp-${p.id}"></div>
            </div>
          </div>

          <div class="ts-panel" id="ts-panel-${p.id}-data">
            <div class="ts-data-grid">
              <div>
                <div class="ts-label font-mono" style="margin-bottom:8px;">${p.dataLabel}</div>
                <pre class="ts-code">${escapeTsHtml(p.dataCode)}</pre>
              </div>
              <div class="ts-box" style="margin-bottom:0;overflow-x:auto;">
                <div class="ts-label font-mono" style="margin-bottom:8px;">${p.tableTitle}</div>
                <table class="ts-tbl">
                  <thead><tr><th>Name</th><th>${p.tableCol2}</th><th>Details</th></tr></thead>
                  <tbody>${p.dataRows.map(r => `<tr><td class="font-mono" style="font-weight:700;">${r.op}</td><td class="font-mono" style="font-size:10px;opacity:0.75;">${r.dir}</td><td>${r.note}</td></tr>`).join('')}</tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="ts-panel" id="ts-panel-${p.id}-adr">
            <div class="ts-adr-grid">
              ${p.adrs.map(a => `
                <article class="ts-adr">
                  <div class="ts-eyebrow font-mono">${a.num}</div>
                  <h4 class="font-display" style="margin:0;font-size:14.5px;font-weight:800;line-height:1.35;">${a.title}</h4>
                  <p class="ts-text" style="font-size:12.5px;">${a.why}</p>
                  <div class="ts-adr-alt font-mono">${a.alt}</div>
                </article>`).join('')}
            </div>
          </div>
        </section>`;
    }

    function switchTechTab(key, tabKey, btn) {
      const card = document.getElementById('tech-card-' + key);
      if (!card) return;
      card.querySelectorAll('.ts-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      card.querySelectorAll('.ts-panel').forEach(panel => panel.classList.remove('active'));
      const target = document.getElementById(`ts-panel-${key}-${tabKey}`);
      if (target) target.classList.add('active');
    }

    function selectTechNode(key, ni) {
      const p = TECH_PROJECTS[key];
      if (!p) return;
      const n = p.archNodes[ni];
      p.archNodes.forEach((_, i) => {
        const el = document.getElementById(`ts-node-${key}-${i}`);
        if (el) el.classList.toggle('active', i === ni);
      });
      const insp = document.getElementById(`ts-insp-${key}`);
      if (insp) {
        insp.innerHTML = `
          <div class="ts-label font-mono">SELECTED NODE // ${n.sub}</div>
          <div class="font-display" style="font-size:16px;font-weight:800;margin:4px 0 8px;">${n.title}</div>
          <p class="ts-text" style="font-size:12.5px;margin-bottom:12px;">${n.desc}</p>
          <div class="font-mono" style="padding-top:10px;border-top:1px solid var(--ts-border);font-size:10.5px;display:grid;gap:6px;">
            <div><strong>Module:</strong> ${n.role}</div>
            <div><strong>Contract:</strong> ${n.protocol}</div>
            <div><strong>Behavior:</strong> ${n.edgeCase}</div>
          </div>`;
      }
    }

    let navReturn = null;
    function showJumpBack(label) {
      const pill = document.getElementById('jump-back-pill');
      const txt = document.getElementById('jump-back-text');
      if (pill && txt) {
        txt.textContent = `← Back to ${label}`;
        pill.classList.add('show');
      }
    }
    function dismissJumpBack() {
      navReturn = null;
      const pill = document.getElementById('jump-back-pill');
      if (pill) pill.classList.remove('show');
    }
    function scrollToElementWithPulse(elId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(elId);
          if (!el) return;
          const rootRect = root.getBoundingClientRect();
          const tRect = el.getBoundingClientRect();
          const destTop = Math.max(0, (tRect.top - rootRect.top) + root.scrollTop - 92);
          root.scrollTo({ top: destTop, behavior: 'smooth' });
          el.classList.remove('pulse-target');
          void el.offsetWidth;
          el.classList.add('pulse-target');
        }, 90);
      });
    }
    function jumpToUiProject(projKey, fromLabel, fromFilter, fromAnchorId) {
      navReturn = { mode: currentMode, filter: activeFilter || fromFilter, anchorId: fromAnchorId, label: fromLabel };
      showJumpBack(fromLabel);
      activeFilter = 'uiux';
      renderWorld('eng');
      scrollToElementWithPulse('eui-card-' + projKey);
    }
    function jumpToTechProject(projKey, fromLabel, fromMode, fromFilter, fromAnchorId) {
      const p = TECH_PROJECTS[projKey];
      if (!p) return;
      navReturn = { mode: fromMode, filter: fromFilter, anchorId: fromAnchorId, label: fromLabel };
      showJumpBack(fromLabel);
      const navigate = () => {
        activeFilter = p.catKey;
        renderWorld('eng');
        scrollToElementWithPulse('tech-card-' + projKey);
      };
      if (currentMode !== 'eng') {
        switchMode('eng', true);
        setTimeout(navigate, 440);
      } else {
        navigate();
      }
    }
    function executeJumpBack() {
      if (!navReturn) return;
      const ret = navReturn;
      dismissJumpBack();
      const applyBack = () => {
        activeFilter = ret.filter;
        renderWorld(ret.mode);
        scrollToElementWithPulse(ret.anchorId);
      };
      if (currentMode !== ret.mode) {
        switchMode(ret.mode, true);
        setTimeout(applyBack, 440);
      } else {
        applyBack();
      }
    }

    function renderCustomEngCategory(catKey) {
      const wrap = document.getElementById('tracks-wrap');
      if (catKey === 'fullstack') {
        wrap.innerHTML = `<div class="cat-stage"><div class="cat-header"><div><div class="font-mono" style="font-size:10px;opacity:0.6;">01 // SYSTEMS, APIS &amp; AI</div><h2 class="font-display" style="margin:4px 0 0;font-size:clamp(1.8rem,3.6vw,2.8rem);">FULL-STACK</h2></div></div>${renderTechShowcaseCard('clarity')}${renderTechShowcaseCard('pp')}</div>`;
        selectTechNode('clarity', 0);
        selectTechNode('clarity', 0); selectTechNode('pp', 0);
        return true;
      }
      if (catKey === 'frontend') {
        wrap.innerHTML = `<div class="cat-stage"><div class="cat-header"><div><div class="font-mono" style="font-size:10px;opacity:0.6;">02 // INTERACTIVE WEB &amp; 3D</div><h2 class="font-display" style="margin:4px 0 0;font-size:clamp(1.8rem,3.6vw,2.8rem);">FRONT-END</h2></div></div>${ENG_FRONTEND_PROJECTS.map((p, idx) => `
          <div class="eng-card" id="fe-card-${p.id}" style="margin-bottom:22px;">
            <div class="eng-head">
              <div class="eng-id">
                <div class="eng-logo font-display">${p.badge}</div>
                <div>
                  <div class="font-mono" style="font-size:10px;opacity:0.62;">${p.num} // ${p.eyebrow}</div>
                  <h3 class="font-display" style="margin:2px 0 0;font-size:22px;">${p.title}</h3>
                </div>
              </div>
              <div class="eng-links">
                ${p.liveUrl ? `<button type="button" class="eng-link solid font-mono" onclick="openFeLiveModal('${p.liveUrl}','${p.title.replace(/'/g,"\'")}')">Expand Live ⤢</button>` : `<button type="button" class="eng-link solid font-mono" onclick="openFeCurrentLb(${idx})">Expand ⤢</button>`}
                ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="eng-link font-mono">Live Site ↗</a>` : ''}
                <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="eng-link font-mono">GitHub ↗</a>
              </div>
            </div>
            <div class="eng-split" style="align-items:start;">
              <div class="nar-box">
                <div class="nar-item"><div class="nar-label font-mono">Overview &amp; Goal</div><div style="font-size:13px;opacity:0.86;">${p.overview}</div></div>
                <div class="nar-item"><div class="nar-label font-mono">Engineering &amp; Motion</div><div style="font-size:13px;opacity:0.86;">${p.engineering}</div></div>
                <div class="nar-item"><div class="nar-label font-mono">Key Details</div>
                  <ul style="margin:4px 0 0;padding-left:16px;font-size:12px;line-height:1.65;opacity:0.84;">
                    ${p.highlights.map(h => `<li>${h}</li>`).join('')}
                  </ul>
                </div>
                <div><div class="nar-label font-mono">Tech Stack</div><div class="stack-row font-mono">${p.stack.map(st => `<span class="stack-pill">${st}</span>`).join('')}</div></div>
              </div>
              <div>
                <div class="fe-chrome">
                  <div class="fe-tabs">
                    ${p.liveUrl ? `<button type="button" class="cat-btn active" id="fe-btn-live-${idx}" onclick="setFeMode(${idx},'live')">● Live Preview</button>` : ''}
                    <button type="button" class="cat-btn ${p.liveUrl ? '' : 'active'}" id="fe-btn-frames-${idx}" onclick="setFeMode(${idx},'frames')">Frames (${p.frames.length})</button>
                  </div>
                  <span class="font-mono" style="font-size:10px;opacity:0.58;" id="fe-status-${idx}">${p.liveUrl ? 'Interactive embed • zero video bloat' : 'Extracted from real build video'}</span>
                </div>
                <div class="fe-stage" id="fe-stage-${idx}"></div>
                <div class="eui-tray-divider" id="fe-tray-wrap-${idx}" style="margin-top:10px;display:${p.liveUrl ? 'none' : 'block'};">
                  <div class="eng-mini-tray" style="margin-top:0;display:flex;flex-wrap:wrap;gap:6px;">
                    ${p.frames.map((fr, fi) => `<button type="button" class="eng-mini-chip font-mono ${fi===0?'active':''}" data-fi="${fi}" onclick="setFeFrame(${idx},${fi})">${fr.tag}</button>`).join('')}
                  </div>
                </div>
                <div class="fe-note font-mono">
                  <span>${p.note}</span>
                  ${p.liveUrl ? `<button type="button" class="eng-mini-chip font-mono" onclick="openFeLiveModal('${p.liveUrl}','${p.title.replace(/'/g,"\'")}')">Fullscreen ⤢</button>` : ''}
                </div>
              </div>
            </div>
          </div>`).join('')}</div>`;
        ENG_FRONTEND_PROJECTS.forEach((p, idx) => setFeMode(idx, p.liveUrl ? 'live' : 'frames'));
        return true;
      }
      if (catKey === 'mobile') {
        wrap.innerHTML = `<div class="cat-stage"><div class="cat-header"><div><div class="font-mono" style="font-size:10px;opacity:0.6;">03 // CROSS-PLATFORM &amp; LAN</div><h2 class="font-display" style="margin:4px 0 0;font-size:clamp(1.8rem,3.6vw,2.8rem);">MOBILE APP</h2></div></div>${renderTechShowcaseCard('pm')}</div>`;
        selectTechNode('pm', 0);
        return true;
      }
      if (catKey === 'uiux') {
        const renderGroupTray = (p, pIdx, g) => `
          <div class="eui-tray-divider">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="font-mono" style="font-size:9px;font-weight:700;opacity:0.78;letter-spacing:0.11em;white-space:nowrap;">${g.label}</span>
              <div style="flex:1;height:1px;background:currentColor;opacity:0.14;"></div>
            </div>
            <div class="eng-mini-tray" style="margin-top:0;display:flex;flex-wrap:wrap;gap:6px;">
              ${p.screens.slice(g.start, g.start + g.count).map((s, off) => {
                const si = g.start + off;
                return `<button type="button" class="eng-mini-chip font-mono ${si===0?'active':''}" data-si="${si}" onclick="setEngUiProj(${pIdx},${si})">${s.tag}</button>`;
              }).join('')}
            </div>
          </div>`;

        wrap.innerHTML = `<div class="cat-stage"><div class="cat-header"><div><div class="font-mono" style="font-size:10px;opacity:0.6;">04 // INTERFACES &amp; FLOWS</div><h2 class="font-display" style="margin:4px 0 0;font-size:clamp(1.8rem,3.6vw,2.8rem);">UI / UX</h2></div></div>${ENG_UI_PROJECTS.map((p, pIdx) => {
          let leftGroup = null, rightGroup = null;
          if (p.groups && p.groups.length === 2) {
            const sorted = [...p.groups].sort((a, b) => b.count - a.count);
            leftGroup = sorted[0];
            rightGroup = sorted[1];
          } else {
            leftGroup = { key: 'ALL', label: `SCREENS (${p.screens.length})`, start: 0, count: p.screens.length };
          }
          return `
          <div class="eng-card" id="eui-card-${p.title.includes('PALPET')?'pp':(p.title.includes('POCKET MOUSE')?'pm':(p.title.includes('CLARITY')?'clarity':pIdx))}" style="margin-bottom:22px;">
            <div class="eng-head">
              <div class="eng-id">
                <div class="eng-logo" style="overflow:hidden;">
                  ${p.logo ? `<img src="${p.logo}" alt="${p.title}" class="${(p.noMono || p.title.includes('POCKET MOUSE'))?'':'eng-logo-mono'}" style="width:${(p.noMono || p.title.includes('POCKET MOUSE'))?'100%':'76%'};height:${(p.noMono || p.title.includes('POCKET MOUSE'))?'100%':'76%'};object-fit:${(p.noMono || p.title.includes('POCKET MOUSE'))?'cover':'contain'};" />` : `<span class="font-display" style="font-weight:900;font-size:15px;letter-spacing:0.06em;">${p.monoBadgeText || 'UI'}</span>`}
                </div>
                <div>
                  <div class="font-mono" style="font-size:10px;opacity:0.6;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span>${p.num} // UI / UX ENGINEERING</span>
                    ${p.groups ? `<span id="eui-grp-${pIdx}" style="padding:2px 8px;border-radius:999px;border:1px solid currentColor;font-size:9px;opacity:0.9;">${p.groups[0].key}</span>` : ''}
                  </div>
                  <h3 class="font-display" style="margin:3px 0 0;font-size:21px;">${p.title}</h3>
                </div>
              </div>
              <div class="eng-links">
                ${p.title.includes('PALPET') ? `<button type="button" class="jump-cross-btn" onclick="jumpToTechProject('pp','PalPet UI','eng','uiux','eui-card-pp')">View Technical ↗</button>` : ''}
                ${p.title.includes('POCKET MOUSE') ? `<button type="button" class="jump-cross-btn" onclick="jumpToTechProject('pm','Pocket Mouse UI','eng','uiux','eui-card-pm')">View Technical ↗</button>` : ''}
                ${p.title.includes('CLARITY') ? `<button type="button" class="jump-cross-btn" onclick="jumpToTechProject('clarity','Clarity HR UI','eng','uiux','eui-card-clarity')">View Technical ↗</button>` : ''}
              </div>
            </div>
            <div class="eng-split" style="align-items:start;" id="eui-card-split-${pIdx}">
              <div style="display:flex;flex-direction:column;">
                <div class="nar-box">
                  <div class="nar-item"><div class="nar-label font-mono">Problem</div><div style="font-size:13px;opacity:0.84;">${p.problem}</div></div>
                  <div class="nar-item"><div class="nar-label font-mono">Solution &amp; Thinking</div><div style="font-size:13px;opacity:0.84;">${p.solution}</div></div>
                  <div><div class="nar-label font-mono">Tech &amp; Design Stack</div><div class="stack-row font-mono">${p.stack.map(st => `<span class="stack-pill">${st}</span>`).join('')}</div></div>
                </div>
                <div class="eui-tray-group" data-card="${pIdx}">
                  ${renderGroupTray(p, pIdx, leftGroup)}
                </div>
              </div>
              <div style="display:flex;flex-direction:column;">
                <div class="ui-b-stage" id="eui-box-${pIdx}" style="cursor:zoom-in;" onclick="const im=this.querySelector('img');if(im)openLightbox(im.src, '${p.title.replace(/'/g,"\'")}', '${p.sub.replace(/'/g,"\'")}');"></div>
                ${rightGroup ? `<div class="eui-tray-group" data-card="${pIdx}">${renderGroupTray(p, pIdx, rightGroup)}</div>` : ''}
              </div>
            </div>
          </div>`;
        }).join('')}</div>`;
        ENG_UI_PROJECTS.forEach((p, pIdx) => setEngUiProj(pIdx, defaultEngUiIndex(p)));
        return true;
      }
      if (catKey === 'all') {
        const blocks = [
          { key: 'fullstack', num: '01', title: 'FULL-STACK', sub: 'Systems, APIs & AI', anim: 'anim-fs' },
          { key: 'frontend',  num: '02', title: 'FRONT-END',  sub: 'Interactive Web & 3D', anim: 'anim-fe' },
          { key: 'mobile',    num: '03', title: 'MOBILE APP', sub: 'Cross-Platform & LAN', anim: 'anim-mob' },
          { key: 'uiux',      num: '04', title: 'UI / UX',    sub: 'Interfaces & Flows', anim: 'anim-eui' }
        ];
        const container = document.createElement('div');
        container.className = 'eng-all-wrap';
        blocks.forEach(b => {
          renderCustomEngCategory(b.key);
          const sec = wrap.firstElementChild;
          if (sec) {
            sec.classList.add('anim-block', b.anim, 'in-view');
            container.appendChild(sec);
          }
        });
        wrap.innerHTML = '';
        wrap.appendChild(container);
        if (document.getElementById('ts-insp-clarity')) selectTechNode('clarity', 0);
        if (document.getElementById('ts-insp-pp')) selectTechNode('pp', 0);
        if (document.getElementById('ts-insp-pm')) selectTechNode('pm', 0);
        ENG_UI_PROJECTS.forEach((p, pIdx) => { if (document.getElementById('eui-box-' + pIdx)) setEngUiProj(pIdx, defaultEngUiIndex(p)); });
        ENG_FRONTEND_PROJECTS.forEach((p, idx) => { if (document.getElementById('fe-stage-' + idx)) setFeMode(idx, 'frames'); });
        observeAllBlocks();
        return true;
      }
      return false;
    }

    function syncContactSection(mode) {
      const isEng = mode === 'eng';
      const services = isEng
        ? ['Website', 'Application', 'UI / UX']
        : ['Logo', 'Branding', 'Social Media', 'UI / UX'];
      const topics = isEng
        ? ['Website / App Scope', 'Engineering Sprint', 'Hiring / Role']
        : ['Logo & Brand Discovery', 'Social & UI Review', 'Creative Retainer'];
      const links = isEng
        ? [
            { label: 'LinkedIn ↗', url: 'https://www.linkedin.com/in/nader-rizq/' },
            { label: 'GitHub ↗', url: 'https://github.com/1nader1' }
          ]
        : [
            { label: 'Behance ↗', url: 'https://www.behance.net/nadernizar1' },
            { label: 'Instagram ↗', url: 'https://www.instagram.com/1qnp1/' }
          ];

      const srvWrap = document.getElementById('le-services');
      if (srvWrap) {
        srvWrap.innerHTML = services.map((s, i) => `<button type="button" class="l-chip ${i===0?'active':''}">${s}</button>`).join('');
        bindLedgerChips('le-services', false);
      }
      const topWrap = document.getElementById('lc-topics');
      if (topWrap) {
        topWrap.innerHTML = topics.map((t, i) => `<button type="button" class="l-chip ${i===0?'active':''}">${t}</button>`).join('');
        bindLedgerChips('lc-topics', true);
      }
      const lnkWrap = document.getElementById('contact-social-links');
      if (lnkWrap) {
        lnkWrap.innerHTML = links.map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="l-chip" style="text-decoration:none;">${l.label}</a>`).join('');
      }
    }
