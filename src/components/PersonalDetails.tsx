import React, { useState } from 'react';
import { User, Calendar, BookOpen, Heart } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import TricolorBg from './TricolorBg';

interface PersonalDetailsProps {
  onComplete: (data: any) => void;
}

const PersonalDetails: React.FC<PersonalDetailsProps> = ({ onComplete }) => {
  const { themeClasses, theme } = useTheme();
  const { t } = useLanguage();
  
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    stream: '',
    interests: [],
    college: '',
    year: ''
  });

  const streams = [
    'Engineering', 'Medical', 'Commerce', 'Arts', 'Science', 
    'Law', 'Management', 'Computer Applications', 'Other'
  ];

  const interestOptions = [
    'Sports', 'Music', 'Reading', 'Technology', 'Art', 'Dance',
    'Photography', 'Gaming', 'Cooking', 'Travel', 'Volunteering', 'Writing'
  ];

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  const inputClass = theme === 'dark' 
    ? 'w-full p-4 rounded-xl bg-slate-800/50 border border-slate-600 text-blue-100 placeholder-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all'
    : 'w-full p-4 rounded-xl bg-white/70 border border-orange-200 text-orange-900 placeholder-orange-500 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all';

  return (
    <div className={`min-h-screen flex items-center justify-center relative overflow-hidden py-8 ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-2xl mx-auto px-6 w-full">
        <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <User size={48} className="mx-auto mb-4 opacity-80" />
            <h1 className="text-3xl font-bold mb-2">
              Tell us about yourself
            </h1>
            <p className="opacity-70">
              Help us personalize your experience
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <User className="absolute left-3 top-4 h-5 w-5 opacity-50" />
                <input
                  type="text"
                  placeholder={t('name')}
                  className={`${inputClass} pl-12`}
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  required
                />
              </div>

              <div className="relative">
                <Calendar className="absolute left-3 top-4 h-5 w-5 opacity-50" />
                <input
                  type="number"
                  placeholder={t('age')}
                  className={`${inputClass} pl-12`}
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="relative">
              <BookOpen className="absolute left-3 top-4 h-5 w-5 opacity-50" />
              <select
                className={`${inputClass} pl-12`}
                value={formData.stream}
                onChange={(e) => setFormData({...formData, stream: e.target.value})}
                required
              >
                <option value="">{t('stream')}</option>
                {streams.map(stream => (
                  <option key={stream} value={stream}>{stream}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-lg font-medium mb-4 opacity-90 flex items-center">
                <Heart className="mr-2" size={20} />
                {t('interests')} (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interestOptions.map(interest => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleInterestToggle(interest)}
                    className={`p-3 rounded-xl border transition-all text-sm ${
                      formData.interests.includes(interest)
                        ? theme === 'dark'
                          ? 'bg-blue-600/30 border-blue-400 text-blue-200'
                          : 'bg-orange-200/50 border-orange-400 text-orange-800'
                        : 'bg-white/10 border-white/20 hover:bg-white/20'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="College/University"
                className={inputClass}
                value={formData.college}
                onChange={(e) => setFormData({...formData, college: e.target.value})}
                required
              />

              <select
                className={inputClass}
                value={formData.year}
                onChange={(e) => setFormData({...formData, year: e.target.value})}
                required
              >
                <option value="">Academic Year</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
                <option value="postgrad">Post Graduate</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold transition-all transform hover:scale-105"
            >
              {t('continue')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PersonalDetails;