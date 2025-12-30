import React from 'react';
import { useParams } from 'react-router-dom';
import { achievements } from '../utils/achievements';
import { AchievementCard } from '../components/ui/Gamification';

const stats = [
  { label: 'All-time WPM', value: '132' },
  { label: 'Accuracy', value: '98.4%' },
  { label: 'Tests completed', value: '427' },
  { label: 'Races won', value: '56' },
];

// Sample unlocked achievement IDs - replace with API data
const unlockedAchievements = new Set(['first-test', 'speed-demon', 'consistency']);

const activity = [
  { title: 'Completed a 3m test', meta: '128 WPM · 97.8% · 3m ago' },
  { title: 'Won a multiplayer race', meta: 'Lobby #482 · 145 WPM · 1h ago' },
  { title: 'Custom practice session', meta: 'Weak keys: Q/W/P · 4h ago' },
];

const friends = [
  { name: 'DevBuddy', status: 'Finished daily challenge (131 WPM)' },
  { name: 'DesignPal', status: 'Started beginner module 6' },
  { name: 'SwiftKeys', status: 'Won a race · 149 WPM' },
];

const ProfilePage: React.FC = () => {
  const { username } = useParams();

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-ink/70 p-8 text-textLight shadow-2xl backdrop-blur">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent to-secondary text-2xl font-bold text-ink shadow-lg">
            {(username || 'TM').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Profile</p>
            <h1 className="text-3xl font-bold">{username || 'TypoMaster'}</h1>
            <p className="text-slate-300">Joined on Jan 12, 2024 · Personal hub and activity.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-white/10 bg-ink/70 p-5 text-textLight shadow-xl">
            <p className="text-sm text-slate-300">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">Achievements</h3>
            <p className="mt-2 text-sm text-slate-300">
              {unlockedAchievements.size} of {achievements.length} unlocked
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {achievements.map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                  isUnlocked={unlockedAchievements.has(achievement.id)}
                />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">Activity Feed</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {activity.map((item) => (
                <li key={item.title} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="font-semibold text-textLight">{item.title}</p>
                  <p className="text-slate-300">{item.meta}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">Friends</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {friends.map((friend) => (
                <li key={friend.name} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="font-semibold text-textLight">{friend.name}</p>
                  <p className="text-slate-300">{friend.status}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
