import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Keyboard, BookOpen, Trophy, Gamepad2, TrendingUp, Settings, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import designTokens from '../utils/designTokens';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
  color: string;
}

const LeftRail: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);

  const navItems: NavItem[] = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard', color: '#6366F1' },
    { icon: <Keyboard size={20} />, label: 'Test', path: '/typing-test', color: '#8B5CF6' },
    { icon: <BookOpen size={20} />, label: 'Practice', path: '/practice', color: '#EC4899' },
    { icon: <Trophy size={20} />, label: 'Leaderboard', path: '/leaderboard', color: '#F59E0B' },
    { icon: <Gamepad2 size={20} />, label: 'Multiplayer', path: '/multiplayer', color: '#10B981' },
    { icon: <TrendingUp size={20} />, label: 'Analytics', path: '/analytics', color: '#06B6D4' },
  ];

  const secondaryItems: NavItem[] = [
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings', color: '#6B7280' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      className="fixed left-0 top-[52px] h-[calc(100vh-52px-28px)] border-r"
      style={{
        backgroundColor: designTokens.colors.background,
        borderColor: designTokens.colors.border,
        width: expanded ? designTokens.layout.leftRailExpanded : designTokens.layout.leftRail,
      }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      animate={{ width: expanded ? designTokens.layout.leftRailExpanded : designTokens.layout.leftRail }}
      transition={{ duration: 0.12, ease: 'easeOut' }}
    >
      <div className="h-full flex flex-col gap-2 p-2">
        {/* MAIN NAV SECTION */}
        <div className="flex-1 space-y-1">
          {navItems.map((item) => (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="w-full h-10 rounded flex items-center gap-3 relative group overflow-hidden"
              style={{
                backgroundColor: isActive(item.path) ? designTokens.colors.surface : 'transparent',
                color: isActive(item.path) ? item.color : designTokens.colors.textSecondary,
              }}
              whileHover={{
                color: isActive(item.path) ? item.color : designTokens.colors.textPrimary,
                backgroundColor: designTokens.colors.surfaceHover,
              }}
            >
              {/* ICON */}
              <motion.div
                className="flex-shrink-0 flex items-center justify-center w-10"
                animate={{
                  color: isActive(item.path) ? item.color : undefined,
                }}
              >
                {item.icon}
              </motion.div>

              {/* LABEL (Shows when expanded) */}
              <motion.span
                className="text-sm font-medium whitespace-nowrap"
                animate={{
                  opacity: expanded ? 1 : 0,
                  x: expanded ? 0 : -10,
                }}
                transition={{ duration: 0.12 }}
              >
                {item.label}
              </motion.span>

              {/* ACTIVE INDICATOR */}
              {isActive(item.path) && (
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-1 rounded-r"
                  style={{ backgroundColor: item.color }}
                  layoutId="activeIndicator"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* DIVIDER */}
        <motion.div
          style={{ backgroundColor: designTokens.colors.border }}
          className="h-px mx-2"
        />

        {/* SECONDARY NAV */}
        <div className="space-y-1">
          {secondaryItems.map((item) => (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="w-full h-10 rounded flex items-center gap-3 relative group"
              style={{
                backgroundColor: isActive(item.path) ? designTokens.colors.surface : 'transparent',
                color: isActive(item.path) ? item.color : designTokens.colors.textSecondary,
              }}
              whileHover={{
                color: isActive(item.path) ? item.color : designTokens.colors.textPrimary,
                backgroundColor: designTokens.colors.surfaceHover,
              }}
            >
              <motion.div className="flex-shrink-0 flex items-center justify-center w-10">
                {item.icon}
              </motion.div>

              <motion.span
                className="text-sm font-medium whitespace-nowrap"
                animate={{
                  opacity: expanded ? 1 : 0,
                  x: expanded ? 0 : -10,
                }}
                transition={{ duration: 0.12 }}
              >
                {item.label}
              </motion.span>
            </motion.button>
          ))}

          {/* LOGOUT */}
          <motion.button
            className="w-full h-10 rounded flex items-center gap-3"
            style={{
              color: designTokens.colors.textSecondary,
            }}
            whileHover={{
              color: designTokens.colors.error,
              backgroundColor: designTokens.colors.surfaceHover,
            }}
          >
            <motion.div className="flex-shrink-0 flex items-center justify-center w-10">
              <LogOut size={20} />
            </motion.div>

            <motion.span
              className="text-sm font-medium whitespace-nowrap"
              animate={{
                opacity: expanded ? 1 : 0,
                x: expanded ? 0 : -10,
              }}
              transition={{ duration: 0.12 }}
            >
              Sign Out
            </motion.span>
          </motion.button>
        </div>
      </div>

      {/* HOVER HINT - Show when collapsed */}
      {!expanded && (
        <motion.div
          className="absolute left-full top-4 ml-2 px-2 py-1 rounded text-xs bg-slate-900 border pointer-events-none"
          style={{
            color: designTokens.colors.textSecondary,
            borderColor: designTokens.colors.border,
          }}
          initial={{ opacity: 0, x: -8 }}
          whileHover={{ opacity: 1, x: 0 }}
        >
          Hover to expand
        </motion.div>
      )}
    </motion.nav>
  );
};

export default LeftRail;
