import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export default function LandingPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-block mb-6 px-6 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 dark:border-blue-400/20"
          >
            <span className="gradient-text font-semibold">🚀 The Future of Typing Practice</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Master Your{' '}
            <span className="gradient-text">Typing Speed</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-10 text-balance max-w-2xl mx-auto">
            Real-time analytics, multiplayer races, and structured practice. Improve your typing speed and accuracy with professional-grade tools.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/typing-test" className="btn btn-primary text-lg px-8 py-4">
              Start Free Test
            </Link>
            <Link to="/register" className="btn btn-secondary text-lg px-8 py-4">
              Create Account
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-slate-500 dark:text-slate-400 text-sm"
          >
            ⌨️ No credit card required • 100% Free Forever
          </motion.p>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16"
        >
          <span className="gradient-text">Why Choose TypoMaster?</span>
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={item}
              whileHover={{ scale: 1.05, rotateZ: 1 }}
              className="card card-hover p-8 group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="card p-12 text-center">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, idx) => (
              <motion.div key={idx} variants={item}>
                <div className="text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="card p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 animate-pulse" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Ready to Level Up?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
              Join thousands of users improving their typing skills every day.
            </p>
            <Link to="/register" className="btn btn-primary text-lg px-10 py-4 inline-block">
              Get Started Now →
            </Link>
          </div>
        </motion.div>
      </section>
      <Footer />
    </>
  );
}

const features = [
  {
    icon: '⚡',
    title: 'Real-Time Analytics',
    description: 'Track WPM, accuracy, and progress with live feedback as you type.'
  },
  {
    icon: '🎮',
    title: 'Multiplayer Races',
    description: 'Challenge friends and compete on global leaderboards.'
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    description: 'View detailed statistics, achievements, and improvement over time.'
  },
  {
    icon: '🎯',
    title: 'Structured Practice',
    description: 'Practice modules targeting specific skills and weak points.'
  },
  {
    icon: '🏆',
    title: 'Gamification',
    description: 'Earn XP, unlock achievements, and level up your profile.'
  },
  {
    icon: '🌍',
    title: 'Multi-Language',
    description: 'Practice in English, Spanish, French, and more languages.'
  }
];

const stats = [
  { value: '10K+', label: 'Active Users' },
  { value: '1M+', label: 'Tests Completed' },
  { value: '50+', label: 'Countries' },
  { value: '100%', label: 'Free Forever' }
];
