import React, { createContext, useContext, useMemo, useState } from 'react';
import { palettes, type Mode, type Palette } from '../constants/theme';

type ThemeCtx = { mode: Mode; colors: Palette; toggle: () => void; setMode: (m: Mode) => void; };
const Ctx = createContext<ThemeCtx | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>('light'); // default light
  const colors = useMemo(() => (mode === 'dark' ? palettes.dark : palettes.light), [mode]);
  const toggle = () => setMode(mode === 'dark' ? 'light' : 'dark');
  const value = useMemo(() => ({ mode, colors, toggle, setMode }), [mode, colors]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTheme() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

export function useThemeColors() {
  return useTheme().colors;
}
