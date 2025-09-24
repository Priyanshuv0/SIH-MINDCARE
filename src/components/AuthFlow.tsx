import React, { useState } from 'react';
import { Mail, Phone, Lock, User } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import TricolorBg from './TricolorBg';

interface AuthFlowProps {
  onComplete: () => void;
}

const AuthFlow: React.FC<AuthFlowProps> = ({ onComplete }) => {
  const { themeClasses, theme } = useTheme();
  const { t } = useLanguage();
  const { login, register } = useAuth();
  
  const [isLogin, setIsLogin] = useState(true);
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    name: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await login(formData);
      } else {
        await register(formData);
      }
      onComplete();
    } catch (error) {
      console.error('Auth error:', error);
    }
  };

  const inputClass = theme === 'dark' 
    ? 'w-full p-4 rounded-xl bg-slate-800/50 border border-slate-600 text-blue-100 placeholder-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all'
    : 'w-full p-4 rounded-xl bg-white/70 border border-orange-200 text-orange-900 placeholder-orange-500 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all';

  return (
    <div className={`min-h-screen flex items-center justify-center relative overflow-hidden ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-md mx-auto px-6 w-full">
        <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">
              {isLogin ? t('login') : t('register')}
            </h1>
            <p className="opacity-70">
              Secure and private authentication
            </p>
          </div>

          <div className="flex rounded-xl bg-white/10 p-1 mb-6">
            <button
              onClick={() => setAuthMethod('email')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-all ${
                authMethod === 'email' ? 'bg-white/20' : ''
              }`}
            >
              <Mail size={18} />
              <span>{t('email')}</span>
            </button>
            <button
              onClick={() => setAuthMethod('phone')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-all ${
                authMethod === 'phone' ? 'bg-white/20' : ''
              }`}
            >
              <Phone size={18} />
              <span>{t('phone')}</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-3 top-4 h-5 w-5 opacity-50" />
                <input
                  type="text"
                  placeholder={t('name')}
                  className={`${inputClass} pl-12`}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
            )}

            <div className="relative">
              {authMethod === 'email' ? (
                <>
                  <Mail className="absolute left-3 top-4 h-5 w-5 opacity-50" />
                  <input
                    type="email"
                    placeholder={t('email')}
                    className={`${inputClass} pl-12`}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </>
              ) : (
                <>
                  <Phone className="absolute left-3 top-4 h-5 w-5 opacity-50" />
                  <input
                    type="tel"
                    placeholder={t('phone')}
                    className={`${inputClass} pl-12`}
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                  />
                </>
              )}
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-4 h-5 w-5 opacity-50" />
              <input
                type="password"
                placeholder={t('password')}
                className={`${inputClass} pl-12`}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold transition-all transform hover:scale-105"
            >
              {isLogin ? t('login') : t('register')}
            </button>
          </form>

          <div className="text-center mt-6">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm opacity-70 hover:opacity-100 transition-opacity"
            >
              {isLogin 
                ? "Don't have an account? Register" 
                : "Already have an account? Login"
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthFlow;