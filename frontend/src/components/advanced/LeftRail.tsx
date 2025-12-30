import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Keyboard, BookOpen, Trophy, BarChart3, Settings, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LeftRailProps {
  currentPage?: string;
}

const LeftRail: React.FC<LeftRailProps> = ({ currentPage = 'multiplayer' }) => {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  const mainItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard', shortcut: 'D' },
    { icon: Keyboard, label: 'Typing Test', path: '/typing-test', shortcut: 'T' },
    { icon: BookOpen, label: 'Practice', path: '/practice', shortcut: 'P' },
    { icon: Trophy, label: 'Multiplayer', path: '/multiplayer', shortcut: 'M' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics', shortcut: 'A' },
  ];

  const secondaryItems = [
    { icon: Settings, label: 'Settings', path: '/settings', shortcut: 'S' },
  ];

  const NavIcon = ({ icon: Icon, label, path, isActive }: any) => (
    <Link to={path}>
      <motion.div
        className={`relative w-14 h-14 flex items-center justify-center rounded-lg transition-all cursor-pointer group ${
          isActive
            ? 'bg-indigo-500/20 border border-indigo-500/30'
            : 'hover:bg-slate-800/50 border border-transparent'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon
          size={20}
          className={isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-300'}
        />
        {isActive && (
          <motion.div
            className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-r-full"
            layoutId="activeIndicator"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        )}

        {/* TOOLTIP */}
        <motion.div
          className="absolute left-full ml-2 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-300 whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          initial={{ x: -5, opacity: 0 }}
          whileHover={{ x: 0, opacity: 1 }}
        >
          {label} <span className="text-slate-500">⌘{label[0]}</span>
        </motion.div>
      </motion.div>
    </Link>
  );

  return (
    <motion.aside
      className={`h-full bg-gradient-to-b from-slate-900/50 to-slate-950/50 backdrop-blur-sm border-r border-blue-500/10 flex flex-col items-center py-6 transition-all duration-300 ${
        expanded ? 'w-56' : 'w-20'
      }`}
      animate={{ width: expanded ? 224 : 80 }}
    >
      {/* NAV ICONS */}
      <div className="space-y-3">
        {mainItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavIcon
              key={item.path}
              icon={item.icon}
              label={item.label}
              path={item.path}
              isActive={isActive}
            />
          );
        })}
      </div>

      {/* DIVIDER */}
      <div className="w-12 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-4" />

      {/* SECONDARY ITEMS */}
      <div className="space-y-3">
        {secondaryItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavIcon
              key={item.path}
              icon={item.icon}
              label={item.label}
              path={item.path}
              isActive={isActive}
            />
          );
        })}
      </div>

      {/* SPACER */}
      <div className="flex-1" />

      {/* EXPAND TOGGLE */}
      <motion.button
        className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-800/50 border border-transparent hover:border-slate-700/50 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setExpanded(!expanded)}
      >
        <ChevronRight
          size={18}
          className={`text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </motion.button>

      {/* EXPANDED MENU */}
      {expanded && (
        <motion.div
          className="absolute left-20 top-24 w-40 bg-slate-900/95 border border-slate-700 rounded-lg shadow-2xl p-2 space-y-1"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {mainItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <motion.div
                className="px-3 py-2 rounded text-sm text-slate-300 hover:bg-indigo-500/20 hover:text-indigo-300 transition-colors flex items-center gap-2 cursor-pointer"
                whileHover={{ x: 4 }}
              >
                <item.icon size={14} />
                {item.label}
              </motion.div>
            </Link>
          ))}
        </motion.div>
      )}
    </motion.aside>
  );
};

export default LeftRail;
