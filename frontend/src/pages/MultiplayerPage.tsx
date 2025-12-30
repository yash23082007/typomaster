import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/Header';

interface Player {
  id: string;
  name: string;
  avatar: string;
  wpm: number;
  accuracy: number;
  position: number;
  progress: number;
  isMe: boolean;
}

interface Message {
  id: string;
  playerName: string;
  text: string;
  timestamp: number;
}

const MultiplayerPage: React.FC = () => {
  const [gameState, setGameState] = useState<'waiting' | 'starting' | 'racing' | 'finished'>('waiting');
  const [timeLeft, setTimeLeft] = useState(60);
  const [players, setPlayers] = useState<Player[]>([
    { id: '1', name: 'You', avatar: '👤', wpm: 0, accuracy: 100, position: 1, progress: 0, isMe: true },
    { id: '2', name: 'Alex P.', avatar: '🎮', wpm: 0, accuracy: 100, position: 2, progress: 0, isMe: false },
    { id: '3', name: 'Mina R.', avatar: '💻', wpm: 0, accuracy: 100, position: 3, progress: 0, isMe: false },
    { id: '4', name: 'John D.', avatar: '⚡', wpm: 0, accuracy: 100, position: 4, progress: 0, isMe: false },
  ]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [startCountdown, setStartCountdown] = useState(3);

  // Simulate game start countdown
  useEffect(() => {
    if (gameState === 'starting' && startCountdown > 0) {
      const timer = setTimeout(() => setStartCountdown(startCountdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'starting' && startCountdown === 0) {
      setGameState('racing');
      setTimeLeft(60);
    }
  }, [gameState, startCountdown]);

  // Simulate race timer
  useEffect(() => {
    if (gameState === 'racing' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'racing' && timeLeft === 0) {
      setGameState('finished');
    }
  }, [gameState, timeLeft]);

  // Simulate player progress
  useEffect(() => {
    if (gameState === 'racing') {
      const interval = setInterval(() => {
        setPlayers(prev => prev.map(player => ({
          ...player,
          progress: Math.min(100, player.progress + Math.random() * 3),
          wpm: Math.floor((player.progress / 100) * 120 + Math.random() * 20),
          accuracy: Math.max(95, 100 - Math.random() * 5)
        })));
      }, 200);
      return () => clearInterval(interval);
    }
  }, [gameState]);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setMessages([...messages, {
        id: Date.now().toString(),
        playerName: 'You',
        text: inputMessage,
        timestamp: Date.now()
      }]);
      setInputMessage('');
    }
  };

  const handleStartGame = () => {
    setGameState('starting');
    setStartCountdown(3);
  };

  const sortedPlayers = [...players].sort((a, b) => b.progress - a.progress);

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-bold gradient-text mb-2">Multiplayer Racing</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Compete in real-time with players around the world
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Race Area */}
          <div className="lg:col-span-2">
            {/* Game Status */}
            <motion.div className="card p-8 mb-6">
              {gameState === 'waiting' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <div className="text-6xl font-bold gradient-text mb-4">🏁</div>
                  <h2 className="text-2xl font-bold mb-4">Ready to Race?</h2>
                  <p className="text-slate-600 dark:text-slate-400 mb-8">
                    You are in a lobby with 3 other players. The race will start when everyone is ready.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStartGame}
                    className="btn btn-primary text-lg px-8 py-3"
                  >
                    Ready to Start! 🚀
                  </motion.button>
                </motion.div>
              )}

              {gameState === 'starting' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                    className="text-8xl font-bold gradient-text mb-4"
                  >
                    {startCountdown > 0 ? startCountdown : '🎯'}
                  </motion.div>
                  <p className="text-xl text-slate-600 dark:text-slate-400">
                    {startCountdown > 0 ? 'Starting...' : 'Go!'}
                  </p>
                </motion.div>
              )}

              {gameState === 'racing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  {/* Timer */}
                  <div className="flex items-center justify-center">
                    <motion.div
                      animate={{ scale: timeLeft <= 10 ? [1, 1.1, 1] : 1 }}
                      transition={{ repeat: timeLeft <= 10 ? Infinity : 0, duration: 0.5 }}
                      className={`text-6xl font-bold font-mono ${
                        timeLeft <= 10
                          ? 'gradient-text'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {String(timeLeft).padStart(2, '0')}s
                    </motion.div>
                  </div>

                  {/* Race Tracks */}
                  <div className="space-y-4">
                    {sortedPlayers.map((player, idx) => (
                      <motion.div
                        key={player.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-2xl">{player.avatar}</span>
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-900 dark:text-white truncate">
                                {player.name}
                                {player.isMe && <span className="text-xs text-blue-600 dark:text-blue-400 ml-2">(You)</span>}
                              </p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                {player.wpm} WPM • {player.accuracy.toFixed(1)}%
                              </p>
                            </div>
                          </div>
                          <div className="text-2xl font-bold gradient-text">#{idx + 1}</div>
                        </div>
                        <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${player.progress}%` }}
                            className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {gameState === 'finished' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="text-6xl mb-4">🏆</div>
                  <h2 className="text-3xl font-bold mb-2">Race Complete!</h2>
                  <p className="text-slate-600 dark:text-slate-400 mb-8">
                    You finished #{sortedPlayers.findIndex(p => p.isMe) + 1}
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-400">Final WPM</p>
                      <p className="text-3xl font-bold gradient-text">
                        {sortedPlayers.find(p => p.isMe)?.wpm}
                      </p>
                    </div>
                    <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-400">Accuracy</p>
                      <p className="text-3xl font-bold gradient-text">
                        {sortedPlayers.find(p => p.isMe)?.accuracy.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setGameState('waiting');
                      setPlayers(players.map(p => ({ ...p, progress: 0, wpm: 0, accuracy: 100 })));
                      setStartCountdown(3);
                    }}
                    className="btn btn-primary"
                  >
                    Race Again 🔄
                  </motion.button>
                </motion.div>
              )}
            </motion.div>

            {/* Stats */}
            {gameState === 'racing' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6"
              >
                <h3 className="text-xl font-bold mb-6">Your Stats</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Current WPM</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {players.find(p => p.isMe)?.wpm || 0}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Accuracy</p>
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                      {players.find(p => p.isMe)?.accuracy.toFixed(1)}%
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Position</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                      #{sortedPlayers.findIndex(p => p.isMe) + 1}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Chat Sidebar */}
          <div className="card p-6 h-fit sticky top-20">
            <h3 className="text-xl font-bold mb-4">Race Chat</h3>
            
            <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
              <AnimatePresence>
                {messages.length === 0 ? (
                  <div className="text-center text-slate-500 dark:text-slate-400 py-8">
                    💬 Race chat appears here
                  </div>
                ) : (
                  messages.map((msg, idx) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-sm"
                    >
                      <p className="font-semibold text-slate-900 dark:text-white">{msg.playerName}</p>
                      <p className="text-slate-600 dark:text-slate-400">{msg.text}</p>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {gameState !== 'finished' && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Say something..."
                  className="input flex-1 text-sm py-2"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  className="btn btn-primary px-4 py-2 text-sm"
                >
                  Send
                </motion.button>
              </div>
            )}

            {/* Quick Actions */}
            <div className="mt-6 space-y-2 border-t border-slate-200 dark:border-slate-700 pt-4">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">Quick Actions</p>
              <motion.button
                whileHover={{ x: 5 }}
                className="w-full btn btn-secondary text-sm text-left px-4 py-2"
              >
                👥 Invite Friends
              </motion.button>
              <motion.button
                whileHover={{ x: 5 }}
                className="w-full btn btn-secondary text-sm text-left px-4 py-2"
              >
                📊 View Leaderboard
              </motion.button>
              <motion.button
                whileHover={{ x: 5 }}
                className="w-full btn btn-secondary text-sm text-left px-4 py-2"
              >
                ⚙️ Game Settings
              </motion.button>
            </div>
          </div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid md:grid-cols-3 gap-6"
        >
          <div className="card p-6">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-xl font-bold mb-2">Real-Time Competition</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Compete against players worldwide with live WPM tracking and instant results.
            </p>
          </div>
          <div className="card p-6">
            <div className="text-4xl mb-3">🏆</div>
            <h3 className="text-xl font-bold mb-2">Ranked Seasons</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Climb the ranks each season and earn exclusive badges and rewards.
            </p>
          </div>
          <div className="card p-6">
            <div className="text-4xl mb-3">👥</div>
            <h3 className="text-xl font-bold mb-2">Friends & Guilds</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Create or join guilds, challenge friends, and compete as a team.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MultiplayerPage;
