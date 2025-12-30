import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CommandBar from '../components/advanced/CommandBar';
import LeftRail from '../components/advanced/LeftRail';
import StatusStrip from '../components/advanced/StatusStrip';

interface AdvancedAppShellProps {
  children: React.ReactNode;
  currentPage?: string;
}

const AdvancedAppShell: React.FC<AdvancedAppShellProps> = ({ children, currentPage = 'multiplayer' }) => {
  const [stats, setStats] = useState({
    wpm: 0,
    accuracy: 0,
    errors: 0,
    ping: 45,
    fps: 60,
  });

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-slate-100">
      {/* LAYER 1: APP SHELL - COMMAND BAR */}
      <CommandBar currentPage={currentPage} />

      {/* LAYERS 2-3: WORKSPACE + INTELLIGENCE */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT RAIL NAVIGATION */}
        <LeftRail currentPage={currentPage} />

        {/* MAIN WORKSPACE */}
        <motion.main
          className="flex-1 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.main>
      </div>

      {/* LAYER 1: APP SHELL - STATUS STRIP */}
      <StatusStrip
        wpm={stats.wpm}
        accuracy={stats.accuracy}
        ping={stats.ping}
        fps={stats.fps}
      />
    </div>
  );
};

export default AdvancedAppShell;
