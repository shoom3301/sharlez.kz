'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, languages } from '@/app/i18n';
import type { I18n } from '@/app/i18n';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: I18n;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ru');

  // Initialize language from URL on mount
  useEffect(() => {
    const path = window.location.pathname;
    const langFromPath = path.startsWith('/kk') ? 'kk' : 'ru';
    setLanguageState(langFromPath);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);

    // Update URL
    const currentPath = window.location.pathname;
    let newPath: string;

    if (lang === 'kk') {
      // Switch to Kazakh
      if (currentPath === '/' || currentPath === '') {
        newPath = '/kk';
      } else if (currentPath.startsWith('/kk')) {
        newPath = currentPath;
      } else {
        newPath = '/kk' + currentPath;
      }
    } else {
      // Switch to Russian
      if (currentPath.startsWith('/kk')) {
        newPath = currentPath.replace(/^\/kk/, '') || '/';
      } else {
        newPath = currentPath;
      }
    }

    window.history.pushState({}, '', newPath);
  };

  const t = languages[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
