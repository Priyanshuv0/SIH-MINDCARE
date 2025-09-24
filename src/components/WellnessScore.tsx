import React, { useState, useEffect } from 'react';
import { Heart, Star, TrendingUp } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import TricolorBg from './TricolorBg';

interface WellnessScoreProps {
  data: any;
  onComplete: () => void;
}

const motivationalQuotes = {
  en: [
    "Every small step forward is progress worth celebrating! 🌟",
    "Your mental health journey is unique and valid. Keep going! 💪",
    "You have the strength within you to overcome any challenge. ✨",
    "Taking care of your mind is the bravest thing you can do. 🌸",
    "Progress, not perfection. You're doing amazing! 🌈"
  ],
  hi: [
    "हर छोटा कदम आगे की ओर एक उत्सव के योग्य प्रगति है! 🌟",
    "आपकी मानसिक स्वास्थ्य यात्रा अनूठी और वैध है। आगे बढ़ते रहें! 💪",
    "किसी भी चुनौती को पार करने की ताकत आपके भीतर है। ✨",
    "अपने मन की देखभाल करना सबसे बहादुरी का काम है। 🌸",
    "परिपूर्णता नहीं, प्रगति। आप अद्भुत कर रहे हैं! 🌈"
  ],
  te: [
    "ముందుకు వేయబడిన ప్రతి చిన్న అడుగు వేడుకకు తగిన పురోగతి! 🌟",
    "మీ మానసిక ఆరోగ్య ప్రయాణం ప్రత్యేకమైనది మరియు చెల్లుబాటు అయ్యేది. కొనసాగండి! 💪",
    "ఏ సవాలును అయినా అధిగమించే శక్తి మీలో ఉంది। ✨",
    "మీ మనసుకు జాగ్రత్త తీసుకోవడం మీరు చేయగల అత్యంత ధైర్య కార్యం। 🌸",
    "పరిపూర్ణత కాదు, పురోగతి. మీరు అద్భుతంగా చేస్తున్నారు! 🌈"
  ]
};

const WellnessScore: React.FC<WellnessScoreProps> = ({ data, onComplete }) => {
  const { themeClasses, theme } = useTheme();
  const { language, t } = useLanguage();
  
  const [displayScore, setDisplayScore] = useState(0);
  const [showQuote, setShowQuote] = useState(false);

  // Calculate wellness score based on assessment answers
  const calculateScore = () => {
    if (!data?.answers) return 5;
    
    const answers = Object.values(data.answers) as number[];
    const totalQuestions = answers.length;
    
    // Invert scoring so lower stress/depression indices result in higher wellness scores
    const averageScore = answers.reduce((sum, answer) => sum + (3 - answer), 0) / totalQuestions;
    const wellnessScore = Math.max(1, Math.min(10, Math.round((averageScore / 3) * 10)));
    
    return wellnessScore;
  };

  const finalScore = calculateScore();
  const currentQuotes = motivationalQuotes[language || 'en'] || motivationalQuotes.en;
  const randomQuote = currentQuotes[Math.floor(Math.random() * currentQuotes.length)];

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 6) return 'text-yellow-400';
    if (score >= 4) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreDescription = (score: number) => {
    if (language === 'hi') {
      if (score >= 8) return 'उत्कृष्ट मानसिक स्वास्थ्य';
      if (score >= 6) return 'अच्छा मानसिक स्वास्थ्य';
      if (score >= 4) return 'सुधार की गुंजाइश';
      return 'ध्यान देने की आवश्यकता';
    } else if (language === 'te') {
      if (score >= 8) return 'అద్భుతమైన మానసిక ఆరోగ్యం';
      if (score >= 6) return 'మంచి మానసిక ఆరోగ్యం';
      if (score >= 4) return 'మెరుగుదల అవకాశం';
      return 'దృష్టి అవసరం';
    } else {
      if (score >= 8) return 'Excellent Mental Wellness';
      if (score >= 6) return 'Good Mental Wellness';
      if (score >= 4) return 'Room for Improvement';
      return 'Needs Attention';
    }
  };

  useEffect(() => {
    // Animate score counting
    let current = 0;
    const increment = finalScore / 30; // Animate over ~30 frames
    const timer = setInterval(() => {
      current += increment;
      if (current >= finalScore) {
        setDisplayScore(finalScore);
        setTimeout(() => setShowQuote(true), 500);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(current));
      }
    }, 50);

    return () => clearInterval(timer);
  }, [finalScore]);

  return (
    <div className={`min-h-screen flex items-center justify-center relative overflow-hidden ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 border border-white/20">
          
          {/* Score Display */}
          <div className="mb-8">
            <Heart size={64} className="mx-auto mb-6 opacity-80" />
            <h1 className="text-3xl font-bold mb-4">
              {t('yourScore')}
            </h1>
            
            <div className="relative">
              <div className="text-8xl font-bold mb-4">
                <span className={getScoreColor(displayScore)}>
                  {displayScore}
                </span>
                <span className="text-4xl opacity-50">/10</span>
              </div>
              
              {/* Score visualization */}
              <div className="flex justify-center mb-6">
                {[...Array(10)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className={`mx-1 ${
                      i < displayScore 
                        ? `${getScoreColor(displayScore)} fill-current` 
                        : 'opacity-30'
                    }`}
                  />
                ))}
              </div>
              
              <h2 className={`text-2xl font-semibold mb-6 ${getScoreColor(displayScore)}`}>
                {getScoreDescription(displayScore)}
              </h2>
            </div>
          </div>

          {/* Motivational Quote */}
          {showQuote && (
            <div className="mb-8 animate-fade-in">
              <div className="bg-white/20 rounded-2xl p-6 backdrop-blur-sm border border-white/20">
                <div className="text-lg font-medium leading-relaxed">
                  {randomQuote}
                </div>
              </div>
            </div>
          )}

          {/* Progress Indicator */}
          <div className="flex items-center justify-center space-x-4 mb-8 opacity-70">
            <TrendingUp size={20} />
            <span>Based on your responses across {data?.totalQuestions || 10} wellness areas</span>
          </div>

          {/* Continue Button */}
          <button
            onClick={onComplete}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold transition-all transform hover:scale-105"
          >
            View Recommendations
          </button>

          {/* Disclaimer */}
          <div className="mt-6 text-xs opacity-50 max-w-md mx-auto">
            This assessment provides general wellness insights and is not a substitute for professional mental health diagnosis or treatment.
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellnessScore;