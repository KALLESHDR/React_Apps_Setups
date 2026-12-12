export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  primary: string;
  primarySoft: string;
  accent: string;
  accentSoft: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textOnPrimary: string;
  border: string;
  success: string;
  glowPrimary: string;
  glowAccent: string;
}

export const lightColors: ThemeColors = {
  background: '#F6F8FC',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#EDF1F9',
  primary: '#4F46E5',
  primarySoft: '#EEF2FF',
  accent: '#06B6D4',
  accentSoft: '#ECFEFF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textOnPrimary: '#FFFFFF',
  border: '#E2E8F0',
  success: '#10B981',
  glowPrimary: 'rgba(79, 70, 229, 0.16)',
  glowAccent: 'rgba(6, 182, 212, 0.14)',
};

export const darkColors: ThemeColors = {
  background: '#090D16',
  surface: '#111827',
  surfaceElevated: '#182235',
  surfaceMuted: '#1E293B',
  primary: '#6366F1',
  primarySoft: 'rgba(99, 102, 241, 0.18)',
  accent: '#22D3EE',
  accentSoft: 'rgba(34, 211, 238, 0.14)',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#64748B',
  textOnPrimary: '#FFFFFF',
  border: '#1E293B',
  success: '#34D399',
  glowPrimary: 'rgba(99, 102, 241, 0.25)',
  glowAccent: 'rgba(34, 211, 238, 0.18)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 30,
  full: 9999,
} as const;

export const typography = {
  hero: {
    fontSize: 30,
    fontWeight: '800' as const,
    lineHeight: 36,
    letterSpacing: -0.6,
  },
  title: {
    fontSize: 22,
    fontWeight: '700' as const,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500' as const,
    lineHeight: 18,
  },
  overline: {
    fontSize: 11,
    fontWeight: '700' as const,
    lineHeight: 16,
    letterSpacing: 1.1,
  },
};
