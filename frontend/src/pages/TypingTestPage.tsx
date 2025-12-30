import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import MobileKeyboard from '../components/MobileKeyboard';
import { useGestures } from '../hooks/useGestures';
import { useIsMobile } from '../hooks/useMobile';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

type PracticeText = {
  _id?: string;
  title: string;
  body: string;
  difficulty?: string;
};

const modes = ['time', 'words', 'quote', 'custom'] as const;
const durations = [15, 30, 60];
const difficulties = ['Casual', 'Competitive', 'Marathon'];

const TypingTestPage: React.FC = () => {
  const { token } = useAuth();
  const [text, setText] = useState<PracticeText | null>(null);
  const [input, setInput] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<(typeof modes)[number]>('time');
  const [duration, setDuration] = useState<number>(60);
  const [difficulty, setDifficulty] = useState('Casual');
  const [visual, setVisual] = useState({ rainbow: true, confetti: true, focus: false });
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const isMobile = useIsMobile();
  const [fontSize, setFontSize] = useState(18);
  const modes = ['time', 'words', 'quote', 'custom'];

  const gestureHandlers = useGestures({
    onSwipeLeft: () => {
      const currentIndex = modes.indexOf(mode);
      const nextIndex = (currentIndex + 1) % modes.length;
      setMode(modes[nextIndex]);
    },
    onSwipeRight: () => {
      const currentIndex = modes.indexOf(mode);
      const prevIndex = (currentIndex - 1 + modes.length) % modes.length;
      setMode(modes[prevIndex]);
    },
    onTap: () => inputRef.current?.focus(),
    onLongPress: () => {
      setInput('');
      setStartedAt(null);
      setFinishedAt(null);
    },
    onPinch: (scale: number) => {
      const newSize = Math.max(12, Math.min(24, 18 * scale));
      setFontSize(newSize);
    },
  });

  const fetchText = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await axios.get(`${API_URL}/texts/random`, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      setText(res.data.text);
      setInput('');
      setStartedAt(null);
      setFinishedAt(null);
    } catch (err: any) {
      const message = err?.response?.data?.message || 'Failed to load practice text';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchText();
  }, [fetchText]);

  const handleChange = useCallback(
    (value: string) => {
      if (!startedAt) {
        setStartedAt(Date.now());
      }
      if (text && value.length >= text.body.length) {
        setFinishedAt(Date.now());
      }
      setInput(value);
    },
    [startedAt, text]
  );

  const handleMobileKeyPress = useCallback(
    (key: string) => {
      if (key === 'Backspace') {
        handleChange(input.slice(0, -1));
      } else if (key === 'Enter') {
        // Optional: handle enter
      } else {
        handleChange(input + key);
      }
    },
    [handleChange, input]
  );

  const stats = useMemo(() => {
    if (!text) return { accuracy: 0, wpm: 0, errors: 0 };
    const correctChars = text.body.split('').filter((char, idx) => input[idx] === char).length;
    const totalChars = Math.max(text.body.length, 1);
    const accuracy = Math.max(0, Math.round((correctChars / totalChars) * 100));
    const endTime = finishedAt || startedAt || Date.now();
    const minutes = Math.max(((startedAt ? endTime - startedAt : 0) || 1) / 60000, 1 / 60);
    const wordsTyped = input.trim().split(/\s+/).filter(Boolean).length;
    const wpm = Math.max(0, Math.round(wordsTyped / minutes));
    const errors = Math.max(0, input.length - correctChars);
    return { accuracy, wpm, errors };
  }, [finishedAt, input, startedAt, text]);

  const highlightedText = useMemo(() => {
    if (!text) return 'Fetching practice text...';
    return text.body.split('').map((char, idx) => {
      const typedChar = input[idx];
      const isCorrect = typedChar === char;
      const isCurrent = idx === input.length;
      const base = 'px-0.5';
      if (typedChar == null) {
        return (
          <span key={idx} className={`${base} ${isCurrent ? 'bg-accent/30' : ''}`}>
            {char}
          </span>
        );
      }
      if (isCorrect) {
        return (
          <span key={idx} className={`${base} text-emerald-500`}>
            {char}
          </span>
        );
      }
      return (
        <span key={idx} className={`${base} text-red-500 underline decoration-red-500/60`}>
          {char}
        </span>
      );
    });
  }, [input, text]);

  return (
    <section className="space-y-6 pb-32 md:pb-6">
      <div className="rounded-2xl border border-white/10 bg-ink/70 p-4 md:p-8 text-textLight shadow-2xl backdrop-blur">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Typing test</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold">Refine speed, focus, and flow</h2>
            <p className="text-sm md:text-base text-slate-300">Configure your mode, then lock in and type with precision.</p>
          </div>
          <button
            onClick={fetchText}
            className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-textLight hover:border-white/40 w-full md:w-auto"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'New prompt'}
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px,1fr,260px]">
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-ink/70 p-4 text-textLight shadow-xl">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Mode</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {modes.map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`rounded-lg border px-3 py-1 text-sm capitalize ${
                    mode === m ? 'border-accent bg-accent/20 text-textLight' : 'border-white/15 bg-white/5 text-slate-200'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-ink/70 p-4 text-textLight shadow-xl">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Settings</h3>
            <div className="mt-3 space-y-3 text-sm text-slate-200">
              <div className="flex items-center justify-between">
                <span>Duration</span>
                <div className="flex gap-2">
                  {durations.map((d) => (
                    <button
                      key={d}
                      onClick={() => setDuration(d)}
                      className={`rounded-lg px-3 py-1 ${duration === d ? 'bg-accent/20 text-textLight' : 'bg-white/5'}`}
                    >
                      {d}s
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>Difficulty</span>
                <div className="flex gap-2">
                  {difficulties.map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d)}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                        difficulty === d ? 'bg-accent/20 text-textLight' : 'bg-white/5'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-ink/70 p-4 text-textLight shadow-xl">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Visuals</h3>
            <div className="mt-3 space-y-2 text-sm text-slate-200">
              {Object.entries(visual).map(([key, value]) => (
                <label key={key} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => setVisual((v) => ({ ...v, [key]: !v[key as keyof typeof v] }))}
                    className="h-4 w-4 rounded border-white/20 bg-transparent text-accent"
                  />
                  <span className="capitalize">{key}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4" {...gestureHandlers}>
          {isMobile && (
            <div className="rounded-lg border border-accent/30 bg-accent/10 p-3 text-xs text-textLight">
              <p className="font-semibold mb-1">✨ Gesture Controls:</p>
              <ul className="space-y-0.5 opacity-90">
                <li>← Swipe → Switch modes</li>
                <li>👆 Tap: Focus input</li>
                <li>⏱️ Long press: Reset test</li>
                <li>🤏 Pinch: Adjust font size</li>
              </ul>
            </div>
          )}
          <div className="rounded-xl border border-white/10 bg-ink/70 p-5 text-textLight shadow-xl">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Mode: <strong className="text-textLight">{mode}</strong></span>
              <span>Timer: {duration}s</span>
            </div>
            <div className="mt-4 rounded-lg border border-white/10 bg-ink/80 p-4 font-mono leading-7 text-slate-200" style={{ fontSize: `${fontSize}px` }}>
              {highlightedText}
            </div>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => handleChange(e.target.value)}
              onFocus={() => {
                if (!startedAt) setStartedAt(Date.now());
              }}
              placeholder="Start typing the prompt here..."
              className="mt-4 w-full rounded-lg border border-white/15 bg-white/5 p-3 font-mono text-textLight placeholder:text-slate-500 focus:border-accent focus:outline-none"
              rows={6}
              disabled={loading || !text}
            />
            <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
              <span>Progress: {Math.min(100, Math.round((input.length / (text?.body.length || 1)) * 100))}%</span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setInput('');
                    setStartedAt(null);
                    setFinishedAt(null);
                  }}
                  className="rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-textLight hover:border-accent"
                  disabled={!input}
                >
                  Reset
                </button>
                <button
                  onClick={() => inputRef.current?.focus()}
                  className="rounded-lg border border-white/20 bg-accent/20 px-3 py-1 text-xs font-semibold text-textLight"
                >
                  Refocus
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-ink/70 p-4 text-textLight shadow-xl">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Live stats</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              <li className="flex items-center justify-between"><span>WPM</span><strong>{stats.wpm}</strong></li>
              <li className="flex items-center justify-between"><span>Accuracy</span><strong>{stats.accuracy}%</strong></li>
              <li className="flex items-center justify-between"><span>Errors</span><strong>{stats.errors}</strong></li>
              <li className="flex items-center justify-between"><span>Raw keys</span><strong>{input.length}</strong></li>
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-ink/70 p-4 text-textLight shadow-xl">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Session notes</h3>
            <p className="mt-2 text-sm text-slate-300">
              Focus on light keystrokes, steady breathing, and glance at the next 2-3 words. Accuracy first; speed follows.
            </p>
          </div>
        </div>
      </div>

      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 z-50">
          <MobileKeyboard onKeyPress={handleMobileKeyPress} disabled={loading || !text} />
        </div>
      )}
    </section>
  );
};

export default TypingTestPage;
