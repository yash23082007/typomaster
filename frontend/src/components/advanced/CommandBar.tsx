import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Command } from 'lucide-react';

interface CommandBarProps {
  currentPage?: string;
}

const CommandBar: React.FC<CommandBarProps> = ({ currentPage = 'multiplayer' }) => {
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { label: 'Test', shortcut: 'T' },
    { label: 'Practice', shortcut: 'P' },
    { label: 'Multiplayer', shortcut: 'M' },
    { label: 'Analytics', shortcut: 'A' },
  ];

  const userLevel = 14;
  const userXP = 6340;
  const xpPercentage = (userXP % 1000) / 10;

  return (
    <motion.div
      className="h-14 bg-gradient-to-r from-slate-900/80 to-blue-900/40 backdrop-blur-xl border-b border-blue-500/10 flex items-center justify-between px-6 sticky top-0 z-50"
      initial={{ y: -56 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* LEFT: LOGO + BREADCRUMB */}
      <div className="flex items-center gap-4 min-w-0">
        <motion.div
          className="flex items-center gap-2 font-bold text-lg bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent whitespace-nowrap"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-indigo-400">▸</span>
          TypoMaster
        </motion.div>

        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-sm text-slate-400 hidden md:flex">
          {navItems.map((item, idx) => (
            <React.Fragment key={item.label}>
              {idx > 0 && <span className="text-slate-600">•</span>}
              <motion.button
                className={`px-2 py-1 rounded text-xs transition-colors ${
                  currentPage?.toLowerCase() === item.label.toLowerCase()
                    ? 'text-indigo-300 bg-indigo-500/10'
                    : 'text-slate-400 hover:text-slate-300'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* CENTER: SEARCH / COMMAND PALETTE */}
      <motion.button
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-400 text-sm hover:border-indigo-500/30 transition-colors"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setSearchOpen(!searchOpen)}
      >
        <Search size={14} />
        <span>Search or ⌘K</span>
      </motion.button>

      {/* RIGHT: LEVEL BADGE + PROFILE */}
      <div className="flex items-center gap-6">
        {/* LEVEL BADGE */}
        <motion.div
          className="flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/20"
          whileHover={{ borderColor: 'rgb(99, 102, 241)' }}
        >
          <span className="text-xs font-bold text-indigo-300">Level {userLevel}</span>
          <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${xpPercentage}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* PROFILE BUTTON */}
        <motion.button
          className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          U
        </motion.button>
      </div>

      {/* COMMAND PALETTE OVERLAY */}
      {searchOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            className="absolute top-20 left-1/2 transform -translate-x-1/2 w-96 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-700">
              <Command size={16} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search commands, features, help..."
                className="flex-1 bg-transparent text-slate-100 text-sm focus:outline-none"
                autoFocus
              />
            </div>
            <div className="p-2 space-y-1 max-h-80 overflow-y-auto">
              {['New Test', 'Join Team', 'View Analytics', 'Practice Mode'].map((cmd) => (
                <motion.button
                  key={cmd}
                  className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-800/50 rounded transition-colors"
                  whileHover={{ x: 4 }}
                >
                  {cmd}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default CommandBar;
