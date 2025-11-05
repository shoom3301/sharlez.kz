import { i18n as i18nRu } from './i18n-ru';
import { i18nKz } from './i18n-kz';

export type Language = 'ru' | 'kk';

export const languages: Record<Language, typeof i18nRu> = {
  ru: i18nRu,
  kk: i18nKz as object as typeof i18nRu,
};

export const languageNames: Record<Language, string> = {
  ru: 'Рус',
  kk: 'Қаз',
};

export { i18n } from './i18n-ru';
export type { I18n } from './i18n-ru';
