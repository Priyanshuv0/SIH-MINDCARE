import React from 'react';
import { MessageCircle, Mic } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import TricolorBg from './TricolorBg';

interface InteractionModeProps {
  onComplete: () => void;
}

const InteractionMode: React.FC<InteractionModeProps> = ({ onComplete }) => {
  const { themeClasses, theme } = useTheme();
  const { t } = useLanguage();

  const handleModeSelect = (mode: 'text' | 'voice') => {
    // For now, we'll only support text mode as specified
    setTimeout(onComplete, 500);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center relative overflow-hidden ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">
            {t('interactionMode')}
          </h1>
          <p className="text-lg opacity-70">
            Choose how you'd like to communicate with our AI assistant
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <button
            onClick={() => handleModeSelect('text')}
            className={`group relative overflow-hidden rounded-2xl p-8 backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
              theme === 'dark'
                ? 'bg-slate-800/20 border-slate-600 hover:border-blue-400'
                : 'bg-white/20 border-orange-200 hover:border-orange-400'
            }`}
          >
            <div className="relative z-10">
              <MessageCircle size={48} className="mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">
                {t('textChat')}
              </h3>
              <p className="text-sm opacity-70">
                Type your thoughts and feelings
              </p>
            </div>
          </button>

          <button
            onClick={() => handleModeSelect('voice')}
            disabled
            className={`group relative overflow-hidden rounded-2xl p-8 backdrop-blur-sm border transition-all duration-300 opacity-50 cursor-not-allowed ${
              theme === 'dark'
                ? 'bg-slate-800/20 border-slate-600'
                : 'bg-white/20 border-orange-200'
            }`}
          >
            <div className="relative z-10">
              <Mic size={48} className="mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">
                {t('voiceChat')}
              </h3>
              <p className="text-sm opacity-70">
                Speak naturally with AI (Coming Soon)
              </p>
            </div>
          </button>
        </div>

        <div className="mt-8 text-sm opacity-50">
          Your privacy is our priority. All conversations are encrypted.
        </div>
      </div>
    </div>
  );
};

export default InteractionMode;