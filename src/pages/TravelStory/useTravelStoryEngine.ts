import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLenisInstance } from '../../hooks/LenisContext';
import { useTheme } from '../../hooks/useTheme';
import type { Chapter, TravelStoryData } from './types';

gsap.registerPlugin(ScrollTrigger);

function smoothPath(pts: [number, number][], samples = 10): [number, number][] {
  if (pts.length < 2) return pts.slice();
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    for (let s = 0; s < samples; s++) {
      const t = s / samples;
      const t2 = t * t,
        t3 = t2 * t;
      const a =
        0.5 *
        (2 * p1[0] +
          (-p0[0] + p2[0]) * t +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const b =
        0.5 *
        (2 * p1[1] +
          (-p0[1] + p2[1]) * t +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      out.push([a, b]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function buildCard(ch: Chapter, idx: number, total: number) {
  const photos = ch.photos.map((p) => `<div class="sc-photo" data-photo="${p}"><img src="${p}" loading="lazy" alt=""></div>`).join('');
  const stats = ch.stats.map((s) => `<span class="sc-stat">${s}</span>`).join('');
  const dots = Array.from({ length: total }, (_, i) => `<div class="sc-pd${i === idx ? ' on' : ''}"></div>`).join('');
  const isFirst = idx === 0;
  const isLast = idx === total - 1;
  return `
    <div class="sc-head">
      <div class="sc-meta">
        <span>${ch.num}</span><span class="sc-meta-sep">·</span>
        <span>${ch.day}</span><span class="sc-meta-sep">·</span>
        <span>${ch.alt}</span>
      </div>
      <div class="sc-title-row">
        <span class="sc-icon">${ch.icon}</span>
        <span class="sc-location">${ch.location}</span>
      </div>
      <div class="sc-subtitle">${ch.subtitle}</div>
    </div>
    <div class="sc-body">
      <p class="sc-story">${ch.story}</p>
      <div class="sc-pull">${ch.pull}</div>
      <div class="sc-photos">${photos}</div>
      <div class="sc-stats">${stats}</div>
    </div>
    <div class="sc-foot">
      <div class="sc-pds">${dots}</div>
      <div class="sc-nav-btns">
        <button class="sc-nav-btn" data-nav="prev" ${isFirst ? 'disabled' : ''}>
          <i class="fas fa-chevron-left"></i> Prev
        </button>
        <button class="sc-nav-btn" data-nav="next" ${isLast ? 'disabled' : ''}>
          Next <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>`;
}

export function useTravelStoryEngine(data: TravelStoryData) {
  const lenisRef = useLenisInstance();
  const { theme } = useTheme();
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  // Keep map tiles in sync with theme toggles (after initial mount)
  useEffect(() => {
    const TILE_DARK = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    const TILE_LIGHT = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
    tileLayerRef.current?.setUrl(theme === 'light' ? TILE_LIGHT : TILE_DARK);
  }, [theme]);

  useEffect(() => {
    const { chapters, routeDense, tracks } = data;
    const TOTAL_PTS = routeDense.length;
    const lenis = lenisRef.current;

    const cleanupFns: (() => void)[] = [];

    /* ═══ SCROLL: hook GSAP ScrollTrigger to shared Lenis ═══ */
    function onLenisScroll() {
      ScrollTrigger.update();
    }
    lenis?.on('scroll', onLenisScroll);
    cleanupFns.push(() => lenis?.off('scroll', onLenisScroll));

    /* ═══ LEAFLET MAP ═══ */
    const mapEl = document.getElementById('map');
    if (!mapEl) return;
    const map = L.map(mapEl, {
      center: chapters[0].coords,
      zoom: 9,
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      keyboard: false,
    });
    const TILE_DARK = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    const TILE_LIGHT = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
    const isLight = document.documentElement.classList.contains('light-mode');
    const activeTileLayer = L.tileLayer(isLight ? TILE_LIGHT : TILE_DARK, { maxZoom: 19, attribution: '' }).addTo(map);
    tileLayerRef.current = activeTileLayer;

    const ROUTE_SMOOTH = smoothPath(routeDense, 16);

    L.polyline(ROUTE_SMOOTH, {
      color: data.ghostRouteColor,
      weight: 1.2,
      dashArray: '4,8',
      smoothFactor: 1,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    const drawnLine = L.polyline([], { color: '#ff6b35', weight: 3, opacity: 0.95, smoothFactor: 1, lineCap: 'round', lineJoin: 'round' }).addTo(map);
    const glowLine = L.polyline([], { color: data.glowColor, weight: 9, opacity: 0.5, smoothFactor: 1, lineCap: 'round', lineJoin: 'round' }).addTo(map);

    const tipIcon = L.divIcon({ className: '', html: '<div class="tip-dot"></div>', iconSize: [12, 12], iconAnchor: [6, 6] });
    const tipMarker = L.marker(routeDense[0], { icon: tipIcon, zIndexOffset: 2000 }).addTo(map);

    const seen = new Set<string>();
    chapters.forEach((ch) => {
      const k = ch.coords.join(',');
      if (seen.has(k)) return;
      seen.add(k);
      const iceClass = data.pinOverrides?.[ch.routeEndIdx] ? ' ice' : '';
      const icon = L.divIcon({ className: '', html: `<div class="wp-pin${iceClass}">${ch.icon}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] });
      L.marker(ch.coords, { icon }).addTo(map);
    });

    const motoIcon = L.divIcon({ className: '', html: '<div class="moto-pin">🏍️</div>', iconSize: [24, 24], iconAnchor: [12, 12] });
    const motoMarker = L.marker(chapters[0].coords, { icon: motoIcon, zIndexOffset: 3000 }).addTo(map);

    const SMOOTH_LEN = ROUTE_SMOOTH.length;
    const routeState = { progress: 0 };
    function animateRouteTo(endIdx: number) {
      const target = endIdx / (TOTAL_PTS - 1);
      gsap.to(routeState, {
        progress: target,
        duration: 1.8,
        ease: 'power2.inOut',
        overwrite: true,
        onUpdate() {
          const n = Math.max(2, Math.round(routeState.progress * SMOOTH_LEN));
          const pts = ROUTE_SMOOTH.slice(0, n);
          drawnLine.setLatLngs(pts);
          glowLine.setLatLngs(pts);
          tipMarker.setLatLng(pts[pts.length - 1]);
        },
      });
    }

    /* ═══ AMBIENT EFFECTS (Spiti only) ═══ */
    const atmosphere = document.getElementById('atmosphere');
    const waterLayer = document.getElementById('water-layer');
    let waterTimers: number[] = [];
    let snowTimer: number | null = null;

    function clearWater() {
      waterTimers.forEach(clearInterval);
      waterTimers = [];
      if (waterLayer) {
        waterLayer.innerHTML = '';
        waterLayer.classList.remove('vis');
      }
    }
    function startWater() {
      clearWater();
      if (!waterLayer) return;
      waterLayer.classList.add('vis');
      const spawn = () => {
        const r = document.createElement('div');
        r.className = 'ripple';
        const x = 40 + Math.random() * 20;
        const y = 45 + Math.random() * 25;
        const sz = 40 + Math.random() * 80;
        Object.assign(r.style, { left: x + 'vw', top: y + 'vh', width: sz + 'px', height: sz + 'px', animationDuration: 2.4 + Math.random() * 1.6 + 's' });
        waterLayer.appendChild(r);
        setTimeout(() => r.remove(), 4000);
      };
      for (let i = 0; i < 3; i++) setTimeout(spawn, i * 500);
      waterTimers.push(window.setInterval(spawn, 1000));
    }
    function clearSnow() {
      if (snowTimer) {
        clearInterval(snowTimer);
        snowTimer = null;
      }
    }
    function startSnow() {
      clearSnow();
      snowTimer = window.setInterval(() => {
        const p = document.createElement('div');
        p.className = 'ambient snow';
        const sz = 2 + Math.random() * 3.5;
        Object.assign(p.style, {
          left: Math.random() * 100 + 'vw',
          top: '-20px',
          width: sz + 'px',
          height: sz + 'px',
          ['--d' as string]: 6 + Math.random() * 6 + 's',
          ['--tx' as string]: (Math.random() - 0.5) * 160 + 'px',
        });
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 13000);
      }, 220);
    }
    function setAtmosphere(mood: Chapter['mood'], darken: boolean | undefined) {
      if (!atmosphere) return;
      if (darken) {
        atmosphere.style.background = 'linear-gradient(180deg,rgba(2,8,22,0.42),rgba(0,0,0,0.55))';
        atmosphere.style.opacity = '1';
      } else if (mood === 'cool') {
        atmosphere.style.background = 'radial-gradient(ellipse at 40% 60%,rgba(56,189,248,0.08),transparent 60%)';
        atmosphere.style.opacity = '1';
      } else {
        atmosphere.style.background = 'radial-gradient(ellipse at 60% 30%,rgba(255,154,60,0.05),transparent 60%)';
        atmosphere.style.opacity = '0.6';
      }
    }

    /* ═══ CHAPTER SWITCH ═══ */
    let activeCh = -1;
    let isSwitching = false;
    let journeyEnded = false;
    const card = document.getElementById('story-card');

    function switchChapter(newIdx: number) {
      if (journeyEnded || !card) return;
      if (newIdx === activeCh || isSwitching) return;
      isSwitching = true;

      const ch = chapters[newIdx];

      const locName = document.getElementById('lb-loc-name');
      const coordsEl = document.getElementById('lb-coords');
      if (locName) locName.textContent = ch.location;
      if (coordsEl) coordsEl.textContent = `${ch.coords[0].toFixed(4)}°N · ${ch.coords[1].toFixed(4)}°E · ${ch.alt}`;
      const apVal = document.getElementById('ap-val');
      const apTmp = document.getElementById('ap-tmp');
      if (apVal) apVal.textContent = ch.alt;
      if (apTmp) apTmp.textContent = ch.tmp;

      if (data.tripMeter) {
        const tpVal = document.getElementById('tp-val');
        const prevKm = activeCh < 0 ? 0 : chapters[activeCh].km || 0;
        const kmObj = { v: prevKm };
        gsap.to(kmObj, {
          v: ch.km || 0,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            if (tpVal) tpVal.textContent = Math.round(kmObj.v) + ' km';
          },
        });
        const tpIcon = document.querySelector('#tp-cond i');
        if (tpIcon) tpIcon.className = 'fas ' + (ch.condIcon || '');
        const tpCondText = document.getElementById('tp-cond-text');
        if (tpCondText) tpCondText.textContent = ch.cond || '';
      }

      document.querySelectorAll('.ch-dot').forEach((d, i) => d.classList.toggle('active', i === newIdx));

      const sdb = document.getElementById('scroll-down-btn');
      sdb?.classList.toggle('last-hidden', newIdx === chapters.length - 1);

      card.classList.toggle('cool', ch.mood === 'cool');

      if (data.ambientEffects) {
        clearWater();
        clearSnow();
        setAtmosphere(ch.mood, ch.darken);
        if (ch.water) startWater();
        if (ch.snow) startSnow();
      }

      motoMarker.setLatLng(ch.coords);
      map.flyTo(ch.coords, ch.zoom, { duration: 1.6, easeLinearity: 0.42 });
      animateRouteTo(ch.routeEndIdx);

      if (activeCh < 0) {
        card.innerHTML = buildCard(ch, newIdx, chapters.length);
        gsap.fromTo(card, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.35, onComplete: () => (isSwitching = false) });
      } else {
        gsap.to(card, {
          opacity: 0,
          x: -18,
          duration: 0.25,
          ease: 'power2.in',
          onComplete() {
            card.innerHTML = buildCard(ch, newIdx, chapters.length);
            gsap.fromTo(card, { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out', onComplete: () => (isSwitching = false) });
          },
        });
      }
      activeCh = newIdx;
    }

    function navigateToChapter(idx: number) {
      const j = document.getElementById('journey-scroll');
      if (!j || !lenis) return;
      const top = j.getBoundingClientRect().top + window.scrollY;
      const h = j.offsetHeight;
      const t = top + (idx / chapters.length) * h + 2;
      lenis.scrollTo(t, { duration: 1.8 });
    }
    function nextChapter() {
      navigateToChapter(Math.min(chapters.length - 1, activeCh + 1));
    }
    function prevChapter() {
      navigateToChapter(Math.max(0, activeCh - 1));
    }
    function scrollDownNext() {
      if (activeCh < chapters.length - 1) nextChapter();
      else lenis?.scrollTo('#outro', { duration: 1.4 });
    }
    function startJourney() {
      lenis?.scrollTo('#journey-scroll', { offset: 10, duration: 1.8 });
    }

    // Card prev/next buttons (delegated, since card content is replaced via innerHTML)
    function onCardClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest('[data-nav]') as HTMLElement | null;
      if (!target) {
        const photo = (e.target as HTMLElement).closest('.sc-photo') as HTMLElement | null;
        if (photo?.dataset.photo) lbOpen(photo.dataset.photo);
        return;
      }
      if (target.dataset.nav === 'prev') prevChapter();
      else nextChapter();
    }
    card?.addEventListener('click', onCardClick);
    cleanupFns.push(() => card?.removeEventListener('click', onCardClick));

    const scrollDownBtn = document.getElementById('scroll-down-btn');
    scrollDownBtn?.addEventListener('click', scrollDownNext);
    cleanupFns.push(() => scrollDownBtn?.removeEventListener('click', scrollDownNext));

    const heroCta = document.querySelector('.h-cta');
    heroCta?.addEventListener('click', startJourney);
    cleanupFns.push(() => heroCta?.removeEventListener('click', startJourney));

    /* ═══ SCROLLTRIGGER ═══ */
    const progressBar = document.getElementById('progress-bar');
    const stProgress = ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (s) => {
        if (progressBar) progressBar.style.width = s.progress * 100 + '%';
      },
    });

    const visIds = ['loc-badge', 'alt-pill', 'ch-dots', 'music-player', 'scroll-down-btn', ...(data.tripMeter ? ['trip-pill'] : [])];

    const stJourneyVis = ScrollTrigger.create({
      trigger: '#journey-scroll',
      start: 'top 85%',
      end: 'bottom bottom',
      onToggle(self) {
        const vis = self.isActive;
        visIds.forEach((id) => document.getElementById(id)?.classList.toggle('vis', vis));
        card?.classList.toggle('vis', vis);
        if (!vis && card) {
          gsap.killTweensOf(card);
          gsap.set(card, { opacity: 0, x: 0, y: 16 });
          card.innerHTML = '';
          isSwitching = false;
          activeCh = -1;
          if (data.ambientEffects) {
            clearWater();
            clearSnow();
            if (atmosphere) atmosphere.style.opacity = '0';
          }
        }
      },
    });

    const stOutro = ScrollTrigger.create({
      trigger: '#outro',
      start: 'top 92%',
      onEnter: () => {
        journeyEnded = true;
        [...visIds, 'story-card'].forEach((id) => document.getElementById(id)?.classList.remove('vis'));
        if (card) {
          gsap.killTweensOf(card);
          gsap.set(card, { opacity: 0, pointerEvents: 'none' });
          card.innerHTML = '';
        }
        isSwitching = false;
        activeCh = -1;
      },
      onLeaveBack: () => {
        journeyEnded = false;
        [...visIds, 'story-card'].forEach((id) => document.getElementById(id)?.classList.add('vis'));
        if (card) gsap.set(card, { opacity: 1, pointerEvents: '' });
      },
    });

    const stChapters = ScrollTrigger.create({
      trigger: '#journey-scroll',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate(self) {
        const idx = Math.min(Math.floor(self.progress * chapters.length), chapters.length - 1);
        switchChapter(idx);
      },
    });

    cleanupFns.push(() => {
      stProgress.kill();
      stJourneyVis.kill();
      stOutro.kill();
      stChapters.kill();
    });

    // Chapter dot clicks
    const dotEls = Array.from(document.querySelectorAll<HTMLElement>('.ch-dot'));
    const dotHandlers = dotEls.map((dot, i) => {
      const fn = () => navigateToChapter(i);
      dot.addEventListener('click', fn);
      return fn;
    });
    cleanupFns.push(() => dotEls.forEach((dot, i) => dot.removeEventListener('click', dotHandlers[i])));

    /* ═══ MUSIC PLAYER ═══ */
    let mpAudio: HTMLAudioElement | null = null;
    let mpPlaying = false;
    let mpCurrent = 0;
    function mpFmt(t: number) {
      const m = Math.floor(t / 60),
        s = Math.floor(t % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }
    function mpLoad(idx: number) {
      if (mpAudio) {
        mpAudio.pause();
        mpAudio.src = '';
      }
      mpCurrent = idx;
      mpAudio = new Audio(tracks[idx].src);
      mpAudio.ontimeupdate = () => {
        if (!mpAudio!.duration) return;
        const pct = (mpAudio!.currentTime / mpAudio!.duration) * 100;
        const fill = document.getElementById('mp-fill');
        const cur = document.getElementById('mp-cur');
        const dur = document.getElementById('mp-dur');
        if (fill) fill.style.width = pct + '%';
        if (cur) cur.textContent = mpFmt(mpAudio!.currentTime);
        if (dur) dur.textContent = mpFmt(mpAudio!.duration);
      };
      mpAudio.onended = () => mpNext();
      const nameEl = document.getElementById('mp-track-name');
      const subEl = document.getElementById('mp-track-sub');
      if (nameEl) nameEl.textContent = tracks[idx].name;
      if (subEl) subEl.textContent = `Track ${idx + 1} of ${tracks.length}`;
      if (mpPlaying) mpAudio.play().catch(() => {});
    }
    function mpPlayPause() {
      if (!mpAudio) mpLoad(mpCurrent);
      if (mpPlaying) {
        mpAudio!.pause();
        mpPlaying = false;
      } else {
        mpAudio!.play().catch(() => {});
        mpPlaying = true;
      }
      const ico = document.getElementById('mp-play-ico');
      if (ico) ico.className = mpPlaying ? 'fas fa-pause' : 'fas fa-play';
    }
    function mpPrev() {
      mpLoad((mpCurrent - 1 + tracks.length) % tracks.length);
    }
    function mpNext() {
      mpLoad((mpCurrent + 1) % tracks.length);
    }
    function mpSeek(e: MouseEvent) {
      if (!mpAudio?.duration) return;
      const r = document.getElementById('mp-prog')?.getBoundingClientRect();
      if (!r) return;
      mpAudio.currentTime = ((e.clientX - r.left) / r.width) * mpAudio.duration;
    }
    mpLoad(0);

    const mpPrevBtn = document.getElementById('mp-prev-btn');
    const mpPlayBtn = document.getElementById('mp-play-btn');
    const mpNextBtn = document.getElementById('mp-next-btn');
    const mpProg = document.getElementById('mp-prog');
    mpPrevBtn?.addEventListener('click', mpPrev);
    mpPlayBtn?.addEventListener('click', mpPlayPause);
    mpNextBtn?.addEventListener('click', mpNext);
    mpProg?.addEventListener('click', mpSeek);
    cleanupFns.push(() => {
      mpPrevBtn?.removeEventListener('click', mpPrev);
      mpPlayBtn?.removeEventListener('click', mpPlayPause);
      mpNextBtn?.removeEventListener('click', mpNext);
      mpProg?.removeEventListener('click', mpSeek);
      mpAudio?.pause();
    });

    /* ═══ CURSOR ═══ */
    const curDot = document.getElementById('cur-dot');
    const curRing = document.getElementById('cur-ring');
    const curMoto = document.getElementById('cur-moto');
    let mx = 0,
      my = 0,
      cx = 0,
      cy = 0,
      lx = 0,
      ly = 0,
      motoAngle = 0;
    let cursorRaf = 0;

    function spawnWind(x: number, y: number, dx: number, dy: number) {
      const mag = Math.sqrt(dx * dx + dy * dy);
      if (mag < 2) return;
      const n = Math.min(3, Math.ceil(mag * 0.2));
      for (let i = 0; i < n; i++) {
        const p = document.createElement('div');
        p.className = 'wp';
        const a = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.1;
        const s = 20 + Math.random() * 50;
        const sz = 1 + Math.random() * 2.5;
        Object.assign(p.style, {
          left: x + (Math.random() - 0.5) * 18 + 'px',
          top: y + (Math.random() - 0.5) * 18 + 'px',
          width: sz + 'px',
          height: sz + 'px',
          ['--tx' as string]: -Math.cos(a) * s + 'px',
          ['--ty' as string]: -Math.sin(a) * s + 'px',
          ['--dur' as string]: 0.45 + Math.random() * 0.35 + 's',
        });
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 850);
      }
    }
    function onMouseMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (curDot) {
        curDot.style.left = mx + 'px';
        curDot.style.top = my + 'px';
      }
      if (curRing) {
        curRing.style.left = mx + 'px';
        curRing.style.top = my + 'px';
      }
      const dx = mx - lx,
        dy = my - ly;
      if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) {
        motoAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        lx = mx;
        ly = my;
        spawnWind(mx, my, dx, dy);
      }
    }
    document.addEventListener('mousemove', onMouseMove);
    cleanupFns.push(() => document.removeEventListener('mousemove', onMouseMove));

    function curLoop() {
      cx += (mx - cx) * 0.14;
      cy += (my - cy) * 0.14;
      if (curMoto) {
        curMoto.style.left = cx + 'px';
        curMoto.style.top = cy + 'px';
        curMoto.style.transform = `translate(-50%,-50%) rotate(${motoAngle}deg)`;
      }
      cursorRaf = requestAnimationFrame(curLoop);
    }
    cursorRaf = requestAnimationFrame(curLoop);
    cleanupFns.push(() => cancelAnimationFrame(cursorRaf));

    function attachHoverGlow() {
      document.querySelectorAll('a,button,.sc-photo,.ch-dot,.wp-pin').forEach((el) => {
        el.addEventListener('mouseenter', addCg);
        el.addEventListener('mouseleave', removeCg);
      });
    }
    function addCg() {
      document.body.classList.add('cg');
    }
    function removeCg() {
      document.body.classList.remove('cg');
    }
    attachHoverGlow();
    cleanupFns.push(() => {
      document.querySelectorAll('a,button,.sc-photo,.ch-dot,.wp-pin').forEach((el) => {
        el.removeEventListener('mouseenter', addCg);
        el.removeEventListener('mouseleave', removeCg);
      });
    });

    /* ═══ STARFIELD ═══ */
    const sc = document.getElementById('star-canvas') as HTMLCanvasElement | null;
    const sctx = sc?.getContext('2d');
    let stars: { x: number; y: number; r: number; o: number; phase: number; speed: number }[] = [];
    let starRaf = 0;
    function initStars() {
      if (!sc) return;
      sc.width = window.innerWidth;
      sc.height = window.innerHeight;
      stars = Array.from({ length: 180 }, () => ({
        x: Math.random() * sc.width,
        y: Math.random() * sc.height * 0.7,
        r: Math.random() * 1.5,
        o: 0.15 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.008,
      }));
    }
    function drawStars() {
      if (sc && sctx) {
        sctx.clearRect(0, 0, sc.width, sc.height);
        stars.forEach((s) => {
          s.phase += s.speed;
          const a = s.o * (0.6 + 0.4 * Math.sin(s.phase));
          sctx.beginPath();
          sctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          sctx.fillStyle = `rgba(220,230,255,${a})`;
          sctx.fill();
        });
      }
      starRaf = requestAnimationFrame(drawStars);
    }
    initStars();
    drawStars();
    window.addEventListener('resize', initStars);
    cleanupFns.push(() => {
      window.removeEventListener('resize', initStars);
      cancelAnimationFrame(starRaf);
    });

    /* ═══ HERO ENTRANCE ═══ */
    const heroTl = gsap.timeline({ delay: 0.25 });
    if (data.hero.flags) heroTl.to('.hero-flags', { opacity: 1, duration: 1.1, ease: 'power2.out' });
    heroTl
      .to('.h-eye', { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, data.hero.flags ? '-=.9' : undefined)
      .to('.h-title', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=.45')
      .to('.h-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=.5');
    if (data.hero.quote) heroTl.to('.h-quote', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=.4');
    heroTl
      .to('.h-stats', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=.35')
      .to('.h-cta', { opacity: 1, duration: 0.55, ease: 'power3.out' }, '-=.3');
    cleanupFns.push(() => heroTl.kill());

    /* ═══ MAP INIT ═══ */
    const mapInitTimer = window.setTimeout(() => {
      map.fitBounds(L.latLngBounds(ROUTE_SMOOTH).pad(0.22), { animate: false });
      drawnLine.setLatLngs([ROUTE_SMOOTH[0]]);
      glowLine.setLatLngs([ROUTE_SMOOTH[0]]);
    }, 100);
    cleanupFns.push(() => clearTimeout(mapInitTimer));

    /* ═══ LIGHTBOX ═══ */
    function lbOpen(src: string) {
      const img = document.getElementById('lb-img') as HTMLImageElement | null;
      if (img) img.src = src;
      document.getElementById('lightbox')?.classList.add('open');
    }
    function lbClose() {
      document.getElementById('lightbox')?.classList.remove('open');
    }
    const lightboxEl = document.getElementById('lightbox');
    const lbCloseBtn = document.getElementById('lb-close');
    function onLightboxBackdropClick(e: MouseEvent) {
      if (!(e.target as HTMLElement).closest('#lb-img')) lbClose();
    }
    lightboxEl?.addEventListener('click', onLightboxBackdropClick);
    lbCloseBtn?.addEventListener('click', lbClose);
    cleanupFns.push(() => {
      lightboxEl?.removeEventListener('click', onLightboxBackdropClick);
      lbCloseBtn?.removeEventListener('click', lbClose);
    });

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      const lb = document.getElementById('lightbox');
      if (lb?.classList.contains('open')) {
        lbClose();
        return;
      }
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (document.querySelector('.page-portal')) return;
      window.dispatchEvent(new CustomEvent('travel-story-escape'));
    }
    document.addEventListener('keydown', onKeyDown);
    cleanupFns.push(() => document.removeEventListener('keydown', onKeyDown));

    /* ═══ FULL CLEANUP ═══ */
    return () => {
      cleanupFns.forEach((fn) => fn());
      map.remove();
      tileLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);
}
