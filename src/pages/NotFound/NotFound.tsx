import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <h1>404 — Page not found</h1>
      <p>
        <Link to="/">Go home</Link>
      </p>
    </div>
  );
}
