import { useEffect, useRef, useState } from 'react';

export interface ContactModalHandle {
  open: () => void;
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactModal({ registerRef }: { registerRef: (handle: ContactModalHandle) => void }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [errorHtml, setErrorHtml] = useState('');
  const scrollYRef = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  function doOpen() {
    scrollYRef.current = window.scrollY;
    setOpen(true);
    document.body.style.position = 'fixed';
    document.body.style.top = '-' + scrollYRef.current + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.overflow = 'hidden';
  }
  function close() {
    setOpen(false);
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.overflow = '';
    window.scrollTo(0, scrollYRef.current);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useState(() => {
    registerRef({ open: doOpen });
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem('cf-name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('cf-email') as HTMLInputElement).value.trim();
    const subject = (form.elements.namedItem('cf-subject') as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem('cf-msg') as HTMLTextAreaElement).value.trim();

    setStatus('sending');
    let sent = false;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch('https://formsubmit.co/ajax/rvgottumukkala98@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          _subject: subject || `Portfolio message from ${name}`,
          message,
          _captcha: 'false',
          _template: 'table',
        }),
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      const data = await res.json();
      if (data.success === 'true' || data.success === true) sent = true;
    } catch {
      // fall through to mailto fallback
    }

    if (sent) {
      setStatus('sent');
      formRef.current?.reset();
      setTimeout(() => setStatus('idle'), 6000);
    } else {
      setStatus('error');
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const sub = encodeURIComponent(subject || `Portfolio message from ${name}`);
      setErrorHtml(
        `Network issue — <a href="mailto:rvgottumukkala98@gmail.com?subject=${sub}&body=${body}" style="color:var(--o);text-decoration:underline" target="_blank" rel="noreferrer">click here to send directly</a>`,
      );
    }
  }

  return (
    <div
      id="contact-modal"
      className={`cmodal-backdrop${open ? ' open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="cmodal-box">
        <button className="cmodal-close" onClick={close}>
          <i className="fas fa-times" />
        </button>

        <div className="cmodal-left">
          <div className="cmodal-title">Let&apos;s Connect</div>
          <p className="cmodal-desc">
            I&apos;m always open to new opportunities, collaborations, and interesting problems to solve.
          </p>
          <div className="cmodal-info-list">
            <div className="cmodal-info-item">
              <div className="cmodal-info-icon">
                <i className="fas fa-envelope" />
              </div>
              <div className="cmodal-info-body">
                <div className="cmodal-info-label">Email</div>
                <div className="cmodal-info-val">rvgottumukkala98@gmail.com</div>
              </div>
              <a href="mailto:rvgottumukkala98@gmail.com" className="cmodal-info-link">
                <i className="fas fa-arrow-up-right-from-square" />
              </a>
            </div>
            <div className="cmodal-info-item">
              <div className="cmodal-info-icon" style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>
                <i className="fas fa-phone" />
              </div>
              <div className="cmodal-info-body">
                <div className="cmodal-info-label">Phone</div>
                <div className="cmodal-info-val">+1 (667) 464-8539</div>
              </div>
              <a href="tel:+16674648539" className="cmodal-info-link">
                <i className="fas fa-arrow-up-right-from-square" />
              </a>
            </div>
            <div className="cmodal-info-item">
              <div className="cmodal-info-icon" style={{ background: 'rgba(255,179,71,0.15)', color: '#ffb347' }}>
                <i className="fas fa-map-marker-alt" />
              </div>
              <div className="cmodal-info-body">
                <div className="cmodal-info-label">Location</div>
                <div className="cmodal-info-val">San Jose, California</div>
              </div>
            </div>
            <div className="cmodal-info-item">
              <div className="cmodal-info-icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>
                <i className="fas fa-clock" />
              </div>
              <div className="cmodal-info-body">
                <div className="cmodal-info-label">Response Time</div>
                <div className="cmodal-info-val">Within 24 hours</div>
              </div>
            </div>
          </div>
          <div className="cmodal-follow-label">Follow Me</div>
          <div className="cmodal-follow-icons">
            <a href="https://www.linkedin.com/in/ravi-varma-g/" target="_blank" rel="noreferrer" className="cmodal-soc">
              <i className="fab fa-linkedin" />
            </a>
            <a href="#" className="cmodal-soc">
              <i className="fab fa-github" />
            </a>
            <a href="mailto:rvgottumukkala98@gmail.com" className="cmodal-soc">
              <i className="fas fa-envelope" />
            </a>
          </div>
        </div>

        <div className="cmodal-right">
          <div className="cmodal-form-title">Send a Message</div>
          <p className="cmodal-form-sub">Fill out the form and I&apos;ll get back to you as soon as possible.</p>
          <form id="contact-form" className="cmodal-form" ref={formRef} onSubmit={handleSubmit}>
            <div className="cmodal-row">
              <input type="text" name="cf-name" placeholder="Your name" required className="cmodal-input" />
              <input type="email" name="cf-email" placeholder="Your email" required className="cmodal-input" />
            </div>
            <input type="text" name="cf-subject" placeholder="Subject" required className="cmodal-input" />
            <textarea name="cf-msg" placeholder="Your message..." required className="cmodal-textarea" />
            <button
              type="submit"
              className="cmodal-send-btn"
              id="cf-btn"
              disabled={status === 'sending'}
              style={status === 'sent' ? { background: '#22c55e', color: '#000' } : undefined}
            >
              {status === 'sending' && (
                <>
                  <i className="fas fa-circle-notch fa-spin" /> Sending…
                </>
              )}
              {status === 'sent' && (
                <>
                  <i className="fas fa-check" /> Message Sent!
                </>
              )}
              {(status === 'idle' || status === 'error') && (
                <>
                  <i className="fas fa-paper-plane" /> Send Message
                </>
              )}
            </button>
            <div
              id="cf-status"
              className={`cmodal-status${status === 'sent' ? ' ok' : ''}${status === 'error' ? ' err' : ''}`}
            >
              {status === 'sent' && "✅ Got it! I'll get back to you within 24 hours."}
              {status === 'error' && <span className="err" dangerouslySetInnerHTML={{ __html: errorHtml }} />}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
