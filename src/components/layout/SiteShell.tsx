import type { ReactNode } from 'react';
import { useLenis } from '../../hooks/useLenis';
import { LenisContext } from '../../hooks/LenisContext';
import { useGtagPageview } from '../../hooks/useGtagPageview';
import { RouteTransitionProvider } from '../RouteTransition/RouteTransition';

export function SiteShell({ children }: { children: ReactNode }) {
  const lenisRef = useLenis();
  useGtagPageview();

  return (
    <LenisContext.Provider value={lenisRef}>
      <RouteTransitionProvider>{children}</RouteTransitionProvider>
    </LenisContext.Provider>
  );
}
