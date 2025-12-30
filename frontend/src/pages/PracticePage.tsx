import React from 'react';

const tracks = [
  {
    title: 'Beginner Course',
    meta: '10 lessons',
    items: ['Home row fundamentals', 'Finger positioning', 'Basic words and sentences'],
  },
  {
    title: 'Intermediate Drills',
    meta: '15 exercises',
    items: ['Common letter combinations', 'Speed building', 'Accuracy improvement'],
  },
  {
    title: 'Advanced Challenges',
    meta: '20 tests',
    items: ['Special characters', 'Code typing', 'Speed endurance'],
  },
];

const customPractice = ['Weak key targeting', 'Personal text import', 'Goal-based sessions'];

const PracticePage: React.FC = () => {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-ink/70 p-8 text-textLight shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Practice</p>
        <h1 className="mt-2 text-3xl font-bold">Structured learning path</h1>
        <p className="text-slate-300">Progress from fundamentals to endurance with curated modules, then dial in with custom practice.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {tracks.map((track) => (
          <div key={track.title} className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span className="uppercase tracking-[0.2em] text-accent">{track.title}</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-textLight">{track.meta}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {track.items.map((item) => (
                <li key={item} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="mt-5 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-textLight hover:border-accent">
              Start module
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink/70 p-6 text-textLight shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Custom practice</p>
            <h3 className="text-xl font-bold">Target your weak spots</h3>
            <p className="text-slate-300">Bring your own text, set goals, and drill specific keys.</p>
          </div>
          <button className="rounded-lg border border-white/20 bg-accent/20 px-4 py-2 text-sm font-semibold text-textLight hover:border-accent">
            Create session
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {customPractice.map((item) => (
            <div key={item} className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
              <p className="font-semibold text-textLight">{item}</p>
              <p className="mt-1 text-slate-300">Configure time, difficulty, and repetition goals.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticePage;
