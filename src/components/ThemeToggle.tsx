import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Toggle light/dark theme"
      onClick={toggle}
    >
      <i className={theme === 'light' ? 'fas fa-sun' : 'fas fa-moon'} />
    </button>
  );
}
