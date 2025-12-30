import React from 'react';
import { TypingMetrics } from '../../utils/typing';

interface ProgressCardProps {
  title: string;
  value: string;
  delta?: number;
  helpText?: string;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({ title, value, delta, helpText }) => {
  const deltaColor = delta == null ? '' : delta >= 0 ? 'text-emerald-400' : 'text-rose-400';
  const deltaPrefix = delta == null ? '' : delta > 0 ? '+' : '';
  return (
    <div className="rounded-2xl border border-white/10 bg-ink/70 p-4 text-textLight shadow">
      <p className="text-xs uppercase tracking-[0.2em] text-accent">{title}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <p className="text-2xl font-bold">{value}</p>
        {delta != null && (
          <span className={`text-sm font-semibold ${deltaColor}`}>
            {deltaPrefix}
            {delta.toFixed(1)}%
          </span>
        )}
      </div>
      {helpText && <p className="mt-1 text-xs text-slate-400">{helpText}</p>}
    </div>
  );
};

interface RecentSparklineProps {
  data: TypingMetrics[];
  metric: 'wpm' | 'accuracy';
}

export const RecentSparkline: React.FC<RecentSparklineProps> = ({ data, metric }) => {
  if (!data.length) return <p className="text-sm text-slate-400">No data yet</p>;
  const values = data.map((d) => d[metric]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(max - min, 1);
  return (
    <div className="flex items-end gap-1" aria-label={`Recent ${metric} trend`}>
      {values.map((v, idx) => {
        const height = 24 + ((v - min) / range) * 32; // 24-56px range
        return (
          <div
            key={idx}
            className="w-2 rounded-sm bg-gradient-to-t from-secondary to-primary"
            style={{ height }}
          />
        );
      })}
    </div>
  );
};
