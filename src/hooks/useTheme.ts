import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'ravi-theme';

function getInitialTheme(): 'light' | 'dark' {
  return document.documentElement.classList.contains('light-mode') ? 'light' : 'dark';
}

export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', theme === 'light');
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return { theme, toggle };
}
