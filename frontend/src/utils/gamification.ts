import { TestResult } from '../services/typingService';

export const calculateXP = (testResult: TestResult, currentStreak: number = 0): number => {
  let xp = 0;

  // Base XP for completion
  xp += 10;

  // Speed bonus
  if (testResult.wpm > 100) xp += 20;
  else if (testResult.wpm > 80) xp += 15;
  else if (testResult.wpm > 60) xp += 10;

  // Accuracy bonus
  if (testResult.accuracy > 98) xp += 15;
  else if (testResult.accuracy > 95) xp += 10;
  else if (testResult.accuracy > 90) xp += 5;

  // Consistency bonus
  if (testResult.consistency > 95) xp += 10;
  else if (testResult.consistency > 90) xp += 5;

  // Streak bonus (max 50 XP from streaks)
  xp += Math.min(currentStreak * 5, 50);

  return xp;
};

export const calculateLevel = (totalXP: number): number => {
  // Level formula: level = floor(sqrt(totalXP / 100))
  return Math.floor(Math.sqrt(totalXP / 100));
};

export const getXPForLevel = (level: number): number => {
  // XP required for level: xp = level^2 * 100
  return level * level * 100;
};

export const getXPProgress = (totalXP: number): { level: number; current: number; required: number; percentage: number } => {
  const level = calculateLevel(totalXP);
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForLevel(level + 1);
  const xpIntoLevel = totalXP - currentLevelXP;
  const xpNeededForNext = nextLevelXP - currentLevelXP;
  const percentage = Math.round((xpIntoLevel / xpNeededForNext) * 100);

  return {
    level,
    current: xpIntoLevel,
    required: xpNeededForNext,
    percentage,
  };
};
