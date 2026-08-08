import { useEffect, useMemo, useRef, useState } from 'react';
import { useLenisInstance } from '../../../hooks/LenisContext';
import { goto } from './Nav';

interface Cmd {
  ic: string;
  cl: 'nav' | 'ext';
  t: string;
  s: string;
  a: () => void;
}

export interface CommandPaletteHandle {
  open: () => void;
  close: () => void;
  isOpen: () => boolean;
}

export function CommandPalette({
  onOpenTerminal,
  registerRef,
}: {
  onOpenTerminal: () => void;
  registerRef: (handle: CommandPaletteHandle) => void;
}) {
  const lenisRef = useLenisInstance();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const groups = useMemo<{ g: string; items: Cmd[] }[]>(
    () => [
      {
        g: 'Navigation',
        items: [
          { ic: 'fa-house', cl: 'nav', t: 'Home', s: 'Go to hero section', a: () => goto(lenisRef.current, '#hero') },
          { ic: 'fa-user', cl: 'nav', t: 'About', s: 'Learn about me', a: () => goto(lenisRef.current, '#about') },
          { ic: 'fa-code', cl: 'nav', t: 'Skills', s: 'View my tech stack', a: () => goto(lenisRef.current, '#skills') },
          { ic: 'fa-briefcase', cl: 'nav', t: 'Work', s: 'Browse experience', a: () => goto(lenisRef.current, '#experience') },
          { ic: 'fa-folder', cl: 'nav', t: 'Projects', s: "Things I've built", a: () => goto(lenisRef.current, '#projects') },
          { ic: 'fa-envelope', cl: 'nav', t: 'Contact', s: 'Get in touch', a: () => goto(lenisRef.current, '#contact') },
        ],
      },
      {
        g: 'Quick Links',
        items: [
          { ic: 'fa-file-pdf', cl: 'ext', t: 'Download Resume', s: 'Open resume PDF', a: () => window.open('/assets/docs/Resume_eqx_2.pdf', '_blank') },
          { ic: 'fa-linkedin fab', cl: 'ext', t: 'LinkedIn', s: 'linkedin.com/in/ravi-varma-g', a: () => window.open('https://www.linkedin.com/in/ravi-varma-g/', '_blank') },
          { ic: 'fa-envelope', cl: 'ext', t: 'Send Email', s: 'rvgottumukkala98@gmail.com', a: () => (window.location.href = 'mailto:rvgottumukkala98@gmail.com') },
          { ic: 'fa-terminal', cl: 'ext', t: 'Open Terminal', s: 'Interactive terminal', a: onOpenTerminal },
        ],
      },
    ],
    [lenisRef, onOpenTerminal],
  );

  const filtered = useMemo(() => {
    const ql = query.toLowerCase();
    return groups
      .map((g) => ({ g: g.g, items: g.items.filter((i) => i.t.toLowerCase().includes(ql) || i.s.toLowerCase().includes(ql)) }))
      .filter((g) => g.items.length);
  }, [groups, query]);

  const flatItems = useMemo(() => filtered.flatMap((g) => g.items), [filtered]);

  function close() {
    setOpen(false);
  }
  function openPalette() {
    setQuery('');
    setSelected(0);
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 40);
  }

  useEffect(() => {
    registerRef({ open: openPalette, close, isOpen: () => open });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    setSelected((s) => Math.min(s, Math.max(0, flatItems.length - 1)));
  }, [flatItems.length]);

  function runSelected() {
    const item = flatItems[selected];
    if (item) {
      item.a();
      close();
    }
  }

  return (
    <div
      id="cmd-overlay"
      className={open ? 'open' : ''}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="cmd-box">
        <div className="cmd-search">
          <i className="fas fa-search" />
          <input
            id="cmd-input"
            ref={inputRef}
            placeholder="Search commands…"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelected((s) => Math.min(s + 1, flatItems.length - 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelected((s) => Math.max(s - 1, 0));
              } else if (e.key === 'Enter') {
                runSelected();
              } else if (e.key === 'Escape') {
                close();
              }
            }}
          />
          <span className="esc-k" onClick={close}>
            esc
          </span>
        </div>
        <div id="cmd-list">
          {(() => {
            let idx = -1;
            return filtered.map((g) => (
              <div key={g.g}>
                <div className="cmd-sec">{g.g}</div>
                {g.items.map((item) => {
                  idx++;
                  const i = idx;
                  return (
                    <div
                      className={`cmd-item${i === selected ? ' sel' : ''}`}
                      key={item.t}
                      onClick={() => {
                        item.a();
                        close();
                      }}
                    >
                      <div className={`cmd-ico ${item.cl}`}>
                        <i className={`fas ${item.ic}`} />
                      </div>
                      <div className="cmd-body">
                        <div className="cmd-title">{item.t}</div>
                        <div className="cmd-sub">{item.s}</div>
                      </div>
                      <i className="fas fa-arrow-right cmd-arrow" />
                    </div>
                  );
                })}
              </div>
            ));
          })()}
        </div>
        <div className="cmd-footer">
          <div className="cmd-hint">
            <kbd>&uarr;&darr;</kbd> navigate
          </div>
          <div className="cmd-hint">
            <kbd>&crarr;</kbd> select
          </div>
          <div className="cmd-hint">
            <kbd>esc</kbd> close
          </div>
        </div>
      </div>
    </div>
  );
}
