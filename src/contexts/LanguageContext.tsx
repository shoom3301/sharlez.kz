'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Language, languages } from '@/app/i18n';
import type { I18n } from '@/app/i18n';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: I18n;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [language, setLanguageState] = useState<Language>('ru');

  // Initialize language from URL on mount
  useEffect(() => {
    const langFromPath = pathname.startsWith('/kk') ? 'kk' : 'ru';
    setLanguageState(langFromPath);
  }, [pathname]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);

    // Navigate to the appropriate route
    let newPath: string;

    if (lang === 'kk') {
      // Switch to Kazakh
      if (pathname === '/' || pathname === '') {
        newPath = '/kk';
      } else if (pathname.startsWith('/kk')) {
        newPath = pathname;
      } else {
        newPath = '/kk' + pathname;
      }
    } else {
      // Switch to Russian
      if (pathname.startsWith('/kk')) {
        newPath = pathname.replace(/^\/kk/, '') || '/';
      } else {
        newPath = pathname;
      }
    }

    router.push(newPath);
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
