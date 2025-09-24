import React, { createContext, useContext, useState } from 'react';

type LanguageType = 'en' | 'hi' | 'te' | null;

interface LanguageContextType {
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    welcome: 'Welcome to MindCare',
    chooseTheme: 'Choose Your Experience',
    darkTheme: 'Peaceful & Calm',
    jollyTheme: 'Vibrant & Cheerful',
    selectLanguage: 'Select Your Language',
    hindi: 'हिंदी',
    english: 'English',
    telugu: 'తెలుగు',
    continue: 'Continue',
    login: 'Login',
    register: 'Register',
    email: 'Email',
    phone: 'Phone Number',
    password: 'Password',
    name: 'Full Name',
    age: 'Age',
    stream: 'Study Stream',
    interests: 'Interests',
    interactionMode: 'How would you like to interact?',
    textChat: 'Text Chat with AI',
    voiceChat: 'Voice Chat with AI',
    assessment: 'Mental Wellness Assessment',
    yourScore: 'Your Wellness Score',
    recommendations: 'Personalized Recommendations',
    peerSupport: 'Peer Support Network',
    dashboard: 'Your Wellness Dashboard',
    logout: 'You can. You will.',
    sihBranding: 'Smart India Hackathon 2024'
  },
  hi: {
    welcome: 'मानसिक देखभाल में आपका स्वागत है',
    chooseTheme: 'अपना अनुभव चुनें',
    darkTheme: 'शांतिपूर्ण और स्थिर',
    jollyTheme: 'जीवंत और खुशमिजाज',
    selectLanguage: 'अपनी भाषा चुनें',
    hindi: 'हिंदी',
    english: 'English',
    telugu: 'తెలుగు',
    continue: 'जारी रखें',
    login: 'लॉग इन करें',
    register: 'पंजीकरण करें',
    email: 'ईमेल',
    phone: 'फोन नंबर',
    password: 'पासवर्ड',
    name: 'पूरा नाम',
    age: 'उम्र',
    stream: 'अध्ययन धारा',
    interests: 'रुचियां',
    interactionMode: 'आप कैसे बातचीत करना चाहते हैं?',
    textChat: 'AI के साथ टेक्स्ट चैट',
    voiceChat: 'AI के साथ आवाज़ चैट',
    assessment: 'मानसिक कल्याण मूल्यांकन',
    yourScore: 'आपका कल्याण स्कोर',
    recommendations: 'व्यक्तिगत सुझाव',
    peerSupport: 'साथी सहायता नेटवर्क',
    dashboard: 'आपका कल्याण डैशबोर्ड',
    logout: 'आप कर सकते हैं। आप करेंगे।',
    sihBranding: 'स्मार्ट इंडिया हैकाथॉन 2024'
  },
  te: {
    welcome: 'మైండ్‌కేర్‌కు స్వాగతం',
    chooseTheme: 'మీ అనుభవాన్ని ఎంచుకోండి',
    darkTheme: 'శాంతియుతం మరియు ప్రశాంతం',
    jollyTheme: 'చైతన్యవంతం మరియు ఆనందకరం',
    selectLanguage: 'మీ భాషను ఎంచుకోండి',
    hindi: 'हिंदी',
    english: 'English',
    telugu: 'తెలుగు',
    continue: 'కొనసాగించు',
    login: 'లాగిన్',
    register: 'నమోదు చేయండి',
    email: 'ఇమెయిల్',
    phone: 'ఫోన్ నంబర్',
    password: 'పాస్‌వర్డ్',
    name: 'పూర్తి పేరు',
    age: 'వయస్సు',
    stream: 'అధ్యయన విభాగం',
    interests: 'ఆసక్తులు',
    interactionMode: 'మీరు ఎలా సంభాషించాలనుకుంటున్నారు?',
    textChat: 'AI తో టెక్స్ట్ చాట్',
    voiceChat: 'AI తో వాయిస్ చాట్',
    assessment: 'మానసిక సంక్షేమ మూల్యాంకనం',
    yourScore: 'మీ సంక్షేమ స్కోర్',
    recommendations: 'వ్యక్తిగత సిఫార్సులు',
    peerSupport: 'తోటివారి మద్దతు నెట్‌వర్క్',
    dashboard: 'మీ సంక్షేమ డాష్‌బోర్డ్',
    logout: 'మీరు చేయగలరు. మీరు చేస్తారు.',
    sihBranding: 'స్మార్ట్ ఇండియా హ్యాకథాన్ 2024'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageType>(null);

  const t = (key: string): string => {
    if (!language) return key;
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};