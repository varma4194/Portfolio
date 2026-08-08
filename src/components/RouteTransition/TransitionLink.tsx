import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { useRouteTransition } from './RouteTransition';
import type { TransitionKey } from './themes';

interface TransitionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  themeKey: TransitionKey;
  children: ReactNode;
}

export function TransitionLink({ to, themeKey, children, ...rest }: TransitionLinkProps) {
  const { navigateWithTransition } = useRouteTransition();
  return (
    <a
      href={to}
      {...rest}
      onClick={(e) => {
        e.preventDefault();
        navigateWithTransition(themeKey, to);
      }}
    >
      {children}
    </a>
  );
}
