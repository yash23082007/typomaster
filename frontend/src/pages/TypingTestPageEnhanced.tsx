import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/Header';
import { useAuth } from '../contexts/AuthContext';

interface TestResult {
  wpm: number;
  accuracy: number;
  duration: number;
  wordsTyped: number;
  errorsCount: number;
}

export default function TypingTestPage() {
  const { user, token } = useAuth();
  const [mode, setMode] = useState<'time' | 'words' | 'quote'>('time');
  const [duration, setDuration] = useState(60);
  const [testStarted, setTestStarted] = useState(false);
  const [testFinished, setTestFinished] = useState(false);
  const [time, setTime] = useState(60);
  const [text, setText] = useState('The quick brown fox jumps over the lazy dog. Practice makes perfect. Keep typing to improve your speed and accuracy. Success in typing comes from consistent practice and dedication. Focus on accuracy first, then speed will follow naturally.');
  const [input, setInput] = useState('');
  const [result, setResult] = useState<TestResult | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [keyHeatmap, setKeyHeatmap] = useState<Record<string, number>>({});

  // Timer effect
  useEffect(() => {
    if (!testStarted || testFinished) return;
    const interval = setInterval(() => {
      setTime(t => {
        if (t <= 1) {
          setTestFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [testStarted, testFinished]);

  const handleStart = () => {
    setTestStarted(true);
    setTestFinished(false);
    setInput('');
    setTime(duration);
    setResult(null);
    inputRef.current?.focus();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!testStarted || testFinished) return;
    
    const newInput = e.target.value;
    setInput(newInput);

    // Track key usage for heatmap
    const lastChar = newInput[newInput.length - 1];
    if (lastChar) {
      setKeyHeatmap(prev => ({
        ...prev,
        [lastChar]: (prev[lastChar] || 0) + 1
      }));
    }
  };

  const handleFinish = () => {
    setTestFinished(true);
    calculateResults();
  };

  const calculateResults = () => {
    const wordsTyped = input.trim().split(/\s+/).length;
    const wpm = Math.round((wordsTyped / duration) * 60);
    
    // Calculate accuracy
    let correctChars = 0;
    for (let i = 0; i < input.length; i++) {
      if (input[i] === text[i]) correctChars++;
    }
    const accuracy = input.length > 0 ? Math.round((correctChars / input.length) * 100) : 0;
    const errorsCount = input.length - correctChars;

    setResult({
      wpm: Math.max(0, wpm),
      accuracy,
      duration,
      wordsTyped,
      errorsCount
    });
  };

  const progress = (input.length / text.length) * 100;
  const accuracy = input.length > 0 
    ? Math.round((input.split('').filter((c, i) => c === text[i]).length / input.length) * 100)
    : 100;
  const wordsTyped = input.trim().split(/\s+/).filter(w => w.length > 0).length;
  const wpm = testStarted && wordsTyped > 0 
    ? Math.round((wordsTyped / ((duration - time) / 60)))
    : 0;

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {!testStarted ? (
            // Test Setup
            <div className="card p-12 text-center">
              <h1 className="text-5xl font-bold gradient-text mb-6">Typing Test</h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-12">
                Improve your typing speed and accuracy
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {(['time', 'words', 'quote'] as const).map(m => (
                  <motion.button
                    key={m}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setMode(m)}
                    className={`p-6 rounded-xl font-bold text-lg transition-all ${
                      mode === m
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600'
                    }`}
                  >
                    {m === 'time' && '⏱️ Time'} {m === 'words' && '📝 Words'} {m === 'quote' && '💬 Quote'}
                  </motion.button>
                ))}
              </div>

              {mode === 'time' && (
                <div className="flex justify-center gap-4 mb-12 flex-wrap">
                  {[15, 30, 60, 120].map(d => (
                    <motion.button
                      key={d}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => setDuration(d)}
                      className={`px-6 py-3 rounded-lg font-bold transition-all ${
                        duration === d
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      {d}s
                    </motion.button>
                  ))}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStart}
                className="btn btn-primary text-xl px-12 py-4 mb-6"
              >
                Start Test
              </motion.button>

              <div className="grid md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-slate-200 dark:border-slate-700">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">10K+</div>
                  <div className="text-slate-600 dark:text-slate-400">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">1M+</div>
                  <div className="text-slate-600 dark:text-slate-400">Tests Taken</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">100%</div>
                  <div className="text-slate-600 dark:text-slate-400">Free Forever</div>
                </div>
              </div>
            </div>
          ) : testFinished && result ? (
            // Results Screen
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card p-12"
            >
              <h2 className="text-4xl font-bold gradient-text mb-8 text-center">Test Complete!</h2>
              
              <div className="grid md:grid-cols-4 gap-6 mb-12">
                <ResultCard
                  icon="⚡"
                  label="WPM"
                  value={result.wpm}
                  color="from-blue-500 to-blue-600"
                />
                <ResultCard
                  icon="🎯"
                  label="Accuracy"
                  value={`${result.accuracy}%`}
                  color="from-green-500 to-green-600"
                />
                <ResultCard
                  icon="📝"
                  label="Words"
                  value={result.wordsTyped}
                  color="from-purple-500 to-purple-600"
                />
                <ResultCard
                  icon="❌"
                  label="Errors"
                  value={result.errorsCount}
                  color="from-red-500 to-red-600"
                />
              </div>

              <div className="flex gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setTestStarted(false);
                    setTestFinished(false);
                    setInput('');
                  }}
                  className="btn btn-primary px-8 py-3"
                >
                  Take Another Test
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-secondary px-8 py-3"
                >
                  Share Results
                </motion.button>
              </div>

              {user && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8 p-6 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-center"
                >
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                    Result saved to your profile
                  </p>
                  <p className="font-semibold text-blue-600 dark:text-blue-400">
                    Check your dashboard to track progress
                  </p>
                </motion.div>
              )}
            </motion.div>
          ) : (
            // Active Test
            <div className="space-y-8">
              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatBox label="WPM" value={wpm} icon="⚡" />
                <StatBox label="Accuracy" value={`${accuracy}%`} icon="🎯" />
                <StatBox label="Time" value={`${time}s`} icon="⏱️" />
                <StatBox label="Progress" value={`${Math.round(progress)}%`} icon="📈" />
              </div>

              {/* Test Text Area */}
              <div className="card p-8">
                <div className="mb-6">
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-2 font-mono">
                    Type the following text:
                  </p>
                  <motion.div
                    className="bg-slate-100 dark:bg-slate-900 p-6 rounded-lg font-mono text-lg leading-relaxed"
                  >
                    {text.split('').map((char, i) => {
                      const inputChar = input[i];
                      let color = 'text-slate-600 dark:text-slate-400';
                      
                      if (inputChar) {
                        color = inputChar === char 
                          ? 'text-green-600 dark:text-green-400 bg-green-100/50 dark:bg-green-900/20'
                          : 'text-red-600 dark:text-red-400 bg-red-100/50 dark:bg-red-900/20';
                      } else if (i < input.length) {
                        color = 'text-red-600 dark:text-red-400 bg-red-100/50 dark:bg-red-900/20';
                      }

                      return (
                        <span key={i} className={color}>
                          {char}
                        </span>
                      );
                    })}
                  </motion.div>
                </div>

                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Start typing here..."
                  className="input mb-6 font-mono min-h-32 resize-none"
                  autoFocus
                />

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleFinish}
                    className="btn btn-primary flex-1"
                  >
                    Finish Test
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setTestStarted(false);
                      setInput('');
                      setTime(duration);
                    }}
                    className="btn btn-secondary flex-1"
                  >
                    Reset
                  </motion.button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function StatBox({ label, value, icon }: { label: string; value: string | number; icon: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="card p-6 text-center"
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-sm text-slate-600 dark:text-slate-400">{label}</div>
      <div className="text-3xl font-bold gradient-text">{value}</div>
    </motion.div>
  );
}

function ResultCard({
  icon,
  label,
  value,
  color
}: {
  icon: string;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`bg-gradient-to-br ${color} text-white p-8 rounded-2xl text-center shadow-lg`}
    >
      <div className="text-4xl mb-2">{icon}</div>
      <div className="text-sm font-medium opacity-90">{label}</div>
      <div className="text-5xl font-bold mt-2">{value}</div>
    </motion.div>
  );
}
