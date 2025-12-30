export type AchievementCriteria = {
  testsCompleted?: number;
  wpm?: number;
  accuracy?: number;
  streak?: number;
  racesWon?: number;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  criteria: AchievementCriteria;
  unlockedAt?: Date;
};

export const achievements: Achievement[] = [
  {
    id: 'first-test',
    title: 'First Steps',
    description: 'Complete your first typing test',
    icon: '🎯',
    criteria: { testsCompleted: 1 },
  },
  {
    id: 'speed-demon',
    title: 'Speed Demon',
    description: 'Achieve 100 WPM in a timed test',
    icon: '⚡',
    criteria: { wpm: 100 },
  },
  {
    id: 'accuracy-master',
    title: 'Accuracy Master',
    description: 'Complete a test with 99%+ accuracy',
    icon: '🎯',
    criteria: { accuracy: 99 },
  },
  {
    id: 'consistency',
    title: 'Consistency',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    criteria: { streak: 7 },
  },
  {
    id: 'race-champion',
    title: 'Race Champion',
    description: 'Win 10 multiplayer races',
    icon: '🏆',
    criteria: { racesWon: 10 },
  },
  {
    id: 'century-club',
    title: 'Century Club',
    description: 'Complete 100 typing tests',
    icon: '💯',
    criteria: { testsCompleted: 100 },
  },
];

export const checkAchievement = (achievement: Achievement, userStats: any): boolean => {
  const { criteria } = achievement;
  
  if (criteria.testsCompleted && userStats.testsCompleted < criteria.testsCompleted) {
    return false;
  }
  if (criteria.wpm && userStats.maxWpm < criteria.wpm) {
    return false;
  }
  if (criteria.accuracy && userStats.maxAccuracy < criteria.accuracy) {
    return false;
  }
  if (criteria.streak && userStats.currentStreak < criteria.streak) {
    return false;
  }
  if (criteria.racesWon && userStats.racesWon < criteria.racesWon) {
    return false;
  }
  
  return true;
};
