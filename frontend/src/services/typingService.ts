import { api } from './api';

export type TestConfig = {
  mode: 'time' | 'words' | 'quote' | 'custom';
  duration?: number;
  wordCount?: number;
  difficulty?: string;
};

export type TestResult = {
  testId?: string;
  wpm: number;
  accuracy: number;
  consistency: number;
  errors: Array<{ key: string; count: number }>;
  duration: number;
  startedAt: string;
  finishedAt: string;
};

export const typingService = {
  startTest: async (config: TestConfig) => {
    const res = await api.post('/tests/start', config);
    return res.data;
  },
  submitResult: async (result: TestResult) => {
    const res = await api.post('/tests/submit', result);
    return res.data;
  },
  getHistory: async (userId: string, page = 1) => {
    const res = await api.get(`/users/${userId}/tests`, { params: { page } });
    return res.data;
  },
};
