import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Zap, BookOpen, Gamepad2, TrendingUp, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import designTokens from '../utils/designTokens';

const CommandBar: React.FC = () => {
  const navigate = useNavigate();
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [userLevel] = useState(14);
  const [userXP] = useState(5340);

  const commands = [
    { icon: Zap, label: 'New Test', shortcut: 'Ctrl+T', action: () => navigate('/typing-test') },
    { icon: BookOpen, label: 'Practice', shortcut: 'Ctrl+P', action: () => navigate('/practice') },
    { icon: Gamepad2, label: 'Multiplayer', shortcut: 'Ctrl+M', action: () => navigate('/multiplayer') },
    { icon: TrendingUp, label: 'Analytics', shortcut: 'Ctrl+A', action: () => navigate('/analytics') },
  ];

  const xpPercent = (userXP % 1000) / 10;

  return (
    <>
      {/* COMMAND BAR - 52px STICKY */}
      <motion.header
        className="fixed top-0 left-0 right-0 h-[52px] border-b"
        style={{
          backgroundColor: designTokens.colors.background,
          borderColor: designTokens.colors.border,
          zIndex: 40,
        }}
        initial={{ y: -52 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="h-full flex items-center justify-between px-4 gap-4">
          {/* LEFT: Logo & Quick Nav */}
          <div className="flex items-center gap-6">
            <motion.div
              className="flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/dashboard')}
            >
              <div
                className="w-7 h-7 rounded flex items-center justify-center font-bold text-sm"
                style={{
                  background: `linear-gradient(135deg, ${designTokens.colors.primary}, ${designTokens.colors.secondary})`,
                  color: 'white',
                }}
              >
                T
              </div>
              <span style={{ color: designTokens.colors.textPrimary }} className="font-semibold text-sm">
                TypoMaster
              </span>
            </motion.div>

            {/* QUICK NAV */}
            <div className="hidden md:flex items-center gap-1">
              {commands.slice(0, 3).map((cmd, idx) => {
                const Icon = cmd.icon;
                return (
                  <motion.button
                    key={idx}
                    onClick={cmd.action}
                    className="px-3 py-1.5 rounded text-xs font-medium flex items-center gap-1"
                    style={{
                      color: designTokens.colors.textSecondary,
                      transition: `color ${designTokens.motion.fast} ${designTokens.easing.easeOut}`,
                    }}
                    whileHover={{
                      color: designTokens.colors.primary,
                    }}
                  >
                    <Icon size={14} />
                    {cmd.label}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* CENTER: Search/Command Palette */}
          <div className="flex-1 max-w-sm mx-auto">
            <motion.button
              onClick={() => setIsCommandOpen(true)}
              className="w-full h-8 rounded px-3 flex items-center gap-2 text-xs"
              style={{
                backgroundColor: designTokens.colors.surface,
                color: designTokens.colors.textSecondary,
                border: `1px solid ${designTokens.colors.border}`,
              }}
              whileHover={{
                borderColor: designTokens.colors.primary,
                color: designTokens.colors.textPrimary,
              }}
            >
              <Search size={14} />
              <span>Search or command</span>
              <span className="ml-auto text-[11px] opacity-50">Ctrl+K</span>
            </motion.button>
          </div>

          {/* RIGHT: User Level & Profile */}
          <div className="flex items-center gap-4">
            {/* LEVEL BADGE */}
            <motion.div
              className="flex items-center gap-2 px-3 py-1.5 rounded text-xs"
              style={{
                backgroundColor: designTokens.colors.surface,
                color: designTokens.colors.primary,
              }}
            >
              <span>Lvl {userLevel}</span>
              <div
                className="w-16 h-1.5 rounded-full"
                style={{ backgroundColor: designTokens.colors.border }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${designTokens.colors.primary}, ${designTokens.colors.secondary})`,
                  }}
                  animate={{ width: `${xpPercent}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>

            {/* PROFILE */}
            <motion.button
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: designTokens.colors.surface,
                color: designTokens.colors.primary,
              }}
              whileHover={{ scale: 1.1 }}
              onClick={() => navigate('/profile')}
            >
              <User size={16} />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* COMMAND PALETTE OVERLAY */}
      <AnimatePresence>
        {isCommandOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(4px)',
                zIndex: 50,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCommandOpen(false)}
            />

            {/* Command Panel */}
            <motion.div
              className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-md rounded-lg border overflow-hidden"
              style={{
                backgroundColor: designTokens.colors.background,
                borderColor: designTokens.colors.border,
                zIndex: 51,
              }}
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
            >
              {/* Search Input */}
              <div
                className="h-12 px-4 flex items-center border-b"
                style={{ borderColor: designTokens.colors.border }}
              >
                <Search size={16} style={{ color: designTokens.colors.textSecondary }} />
                <input
                  autoFocus
                  type="text"
                  placeholder="Type a command..."
                  className="flex-1 ml-3 bg-transparent text-sm outline-none"
                  style={{ color: designTokens.colors.textPrimary }}
                />
              </div>

              {/* Commands List */}
              <div className="max-h-96 overflow-y-auto">
                {commands.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  return (
                    <motion.button
                      key={idx}
                      onClick={() => {
                        cmd.action();
                        setIsCommandOpen(false);
                      }}
                      className="w-full h-10 px-4 flex items-center gap-3 text-sm"
                      style={{
                        color: designTokens.colors.textSecondary,
                        borderBottom: `1px solid ${designTokens.colors.border}`,
                      }}
                      whileHover={{
                        backgroundColor: designTokens.colors.surface,
                        color: designTokens.colors.primary,
                      }}
                    >
                      <Icon size={16} />
                      <span className="flex-1 text-left">{cmd.label}</span>
                      <span className="text-xs opacity-50">{cmd.shortcut}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandBar;
