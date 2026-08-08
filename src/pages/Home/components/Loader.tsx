import { useEffect, useRef } from 'react';

function useLoaderGlobe(canvasRef: React.RefObject<HTMLCanvasElement | null>, onDone: () => void) {
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    let W: number, H: number;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      c!.width = W * DPR;
      c!.height = H * DPR;
      c!.style.width = W + 'px';
      c!.style.height = H + 'px';
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();

    const stars = Array.from({ length: 340 }, () => ({
      x: (Math.random() - 0.5) * W * 2.8,
      y: (Math.random() - 0.5) * H * 2.8,
      z: Math.random() * 1000,
      h: 20 + Math.random() * 30,
    }));

    const TOTAL = 3500;
    const START_GLOBE = 0.18;
    const GLOBE_IN = 0.55;
    const PIN_IN = 0.52;
    const AXIS_TILT = (23.5 * Math.PI) / 180;
    const SJ_LAT = (37.3382 * Math.PI) / 180;
    const SJ_LON = (-121.8863 * Math.PI) / 180;

    const start = performance.now();
    let ga = Math.PI / 2 - -2.128 - 0.6;
    let entered = false;
    let raf = 0;

    function drawGlobePoint(cx: number, cy: number, R: number, lat: number, lon: number, rotY: number) {
      const cLa = Math.cos(lat),
        sLa = Math.sin(lat);
      let x = cLa * Math.cos(lon + rotY);
      let y = sLa;
      const z = cLa * Math.sin(lon + rotY);
      const tx = x * Math.cos(AXIS_TILT) - y * Math.sin(AXIS_TILT);
      const ty = x * Math.sin(AXIS_TILT) + y * Math.cos(AXIS_TILT);
      x = tx;
      y = ty;
      return { x: cx + x * R, y: cy - y * R, z, visible: z > -0.05 };
    }

    function draw(now: number) {
      const t = Math.min(1, (now - start) / TOTAL);
      const isLightMode = document.documentElement.classList.contains('light-mode');
      ctx!.fillStyle = isLightMode ? '#f0e8d8' : '#000';
      ctx!.fillRect(0, 0, W, H);

      const spd = t < 0.4 ? t * 60 : (1 - t) * 22 + 3;
      ctx!.save();
      ctx!.translate(W / 2, H / 2);
      stars.forEach((s) => {
        s.z -= spd;
        if (s.z <= 0) s.z = 1000;
        const k = 140 / s.z;
        const x = s.x * k,
          y = s.y * k;
        const sz = Math.max(0.3, (1 - s.z / 1000) * 2.4);
        const a = Math.min(1, (1 - s.z / 1000) * 1.6);
        ctx!.fillStyle = isLightMode
          ? `rgba(160,90,30,${a * 0.18})`
          : `rgba(255,${180 + s.h},${130 + s.h * 0.6},${a * 0.7})`;
        ctx!.fillRect(x, y, sz, sz);
      });
      ctx!.restore();

      if (t > START_GLOBE) {
        const gt = Math.min(1, (t - START_GLOBE) / (GLOBE_IN - START_GLOBE));
        const ge = gt < 0.5 ? 4 * gt * gt * gt : 1 - Math.pow(-2 * gt + 2, 3) / 2;
        const zoom = 0.82 + ge * 0.25 + Math.min(1, Math.max(0, (t - 0.7) / 0.3)) * 0.12;
        const baseFactor = W < 640 ? 0.4 : 0.26;
        const R = ge * Math.min(W, H) * baseFactor * zoom;
        const cx = W / 2,
          cy = H * 0.5;
        ga += 0.0055;

        const halo = ctx!.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.9);
        halo.addColorStop(0, 'rgba(255,120,50,0.09)');
        halo.addColorStop(0.4, 'rgba(255,100,40,0.04)');
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx!.fillStyle = halo;
        ctx!.beginPath();
        ctx!.arc(cx, cy, R * 1.9, 0, Math.PI * 2);
        ctx!.fill();

        ctx!.lineWidth = 0.55;
        for (let la = -75; la <= 75; la += 15) {
          const phi = (la * Math.PI) / 180;
          ctx!.save();
          ctx!.translate(cx, cy);
          ctx!.rotate(AXIS_TILT);
          const yr = -Math.sin(phi) * R;
          const xr = Math.cos(phi) * R;
          ctx!.beginPath();
          ctx!.ellipse(0, yr, xr, xr * 0.18, 0, 0, Math.PI * 2);
          ctx!.strokeStyle = `rgba(255,130,70,${ge * 0.18})`;
          ctx!.stroke();
          ctx!.restore();
        }

        for (let lo = 0; lo < 360; lo += 15) {
          const th = (lo * Math.PI) / 180 + ga;
          ctx!.save();
          ctx!.translate(cx, cy);
          ctx!.rotate(AXIS_TILT);
          ctx!.beginPath();
          let started = false;
          for (let a = -Math.PI / 2; a <= Math.PI / 2; a += 0.05) {
            const sx = Math.cos(a) * Math.cos(th) * R;
            const sy = -Math.sin(a) * R;
            const sz = Math.cos(a) * Math.sin(th);
            if (sz < -0.02) continue;
            if (!started) {
              ctx!.moveTo(sx, sy);
              started = true;
            } else ctx!.lineTo(sx, sy);
          }
          ctx!.strokeStyle = `rgba(255,140,70,${ge * 0.16})`;
          ctx!.lineWidth = 0.5;
          ctx!.stroke();
          ctx!.restore();
        }

        ctx!.strokeStyle = `rgba(255,170,90,${ge * 0.28})`;
        ctx!.lineWidth = 0.8;
        ctx!.beginPath();
        ctx!.arc(cx, cy, R, 0, Math.PI * 2);
        ctx!.stroke();

        if (t > PIN_IN) {
          const pt = Math.min(1, (t - PIN_IN) / 0.24);
          const pe = 1 - Math.pow(1 - pt, 3);
          const p = drawGlobePoint(cx, cy, R, SJ_LAT, SJ_LON, ga);
          if (p.visible) {
            const blink = 0.35 + (0.5 + Math.sin(now / 190) * 0.5) * 0.65;
            const baseR = 4 + pe * 2;

            [0, 0.33, 0.66].forEach((phase) => {
              const rp = (now / 1400 + phase) % 1;
              const rR = baseR + rp * 42;
              const rA = (1 - rp) * pe * 0.6;
              ctx!.beginPath();
              ctx!.arc(p.x, p.y, rR, 0, Math.PI * 2);
              ctx!.strokeStyle = `rgba(74,222,128,${rA})`;
              ctx!.lineWidth = 1.2;
              ctx!.stroke();
            });

            const pg = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, baseR * 6);
            pg.addColorStop(0, `rgba(74,222,128,${pe * 0.5 * blink})`);
            pg.addColorStop(0.4, `rgba(34,197,94,${pe * 0.2 * blink})`);
            pg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx!.fillStyle = pg;
            ctx!.beginPath();
            ctx!.arc(p.x, p.y, baseR * 6, 0, Math.PI * 2);
            ctx!.fill();

            ctx!.beginPath();
            ctx!.arc(p.x, p.y, baseR + 0.6, 0, Math.PI * 2);
            ctx!.fillStyle = `rgba(34,197,94,${pe * blink})`;
            ctx!.fill();

            ctx!.beginPath();
            ctx!.arc(p.x, p.y, baseR * 0.55, 0, Math.PI * 2);
            ctx!.fillStyle = `rgba(190,255,210,${pe * blink})`;
            ctx!.fill();

            if (pt > 0.4) {
              const la = Math.min(1, (pt - 0.4) / 0.4);
              ctx!.save();
              ctx!.font = '500 9.5px "JetBrains Mono",monospace';
              ctx!.fillStyle = isLightMode ? `rgba(10,120,60,${la * 0.9})` : `rgba(180,255,200,${la * 0.85})`;
              ctx!.textBaseline = 'middle';
              ctx!.fillText('SAN JOSE', p.x + 14, p.y - 8);
              ctx!.fillStyle = isLightMode ? `rgba(10,100,50,${la * 0.75})` : `rgba(74,222,128,${la * 0.7})`;
              ctx!.font = '400 8px "JetBrains Mono",monospace';
              ctx!.fillText('37.3382° N', p.x + 14, p.y + 4);
              ctx!.restore();
              ctx!.strokeStyle = isLightMode ? `rgba(10,120,60,${la * 0.5})` : `rgba(74,222,128,${la * 0.45})`;
              ctx!.lineWidth = 0.6;
              ctx!.beginPath();
              ctx!.moveTo(p.x + baseR + 1, p.y - 2);
              ctx!.lineTo(p.x + 12, p.y - 4);
              ctx!.stroke();
            }
          }
        }
      }

      if (!entered) raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    const hudTimers = [
      { id: 'lsys-tl', t: 80 },
      { id: 'lsys-tr', t: 160 },
      { id: 'lsys-bl', t: 240 },
      { id: 'lsys-br', t: 320 },
    ].map((s) => window.setTimeout(() => document.getElementById(s.id)?.classList.add('vis'), s.t));

    const card = document.getElementById('lstatus');
    const msg = document.getElementById('lstatus-msg');
    const ring = document.getElementById('lstatus-ring');
    const messages = [
      { text: 'Initializing runtime…', t: 120 },
      { text: 'Loading skills & tools…', t: 1200 },
      { text: 'Compiling 5+ years experience…', t: 1800 },
      { text: 'Deploying to production…', t: 2400 },
      { text: 'Ready', t: 2900, done: true },
    ];
    const msgTimers: number[] = [];
    msgTimers.push(window.setTimeout(() => card?.classList.add('vis'), 100));
    messages.forEach((m) => {
      msgTimers.push(
        window.setTimeout(() => {
          if (!msg) return;
          msg.style.opacity = '0';
          window.setTimeout(() => {
            msg.textContent = m.text;
            msg.style.opacity = '1';
            if (m.done) {
              msg.style.color = '#22c55e';
              msg.style.letterSpacing = '2px';
              ring?.classList.add('done');
            }
          }, 160);
        }, m.t),
      );
    });
    msgTimers.push(window.setTimeout(() => card?.classList.add('out'), 3200));
    msgTimers.push(window.setTimeout(() => document.getElementById('lt4')?.classList.add('vis'), 900));
    msgTimers.push(window.setTimeout(() => document.getElementById('ltsr')?.classList.add('vis'), 1200));

    let enterTimer = 0;
    const returning = sessionStorage.getItem('ravi-entered');
    if (returning) {
      const sc = document.getElementById('lstatus');
      if (sc) sc.style.display = 'none';
      enterTimer = window.setTimeout(() => onDone(), 2400);
    } else {
      enterTimer = window.setTimeout(() => {
        document.getElementById('l-enter')?.classList.add('vis');
      }, 3400);
    }

    document.documentElement.style.overflow = 'hidden';

    return () => {
      entered = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      hudTimers.forEach(clearTimeout);
      msgTimers.forEach(clearTimeout);
      clearTimeout(enterTimer);
    };
  }, [canvasRef, onDone]);
}

export function Loader({ onEnter }: { onEnter: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useLoaderGlobe(canvasRef, onEnter);

  return (
    <div id="loader" onClick={onEnter}>
      <canvas id="lcanvas" ref={canvasRef} />

      <div className="l-sys tl" id="lsys-tl">
        <span className="l-dot" />
        SIGNAL · LOCKED
      </div>
      <div className="l-sys tr" id="lsys-tr">
        RAVI.DEV · v2.0
      </div>
      <div className="l-sys bl" id="lsys-bl">
        LAT 37.3382&deg;N
      </div>
      <div className="l-sys br" id="lsys-br">
        LON 121.8863&deg;W
      </div>

      <div className="lt">
        <div className="l-hero-reveal" id="lt4">
          <span className="gr">Ravi Varma</span> G.
        </div>
        <div className="l-sub-role" id="ltsr">
          <span className="lsr-role">Full Stack Engineer</span>
          <span className="lsr-sep" />
          <span className="lsr-loc">
            <i className="fas fa-map-marker-alt lsr-pin" />
            San Jose, California
          </span>
        </div>
      </div>

      <div className="l-status" id="lstatus">
        <div className="l-status-ring" id="lstatus-ring" />
        <div className="l-status-msg" id="lstatus-msg">
          Initializing…
        </div>
      </div>

      <div className="l-bar">
        <div className="l-bar-f" />
      </div>

      <div id="l-enter">
        <div className="le-pill">
          <span className="le-dot" />
          ENTER PORTFOLIO
        </div>
        <div className="le-tap-hint">or tap anywhere</div>
      </div>
    </div>
  );
}
