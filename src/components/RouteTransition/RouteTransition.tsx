import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { THEMES, type TransitionKey } from './themes';
import './RouteTransition.css';

interface TransitionState {
  key: TransitionKey;
  phase: 'enter' | 'exit';
}

interface RouteTransitionContextValue {
  navigateWithTransition: (key: TransitionKey, path: string) => void;
}

const RouteTransitionContext = createContext<RouteTransitionContextValue | null>(null);

export function useRouteTransition() {
  const ctx = useContext(RouteTransitionContext);
  if (!ctx) throw new Error('useRouteTransition must be used within RouteTransitionProvider');
  return ctx;
}

const ENTER_MS = 550;
const EXIT_MS = 700;

export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [state, setState] = useState<TransitionState | null>(null);
  const navigatingRef = useRef(false);

  const navigateWithTransition = useCallback(
    (key: TransitionKey, path: string) => {
      if (navigatingRef.current) return;
      navigatingRef.current = true;
      setState({ key, phase: 'enter' });

      setTimeout(() => {
        navigate(path);
        setState({ key, phase: 'exit' });
        setTimeout(() => {
          setState(null);
          navigatingRef.current = false;
        }, EXIT_MS);
      }, ENTER_MS);
    },
    [navigate],
  );

  return (
    <RouteTransitionContext.Provider value={{ navigateWithTransition }}>
      {children}
      {state && <RouteTransitionOverlay transitionKey={state.key} exiting={state.phase === 'exit'} />}
    </RouteTransitionContext.Provider>
  );
}

function RouteTransitionOverlay({
  transitionKey,
  exiting,
}: {
  transitionKey: TransitionKey;
  exiting: boolean;
}) {
  const theme = THEMES[transitionKey];
  return (
    <div className={`page-portal ${theme.cls}${exiting ? ' exit' : ''}`}>
      <div className="pp-orb">
        <div className="pp-wave" />
        <div className="pp-wave" />
        <div className="pp-wave" />
        <div className="pp-core" />
      </div>
      <div className="pp-text">{theme.eye}</div>
      <div className="pp-name" dangerouslySetInnerHTML={{ __html: theme.name }} />
      <div className="pp-tagline">{theme.tag}</div>
    </div>
  );
}
