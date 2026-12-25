import React, {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
} from 'react';
import PropTypes from 'prop-types';

// Keep STORAGE_KEY and the detection logic in sync with the inline script in
// public/index.html, which applies the theme before the first paint.
const STORAGE_KEY = 'theme';
const THEMES = ['light', 'dark'];

const darkQuery = () => (window.matchMedia
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : null);

const getSystemTheme = () => {
  const query = darkQuery();
  return query && query.matches ? 'dark' : 'light';
};

const readStoredTheme = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return THEMES.includes(stored) ? stored : null;
  } catch (e) {
    return null;
  }
};

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  // An explicit choice wins; until one is made, follow the operating system.
  const [chosenTheme, setChosenTheme] = useState(readStoredTheme);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const theme = chosenTheme || systemTheme;

  useEffect(() => {
    const query = darkQuery();
    if (!query) return undefined;
    const onChange = (event) => setSystemTheme(event.matches ? 'dark' : 'light');
    // addListener: Safari < 14.
    if (query.addEventListener) query.addEventListener('change', onChange);
    else if (query.addListener) query.addListener(onChange);
    return () => {
      if (query.removeEventListener) query.removeEventListener('change', onChange);
      else if (query.removeListener) query.removeListener(onChange);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    // Match the mobile browser toolbar to the page background.
    const background = getComputedStyle(root).getPropertyValue('--color-bg').trim();
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && background) meta.setAttribute('content', background);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setChosenTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Storage unavailable: the choice lasts until the page is reloaded.
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside a ThemeProvider');
  return context;
};
