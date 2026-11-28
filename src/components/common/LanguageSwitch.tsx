import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Globe } from 'lucide-react';

export const LanguageSwitch: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="inline-flex items-center p-1 bg-amber-100/80 rounded-2xl border-2 border-amber-200 shadow-inner">
      <button
        onClick={() => setLanguage('bn')}
        className={`px-3 py-1 rounded-xl font-bold text-sm transition-all duration-200 flex items-center gap-1 ${
          language === 'bn'
            ? 'bg-amber-400 text-amber-950 shadow-sm'
            : 'text-amber-800 hover:text-amber-950'
        }`}
        aria-label="Switch to Bengali"
      >
        <span className="text-base leading-none">🇧🇩</span>
        <span>বাংলা</span>
      </button>

      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 rounded-xl font-bold text-sm transition-all duration-200 flex items-center gap-1 ${
          language === 'en'
            ? 'bg-amber-400 text-amber-950 shadow-sm'
            : 'text-amber-800 hover:text-amber-950'
        }`}
        aria-label="Switch to English"
      >
        <Globe className="w-3.5 h-3.5 text-amber-900" />
        <span>EN</span>
      </button>
    </div>
  );
};
