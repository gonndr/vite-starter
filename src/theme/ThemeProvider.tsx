import { PropsWithChildren, useEffect, useLayoutEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext';
import { Mode } from './types';

const storageKey = 'joy-mode';

const readMode = (): Mode => {
  try {
    return localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [mode, updateMode] = useState(readMode);

  const setMode = (value: Mode | null) => {
    const next = value ?? 'light';
    updateMode(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      return;
    }
  };

  useEffect(() => {
    const syncMode = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null)
        updateMode(readMode());
    };
    window.addEventListener('storage', syncMode);
    return () => window.removeEventListener('storage', syncMode);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = mode;
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
