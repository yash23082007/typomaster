import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Target, Award } from 'lucide-react';

interface RightPanelProps {
  data: {
    wpm: number;
    accuracy: number;
    errors: number;
    timeRemaining: number;
    currentStreak: number;
    level: number;
    xp: number;
  };
  onDataUpdate: (data: any) => void;
}

const RightPanel: React.FC<RightPanelProps> = ({ data, onDataUpdate }) => {
  const [sparkline, setSparkline] = useState<number[]>([45, 48, 52, 50, 55, 58, 60, 62, 65, 68]);

  const StatCard = ({ 
    icon: Icon, 
    label, 
    value, 
    unit = '',
    color = 'blue'
  }: { 
    icon: any; 
    label: string; 
    value: string | number;
    unit?: string;
    color?: string;
  }) => (
    <motion.div
      className={`bg-slate-800/30 rounded-lg p-3 border border-slate-700/50 hover:border-${color}-500/30 transition-all`}
      whileHover={{ scale: 1.02, borderColor: 'rgb(59, 130, 246)' }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className="text-xs text-slate-400 font-medium">{label}</p>
          <p className={`text-2xl font-bold text-${color}-300`}>
            {value}
            <span className="text-sm ml-1 text-slate-400">{unit}</span>
          </p>
        </div>
        <motion.div
          className={`p-2 bg-${color}-500/20 rounded-lg`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.5 }}
        >
          <Icon size={18} className={`text-${color}-400`} />
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <motion.aside
      className="w-80 bg-slate-900/50 border-l border-slate-800/50 overflow-y-auto p-4 space-y-4"
      initial={{ x: 320 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* LIVE STATS */}
      <div>
        <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
          <Zap size={16} className="text-yellow-400" />
          Live Stats
        </h3>
        <div className="space-y-2">
          <StatCard icon={TrendingUp} label="WPM" value={data.wpm || '—'} color="blue" />
          <StatCard icon={Target} label="Accuracy" value={`${data.accuracy || 0}%`} color="green" />
          <StatCard icon={Award} label="Streak" value={data.currentStreak || 0} unit="tests" color="purple" />
        </div>
      </div>

      {/* PROGRESS SECTION */}
      <div className="border-t border-slate-800/50 pt-4">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">Level & XP</h3>
        <motion.div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-slate-300 font-medium">Level {data.level}</span>
            <span className="text-sm text-slate-400">{data.xp} XP</span>
          </div>
          <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((data.xp % 1000) / 10, 100)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-2">{data.xp % 1000} / 1000 XP to next level</p>
        </motion.div>
      </div>

      {/* SPARKLINE CHART */}
      <div className="border-t border-slate-800/50 pt-4">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">WPM Trend (Today)</h3>
        <motion.div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
          <svg viewBox="0 0 300 80" className="w-full h-16">
            {/* Grid */}
            <defs>
              <linearGradient id="sparklineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Chart Line */}
            <polyline
              points={sparkline
                .map((val, idx) => `${(idx / (sparkline.length - 1)) * 300},${80 - (val / 100) * 60}`)
                .join(' ')}
              fill="none"
              stroke="rgb(59, 130, 246)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />

            {/* Fill Area */}
            <polygon
              points={`0,80 ${sparkline
                .map((val, idx) => `${(idx / (sparkline.length - 1)) * 300},${80 - (val / 100) * 60}`)
                .join(' ')} 300,80`}
              fill="url(#sparklineGradient)"
            />
          </svg>
          <div className="flex justify-between text-xs text-slate-400 mt-2">
            <span>1h ago</span>
            <span>Now</span>
          </div>
        </motion.div>
      </div>

      {/* QUICK TIPS */}
      <div className="border-t border-slate-800/50 pt-4">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">💡 Tip</h3>
        <motion.div
          className="text-xs text-slate-400 bg-blue-500/10 border border-blue-500/20 rounded-lg p-3"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <p>Practice typing common words to boost your WPM. Focus on accuracy first, speed follows naturally.</p>
        </motion.div>
      </div>
    </motion.aside>
  );
};

export default RightPanel;
