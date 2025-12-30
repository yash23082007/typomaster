import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Activity } from 'lucide-react';

interface StatusStripProps {
  wpm: number;
  accuracy: number;
  ping: number;
  fps: number;
}

const StatusStrip: React.FC<StatusStripProps> = ({ wpm, accuracy, ping, fps }) => {
  return (
    <motion.footer
      className="h-7 bg-gradient-to-r from-slate-900/80 to-blue-900/40 backdrop-blur-xl border-t border-blue-500/10 px-6 flex items-center justify-between text-xs text-slate-400 sticky bottom-0"
      initial={{ y: 28 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* LEFT: REAL-TIME STATS */}
      <div className="flex items-center gap-6">
        <motion.div className="flex items-center gap-1" whileHover={{ scale: 1.05 }}>
          <span className="text-indigo-400 font-mono font-semibold">{wpm || '—'}</span>
          <span className="text-slate-500">WPM</span>
        </motion.div>

        <motion.div className="flex items-center gap-1" whileHover={{ scale: 1.05 }}>
          <span className="text-green-400 font-mono font-semibold">{accuracy || '—'}%</span>
          <span className="text-slate-500">Accuracy</span>
        </motion.div>
      </div>

      {/* CENTER: NETWORK STATUS */}
      <div className="flex items-center gap-4 px-4 py-1 bg-slate-800/30 rounded border border-slate-700/50">
        <motion.div
          className="flex items-center gap-1"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Wifi size={12} className="text-green-500" />
          <span className="font-mono text-green-400">{ping}ms</span>
        </motion.div>

        <motion.div className="flex items-center gap-1">
          <Activity size={12} className="text-blue-400" />
          <span className="font-mono text-blue-400">{fps}fps</span>
        </motion.div>
      </div>

      {/* RIGHT: HELPER TEXT */}
      <motion.div className="text-slate-500 text-xs">
        Press <span className="font-mono text-slate-400">⌘K</span> for commands
      </motion.div>
    </motion.footer>
  );
};

export default StatusStrip;
