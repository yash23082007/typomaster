import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Wifi, WifiOff, BarChart3 } from 'lucide-react';

interface StatusBarProps {
  wpm: number;
  accuracy: number;
  latency: number;
  connected: boolean;
}

const StatusBar: React.FC<StatusBarProps> = ({ wpm, accuracy, latency, connected }) => {
  return (
    <motion.footer
      className="h-8 bg-slate-900/80 backdrop-blur-md border-t border-slate-800/50 px-6 flex items-center justify-between text-xs text-slate-400"
      initial={{ y: 32 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* LEFT SECTION - STATS */}
      <div className="flex items-center gap-6">
        <motion.div className="flex items-center gap-1" whileHover={{ scale: 1.05 }}>
          <Zap size={12} className="text-blue-400" />
          <span className="font-mono font-semibold text-slate-300">{wpm || '—'} WPM</span>
        </motion.div>

        <motion.div className="flex items-center gap-1" whileHover={{ scale: 1.05 }}>
          <BarChart3 size={12} className="text-green-400" />
          <span className="font-mono font-semibold text-slate-300">{accuracy || '—'}% Accuracy</span>
        </motion.div>
      </div>

      {/* MIDDLE SECTION - SERVER STATUS */}
      <div className="flex items-center gap-2 px-4 py-1 bg-slate-800/30 rounded-md border border-slate-700/30">
        <motion.div
          animate={{ scale: connected ? [1, 1.1, 1] : 0.8 }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {connected ? (
            <Wifi size={12} className="text-green-500" />
          ) : (
            <WifiOff size={12} className="text-red-500" />
          )}
        </motion.div>
        <span className={connected ? 'text-green-400' : 'text-red-400'}>
          {connected ? 'Connected' : 'Offline'}
        </span>
        <span className="text-slate-500">•</span>
        <span className="font-mono">{latency}ms</span>
      </div>

      {/* RIGHT SECTION - HELP */}
      <motion.div
        className="flex items-center gap-2 px-3 py-1 bg-slate-800/30 rounded-md border border-slate-700/30 cursor-help hover:border-slate-600/50 transition-colors"
        whileHover={{ scale: 1.05 }}
        title="Press / to show keyboard shortcuts"
      >
        <span>Press <span className="font-mono font-semibold text-slate-300">/</span> for shortcuts</span>
      </motion.div>
    </motion.footer>
  );
};

export default StatusBar;
