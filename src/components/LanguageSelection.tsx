import React from 'react';
import { Globe } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import TricolorBg from './TricolorBg';

interface LanguageSelectionProps {
  onComplete: () => void;
}

const LanguageSelection: React.FC<LanguageSelectionProps> = ({ onComplete }) => {
  const { themeClasses } = useTheme();
  const { setLanguage, t } = useLanguage();

  const languages = [
    { code: 'en' as const, name: 'English', native: 'English' },
    { code: 'hi' as const, name: 'Hindi', native: 'हिंदी' },
    { code: 'te' as const, name: 'Telugu', native: 'తెలుగు' }
  ];

  const handleLanguageSelect = (langCode: 'en' | 'hi' | 'te') => {
    setLanguage(langCode);
    setTimeout(onComplete, 500);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center relative overflow-hidden ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <div className="mb-12">
          <Globe size={64} className="mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl font-bold mb-4">
            {t('selectLanguage')}
          </h1>
          <p className="text-lg opacity-70">
            Choose your preferred language for the best experience
          </p>
        </div>

        <div className="space-y-4">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              className="w-full p-6 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 group"
              style={{
                background: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="flex items-center justify-center space-x-4">
                <span className="text-2xl font-semibold">{lang.native}</span>
                <span className="text-lg opacity-70">({lang.name})</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 text-sm opacity-50">
          {t('sihBranding')} • Digital India Initiative
        </div>
      </div>
    </div>
  );
};

export default LanguageSelection;