import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Keyboard, 
  BookOpen, 
  Trophy, 
  Gamepad2, 
  TrendingUp, 
  User, 
  Settings 
} from 'lucide-react';

const LeftSidebar: React.FC = () => {
  const location = useLocation();

  const mainNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', group: 'main' },
    { icon: Keyboard, label: 'Typing Test', path: '/typing-test', group: 'main' },
    { icon: BookOpen, label: 'Practice', path: '/practice', group: 'main' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard', group: 'main' },
    { icon: Gamepad2, label: 'Multiplayer', path: '/multiplayer', group: 'main' },
  ];

  const secondaryNavItems = [
    { icon: TrendingUp, label: 'Analytics', path: '/analytics', group: 'secondary' },
    { icon: User, label: 'Profile', path: '/profile', group: 'secondary' },
    { icon: Settings, label: 'Settings', path: '/settings', group: 'secondary' },
  ];

  const NavItem = ({ icon: Icon, label, path }: { icon: any; label: string; path: string }) => {
    const isActive = location.pathname === path;

    return (
      <Link to={path}>
        <motion.div
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium ${
            isActive
              ? 'bg-blue-500/20 text-blue-300 border-l-2 border-blue-500'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
          whileHover={{ paddingLeft: 20 }}
          whileTap={{ scale: 0.98 }}
        >
          <Icon size={18} className="flex-shrink-0" />
          <span>{label}</span>
          {isActive && (
            <motion.div
              className="ml-auto w-1.5 h-1.5 bg-blue-400 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}
        </motion.div>
      </Link>
    );
  };

  return (
    <motion.aside
      className="w-56 bg-slate-900/50 border-r border-slate-800/50 overflow-y-auto flex flex-col"
      initial={{ x: -220 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* MAIN NAV SECTION */}
      <div className="p-4 border-b border-slate-800/50">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-3">
          Navigation
        </p>
        <div className="space-y-1">
          {mainNavItems.map((item) => (
            <NavItem key={item.path} {...item} />
          ))}
        </div>
      </div>

      {/* SECONDARY NAV SECTION */}
      <div className="p-4 border-b border-slate-800/50">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-3">
          Personal
        </p>
        <div className="space-y-1">
          {secondaryNavItems.map((item) => (
            <NavItem key={item.path} {...item} />
          ))}
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="p-4 mt-auto space-y-2">
        <motion.div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
          <p className="text-xs font-semibold text-slate-300 mb-2">⌨️ Keyboard Shortcuts</p>
          <div className="text-xs text-slate-400 space-y-1">
            <div><span className="text-blue-400 font-mono">Ctrl+D</span> Theme</div>
            <div><span className="text-blue-400 font-mono">Ctrl+T</span> New Test</div>
            <div><span className="text-blue-400 font-mono">/</span> Shortcuts</div>
          </div>
        </motion.div>

        <motion.button
          className="w-full px-4 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-colors text-sm font-medium"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Sign Out
        </motion.button>
      </div>
    </motion.aside>
  );
};

export default LeftSidebar;
