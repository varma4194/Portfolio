import { createContext, useContext, type RefObject } from 'react';
import type Lenis from 'lenis';

export const LenisContext = createContext<RefObject<Lenis | null> | null>(null);

export function useLenisInstance() {
  const ctx = useContext(LenisContext);
  if (!ctx) throw new Error('useLenisInstance must be used within SiteShell');
  return ctx;
}
