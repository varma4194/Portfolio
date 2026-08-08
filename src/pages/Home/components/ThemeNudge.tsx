import { useEffect, useState } from 'react';
import { useTheme } from '../../../hooks/useTheme';

export interface ThemeNudgeHandle {
  show: () => void;
}

export function ThemeNudge({ registerRef }: { registerRef: (handle: ThemeNudgeHandle) => void }) {
  const { theme, toggle } = useTheme();
  const [state, setState] = useState<'hidden' | 'vis' | 'out'>('hidden');

  function dismiss() {
    setState('out');
  }
  function show() {
    setState('vis');
    setTimeout(() => setState((s) => (s === 'vis' ? 'out' : s)), 7000);
  }

  useEffect(() => {
    registerRef({ show });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isLight = theme === 'light';

  return (
    <div id="theme-nudge" className={state === 'hidden' ? '' : state}>
      <div className="tn-icon">{isLight ? '◑' : '◐'}</div>
      <div className="tn-body">
        <div className="tn-title">Try {isLight ? 'Dark' : 'Light'} Mode</div>
        <div className="tn-sub">designed for both themes</div>
      </div>
      <button
        className="tn-btn"
        onClick={(e) => {
          e.stopPropagation();
          toggle();
          dismiss();
        }}
      >
        Switch
      </button>
      <button
        className="tn-close"
        onClick={(e) => {
          e.stopPropagation();
          dismiss();
        }}
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  );
}
