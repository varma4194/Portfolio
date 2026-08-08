import { ThemeToggle } from '../../components/ThemeToggle';
import { TransitionLink } from '../../components/RouteTransition/TransitionLink';

export default function Home() {
  return (
    <div style={{ padding: '4rem 2rem' }}>
      <ThemeToggle />
      <h1>Ravi Varma Gottumukkala</h1>
      <p>Home page — content migration in progress.</p>
      <p>
        <TransitionLink to="/personal" themeKey="personal">
          Beyond the screen &rarr;
        </TransitionLink>
      </p>
    </div>
  );
}
