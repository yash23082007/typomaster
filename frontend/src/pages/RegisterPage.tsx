import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { passwordStrength, strengthLabel } from '../utils/validation';
import { Header } from '../components/Header';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const trimmedName = username.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (trimmedName.length < 2) {
      setError('Username must be at least 2 characters');
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setError('Enter a valid email');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!agree) {
      setError('Please agree to the terms');
      return;
    }
    try {
      setLoading(true);
      await register(trimmedName, trimmedEmail, password, remember);
      setSuccess('Welcome to TypoMaster! Your onboarding is ready.');
      setTimeout(() => navigate('/dashboard', { replace: true }), 600);
    } catch (err: any) {
      const apiMessage = err?.response?.data?.errors?.[0];
      const message = apiMessage || err?.response?.data?.message || 'Registration failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto"
        >
          <div className="card p-8">
            <h2 className="text-3xl font-bold gradient-text mb-2">Create your account</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">Save your progress and keep improving.</p>
            
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-2">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  required
                  minLength={6}
                />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Minimum 6 characters</p>
                <motion.div 
                  className="mt-2 flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: password ? 1 : 0 }}
                >
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ 
                        width: `${(passwordStrength(password) / 4) * 100}%`,
                      }}
                      className={`h-full transition-all ${
                        passwordStrength(password) >= 3
                          ? 'bg-green-500'
                          : passwordStrength(password) === 2
                          ? 'bg-yellow-500'
                          : passwordStrength(password) === 1
                          ? 'bg-orange-500'
                          : 'bg-red-500'
                      }`}
                    />
                  </div>
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    {strengthLabel(passwordStrength(password))}
                  </span>
                </motion.div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input"
                  placeholder="••••••••"
                  required
                />
              </div>
              
              <div className="flex flex-col gap-3 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-600"
                  />
                  <span className="text-slate-700 dark:text-slate-300">I agree to the Terms of Service</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-600"
                  />
                  <span className="text-slate-700 dark:text-slate-300">Remember me on this device</span>
                </label>
              </div>
              
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg"
                >
                  {error}
                </motion.p>
              )}
              
              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-lg border border-green-500/30 bg-green-50 dark:bg-green-900/20 p-4"
                >
                  <p className="text-sm text-green-700 dark:text-green-300 font-semibold">{success}</p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                    Next: personalize shortcuts and start a warm-up test.
                  </p>
                </motion.div>
              )}
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading ? 'Creating account...' : 'Register'}
              </motion.button>
            </form>
            
            <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
                Login
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
