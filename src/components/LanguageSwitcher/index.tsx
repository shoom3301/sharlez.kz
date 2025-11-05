'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Language, languageNames } from '@/app/i18n';
import './styles.css';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    const newLang: Language = language === 'ru' ? 'kk' : 'ru';
    setLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="language-switcher"
      aria-label="Switch language"
    >
      <span className="language-switcher__icon">🌐</span>
      <span className="language-switcher__text">{languageNames[language === 'ru' ? 'kk' : 'ru']}</span>
    </button>
  );
}
