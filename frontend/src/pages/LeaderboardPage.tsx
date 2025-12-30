import React, { useMemo, useState } from 'react';

const categories = [
  'Global All-Time',
  'Daily Challenge',
  'Weekly Competition',
  'Friends',
  'Language Specific',
] as const;

type Leader = { rank: number; player: string; wpm: number; accuracy: number; tests: number; you?: boolean };

const sampleData: Record<(typeof categories)[number], Leader[]> = {
  'Global All-Time': [
    { rank: 1, player: 'ProTyper', wpm: 158, accuracy: 99.2, tests: 1248 },
    { rank: 2, player: 'SpeedMaster', wpm: 152, accuracy: 98.7, tests: 892 },
    { rank: 3, player: 'CodeWizard', wpm: 148, accuracy: 99.5, tests: 567 },
    { rank: 24, player: 'You', wpm: 124, accuracy: 97.4, tests: 89, you: true },
  ],
  'Daily Challenge': [
    { rank: 1, player: 'SwiftKeys', wpm: 142, accuracy: 98.9, tests: 6 },
    { rank: 2, player: 'KPMonk', wpm: 139, accuracy: 98.1, tests: 4 },
    { rank: 7, player: 'You', wpm: 118, accuracy: 97.2, tests: 3, you: true },
  ],
  'Weekly Competition': [
    { rank: 1, player: 'ProTyper', wpm: 154, accuracy: 99.0, tests: 32 },
    { rank: 2, player: 'NimbleHands', wpm: 149, accuracy: 98.6, tests: 28 },
    { rank: 12, player: 'You', wpm: 122, accuracy: 97.0, tests: 18, you: true },
  ],
  Friends: [
    { rank: 1, player: 'DevBuddy', wpm: 136, accuracy: 98.3, tests: 210 },
    { rank: 2, player: 'DesignPal', wpm: 118, accuracy: 96.5, tests: 154 },
    { rank: 3, player: 'You', wpm: 124, accuracy: 97.4, tests: 89, you: true },
  ],
  'Language Specific': [
    { rank: 1, player: 'LinguaAce', wpm: 142, accuracy: 99.1, tests: 402 },
    { rank: 2, player: 'TypeFr', wpm: 136, accuracy: 98.4, tests: 380 },
    { rank: 4, player: 'You', wpm: 121, accuracy: 97.0, tests: 210, you: true },
  ],
};

const LeaderboardPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('Global All-Time');

  const rows = useMemo(() => sampleData[activeCategory] || [], [activeCategory]);
  const yourRow = rows.find((r) => r.you);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-ink/70 p-8 text-textLight shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Leaderboards</p>
        <h1 className="mt-2 text-3xl font-bold">Climb the rankings</h1>
        <p className="text-slate-300">Compare across categories: global, daily, weekly, friends, and language-specific.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-lg border px-3 py-2 text-sm font-semibold ${
              activeCategory === cat
                ? 'border-accent bg-accent/20 text-textLight'
                : 'border-white/15 bg-white/5 text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
          <span>Category: <strong className="text-textLight">{activeCategory}</strong></span>
          {yourRow && (
            <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-textLight">
              Your position: #{yourRow.rank}
            </span>
          )}
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-white/10 text-sm">
            <thead className="text-left text-slate-300">
              <tr>
                <th className="py-2 pr-4">Rank</th>
                <th className="py-2 pr-4">Player</th>
                <th className="py-2 pr-4">WPM</th>
                <th className="py-2 pr-4">Accuracy</th>
                <th className="py-2 pr-4">Tests</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-200">
              {rows.map((row) => (
                <tr
                  key={`${row.player}-${row.rank}`}
                  className={row.you ? 'bg-accent/10 font-semibold text-textLight' : ''}
                >
                  <td className="py-2 pr-4">{row.rank}</td>
                  <td className="py-2 pr-4">{row.player}</td>
                  <td className="py-2 pr-4">{row.wpm}</td>
                  <td className="py-2 pr-4">{row.accuracy.toFixed(1)}%</td>
                  <td className="py-2 pr-4">{row.tests.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default LeaderboardPage;
