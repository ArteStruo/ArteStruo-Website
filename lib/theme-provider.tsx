'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getInitialTheme(): Theme {
  // The blocking script in layout.tsx sets this on <html> before hydration,
  // so reading it back here (when we're already client-side) keeps React's
  // state in sync with what was actually painted — no mismatch, no flash.
  if (typeof document === 'undefined') return 'dark';
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'light' ? 'light' : 'dark';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    // Covers the rare case where the blocking script didn't run for some
    // reason (e.g. script blocked) — resolve and apply the theme ourselves.
    const current = document.documentElement.getAttribute('data-theme');
    if (current !== 'light' && current !== 'dark') {
      const stored = window.localStorage.getItem('artestruo-theme') as Theme | null;
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      const initial = stored ?? (prefersLight ? 'light' : 'dark');
      setTheme(initial);
      document.documentElement.setAttribute('data-theme', initial);
    }
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    window.localStorage.setItem('artestruo-theme', next);
  };

  // Always render the provider — a component further down the tree calling
  // useTheme() during the very first render (SSR or initial client paint)
  // must still find a value here, or it throws.
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}