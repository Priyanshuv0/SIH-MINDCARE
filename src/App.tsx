import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import ThemeSelection from './components/ThemeSelection';
import LanguageSelection from './components/LanguageSelection';
import AuthFlow from './components/AuthFlow';
import PersonalDetails from './components/PersonalDetails';
import InteractionMode from './components/InteractionMode';
import MentalHealthAssessment from './components/MentalHealthAssessment';
import WellnessScore from './components/WellnessScore';
import Recommendations from './components/Recommendations';
import PeerSupport from './components/PeerSupport';
import Dashboard from './components/Dashboard';
import LogoutPage from './components/LogoutPage';
import './App.css';

type AppStep = 'theme' | 'language' | 'auth' | 'details' | 'interaction' | 'assessment' | 'score' | 'recommendations' | 'peer-support' | 'dashboard' | 'logout';

function App() {
  const [currentStep, setCurrentStep] = useState<AppStep>('theme');
  const [userProfile, setUserProfile] = useState<any>(null);
  const [assessmentData, setAssessmentData] = useState<any>(null);

  const handleStepComplete = (step: AppStep, data?: any) => {
    if (data) {
      if (step === 'details') {
        setUserProfile(data);
      } else if (step === 'assessment') {
        setAssessmentData(data);
      }
    }
    
    const stepFlow: AppStep[] = ['theme', 'language', 'auth', 'details', 'interaction', 'assessment', 'score', 'recommendations', 'peer-support', 'dashboard'];
    const currentIndex = stepFlow.indexOf(currentStep);
    if (currentIndex < stepFlow.length - 1) {
      setCurrentStep(stepFlow[currentIndex + 1]);
    }
  };

  const handleLogout = () => {
    setCurrentStep('logout');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'theme':
        return <ThemeSelection onComplete={() => handleStepComplete('theme')} />;
      case 'language':
        return <LanguageSelection onComplete={() => handleStepComplete('language')} />;
      case 'auth':
        return <AuthFlow onComplete={() => handleStepComplete('auth')} />;
      case 'details':
        return <PersonalDetails onComplete={(data) => handleStepComplete('details', data)} />;
      case 'interaction':
        return <InteractionMode onComplete={() => handleStepComplete('interaction')} />;
      case 'assessment':
        return <MentalHealthAssessment onComplete={(data) => handleStepComplete('assessment', data)} />;
      case 'score':
        return <WellnessScore data={assessmentData} onComplete={() => handleStepComplete('score')} />;
      case 'recommendations':
        return <Recommendations userProfile={userProfile} assessmentData={assessmentData} onComplete={() => handleStepComplete('recommendations')} />;
      case 'peer-support':
        return <PeerSupport onComplete={() => handleStepComplete('peer-support')} />;
      case 'dashboard':
        return <Dashboard userProfile={userProfile} onLogout={handleLogout} />;
      case 'logout':
        return <LogoutPage />;
      default:
        return <ThemeSelection onComplete={() => handleStepComplete('theme')} />;
    }
  };

  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <div className="min-h-screen transition-all duration-300">
            {renderCurrentStep()}
          </div>
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;