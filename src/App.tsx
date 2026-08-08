import { Suspense } from 'react';
import { useRoutes } from 'react-router-dom';
import { routes } from './routes';
import { SiteShell } from './components/layout/SiteShell';

export default function App() {
  const element = useRoutes(routes);
  return (
    <SiteShell>
      <Suspense fallback={null}>{element}</Suspense>
    </SiteShell>
  );
}
