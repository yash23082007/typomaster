export const calculateWPM = (chars: number, elapsedMs: number) => {
  const minutes = Math.max(elapsedMs / 60000, 1 / 60);
  return Math.max(0, Math.round(chars / 5 / minutes));
};

export const calculateAccuracy = (expected: string, actual: string) => {
  const correct = expected.split('').filter((ch, i) => actual[i] === ch).length;
  return Math.max(0, Math.round((correct / Math.max(expected.length, 1)) * 100));
};

export type ErrorDistribution = {
  key: string;
  count: number;
};

export type TypingMetrics = {
  wpm: number;
  accuracy: number;
  consistency: number;
  errors: ErrorDistribution[];
  duration: number; // milliseconds
  timestamp: Date;
};

export const calculateImprovement = (current: TypingMetrics, previous: TypingMetrics) => {
  const safePrevWpm = previous.wpm || 1; // avoid divide-by-zero
  const wpmChange = ((current.wpm - safePrevWpm) / safePrevWpm) * 100;
  const accuracyChange = current.accuracy - previous.accuracy;
  const consistencyChange = current.consistency - previous.consistency;
  return {
    wpmChange,
    accuracyChange,
    consistencyChange,
    durationChange: current.duration - previous.duration,
  };
};

export const summarizeMetrics = (sessions: TypingMetrics[]) => {
  if (!sessions.length) {
    return {
      avgWpm: 0,
      avgAccuracy: 0,
      avgConsistency: 0,
      totalDuration: 0,
      recent: [],
    };
  }
  const recent = sessions.slice(-7);
  const totalDuration = sessions.reduce((sum, s) => sum + s.duration, 0);
  const avg = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
  return {
    avgWpm: Math.round(avg(sessions.map((s) => s.wpm))),
    avgAccuracy: Math.round(avg(sessions.map((s) => s.accuracy))),
    avgConsistency: Math.round(avg(sessions.map((s) => s.consistency))),
    totalDuration,
    recent,
  };
};
