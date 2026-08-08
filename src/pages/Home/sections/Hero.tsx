import { useEffect, useRef } from 'react';
import { useLenisInstance } from '../../../hooks/LenisContext';
import { goto } from '../components/Nav';

const ROLE_WORDS = ['Full Stack Engineer', 'Backend Architect', 'React Developer', 'Problem Solver'];

function useHeroGlobe(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    let W: number, H: number;
    function resize() {
      W = c!.width = c!.offsetWidth;
      H = c!.height = c!.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    let ang = 0;
    const pts: [number, number, number][] = [];
    for (let la = -75; la <= 75; la += 12) {
      for (let lo = 0; lo < 360; lo += 12) {
        const ph = (la * Math.PI) / 180,
          th = (lo * Math.PI) / 180;
        pts.push([Math.cos(ph) * Math.cos(th), Math.sin(ph), Math.cos(ph) * Math.sin(th)]);
      }
    }
    let raf = 0;
    function loop() {
      ctx!.clearRect(0, 0, W, H);
      ang += 0.0022;
      const R = Math.min(W, H) * 0.38,
        cx = W * 0.5,
        cy = H * 0.5;
      const gd = ctx!.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5);
      gd.addColorStop(0, 'rgba(255,100,40,0.09)');
      gd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx!.fillStyle = gd;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R * 1.5, 0, Math.PI * 2);
      ctx!.fill();
      pts.forEach((p) => {
        const x3 = p[0] * Math.cos(ang) - p[2] * Math.sin(ang),
          z3 = p[0] * Math.sin(ang) + p[2] * Math.cos(ang),
          y3 = p[1];
        if (z3 < 0) return;
        ctx!.beginPath();
        ctx!.arc(cx + x3 * R, cy - y3 * R, 1.2, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(255,140,80,${z3 * 0.45 + 0.07})`;
        ctx!.fill();
      });
      for (let la = -60; la <= 60; la += 20) {
        const ph = (la * Math.PI) / 180,
          yr = cy - Math.sin(ph) * R,
          xr = Math.cos(ph) * R;
        ctx!.beginPath();
        ctx!.ellipse(cx, yr, xr, xr * 0.17, 0, 0, Math.PI * 2);
        ctx!.strokeStyle = 'rgba(255,107,53,0.1)';
        ctx!.lineWidth = 0.7;
        ctx!.stroke();
      }
      for (let lo = 0; lo < 180; lo += 20) {
        const th = (lo * Math.PI) / 180 + ang;
        ctx!.beginPath();
        let started = false;
        for (let a = 0; a <= Math.PI; a += 0.05) {
          const sx = cx + Math.sin(a) * Math.cos(th) * R,
            sy = cy - Math.cos(a) * R;
          if (!started) {
            ctx!.moveTo(sx, sy);
            started = true;
          } else ctx!.lineTo(sx, sy);
        }
        ctx!.strokeStyle = 'rgba(255,107,53,0.07)';
        ctx!.lineWidth = 0.6;
        ctx!.stroke();
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [canvasRef]);
}

function useTypewriter(roleRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = roleRef.current;
    if (!el) return;
    let wi = 0,
      ci = 0,
      typing = true;
    let timer = 0;
    function step() {
      const w = ROLE_WORDS[wi];
      if (typing) {
        el!.textContent = w.substring(0, ++ci);
        if (ci >= w.length) {
          typing = false;
          timer = window.setTimeout(step, 2200);
          return;
        }
      } else {
        el!.textContent = w.substring(0, --ci);
        if (ci <= 0) {
          typing = true;
          wi = (wi + 1) % ROLE_WORDS.length;
        }
      }
      timer = window.setTimeout(step, typing ? 82 : 42);
    }
    timer = window.setTimeout(step, 2700);
    return () => clearTimeout(timer);
  }, [roleRef]);
}

export function Hero({ onOpenContact }: { onOpenContact: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisInstance();
  useHeroGlobe(canvasRef);
  useTypewriter(roleRef);

  return (
    <section id="hero">
      <canvas id="hcanvas" ref={canvasRef} />
      <div className="hero-glow" />
      <div className="hc">
        <div className="h-hey">Hey, I&apos;m</div>
        <div className="h-name">
          <span className="first">Ravi Varma</span>
          <br />
          <span className="last">Gottumukkala</span>
        </div>
        <div className="h-divider" />
        <div className="h-role" id="hero-role" ref={roleRef}>
          Full Stack Engineer
        </div>
        <p className="h-desc">
          I build systems that scale and interfaces that feel natural. Five years turning complexity
          into clean, working software — from cloud infrastructure to the pixels on your screen.
        </p>
        <div className="h-btns">
          <a
            href="#projects"
            className="bf"
            onClick={(e) => {
              e.preventDefault();
              goto(lenisRef.current, '#projects');
            }}
          >
            <i className="fas fa-briefcase" /> View My Work
          </a>
          <button onClick={onOpenContact} className="bg">
            <i className="fas fa-paper-plane" /> Get In Touch
          </button>
        </div>
      </div>
      <div className="h-stats">
        <div>
          <div className="sn">5+</div>
          <div className="sl">Years</div>
        </div>
        <div>
          <div className="sn">4</div>
          <div className="sl">Companies</div>
        </div>
        <div>
          <div className="sn">2</div>
          <div className="sl">AWS Certs</div>
        </div>
      </div>
      <div className="h-scroll">
        <div className="mico" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
