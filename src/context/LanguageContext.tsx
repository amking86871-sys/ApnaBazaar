import React, { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS, TranslationKey } from '../data/translations';
import { Language } from '../types';

interface LanguageContextValue {
  lang: Language;
  dir: 'ltr' | 'rtl';
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('apnabazaar_lang');
    return saved === 'ur' ? 'ur' : 'en';
  });

  const dir: 'ltr' | 'rtl' = lang === 'ur' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    localStorage.setItem('apnabazaar_lang', lang);
  }, [dir, lang]);

  const toggleLanguage = () => {
    setLangState((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const setLanguage = (nextLang: Language) => {
    setLangState(nextLang);
  };

  const t = (key: TranslationKey): string => {
    return TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key];
  };

  return (
    <LanguageContext.Provider value={{ lang, dir, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
