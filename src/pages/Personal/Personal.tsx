import { TransitionLink } from '../../components/RouteTransition/TransitionLink';

export default function Personal() {
  return (
    <div style={{ padding: '4rem 2rem' }}>
      <h1>Beyond the Screen</h1>
      <p>Personal page — content migration in progress.</p>
      <p>
        <TransitionLink to="/" themeKey="portfolio">
          &larr; Back to portfolio
        </TransitionLink>
      </p>
      <p>
        <TransitionLink to="/spiti" themeKey="spiti">
          Spiti Valley &rarr;
        </TransitionLink>
      </p>
      <p>
        <TransitionLink to="/ladakh" themeKey="ladakh">
          Ladakh &rarr;
        </TransitionLink>
      </p>
    </div>
  );
}
