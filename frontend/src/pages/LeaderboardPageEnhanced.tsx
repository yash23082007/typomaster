import { useState } from 'react';
import { motion } from 'framer-motion';
import { Header } from '../components/Header';

export default function LeaderboardPage() {
  const [view, setView] = useState<'global' | 'friends'>('global');
  const [timeframe, setTimeframe] = useState<'today' | 'week' | 'month' | 'all'>('week');

  const globalLeaders = [
    { pos: 1, name: 'SpeedDemon', wpm: 185, acc: 98, tests: 342, level: 25 },
    { pos: 2, name: 'TypoKing', wpm: 172, acc: 97, tests: 298, level: 23 },
    { pos: 3, name: 'FastFinger', wpm: 168, acc: 96, tests: 267, level: 22 },
    { pos: 4, name: 'KeyMaster', wpm: 165, acc: 95, tests: 245, level: 21 },
    { pos: 5, name: 'You', wpm: 142, acc: 96, tests: 87, level: 18, highlight: true },
    { pos: 24, name: 'You', wpm: 142, acc: 96, tests: 87, level: 18, highlight: true },
  ];

  const friendsLeaders = [
    { pos: 1, name: 'Sarah', wpm: 128, acc: 94, tests: 45, level: 15 },
    { pos: 2, name: 'You', wpm: 142, acc: 96, tests: 87, level: 18, highlight: true },
    { pos: 3, name: 'John', wpm: 105, acc: 92, tests: 32, level: 12 },
    { pos: 4, name: 'Mike', wpm: 95, acc: 91, tests: 28, level: 11 },
  ];

  const leaders = view === 'global' ? globalLeaders : friendsLeaders;

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold gradient-text mb-2">Leaderboards</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            See how you rank against other typists worldwide
          </p>
        </motion.div>

        {/* View Selector */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => setView('global')}
            className={`p-4 rounded-xl font-bold transition-all ${
              view === 'global'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
            }`}
          >
            🌍 Global Rankings
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => setView('friends')}
            className={`p-4 rounded-xl font-bold transition-all ${
              view === 'friends'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
            }`}
          >
            👥 Friends Leaderboard
          </motion.button>
        </div>

        {/* Timeframe Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['today', 'week', 'month', 'all'] as const).map(tf => (
            <motion.button
              key={tf}
              whileHover={{ scale: 1.05 }}
              onClick={() => setTimeframe(tf)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                timeframe === tf
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-300'
              }`}
            >
              {tf === 'today' && '📅 Today'}
              {tf === 'week' && '📅 This Week'}
              {tf === 'month' && '📅 This Month'}
              {tf === 'all' && '🏆 All Time'}
            </motion.button>
          ))}
        </div>

        {/* Top 3 Podium */}
        {view === 'global' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            {/* 2nd Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="order-2 md:order-1"
            >
              <div className="card p-8 text-center rounded-2xl relative">
                <div className="text-6xl mb-4">🥈</div>
                <div className="text-2xl font-bold mb-2">TypoKing</div>
                <div className="text-3xl gradient-text font-bold mb-4">172 WPM</div>
                <div className="text-slate-600 dark:text-slate-400">
                  <div>97% Accuracy</div>
                  <div>298 Tests</div>
                </div>
                <div className="mt-4 text-5xl font-bold text-yellow-600">2</div>
              </div>
            </motion.div>

            {/* 1st Place */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="order-1 md:order-2 md:scale-110"
            >
              <div className="card p-8 text-center rounded-2xl bg-gradient-to-br from-yellow-100 dark:from-yellow-900/20 to-orange-100 dark:to-orange-900/20 relative">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="text-7xl mb-4"
                >
                  👑
                </motion.div>
                <div className="text-3xl font-bold mb-2">SpeedDemon</div>
                <div className="text-4xl gradient-text font-bold mb-4">185 WPM</div>
                <div className="text-slate-600 dark:text-slate-400">
                  <div className="font-semibold">98% Accuracy</div>
                  <div>342 Tests</div>
                </div>
                <div className="mt-4 text-6xl font-bold text-yellow-600">1</div>
              </div>
            </motion.div>

            {/* 3rd Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="order-3 md:order-3"
            >
              <div className="card p-8 text-center rounded-2xl">
                <div className="text-6xl mb-4">🥉</div>
                <div className="text-2xl font-bold mb-2">FastFinger</div>
                <div className="text-3xl gradient-text font-bold mb-4">168 WPM</div>
                <div className="text-slate-600 dark:text-slate-400">
                  <div>96% Accuracy</div>
                  <div>267 Tests</div>
                </div>
                <div className="mt-4 text-5xl font-bold text-yellow-600">3</div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Full Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="px-6 py-4 text-left font-bold text-slate-600 dark:text-slate-400">#</th>
                  <th className="px-6 py-4 text-left font-bold text-slate-600 dark:text-slate-400">Player</th>
                  <th className="px-6 py-4 text-left font-bold text-slate-600 dark:text-slate-400">WPM</th>
                  <th className="px-6 py-4 text-left font-bold text-slate-600 dark:text-slate-400">Accuracy</th>
                  <th className="px-6 py-4 text-left font-bold text-slate-600 dark:text-slate-400">Tests</th>
                  <th className="px-6 py-4 text-left font-bold text-slate-600 dark:text-slate-400">Level</th>
                </tr>
              </thead>
              <tbody>
                {leaders.map((leader, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ backgroundColor: leader.highlight ? undefined : 'rgba(100, 116, 139, 0.1)' }}
                    className={`border-b border-slate-200 dark:border-slate-700 transition-all ${
                      leader.highlight
                        ? 'bg-blue-100 dark:bg-blue-900/20'
                        : ''
                    }`}
                  >
                    <td className="px-6 py-4 font-bold text-lg">
                      {leader.pos === 1 && '🥇'}
                      {leader.pos === 2 && '🥈'}
                      {leader.pos === 3 && '🥉'}
                      {leader.pos > 3 && `#${leader.pos}`}
                    </td>
                    <td className="px-6 py-4 font-semibold">
                      {leader.highlight ? '👤 ' : ''}{leader.name}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-blue-600 dark:text-blue-400">{leader.wpm} WPM</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-green-600 dark:text-green-400 font-semibold">{leader.acc}%</span>
                    </td>
                    <td className="px-6 py-4">{leader.tests}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 font-semibold">
                        Lvl {leader.level}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Your Stats Card */}
        {view === 'global' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card p-8 mt-12 bg-blue-50 dark:bg-blue-900/10 border-2 border-blue-500"
          >
            <h3 className="text-2xl font-bold mb-6">Your Statistics</h3>
            <div className="grid md:grid-cols-5 gap-6">
              <StatItem label="Rank" value="#24 Globally" icon="🏅" />
              <StatItem label="Personal Best" value="142 WPM" icon="⚡" />
              <StatItem label="Average" value="112 WPM" icon="📊" />
              <StatItem label="Tests" value="87" icon="⌨️" />
              <StatItem label="XP Progress" value="Level 18" icon="⭐" />
            </div>
            <div className="mt-8">
              <p className="text-slate-600 dark:text-slate-400 mb-3">Next rank milestone:</p>
              <div className="w-full h-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '45%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">45% toward Top 20</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function StatItem({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="text-center p-4 rounded-lg bg-white dark:bg-slate-800"
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-sm text-slate-600 dark:text-slate-400">{label}</div>
      <div className="font-bold text-lg mt-1">{value}</div>
    </motion.div>
  );
}
