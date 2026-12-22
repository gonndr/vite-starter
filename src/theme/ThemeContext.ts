import { createContext } from 'react';
import { Mode } from './types';

export const ThemeContext = createContext<{
  mode: Mode;
  setMode: (mode: Mode | null) => void;
} | null>(null);
