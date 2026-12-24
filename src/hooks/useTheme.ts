import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'raffa_theme';
const THEME_CHANGE_EVENT = 'raffa-theme-change';

let transitionTimer: number | null = null;

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';

  const domTheme = document.documentElement.dataset.theme;
  if (domTheme === 'dark' || domTheme === 'light') {
    return domTheme;
  }

  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

function applyThemeToDocument(theme: Theme, animate: boolean): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;

  if (animate) {
    if (transitionTimer !== null) {
      window.clearTimeout(transitionTimer);
    }
    root.setAttribute('data-theme-transitioning', '');
    transitionTimer = window.setTimeout(() => {
      root.removeAttribute('data-theme-transitioning');
      transitionTimer = null;
    }, 180);
  }

  root.dataset.theme = theme;

  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute('content', theme);
  }

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute(
      'content',
      theme === 'dark' ? '#09090B' : '#F6F5F0',
    );
  }
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  const setTheme = useCallback((next: Theme) => {
    applyThemeToDocument(next, true);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setThemeState(next);
    window.dispatchEvent(new CustomEvent<Theme>(THEME_CHANGE_EVENT, { detail: next }));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [setTheme, theme]);

  useEffect(() => {
    // Sync document attributes on mount without playing transition
    applyThemeToDocument(theme, false);
  }, []);

  useEffect(() => {
    const handleInternalSync = (event: Event) => {
      const custom = event as CustomEvent<Theme>;
      if (custom.detail === 'light' || custom.detail === 'dark') {
        setThemeState(custom.detail);
      }
    };

    const handleStorageSync = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const next: Theme = event.newValue === 'dark' ? 'dark' : 'light';
      applyThemeToDocument(next, false);
      setThemeState(next);
    };

    window.addEventListener(THEME_CHANGE_EVENT, handleInternalSync);
    window.addEventListener('storage', handleStorageSync);

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, handleInternalSync);
      window.removeEventListener('storage', handleStorageSync);
    };
  }, []);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  } as const;
}
