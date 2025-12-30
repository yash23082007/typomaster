import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/50 dark:border-slate-700/50 bg-gradient-to-b from-transparent to-slate-50/50 dark:to-slate-900/50 mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                TM
              </div>
              <span className="text-xl font-bold">TypoMaster</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Master your typing speed with real-time analytics and multiplayer competition.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-4">
              Made by <span className="font-semibold text-slate-700 dark:text-slate-300">Yash Vijay</span>
            </p>
          </motion.div>

          {/* Product */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/typing-test" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Typing Test</Link></li>
              <li><Link to="/multiplayer" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Multiplayer</Link></li>
              <li><Link to="/practice" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Practice</Link></li>
              <li><Link to="/leaderboard" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Leaderboard</Link></li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Typing Guide</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Blog</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Community</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Discord</a></li>
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Privacy</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Terms</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Status</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Contact</a></li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200 dark:border-slate-700 my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-600 dark:text-slate-400">
          <p>&copy; {year} TypoMaster. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Twitter</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">GitHub</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Discord</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
