function traceGwPebble(ctx, ox, oy, pw, ph) {
      const pts = GW_PEBBLE.pts;
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const curr = pts[i], next = pts[(i + 1) % pts.length];
        const cx = ox + (curr[0]/100)*pw, cy = oy + (curr[1]/100)*ph;
        const nx = ox + (next[0]/100)*pw, ny = oy + (next[1]/100)*ph;
        if (i === 0) {
          const prev = pts[pts.length - 1];
          ctx.moveTo((ox + (prev[0]/100)*pw + cx)*0.5, (oy + (prev[1]/100)*ph + cy)*0.5);
        }
        ctx.quadraticCurveTo(cx, cy, (cx + nx)*0.5, (cy + ny)*0.5);
      }
      ctx.closePath();
    }

    function drawGwPebbleIcon() {
      const c = document.getElementById('gw-pebble-canvas');
      if (!c) return;
      const ctx = c.getContext('2d');
      const W = 76, H = 76, pad = 11, pw = W - pad*2, ph = H - pad*2;
      ctx.clearRect(0, 0, W, H);
      const activeWorld = currentMode === 'gateway' ? gwWorld : currentMode;
      const isDarkSurface = root.classList.contains('dark-world');
      const ink = isDarkSurface ? '#FFFFFF' : '#09090B';
      const bgCol = isDarkSurface ? '#070707' : '#F4F4F4';
      if (activeWorld === 'design') {
        ctx.save();
        traceGwPebble(ctx, pad, pad, pw, ph);
        ctx.clip();
        ctx.font = '800 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ink;
        let row = 0;
        for (let y = pad + 3; y <= H - pad - 2; y += 8.0) {
          let col = 0;
          for (let x = pad + 3; x <= W - pad - 2; x += 7.2) {
            ctx.fillText(((row*3 + col) % 2 === 0) ? '1' : '0', x, y);
            col++;
          }
          row++;
        }
        ctx.restore();
      } else {
        ctx.save();
        traceGwPebble(ctx, pad, pad, pw, ph);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; ctx.stroke();
        [[6.2, 8.95], [89.8, 10.9], [74.8, 97.4]].forEach(([cx, cy]) => {
          const ax = pad + (cx/100)*pw, ay = pad + (cy/100)*ph;
          ctx.fillStyle = bgCol; ctx.strokeStyle = ink; ctx.lineWidth = 1.8;
          ctx.fillRect(ax - 3.5, ay - 3.5, 7, 7); ctx.strokeRect(ax - 3.5, ay - 3.5, 7, 7);
        });
        ctx.restore();
      }
    }

    function strokeCatmullRom(ctx, sPts) {
      if (sPts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(sPts[0][0], sPts[0][1]);
      for (let i = 0; i < sPts.length - 1; i++) {
        const p0 = sPts[Math.max(0, i-1)], p1 = sPts[i], p2 = sPts[i+1], p3 = sPts[Math.min(sPts.length-1, i+2)];
        ctx.bezierCurveTo(
          p1[0] + (p2[0]-p0[0])/6, p1[1] + (p2[1]-p0[1])/6,
          p2[0] - (p3[0]-p1[0])/6, p2[1] - (p3[1]-p1[1])/6,
          p2[0], p2[1]
        );
      }
      ctx.stroke();
    }

    let gwMX = 0.5, gwMY = 0.5, gwSmoothMX = 0.5, gwSmoothMY = 0.5;
    let gwLumGrid = null, gwImgReady = false;
    const gwSampleSize = 140;
    const gwImg = new Image();
    gwImg.onload = () => {
      const off = document.createElement('canvas');
      off.width = gwSampleSize; off.height = gwSampleSize;
      const octx = off.getContext('2d', { willReadFrequently: true });
      octx.drawImage(gwImg, 0, 0, gwSampleSize, gwSampleSize);
      const d = octx.getImageData(0, 0, gwSampleSize, gwSampleSize).data;
      gwLumGrid = new Float32Array(gwSampleSize * gwSampleSize);
      for (let i = 0; i < gwSampleSize * gwSampleSize; i++) {
        const j = i * 4;
        gwLumGrid[i] = (d[j]*0.299 + d[j+1]*0.587 + d[j+2]*0.114) / 255;
      }
      gwImgReady = true;
    };
    gwImg.src = PORTRAIT_SRC;

    window.addEventListener('mousemove', (e) => {
      gwMX = e.clientX / (window.innerWidth || 1);
      gwMY = e.clientY / (window.innerHeight || 1);
    });

    function toggleGatewayWorld() {
      gwWorld = gwWorld === 'design' ? 'eng' : 'design';
      const isEng = gwWorld === 'eng';
      root.classList.toggle('dark-world', isEng);
      document.getElementById('nav-logo-img').src = isEng ? WHITE_LOGO : BLACK_LOGO;
      const tip = gwWorld === 'design' ? 'Switch to Software' : 'Switch to Design';
      document.getElementById('pebble-tooltip').textContent = tip;
      document.getElementById('pebble-switch-btn').setAttribute('aria-label', tip);
      document.getElementById('gw-kicker').textContent = isEng
        ? 'Software Engineer'
        : 'Art Director';
      document.getElementById('gw-title').innerHTML = 'NADER<br/>NIZAR';
      document.getElementById('gw-enter-text').textContent = 'Enter Portfolio';
      syncThemeControls();
    }

    function drawKineticPortrait(c, modeKey, isDark, mx, my, now, isSectionHero) {
      if (!c) return;
      const rect = isSectionHero ? c.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
      const W = Math.max(1, Math.round(rect.width || window.innerWidth));
      const H = Math.max(1, Math.round(rect.height || window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width !== W * dpr || c.height !== H * dpr) { c.width = W * dpr; c.height = H * dpr; }
      const ctx = c.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const isMobileHero = isSectionHero && window.innerWidth < 860;
      const size = isSectionHero
        ? (isMobileHero ? Math.min(W * 1.18, H * 1.05) : Math.min(W * 1.06, H * 1.18))
        : Math.min(W * 0.96, H * 1.16);
      const x0 = isSectionHero
        ? ((W - size) * (isMobileHero ? 0.5 : 0.62) + (mx - 0.5) * -14)
        : ((W - size) * 0.5 + (mx - 0.5) * -14);
      const y0 = isSectionHero
        ? ((H - size) * 0.54 + (my - 0.5) * -10)
        : ((H - size) * 0.56 + (my - 0.5) * -10);

      if (modeKey === 'design') {
        const allPaths = GW_PATHS.primary.concat(GW_PATHS.detail);
        const placed = [];
        const pCol = isDark ? 'rgba(255, 255, 255, 0.58)' : 'rgba(18, 18, 18, 0.56)';
        const dCol = isDark ? 'rgba(255, 255, 255, 0.30)' : 'rgba(18, 18, 18, 0.32)';
        const nodeBg = isDark ? '#070707' : '#F4F4F4';
        const nodeInk = isDark ? 'rgba(255, 255, 255, 0.88)' : 'rgba(18, 18, 18, 0.86)';
        ctx.save();
        allPaths.forEach((pts, pIdx) => {
          if (pts.length < 3) return;
          const isPrimary = pIdx < GW_PATHS.primary.length;
          const sPts = pts.map(p => [x0 + (p[0]/1000)*size, y0 + (p[1]/1000)*size]);
          ctx.strokeStyle = isPrimary ? pCol : dCol;
          ctx.lineWidth = isPrimary ? 1.65 : 1.15;
          strokeCatmullRom(ctx, sPts);
          if (isPrimary) {
            for (let i = 1; i < sPts.length - 1; i += 2) {
              const [px, py] = sPts[i];
              if (placed.some(a => Math.hypot(px - a[0], py - a[1]) < 82)) continue;
              placed.push([px, py]);
              ctx.fillStyle = (placed.length % 3 === 0) ? nodeInk : nodeBg;
              ctx.strokeStyle = nodeInk; ctx.lineWidth = 1.25;
              ctx.fillRect(px - 2.7, py - 2.7, 5.4, 5.4);
              ctx.strokeRect(px - 2.7, py - 2.7, 5.4, 5.4);
            }
          }
        });
        ctx.restore();
      } else if (gwImgReady) {
        const cols = isSectionHero ? 58 : 64;
        const cell = size / cols;
        const shimmerTick = Math.floor(now / 180);
        const rgb = isDark ? '255, 255, 255' : '12, 12, 16';
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const cursorX = isSectionHero ? (mx * window.innerWidth - rect.left) : (mx * W);
        const cursorY = isSectionHero ? (my * window.innerHeight - rect.top) : (my * H);
        for (let gy = 0; gy < cols; gy++) {
          const sy = Math.min(gwSampleSize - 1, Math.floor((gy / cols) * gwSampleSize));
          const ny = gy / cols - 0.5;
          const cy = y0 + (gy + 0.5) * cell;
          for (let gx = 0; gx < cols; gx++) {
            const nx = gx / cols - 0.5;
            const radial = 1 - Math.max(0, Math.min(1, (Math.hypot(nx, ny) - 0.34) / 0.18));
            if (radial <= 0.02) continue;
            const sx = Math.min(gwSampleSize - 1, Math.floor((gx / cols) * gwSampleSize));
            const val = gwLumGrid[sy * gwSampleSize + sx];
            if (val < 0.08) continue;
            const cx = x0 + (gx + 0.5) * cell;
            const distBoost = Math.max(0, 1 - Math.hypot((cx - cursorX) / size, (cy - cursorY) / size) * 4.5);
            const sz = cell * (0.42 + Math.pow(val, 0.85) * 0.92 + distBoost * 0.22);
            const wt = val > 0.62 ? 700 : 400;
            const flip = ((gx * 31 + gy * 17 + (val > 0.72 ? shimmerTick : 0)) % 2 === 0);
            const chStr = flip ? '1' : '0';
            const baseA = isDark ? (0.12 + val * 0.88 + distBoost * 0.25) : (0.10 + val * 0.78 + distBoost * 0.22);
            const alpha = Math.min(1, baseA * radial);
            ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(2)})`;
            ctx.font = `${wt} ${Math.max(4.5, sz).toFixed(1)}px "JetBrains Mono", monospace`;
            ctx.fillText(chStr, cx, cy);
          }
        }
        ctx.restore();
      }
    }

    function tick(now) {
      const t = now * 0.001;
      gwSmoothMX += (gwMX - gwSmoothMX) * 0.08;
      gwSmoothMY += (gwMY - gwSmoothMY) * 0.08;

      if (currentMode === 'gateway') {
        const c = document.getElementById('gateway-portrait-canvas');
        drawKineticPortrait(c, gwWorld, root.classList.contains('dark-world'), gwSmoothMX, gwSmoothMY, now, false);
      } else {
        const ic = document.getElementById('intro-portrait-canvas');
        if (ic && root.scrollTop < window.innerHeight * 1.15) {
          drawKineticPortrait(ic, currentMode, root.classList.contains('dark-world'), gwSmoothMX, gwSmoothMY, now, true);
        }
        const vh = root.clientHeight || window.innerHeight;
        const vw = root.clientWidth || window.innerWidth;
        const isMobile = vw < 860;
        document.querySelectorAll('.proj-track').forEach((track, idx) => {
          const rect = track.getBoundingClientRect();
          const total = Math.max(1, track.offsetHeight - vh);
          const raw = clamp01((-rect.top + vh * 0.2) / (total + vh * 0.2));
          if (!cardStates[idx]) cardStates[idx] = { p: 0 };
          cardStates[idx].p += (raw - cardStates[idx].p) * 0.14;
          const p = cardStates[idx].p;

          const media = document.getElementById('media-' + idx);
          const details = document.getElementById('details-' + idx);
          if (!media || !details) return;

          const dockLeft = track.dataset.dock === 'left';
          const shrinkT = smoothstep(0.10, 0.78, p);
          const scale = 1.24 - shrinkT * 0.52;
          const shiftPx = isMobile ? 0 : (dockLeft ? -vw * 0.20 : vw * 0.20) * shrinkT;
          const liftPx = isMobile ? -shrinkT * 75 : 0;

          media.style.transform = `translate3d(${shiftPx.toFixed(1)}px, ${liftPx.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          media.style.borderRadius = `${Math.round(8 + shrinkT * 18)}px`;

          const detSlide = (dockLeft ? 50 : -50) * (1 - shrinkT);
          details.style.opacity = smoothstep(0.28, 0.78, p).toFixed(3);
          details.style.transform = `translate3d(${isMobile ? 0 : detSlide.toFixed(1)}px, ${isMobile ? (1 - shrinkT) * 24 : 0}px, 0)`;
        });
      }

      
    function syncMobileNavVisibility() {
      const mn = document.getElementById('mobile-section-nav');
      const gw = document.getElementById('view-gateway');
      if (!mn) return;
      const inPortfolio = (typeof currentMode !== 'undefined' && currentMode !== 'gateway')
        || (gw && (gw.classList.contains('hidden') || gw.style.display === 'none' || getComputedStyle(gw).display === 'none'));
      mn.classList.toggle('show', Boolean(inPortfolio));
      mn.classList.toggle('dark-world', root && root.classList.contains('dark-world'));
    }
    setInterval(syncMobileNavVisibility, 350);

    
    function applyMobilePolish() {
      const isMob = window.innerWidth <= 768;
      document.querySelectorAll('.nar-box').forEach(box => {
        if (box.dataset.mobBound) {
          if (!isMob) box.classList.remove('mob-collapsed');
          return;
        }
        box.dataset.mobBound = '1';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mob-nar-toggle';
        const setLabel = (open) => {
          btn.innerHTML = `<span>${open ? 'Hide Details &amp; Stack' : 'Project Details &amp; Stack'}</span><span>${open ? '−' : '+'}</span>`;
        };
        if (isMob) box.classList.add('mob-collapsed');
        setLabel(!isMob);
        btn.addEventListener('click', () => {
          const collapsed = box.classList.toggle('mob-collapsed');
          setLabel(!collapsed);
        });
        box.parentNode.insertBefore(btn, box);
      });
      document.querySelectorAll('.b-gallery-grid, .poster-wall, .social-vertical-grid, .ts-adr-grid').forEach(el => {
        if (el.previousElementSibling && el.previousElementSibling.classList && el.previousElementSibling.classList.contains('mob-swipe-hint')) return;
        const hint = document.createElement('div');
        hint.className = 'mob-swipe-hint';
        hint.textContent = 'Swipe sideways →';
        el.parentNode.insertBefore(hint, el);
      });
    }
    const _mobObs = new MutationObserver(() => {
      clearTimeout(window._mobObsT);
      window._mobObsT = setTimeout(applyMobilePolish, 80);
    });
    window.addEventListener('DOMContentLoaded', () => {
      const rootEl = document.getElementById('app-scroll-root');
      if (rootEl) _mobObs.observe(rootEl, { childList: true, subtree: true });
      setTimeout(applyMobilePolish, 200);
    });
    window.addEventListener('resize', () => {
      clearTimeout(window._mobResT);
      window._mobResT = setTimeout(applyMobilePolish, 180);
    });

    requestAnimationFrame(tick);
    }
