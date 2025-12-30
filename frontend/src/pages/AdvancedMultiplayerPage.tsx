import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Plus, LogIn, Lock, Zap, Users, Play } from 'lucide-react';
import AdvancedAppShell from '../layouts/AdvancedAppShell';
import TeamLobby from '../components/advanced/multiplayer/TeamLobby';
import TypeCompetitionArena from '../components/advanced/multiplayer/TypeCompetitionArena';

type GameState = 'team-select' | 'lobby' | 'countdown' | 'racing' | 'results';

interface Player {
  id: string;
  username: string;
  avatar: string;
  level: number;
  wpm: number;
  ready: boolean;
  isHost: boolean;
  connected: boolean;
}

interface Team {
  code: string;
  hostId: string;
  players: Player[];
  isLocked: boolean;
  createdAt: Date;
}

const AdvancedMultiplayerPage: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('team-select');
  const [currentTeam, setCurrentTeam] = useState<Team | null>(null);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  // Mock user (in real app, from auth context)
  const currentUser: Player = {
    id: 'user-123',
    username: 'SpeedTyper',
    avatar: '👤',
    level: 14,
    wpm: 0,
    ready: false,
    isHost: false,
    connected: true,
  };

  const generateTeamCode = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleCreateTeam = () => {
    const newTeam: Team = {
      code: generateTeamCode(),
      hostId: currentUser.id,
      players: [{ ...currentUser, isHost: true }],
      isLocked: false,
      createdAt: new Date(),
    };
    setCurrentTeam(newTeam);
    setGameState('lobby');
  };

  const handleJoinTeam = () => {
    if (joinCode.trim()) {
      const newTeam: Team = {
        code: joinCode.toUpperCase(),
        hostId: 'other-user',
        players: [
          { ...currentUser, isHost: false },
          {
            id: 'user-456',
            username: 'ProTypist',
            avatar: '👥',
            level: 18,
            wpm: 0,
            ready: false,
            isHost: true,
            connected: true,
          },
        ],
        isLocked: false,
        createdAt: new Date(),
      };
      setCurrentTeam(newTeam);
      setGameState('lobby');
      setShowJoinModal(false);
    }
  };

  const handleCopyCode = () => {
    if (currentTeam) {
      navigator.clipboard.writeText(currentTeam.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  if (!currentTeam) {
    // TEAM SELECT SCREEN
    return (
      <AdvancedAppShell currentPage="Multiplayer">
        <motion.div className="h-full flex items-center justify-center p-8">
          <motion.div
            className="w-full max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* HEADER */}
            <motion.div className="text-center mb-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Team Competition
              </h1>
              <p className="text-slate-400 text-lg">Challenge others in real-time multiplayer typing races</p>
            </motion.div>

            {/* ACTION CARDS */}
            <div className="grid grid-cols-2 gap-6 max-w-2xl">
              {/* CREATE TEAM */}
              <motion.button
                onClick={handleCreateTeam}
                className="group relative overflow-hidden rounded-xl p-8 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 hover:border-indigo-500/50 transition-all"
                whileHover={{ scale: 1.02, borderColor: 'rgb(99, 102, 241)' }}
                whileTap={{ scale: 0.98 }}
              >
                {/* GLOW */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all"
                  initial={false}
                />

                <motion.div className="relative flex flex-col items-center gap-4">
                  <Plus size={32} className="text-indigo-400" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 mb-2">Create Team</h3>
                    <p className="text-sm text-slate-400">Start a new multiplayer race</p>
                  </div>
                </motion.div>
              </motion.button>

              {/* JOIN TEAM */}
              <motion.button
                onClick={() => setShowJoinModal(true)}
                className="group relative overflow-hidden rounded-xl p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 hover:border-purple-500/50 transition-all"
                whileHover={{ scale: 1.02, borderColor: 'rgb(168, 85, 247)' }}
                whileTap={{ scale: 0.98 }}
              >
                {/* GLOW */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/5 group-hover:to-pink-500/5 transition-all"
                  initial={false}
                />

                <motion.div className="relative flex flex-col items-center gap-4">
                  <LogIn size={32} className="text-purple-400" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 mb-2">Join Team</h3>
                    <p className="text-sm text-slate-400">Enter a team code to compete</p>
                  </div>
                </motion.div>
              </motion.button>
            </div>

            {/* INFO TEXT */}
            <motion.div
              className="mt-12 p-6 bg-slate-800/20 border border-slate-700/30 rounded-lg text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-slate-400 text-sm">
                <span className="text-indigo-300 font-semibold">Pro Tip:</span> Team codes are 6-character alphanumeric codes that let you quickly join your friends' races
              </p>
            </motion.div>
          </motion.div>

          {/* JOIN TEAM MODAL */}
          <AnimatePresence>
            {showJoinModal && (
              <motion.div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowJoinModal(false)}
              >
                <motion.div
                  className="w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-700 rounded-xl p-8 shadow-2xl"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <h2 className="text-2xl font-bold text-slate-100 mb-6">Enter Team Code</h2>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="e.g., ABC123"
                      value={joinCode}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      maxLength={6}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 text-center text-2xl font-mono tracking-widest focus:outline-none focus:border-indigo-500 transition-colors"
                      onKeyPress={(e) => e.key === 'Enter' && handleJoinTeam()}
                      autoFocus
                    />

                    <button
                      onClick={handleJoinTeam}
                      className="w-full px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all active:scale-95"
                    >
                      Join Team
                    </button>

                    <button
                      onClick={() => setShowJoinModal(false)}
                      className="w-full px-4 py-3 bg-slate-800 text-slate-300 rounded-lg font-semibold hover:bg-slate-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AdvancedAppShell>
    );
  }

  // LOBBY OR RACING
  if (gameState === 'lobby') {
    return (
      <AdvancedAppShell currentPage="Multiplayer">
        <TeamLobby
          team={currentTeam}
          currentUser={currentUser}
          onTeamCodeCopy={handleCopyCode}
          onCodeCopied={copiedCode}
          onStartRace={() => setGameState('countdown')}
          onLeaveTeam={() => {
            setCurrentTeam(null);
            setGameState('team-select');
          }}
        />
      </AdvancedAppShell>
    );
  }

  // RACING OR RESULTS
  if (gameState === 'countdown' || gameState === 'racing') {
    return (
      <AdvancedAppShell currentPage="Multiplayer">
        <TypeCompetitionArena
          team={currentTeam}
          currentUser={currentUser}
          onRaceComplete={() => setGameState('results')}
          initialState={{
            status: (gameState as 'countdown' | 'racing' | 'finished'),
            timeLeft: gameState === 'countdown' ? 3 : 60,
            currentPosition: 0,
            accuracy: 100
          }}
        />
      </AdvancedAppShell>
    );
  }

  return null;
};

export default AdvancedMultiplayerPage;
