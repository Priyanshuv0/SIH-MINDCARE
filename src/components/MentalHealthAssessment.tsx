import React, { useState } from 'react';
import { Brain, ArrowLeft, ArrowRight } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import TricolorBg from './TricolorBg';

interface MentalHealthAssessmentProps {
  onComplete: (data: any) => void;
}

const questions = {
  en: [
    {
      id: 'mood',
      question: 'Over the past two weeks, how often have you felt down, depressed, or hopeless?',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'interest',
      question: 'How often have you had little interest or pleasure in doing things?',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'sleep',
      question: 'How would you rate your sleep quality lately?',
      options: ['Excellent', 'Good', 'Fair', 'Poor']
    },
    {
      id: 'energy',
      question: 'How often do you feel tired or have little energy?',
      options: ['Rarely', 'Sometimes', 'Often', 'Most of the time']
    },
    {
      id: 'stress',
      question: 'How stressed do you feel about your academic workload?',
      options: ['Not stressed', 'Mildly stressed', 'Moderately stressed', 'Highly stressed']
    },
    {
      id: 'anxiety',
      question: 'How often do you feel nervous, anxious, or on edge?',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'social',
      question: 'How connected do you feel to your friends and family?',
      options: ['Very connected', 'Somewhat connected', 'Slightly connected', 'Not connected']
    },
    {
      id: 'concentration',
      question: 'How often do you have trouble concentrating on studies?',
      options: ['Never', 'Occasionally', 'Frequently', 'Almost always']
    },
    {
      id: 'appetite',
      question: 'Have you noticed changes in your appetite recently?',
      options: ['No change', 'Slight increase', 'Slight decrease', 'Significant change']
    },
    {
      id: 'support',
      question: 'How comfortable would you feel seeking help for mental health concerns?',
      options: ['Very comfortable', 'Somewhat comfortable', 'Uncomfortable', 'Very uncomfortable']
    }
  ],
  hi: [
    {
      id: 'mood',
      question: 'पिछले दो सप्ताह में, आपने कितनी बार उदास, अवसादग्रस्त, या निराश महसूस किया है?',
      options: ['बिल्कुल नहीं', 'कुछ दिन', 'आधे से अधिक दिन', 'लगभग हर दिन']
    },
    {
      id: 'interest',
      question: 'कितनी बार आपकी चीजों में रुचि या खुशी कम हो गई है?',
      options: ['बिल्कुल नहीं', 'कुछ दिन', 'आधे से अधिक दिन', 'लगभग हर दिन']
    },
    {
      id: 'sleep',
      question: 'हाल ही में आप अपनी नींद की गुणवत्ता को कैसे रेट करेंगे?',
      options: ['उत्कृष्ट', 'अच्छी', 'ठीक', 'खराब']
    },
    {
      id: 'energy',
      question: 'कितनी बार आप थकान महसूस करते हैं या आपमें ऊर्जा कम होती है?',
      options: ['शायद ही कभी', 'कभी कभी', 'अक्सर', 'ज्यादातर समय']
    },
    {
      id: 'stress',
      question: 'आप अपने शैक्षणिक कार्यभार को लेकर कितना तनावग्रस्त महसूस करते हैं?',
      options: ['तनावग्रस्त नहीं', 'हल्का तनाव', 'मध्यम तनाव', 'अत्यधिक तनाव']
    },
    {
      id: 'anxiety',
      question: 'कितनी बार आप घबराहट, चिंता, या बेचैनी महसूस करते हैं?',
      options: ['बिल्कुल नहीं', 'कुछ दिन', 'आधे से अधिक दिन', 'लगभग हर दिन']
    },
    {
      id: 'social',
      question: 'आप अपने दोस्तों और परिवार से कितना जुड़ाव महसूस करते हैं?',
      options: ['बहुत जुड़ा हुआ', 'कुछ हद तक जुड़ा', 'थोड़ा जुड़ा', 'जुड़ा हुआ नहीं']
    },
    {
      id: 'concentration',
      question: 'कितनी बार आपको पढ़ाई में ध्यान लगाने में परेशानी होती है?',
      options: ['कभी नहीं', 'कभी कभार', 'अक्सर', 'लगभग हमेशा']
    },
    {
      id: 'appetite',
      question: 'क्या आपने हाल ही में अपनी भूख में बदलाव देखा है?',
      options: ['कोई बदलाव नहीं', 'थोड़ी वृद्धि', 'थोड़ी कमी', 'महत्वपूर्ण बदलाव']
    },
    {
      id: 'support',
      question: 'मानसिक स्वास्थ्य संबंधी चिंताओं के लिए मदद लेने में आप कितना सहज महसूस करेंगे?',
      options: ['बहुत सहज', 'कुछ हद तक सहज', 'असहज', 'बहुत असहज']
    }
  ],
  te: [
    {
      id: 'mood',
      question: 'గత రెండు వారాలలో, మీరు ఎంత తరచుగా నిరుత్సాహంగా, డిప్రెషన్‌లో లేదా నిరాశగా అనిపించింది?',
      options: ['అస్సలు లేదు', 'కొన్ని రోజులు', 'సగం కంటే ఎక్కువ రోజులు', 'దాదాపు ప్రతిరోజూ']
    },
    {
      id: 'interest',
      question: 'పనులలో ఆసక్తి లేదా ఆనందం ఎంత తరచుగా తగ్గిపోయింది?',
      options: ['అస్సలు లేదు', 'కొన్ని రోజులు', 'సగం కంటే ఎక్కువ రోజులు', 'దాదాపు ప్రతిరోజూ']
    },
    {
      id: 'sleep',
      question: 'ఇటీవల మీ నిద్రల నాణ్యతను ఎలా రేట్ చేస్తారు?',
      options: ['అద్భుతమైన', 'మంచిది', 'సరేనిది', 'చెడ్డది']
    },
    {
      id: 'energy',
      question: 'ఎంత తరచుగా మీరు అలసటను అనుభవిస్తున్నారు లేదా తక్కువ శక్తిని కలిగి ఉన్నారు?',
      options: ['అరుదుగా', 'కొన్నిసార్లు', 'తరచుగా', 'ఎక్కువ సమయం']
    },
    {
      id: 'stress',
      question: 'మీ అకడమిక్ వర్క్‌లోడ్ గురించి ఎంత ఒత్తిడిగా అనిపిస్తుంది?',
      options: ['ఒత్తిడి లేదు', 'తేలికపాటి ఒత్తిడి', 'మధ్యస్థ ఒత్తిడి', 'అధిక ఒత్తిడి']
    },
    {
      id: 'anxiety',
      question: 'ఎంత తరచుగా మీరు భయాందోళనలు, చింత లేదా అశాంతిగా అనిపిస్తుంది?',
      options: ['అస్సలు లేదు', 'కొన్ని రోజులు', 'సగం కంటే ఎక్కువ రోజులు', 'దాదాపు ప్రతిరోజూ']
    },
    {
      id: 'social',
      question: 'మీ స్నేహితులు మరియు కుటుంబంతో ఎంత అనుసంధానంగా అనిపిస్తుంది?',
      options: ['చాలా అనుసంధానంగా', 'కొంతవరకు అనుసంధానంగా', 'కొద్దిగా అనుసంధానంగా', 'అనుసంధానం లేకుండా']
    },
    {
      id: 'concentration',
      question: 'చదువులలో దృష్టి పెట్టడంలో ఎంత తరచుగా ఇబ్బంది పడుతున్నారు?',
      options: ['ఎప్పుడూ లేదు', 'అప్పుడప్పుడు', 'తరచుగా', 'దాదాపు ఎల్లప్పుడూ']
    },
    {
      id: 'appetite',
      question: 'ఇటీవల మీ ఆహార రుచిలో మార్పులను గమనించారా?',
      options: ['మార్పు లేదు', 'కొద్దిగా పెరుగుదల', 'కొద్దిగా తగ్గుదల', 'గణనీయమైన మార్పు']
    },
    {
      id: 'support',
      question: 'మానసిక ఆరోగ్య సమస్యలకు సహాయం తీసుకోవడంలో ఎంత సౌకర్యంగా అనిపిస్తుంది?',
      options: ['చాలా సౌకర్యంగా', 'కొంతవరకు సౌకర్యంగా', 'అసౌకర్యంగా', 'చాలా అసౌకర్యంగా']
    }
  ]
};

const MentalHealthAssessment: React.FC<MentalHealthAssessmentProps> = ({ onComplete }) => {
  const { themeClasses, theme } = useTheme();
  const { language, t } = useLanguage();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [isCompleting, setIsCompleting] = useState(false);

  const currentQuestions = questions[language || 'en'] || questions.en;

  const handleAnswer = (questionId: string, answerIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < currentQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsCompleting(true);
      // Calculate wellness score and complete assessment
      setTimeout(() => {
        onComplete({
          answers,
          totalQuestions: currentQuestions.length,
          completedAt: new Date().toISOString()
        });
      }, 1500);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const currentQ = currentQuestions[currentQuestion];
  const currentAnswer = answers[currentQ?.id];
  const progress = ((currentQuestion + 1) / currentQuestions.length) * 100;

  const buttonClass = theme === 'dark' 
    ? 'px-6 py-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600 transition-all'
    : 'px-6 py-3 rounded-xl bg-white/50 hover:bg-white/70 border border-orange-200 transition-all';

  const optionClass = (isSelected: boolean) => theme === 'dark' 
    ? `w-full p-4 rounded-xl border transition-all text-left ${
        isSelected 
          ? 'bg-blue-600/30 border-blue-400 text-blue-200' 
          : 'bg-slate-800/30 border-slate-600 hover:bg-slate-700/30 hover:border-slate-500'
      }`
    : `w-full p-4 rounded-xl border transition-all text-left ${
        isSelected 
          ? 'bg-orange-200/50 border-orange-400 text-orange-800' 
          : 'bg-white/30 border-orange-200 hover:bg-white/50 hover:border-orange-300'
      }`;

  if (isCompleting) {
    return (
      <div className={`min-h-screen flex items-center justify-center relative overflow-hidden ${themeClasses}`}>
        <TricolorBg />
        
        <div className="relative z-10 text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-current mx-auto mb-6"></div>
          <h2 className="text-2xl font-semibold mb-2">Analyzing your responses...</h2>
          <p className="opacity-70">Preparing your personalized wellness report</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex items-center justify-center relative overflow-hidden py-8 ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-2xl mx-auto px-6 w-full">
        <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 border border-white/20">
          {/* Header */}
          <div className="text-center mb-8">
            <Brain size={48} className="mx-auto mb-4 opacity-80" />
            <h1 className="text-2xl font-bold mb-2">
              {t('assessment')}
            </h1>
            <div className="flex items-center justify-between text-sm opacity-70 mb-4">
              <span>Question {currentQuestion + 1} of {currentQuestions.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            
            {/* Progress bar */}
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h2 className="text-xl font-medium mb-6 leading-relaxed">
              {currentQ?.question}
            </h2>

            <div className="space-y-3">
              {currentQ?.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(currentQ.id, index)}
                  className={optionClass(currentAnswer === index)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className={`${buttonClass} ${
                currentQuestion === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
              }`}
            >
              <ArrowLeft size={16} className="mr-2" />
              Previous
            </button>

            <div className="text-sm opacity-60">
              {currentAnswer !== undefined ? '✓' : ''} Answer selected
            </div>

            <button
              onClick={handleNext}
              disabled={currentAnswer === undefined}
              className={`${buttonClass} ${
                currentAnswer === undefined ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
              }`}
            >
              {currentQuestion === currentQuestions.length - 1 ? 'Complete' : 'Next'}
              <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentalHealthAssessment;