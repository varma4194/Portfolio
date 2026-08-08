import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Personal.css';
import { Seo } from '../../components/Seo';
import { ThemeToggle } from '../../components/ThemeToggle';
import { TransitionLink } from '../../components/RouteTransition/TransitionLink';
import { useRouteTransition } from '../../components/RouteTransition/RouteTransition';
import { AudioPlayer, type Track } from '../../components/AudioPlayer/AudioPlayer';

const TRACKS: Track[] = [
  { title: 'Let it Ride', artist: 'Anno Domini Beats', emoji: '🏔️', src: '/assets/audio/let_it_ride.mp3' },
  { title: 'You and I', artist: 'Telecasted', emoji: '🏍️', src: '/assets/audio/you&I.mp3' },
  { title: 'Pangong Blue', artist: 'then update the src paths', emoji: '🌊', src: '' },
  { title: 'Spiti Night', artist: 'art is optional — emoji works', emoji: '🌌', src: '' },
];

export default function Personal() {
  const navigate = useNavigate();
  const { navigateWithTransition } = useRouteTransition();

  // Escape → back to portfolio (ignores typing & in-flight transitions)
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (document.querySelector('.page-portal')) return;
      navigate('/');
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [navigate]);

  return (
    <div className="personal-page">
      <Seo
        title="Beyond Code — Ravi Varma Gottumukkala"
        description="Mountains, motorbikes, and open roads. Trip stories from Ladakh and Spiti Valley — the other side of a full stack engineer."
      />
      <div className="fw-nav">
        <div className="fw-nav-title">
          Ravi <span>Beyond Code</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ThemeToggle />
          <TransitionLink to="/" themeKey="portfolio" className="fw-back">
            <i className="fas fa-arrow-left" /> Back to Portfolio
          </TransitionLink>
        </div>
      </div>

      <div className="fw-hero">
        <div className="fw-eyebrow">The other side of me</div>
        <h1 className="fw-title">
          Mountains, bikes
          <br />
          and <span className="warm">open roads.</span>
        </h1>
        <p className="fw-subtitle">
          When I&apos;m not writing code, I&apos;m chasing horizons. These are some of the trips that
          changed how I think, live and see the world.
        </p>
        <div className="keep-scroll" style={{ marginTop: 36 }}>
          <div className="mico" />
          <span>Scroll</span>
        </div>
      </div>

      <div className="fw-sections">
        <div className="fw-section-title">
          <i className="fas fa-motorcycle" />
          &nbsp; Bikes &amp; Rides
        </div>
        <div className="fw-bikes-grid">
          <div className="fw-photo-card">
            <img src="/assets/images/profile/ravi-bike.jpeg" alt="My bike" />
          </div>
          <div className="fw-card">
            <span className="fw-card-ico">🏍️</span>
            <div className="fw-card-title">Two-wheel Therapy</div>
            <div className="fw-card-body">
              Nothing clears the head like a long ride. Highway or mountain road — it doesn&apos;t
              matter. The throttle is the best reset button I know. Some of my clearest thinking
              happens at 80 kmph with the wind in my face and no notifications.
            </div>
            <span className="fw-card-tag">Weekend ritual</span>
          </div>
          <AudioPlayer tracks={TRACKS} label="The Ride Playlist" tagline="Somewhere between a mountain pass and a wrong turn" />
        </div>

        <div className="fw-section-title">
          <i className="fas fa-mountain" />
          &nbsp; Ladakh — The Roof of the World
        </div>
        <a
          href="/ladakh"
          className="trip-card"
          onClick={(e) => {
            e.preventDefault();
            navigateWithTransition('ladakh', '/ladakh');
          }}
        >
          <div className="trip-collage">
            <div className="span-2">
              <img src="/assets/images/profile/ravi7.jpeg" alt="Ladakh" />
            </div>
            <div>
              <img src="/assets/images/profile/ravi9.jpeg" alt="Ladakh" />
            </div>
            <div>
              <img src="/assets/images/leh/leh9.jpg" alt="Khardung La" />
            </div>
            <div>
              <img src="/assets/images/profile/ravi3.jpeg" alt="Leh" />
            </div>
            <div>
              <img src="/assets/images/leh/leh25.jpg" alt="Pangong" />
            </div>
          </div>
          <div className="trip-info">
            <div>
              <div className="trip-kicker">Trip 01 · Ladakh · 7 Days</div>
              <div className="trip-title">The Roof of the World&nbsp;🏔️</div>
              <div className="trip-route">Leh → Khardung La → Nubra → Pangong → Man Village</div>
            </div>
            <div className="trip-stats">
              <div style={{ textAlign: 'center' }}>
                <div className="trip-stat-val trip-stat-peak">5,602m</div>
                <div className="trip-stat-lab">Peak</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div className="trip-stat-val trip-stat-dist">~700km</div>
                <div className="trip-stat-lab">Rode</div>
              </div>
            </div>
            <div className="trip-cta">
              🏍️&nbsp; Ride the Route <span className="cta-arrow">→</span>
            </div>
          </div>
        </a>

        <div className="fw-section-title">
          <i className="fas fa-route" />
          &nbsp; Spiti Valley — The Journey Itself Is the Destination
        </div>
        <a
          href="/spiti"
          className="trip-card spiti"
          onClick={(e) => {
            e.preventDefault();
            navigateWithTransition('spiti', '/spiti');
          }}
        >
          <div className="trip-collage mirror">
            <div>
              <img src="/assets/images/profile/ravi11.jpeg" alt="Spiti water crossing" />
            </div>
            <div>
              <img src="/assets/images/profile/ravi14.jpeg" alt="Kunzum Pass" />
            </div>
            <div className="span-2">
              <img src="/assets/images/profile/ravi13.jpeg" alt="Kaza valley" />
            </div>
            <div>
              <img src="/assets/images/profile/ravi16.jpeg" alt="Key Monastery" />
            </div>
            <div>
              <img src="/assets/images/spiti/spiti27.jpeg" alt="Spiti roads" />
            </div>
          </div>
          <div className="trip-info">
            <div>
              <div className="trip-kicker">Trip 02 · Spiti Valley · 8 Days</div>
              <div className="trip-title">The Journey Is the Destination&nbsp;🏞️</div>
              <div className="trip-route">Delhi → Manali → Kunzum La → Kaza → Hikkim → Key Monastery</div>
            </div>
            <div className="trip-stats">
              <div style={{ textAlign: 'center' }}>
                <div className="trip-stat-val trip-stat-peak">4,551m</div>
                <div className="trip-stat-lab">Kunzum</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div className="trip-stat-val trip-stat-dist" style={{ color: '#ffb347' }}>
                  ~900km
                </div>
                <div className="trip-stat-lab">Rode</div>
              </div>
            </div>
            <div className="trip-cta">
              🏍️&nbsp; Ride the Route <span className="cta-arrow">→</span>
            </div>
          </div>
        </a>

        <div className="fw-grid-3" style={{ marginBottom: 60 }}>
          <div className="fw-card">
            <span className="fw-card-ico">⚡</span>
            <div className="fw-card-title">The Roads</div>
            <div className="fw-card-body">
              Spiti roads are not roads — they&apos;re suggestions. Loose gravel, blind corners,
              single-lane paths cut into cliffsides. Every kilometre earns your respect.
            </div>
            <span className="fw-card-tag">Earned every metre</span>
          </div>
          <div className="fw-card">
            <span className="fw-card-ico">🌌</span>
            <div className="fw-card-title">Nights in the Valley</div>
            <div className="fw-card-body">
              No light pollution, no sound. Spiti at night has the kind of sky that makes you feel
              small in the best possible way. Stars so dense it looks like someone spilled milk
              across the sky.
            </div>
            <span className="fw-card-tag">Best skies I&apos;ve seen</span>
          </div>
          <div className="fw-card">
            <span className="fw-card-ico">🤝</span>
            <div className="fw-card-title">The People</div>
            <div className="fw-card-body">
              In the most remote villages, complete strangers offered food, shelter and help without
              being asked. That generosity — no transaction, no reason — stays with you longer than
              any photo.
            </div>
            <span className="fw-card-tag">Changed my perspective</span>
          </div>
        </div>

        <div className="fw-section-title">
          <i className="fas fa-seedling" />
          &nbsp; What I&apos;m into right now
        </div>
        <div className="fw-grid-3" style={{ marginBottom: 20 }}>
          <div className="fw-card">
            <span className="fw-card-ico">📚</span>
            <div className="fw-card-title">Reading</div>
            <div className="fw-card-body">
              Designing Data-Intensive Applications. Also anything about how people make decisions
              under uncertainty — turns out Spiti prepared me well for that.
            </div>
          </div>
          <div className="fw-card">
            <span className="fw-card-ico">🤖</span>
            <div className="fw-card-title">Exploring</div>
            <div className="fw-card-body">
              Agentic AI systems, LangGraph, multi-agent patterns. The same curiosity that took me to
              Spiti drives how I approach new technology.
            </div>
          </div>
          <div className="fw-card">
            <span className="fw-card-ico">🗺️</span>
            <div className="fw-card-title">Planning</div>
            <div className="fw-card-body">
              Next route is already being researched. If you have a suggestion — mountains preferred,
              guardrails optional — I&apos;m listening.
            </div>
          </div>
        </div>
      </div>

      <div className="fw-cta-section">
        <div className="fw-cta-text">
          Got a route suggestion?
          <br />
          <span className="warm">Let&apos;s talk about it.</span>
        </div>
        <div className="fw-cta-btns">
          <a href="mailto:rvgottumukkala98@gmail.com" className="fw-cta-say-hello">
            <i className="fas fa-envelope" /> Say hello
          </a>
          <TransitionLink to="/" themeKey="portfolio" className="fw-cta-back">
            <i className="fas fa-code" /> Back to Portfolio
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
