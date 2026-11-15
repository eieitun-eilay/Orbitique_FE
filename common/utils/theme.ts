export const THEME_CONFIG = {
  primary: {
    light: '#3B82F6',
    dark: '#2563EB',
    contrast: '#FFFFFF'
  },
  success: {
    light: '#10B981',
    dark: '#059669',
    contrast: '#FFFFFF'
  },
  warning: {
    light: '#F59E0B',
    dark: '#D97706',
    contrast: '#FFFFFF'
  },
  danger: {
    light: '#EF4444',
    dark: '#DC2626',
    contrast: '#FFFFFF'
  },
  background: {
    light: '#F9FAFB',
    dark: '#111827',
    surface: '#1F2937',
    contrast: '#F9FAFB'
  }
} as const;

export type ThemeMode = 'light' | 'dark';

export function getThemeColor(theme: keyof typeof THEME_CONFIG, mode: ThemeMode = 'dark'): string {
  return THEME_CONFIG[theme][mode] || THEME_CONFIG[theme].dark;
}

export function getThemeContrastColor(mode: ThemeMode = 'dark'): string {
  return THEME_CONFIG.background[mode] === '#111827' ? '#F9FAFB' : '#111827';
}