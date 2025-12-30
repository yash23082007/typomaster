import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/Header';
import { useAuth } from '../contexts/AuthContext';

type RaceState = 'lobby' | 'countdown' | 'racing' | 'finished';

interface RaceOpponent {
  id: string;
  name: string;
  wpm: number;
  accuracy: number;
  progress: number;
  avatar: string;
  position: number;
}

export default function MultiplayerPage() {
  const { user } = useAuth();
  const [raceState, setRaceState] = useState<RaceState>('lobby');
  const [selectedMode, setSelectedMode] = useState<'sprint' | 'endurance' | 'friends'>('sprint');
  const [countdown, setCountdown] = useState(3);
  const [raceTime, setRaceTime] = useState(60);
  const [opponents, setOpponents] = useState<RaceOpponent[]>([
    { id: '1', name: 'SpeedDemon', wpm: 142, accuracy: 98, progress: 85, avatar: '🏎️', position: 1 },
    { id: '2', name: 'TypoKing', wpm: 138, accuracy: 97, progress: 82, avatar: '👑', position: 2 },
    { id: '3', name: user?.name || 'You', wpm: 135, accuracy: 96, progress: 80, avatar: '👤', position: 3 },
    { id: '4', name: 'FastFinger', wpm: 128, accuracy: 94, progress: 75, avatar: '⚡', position: 4 },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showResults, setShowResults] = useState(false);

  // Countdown effect
  useEffect(() => {
    if (raceState !== 'countdown') return;
    if (countdown === 0) {
      setRaceState('racing');
      return;
    }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, raceState]);

  // Race timer effect
  useEffect(() => {
    if (raceState !== 'racing') return;
    if (raceTime === 0) {
      setRaceState('finished');
      return;
    }
    const timer = setTimeout(() => setRaceTime(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [raceTime, raceState]);

  // Simulate live opponent updates
  useEffect(() => {
    if (raceState !== 'racing') return;
    const interval = setInterval(() => {
      setOpponents(prev => prev.map(opp => ({
        ...opp,
        progress: Math.min(100, opp.progress + Math.random() * 5),
        wpm: Math.round(opp.wpm + (Math.random() - 0.5) * 10),
      })));
    }, 500);
    return () => clearInterval(interval);
  }, [raceState]);

  const handleStartRace = () => {
    setCountdown(3);
    setRaceTime(60);
    setRaceState('countdown');
    setInputValue('');
  };

  const handleFinishRace = () => {
    setShowResults(true);
    setTimeout(() => setRaceState('finished'), 500);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Lobby Screen */}
      {raceState === 'lobby' && (
        <div className="min-h-[calc(100vh-80px)]">
          <div className="container mx-auto px-4 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <h1 className="text-5xl font-bold gradient-text mb-2">🎮 Multiplayer Races</h1>
              <p className="text-xl text-slate-600 dark:text-slate-400">
                Compete in real-time with typists from around the world
              </p>
            </motion.div>

            {/* Mode Selection */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {(['sprint', 'endurance', 'friends'] as const).map(mode => (
                <motion.button
                  key={mode}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedMode(mode)}
                  className={`p-8 rounded-2xl transition-all border-2 ${
                    selectedMode === mode
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-blue-400'
                  }`}
                >
                  <div className="text-4xl mb-4">
                    {mode === 'sprint' && '⚡'}
                    {mode === 'endurance' && '🔥'}
                    {mode === 'friends' && '👥'}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">
                    {mode === 'sprint' && '60-Second Sprint'}
                    {mode === 'endurance' && '5-Minute Endurance'}
                    {mode === 'friends' && 'Friends Challenge'}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {mode === 'sprint' && 'Fast-paced racing'}
                    {mode === 'endurance' && 'Sustained performance'}
                    {mode === 'friends' && 'Invite & compete'}
                  </p>
                </motion.button>
              ))}
            </div>

            {/* Active Races */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-3xl font-bold mb-6">🏁 Active Races</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { players: 23, mode: '60s Sprint', waitTime: '15s until start' },
                  { players: 18, mode: '60s Sprint', waitTime: '8s until start' },
                  { players: 31, mode: '5m Endurance', waitTime: '45s until start' },
                  { players: 12, mode: 'Friends Challenge', waitTime: 'Join your friends' },
                ].map((race, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={handleStartRace}
                    className="card p-6 cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {race.mode}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400">{race.players} players</p>
                      </div>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="text-3xl"
                      >
                        🏎️
                      </motion.div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-green-600 dark:text-green-400 font-semibold">
                        ✓ {race.waitTime}
                      </span>
                      <span className="text-sm font-mono bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded">
                        Join →
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Countdown Screen */}
      {raceState === 'countdown' && (
        <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 z-50 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <motion.div
              key={countdown}
              initial={{ scale: 2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="text-9xl font-black gradient-text mb-8"
            >
              {countdown === 0 ? '🏁 GO!' : countdown}
            </motion.div>
            <p className="text-2xl text-white mb-8">Get ready to race!</p>
            <div className="grid grid-cols-4 gap-4 max-w-2xl">
              {opponents.map(opp => (
                <div key={opp.id} className="text-white text-center">
                  <div className="text-4xl mb-2">{opp.avatar}</div>
                  <p className="text-sm font-semibold">{opp.name}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Racing Screen */}
      {raceState === 'racing' && (
        <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-120px)]">
            {/* LEFT PANEL - Controls */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1 card p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold mb-4">⚙️ Race Info</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Time Left</span>
                    <span className="font-bold text-blue-600">{raceTime}s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Mode</span>
                    <span className="font-bold">60s Sprint</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Position</span>
                    <span className="font-bold text-yellow-600">#3 / 4</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Your WPM</span>
                    <span className="font-bold text-green-600">135 WPM</span>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleFinishRace}
                className="btn btn-secondary w-full"
              >
                Finish Race
              </motion.button>
            </motion.div>

            {/* CENTER - Typing Workspace */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 card p-8 flex flex-col"
            >
              <div className="mb-6">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 font-mono">Type the following text:</p>
                <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-lg font-mono text-lg leading-relaxed min-h-24 overflow-y-auto">
                  The quick brown fox jumps over the lazy dog. Practice makes perfect. Keep typing to improve your speed and accuracy. Success in typing comes from consistent practice and dedication. Focus on accuracy first, then speed will follow naturally.
                </div>
              </div>

              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Start typing here..."
                className="input font-mono flex-1 min-h-32 resize-none mb-6"
                autoFocus
              />

              <div className="text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Progress: <span className="font-bold text-blue-600">{Math.round((inputValue.length / 200) * 100)}%</span>
                </p>
              </div>
            </motion.div>

            {/* RIGHT PANEL - Live Stats & Leaderboard */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1 card p-6 flex flex-col"
            >
              <h3 className="text-lg font-bold mb-4">🏆 Live Rankings</h3>
              <div className="flex-1 space-y-3 mb-6 overflow-y-auto">
                {opponents.map((opp, idx) => (
                  <motion.div
                    key={opp.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`p-3 rounded-lg transition-all ${
                      opp.id === '3' ? 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-500' : 'bg-slate-100 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{opp.avatar}</span>
                        <div>
                          <p className="font-semibold text-sm">{opp.name}</p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">{opp.wpm} WPM</p>
                        </div>
                      </div>
                      <span className="font-bold text-yellow-600">#{opp.position}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-300 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${opp.progress}%` }}
                        transition={{ duration: 0.3 }}
                        className={`h-full ${
                          opp.position === 1
                            ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
                            : opp.position === 2
                            ? 'bg-gradient-to-r from-slate-400 to-slate-600'
                            : 'bg-gradient-to-r from-orange-400 to-orange-600'
                        }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                <p className="text-xs text-slate-600 dark:text-slate-400 text-center">
                  Live updates every 500ms
                </p>
              </div>
            </motion.div>
          </div>

          {/* Status Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="container mx-auto mt-4 py-3 px-4 bg-slate-800 dark:bg-slate-900 rounded-lg flex items-center justify-between text-xs text-slate-400"
          >
            <span>🌐 Latency: 24ms</span>
            <span>📍 Server: US-East</span>
            <span>👥 Players: 4/4</span>
            <span>⌨️ [TAB] Focus | [ESC] Menu</span>
          </motion.div>
        </div>
      )}

      {/* Results Screen */}
      {raceState === 'finished' && (
        <div className="min-h-[calc(100vh-80px)]">
          <div className="container mx-auto px-4 py-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-12 text-center"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2 }}
                className="text-7xl mb-6"
              >
                🏁
              </motion.div>
              <h1 className="text-5xl font-bold gradient-text mb-4">Race Complete!</h1>
              <p className="text-xl text-slate-600 dark:text-slate-400">You finished in 3rd place</p>
            </motion.div>

            {/* Podium */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto"
            >
              {/* 2nd */}
              <div className="order-2 md:order-1 card p-8 text-center rounded-2xl">
                <div className="text-6xl mb-4">🥈</div>
                <div className="text-2xl font-bold mb-2">TypoKing</div>
                <div className="text-3xl gradient-text font-bold mb-4">138 WPM</div>
                <div className="text-slate-600 dark:text-slate-400 text-sm">
                  <div>97% Accuracy</div>
                  <div>+8250 XP</div>
                </div>
                <div className="mt-4 text-5xl font-bold text-slate-400">2</div>
              </div>

              {/* 1st */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="order-1 md:order-2 md:scale-110"
              >
                <div className="card p-8 text-center rounded-2xl bg-gradient-to-br from-yellow-100 dark:from-yellow-900/20 to-orange-100 dark:to-orange-900/20">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="text-7xl mb-4"
                  >
                    👑
                  </motion.div>
                  <div className="text-3xl font-bold mb-2">SpeedDemon</div>
                  <div className="text-4xl gradient-text font-bold mb-4">142 WPM</div>
                  <div className="text-slate-600 dark:text-slate-400">
                    <div className="font-semibold">98% Accuracy</div>
                    <div>+9500 XP</div>
                  </div>
                  <div className="mt-4 text-6xl font-bold text-yellow-600">1</div>
                </div>
              </motion.div>

              {/* 3rd */}
              <div className="order-3 md:order-3 card p-8 text-center rounded-2xl border-2 border-blue-500">
                <div className="text-6xl mb-4">🥉</div>
                <div className="text-2xl font-bold mb-2">You</div>
                <div className="text-3xl gradient-text font-bold mb-4">135 WPM</div>
                <div className="text-slate-600 dark:text-slate-400 text-sm">
                  <div>96% Accuracy</div>
                  <div>+7500 XP</div>
                </div>
                <div className="mt-4 text-5xl font-bold text-orange-600">3</div>
              </div>
            </motion.div>

            {/* Stats Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card p-8 mb-12"
            >
              <h2 className="text-2xl font-bold mb-6">📊 Your Performance</h2>
              <div className="grid md:grid-cols-4 gap-6">
                <StatBlock label="WPM" value="135" delta="+5" />
                <StatBlock label="Accuracy" value="96%" delta="-1%" />
                <StatBlock label="Time" value="60s" delta="Finished" />
                <StatBlock label="XP Earned" value="7,500" delta="+Level" />
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto"
            >
              <button className="btn btn-primary flex-1" onClick={() => setRaceState('lobby')}>
                🎮 New Race
              </button>
              <button className="btn btn-secondary flex-1">
                📤 Share Results
              </button>
              <button className="btn btn-secondary flex-1">
                👥 Invite Friends
              </button>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatBlock({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="card p-6 text-center"
    >
      <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">{label}</div>
      <div className="text-4xl font-bold gradient-text mb-2">{value}</div>
      <div className={`text-sm font-semibold ${delta.includes('+') ? 'text-green-600' : 'text-slate-600'}`}>
        {delta}
      </div>
    </motion.div>
  );
}
