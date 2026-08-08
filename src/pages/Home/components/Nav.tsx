import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from '../../../components/ThemeToggle';
import { useLenisInstance } from '../../../hooks/LenisContext';

const SECTIONS = ['hero', 'about', 'skills', 'experience', 'projects', 'credentials', 'contact'];
const NAV_ITEMS: { s: string; icon: string; label: string }[] = [
  { s: 'hero', icon: 'fa-house', label: 'Home' },
  { s: 'about', icon: 'fa-user', label: 'About' },
  { s: 'skills', icon: 'fa-code', label: 'Skills' },
  { s: 'experience', icon: 'fa-briefcase', label: 'Work' },
  { s: 'contact', icon: 'fa-envelope', label: 'Contact' },
];

export function goto(lenis: import('lenis').default | null, sel: string) {
  const el = document.querySelector(sel);
  if (el && lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  }
}

function useNavScrollSpy(lenisRef: React.RefObject<import('lenis').default | null>) {
  useEffect(() => {
    const pill = document.getElementById('nav-pill');
    function movePill(el: HTMLElement) {
      if (!el || !pill) return;
      const nav = el.closest('nav');
      if (!nav) return;
      const nr = nav.getBoundingClientRect(),
        er = el.getBoundingClientRect();
      pill.style.width = el.offsetWidth + 'px';
      pill.style.transform = `translateX(${er.left - nr.left - 5}px)`;
    }
    const initTimer = window.setTimeout(() => {
      const f = document.querySelector<HTMLElement>('.ni.on');
      if (f) movePill(f);
    }, 3200);

    function onScroll({ scroll }: { scroll: number }) {
      const nis = document.querySelectorAll<HTMLElement>('.ni');
      const sy = scroll + window.innerHeight * 0.35;
      let cur = 'hero';
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= sy) cur = id;
      });
      nis.forEach((it) => {
        const m = it.dataset.s === cur;
        it.classList.toggle('on', m);
        if (m) movePill(it);
      });
    }
    const lenis = lenisRef.current;
    lenis?.on('scroll', onScroll);

    function onResize() {
      const a = document.querySelector<HTMLElement>('.ni.on');
      if (a) movePill(a);
    }
    window.addEventListener('resize', onResize);

    return () => {
      clearTimeout(initTimer);
      lenis?.off('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [lenisRef]);
}

export function Nav({ onOpenCmd }: { onOpenCmd: () => void }) {
  const lenisRef = useLenisInstance();
  useNavScrollSpy(lenisRef);
  const [mobOpen, setMobOpen] = useState(false);

  function handleGoto(sel: string) {
    goto(lenisRef.current, sel);
  }

  return (
    <>
      <nav id="nav">
        <div className="np" id="nav-pill" />
        {NAV_ITEMS.map((item) => (
          <div
            className={`ni${item.s === 'hero' ? ' on' : ''}`}
            data-s={item.s}
            key={item.s}
            onClick={() => handleGoto(`#${item.s}`)}
          >
            <i className={`fas ${item.icon}`} /> {item.label}
          </div>
        ))}
        <div className="ncmd" onClick={onOpenCmd}>
          <i className="fas fa-search" />
          <kbd>⌘</kbd>
          <kbd>K</kbd>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '0 6px',
            borderLeft: '1px solid var(--border)',
            marginLeft: 2,
          }}
        >
          <ThemeToggle />
        </div>
      </nav>
      <div className="mnav">
        <div className="mlogo">
          <span>RV</span>G
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="mbtn" onClick={onOpenCmd}>
            <i className="fas fa-search" />
          </button>
          <button className="mbtn" id="m-ham" onClick={() => setMobOpen((v) => !v)}>
            Menu
          </button>
          <ThemeToggle />
        </div>
      </div>
      <div className={`mob${mobOpen ? ' open' : ''}`} id="mob-menu">
        {(['about', 'experience', 'skills', 'projects', 'contact'] as const).map((s) => (
          <a
            href={`#${s}`}
            key={s}
            onClick={(e) => {
              e.preventDefault();
              setMobOpen(false);
              handleGoto(`#${s}`);
            }}
          >
            {s === 'experience' ? 'Work' : s.charAt(0).toUpperCase() + s.slice(1)}
          </a>
        ))}
      </div>
    </>
  );
}
