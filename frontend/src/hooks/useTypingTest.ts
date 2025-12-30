import { useMemo, useState } from 'react';

export const useTypingTest = (text: string) => {
  const [input, setInput] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);

  const stats = useMemo(() => {
    if (!text || !startedAt) return { accuracy: 100, wpm: 0 };
    const correct = text.split('').filter((ch, i) => input[i] === ch).length;
    const accuracy = Math.max(0, Math.round((correct / Math.max(text.length, 1)) * 100));
    const end = finishedAt || Date.now();
    const minutes = Math.max((end - startedAt) / 60000, 1 / 60);
    const words = input.trim().split(/\s+/).filter(Boolean).length;
    const wpm = Math.max(0, Math.round(words / minutes));
    return { accuracy, wpm };
  }, [text, input, startedAt, finishedAt]);

  const updateInput = (value: string) => {
    if (!startedAt) setStartedAt(Date.now());
    if (value.length >= text.length) setFinishedAt(Date.now());
    setInput(value);
  };

  const reset = () => {
    setInput('');
    setStartedAt(null);
    setFinishedAt(null);
  };

  return { input, updateInput, stats, reset };
};
