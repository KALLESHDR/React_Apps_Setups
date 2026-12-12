import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import {
  darkColors,
  lightColors,
  radius,
  spacing,
  typography,
  type ThemeColors,
} from '../assets';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface AppTheme {
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  isDark: boolean;
  mode: ThemeMode;
  toggleTheme: () => void;
}

const defaultToggle = () => {};

const ThemeContext = createContext<AppTheme | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('system');

  const isDark = useMemo(() => {
    if (mode === 'system') {
      return systemScheme === 'dark';
    }
    return mode === 'dark';
  }, [mode, systemScheme]);

  const toggleTheme = useCallback(() => {
    setMode(prev => {
      const currentlyDark =
        prev === 'system' ? systemScheme === 'dark' : prev === 'dark';
      return currentlyDark ? 'light' : 'dark';
    });
  }, [systemScheme]);

  const value = useMemo<AppTheme>(
    () => ({
      colors: isDark ? darkColors : lightColors,
      spacing,
      radius,
      typography,
      isDark,
      mode,
      toggleTheme,
    }),
    [isDark, mode, toggleTheme],
  );

  return React.createElement(ThemeContext.Provider, { value }, children);
}

/**
 * Returns active theme tokens, dark-mode flag, and a theme toggle callback.
 */
export function useTheme(): AppTheme {
  const context = useContext(ThemeContext);
  const systemScheme = useColorScheme();
  const fallbackIsDark = systemScheme === 'dark';

  return useMemo(() => {
    if (context) {
      return context;
    }

    return {
      colors: fallbackIsDark ? darkColors : lightColors,
      spacing,
      radius,
      typography,
      isDark: fallbackIsDark,
      mode: 'system',
      toggleTheme: defaultToggle,
    };
  }, [context, fallbackIsDark]);
}
