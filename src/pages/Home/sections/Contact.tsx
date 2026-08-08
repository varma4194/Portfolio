export function Contact({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <section id="contact">
      <div className="wrap" style={{ textAlign: 'center' }}>
        <div className="eyebrow rv">Contact</div>
        <div className="contact-big rv">
          Let&apos;s Build Something
          <br />
          <span className="gr">Extraordinary.</span>
        </div>
        <p className="sec-sub rv" style={{ marginBottom: 40 }}>
          Whether you&apos;re building a startup or scaling an enterprise, I&apos;m here to help ship
          clean, reliable software.
        </p>
        <button onClick={onOpenContact} className="bf rv contact-cta-btn">
          <i className="fas fa-paper-plane" /> Get in Touch &nbsp;→
        </button>
        <div className="contact-row rv">
          <a href="https://www.linkedin.com/in/ravi-varma-g/" target="_blank" rel="noreferrer" className="c-pill">
            <i className="fab fa-linkedin" /> LinkedIn
          </a>
          <a href="tel:+16674648539" className="c-pill">
            <i className="fas fa-phone" /> +1 (667) 464-8539
          </a>
          <a href="/assets/docs/Resume_eqx_2.pdf" target="_blank" rel="noreferrer" className="c-pill">
            <i className="fas fa-file-pdf" /> Resume
          </a>
          <div className="c-pill">
            <i className="fas fa-map-marker-alt" /> San Jose, CA
          </div>
        </div>
      </div>
    </section>
  );
}
