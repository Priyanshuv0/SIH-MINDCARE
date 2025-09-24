import React, { useState } from 'react';
import { Users, MessageCircle, Heart, Shield, UserPlus, HelpCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import TricolorBg from './TricolorBg';

interface PeerSupportProps {
  onComplete: () => void;
}

const PeerSupport: React.FC<PeerSupportProps> = ({ onComplete }) => {
  const { themeClasses, theme } = useTheme();
  const { language, t } = useLanguage();
  
  const [activeTab, setActiveTab] = useState<'find' | 'volunteer'>('find');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  const supportTopics = {
    en: [
      'Academic Stress', 'Anxiety & Depression', 'Social Anxiety', 'Sleep Issues',
      'Relationship Problems', 'Family Pressure', 'Career Confusion', 'Loneliness',
      'Body Image', 'Financial Stress', 'Time Management', 'Study Motivation'
    ],
    hi: [
      'शैक्षणिक तनाव', 'चिंता और अवसाद', 'सामाजिक चिंता', 'नींद की समस्याएं',
      'रिश्ते की समस्याएं', 'पारिवारिक दबाव', 'करियर की उलझन', 'अकेलापन',
      'शारीरिक छवि', 'वित्तीय तनाव', 'समय प्रबंधन', 'अध्ययन प्रेरणा'
    ],
    te: [
      'అకడమిక్ ఒత్తిడి', 'ఆందోళన & డిప్రెషన్', 'సామాజిక ఆందోళన', 'నిద్రలేమి సమస్యలు',
      'సంబంధ సమస్యలు', 'కుటుంబ ఒత్తిడి', 'కెరీర్ గందరగోళం', 'ఒంటరితనం',
      'శరీర ప్రతిబింబం', 'ఆర్థిక ఒత్తిడి', 'సమయ నిర్వహణ', 'అధ్యయన ప్రేరణ'
    ]
  };

  const currentTopics = supportTopics[language || 'en'] || supportTopics.en;

  const handleTopicToggle = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic) 
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const mockPeers = [
    {
      name: 'Anonymous Helper #247',
      topics: ['Academic Stress', 'Time Management'],
      experience: '2 years helping students',
      rating: 4.8,
      status: 'online'
    },
    {
      name: 'Student Buddy #156',
      topics: ['Anxiety & Depression', 'Social Anxiety'],
      experience: '1.5 years peer support',
      rating: 4.9,
      status: 'online'
    },
    {
      name: 'Wellness Friend #893',
      topics: ['Career Confusion', 'Family Pressure'],
      experience: '3 years guidance',
      rating: 4.7,
      status: 'away'
    }
  ];

  const cardClass = theme === 'dark' 
    ? 'bg-slate-800/30 border-slate-600 hover:bg-slate-700/40'
    : 'bg-white/30 border-orange-200 hover:bg-white/50';

  const buttonClass = theme === 'dark' 
    ? 'bg-blue-600/30 hover:bg-blue-600/50 text-blue-200'
    : 'bg-orange-200/50 hover:bg-orange-300/50 text-orange-800';

  return (
    <div className={`min-h-screen relative overflow-hidden py-8 ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="text-center mb-8">
          <Users size={64} className="mx-auto mb-4 opacity-80" />
          <h1 className="text-3xl font-bold mb-4">
            {t('peerSupport')}
          </h1>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Connect with trained student volunteers who understand your challenges. 
            All conversations are anonymous and confidential.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-white/10 rounded-2xl p-1 backdrop-blur-sm border border-white/20">
            <button
              onClick={() => setActiveTab('find')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all ${
                activeTab === 'find' 
                  ? theme === 'dark' 
                    ? 'bg-blue-600/40 text-blue-200' 
                    : 'bg-orange-300/40 text-orange-800'
                  : 'hover:bg-white/10'
              }`}
            >
              <HelpCircle size={18} />
              <span>Find Support</span>
            </button>
            <button
              onClick={() => setActiveTab('volunteer')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all ${
                activeTab === 'volunteer' 
                  ? theme === 'dark' 
                    ? 'bg-blue-600/40 text-blue-200' 
                    : 'bg-orange-300/40 text-orange-800'
                  : 'hover:bg-white/10'
              }`}
            >
              <UserPlus size={18} />
              <span>Become a Volunteer</span>
            </button>
          </div>
        </div>

        {activeTab === 'find' ? (
          <div className="space-y-8">
            {/* Topic Selection */}
            <div className="backdrop-blur-sm bg-white/10 rounded-3xl p-8 border border-white/20">
              <h2 className="text-2xl font-semibold mb-6 text-center">
                What would you like support with?
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
                {currentTopics.map(topic => (
                  <button
                    key={topic}
                    onClick={() => handleTopicToggle(topic)}
                    className={`p-3 rounded-xl border transition-all text-sm ${
                      selectedTopics.includes(topic)
                        ? theme === 'dark'
                          ? 'bg-blue-600/30 border-blue-400 text-blue-200'
                          : 'bg-orange-200/50 border-orange-400 text-orange-800'
                        : 'bg-white/10 border-white/20 hover:bg-white/20'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
              
              {selectedTopics.length > 0 && (
                <div className="text-center">
                  <p className="text-sm opacity-70 mb-4">
                    Selected: {selectedTopics.length} topic(s)
                  </p>
                  <button className={`px-6 py-3 rounded-xl transition-all ${buttonClass}`}>
                    Find Matching Peer Supporters
                  </button>
                </div>
              )}
            </div>

            {/* Available Peers */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-center">Available Peer Supporters</h3>
              {mockPeers.map((peer, index) => (
                <div key={index} className={`backdrop-blur-sm border rounded-2xl p-6 ${cardClass}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-lg font-semibold">{peer.name}</h4>
                        <div className={`w-3 h-3 rounded-full ${
                          peer.status === 'online' ? 'bg-green-400' : 'bg-yellow-400'
                        }`} />
                        <span className="text-sm opacity-70 capitalize">{peer.status}</span>
                      </div>
                      <p className="text-sm opacity-80 mb-2">{peer.experience}</p>
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm">{peer.rating}/5.0</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {peer.topics.map(topic => (
                          <span
                            key={topic}
                            className="px-2 py-1 bg-white/20 rounded-lg text-xs"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${buttonClass}`}>
                      <MessageCircle size={16} />
                      <span>Chat</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="backdrop-blur-sm bg-white/10 rounded-3xl p-8 border border-white/20">
            <div className="text-center max-w-2xl mx-auto">
              <Heart size={48} className="mx-auto mb-6 text-pink-400" />
              <h2 className="text-2xl font-semibold mb-4">
                Become a Peer Volunteer
              </h2>
              <p className="text-lg opacity-80 mb-6">
                Help fellow students while maintaining complete anonymity. 
                Training and support provided.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3 text-left">
                  <Shield className="text-green-400" size={20} />
                  <span>Complete anonymity guaranteed</span>
                </div>
                <div className="flex items-center space-x-3 text-left">
                  <Users className="text-blue-400" size={20} />
                  <span>Comprehensive training provided</span>
                </div>
                <div className="flex items-center space-x-3 text-left">
                  <Heart className="text-pink-400" size={20} />
                  <span>Make a real difference in lives</span>
                </div>
              </div>
              
              <button className={`px-8 py-4 rounded-xl transition-all transform hover:scale-105 ${
                theme === 'dark' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                  : 'bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600'
              } text-white font-semibold`}>
                Apply to Volunteer
              </button>
            </div>
          </div>
        )}

        {/* Privacy Notice */}
        <div className="mt-8 text-center text-sm opacity-60 max-w-2xl mx-auto">
          <Shield size={16} className="inline mr-2" />
          All peer support conversations are encrypted, anonymous, and confidential. 
          Peer volunteers are trained students who have completed mental health first aid certification.
        </div>

        {/* Continue Button */}
        <div className="text-center mt-8">
          <button
            onClick={onComplete}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold transition-all transform hover:scale-105"
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default PeerSupport;