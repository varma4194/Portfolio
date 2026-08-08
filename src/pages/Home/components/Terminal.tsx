import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../../hooks/useTheme';

export interface TerminalHandle {
  toggle: () => void;
}

const pageLoadTime = Date.now();

export function Terminal({ registerRef }: { registerRef: (handle: TerminalHandle) => void }) {
  const navigate = useNavigate();
  const { toggle: toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const histRef = useRef<string[]>([]);
  const hiRef = useRef(-1);
  const outRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollYRef = useRef(0);

  const cmds: Record<string, (arg?: string) => string[] | null> = {
    help: () => [
      '<span class="ok">Available commands:</span>',
      '',
      '  <span class="hi">about</span>      who I am',
      '  <span class="hi">skills</span>     tech stack',
      '  <span class="hi">work</span>       experience timeline',
      '  <span class="hi">projects</span>   things I built',
      '  <span class="hi">contact</span>    reach me',
      '  <span class="hi">resume</span>     open PDF',
      '  <span class="hi">github</span>     open GitHub profile',
      '  <span class="hi">linkedin</span>   open LinkedIn',
      '  <span class="hi">blog</span>       personal stories &amp; rides',
      '  <span class="hi">theme</span>      toggle dark/light mode',
      '  <span class="hi">uptime</span>     how long this page has been open',
      '  <span class="hi">ping</span>       latency check 😄',
      '  <span class="hi">coffee</span>     important system info',
      '  <span class="hi">sudo</span>       try it...',
      '  <span class="hi">open &lt;section&gt;</span>  jump to a section',
      '  <span class="hi">clear</span>      wipe screen',
      '',
      '<span class="dm">press ` to toggle · Ctrl+K for command palette</span>',
    ],
    about: () => [
      '<span class="hi">Ravi Varma Gottumukkala</span>',
      'Full Stack Engineer · 5+ years',
      'Full-Time @ Equinix · San Jose, CA',
      'MS CS — UMBC · 2× AWS Certified',
      '',
      'Coffee-fueled. Kafka-brained. Occasionally rides motorcycles into the Himalayas.',
    ],
    skills: () => [
      '<span class="hi">Stack:</span>',
      '  backend   Java, Spring Boot, Spring Batch',
      '  frontend  React, Angular, Node.js',
      '  cloud     AWS (EKS, ECS, Lambda, S3), K8s',
      '  data      Kafka, RabbitMQ, Redis, Elasticsearch',
      '  devops    Jenkins, GitHub Actions, Grafana',
      '  tools     Temporal, Docker, Git',
    ],
    work: () => [
      '<span class="hi">Career:</span>',
      '  2026–now   Full Stack (FTE)      @ Equinix',
      '  2025–2026  Full Stack (contract)  @ Equinix',
      '  2023–2025  Application Dev        @ UMBC',
      '  2020–2022  Application Dev        @ TCS',
      '  2020       Software Engineer      @ IT Services Co.',
      '',
      '<span class="dm">type `open experience` to jump there</span>',
    ],
    projects: () => [
      '<span class="hi">Things I Built:</span>',
      '  — Cross-connect ordering engine (Spring Batch, millions of records)',
      '  — Configurable validation engine for network provisioning',
      '  — Event-driven async pipeline (Kafka, RabbitMQ, Temporal)',
      '  — Spring Boot Rate Limiter  (Redis, @RateLimit annotation)',
      '  — Kafka DLQ Monitor  (inspect + retry dead letter messages)',
      '  — Portfolio v4 (this one — yes, it has a terminal)',
      '',
      '<span class="dm">type `open projects` to see them all</span>',
    ],
    contact: () => [
      '<span class="hi">Get in touch:</span>',
      '  email   rvgottumukkala98@gmail.com',
      '  phone   +1 (667) 464-8539',
      '  github  github.com/rvgottumukkala',
      '  li      linkedin.com/in/ravi-varma-g',
      '',
      '<span class="dm">type `open contact` to scroll there</span>',
    ],
    resume: () => {
      window.open('/assets/docs/Resume_eqx_2.pdf', '_blank');
      return ['<span class="ok">✓ Opening resume in new tab…</span>'];
    },
    github: () => {
      window.open('https://github.com/rvgottumukkala', '_blank');
      return ['<span class="ok">✓ Opening GitHub…</span>'];
    },
    linkedin: () => {
      window.open('https://linkedin.com/in/ravi-varma-g', '_blank');
      return ['<span class="ok">✓ Opening LinkedIn…</span>'];
    },
    blog: () => {
      navigate('/personal');
      return ['<span class="ok">→ Heading to personal page…</span>'];
    },
    theme: () => {
      toggleTheme();
      const lm = document.documentElement.classList.contains('light-mode');
      return [`<span class="ok">✓ Switched to ${lm ? 'dark' : 'light'} mode</span>`];
    },
    open: (arg) => {
      const map: Record<string, string> = {
        hero: '#hero',
        about: '#about',
        skills: '#skills',
        experience: '#experience',
        projects: '#projects',
        contact: '#contact',
      };
      const target = arg ? map[arg] : undefined;
      if (target) {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return [`<span class="ok">✓ Jumping to #${arg}…</span>`];
        }
      }
      return [`<span class="er">Unknown section: ${arg}</span>`, '  try: hero, about, skills, experience, projects, contact'];
    },
    uptime: () => {
      const s = Math.floor((Date.now() - pageLoadTime) / 1000);
      const m = Math.floor(s / 60);
      const sec = s % 60;
      return [`<span class="hi">Page uptime:</span> ${m}m ${sec}s`, "You've been here a while. I respect that."];
    },
    ping: () => [
      'PING ravi.dev',
      '64 bytes from ravi.dev: icmp_seq=1 ttl=64 time=0.042ms',
      '64 bytes from ravi.dev: icmp_seq=2 ttl=64 time=0.039ms',
      '64 bytes from ravi.dev: icmp_seq=3 ttl=64 time=0.041ms',
      '<span class="ok">3 packets transmitted, 3 received, 0% packet loss</span>',
    ],
    coffee: () => [
      '<span class="hi">☕ Coffee Status Report</span>',
      '  cups today:    ██████░░░░  3 / 5',
      '  current mood:  caffeinated and dangerous',
      '  next meeting:  fueled and ready',
      '<span class="dm">this terminal runs on espresso and Sprint tickets</span>',
    ],
    sudo: () => ['<span class="er">Nice try.</span>', 'sudo: you are not in the sudoers file.', 'This incident will be reported (to absolutely no one).'],
    ls: () => ['hero/  about/  skills/  experience/  projects/  contact/', '<span class="dm">tip: `open &lt;section&gt;` jumps to any of these</span>'],
    pwd: () => ['/home/ravi/portfolio'],
    whoami: () => ['ravi — full stack engineer, distributed systems nerd, mountain motorcyclist'],
    date: () => [new Date().toLocaleString() + ' (your local time)'],
    hi: () => ['<span class="hi">hey 👋</span>  — type <span class="hi">help</span> to see what this thing can do'],
    hello: () => ['<span class="hi">hello!</span> — type <span class="hi">help</span> to explore'],
    clear: () => {
      setLines([]);
      return null;
    },
  };

  function print(newLines: string[] | null) {
    if (!newLines) return;
    setLines((prev) => [...prev, ...newLines]);
  }

  function run(cmd: string) {
    const t = cmd.trim().toLowerCase();
    setLines((prev) => [...prev, `<span class="hi">$</span> ${cmd}`]);
    if (!t) return;
    histRef.current.unshift(cmd);
    hiRef.current = -1;
    const parts = t.split(/\s+/);
    const fn = cmds[parts[0]];
    if (fn) {
      print(fn(parts[1]));
    } else {
      print([`<span class="er">not found: ${t}</span> — try <span class="hi">help</span>`]);
    }
  }

  useEffect(() => {
    outRef.current && (outRef.current.scrollTop = outRef.current.scrollHeight);
  }, [lines]);

  function lockBodyScroll() {
    scrollYRef.current = window.scrollY;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = -scrollYRef.current + 'px';
    document.body.style.width = '100%';
  }
  function unlockBodyScroll() {
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, scrollYRef.current || 0);
  }

  function doToggle() {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        lockBodyScroll();
        if (lines.length === 0) {
          print(['<span class="hi">ravi.dev terminal</span>', '<span class="dm">type help to start · press backtick to close</span>', '']);
        }
        setTimeout(() => inputRef.current?.focus(), 100);
      } else {
        unlockBodyScroll();
      }
      return next;
    });
  }

  useEffect(() => {
    registerRef({ toggle: doToggle });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines]);

  return (
    <>
      <div id="term-backdrop" className={open ? 'open' : ''} onClick={doToggle} />
      <button id="term-btn" onClick={doToggle}>
        <i className="fas fa-terminal" />
        <span className="term-label">&nbsp;Terminal</span>
        <span className="tk">
          <kbd>`</kbd>
        </span>
      </button>
      <div id="terminal" className={open ? 'open' : ''} style={{ display: open ? 'block' : 'none' }}>
        <div className="term-head">
          <div className="term-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="term-title">ravi@portfolio ~/</span>
          <button className="term-x" onClick={doToggle}>
            ✕
          </button>
        </div>
        <div
          id="term-out"
          ref={outRef}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {lines.map((l, i) => (
            <div key={i} dangerouslySetInnerHTML={{ __html: l }} />
          ))}
        </div>
        <div className="term-row">
          <span className="tp">$</span>
          <input
            id="term-input"
            ref={inputRef}
            placeholder="type 'help'"
            autoComplete="off"
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                run(input);
                setInput('');
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (hiRef.current < histRef.current.length - 1) {
                  hiRef.current++;
                  setInput(histRef.current[hiRef.current]);
                }
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (hiRef.current > 0) {
                  hiRef.current--;
                  setInput(histRef.current[hiRef.current]);
                } else {
                  hiRef.current = -1;
                  setInput('');
                }
              }
            }}
          />
        </div>
      </div>
    </>
  );
}
