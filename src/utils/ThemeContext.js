import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

const applyTheme = (theme) => {
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#05050a' : '#f4f6fc');
};

// public/index.html sets the class before first paint, so read it back instead of guessing
const initialTheme = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('light') ? 'light' : 'dark';

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(initialTheme);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch {
        // storage can be unavailable (private mode); the toggle still works for this visit
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ theme, isDark: theme === 'dark', toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
