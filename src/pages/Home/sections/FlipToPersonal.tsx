import { TransitionLink } from '../../../components/RouteTransition/TransitionLink';

export function FlipToPersonal() {
  return (
    <div id="flip-section">
      <TransitionLink
        to="/personal"
        themeKey="personal"
        id="flip-card"
        style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
      >
        <div className="fc-eyebrow">
          <span className="fc-dot" />
          not just an engineer
        </div>
        <div className="fc-title">
          There&apos;s a whole other
          <br />
          side of <span className="warm">Ravi.</span>
        </div>
        <p className="fc-sub">
          Mountains, motorbikes, rivers you probably shouldn&apos;t cross, and places so remote your
          phone gives up. Come see what I do when I&apos;m not shipping code.
        </p>
        <div className="fc-btn">
          <i className="fas fa-compass" /> Step into my world &nbsp;→
        </div>
      </TransitionLink>
    </div>
  );
}
