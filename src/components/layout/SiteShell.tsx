import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '../../hooks/useLenis';
import { LenisContext } from '../../hooks/LenisContext';
import { useGtagPageview } from '../../hooks/useGtagPageview';
import { RouteTransitionProvider } from '../RouteTransition/RouteTransition';

export function SiteShell({ children }: { children: ReactNode }) {
  const lenisRef = useLenis();
  const { pathname } = useLocation();
  useGtagPageview();

  // Lenis is one shared instance across routes (see CLAUDE.md) — it doesn't
  // reset scroll position on navigation, so without this a page can mount
  // already scrolled to wherever the previous page's scrollY happened to be.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname, lenisRef]);

  return (
    <LenisContext.Provider value={lenisRef}>
      <RouteTransitionProvider>{children}</RouteTransitionProvider>
    </LenisContext.Provider>
  );
}
