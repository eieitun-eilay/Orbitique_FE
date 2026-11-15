export const LOCALES = {
  EN: 'en',
  ES: 'es',
  FR: 'fr',
  DE: 'de'
} as const;

export type Locale = typeof LOCALES[keyof typeof LOCALES];

export const DEFAULT_LOCALE: Locale = LOCALES.EN;

export function getLocale(): Locale {
  return DEFAULT_LOCALE;
}

export function formatLocale(locale: Locale): string {
  switch (locale) {
    case LOCALES.EN:
      return 'English';
    case LOCALES.ES:
      return 'Español';
    case LOCALES.FR:
      return 'Français';
    case LOCALES.DE:
      return 'Deutsch';
    default:
      return 'English';
  }
}

export function isRTL(locale: Locale): boolean {
  return false;
}