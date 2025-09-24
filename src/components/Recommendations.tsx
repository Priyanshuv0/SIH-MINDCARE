import React, { useState } from 'react';
import { Lightbulb, Phone, Video, Book, Music, Calendar, ExternalLink } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import TricolorBg from './TricolorBg';

interface RecommendationsProps {
  userProfile: any;
  assessmentData: any;
  onComplete: () => void;
}

const Recommendations: React.FC<RecommendationsProps> = ({ userProfile, assessmentData, onComplete }) => {
  const { themeClasses, theme } = useTheme();
  const { language, t } = useLanguage();
  
  const [selectedCategory, setSelectedCategory] = useState('immediate');

  // Calculate wellness score to determine recommendations
  const getWellnessScore = () => {
    if (!assessmentData?.answers) return 5;
    const answers = Object.values(assessmentData.answers) as number[];
    const averageScore = answers.reduce((sum, answer) => sum + (3 - answer), 0) / answers.length;
    return Math.round((averageScore / 3) * 10);
  };

  const wellnessScore = getWellnessScore();
  const needsProfessionalHelp = wellnessScore <= 4;

  const recommendations = {
    immediate: {
      en: {
        title: 'Immediate Coping Strategies',
        items: [
          {
            icon: '🧘',
            title: 'Deep Breathing Exercise',
            description: '4-7-8 breathing technique to reduce anxiety instantly',
            action: 'Try Now',
            link: '#breathing'
          },
          {
            icon: '🚶',
            title: 'Quick Walk',
            description: '5-10 minute walk to boost mood and energy',
            action: 'Start Walking',
            link: '#walk'
          },
          {
            icon: '💧',
            title: 'Hydration Check',
            description: 'Drink water - dehydration affects mental clarity',
            action: 'Hydrate Now',
            link: '#water'
          },
          {
            icon: '📱',
            title: 'Ground Yourself',
            description: '5-4-3-2-1 technique using your senses',
            action: 'Practice',
            link: '#grounding'
          }
        ]
      },
      hi: {
        title: 'तत्काल मुकाबला रणनीतियां',
        items: [
          {
            icon: '🧘',
            title: 'गहरी सांस लेने का अभ्यास',
            description: 'चिंता को तुरंत कम करने के लिए 4-7-8 सांस तकनीक',
            action: 'अभी करें',
            link: '#breathing'
          },
          {
            icon: '🚶',
            title: 'त्वरित टहलना',
            description: 'मूड और ऊर्जा बढ़ाने के लिए 5-10 मिनट टहलना',
            action: 'चलना शुरू करें',
            link: '#walk'
          },
          {
            icon: '💧',
            title: 'हाइड्रेशन चेक',
            description: 'पानी पिएं - निर्जलीकरण मानसिक स्पष्टता को प्रभावित करता है',
            action: 'अभी हाइड्रेट करें',
            link: '#water'
          },
          {
            icon: '📱',
            title: 'खुद को स्थिर करें',
            description: 'अपनी इंद्रियों का उपयोग करके 5-4-3-2-1 तकनीक',
            action: 'अभ्यास करें',
            link: '#grounding'
          }
        ]
      },
      te: {
        title: 'తక్షణ మోకాబిలా వ్యూహాలు',
        items: [
          {
            icon: '🧘',
            title: 'లోతైన శ్వాస వ్యాయామం',
            description: 'ఆందోళనను తక్షణమే తగ్గించడానికి 4-7-8 శ్వాస పద్ధతి',
            action: 'ఇప్పుడే ప్రయత్నించండి',
            link: '#breathing'
          },
          {
            icon: '🚶',
            title: 'త్వరిత నడక',
            description: 'మానసిక స్థితి మరియు శక్తిని పెంచడానికి 5-10 నిమిషాల నడక',
            action: 'నడవడం ప్రారంభించండి',
            link: '#walk'
          },
          {
            icon: '💧',
            title: 'హైడ్రేషన్ చెక్',
            description: 'నీరు త్రాగండి - నిర్జలీకరణ మానసిక స్పష్టతను ప్రభావితం చేస్తుంది',
            action: 'ఇప్పుడే హైడ్రేట్ చేయండి',
            link: '#water'
          },
          {
            icon: '📱',
            title: 'మిమ్మల్ని స్థిరపరచుకోండి',
            description: 'మీ ఇంద్రియాలను ఉపయోగించి 5-4-3-2-1 పద్ధతి',
            action: 'అభ్యసించండి',
            link: '#grounding'
          }
        ]
      }
    },
    resources: {
      en: {
        title: 'Educational Resources',
        items: [
          {
            icon: '📚',
            title: 'Mental Health Guide',
            description: 'Comprehensive guide for Indian students',
            action: 'Read More',
            link: '#guide'
          },
          {
            icon: '🎵',
            title: 'Relaxation Audio',
            description: 'Guided meditation in your language',
            action: 'Listen',
            link: '#audio'
          },
          {
            icon: '📹',
            title: 'Stress Management Videos',
            description: 'Expert tips for academic stress',
            action: 'Watch',
            link: '#videos'
          },
          {
            icon: '💤',
            title: 'Sleep Hygiene Tips',
            description: 'Improve your sleep quality',
            action: 'Learn More',
            link: '#sleep'
          }
        ]
      },
      hi: {
        title: 'शैक्षणिक संसाधन',
        items: [
          {
            icon: '📚',
            title: 'मानसिक स्वास्थ्य गाइड',
            description: 'भारतीय छात्रों के लिए व्यापक गाइड',
            action: 'और पढ़ें',
            link: '#guide'
          },
          {
            icon: '🎵',
            title: 'विश्राम ऑडियो',
            description: 'आपकी भाषा में निर्देशित ध्यान',
            action: 'सुनें',
            link: '#audio'
          },
          {
            icon: '📹',
            title: 'तनाव प्रबंधन वीडियो',
            description: 'शैक्षणिक तनाव के लिए विशेषज्ञ सुझाव',
            action: 'देखें',
            link: '#videos'
          },
          {
            icon: '💤',
            title: 'नींद की स्वच्छता सुझाव',
            description: 'अपनी नींद की गुणवत्ता में सुधार करें',
            action: 'और जानें',
            link: '#sleep'
          }
        ]
      },
      te: {
        title: 'విద్యా వనరులు',
        items: [
          {
            icon: '📚',
            title: 'మానసిక ఆరోగ్య గైడ్',
            description: 'భారతీయ విద్యార్థుల కోసం సమగ్ర గైడ్',
            action: 'మరింత చదవండి',
            link: '#guide'
          },
          {
            icon: '🎵',
            title: 'విశ్రాంతి ఆడియో',
            description: 'మీ భాషలో మార్గదర్శక ధ్యానం',
            action: 'వినండి',
            link: '#audio'
          },
          {
            icon: '📹',
            title: 'ఒత్తిడి నిర్వహణ వీడియోలు',
            description: 'అకాడమిక్ ఒత్తిడికి నిపుణుల చిట్కాలు',
            action: 'చూడండి',
            link: '#videos'
          },
          {
            icon: '💤',
            title: 'నిద్ర పరిశుభ్రత చిట్కాలు',
            description: 'మీ నిద్ర నాణ్యతను మెరుగుపరచండి',
            action: 'మరింత తెలుసుకోండి',
            link: '#sleep'
          }
        ]
      }
    },
    professional: {
      en: {
        title: 'Professional Support',
        items: [
          {
            icon: '👩‍⚕️',
            title: 'Campus Counselor',
            description: 'Book confidential session with college counselor',
            action: 'Book Now',
            link: '#counselor',
            priority: needsProfessionalHelp
          },
          {
            icon: '📞',
            title: 'Mental Health Helpline',
            description: '24/7 support: 9152987821 (COOJ Mental Health)',
            action: 'Call Now',
            link: 'tel:9152987821',
            priority: needsProfessionalHelp
          },
          {
            icon: '💻',
            title: 'Online Therapy',
            description: 'Connect with licensed therapists',
            action: 'Explore',
            link: '#therapy'
          },
          {
            icon: '🏥',
            title: 'Nearby Clinics',
            description: 'Mental health professionals in your area',
            action: 'Find Clinics',
            link: '#clinics'
          }
        ]
      },
      hi: {
        title: 'व्यावसायिक सहायता',
        items: [
          {
            icon: '👩‍⚕️',
            title: 'कैंपस काउंसलर',
            description: 'कॉलेज काउंसलर के साथ गोपनीय सत्र बुक करें',
            action: 'अभी बुक करें',
            link: '#counselor',
            priority: needsProfessionalHelp
          },
          {
            icon: '📞',
            title: 'मानसिक स्वास्थ्य हेल्पलाइन',
            description: '24/7 सहायता: 9152987821 (COOJ Mental Health)',
            action: 'अभी कॉल करें',
            link: 'tel:9152987821',
            priority: needsProfessionalHelp
          },
          {
            icon: '💻',
            title: 'ऑनलाइन थेरेपी',
            description: 'लाइसेंस प्राप्त चिकित्सकों से जुड़ें',
            action: 'एक्सप्लोर करें',
            link: '#therapy'
          },
          {
            icon: '🏥',
            title: 'नजदीकी क्लिनिक',
            description: 'आपके क्षेत्र में मानसिक स्वास्थ्य पेशेवर',
            action: 'क्लिनिक खोजें',
            link: '#clinics'
          }
        ]
      },
      te: {
        title: 'వృత్తిపరమైన మద్దతు',
        items: [
          {
            icon: '👩‍⚕️',
            title: 'క్యాంపస్ కౌన్సెలర్',
            description: 'కాలేజ్ కౌన్సెలర్‌తో గోప్య సెషన్ బుక్ చేయండి',
            action: 'ఇప్పుడే బుక్ చేయండి',
            link: '#counselor',
            priority: needsProfessionalHelp
          },
          {
            icon: '📞',
            title: 'మానసిక ఆరోగ్య హెల్ప్‌లైన్',
            description: '24/7 మద్దతు: 9152987821 (COOJ Mental Health)',
            action: 'ఇప్పుడే కాల్ చేయండి',
            link: 'tel:9152987821',
            priority: needsProfessionalHelp
          },
          {
            icon: '💻',
            title: 'ఆన్‌లైన్ థెరపీ',
            description: 'లైసెన్స్ పొందిన చికిత్సకులతో కనెక్ట్ అవ్వండి',
            action: 'అన్వేషించండి',
            link: '#therapy'
          },
          {
            icon: '🏥',
            title: 'సమీప క్లినిక్‌లు',
            description: 'మీ ప్రాంతంలోని మానసిక ఆరోగ్య నిపుణులు',
            action: 'క్లినిక్‌లు కనుగొనండి',
            link: '#clinics'
          }
        ]
      }
    }
  };

  const categories = [
    { key: 'immediate', label: 'Immediate Help', icon: Lightbulb },
    { key: 'resources', label: 'Resources', icon: Book },
    { key: 'professional', label: 'Professional', icon: Phone }
  ];

  const currentRecommendations = recommendations[selectedCategory as keyof typeof recommendations][language || 'en'] || 
                                 recommendations[selectedCategory as keyof typeof recommendations].en;

  const cardClass = theme === 'dark' 
    ? 'bg-slate-800/30 border-slate-600 hover:bg-slate-700/40 hover:border-slate-500'
    : 'bg-white/30 border-orange-200 hover:bg-white/50 hover:border-orange-300';

  return (
    <div className={`min-h-screen relative overflow-hidden py-8 ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">
            {t('recommendations')}
          </h1>
          <p className="text-lg opacity-70">
            Personalized suggestions based on your assessment
          </p>
          
          {needsProfessionalHelp && (
            <div className="mt-4 p-4 bg-red-500/20 border border-red-400/30 rounded-xl backdrop-blur-sm">
              <p className="text-red-200 font-medium">
                🚨 Your assessment indicates you may benefit from professional support. 
                Please consider reaching out to a counselor or mental health professional.
              </p>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-white/10 rounded-2xl p-1 backdrop-blur-sm border border-white/20">
            {categories.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all ${
                  selectedCategory === key 
                    ? theme === 'dark' 
                      ? 'bg-blue-600/40 text-blue-200' 
                      : 'bg-orange-300/40 text-orange-800'
                    : 'hover:bg-white/10'
                }`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recommendations Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {currentRecommendations.items.map((item, index) => (
            <div
              key={index}
              className={`backdrop-blur-sm border rounded-2xl p-6 transition-all hover:scale-105 ${cardClass} ${
                item.priority ? 'ring-2 ring-red-400/50' : ''
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{item.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 flex items-center">
                    {item.title}
                    {item.priority && <span className="ml-2 text-red-400">⚠️</span>}
                  </h3>
                  <p className="opacity-80 mb-4">{item.description}</p>
                  <button
                    onClick={() => {
                      if (item.link.startsWith('tel:')) {
                        window.location.href = item.link;
                      } else if (item.link.startsWith('http')) {
                        window.open(item.link, '_blank');
                      }
                      // For internal links, we could navigate to specific sections
                    }}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                      item.priority 
                        ? 'bg-red-500 hover:bg-red-600 text-white' 
                        : theme === 'dark'
                          ? 'bg-blue-600/30 hover:bg-blue-600/50 text-blue-200'
                          : 'bg-orange-200/50 hover:bg-orange-300/50 text-orange-800'
                    }`}
                  >
                    <span>{item.action}</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={onComplete}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold transition-all transform hover:scale-105"
          >
            Connect with Peer Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;