import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { TrendingUp, Zap, Target, Award, BookOpen, Trophy, Settings, User } from 'lucide-react';

export default function DashboardPageEnhanced() {
  const { user } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  // Stats data
  const stats = [
    { icon: Zap, label: 'Personal Best', value: '142 WPM', trend: '+8 from last week', color: 'blue' },
    { icon: Target, label: 'Avg Accuracy', value: '96.2%', trend: 'Excellent form', color: 'green' },
    { icon: Trophy, label: 'Current Streak', value: '12 days', trend: 'Keep it going!', color: 'purple' },
    { icon: Award, label: 'Level', value: '15', trend: '5,340 / 10,000 XP', color: 'yellow' },
  ];

  const recentTests = [
    { date: 'Today, 2:30 PM', wpm: 138, accuracy: 97.2, duration: '60s' },
    { date: 'Yesterday, 3:15 PM', wpm: 145, accuracy: 96.8, duration: '60s' },
    { date: '2 days ago, 6:45 PM', wpm: 141, accuracy: 97.1, duration: '60s' },
    { date: '3 days ago, 1:20 PM', wpm: 139, accuracy: 96.5, duration: '60s' },
  ];

  const achievements = [
    { icon: '🔥', title: 'On Fire', description: '7-day streak' },
    { icon: '⚡', title: 'Speed Demon', description: '100+ WPM' },
    { icon: '🎯', title: 'Accuracy King', description: '98%+ accuracy' },
    { icon: '🏆', title: 'Top Racer', description: 'Won 5 multiplayer' },
  ];

  return (
    <motion.div
      className="p-8 space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* HEADER */}
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-bold text-slate-100 mb-2">
          Welcome back, <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">{user?.name || 'Typist'}</span>! 👋
        </h1>
        <p className="text-slate-400">Keep the momentum going with your daily typing practice</p>
      </motion.div>

      {/* QUICK STATS GRID */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4 hover:border-slate-600 transition-all group"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start justify-between mb-2">
                <span className={`text-xl`}></span>
                <Icon size={20} className={`text-${stat.color}-400`} />
              </div>
              <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-2">{stat.trend}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* TWO COLUMN LAYOUT */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN - CHART */}
        <div className="lg:col-span-2">
          <motion.div
            className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-6"
            whileHover={{ borderColor: 'rgb(59, 130, 246)' }}
          >
            <h2 className="text-lg font-bold text-slate-100 mb-6">WPM Progress (Last 7 Days)</h2>
            
            {/* SIMPLE CHART */}
            <svg viewBox="0 0 500 200" className="w-full h-48">
              <defs>
                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Grid */}
              {[50, 100, 150].map((val) => (
                <line key={val} x1="0" y1={200 - val} x2="500" y2={200 - val} stroke="rgb(71, 85, 105)" strokeWidth="1" opacity="0.2" />
              ))}

              {/* Line */}
              <polyline
                points="25,140 75,110 125,95 175,125 225,90 275,80 325,120 375,100 425,70 475,85"
                fill="none"
                stroke="rgb(59, 130, 246)"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />

              {/* Area under line */}
              <polygon
                points="25,140 75,110 125,95 175,125 225,90 275,80 325,120 375,100 425,70 475,85 475,200 25,200"
                fill="url(#chartGradient)"
              />

              {/* X-axis labels */}
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                <text key={day} x={25 + idx * 50} y="195" fontSize="12" textAnchor="middle" fill="rgb(148, 163, 184)">
                  {day}
                </text>
              ))}
            </svg>

            <div className="flex gap-6 mt-6 text-sm">
              <div>
                <p className="text-slate-500">Avg WPM</p>
                <p className="text-lg font-bold text-blue-400">134 WPM</p>
              </div>
              <div>
                <p className="text-slate-500">Peak WPM</p>
                <p className="text-lg font-bold text-green-400">148 WPM</p>
              </div>
              <div>
                <p className="text-slate-500">Consistency</p>
                <p className="text-lg font-bold text-purple-400">92%</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN - QUICK ACTIONS */}
        <div className="space-y-6">
          {/* QUICK START */}
          <motion.div
            className="bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-lg p-6"
            whileHover={{ borderColor: 'rgb(59, 130, 246)', scale: 1.02 }}
          >
            <h3 className="text-lg font-bold text-slate-100 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Link to="/typing-test">
                <button className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                  <Zap size={16} /> New Test
                </button>
              </Link>
              <Link to="/practice">
                <button className="w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-100 rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                  <BookOpen size={16} /> Practice
                </button>
              </Link>
            </div>
          </motion.div>

          {/* ACHIEVEMENTS */}
          <motion.div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-6">
            <h3 className="text-lg font-bold text-slate-100 mb-4">Achievements</h3>
            <div className="space-y-3">
              {achievements.map((ach, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-slate-700/20 rounded-lg hover:bg-slate-700/30 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-xl">{ach.icon}</span>
                  <div>
                    <p className="font-medium text-slate-200">{ach.title}</p>
                    <p className="text-xs text-slate-400">{ach.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* RECENT TESTS */}
      <motion.div
        variants={itemVariants}
        className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-100">Recent Tests</h2>
          <Link to="/dashboard" className="text-sm text-blue-400 hover:text-blue-300">
            View History →
          </Link>
        </div>

        <div className="space-y-3">
          {recentTests.map((test, idx) => (
            <motion.div
              key={idx}
              className="flex items-center justify-between p-4 bg-slate-700/20 rounded-lg hover:bg-slate-700/30 transition-colors"
              whileHover={{ x: 5 }}
            >
              <div>
                <p className="font-medium text-slate-200">{test.date}</p>
                <p className="text-sm text-slate-400">{test.duration} test</p>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-400">{test.wpm} WPM</p>
                  <p className="text-sm text-slate-400">{test.accuracy}% accuracy</p>
                </div>
                <motion.button
                  className="px-3 py-1 bg-slate-600 hover:bg-slate-500 text-slate-200 rounded text-sm transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
