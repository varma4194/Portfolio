import { useEffect, useRef, useState } from 'react';
import './Home.css';
import { Seo } from '../../components/Seo';
import { useScrollReveal } from './hooks/useScrollReveal';
import { Cursor } from './components/Cursor';
import { Loader } from './components/Loader';
import { Nav } from './components/Nav';
import { CommandPalette, type CommandPaletteHandle } from './components/CommandPalette';
import { Terminal, type TerminalHandle } from './components/Terminal';
import { ContactModal, type ContactModalHandle } from './components/ContactModal';
import { ThemeNudge, type ThemeNudgeHandle } from './components/ThemeNudge';
import { Hero } from './sections/Hero';
import { Divider } from './sections/Divider';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Credentials } from './sections/Credentials';
import { Contact } from './sections/Contact';
import { FlipToPersonal } from './sections/FlipToPersonal';
import { Footer } from './sections/Footer';

export default function Home() {
  useScrollReveal();

  const [entered, setEntered] = useState(false);
  const [copyToast, setCopyToast] = useState(false);

  const cmdHandleRef = useRef<CommandPaletteHandle | null>(null);
  const termHandleRef = useRef<TerminalHandle | null>(null);
  const contactHandleRef = useRef<ContactModalHandle | null>(null);
  const nudgeHandleRef = useRef<ThemeNudgeHandle | null>(null);

  function openCmd() {
    cmdHandleRef.current?.open();
  }
  function toggleTerm() {
    termHandleRef.current?.toggle();
  }
  function openContactModal() {
    contactHandleRef.current?.open();
  }

  function handleEnter() {
    if (entered) return;
    setEntered(true);
    sessionStorage.setItem('ravi-entered', '1');
    document.getElementById('loader')?.classList.add('out');
    setTimeout(() => {
      document.documentElement.style.overflow = '';
      document.documentElement.classList.add('site-entered');
      nudgeHandleRef.current?.show();
    }, 500);
  }

  function copyEmail(btn: HTMLButtonElement) {
    navigator.clipboard
      .writeText('rvgottumukkala98@gmail.com')
      .then(() => {
        btn.classList.add('copied');
        btn.innerHTML = '<i class="fas fa-check"></i>';
        setCopyToast(true);
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '<i class="fas fa-copy"></i>';
          setCopyToast(false);
        }, 2200);
      })
      .catch(() => {
        const el = document.createElement('input');
        el.value = 'rvgottumukkala98@gmail.com';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        btn.classList.add('copied');
        btn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '<i class="fas fa-copy"></i>';
        }, 2200);
      });
  }

  // Global keyboard shortcuts: Cmd/Ctrl+K palette, Escape close, backtick terminal
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        cmdHandleRef.current?.isOpen() ? cmdHandleRef.current.close() : cmdHandleRef.current?.open();
      }
      if (e.key === 'Escape') {
        cmdHandleRef.current?.isOpen() && cmdHandleRef.current.close();
      }
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      if (e.key === '`' && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
        e.preventDefault();
        toggleTerm();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="home-page">
      <Seo
        title="Ravi Varma Gottumukkala — Full Stack Engineer"
        description="Full Stack Engineer at Equinix building global network provisioning systems. Java, Spring Boot, Kafka, React, AWS. 5+ years, 2x AWS Certified."
      />
      <Cursor />
      {!entered && <Loader onEnter={handleEnter} />}

      <ThemeNudge registerRef={(h) => (nudgeHandleRef.current = h)} />

      <CommandPalette onOpenTerminal={toggleTerm} registerRef={(h) => (cmdHandleRef.current = h)} />

      <Nav onOpenCmd={openCmd} />

      <Hero onOpenContact={openContactModal} />
      <Divider />
      <About onCopyEmail={copyEmail} />
      <Experience />
      <Skills />
      <Projects />
      <Credentials />
      <Contact onOpenContact={openContactModal} />
      <FlipToPersonal />
      <Footer />

      <ContactModal registerRef={(h) => (contactHandleRef.current = h)} />

      <div id="copy-toast" className={`copy-toast${copyToast ? ' show' : ''}`}>
        Email copied!
      </div>

      <Terminal registerRef={(h) => (termHandleRef.current = h)} />
      <button id="cmd-shortcut-btn" onClick={openCmd}>
        <i className="fas fa-search" />
        <span className="cmd-label">
          &nbsp;Search &nbsp;<kbd>⌘K</kbd>
        </span>
      </button>
    </div>
  );
}
