import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Lock, Play, LogOut, Zap } from 'lucide-react';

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

interface TeamLobbyProps {
  team: Team;
  currentUser: Player;
  onTeamCodeCopy: () => void;
  onCodeCopied: boolean;
  onStartRace: () => void;
  onLeaveTeam: () => void;
}

const TeamLobby: React.FC<TeamLobbyProps> = ({
  team,
  currentUser,
  onTeamCodeCopy,
  onCodeCopied,
  onStartRace,
  onLeaveTeam,
}) => {
  const [readyStatus, setReadyStatus] = useState(false);
  const isHost = currentUser.id === team.hostId;
  const allReady = team.players.every((p) => p.ready || p.isHost);

  return (
    <div className="h-full flex flex-col p-8">
      {/* HEADER */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Team Lobby
          </h1>
          <span className="text-sm text-slate-500">Code expires in 30m</span>
        </div>
        <p className="text-slate-400">Waiting for all players to join and ready up</p>
      </motion.div>

      <div className="grid grid-cols-3 gap-8 flex-1 max-w-7xl mx-auto w-full">
        {/* LEFT: TEAM CODE */}
        <motion.div
          className="col-span-1 space-y-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* TEAM CODE CARD */}
          <motion.div
            className="p-6 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 hover:border-indigo-500/50 transition-all"
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Team Code</p>
            <motion.div
              className="px-4 py-6 bg-slate-800/50 rounded-lg mb-4 text-center"
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-4xl font-mono font-bold text-indigo-300 tracking-widest">{team.code}</p>
            </motion.div>
            <button
              onClick={onTeamCodeCopy}
              className="w-full px-4 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 rounded-lg text-indigo-300 text-sm font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Copy size={14} />
              {onCodeCopied ? 'Copied!' : 'Copy Code'}
            </button>
          </motion.div>

          {/* ROOM SETTINGS */}
          <motion.div
            className="p-6 rounded-xl bg-slate-800/30 border border-slate-700/50"
            whileHover={{ borderColor: 'rgb(71, 85, 105)' }}
          >
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">Room Settings</p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Status</span>
                <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full border border-green-500/30">
                  Open
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Players</span>
                <span className="text-sm text-slate-300">{team.players.length}/8</span>
              </div>
              {isHost && (
                <motion.button
                  className="w-full mt-4 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Lock size={14} />
                  Lock Room
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* CENTER: PLAYER LIST */}
        <motion.div
          className="col-span-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">Connected Players</p>
          <div className="space-y-3">
            {team.players.map((player, idx) => (
              <motion.div
                key={player.id}
                className={`p-4 rounded-lg border transition-all ${
                  readyStatus && player.id === currentUser.id
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-slate-800/40 border-slate-700/50'
                }`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    {/* AVATAR */}
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg font-bold text-white">
                      {player.avatar}
                    </div>

                    {/* INFO */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-100">{player.username}</p>
                        {player.isHost && (
                          <span className="text-xs px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                            Host
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">Level {player.level}</p>
                    </div>
                  </div>

                  {/* STATUS */}
                  <div className="flex items-center gap-2">
                    <motion.div
                      className="w-2 h-2 rounded-full"
                      animate={{
                        backgroundColor: player.connected ? '#10b981' : '#ef4444',
                      }}
                    />
                    {player.id === currentUser.id ? (
                      readyStatus ? (
                        <span className="text-xs px-2 py-1 bg-green-500/20 text-green-300 rounded-full border border-green-500/30">
                          ✓ Ready
                        </span>
                      ) : (
                        <span className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-300 rounded-full border border-yellow-500/30">
                          Waiting
                        </span>
                      )
                    ) : (
                      <span className="text-xs px-2 py-1 bg-slate-700/50 text-slate-400 rounded-full border border-slate-600/30">
                        {player.ready ? '✓ Ready' : 'Waiting'}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: ACTIONS */}
        <motion.div
          className="col-span-1 flex flex-col gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          {/* READY BUTTON */}
          <motion.button
            onClick={() => setReadyStatus(!readyStatus)}
            className={`flex-1 py-6 rounded-xl font-bold text-lg transition-all border flex items-center justify-center gap-3 ${
              readyStatus
                ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-300'
                : 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-300 hover:from-indigo-500/30 hover:to-purple-500/30'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Zap size={20} />
            {readyStatus ? 'Ready to Race!' : 'Mark Ready'}
          </motion.button>

          {/* START RACE BUTTON (HOST ONLY) */}
          {isHost && allReady && (
            <motion.button
              onClick={onStartRace}
              className="flex-1 py-6 rounded-xl font-bold text-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/50 transition-all border border-green-500/30 flex items-center justify-center gap-3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Play size={20} />
              Start Race
            </motion.button>
          )}

          {/* INFO BOX */}
          <motion.div className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 text-center text-sm text-slate-400">
            {isHost ? (
              <p>Waiting for players to mark <span className="text-green-300">Ready</span> to start</p>
            ) : (
              <p>Host is waiting for players to mark <span className="text-green-300">Ready</span></p>
            )}
          </motion.div>

          {/* LEAVE BUTTON */}
          <motion.button
            onClick={onLeaveTeam}
            className="py-3 rounded-xl font-semibold bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 border border-slate-700 transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut size={16} />
            Leave Team
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default TeamLobby;
