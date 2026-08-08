import { TransitionLink } from '../../components/RouteTransition/TransitionLink';

export default function LadakhRoute() {
  return (
    <div style={{ padding: '4rem 2rem' }}>
      <h1>Into Ladakh</h1>
      <p>Travel story page — content migration in progress.</p>
      <p>
        <TransitionLink to="/personal" themeKey="personal">
          &larr; Back
        </TransitionLink>
      </p>
    </div>
  );
}
