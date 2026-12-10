import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Delete } from 'lucide-react';
import { birthdayConfig } from '../../birthdayConfig';

interface PasswordScreenProps {
  onSuccess: () => void;
}

export const PasswordScreen: React.FC<PasswordScreenProps> = ({ onSuccess }) => {
  const [digits, setDigits] = useState<string>('');
  const [error, setError] = useState(false);

  const handleDigit = useCallback((d: string) => {
    setError(false);
    setDigits((prev) => (prev.length >= 4 ? prev : prev + d));
  }, []);

  const handleDelete = useCallback(() => {
    setError(false);
    setDigits((prev) => prev.slice(0, -1));
  }, []);

  const handleClear = useCallback(() => {
    setError(false);
    setDigits('');
  }, []);

  const handleEnter = useCallback(() => {
    if (digits === birthdayConfig.password) {
      onSuccess();
    } else {
      setError(true);
      setDigits('');
    }
  }, [digits, onSuccess]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleDelete();
      } else if (e.key === 'Escape') {
        handleClear();
      } else if (e.key === 'Enter') {
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigit, handleDelete, handleClear, handleEnter]);

  const keypadRows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35 }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-6"
    >
      <div className="relative w-full max-w-[336px] rounded-[30px] border-2 border-pink-200/90 bg-white/92 px-6 py-7 text-center shadow-[0_22px_52px_rgba(236,72,153,0.18)] backdrop-blur-md">
        {/* Heart & Lock Illustration */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-3 flex h-24 w-24 items-center justify-center"
        >
          <svg viewBox="0 0 110 110" className="h-24 w-24 drop-shadow-[0_8px_16px_rgba(236,72,153,0.25)]">
            <defs>
              <linearGradient id="pwHeartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="55%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#DB2777" />
              </linearGradient>
            </defs>
            {/* Soft radial halo */}
            <circle cx="55" cy="55" r="46" fill="#FCE7F3" />
            <circle cx="55" cy="55" r="39" fill="#FDF2F8" />
            {/* Prominent Heart */}
            <path
              d="M55 84 C32 67 22 54 22 40 A16.5 16.5 0 0 1 55 34 A16.5 16.5 0 0 1 88 40 C88 54 78 67 55 84 Z"
              fill="url(#pwHeartGrad)"
            />
            {/* Glossy shine */}
            <ellipse cx="38" cy="38" rx="5.5" ry="3" fill="#FFFFFF" opacity="0.45" transform="rotate(-28 38 38)" />
            {/* Centered / Overlapping Lock */}
            <g transform="translate(41, 40)">
              <path
                d="M7 12 V8 A7 7 0 0 1 21 8 V12"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <rect x="4" y="12" width="20" height="15" rx="4" fill="#FFFFFF" />
              <circle cx="14" cy="18.5" r="2.2" fill="#DB2777" />
              <rect x="13.1" y="19.5" width="1.8" height="3.5" rx="0.8" fill="#DB2777" />
            </g>
          </svg>
        </motion.div>

        <h1 className="font-cursive text-[2.1rem] font-bold leading-tight text-pink-600">
          Secret Birthday Code
        </h1>
        <p className="mt-1 text-xs font-semibold leading-snug text-pink-900/60">
          {birthdayConfig.passwordSubtitle}
        </p>

        {/* 4 Square Password Boxes */}
        <motion.div
          animate={error ? { x: [-7, 7, -5, 5, 0] } : { x: 0 }}
          transition={{ duration: 0.32 }}
          className="mt-5 flex items-center justify-center gap-3"
        >
          {[0, 1, 2, 3].map((idx) => {
            const filled = idx < digits.length;
            return (
              <motion.div
                key={idx}
                animate={filled ? { scale: [1, 1.09, 1] } : { scale: 1 }}
                transition={{ duration: 0.18 }}
                className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-lg font-bold transition-colors ${
                  error
                    ? 'border-rose-400 bg-rose-50 text-rose-500'
                    : filled
                      ? 'border-pink-400 bg-pink-50 text-pink-600 shadow-[inset_0_2px_4px_rgba(236,72,153,0.12)]'
                      : 'border-pink-200 bg-pink-50/40 text-pink-300'
                }`}
              >
                {filled ? '♥' : ''}
              </motion.div>
            );
          })}
        </motion.div>

        {error ? (
          <p className="mt-2 text-[11px] font-bold text-rose-500">
            Oops! Try again ({birthdayConfig.passwordHint})
          </p>
        ) : (
          <p className="mt-2 text-[11px] font-semibold text-pink-400/90">
            {birthdayConfig.passwordHint}
          </p>
        )}

        {/* Numeric Keypad 0-9 + Clear / Delete */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {keypadRows.flat().map((num) => (
            <motion.button
              key={num}
              type="button"
              whileTap={{ scale: 0.92, y: 1 }}
              onClick={() => handleDigit(num)}
              className="flex h-12 items-center justify-center rounded-2xl border border-pink-100 border-b-2 border-b-pink-200 bg-pink-50/90 text-lg font-extrabold text-pink-700 shadow-xs transition-colors hover:bg-pink-100 active:bg-pink-200"
            >
              {num}
            </motion.button>
          ))}

          <motion.button
            type="button"
            whileTap={{ scale: 0.92, y: 1 }}
            onClick={handleClear}
            className="flex h-12 items-center justify-center rounded-2xl border border-pink-100 border-b-2 border-b-pink-200 bg-pink-100/80 text-[11px] font-extrabold tracking-wider text-pink-600 uppercase transition-colors hover:bg-pink-200/80"
          >
            Clear
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92, y: 1 }}
            onClick={() => handleDigit('0')}
            className="flex h-12 items-center justify-center rounded-2xl border border-pink-100 border-b-2 border-b-pink-200 bg-pink-50/90 text-lg font-extrabold text-pink-700 shadow-xs transition-colors hover:bg-pink-100 active:bg-pink-200"
          >
            0
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92, y: 1 }}
            onClick={handleDelete}
            aria-label="Delete last digit"
            className="flex h-12 items-center justify-center rounded-2xl border border-pink-100 border-b-2 border-b-pink-200 bg-pink-100/80 text-pink-600 transition-colors hover:bg-pink-200/80"
          >
            <Delete className="h-5 w-5" />
          </motion.button>
        </div>

        {/* Enter Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={handleEnter}
          className="mt-4 w-full rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 py-3.5 text-sm font-extrabold tracking-[0.16em] text-white uppercase shadow-[0_8px_22px_rgba(236,72,153,0.4)] transition-all hover:brightness-105"
        >
          Enter
        </motion.button>
      </div>
    </motion.div>
  );
};
