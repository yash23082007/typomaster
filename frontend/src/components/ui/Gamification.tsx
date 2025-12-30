import React from 'react';
import { Achievement } from '../../utils/achievements';

interface AchievementCardProps {
  achievement: Achievement;
  isUnlocked: boolean;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ achievement, isUnlocked }) => {
  return (
    <div
      className={`rounded-2xl border p-4 transition-all ${
        isUnlocked
          ? 'border-accent bg-accent/10 shadow-lg'
          : 'border-white/10 bg-white/5 opacity-60 grayscale'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="text-3xl">{achievement.icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-textLight">{achievement.title}</h4>
            {isUnlocked && (
              <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-ink">
                ✓
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-300">{achievement.description}</p>
          {isUnlocked && achievement.unlockedAt && (
            <p className="mt-2 text-xs text-slate-400">
              Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

interface LevelDisplayProps {
  level: number;
  currentXP: number;
  requiredXP: number;
  percentage: number;
}

export const LevelDisplay: React.FC<LevelDisplayProps> = ({ level, currentXP, requiredXP, percentage }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink/70 p-5 text-textLight shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Level</p>
          <p className="mt-1 text-4xl font-bold">{level}</p>
        </div>
        <div className="rounded-full bg-gradient-to-br from-accent to-secondary p-4 text-2xl font-bold text-ink shadow-lg">
          {level}
        </div>
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between text-sm text-slate-300">
          <span>{currentXP} XP</span>
          <span>{requiredXP} XP</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="mt-2 text-center text-xs text-slate-400">{percentage}% to next level</p>
      </div>
    </div>
  );
};

interface XPGainToastProps {
  xpGained: number;
  onClose: () => void;
}

export const XPGainToast: React.FC<XPGainToastProps> = ({ xpGained, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce rounded-xl border border-accent bg-accent/20 px-5 py-3 shadow-2xl backdrop-blur">
      <p className="font-bold text-textLight">
        +{xpGained} XP <span className="text-accent">✨</span>
      </p>
    </div>
  );
};
