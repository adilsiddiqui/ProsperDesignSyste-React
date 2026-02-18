import * as React from 'react';
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { DSTheme } from './theme';
import { themeLight, themeDark } from './theme';

type ThemeMode = 'light' | 'dark';

const DSContext = createContext<DSTheme | null>(null);

export interface DesignSystemProviderProps {
  children: ReactNode;
  theme?: DSTheme;
  mode?: ThemeMode;
}

export function DesignSystemProvider({
  children,
  theme,
  mode = 'light',
}: DesignSystemProviderProps) {
  const value = useMemo(() => {
    if (theme) return theme;
    return mode === 'dark' ? themeDark : themeLight;
  }, [theme, mode]);

  return React.createElement(DSContext.Provider, { value }, children);
}

export function useDesignSystem(): DSTheme {
  const ctx = useContext(DSContext);
  if (!ctx) {
    throw new Error('useDesignSystem must be used within DesignSystemProvider');
  }
  return ctx;
}

export function useDesignSystemOptional(): DSTheme | null {
  return useContext(DSContext);
}
