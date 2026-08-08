import { useEffect, useRef } from 'react';

const GIBILI = '/assets/images/misc/gibili.png';

function usePhotoBanner(cardRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const card = cardRef.current;
    const grid = card?.querySelector<HTMLDivElement>('.ab-tile-grid');
    const stage = card?.querySelector<HTMLElement>('.ab-photo-stage');
    const img = card?.querySelector<HTMLImageElement>('.ab-photo-reveal');
    if (!card || !grid || !stage || !img) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const cols = 12,
      rows = 7,
      total = cols * rows;

    function buildTiles() {
      const natW = img!.naturalWidth,
        natH = img!.naturalHeight;
      const w = stage!.clientWidth,
        h = stage!.clientHeight;
      if (!natW || !natH || !w || !h) return;
      grid!.innerHTML = '';

      const scale = Math.max(w / natW, h / natH);
      const renderedW = natW * scale,
        renderedH = natH * scale;
      const offX = (w - renderedW) * 0.5;
      const offY = (h - renderedH) * 0.2;
      const tw = w / cols,
        th = h / rows;

      const order: number[] = [];
      for (let i = 0; i < total; i++) order.push(i);
      order.sort(() => Math.random() - 0.5);
      const rank = new Array(total);
      order.forEach((tileIndex, i) => {
        rank[tileIndex] = i;
      });

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const tile = document.createElement('div');
          tile.className = 'ab-tile';
          tile.style.backgroundImage = `url('${GIBILI}')`;
          tile.style.backgroundSize = `${renderedW}px ${renderedH}px`;
          tile.style.backgroundPosition = `${offX - c * tw}px ${offY - r * th}px`;
          if (!reduce) tile.style.transitionDelay = ((rank[idx] / total) * 0.5).toFixed(2) + 's';
          grid!.appendChild(tile);
        }
      }
    }

    if (img.complete && img.naturalWidth) buildTiles();
    else img.addEventListener('load', buildTiles, { once: true });

    let resizeTimer = 0;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildTiles, 200);
    }
    window.addEventListener('resize', onResize);

    function onClick() {
      card!.classList.toggle('revealed');
    }
    card.addEventListener('click', onClick);

    const fine = window.matchMedia?.('(hover:hover) and (pointer:fine)').matches;
    let raf = 0;
    let lastEvent: PointerEvent | null = null;
    function apply() {
      raf = 0;
      const rect = card!.getBoundingClientRect();
      const px = (lastEvent!.clientX - rect.left) / rect.width;
      const py = (lastEvent!.clientY - rect.top) / rect.height;
      card!.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      card!.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }
    function onPointerEnter() {
      card!.classList.add('glowing');
    }
    function onPointerMove(e: PointerEvent) {
      lastEvent = e;
      if (!raf) raf = requestAnimationFrame(apply);
    }
    function onPointerLeave() {
      card!.classList.remove('glowing');
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }
    if (fine && !reduce) {
      card.addEventListener('pointerenter', onPointerEnter);
      card.addEventListener('pointermove', onPointerMove);
      card.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      card.removeEventListener('click', onClick);
      card.removeEventListener('pointerenter', onPointerEnter);
      card.removeEventListener('pointermove', onPointerMove);
      card.removeEventListener('pointerleave', onPointerLeave);
      clearTimeout(resizeTimer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [cardRef]);
}

export function About({ onCopyEmail }: { onCopyEmail: (btn: HTMLButtonElement) => void }) {
  const bannerRef = useRef<HTMLDivElement>(null);
  usePhotoBanner(bannerRef);

  return (
    <section id="about">
      <div className="wrap">
        <div className="eyebrow rv">Get to Know Me</div>
        <h2 className="sec-title rv">
          Where <span className="gr">Precision</span> Meets <span className="gr">Scale.</span>
        </h2>
        <p className="sec-sub rv">
          Full Stack Engineer at Equinix — building the infrastructure that keeps global networks connected.
        </p>

        <div className="about-photo-banner rv" id="aboutPhotoBanner" ref={bannerRef}>
          <div className="ab-photo-stage">
            <img className="ab-photo-reveal" src={GIBILI} alt="Ravi Varma" loading="lazy" />
            <div className="ab-bw-layer">
              <div className="ab-tile-grid" id="abTileGrid" aria-hidden="true" />
            </div>
          </div>
          <div className="ab-photo-scrim" />
          <div className="ab-banner-soc">
            <a href="mailto:rvgottumukkala98@gmail.com" className="ab-soc">
              <i className="fas fa-envelope" />
            </a>
            <a href="https://www.linkedin.com/in/ravi-varma-g/" target="_blank" rel="noreferrer" className="ab-soc">
              <i className="fab fa-linkedin" />
            </a>
            <a href="#" className="ab-soc">
              <i className="fab fa-github" />
            </a>
            <a href="tel:+16674648539" className="ab-soc">
              <i className="fas fa-phone" />
            </a>
          </div>
          <div className="ab-banner-id">
            <div className="ab-role-badge">
              <i className="fas fa-code" /> Full Stack Engineer
            </div>
            <div className="ab-banner-name">
              Ravi Varma <span>Gottumukkala</span>
            </div>
            <div className="ab-banner-meta">
              <div className="ab-ploc">
                <i className="fas fa-map-marker-alt" /> &nbsp;San Jose, California
              </div>
              <div className="ab-status-chip">
                <span className="chip-dot" />
                <span>Open to opportunities</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-bento">
          <div className="ab-card ab-expertise-card rv" style={{ ['--d' as string]: '.06s' }}>
            <div className="ab-exp-label">Core Expertise</div>
            <div className="ab-exp-pills">
              <span className="ab-exp-pill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="" />Java
              </span>
              <span className="ab-exp-pill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" alt="" />Spring Boot
              </span>
              <span className="ab-exp-pill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="" />React
              </span>
              <span className="ab-exp-pill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="" />Python
              </span>
              <span className="ab-exp-pill">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg"
                  alt=""
                />
                AWS
              </span>
              <span className="ab-exp-pill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="" />Docker
              </span>
              <span className="ab-exp-pill">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg"
                  alt=""
                />
                Kafka
              </span>
              <span className="ab-exp-pill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" alt="" />K8s
              </span>
            </div>
          </div>

          <div className="ab-card ab-stat rv" style={{ ['--d' as string]: '.1s' }}>
            <div className="ab-ring-wrap">
              <div className="ab-ring-track" style={{ ['--arc' as string]: '78%' }} />
              <div className="ab-ring-inner">
                <i className="ab-ring-icon fas fa-briefcase" />
                <div className="ab-ring-num">5+</div>
              </div>
            </div>
            <div className="ab-stat-lbl">Years Building</div>
          </div>
          <div className="ab-card ab-stat rv" style={{ ['--d' as string]: '.16s' }}>
            <div className="ab-ring-wrap">
              <div className="ab-ring-track" style={{ ['--arc' as string]: '65%' }} />
              <div className="ab-ring-inner">
                <i className="ab-ring-icon fas fa-building" />
                <div className="ab-ring-num">4</div>
              </div>
            </div>
            <div className="ab-stat-lbl">Companies</div>
          </div>
          <div className="ab-card ab-stat rv" style={{ ['--d' as string]: '.22s' }}>
            <div className="ab-ring-wrap">
              <div className="ab-ring-track" style={{ ['--arc' as string]: '88%' }} />
              <div className="ab-ring-inner">
                <i className="ab-ring-icon fab fa-aws" />
                <div className="ab-ring-num">2×</div>
              </div>
            </div>
            <div className="ab-stat-lbl">AWS Certified</div>
          </div>

          <div className="ab-card ab-bio rv" style={{ ['--d' as string]: '.14s' }}>
            <div className="ab-bio-quote">
              &quot;Engineer by craft, builder at heart — from schema design to deployed UI.&quot;
            </div>
            <p className="ab-bio-text">
              Currently building <strong>global network provisioning systems</strong> at Equinix. Five
              years across TCS, UMBC, and now Equinix — Java, Spring Boot, Kafka, Redis, and React. I
              care about systems that stay up, code that&apos;s maintainable six months later, and
              interfaces that feel effortless.
            </p>
            <div className="ab-bio-links">
              <a href="/assets/docs/Resume_eqx_2.pdf" target="_blank" rel="noreferrer" className="bf" style={{ fontSize: '.85rem', padding: '11px 22px' }}>
                <i className="fas fa-arrow-down" /> Resume
              </a>
              <a href="https://www.linkedin.com/in/ravi-varma-g/" target="_blank" rel="noreferrer" className="bg" style={{ fontSize: '.85rem', padding: '11px 22px' }}>
                <i className="fab fa-linkedin" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="ab-card ab-edu-card rv" style={{ ['--d' as string]: '.24s' }}>
            <div className="ab-sub-label">
              <i className="fas fa-graduation-cap" /> Education
            </div>
            <div className="ab-edu-item">
              <div className="ab-edu-deg">MS Computer Science</div>
              <div className="ab-edu-school">UMBC · Maryland, USA</div>
            </div>
            <div className="ab-edu-item">
              <div className="ab-edu-deg">B.Tech CSE</div>
              <div className="ab-edu-school">Andhra University · India</div>
            </div>
          </div>

          <div className="ab-card ab-cta-card rv" style={{ ['--d' as string]: '.3s' }}>
            <div className="ab-cta-dots">
              <span />
              <span />
              <span />
            </div>
            <div className="ab-cta-title">Let&apos;s Build Together</div>
            <div className="ab-cta-sub">Ready to ship something great? Let&apos;s talk.</div>
            <div className="ab-cta-email-row">
              <a href="mailto:rvgottumukkala98@gmail.com" className="ab-cta-handle">
                <i className="fas fa-envelope" /> rvgottumukkala98
              </a>
              <button
                className="ab-cta-copy"
                onClick={(e) => onCopyEmail(e.currentTarget)}
                title="Copy email"
              >
                <i className="fas fa-copy" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
