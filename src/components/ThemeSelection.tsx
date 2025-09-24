import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import TricolorBg from './TricolorBg';

interface ThemeSelectionProps {
  onComplete: () => void;
}

const ThemeSelection: React.FC<ThemeSelectionProps> = ({ onComplete }) => {
  const { setTheme, themeClasses } = useTheme();
  const { t } = useLanguage();

  const handleThemeSelect = (selectedTheme: 'dark' | 'jolly') => {
    setTheme(selectedTheme);
    setTimeout(onComplete, 500);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center relative overflow-hidden ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-500 via-white to-green-500 bg-clip-text text-transparent">
            MindCare
          </h1>
          <p className="text-xl opacity-80 mb-2">
            {t('chooseTheme')}
          </p>
          <p className="text-sm opacity-60">
            {t('sihBranding')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <button
            onClick={() => handleThemeSelect('dark')}
            className="group relative overflow-hidden rounded-2xl p-8 bg-slate-800/20 backdrop-blur-sm border border-white/10 hover:border-blue-300/30 transition-all duration-300 hover:scale-105"
          >
            <div className="relative z-10">
              <Moon size={48} className="mx-auto mb-4 text-blue-300 group-hover:text-blue-200 transition-colors" />
              <h3 className="text-xl font-semibold mb-2 text-blue-100">
                {t('darkTheme')}
              </h3>
              <p className="text-sm opacity-70">
                Soothing blues and calming design
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 group-hover:from-blue-600/20 group-hover:to-purple-600/20 transition-all duration-300" />
          </button>

          <button
            onClick={() => handleThemeSelect('jolly')}
            className="group relative overflow-hidden rounded-2xl p-8 bg-orange-100/20 backdrop-blur-sm border border-orange-200/30 hover:border-orange-300/50 transition-all duration-300 hover:scale-105"
          >
            <div className="relative z-10">
              <Sun size={48} className="mx-auto mb-4 text-orange-500 group-hover:text-orange-400 transition-colors" />
              <h3 className="text-xl font-semibold mb-2 text-orange-800">
                {t('jollyTheme')}
              </h3>
              <p className="text-sm opacity-70">
                Vibrant colors and cheerful vibes 🌟
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-pink-400/10 group-hover:from-orange-400/20 group-hover:to-pink-400/20 transition-all duration-300" />
          </button>
        </div>

        <div className="mt-12 text-xs opacity-40">
          Choose your preferred visual experience
        </div>
      </div>
    </div>
  );
};

export default ThemeSelection;