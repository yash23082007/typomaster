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

const TopNavbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Keyboard, label: 'Test', path: '/typing-test' },
    { icon: BookOpen, label: 'Practice', path: '/practice' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
    { icon: Gamepad2, label: 'Multiplayer', path: '/multiplayer' },
    { icon: TrendingUp, label: 'Analytics', path: '/analytics' },
    { icon: User, label: 'Profile', path: '/profile' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <motion.nav
      className="sticky top-0 z-40 h-14 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/50 shadow-lg"
      initial={{ y: -56 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="h-full px-6 flex items-center justify-between gap-8">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 group">
          <motion.div
            className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white"
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
          >
            T
          </motion.div>
          <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-indigo-300 transition-colors">
            TypoMaster
          </span>
        </Link>

        {/* NAV ITEMS */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  className={`px-3 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm font-medium ${
                    isActive
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/50'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* SPACER */}
        <div className="flex-1" />

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-3">
          <motion.button
            className="px-3 py-2 rounded-lg text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 transition-colors text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Show keyboard shortcuts (Press /)"
          >
            ⌨️ Help
          </motion.button>

          <motion.button
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 transition-all text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign Out
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default TopNavbar;
