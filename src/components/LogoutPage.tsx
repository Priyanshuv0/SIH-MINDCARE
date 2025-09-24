import React, { useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import TricolorBg from './TricolorBg';

const LogoutPage: React.FC = () => {
  const { themeClasses } = useTheme();
  const { logout } = useAuth();

  useEffect(() => {
    // Logout user after component mounts
    logout();
  }, [logout]);

  return (
    <div className={`min-h-screen flex items-center justify-center relative overflow-hidden ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 text-center max-w-lg mx-auto px-6">
        <div className="backdrop-blur-md bg-white/10 rounded-3xl p-12 border border-white/20">
          <Heart size={80} className="mx-auto mb-8 text-pink-400 animate-pulse" />
          
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            You can. You will.
          </h1>
          
          <div className="space-y-4 text-lg opacity-80 mb-8">
            <p>Thank you for taking care of your mental health today.</p>
            <p>Remember, seeking help is a sign of strength, not weakness.</p>
            <p>Your journey to wellness matters, and you're not alone.</p>
          </div>

          <div className="text-sm opacity-60 mb-8">
            <p>🇮🇳 Proudly supporting Indian students</p>
            <p>Smart India Hackathon 2024</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-6 text-sm opacity-70">
              <span>🏥 Crisis: 9152987821</span>
              <span>💬 Support: 24/7 Available</span>
            </div>
            
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold transition-all transform hover:scale-105"
            >
              Return to MindCare
            </button>
          </div>
        </div>
        
        <div className="mt-8 text-xs opacity-40">
          Your data is secure and private. All sessions are encrypted.
        </div>
      </div>
    </div>
  );
};

export default LogoutPage;