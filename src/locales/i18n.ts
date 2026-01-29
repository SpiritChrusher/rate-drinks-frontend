import enUS from '../locales/en-US.json';

export type TranslationKeys = keyof typeof enUS;

export function t(key: TranslationKeys): string {
  return enUS[key] || key;
}
