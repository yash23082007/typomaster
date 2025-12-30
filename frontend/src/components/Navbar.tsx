import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const navClasses = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition ${
    isActive
      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow'
      : 'text-textLight hover:bg-white/10'
  }`;

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-ink/80 backdrop-blur border-b border-white/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-textLight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg">
            TM
          </span>
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            TypoMaster
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navClasses} end>
            Home
          </NavLink>
          <NavLink to="/test" className={navClasses}>
            Typing Test
          </NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard" className={navClasses}>
                Dashboard
              </NavLink>
              <button
                onClick={logout}
                className="ml-2 rounded-md bg-gradient-to-r from-primary to-secondary px-3 py-2 text-sm font-semibold text-white shadow hover:shadow-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navClasses}>
                Login
              </NavLink>
              <NavLink to="/register" className={navClasses}>
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
