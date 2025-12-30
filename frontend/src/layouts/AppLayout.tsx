import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TopNavbar from '../components/TopNavbar';
import LeftSidebar from '../components/LeftSidebar';
import RightPanel from '../components/RightPanel';
import StatusBar from '../components/StatusBar';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [rightPanelData, setRightPanelData] = useState({
    wpm: 0,
    accuracy: 0,
    errors: 0,
    timeRemaining: 0,
    currentStreak: 0,
    level: 1,
    xp: 0,
  });

  const [serverStatus, setServerStatus] = useState({
    latency: 45,
    connected: true,
    lastSync: new Date(),
  });

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100">
      {/* TOP NAVBAR */}
      <TopNavbar />

      {/* MAIN LAYOUT - 3 COLUMN */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT SIDEBAR */}
        <LeftSidebar />

        {/* MAIN CONTENT */}
        <motion.main
          className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-900 to-slate-950"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.main>

        {/* RIGHT PANEL */}
        <RightPanel data={rightPanelData} onDataUpdate={setRightPanelData} />
      </div>

      {/* STATUS BAR */}
      <StatusBar
        wpm={rightPanelData.wpm}
        accuracy={rightPanelData.accuracy}
        latency={serverStatus.latency}
        connected={serverStatus.connected}
      />
    </div>
  );
};

export default AppLayout;
