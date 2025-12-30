import React, { useState } from 'react';

const SettingsPage: React.FC = () => {
  const [layout, setLayout] = useState<'QWERTY' | 'DVORAK' | 'COLEMAK'>('QWERTY');
  const [toggles, setToggles] = useState({
    sound: true,
    visual: true,
    autoRestart: false,
    emailNotifications: true,
    browserNotifications: false,
    friendRequests: true,
    profilePublic: true,
    dataSharing: false,
    activityPrivate: false,
    emailPreferences: true,
  });

  const toggle = (key: keyof typeof toggles) =>
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-ink/70 p-8 text-textLight shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Settings</p>
        <h1 className="mt-2 text-3xl font-bold">Tune your TypoMaster experience</h1>
        <p className="text-slate-300">Account, typing preferences, privacy, and notifications—all in one place.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">Account Settings</h3>
            <div className="mt-4 space-y-4 text-sm text-slate-200">
              <div>
                <p className="text-textLight font-semibold">Profile information</p>
                <p className="text-slate-300">Edit display name, avatar, and bio.</p>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Email preferences</p>
                  <p className="text-slate-300">Product updates and summaries.</p>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={toggles.emailPreferences}
                    onChange={() => toggle('emailPreferences')}
                    className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                  />
                  <span>Enabled</span>
                </label>
              </div>
              <div>
                <p className="font-semibold text-textLight">Password change</p>
                <p className="text-slate-300">Update your password regularly for security.</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">Typing Preferences</h3>
            <div className="mt-4 space-y-4 text-sm text-slate-200">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Keyboard layout</p>
                  <p className="text-slate-300">Choose QWERTY, DVORAK, or COLEMAK.</p>
                </div>
                <select
                  value={layout}
                  onChange={(e) => setLayout(e.target.value as typeof layout)}
                  className="rounded-lg border border-white/20 bg-ink/60 px-3 py-2 text-textLight focus:border-accent focus:outline-none"
                >
                  <option value="QWERTY">QWERTY</option>
                  <option value="DVORAK">DVORAK</option>
                  <option value="COLEMAK">COLEMAK</option>
                </select>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Sound effects</p>
                  <p className="text-slate-300">Enable keypress audio cues.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.sound}
                  onChange={() => toggle('sound')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Visual feedback</p>
                  <p className="text-slate-300">Highlight correctness and caret.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.visual}
                  onChange={() => toggle('visual')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Auto-restart</p>
                  <p className="text-slate-300">Automatically restart when time ends.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.autoRestart}
                  onChange={() => toggle('autoRestart')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">Privacy Controls</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Profile visibility</p>
                  <p className="text-slate-300">Public profile for leaderboards and races.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.profilePublic}
                  onChange={() => toggle('profilePublic')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Data sharing</p>
                  <p className="text-slate-300">Share anonymized stats to improve features.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.dataSharing}
                  onChange={() => toggle('dataSharing')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Activity privacy</p>
                  <p className="text-slate-300">Hide recent tests from feed.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.activityPrivate}
                  onChange={() => toggle('activityPrivate')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">Notification Settings</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Email notifications</p>
                  <p className="text-slate-300">Test summaries and weekly recaps.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.emailNotifications}
                  onChange={() => toggle('emailNotifications')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Browser notifications</p>
                  <p className="text-slate-300">Race invites and session reminders.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.browserNotifications}
                  onChange={() => toggle('browserNotifications')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-semibold text-textLight">Friend requests</p>
                  <p className="text-slate-300">Allow others to add you.</p>
                </div>
                <input
                  type="checkbox"
                  checked={toggles.friendRequests}
                  onChange={() => toggle('friendRequests')}
                  className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SettingsPage;
