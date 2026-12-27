function initAllLogoGrids(scope) {
      (scope || document).querySelectorAll('.loupe-stage').forEach(buildRealLogoGeometry);
    }
    function toggleLogoGridsBtn(btn) {
      const grids = document.querySelectorAll('.loupe-grid');
      if (!grids.length) return;
      let on = false;
      grids.forEach(g => { on = g.classList.toggle('force-grids'); });
      initAllLogoGrids(document);
      if (btn) btn.textContent = on ? 'Hover Only' : 'Show All Grids';
    }

    function openLogoVersionsModal(idx) {
      const l = DESIGN_LOGOS[idx];
      if (!l) return;
      document.getElementById('lv-meta').textContent = `${l.type} • ${l.yr} • ${l.versions.length} ${l.versions.length === 1 ? 'VERSION' : 'VERSIONS'} • MONOCHROME`;
      document.getElementById('lv-title').textContent = l.name;
      document.getElementById('lv-story').textContent = l.story;
      document.getElementById('lv-grid').innerHTML = l.versions.map(v => `
        <div class="lv-item">
          <div class="lv-stage"><img class="${v.monoBadge ? 'mono-badge' : (v.monoSoft ? 'mono-soft' : '')}" src="${v.img}" alt="${l.name} | ${v.label}" /></div>
          <div class="font-mono" style="font-size:10px;opacity:0.7;letter-spacing:0.12em;text-transform:uppercase;">${v.label}</div>
        </div>`).join('');
      document.getElementById('logo-versions-modal').classList.add('open');
    }
    let _lbGallery = [];
    let _lbIdx = 0;
    function renderLbCurrent() {
      const item = _lbGallery[_lbIdx];
      if (!item) return;
      const box = document.getElementById('lb-card-box');
      const img = document.getElementById('lb-p-img');
      const tit = document.getElementById('lb-p-title');
      const ctr = document.getElementById('lb-counter');
      const prevBtn = document.getElementById('lb-prev-btn');
      const nextBtn = document.getElementById('lb-next-btn');
      document.getElementById('lb-p-tag').textContent = item.tag || '';
      document.getElementById('lb-p-spec').textContent = item.spec || '';
      const multi = _lbGallery.length > 1;
      if (ctr) ctr.textContent = multi ? `${_lbIdx + 1} / ${_lbGallery.length}` : '';
      if (prevBtn) prevBtn.classList.toggle('show', multi);
      if (nextBtn) nextBtn.classList.toggle('show', multi);
      if (item.img) {
        box.style.maxWidth = '920px';
        box.style.aspectRatio = 'auto';
        img.src = item.img;
        img.alt = item.title || '';
        img.style.display = 'block';
        tit.textContent = '';
        tit.style.display = 'none';
      } else {
        box.style.maxWidth = '430px';
        box.style.aspectRatio = '3 / 4.2';
        img.style.display = 'none';
        tit.style.display = 'block';
        tit.textContent = item.title || '';
      }
    }
    function openGalleryLb(items, startIdx) {
      if (!items || !items.length) return;
      _lbGallery = items;
      _lbIdx = Math.max(0, Math.min(items.length - 1, startIdx || 0));
      renderLbCurrent();
      document.getElementById('poster-lightbox').classList.add('open');
    }
    function stepPosterLb(dir) {
      if (_lbGallery.length <= 1) return;
      _lbIdx = (_lbIdx + dir + _lbGallery.length) % _lbGallery.length;
      renderLbCurrent();
    }
    function closePosterLb() {
      document.getElementById('poster-lightbox').classList.remove('open');
    }
    function openPosterLb(tag, title, spec, imgSrc) {
      openGalleryLb([{ tag, title, spec, img: imgSrc }], 0);
    }
    function fitFrameToImage(frameEl, imgEl, kind) {
      if (!frameEl || !imgEl) return;
      const apply = () => {
        const w = imgEl.naturalWidth, h = imgEl.naturalHeight;
        if (!w || !h) return;
        let r = w / h;
        if (kind === 'desktop') r = Math.max(1.25, Math.min(2.15, r));
        else if (kind === 'mobile') r = Math.max(0.42, Math.min(0.58, r));
        frameEl.style.aspectRatio = r.toFixed(4);
      };
      if (imgEl.complete && imgEl.naturalWidth) apply();
      else imgEl.addEventListener('load', apply, { once: true });
    }

    let socialSlideIdx = { car_nisaq: 0, car_pm: 0, car_radiance: 0, car_weblixity: 0 };
    function stepSocial(id, dir) {
      const item = DESIGN_SOCIAL.find(s => s.id === id);
      if (!item) return;
      const curIdx = Number.isFinite(socialSlideIdx[id]) ? socialSlideIdx[id] : 0;
      socialSlideIdx[id] = (curIdx + dir + item.slides.length) % item.slides.length;
      const sl = item.slides[socialSlideIdx[id]];
      const el = document.getElementById('sv-' + id);
      if (!el) return;
      el.className = 'social-v-media ' + (sl.dark ? '' : 'light-slide');
      const metaEl = document.getElementById('sv-meta-' + id);
      if (metaEl) metaEl.textContent = `${sl.num} // ${sl.title}`;
      if (sl.img) {
        el.style.padding = '0';
        el.innerHTML = `<img src="${sl.img}" alt="${sl.title}" style="width:100%;height:100%;object-fit:contain;background:#070709;display:block;" />`;
      } else {
        el.style.padding = '22px';
        el.innerHTML = `
          <span class="font-mono" style="font-size:10px;opacity:0.65;">${item.type} • ${sl.num}</span>
          <div>
            <div class="font-display" style="font-size:26px;font-weight:800;line-height:1;">${sl.title}</div>
            <p style="font-size:13px;opacity:0.75;margin:10px 0 0;">${sl.sub}</p>
          </div>
          <span class="font-mono" style="font-size:10px;opacity:0.6;">VERTICAL FEED // 4:5</span>`;
      }
    }

    function setDesUiB(projIdx, itemKey) {
      const list = (window._desUiItems && window._desUiItems[projIdx]) || [];
      const it = list.find(x => x.key === itemKey) || list[0];
      if (!it) return;
      const stage = document.getElementById('ui-b-stage-' + projIdx);
      const cap = document.getElementById('ui-b-cap-' + projIdx);
      const grp = document.getElementById('ui-b-grp-' + projIdx);
      if (cap) cap.textContent = it.title;
      if (grp) grp.textContent = it.groupKey;
      const card = document.getElementById('des-ui-' + DESIGN_UIUX[projIdx].id);
      if (card) {
        card.querySelectorAll('.ui-b-chip').forEach(b => b.classList.toggle('active', b.getAttribute('data-uikey') === it.key));
      }
      if (stage) {
        if (it.isPhone) {
          stage.innerHTML = `<div class="ui-b-phone"><img src="${it.src}" alt="${it.title}" /></div>`;
        } else {
          stage.innerHTML = `<img class="ui-b-desk-img" src="${it.src}" alt="${it.title}" />`;
        }
      }
    }

    function setUiScreen(projIdx, scrIdx) {
      const proj = DESIGN_UIUX[projIdx];
      if (proj.deskScreens || proj.mobScreens) {
        if (proj.deskScreens) setUiDesk(projIdx, 0);
        if (proj.mobScreens) setUiMob(projIdx, 0);
        return;
      }
      if (!proj || !proj.screens || !proj.screens[scrIdx]) return;
      const s = proj.screens[scrIdx];
      document.querySelectorAll(`#ui-tray-${projIdx} .thumb-card`).forEach((c, i) => {
        const idxAttr = c.hasAttribute('data-si') ? Number(c.getAttribute('data-si')) : i;
        c.classList.toggle('active', idxAttr === scrIdx);
      });
      const grpBadge = document.getElementById(`ui-grp-badge-${projIdx}`);
      if (grpBadge && s && s.group) {
        const grp = proj.groups ? proj.groups.find(g => g.key === s.group) : null;
        const localPos = grp ? (scrIdx - grp.start + 1) : (scrIdx + 1);
        const localTot = grp ? grp.count : proj.screens.length;
        grpBadge.textContent = `${s.group} • ${String(localPos).padStart(2,'0')} / ${String(localTot).padStart(2,'0')}`;
      }
      const dEl = document.getElementById(`ui-desk-${projIdx}`);
      const mEl = document.getElementById(`ui-mob-${projIdx}`);
      if (dEl) {
        if (s.img) {
          dEl.classList.add('has-img');
          dEl.innerHTML = `<img class="device-frame-img" src="${s.img}" alt="${s.deskTitle || proj.title}" />`;
          fitFrameToImage(dEl, dEl.querySelector('img'), 'desktop');
        } else {
          dEl.classList.remove('has-img');
          dEl.style.aspectRatio = '16 / 10';
          dEl.innerHTML = `<div class="font-mono" style="font-size:10px;opacity:0.6;margin-bottom:14px;">DESKTOP // ${s.tag}</div><div class="font-display" style="font-size:clamp(1.4rem,2.6vw,2.1rem);font-weight:800;">${s.deskTitle || proj.title}</div><p style="font-size:13px;opacity:0.76;margin:8px 0 18px;">${s.deskSub || ''}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;"><div style="height:82px;border-radius:12px;border:1px solid rgba(255,255,255,0.2);"></div><div style="height:82px;border-radius:12px;border:1px solid rgba(255,255,255,0.2);"></div></div>`;
        }
      }
      if (mEl) {
        if (s.mobImg) {
          mEl.classList.add('has-img');
          mEl.classList.remove('text-mode');
          mEl.innerHTML = `<img class="device-frame-img" src="${s.mobImg}" alt="${s.tag}" />`;
          fitFrameToImage(mEl, mEl.querySelector('img'), 'mobile');
        } else {
          mEl.classList.remove('has-img');
          mEl.classList.add('text-mode');
          mEl.style.aspectRatio = '9 / 19';
          mEl.innerHTML = `<div class="font-mono" style="font-size:9px;opacity:0.55;margin-bottom:10px;">MOBILE // ${s.tag}</div><div class="font-display" style="font-size:16px;font-weight:800;">${s.mobTitle || proj.title}</div><p style="font-size:11px;opacity:0.72;margin:6px 0 14px;">${s.mobSub || ''}</p><div style="height:125px;border-radius:12px;background:#09090B;"></div>`;
        }
      }
    }

    function setUiDesk(projIdx, scrIdx) {
      const proj = DESIGN_UIUX[projIdx];
      const list = proj.deskScreens || [];
      const s = list[scrIdx];
      if (!s) return;
      document.querySelectorAll(`#ui-desk-tray-${projIdx} .thumb-card`).forEach((c, i) => c.classList.toggle('active', i === scrIdx));
      const dEl = document.getElementById(`ui-desk-${projIdx}`);
      if (dEl) {
        dEl.classList.add('has-img');
        dEl.innerHTML = `<img class="device-frame-img" src="${s.img}" alt="${s.title}" />`;
        fitFrameToImage(dEl, dEl.querySelector('img'), 'desktop');
      }
    }
    function setUiMob(projIdx, scrIdx) {
      const proj = DESIGN_UIUX[projIdx];
      const list = proj.mobScreens || [];
      const s = list[scrIdx];
      if (!s) return;
      document.querySelectorAll(`#ui-mob-tray-${projIdx} .thumb-card`).forEach((c, i) => c.classList.toggle('active', i === scrIdx));
      const mEl = document.getElementById(`ui-mob-${projIdx}`);
      if (mEl) {
        mEl.classList.add('has-img');
        mEl.classList.remove('text-mode');
        mEl.innerHTML = `<img class="device-frame-img" src="${s.img}" alt="${s.title}" />`;
        fitFrameToImage(mEl, mEl.querySelector('img'), 'mobile');
      }
    }

    function renderCustomDesignCategory(catKey) {
      const wrap = document.getElementById('tracks-wrap');
      if (catKey === 'logos') {
        wrap.innerHTML = `<div class="cat-stage">
          <div class="cat-header">
            <div><h2 class="font-display" style="margin:0;font-size:clamp(24px,3.2vw,34px);">LOGOS</h2></div>
            <button type="button" class="cat-btn" id="toggle-logo-grids" onclick="toggleLogoGridsBtn(this)">Show All Grids</button>
          </div>
          <div class="loupe-grid" id="main-loupe-grid">${DESIGN_LOGOS.map((l, idx) => `
            <div class="loupe-card" onclick="openLogoVersionsModal(${idx})">
              <div class="font-mono" style="display:flex;justify-content:space-between;font-size:10px;opacity:0.55;"><span>${l.type}</span><span>${l.yr}</span></div>
              <div class="loupe-stage"><img class="loupe-mark-img ${l.monoBadge ? 'mono-badge' : (l.monoSoft ? 'mono-soft' : '')}" src="${l.cover}" alt="${l.name}" /></div>
              <div class="loupe-name font-display">${l.name}</div>
              <div style="font-size:12px;opacity:0.72;margin-top:4px;line-height:1.45;">${l.story}</div>
              <span class="loupe-ver-badge font-mono">${l.versions.length} ${l.versions.length === 1 ? 'Version' : 'Versions'} • View</span>
            </div>`).join('')}</div>
        </div>`;
        requestAnimationFrame(() => initAllLogoGrids(wrap));
        return true;
      }
      if (catKey === 'ui') {
        const getUiGroups = (u) => {
          if (u.deskScreens || u.mobScreens) {
            const list = [];
            if (u.deskScreens) list.push({ key: 'DESKTOP', label: `DESKTOP COMPANION (${u.deskScreens.length})`, items: u.deskScreens.map((s, si) => ({ tag: s.tag, title: s.title, src: s.img, isPhone: false, key: 'd-' + si })) });
            if (u.mobScreens) list.push({ key: 'MOBILE', label: `ANDROID APP (${u.mobScreens.length})`, items: u.mobScreens.map((s, si) => ({ tag: s.tag, title: s.title, src: s.img, isPhone: true, key: 'm-' + si })) });
            return list;
          }
          if (u.groups) {
            return u.groups.map(g => ({
              key: g.key,
              label: g.label,
              items: u.screens.slice(g.start, g.start + g.count).map((s, off) => ({
                tag: s.tag, title: s.deskTitle || s.mobTitle || u.title,
                src: s.img || s.mobImg, isPhone: !!s.mobImg && !s.img, key: 's-' + (g.start + off)
              }))
            }));
          }
          return [{
            key: u.mode === 'mobile' ? 'MOBILE' : 'DESKTOP',
            label: `SCREENS (${u.screens.length})`,
            items: u.screens.map((s, si) => ({
              tag: s.tag, title: s.deskTitle || s.mobTitle || u.title,
              src: s.img || s.mobImg, isPhone: !!s.mobImg && !s.img, key: 's-' + si
            }))
          }];
        };

        window._desUiItems = DESIGN_UIUX.map(u => {
          const grps = getUiGroups(u);
          return grps.flatMap(g => g.items.map(it => ({ ...it, groupKey: g.key })));
        });

        const renderTrayHtml = (idx, g) => `
          <div class="ui-b-tray-label font-mono">${g.label}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${g.items.map(it => `<button type="button" class="ui-b-chip font-mono" data-uikey="${it.key}" onclick="setDesUiB(${idx},'${it.key}')">${it.tag}</button>`).join('')}
          </div>`;

        wrap.innerHTML = `<div class="cat-stage">
          <div class="cat-header">
            <div><h2 class="font-display" style="margin:0;font-size:clamp(24px,3.2vw,34px);">UI / UX</h2></div>
          </div>
          ${DESIGN_UIUX.map((u, idx) => {
            const grps = getUiGroups(u);
            const sorted = [...grps].sort((a, b) => b.items.length - a.items.length);
            const leftGrp = sorted[0];
            const rightGrp = sorted.length > 1 ? sorted[1] : null;
            const badgeText = u.title.split(' ')[0].slice(0, 2).toUpperCase();
            return `
            <div class="ui-b-card" id="des-ui-${u.id}">
              <div class="ui-b-head">
                <div style="display:flex;align-items:center;gap:14px;">
                  <div class="ui-b-logo">
                    ${u.logo ? `<img src="${u.logo}" alt="${u.title}" class="${u.logoMonoCls || ''}" />` : `<span class="font-display" style="font-weight:900;font-size:14px;letter-spacing:0.06em;">${badgeText}</span>`}
                  </div>
                  <div>
                    <div class="font-mono" style="font-size:10px;opacity:0.6;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span>${String(idx + 1).padStart(2,'0')} // UI / UX DESIGN</span>
                      <span id="ui-b-grp-${idx}" style="padding:2px 8px;border-radius:999px;border:1px solid currentColor;font-size:9px;opacity:0.88;">${grps[0].key}</span>
                    </div>
                    <h3 class="font-display" style="margin:3px 0 0;font-size:21px;font-weight:800;">${u.title}</h3>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${u.id==='palpet-ui' ? `<button type="button" class="jump-cross-btn" onclick="jumpToTechProject('pp','PalPet UI','design','ui','des-ui-palpet-ui')">View Technical ↗</button>` : ''}
                  ${u.id==='pm-dual-ui' ? `<button type="button" class="jump-cross-btn" onclick="jumpToTechProject('pm','Pocket Mouse UI','design','ui','des-ui-pm-dual-ui')">View Technical ↗</button>` : ''}
                  ${u.id==='clarity-ui' ? `<button type="button" class="jump-cross-btn" onclick="jumpToTechProject('clarity','Clarity HR UI','design','ui','des-ui-clarity-ui')">View Technical ↗</button>` : ''}
                </div>
              </div>
              <div class="ui-b-split">
                <div>
                  <div class="ui-b-meta-box">
                    <div class="font-mono" style="font-size:9px;opacity:0.55;letter-spacing:0.14em;margin-bottom:6px;">PROJECT SPEC</div>
                    <div style="font-size:13px;font-weight:600;line-height:1.5;opacity:0.88;" id="ui-b-cap-${idx}">${grps[0].items[0].title}</div>
                    <div class="font-mono" style="font-size:10px;opacity:0.58;margin-top:8px;">${u.tag}</div>
                  </div>
                  ${renderTrayHtml(idx, leftGrp)}
                </div>
                <div>
                  <div class="ui-b-stage" id="ui-b-stage-${idx}" onclick="const im=this.querySelector('img');if(im)openLightbox(im.src,'${u.title.replace(/'/g,"\'")}',''+document.getElementById('ui-b-cap-${idx}').textContent);"></div>
                  ${rightGrp ? renderTrayHtml(idx, rightGrp) : ''}
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>`;
        DESIGN_UIUX.forEach((u, idx) => {
          const first = window._desUiItems[idx]?.[0];
          if (first) setDesUiB(idx, first.key);
        });
        return true;
      }
      if (catKey === 'identity') {
        wrap.innerHTML = `<div class="cat-stage">
          <div class="cat-header">
            <div><div class="font-mono" style="font-size:10px;opacity:0.6;">BRANDING // MULTI-ORIENTATION APPLICATIONS</div><h2 class="font-display" style="margin:4px 0 0;font-size:clamp(1.8rem,3.6vw,2.8rem);">BRAND IDENTITY</h2></div>
          </div>
          ${DESIGN_BRANDS.map((b, bi) => {
            const imgs = (b.gallery && b.gallery.length) ? b.gallery : [
              ...(b.imgTall ? [{ src: b.imgTall, caption: 'Portrait Application', orient: 'tall' }] : []),
              ...(b.imgLandscape ? [{ src: b.imgLandscape, caption: 'Landscape System', orient: 'wide' }] : []),
              ...(b.imgSquare ? [{ src: b.imgSquare, caption: 'Identity Detail', orient: 'square' }] : [])
            ];
            return `
            <div class="brand-bento-block">
              <div class="bento-wrap">
                <div class="b-tile b-span-2">
                  <div class="font-mono" style="font-size:10px;opacity:0.55;">${b.num} // BRAND CORE • ${b.yr} • ${imgs.length} ASSETS</div>
                  <h3 class="font-display" style="font-size:30px;font-weight:800;margin:8px 0;">${b.name}</h3>
                  <p style="font-size:13px;line-height:1.65;opacity:0.8;margin:0;">${b.desc}</p>
                </div>
                <div class="b-tile">
                  <div class="font-mono" style="font-size:10px;opacity:0.55;">COLOR DNA</div>
                  <div style="display:flex;gap:6px;margin-top:14px;">${b.colors.map(c => `<div style="flex:1;height:62px;border-radius:10px;background:${c};border:1px solid rgba(128,128,128,0.3);"></div>`).join('')}</div>
                  <div class="font-mono" style="font-size:10px;opacity:0.65;margin-top:10px;">${b.colors.join(' • ')}</div>
                </div>
                <div class="b-tile">
                  <div class="font-mono" style="font-size:10px;opacity:0.55;">TYPOGRAPHY</div>
                  <div class="font-display" style="font-size:20px;font-weight:800;margin:14px 0 8px;">${b.type}</div>
                  <div class="font-mono" style="font-size:10px;opacity:0.6;">Scalable Gallery • Click any image to zoom</div>
                </div>
              </div>
              <div class="b-gallery-grid">
                ${(() => {
                  const patterns = {
                    1: [['b-col-8', 300]],
                    2: [['b-col-7', 260], ['b-col-5', 260]],
                    3: [['b-col-4', 280], ['b-col-4', 280], ['b-col-4', 280]],
                    4: [['b-col-7', 270], ['b-col-5', 270], ['b-col-5', 240], ['b-col-7', 240]],
                    5: [['b-col-7', 275], ['b-col-5', 275], ['b-col-4', 225], ['b-col-4', 225], ['b-col-4', 225]],
                    'rad5': [['b-col-4', 285], ['b-col-4', 285], ['b-col-4 b-row-2 is-contain', 285], ['b-col-4', 285], ['b-col-4', 285]],
                    6: [['b-col-5', 250], ['b-col-4', 250], ['b-col-3', 250], ['b-col-4', 255], ['b-col-4', 255], ['b-col-4', 255]]
                  };
                  const pat = (b.layout && patterns[b.layout]) ? patterns[b.layout] : patterns[imgs.length];
                  return imgs.map((g, gi) => {
                    const fallback = (gi % 5 === 0) ? ['b-col-7', 260] : (gi % 5 === 1 ? ['b-col-5', 260] : ['b-col-4', 225]);
                    const [colCls, hPx] = pat ? pat[gi] : fallback;
                    return `
                  <div class="b-gal-card ${colCls}" style="--b-h:${hPx}px;" onclick="openPosterLb('${b.name} // ${g.orient.toUpperCase()}', '${g.caption}', '${b.yr} • Full view | click outside to close', DESIGN_BRANDS[${bi}].gallery[${gi}].src)">
                    <div class="b-gal-media"><img src="${g.src}" alt="${b.name} - ${g.caption}" /></div>
                    <div class="b-gal-cap font-mono"><span>${g.caption}</span><span>↗</span></div>
                  </div>`;
                  }).join('');
                })()}
              </div>
            </div>`;
          }).join('')}
        </div>`;
        return true;
      }
      if (catKey === 'posters') {
        wrap.innerHTML = `<div class="cat-stage">
          <div class="cat-header">
            <div><h2 class="font-display" style="margin:0;font-size:clamp(24px,3.2vw,34px);">POSTERS</h2></div>
          </div>
          <div class="poster-wall">${DESIGN_POSTERS.map((pt, idx) => `
            <div class="poster-frame" onclick="openPosterLb(DESIGN_POSTERS[${idx}].tag, DESIGN_POSTERS[${idx}].title, DESIGN_POSTERS[${idx}].spec, DESIGN_POSTERS[${idx}].img)">
              <div class="poster-media"><img src="${pt.img}" alt="${pt.title}" /></div>
              <div class="poster-cap">
                <div>
                  <div class="font-mono" style="font-size:9px;opacity:0.6;letter-spacing:0.12em;">${pt.tag}</div>
                  <div class="font-display" style="font-size:15px;font-weight:800;margin-top:3px;">${pt.title}</div>
                </div>
                <span class="font-mono" style="font-size:12px;opacity:0.7;">↗</span>
              </div>
            </div>`).join('')}</div>
        </div>`;
        return true;
      }
      if (catKey === 'social') {
        wrap.innerHTML = `<div class="cat-stage">
          <div class="cat-header">
            <div><h2 class="font-display" style="margin:0;font-size:clamp(24px,3.2vw,34px);">SOCIAL MEDIA</h2></div>
          </div>
          <div class="social-vertical-grid">${DESIGN_SOCIAL.map(sc => `
            <div class="social-v-card">
              <div class="social-v-media" id="sv-${sc.id}"></div>
              <div class="v-car-controls">
                <span class="font-mono" id="sv-meta-${sc.id}" style="font-size:10px;opacity:0.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:65%;">${sc.type}</span>
                <div style="display:flex;gap:8px;">
                  <button type="button" class="v-car-arrow" aria-label="Previous" onclick="stepSocial('${sc.id}', -1)"><svg class="v-car-arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg></button>
                  <button type="button" class="v-car-arrow" aria-label="Next" onclick="stepSocial('${sc.id}', 1)"><svg class="v-car-arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button>
                </div>
              </div>
            </div>`).join('')}</div>
        </div>`;
        DESIGN_SOCIAL.forEach(sc => stepSocial(sc.id, 0));
        return true;
      }
      if (catKey === 'all') {
        const blocks = [
          { key: 'identity', anim: 'anim-bento' },
          { key: 'logos', anim: 'anim-loupe' },
          { key: 'posters', anim: 'anim-posters' },
          { key: 'social', anim: 'anim-social' },
          { key: 'ui', anim: 'anim-uiux' }
        ];
        const container = document.createElement('div');
        blocks.forEach(b => {
          renderCustomDesignCategory(b.key);
          const sec = wrap.firstElementChild;
          if (sec) {
            sec.classList.add('anim-block', b.anim);
            container.appendChild(sec);
          }
        });
        wrap.innerHTML = '';
        wrap.appendChild(container);
        DESIGN_UIUX.forEach((u, idx) => {
          const first = window._desUiItems && window._desUiItems[idx] && window._desUiItems[idx][0];
          if (first) setDesUiB(idx, first.key);
        });
        DESIGN_SOCIAL.forEach(sc => stepSocial(sc.id, 0));
        setTimeout(() => { if (document.body.contains(container)) initAllLogoGrids(container); }, 140);
        observeAllBlocks();
        return true;
      }
      return false;
    }

    function observeAllBlocks() {
      const els = document.querySelectorAll('.anim-block');
      if (!els.length) return;
      if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('in-view'));
        return;
      }
      const vh = window.innerHeight || 800;
      const io = new IntersectionObserver((entries) => {
        entries.forEach(ent => {
          if (ent.isIntersecting) {
            ent.target.classList.add('in-view');
            io.unobserve(ent.target);
          }
        });
      }, { root: root, rootMargin: '120px 0px', threshold: 0.01 });
      els.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 1.15 && r.bottom > -80) {
          el.classList.add('in-view');
        } else {
          io.observe(el);
        }
      });
    }
