import type { ReactNode } from 'react';
import { useLenis } from '../../hooks/useLenis';
import { useGtagPageview } from '../../hooks/useGtagPageview';
import { RouteTransitionProvider } from '../RouteTransition/RouteTransition';

export function SiteShell({ children }: { children: ReactNode }) {
  useLenis();
  useGtagPageview();

  return <RouteTransitionProvider>{children}</RouteTransitionProvider>;
}
