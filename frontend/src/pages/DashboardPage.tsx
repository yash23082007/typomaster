import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { summarizeMetrics, calculateImprovement, TypingMetrics } from '../utils/typing';
import { ProgressCard, RecentSparkline } from '../components/ui/ProgressCard';
import ProgressChart from '../components/ui/ProgressChart';
import { getXPProgress } from '../utils/gamification';
import { LevelDisplay } from '../components/ui/Gamification';

const recentTests = [
  { label: '5m', wpm: 85, acc: 94 },
  { label: '1m', wpm: 78, acc: 92 },
  { label: '3m', wpm: 92, acc: 95 },
];

const quickActions = [
  { to: '/test', label: '1-min Test' },
  { to: '/practice', label: 'Practice' },
  { to: '/multiplayer', label: 'Race' },
];

// Placeholder recent metrics; replace with API data when available
const sampleMetrics: TypingMetrics[] = [
  { wpm: 85, accuracy: 95, consistency: 92, errors: [], duration: 60000, timestamp: new Date() },
  { wpm: 88, accuracy: 96, consistency: 93, errors: [], duration: 60000, timestamp: new Date() },
  { wpm: 90, accuracy: 97, consistency: 94, errors: [], duration: 60000, timestamp: new Date() },
  { wpm: 92, accuracy: 97, consistency: 94, errors: [], duration: 60000, timestamp: new Date() },
];

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const summaries = summarizeMetrics(sampleMetrics);
  const deltas = sampleMetrics.length > 1 ? calculateImprovement(sampleMetrics.at(-1)!, sampleMetrics.at(-2)!) : null;
  const totalXP = 1250; // TODO: fetch from API
  const xpProgress = getXPProgress(totalXP);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-ink/70 p-4 md:p-8 text-textLight shadow-2xl backdrop-blur">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Dashboard</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold">Welcome back, {user?.name || 'TypoMaster'}!</h2>
            <p className="text-sm md:text-base text-slate-300">Today's goal: 30 minutes focused practice.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">Streak</p>
            <p className="text-2xl font-bold">7 days</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <LevelDisplay
          level={xpProgress.level}
          currentXP={xpProgress.current}
          requiredXP={xpProgress.required}
          percentage={xpProgress.percentage}
        />
        <div className="rounded-2xl border border-white/10 bg-ink/70 p-5 text-textLight shadow-xl">
          <h3 className="text-lg font-semibold">Performance</h3>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <ProgressCard title="Avg WPM" value={`${summaries.avgWpm}`} delta={deltas?.wpmChange} />
            <ProgressCard title="Accuracy" value={`${summaries.avgAccuracy}%`} delta={deltas?.accuracyChange} />
            <ProgressCard title="Consistency" value={`${summaries.avgConsistency}%`} delta={deltas?.consistencyChange} />
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink/70 p-5 text-textLight shadow-xl">
          <h3 className="text-lg font-semibold">Recent tests</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {recentTests.map((t) => (
              <li key={t.label} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                <span>{t.wpm} WPM ({t.label})</span>
                <span className="text-slate-300">{t.acc}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink/70 p-5 text-textLight shadow-xl">
        <h3 className="text-lg font-semibold">Quick actions</h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {quickActions.map((a) => (
            <Link
              key={a.to}
              to={a.to}
              className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-textLight hover:border-white/30"
            >
              {a.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
        <h3 className="text-lg font-semibold">Progress chart</h3>
        <div className="mt-4 h-64">
          <ProgressChart data={sampleMetrics} metric="wpm" />
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
