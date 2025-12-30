import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/test', label: 'Test', icon: '⌨️' },
  { to: '/practice', label: 'Practice', icon: '📚' },
  { to: '/leaderboard', label: 'Ranks', icon: '🏆' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

const MobileNav: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-white/10 bg-ink/95 backdrop-blur-xl">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.slice(0, 4).map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-xs transition-all ${
                  isActive
                    ? 'bg-accent/20 text-accent font-semibold'
                    : 'text-slate-400 hover:text-textLight'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-xs transition-all ${
              isOpen ? 'bg-accent/20 text-accent font-semibold' : 'text-slate-400'
            }`}
          >
            <span className="text-lg">☰</span>
            <span>More</span>
          </button>
        </div>
      </nav>

      {/* Slide-up Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="absolute bottom-0 left-0 right-0 rounded-t-3xl border-t border-white/10 bg-ink p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-textLight">Menu</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-textLight hover:bg-white/10"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-base transition-all ${
                      isActive
                        ? 'bg-accent/20 text-accent font-semibold'
                        : 'text-slate-300 hover:bg-white/5 hover:text-textLight'
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <Link
                to="/settings"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-base text-slate-300 hover:bg-white/5 hover:text-textLight"
              >
                <span className="text-xl">⚙️</span>
                <span>Settings</span>
              </Link>
              <Link
                to="/multiplayer"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-base text-slate-300 hover:bg-white/5 hover:text-textLight"
              >
                <span className="text-xl">🎮</span>
                <span>Multiplayer</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNav;
