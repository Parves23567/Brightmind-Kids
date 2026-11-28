import React, { createContext, useContext, useState, useEffect } from 'react';
import { bn } from './bn';
import { en } from './en';
import type { Language } from '../types';

export type TranslationKey = keyof typeof bn;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  formatNumber: (n: number | string) => string;
}

const translations = { bn, en };

const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Bengali is the default language as requested
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('bmk_language');
    return (saved === 'en' || saved === 'bn') ? saved : 'bn';
  });

  useEffect(() => {
    localStorage.setItem('bmk_language', language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState(prev => (prev === 'bn' ? 'en' : 'bn'));
  };

  const t = (key: TranslationKey, params?: Record<string, string | number>): string => {
    let text: string = translations[language][key] || translations.bn[key] || String(key);
    if (params) {
      Object.entries(params).forEach(([placeholder, value]) => {
        const formattedVal = typeof value === 'number' && language === 'bn' 
          ? formatNumber(value) 
          : String(value);
        text = text.replace(new RegExp(`\\{${placeholder}\\}`, 'g'), formattedVal);
      });
    }
    return text;
  };

  const formatNumber = (n: number | string): string => {
    if (language !== 'bn') return String(n);
    return String(n).replace(/[0-9]/g, digit => bengaliDigits[parseInt(digit, 10)] ?? digit);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, formatNumber }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
