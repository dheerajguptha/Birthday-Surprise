import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../../birthdayConfig';

interface BalloonsScreenProps {
  onPop: (nx: number, ny: number) => void;
  onNext: () => void;
}

const BALLOON_STYLES = [
  { color: '#EC4899', highlight: '#F9A8D4', delay: 0 },
  { color: '#A78BFA', highlight: '#DDD6FE', delay: 0.35 },
  { color: '#FB7185', highlight: '#FECDD3', delay: 0.7 },
  { color: '#F59E0B', highlight: '#FDE68A', delay: 0.2 },
];

export const BalloonsScreen: React.FC<BalloonsScreenProps> = ({ onPop, onNext }) => {
  const [popped, setPopped] = useState<boolean[]>([false, false, false, false]);

  const allPopped = popped.every(Boolean);

  const handlePop = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (popped[idx]) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onPop(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight,
    );
    setPopped((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-12 text-center"
    >
      <div className="w-full max-w-sm rounded-[2rem] border border-pink-200 bg-white/85 p-7 shadow-[0_18px_45px_rgba(236,72,153,0.14)] backdrop-blur-md">
        <h2 className="font-cursive text-4xl font-bold text-pink-600">
          {birthdayConfig.balloons.heading}
        </h2>
        <p className="mt-1 text-xs font-semibold text-pink-400">
          {popped.filter(Boolean).length} / 4 popped
        </p>

        {/* 4 Floating Balloons */}
        <div className="mt-7 grid grid-cols-2 gap-5 py-2">
          {BALLOON_STYLES.map((b, idx) => (
            <div key={idx} className="flex h-36 items-center justify-center">
              <AnimatePresence mode="wait">
                {!popped[idx] ? (
                  <motion.button
                    key={`balloon-${idx}`}
                    type="button"
                    onClick={(e) => handlePop(idx, e)}
                    animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
                    transition={{
                      duration: 2.6,
                      delay: b.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.2 } }}
                    whileTap={{ scale: 0.9 }}
                    className="flex flex-col items-center focus:outline-none"
                    aria-label={`Pop balloon ${idx + 1}`}
                  >
                    <svg viewBox="0 0 80 115" className="h-32 w-22 drop-shadow-md">
                      <ellipse cx="40" cy="42" rx="30" ry="36" fill={b.color} />
                      <ellipse cx="30" cy="28" rx="7" ry="12" fill={b.highlight} opacity="0.6" transform="rotate(-20 30 28)" />
                      <path d="M36 77 L44 77 L40 83 Z" fill={b.color} />
                      <path d="M40 83 Q34 94 42 103 Q46 109 38 114" fill="none" stroke="#EC4899" strokeWidth="1.8" />
                    </svg>
                  </motion.button>
                ) : (
                  <motion.div
                    key={`msg-${idx}`}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="rounded-2xl border border-pink-200 bg-pink-50 px-4 py-2 text-sm font-bold text-pink-600 shadow-sm"
                  >
                    {birthdayConfig.balloons.messages[idx]} 💕
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Gradual text reveal after all 4 balloons are popped */}
        <AnimatePresence>
          {allPopped && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex flex-col items-center"
            >
              <div className="flex flex-wrap items-center justify-center gap-2">
                {birthdayConfig.balloons.revealWords.map((word, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 12, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: idx * 0.22, duration: 0.4 }}
                    className="font-cursive text-3xl font-bold text-pink-600"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>

              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(236,72,153,0.35)]"
              >
                Continue
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
