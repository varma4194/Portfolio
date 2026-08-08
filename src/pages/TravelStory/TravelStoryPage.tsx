import { useEffect } from 'react';
import { Seo } from '../../components/Seo';
import { ThemeToggle } from '../../components/ThemeToggle';
import { TransitionLink } from '../../components/RouteTransition/TransitionLink';
import { useRouteTransition } from '../../components/RouteTransition/RouteTransition';
import { useTravelStoryEngine } from './useTravelStoryEngine';
import type { TravelStoryData } from './types';

export function TravelStoryPage({ data }: { data: TravelStoryData }) {
  useTravelStoryEngine(data);
  const { navigateWithTransition } = useRouteTransition();

  useEffect(() => {
    function onEscape() {
      navigateWithTransition('personal', '/personal');
    }
    window.addEventListener('travel-story-escape', onEscape);
    return () => window.removeEventListener('travel-story-escape', onEscape);
  }, [navigateWithTransition]);

  return (
    <div className="travel-story-page">
      <Seo title={data.seoTitle} description={data.seoDescription} />
      {data.ambientEffects && <div id="atmosphere" />}
      <div id="progress-bar" />

      <nav id="top-nav">
        <span className="nav-eye">{data.navEyebrow}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ThemeToggle />
          <TransitionLink to="/personal" themeKey="personal" className="nav-back">
            <i className="fas fa-arrow-left" /> Back to Ravi&apos;s World
          </TransitionLink>
        </div>
      </nav>

      <div id="cur-dot" />
      <div id="cur-ring" />
      <div id="cur-moto">🏍️</div>

      <div id="lightbox">
        <button id="lb-close">✕</button>
        <img id="lb-img" src="" alt="" />
      </div>

      <div id="map-layer">
        <div id="map" />
        <div id="map-vignette" />
      </div>

      {data.ambientEffects && <div id="water-layer" />}

      <div id="loc-badge">
        <div className="lb-dot" />
        <span id="lb-loc-name">{data.chapters[0].location}</span>
        <span id="lb-coords">
          {data.chapters[0].coords[0].toFixed(4)}°N · {data.chapters[0].coords[1].toFixed(4)}°E · {data.chapters[0].alt}
        </span>
      </div>

      <div id="alt-pill">
        <span id="ap-val">{data.chapters[0].alt}</span>
        <span id="ap-lab">Altitude</span>
        <span id="ap-tmp">{data.chapters[0].tmp}</span>
      </div>

      {data.tripMeter && (
        <div id="trip-pill">
          <span id="tp-val">0 km</span>
          <span id="tp-lab">Distance</span>
          <span id="tp-cond">
            <i className="fas fa-road" />
            <span id="tp-cond-text">{data.chapters[0].cond}</span>
          </span>
        </div>
      )}

      <div id="ch-dots">
        {data.chapters.map((ch, i) => (
          <div key={ch.num} className={`ch-dot${i === 0 ? ' active' : ''}`} data-ch={i} data-tip={ch.location} />
        ))}
      </div>

      <div id="music-player">
        <div id="mp-wrap">
          <div className="mp-header">
            <span className="mp-label">
              <i className="fas fa-headphones" /> Ride Playlist
            </span>
          </div>
          <div className="mp-track" id="mp-track-name">
            {data.tracks[0].name}
          </div>
          <div className="mp-sub" id="mp-track-sub">
            Track 1 of {data.tracks.length}
          </div>
          <div className="mp-controls">
            <button className="mp-btn" id="mp-prev-btn">
              <i className="fas fa-backward-step" />
            </button>
            <button className="mp-play-btn" id="mp-play-btn">
              <i className="fas fa-play" id="mp-play-ico" />
            </button>
            <button className="mp-btn" id="mp-next-btn">
              <i className="fas fa-forward-step" />
            </button>
            <div className="mp-prog-wrap">
              <div className="mp-prog" id="mp-prog">
                <div className="mp-fill" id="mp-fill" />
              </div>
              <div className="mp-times">
                <span id="mp-cur">0:00</span>
                <span id="mp-dur">0:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="story-card" data-lenis-prevent />

      <button id="scroll-down-btn" title="Next chapter">
        <i className="fas fa-chevron-down" />
      </button>

      <section id="hero">
        <canvas id="star-canvas" />
        {data.hero.flags && (
          <div className="hero-flags">
            <svg viewBox="0 0 1440 30" preserveAspectRatio="none">
              <path d="M0,8 Q360,24 720,12 T1440,8" stroke="rgba(255,255,255,0.2)" strokeWidth={0.7} fill="none" />
              <g>
                <rect x="60" y="6" width="18" height="14" fill="#ff6b35" opacity=".8" />
                <rect x="140" y="8" width="18" height="14" fill="#38bdf8" opacity=".8" />
                <rect x="220" y="10" width="18" height="14" fill="#f4f4f4" opacity=".8" />
                <rect x="300" y="12" width="18" height="14" fill="#ff9a3c" opacity=".8" />
                <rect x="380" y="13" width="18" height="14" fill="#0ea5e9" opacity=".8" />
                <rect x="460" y="14" width="18" height="14" fill="#ffb347" opacity=".8" />
                <rect x="540" y="14" width="18" height="14" fill="#7dd3fc" opacity=".8" />
                <rect x="620" y="13" width="18" height="14" fill="#ff6b35" opacity=".8" />
                <rect x="700" y="12" width="18" height="14" fill="#38bdf8" opacity=".8" />
                <rect x="780" y="11" width="18" height="14" fill="#f4f4f4" opacity=".8" />
                <rect x="860" y="10" width="18" height="14" fill="#ff9a3c" opacity=".8" />
                <rect x="940" y="9" width="18" height="14" fill="#0ea5e9" opacity=".8" />
                <rect x="1020" y="8" width="18" height="14" fill="#ffb347" opacity=".8" />
                <rect x="1100" y="7" width="18" height="14" fill="#7dd3fc" opacity=".8" />
                <rect x="1180" y="6" width="18" height="14" fill="#ff6b35" opacity=".8" />
                <rect x="1260" y="6" width="18" height="14" fill="#38bdf8" opacity=".8" />
                <rect x="1340" y="6" width="18" height="14" fill="#f4f4f4" opacity=".8" />
              </g>
            </svg>
          </div>
        )}
        <svg className="hero-mtn" viewBox="0 0 1440 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,290 L70,210 L130,250 L200,170 L270,240 L340,145 L420,210 L500,110 L580,185 L655,90 L730,165 L815,55 L895,130 L975,70 L1055,150 L1135,95 L1215,165 L1305,115 L1380,175 L1440,145 L1440,320 L0,320 Z"
            fill={data.hero.mountainFill}
          />
          <path d="M0,310 L90,270 L175,290 L265,245 L355,275 L445,235 L535,265 L625,240 L715,268 L815,240 L905,265 L1005,240 L1100,264 L1195,245 L1295,268 L1380,252 L1440,265 L1440,320 L0,320 Z" fill="rgba(12,12,12,0.9)" />
        </svg>
        <div className="hero-inner">
          <div className="h-eye">{data.hero.eyebrow}</div>
          <h1 className="h-title" dangerouslySetInnerHTML={{ __html: data.hero.titleHtml }} />
          <p className="h-sub">{data.hero.sub}</p>
          {data.hero.quote && <div className="h-quote">{data.hero.quote}</div>}
          <div className="h-stats">
            {data.hero.stats.map((s) => (
              <div key={s.lab}>
                <span className="hst-val">{s.val}</span>
                <span className="hst-lab">{s.lab}</span>
              </div>
            ))}
          </div>
          <button className="h-cta">🏍️&nbsp; Begin the Ride</button>
        </div>
        <div className="scroll-hint">
          <span className="sh-text">Scroll to ride</span>
          <div className="sh-bar" />
        </div>
      </section>

      <div id="journey-scroll" />

      <section id="outro">
        <div className="outro-inner">
          <div className="ou-eye">{data.outro.eyebrow}</div>
          <h2 className="ou-h" dangerouslySetInnerHTML={{ __html: data.outro.headingHtml }} />
          {data.outro.quote && <div className="ou-quote">{data.outro.quote}</div>}
          <p className="ou-sub">{data.outro.sub}</p>
          <div className="ou-stats">
            {data.outro.stats.map((s) => (
              <div key={s.lab}>
                <span className="ous-val">{s.val}</span>
                <span className="ous-lab">{s.lab}</span>
              </div>
            ))}
          </div>
          <div className="ou-btns">
            <TransitionLink to="/personal" themeKey="personal" className="btn-main">
              <i className="fas fa-arrow-left" /> Back to Ravi&apos;s World
            </TransitionLink>
            <TransitionLink to={data.outro.nextTrip.to} themeKey={data.outro.nextTrip.themeKey} className="btn-ghost">
              {data.outro.nextTrip.label} <i className="fas fa-arrow-right" />
            </TransitionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
