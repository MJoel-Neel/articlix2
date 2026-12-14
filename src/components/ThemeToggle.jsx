import { useEffect, useState } from 'react';

const STORAGE_KEY = 'articlix-theme';
const LIGHT = 'articlix';
const DARK = 'articlix-dark';

export function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return LIGHT;
    return localStorage.getItem(STORAGE_KEY) === DARK ? DARK : LIGHT;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}
  }, [theme]);

  const isDark = theme === DARK;
  return (
    <button
      type="button"
      className="btn btn-ghost btn-sm"
      aria-label={isDark ? 'Passer en thème clair' : 'Passer en thème sombre'}
      onClick={() => setTheme(isDark ? LIGHT : DARK)}
    >
      {isDark ? '☀️ Clair' : '🌙 Sombre'}
    </button>
  );
}