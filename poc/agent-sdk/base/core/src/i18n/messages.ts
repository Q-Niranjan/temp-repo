export type LocaleCode = string;

const CATALOG: Record<LocaleCode, Record<string, string>> = {
  en: {
    'common.loading': 'Loading…',
    'common.error': 'Something went wrong',
    'common.back': 'Back',
  },
};

export function t(locale: LocaleCode, key: string): string {
  return CATALOG[locale]?.[key] ?? CATALOG.en?.[key] ?? key;
}

export function resolveLocale(
  preferred?: string,
  fallback = 'en'
): LocaleCode {
  return preferred?.trim() || fallback;
}