import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Header } from '../components/Header';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold gradient-text mb-2">Welcome back, {user?.name}! 👋</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Keep the momentum going with your daily typing practice
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid md:grid-cols-4 gap-6 mb-12"
        >
          <StatCard
            icon="⚡"
            label="Personal Best"
            value="142 WPM"
            trend="+8 from last week"
            color="from-blue-500 to-blue-600"
          />
          <StatCard
            icon="🎯"
            label="Avg Accuracy"
            value="96.2%"
            trend="Excellent form"
            color="from-green-500 to-green-600"
          />
          <StatCard
            icon="🔥"
            label="Current Streak"
            value="12 days"
            trend="Keep it going!"
            color="from-orange-500 to-orange-600"
          />
          <StatCard
            icon="⭐"
            label="XP Level"
            value="Level 18"
            trend="3,250 / 5,000 XP"
            color="from-purple-500 to-purple-600"
          />
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Daily Goal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span>📅 Today's Goal</span>
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-600 dark:text-slate-400">5 minute typing test</span>
                    <span className="font-bold text-green-600">✓ Complete</span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-green-500 to-green-600"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Practice weak keys</span>
                    <span className="font-bold text-blue-600">50%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '50%' }}
                      transition={{ duration: 1, delay: 0.7 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Join multiplayer race</span>
                    <span className="font-bold">Not started</span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '0%' }}
                      className="h-full bg-gradient-to-r from-slate-400 to-slate-500"
                    />
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                className="btn btn-primary w-full mt-6"
              >
                Continue Multiplayer Race →
              </motion.button>
            </motion.div>

            {/* 30-Day Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">📊 30-Day Progress</h2>
              <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-lg">
                <svg viewBox="0 0 400 200" className="w-full h-48">
                  <path
                    d="M 10 180 Q 50 150, 90 120 T 170 80 T 250 60 T 330 40 T 390 30"
                    stroke="url(#gradient)"
                    strokeWidth="3"
                    fill="none"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  <circle cx="390" cy="30" r="5" fill="#10b981" />
                </svg>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 text-center">
                  Avg WPM: <span className="font-bold text-slate-900 dark:text-white">112 WPM</span> | Peak: 142 WPM
                </p>
              </div>
            </motion.div>

            {/* Recent Tests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">⌨️ Recent Tests</h2>
              <div className="space-y-4">
                {[
                  { date: 'Today, 2:45 PM', wpm: 142, acc: 97, mode: '60s Test' },
                  { date: 'Today, 10:30 AM', wpm: 138, acc: 96, mode: '60s Test' },
                  { date: 'Dec 28', wpm: 125, acc: 94, mode: 'Multiplayer' },
                  { date: 'Dec 27', wpm: 118, acc: 95, mode: '60s Test' },
                ].map((test, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div>
                      <p className="font-semibold">{test.mode}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{test.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-blue-600">{test.wpm} WPM</div>
                      <div className="text-sm text-green-600">{test.acc}% Accuracy</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">🏆 Achievements</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { emoji: '🎯', label: 'First Test', unlocked: true },
                  { emoji: '⚡', label: '100 WPM', unlocked: true },
                  { emoji: '🔥', label: '7-Day Streak', unlocked: true },
                  { emoji: '👑', label: '150 WPM', unlocked: false },
                  { emoji: '💎', label: 'Level 20', unlocked: false },
                  { emoji: '🌍', label: 'Global Top 100', unlocked: false },
                ].map((achievement, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className={`text-center p-4 rounded-lg transition-all ${
                      achievement.unlocked
                        ? 'bg-yellow-100 dark:bg-yellow-900/20 border-2 border-yellow-400'
                        : 'bg-slate-100 dark:bg-slate-900 opacity-50'
                    }`}
                  >
                    <div className="text-3xl mb-1">{achievement.emoji}</div>
                    <div className="text-xs font-semibold line-clamp-2">{achievement.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Leaderboard Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">🏅 Leaderboard</h2>
              <div className="space-y-3 mb-6">
                {[
                  { pos: 1, name: 'SpeedDemon', wpm: 185 },
                  { pos: 2, name: 'TypoKing', wpm: 172 },
                  { pos: 3, name: 'You', wpm: 142, highlight: true },
                  { pos: 24, name: 'You', wpm: 142, highlight: true },
                ].map((entry, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      entry.highlight
                        ? 'bg-blue-100 dark:bg-blue-900/20 border-2 border-blue-500'
                        : 'bg-slate-100 dark:bg-slate-900'
                    }`}
                  >
                    <span className="font-bold w-8 text-center">
                      {entry.pos === 24 ? '#24' : `#${entry.pos}`}
                    </span>
                    <span className="flex-1 font-semibold">{entry.name}</span>
                    <span className="text-blue-600 font-bold">{entry.wpm} WPM</span>
                  </div>
                ))}
              </div>
              <Link to="/leaderboard" className="btn btn-secondary w-full block text-center">
                View Full Leaderboard
              </Link>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-3"
            >
              <Link to="/typing-test" className="btn btn-primary w-full block text-center">
                ⚡ Quick Test
              </Link>
              <Link to="/multiplayer" className="btn btn-secondary w-full block text-center">
                🎮 Multiplayer
              </Link>
              <Link to="/settings" className="btn btn-secondary w-full block text-center">
                ⚙️ Settings
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  trend,
  color
}: {
  icon: string;
  label: string;
  value: string | number;
  trend: string;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, translateY: -5 }}
      className={`bg-gradient-to-br ${color} text-white p-6 rounded-2xl shadow-lg`}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-sm font-medium opacity-90">{label}</div>
      <div className="text-3xl font-bold my-2">{value}</div>
      <div className="text-xs opacity-75">{trend}</div>
    </motion.div>
  );
}
