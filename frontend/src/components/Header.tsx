import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useKeyboardShortcuts } from '../hooks/useKeyboard';
import { useState } from 'react';

export const Header = () => {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const [showShortcuts, setShowShortcuts] = useState(false);

  useKeyboardShortcuts([
    { key: 'd', ctrl: true, action: toggle, description: 'Toggle dark mode' },
    { key: 't', ctrl: true, action: () => navigate('/typing-test'), description: 'New typing test' },
    { key: '/', action: () => setShowShortcuts(true), description: 'Show shortcuts' },
    { key: 'Escape', action: () => setShowShortcuts(false), description: 'Close modal' },
  ]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 glass border-b border-slate-200/50 dark:border-slate-700/50"
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg"
              >
                TM
              </motion.div>
              <span className="text-2xl font-bold gradient-text">TypoMaster</span>
            </Link>

            <div className="hidden md:flex items-center space-x-6">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/typing-test">Typing Test</NavLink>
              {user && (
                <>
                  <NavLink to="/dashboard">Dashboard</NavLink>
                  <NavLink to="/leaderboard">Leaderboard</NavLink>
                </>
              )}
            </div>

            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggle}
                className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title="Toggle theme (Ctrl+D)"
              >
                {theme === 'dark' ? '🌙' : '☀️'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowShortcuts(!showShortcuts)}
                className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title="Keyboard shortcuts (/)"
              >
                ⌨️
              </motion.button>

              {user ? (
                <>
                  <Link to="/profile" className="btn btn-secondary px-4 py-2 text-sm">
                    {user.name}
                  </Link>
                  <button onClick={logout} className="btn btn-primary px-4 py-2 text-sm">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-secondary px-4 py-2 text-sm">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-primary px-4 py-2 text-sm">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Keyboard Shortcuts Modal */}
      {showShortcuts && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setShowShortcuts(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="card p-8 max-w-md w-full m-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-4 gradient-text">Keyboard Shortcuts</h2>
            <div className="space-y-3">
              <ShortcutItem shortcut="Ctrl + D" description="Toggle dark mode" />
              <ShortcutItem shortcut="Ctrl + T" description="New typing test" />
              <ShortcutItem shortcut="/" description="Show shortcuts" />
              <ShortcutItem shortcut="Escape" description="Close modal" />
              <ShortcutItem shortcut="Tab" description="Start typing test" />
              <ShortcutItem shortcut="Ctrl + R" description="Restart test" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link
    to={to}
    className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors relative group"
  >
    {children}
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300" />
  </Link>
);

const ShortcutItem = ({ shortcut, description }: { shortcut: string; description: string }) => (
  <div className="flex items-center justify-between">
    <span className="text-slate-600 dark:text-slate-400">{description}</span>
    <kbd className="px-3 py-1 bg-slate-200 dark:bg-slate-700 rounded text-sm font-mono">{shortcut}</kbd>
  </div>
);
