import React, { useState } from 'react';
import { BarChart3, Calendar, Heart, Users, Settings, LogOut, TrendingUp, Award } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import TricolorBg from './TricolorBg';

interface DashboardProps {
  userProfile: any;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userProfile, onLogout }) => {
  const { themeClasses, theme } = useTheme();
  const { language, t } = useLanguage();
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for demonstration
  const mockData = {
    wellnessScore: 7,
    weeklyProgress: [6, 6.5, 7, 6.8, 7.2, 7.5, 7],
    streakDays: 12,
    completedActivities: 28,
    peerConnections: 3,
    rewardTokens: 245
  };

  const activities = {
    en: [
      { name: 'Morning Meditation', completed: true, time: '7:00 AM' },
      { name: 'Breathing Exercise', completed: true, time: '2:30 PM' },
      { name: 'Gratitude Journal', completed: false, time: 'Pending' },
      { name: 'Evening Reflection', completed: false, time: 'Pending' }
    ],
    hi: [
      { name: 'प्रातःकालीन ध्यान', completed: true, time: '7:00 AM' },
      { name: 'श्वास अभ्यास', completed: true, time: '2:30 PM' },
      { name: 'कृतज्ञता डायरी', completed: false, time: 'लंबित' },
      { name: 'शाम का चिंतन', completed: false, time: 'लंबित' }
    ],
    te: [
      { name: 'ఉదయ ధ్యానం', completed: true, time: '7:00 AM' },
      { name: 'శ్వాస వ్యాయామం', completed: true, time: '2:30 PM' },
      { name: 'కృతజ్ఞత డైరీ', completed: false, time: 'పెండింగ్' },
      { name: 'సాయం ఆలోచన', completed: false, time: 'పెండింగ్' }
    ]
  };

  const currentActivities = activities[language || 'en'] || activities.en;

  const cardClass = theme === 'dark' 
    ? 'bg-slate-800/30 border-slate-600'
    : 'bg-white/30 border-orange-200';

  const StatCard = ({ icon: Icon, title, value, subtitle, color = 'blue' }: any) => (
    <div className={`backdrop-blur-sm border rounded-2xl p-6 ${cardClass}`}>
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-xl ${
          color === 'green' 
            ? 'bg-green-500/20 text-green-400'
            : color === 'pink'
              ? 'bg-pink-500/20 text-pink-400'
              : color === 'orange'
                ? 'bg-orange-500/20 text-orange-400'
                : 'bg-blue-500/20 text-blue-400'
        }`}>
          <Icon size={24} />
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-sm opacity-70">{title}</p>
          {subtitle && <p className="text-xs opacity-50">{subtitle}</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen relative overflow-hidden ${themeClasses}`}>
      <TricolorBg />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="p-6 backdrop-blur-sm bg-white/10 border-b border-white/20">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">
                Welcome back, {userProfile?.fullName || user?.name || 'Student'}! 🌟
              </h1>
              <p className="opacity-70">
                {new Date().toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition-all"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={Heart}
              title="Current Wellness Score"
              value={`${mockData.wellnessScore}/10`}
              subtitle="↗️ +0.5 this week"
              color="pink"
            />
            <StatCard
              icon={TrendingUp}
              title="Day Streak"
              value={mockData.streakDays}
              subtitle="Days active"
              color="green"
            />
            <StatCard
              icon={Users}
              title="Peer Connections"
              value={mockData.peerConnections}
              subtitle="Support network"
              color="blue"
            />
            <StatCard
              icon={Award}
              title="Reward Tokens"
              value={mockData.rewardTokens}
              subtitle="Earned this month"
              color="orange"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Progress Chart */}
              <div className={`backdrop-blur-sm border rounded-3xl p-6 ${cardClass}`}>
                <h3 className="text-xl font-semibold mb-4">Weekly Progress</h3>
                <div className="h-40 flex items-end justify-between space-x-2">
                  {mockData.weeklyProgress.map((score, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div
                        className="bg-gradient-to-t from-orange-500 to-pink-500 rounded-t w-full transition-all"
                        style={{ height: `${(score / 10) * 100}%` }}
                      />
                      <span className="text-xs mt-2 opacity-70">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                      </span>
                      <span className="text-xs opacity-50">{score}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daily Activities */}
              <div className={`backdrop-blur-sm border rounded-3xl p-6 ${cardClass}`}>
                <h3 className="text-xl font-semibold mb-4">Today's Activities</h3>
                <div className="space-y-3">
                  {currentActivities.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/10"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${
                          activity.completed 
                            ? 'bg-green-400' 
                            : 'border-2 border-current opacity-50'
                        }`} />
                        <span className={activity.completed ? '' : 'opacity-70'}>
                          {activity.name}
                        </span>
                      </div>
                      <span className="text-sm opacity-60">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className={`backdrop-blur-sm border rounded-3xl p-6 ${cardClass}`}>
                <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full p-3 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 transition-all flex items-center space-x-3">
                    <Heart size={18} />
                    <span>Quick Mood Check</span>
                  </button>
                  <button className="w-full p-3 rounded-xl bg-green-500/20 hover:bg-green-500/30 text-green-300 transition-all flex items-center space-x-3">
                    <Users size={18} />
                    <span>Connect with Peer</span>
                  </button>
                  <button className="w-full p-3 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 transition-all flex items-center space-x-3">
                    <BarChart3 size={18} />
                    <span>View Full Report</span>
                  </button>
                </div>
              </div>

              {/* Achievements */}
              <div className={`backdrop-blur-sm border rounded-3xl p-6 ${cardClass}`}>
                <h3 className="text-xl font-semibold mb-4">Recent Achievements</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">🏆</div>
                    <div>
                      <p className="font-medium">Week Warrior</p>
                      <p className="text-sm opacity-60">7-day streak completed</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">🌟</div>
                    <div>
                      <p className="font-medium">Mindful Moment</p>
                      <p className="text-sm opacity-60">25 meditation sessions</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">🤝</div>
                    <div>
                      <p className="font-medium">Peer Helper</p>
                      <p className="text-sm opacity-60">Supported 3 students</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Support */}
              <div className="p-6 rounded-3xl bg-red-500/20 border border-red-400/30">
                <h3 className="text-lg font-semibold text-red-300 mb-2">Need Immediate Help?</h3>
                <p className="text-sm text-red-200 mb-4">24/7 support available</p>
                <button className="w-full p-3 rounded-xl bg-red-500 hover:bg-red-600 text-white transition-all">
                  Contact Crisis Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;