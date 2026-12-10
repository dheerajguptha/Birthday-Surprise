import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import { birthdayConfig } from '../../birthdayConfig';

interface HeartLetterScreenProps {
  onNext: () => void;
}

export const HeartLetterScreen: React.FC<HeartLetterScreenProps> = ({ onNext }) => {
  const [opened, setOpened] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45 }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-12 text-center"
    >
      <div className="w-full max-w-sm rounded-[2rem] border border-pink-200 bg-white/85 p-6 shadow-[0_18px_45px_rgba(236,72,153,0.14)] backdrop-blur-md">
        <h2 className="font-cursive text-4xl font-bold text-pink-600">
          {birthdayConfig.letter.heading}
        </h2>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="envelope"
              type="button"
              onClick={() => setOpened(true)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              exit={{ opacity: 0, scale: 0.9, y: -12 }}
              className="mx-auto my-8 flex flex-col items-center focus:outline-none"
              aria-label="Open love letter envelope"
            >
              <svg viewBox="0 0 240 170" className="h-44 w-60 drop-shadow-md">
                <rect x="16" y="26" width="208" height="128" rx="14" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.5" />
                <path d="M16 32 L120 104 L224 32" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M16 148 L92 92 M224 148 L148 92" stroke="#F472B6" strokeWidth="2" />
                {/* Heart Seal */}
                <circle cx="120" cy="96" r="18" fill="#EC4899" />
                <path
                  d="M120 105 C112 99 109 94 109 90 A5.5 5.5 0 0 1 120 88 A5.5 5.5 0 0 1 131 90 C131 94 128 99 120 105 Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-4 py-1.5 text-xs font-bold text-pink-600">
                <MailOpen className="h-3.5 w-3.5" />
                {birthdayConfig.letter.tapPrompt}
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="letter-card"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-5 text-left"
            >
              <div className="max-h-72 overflow-y-auto rounded-2xl border border-pink-100 bg-white p-5 shadow-inner">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-cursive text-2xl font-bold text-pink-600">
                    {birthdayConfig.letter.salutation}
                  </span>
                  <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />
                </div>

                <div className="space-y-3 font-cursive text-xl leading-relaxed text-pink-950/85">
                  {birthdayConfig.letter.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="mt-5 border-t border-pink-100 pt-3 font-cursive text-xl text-pink-700">
                  <p>{birthdayConfig.letter.closing}</p>
                  <p className="font-bold">{birthdayConfig.senderName}</p>
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="mt-5 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(236,72,153,0.35)]"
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
