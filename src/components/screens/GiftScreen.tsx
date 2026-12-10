import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift } from 'lucide-react';
import { birthdayConfig } from '../../birthdayConfig';

interface GiftScreenProps {
  onCelebrate: (nx: number, ny: number) => void;
  onNext: () => void;
}

export const GiftScreen: React.FC<GiftScreenProps> = ({ onCelebrate, onNext }) => {
  const [opened, setOpened] = useState(false);

  const handleOpenGift = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (opened) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onCelebrate(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight,
    );
    setOpened(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45 }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-12 text-center"
    >
      <div className="w-full max-w-sm rounded-[2rem] border border-pink-200 bg-white/85 p-7 shadow-[0_18px_45px_rgba(236,72,153,0.14)] backdrop-blur-md">
        <h2 className="font-cursive text-4xl font-bold text-pink-600">
          {birthdayConfig.gift.heading}
        </h2>
        <p className="mt-1 text-sm font-semibold text-pink-400">
          {birthdayConfig.gift.subtitle}
        </p>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="wrapped-gift"
              type="button"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              animate={{ rotate: [0, -2, 2, -2, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto my-8 flex flex-col items-center focus:outline-none"
              aria-label="Tap the pink birthday gift box"
            >
              <svg viewBox="0 0 200 200" className="h-44 w-44 drop-shadow-md">
                {/* Box Body */}
                <rect x="35" y="80" width="130" height="96" rx="12" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
                {/* Vertical Ribbon */}
                <rect x="88" y="80" width="24" height="96" fill="#FDF2F8" />
                {/* Box Lid */}
                <rect x="27" y="56" width="146" height="28" rx="8" fill="#EC4899" stroke="#DB2777" strokeWidth="2.5" />
                <rect x="86" y="56" width="28" height="28" fill="#FDF2F8" />
                {/* Bow */}
                <path d="M100 56 C76 30 56 42 70 56 Z" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2" />
                <path d="M100 56 C124 30 144 42 130 56 Z" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2" />
                <circle cx="100" cy="56" r="7" fill="#DB2777" />
              </svg>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-4 py-1.5 text-xs font-bold text-pink-600">
                <Gift className="h-3.5 w-3.5" />
                Tap to unwrap
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="gift-revealed"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="my-6 flex flex-col items-center"
            >
              <div className="rounded-2xl border border-pink-200 bg-pink-50 p-5">
                <p className="text-3xl">🎁✨</p>
                <h3 className="mt-2 font-cursive text-3xl font-bold text-pink-600">
                  {birthdayConfig.gift.revealTitle}
                </h3>
                <p className="mt-2 text-sm font-medium text-pink-900/75">
                  {birthdayConfig.gift.revealMessage}
                </p>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(236,72,153,0.35)]"
              >
                Open Final Card
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
