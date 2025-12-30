import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { calculateAccuracy, calculateWPM } from '../utils/typing';

const heroSample = 'Master your typing speed with real-time feedback.';

const featureItems = [
  { title: 'Real-time testing', icon: '⚡', desc: 'Instant WPM and accuracy as you type.' },
  { title: 'Multiplayer races', icon: '🎮', desc: 'Race friends and the global leaderboard.' },
  { title: 'Progress tracking', icon: '📈', desc: 'History, streaks, and personal bests.' },
  { title: '100% free forever', icon: '🆓', desc: 'No paywalls, no ads. Just typing.' },
];

const testimonials = [
  {
    name: 'Alex P.',
    role: 'Frontend Engineer',
    quote: 'TypoMaster keeps me sharp between coding sessions. The live feedback is spot-on.',
  },
  {
    name: 'Mina R.',
    role: 'Student',
    quote: 'I jumped from 45 to 70 WPM in a month. The drills and tips really help.',
  },
];

const LandingPage: React.FC = () => {
  const [typed, setTyped] = useState('');
  const [cursor, setCursor] = useState(true);
  const [demoInput, setDemoInput] = useState('');
  const [start, setStart] = useState<number | null>(null);
  const [end, setEnd] = useState<number | null>(null);

  // Hero typing animation
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % (heroSample.length + 1);
      setTyped(heroSample.slice(0, i));
    }, 80);
    const cursorBlink = setInterval(() => setCursor((c) => !c), 500);
    return () => {
      clearInterval(interval);
      clearInterval(cursorBlink);
    };
  }, []);

  const demoStats = useMemo(() => {
    if (!start) return { wpm: 0, acc: 100 };
    const accuracy = calculateAccuracy(heroSample, demoInput);
    const endTime = end || Date.now();
    const wpm = calculateWPM(demoInput.length, endTime - start);
    return { wpm, acc: accuracy };
  }, [demoInput, start, end]);

  const handleDemoChange = (value: string) => {
    if (!start) setStart(Date.now());
    if (value.length >= heroSample.length) setEnd(Date.now());
    setDemoInput(value);
  };

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="grid gap-10 rounded-3xl border border-white/10 bg-ink/60 px-8 py-12 shadow-2xl backdrop-blur md:grid-cols-2">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Master Your Typing Speed</p>
          <h1 className="text-4xl font-black leading-tight text-textLight md:text-5xl">
            Precision first. Speed next. Become a TypoMaster.
          </h1>
          <p className="text-lg text-slate-200">
            Curated practice texts, real-time WPM and accuracy, multiplayer races, and zero distractions. Start fast or explore a live demo below.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/test"
              className="rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-3 text-white shadow-lg transition hover:translate-y-[-2px] hover:shadow-xl"
            >
              Start typing test
            </Link>
            <Link
              to="/register"
              className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-textLight transition hover:border-white/40 hover:bg-white/5"
            >
              Create account
            </Link>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-300">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
            100% free • No ads • Save your progress
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-inner">
            <p className="mono text-base text-textLight">
              {typed}
              <span className={`ml-[1px] inline-block h-5 w-[2px] bg-accent align-middle ${cursor ? 'opacity-100' : 'opacity-20'}`} />
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-full space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-sm leading-relaxed text-slate-200 shadow-inner">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent">Live demo</p>
              <p className="mono text-base text-textLight">{heroSample}</p>
            </div>
            <textarea
              value={demoInput}
              onChange={(e) => handleDemoChange(e.target.value)}
              placeholder="Try typing here..."
              className="mono w-full rounded-xl border border-white/10 bg-ink/70 px-4 py-3 text-textLight shadow focus:border-accent focus:outline-none"
              rows={4}
            />
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-white/10 bg-ink/70 p-3 text-center">
                <p className="text-slate-400">WPM</p>
                <p className="text-2xl font-bold text-textLight">{demoStats.wpm}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-ink/70 p-3 text-center">
                <p className="text-slate-400">Accuracy</p>
                <p className="text-2xl font-bold text-textLight">{demoStats.acc}%</p>
              </div>
            </div>
            <p className="text-slate-300 text-xs">No account needed. Reset by clearing the box.</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="rounded-3xl border border-white/10 bg-ink/60 p-8 shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Why TypoMaster</p>
        <h2 className="mt-2 text-3xl font-bold text-textLight">Built for precision and speed</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featureItems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-textLight shadow hover:border-white/30"
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="rounded-3xl border border-white/10 bg-ink/60 p-8 shadow-2xl backdrop-blur">
        <div className="grid gap-8 md:grid-cols-[1.2fr,1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">About</p>
            <h2 className="mt-2 text-3xl font-bold text-textLight">A complete typing mastery platform</h2>
            <p className="mt-3 text-slate-200">
              TypoMaster is built to turn practice into progress: a fast, dark-themed experience with structured learning,
              rich analytics, and multiplayer races—all 100% free. Modern React + TypeScript + Tailwind keep it quick,
              while data-driven insights help you improve with purpose.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />Advanced typing analytics and progress tracking</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />Real-time multiplayer competition</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />Structured learning with gamification</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />Responsive, engaging design with zero ads</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200 shadow">
            <h3 className="text-lg font-semibold text-textLight">Why it matters</h3>
            <p className="mt-2">Typing isn&apos;t just speed—it&apos;s accuracy, rhythm, and confidence. TypoMaster combines real-time feedback with habit-building streaks and community races to keep you motivated.</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-ink/70 p-4 text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-accent">Engagement</p>
                <p className="text-2xl font-bold text-textLight">+42%</p>
                <p className="text-slate-400 text-xs">Average session lift with races</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-ink/70 p-4 text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-accent">Skill gain</p>
                <p className="text-2xl font-bold text-textLight">+18 WPM</p>
                <p className="text-slate-400 text-xs">Median improvement in 4 weeks</p>
              </div>
            </div>
            <p className="mt-4 text-slate-300 text-xs">Numbers shown for illustration; connect your data to see your personal lift.</p>
          </div>
        </div>
      </section>

      {/* Unique selling points */}
      <section className="rounded-3xl border border-white/10 bg-ink/60 p-8 shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Why choose TypoMaster</p>
        <h2 className="mt-2 text-3xl font-bold text-textLight">Unique selling points</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[{
            title: '100% Free Forever',
            desc: 'No payments, no ads, no limitations.',
          }, {
            title: 'Professional Analytics',
            desc: 'Advanced typing insights and trends.',
          }, {
            title: 'Real Multiplayer',
            desc: 'Live competition with real people.',
          }, {
            title: 'Structured Learning',
            desc: 'Progressive practice modules with goals.',
          }, {
            title: 'Developer Focus',
            desc: 'Code typing practice and syntax drills.',
          }, {
            title: 'Beautiful Design',
            desc: 'Premium UI/UX with dark-first styling.',
          }, {
            title: 'Open Platform',
            desc: 'Future API access for developers.',
          }].map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-textLight shadow">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Competitive advantages */}
      <section className="rounded-3xl border border-white/10 bg-ink/60 p-8 shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Competitive edge</p>
        <h2 className="mt-2 text-3xl font-bold text-textLight">How we compare</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[{
            name: 'vs. 10FastFingers',
            edge: 'Better analytics, multiplayer',
          }, {
            name: 'vs. MonkeyType',
            edge: 'More features, better UI',
          }, {
            name: 'vs. Keybr',
            edge: 'More engaging, gamified experience',
          }, {
            name: 'vs. Typing.com',
            edge: 'Free, modern, developer-friendly',
          }].map((row) => (
            <div key={row.name} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-textLight shadow">
              <h3 className="text-lg font-semibold">{row.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{row.edge}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="rounded-3xl border border-white/10 bg-ink/60 p-8 shadow-2xl backdrop-blur">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Trusted by typists</p>
            <h2 className="mt-2 text-3xl font-bold text-textLight">Millions of tests. Zero ads.</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 text-textLight">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <p className="text-3xl font-bold">2.4M+</p>
                <p className="text-slate-300 text-sm">Tests completed</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <p className="text-3xl font-bold">120k</p>
                <p className="text-slate-300 text-sm">Active racers</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="rounded-full border border-white/15 px-3 py-1">Secure by design</span>
              <span className="rounded-full border border-white/15 px-3 py-1">No ads</span>
              <span className="rounded-full border border-white/15 px-3 py-1">Export your data</span>
            </div>
          </div>
          <div className="space-y-4">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-textLight shadow">
                <p className="text-slate-200">“{t.quote}”</p>
                <p className="mt-3 text-sm text-slate-400">{t.name} • {t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="rounded-3xl border border-white/10 bg-ink/70 p-8 text-slate-200 shadow-2xl backdrop-blur">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-bold text-textLight">TypoMaster</h3>
            <p className="mt-2 text-sm text-slate-400">Master your typing speed with precision tools and zero distractions.</p>
          </div>
          <div>
            <h4 className="font-semibold text-textLight">Quick links</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/test" className="hover:text-white">Typing Test</Link></li>
              <li><Link to="/leaderboard" className="hover:text-white">Leaderboard</Link></li>
              <li><Link to="/practice" className="hover:text-white">Practice</Link></li>
              <li><Link to="/dashboard" className="hover:text-white">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-textLight">Newsletter</h4>
            <p className="mt-2 text-sm text-slate-400">Get new drills and tips in your inbox.</p>
            <form className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/10 bg-ink/80 px-3 py-2 text-sm text-textLight focus:border-accent focus:outline-none"
              />
              <button
                type="button"
                className="rounded-lg bg-gradient-to-r from-primary to-secondary px-3 py-2 text-sm font-semibold text-white shadow"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} TypoMaster. All rights reserved.</span>
          <span className="text-slate-400">
            Crafted with 💜 by{' '}
            <span className="font-semibold text-accent">Yash Vijay</span>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
