import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flag, Trophy, Volume2, VolumeX } from 'lucide-react';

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

interface RaceState {
  status: 'countdown' | 'racing' | 'finished';
  timeLeft: number;
  currentPosition: number;
  accuracy: number;
}

interface TypeCompetitionArenaProps {
  team: Team;
  currentUser: Player;
  onRaceComplete: (results: any) => void;
  initialState: RaceState;
}

const sample = `The quick brown fox jumps over the lazy dog. This is a typing test that measures your speed and accuracy. Focus on maintaining a consistent rhythm while minimizing errors. Remember, accuracy is more important than raw speed. Take a deep breath and type naturally without forcing yourself.`;

const TypeCompetitionArena: React.FC<TypeCompetitionArenaProps> = ({
  team,
  currentUser,
  onRaceComplete,
  initialState,
}) => {
  const [raceState, setRaceState] = useState<RaceState>(initialState);
  const [typedText, setTypedText] = useState('');
  const [countdown, setCountdown] = useState(3);
  const [isMuted, setIsMuted] = useState(false);
  const [playerWpms, setPlayerWpms] = useState<Record<string, number>>({});

  // COUNTDOWN TIMER
  useEffect(() => {
    if (countdown > 0 && raceState.status === 'countdown') {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && raceState.status === 'countdown') {
      setRaceState((prev) => ({ ...prev, status: 'racing', timeLeft: 60 }));
    }
  }, [countdown, raceState.status]);

  // RACE TIMER
  useEffect(() => {
    if (raceState.status === 'racing' && raceState.timeLeft > 0) {
      const timer = setTimeout(() => {
        setRaceState((prev) => ({
          ...prev,
          timeLeft: prev.timeLeft - 1,
          currentPosition: (typedText.length / sample.length) * 100,
        }));
      }, 1000);
      return () => clearTimeout(timer);
    } else if (raceState.timeLeft === 0 && raceState.status === 'racing') {
      // Race finished
      const wpm = Math.round((typedText.length / 5) / 1); // 1 minute
      const accuracy = Math.round(
        ((typedText.length - (typedText.match(/./g)?.filter((c, i) => c !== sample[i]).length || 0)) /
          typedText.length) *
          100
      );

      const results = {
        place: 1,
        wpm,
        accuracy,
        totalChars: typedText.length,
        timestamp: new Date(),
      };

      setRaceState((prev) => ({ ...prev, status: 'finished' }));
      setTimeout(() => onRaceComplete(results), 2000);
    }
  }, [raceState.timeLeft, raceState.status, typedText]);

  // UPDATE WPM SIMULATION
  useEffect(() => {
    if (raceState.status === 'racing') {
      setPlayerWpms((prev) => ({
        ...prev,
        [currentUser.id]: Math.round((typedText.length / 5) / ((60 - raceState.timeLeft) / 60 || 1)),
      }));

      // Simulate opponent WPMs
      team.players.forEach((player) => {
        if (player.id !== currentUser.id) {
          setPlayerWpms((prev) => ({
            ...prev,
            [player.id]: Math.floor(Math.random() * 80) + 40,
          }));
        }
      });
    }
  }, [typedText, raceState.status, raceState.timeLeft, currentUser.id, team.players]);

  const handleTyping = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (raceState.status === 'racing') {
      setTypedText(e.target.value);
    }
  };

  const currentWpm = playerWpms[currentUser.id] || 0;
  const accuracy = typedText.length
    ? Math.round(
        ((typedText.length - (typedText.match(/./g)?.filter((c, i) => c !== sample[i]).length || 0)) /
          typedText.length) *
          100
      )
    : 0;

  const leaderboard = team.players
    .map((p) => ({
      ...p,
      wpm: playerWpms[p.id] || 0,
      position: (typedText.length / sample.length) * 100,
    }))
    .sort((a, b) => b.wpm - a.wpm);

  // COUNTDOWN SCREEN
  if (raceState.status === 'countdown') {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <motion.div className="text-center">
          <p className="text-slate-400 text-sm uppercase tracking-widest mb-8">Get Ready</p>
          <motion.div
            className="w-40 h-40 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-12"
            animate={{ scale: [0.8, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <motion.p
              className="text-7xl font-bold text-white"
              key={countdown}
              animate={{ scale: [0, 1], opacity: [0, 1] }}
              exit={{ scale: [1, 0], opacity: [1, 0] }}
            >
              {countdown || 'GO!'}
            </motion.p>
          </motion.div>
          <p className="text-slate-400 text-lg">Racing against {team.players.length - 1} opponents</p>
        </motion.div>
      </div>
    );
  }

  // RACING SCREEN
  if (raceState.status === 'racing' || raceState.status === 'finished') {
    return (
      <div className="h-full flex flex-col p-8">
        {/* HEADER - TIMER & STATS */}
        <motion.div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Time</p>
              <p
                className={`text-4xl font-bold font-mono ${
                  raceState.timeLeft < 10 ? 'text-red-400' : 'text-indigo-300'
                }`}
              >
                {raceState.timeLeft}s
              </p>
            </div>
            <motion.div className="text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">WPM</p>
              <motion.p
                className="text-4xl font-bold text-green-400 font-mono"
                key={currentWpm}
                animate={{ scale: [1, 1.1, 1] }}
              >
                {currentWpm}
              </motion.p>
            </motion.div>
            <div className="text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Accuracy</p>
              <p className={`text-4xl font-bold font-mono ${accuracy > 95 ? 'text-green-400' : 'text-yellow-400'}`}>
                {accuracy}%
              </p>
            </div>
          </div>

          {/* MUTE BUTTON */}
          <button onClick={() => setIsMuted(!isMuted)} className="p-2 hover:bg-slate-800 rounded-lg transition-all">
            {isMuted ? (
              <VolumeX className="text-slate-400" size={24} />
            ) : (
              <Volume2 className="text-indigo-400" size={24} />
            )}
          </button>
        </motion.div>

        {/* PROGRESS BAR */}
        <motion.div className="mb-8 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-slate-400">Your Progress</p>
            <p className="text-xs text-slate-400">{Math.round(raceState.currentPosition)}%</p>
          </div>
          <motion.div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${raceState.currentPosition}%` }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-3 gap-8 flex-1">
          {/* LEFT: TYPING INPUT */}
          <motion.div
            className="col-span-2 flex flex-col gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* SAMPLE TEXT */}
            <div className="flex-1 p-6 rounded-xl bg-slate-800/40 border border-slate-700/50 overflow-y-auto">
              <p className="text-lg leading-relaxed text-slate-400 select-none">
                {sample.split('').map((char, idx) => (
                  <span
                    key={idx}
                    className={`${
                      idx < typedText.length
                        ? typedText[idx] === char
                          ? 'text-green-400 bg-green-500/10'
                          : 'text-red-400 bg-red-500/10'
                        : idx === typedText.length
                          ? 'bg-indigo-500/30 text-indigo-200'
                          : 'text-slate-500'
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </p>
            </div>

            {/* INPUT TEXTAREA */}
            <motion.textarea
              value={typedText}
              onChange={handleTyping}
              disabled={raceState.status === 'finished'}
              className="flex-1 p-4 rounded-xl bg-slate-800/50 border border-indigo-500/30 text-indigo-200 font-mono text-lg placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-all resize-none"
              placeholder={raceState.status === 'racing' ? 'Start typing...' : 'Race finished'}
              autoFocus
              whileFocus={{ borderColor: 'rgb(99, 102, 241)' }}
            />
          </motion.div>

          {/* RIGHT: LEADERBOARD */}
          <motion.div
            className="col-span-1 flex flex-col gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="text-xs text-slate-500 uppercase tracking-wider">Live Leaderboard</p>
            <div className="flex-1 space-y-3 overflow-y-auto">
              <AnimatePresence>
                {leaderboard.map((player, rank) => (
                  <motion.div
                    key={player.id}
                    className={`p-4 rounded-lg border transition-all ${
                      player.id === currentUser.id
                        ? 'bg-indigo-500/15 border-indigo-500/40'
                        : 'bg-slate-800/30 border-slate-700/40'
                    }`}
                    layout
                    animate={{ x: 0 }}
                    initial={{ x: 10, opacity: 0 }}
                    exit={{ x: -10, opacity: 0 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <motion.span className="w-6 h-6 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
                          {rank + 1}
                        </motion.span>
                        <span className="text-sm font-semibold text-slate-200 truncate">{player.username}</span>
                      </div>
                      <motion.span
                        className="text-sm font-bold text-green-400 font-mono"
                        key={player.wpm}
                        animate={{ scale: [1, 1.1, 1] }}
                      >
                        {player.wpm}
                      </motion.span>
                    </div>
                    <motion.div className="w-full h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                        animate={{ width: `${player.position}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // RESULTS SCREEN
  return (
    <div className="h-full flex items-center justify-center p-8">
      <motion.div className="text-center max-w-2xl">
        <motion.div
          className="mb-8 w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 mx-auto flex items-center justify-center"
          animate={{ scale: [0.8, 1.1, 1] }}
          transition={{ duration: 0.5 }}
        >
          <Trophy size={48} className="text-white" />
        </motion.div>
        <h1 className="text-5xl font-bold text-white mb-2">Race Complete!</h1>
        <p className="text-slate-400 mb-8">Check the podium for final rankings</p>
        <motion.div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700/50">
          <p className="text-xl text-slate-300 mb-4">Final WPM: <span className="text-green-400 font-bold">{currentWpm}</span></p>
          <p className="text-xl text-slate-300">Accuracy: <span className="text-green-400 font-bold">{accuracy}%</span></p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TypeCompetitionArena;
