import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../../birthdayConfig';

interface WelcomeScreenProps {
  onNext: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => {
  const [noClicked, setNoClicked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45 }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-10 text-center"
    >
      <div className="w-full max-w-sm rounded-[2rem] border border-pink-200 bg-white/85 p-7 shadow-[0_18px_45px_rgba(236,72,153,0.14)] backdrop-blur-md">
        {/* Cute Illustrated Characters + Birthday Cake */}
        <div className="mx-auto mb-4 flex items-center justify-center">
          <svg viewBox="0 0 260 140" className="h-32 w-full max-w-[240px]">
            {/* Left cute character */}
            <g transform="translate(30, 32)">
              <circle cx="32" cy="36" r="24" fill="#FFD1DC" stroke="#F472B6" strokeWidth="2.5" />
              <circle cx="24" cy="33" r="3" fill="#4A2034" />
              <circle cx="40" cy="33" r="3" fill="#4A2034" />
              <circle cx="19" cy="39" r="3.5" fill="#FB7185" opacity="0.5" />
              <circle cx="45" cy="39" r="3.5" fill="#FB7185" opacity="0.5" />
              <path d="M27 42 Q32 47 37 42" fill="none" stroke="#4A2034" strokeWidth="2.2" strokeLinecap="round" />
              {/* Party hat */}
              <path d="M22 15 L32 -4 L42 15 Z" fill="#F472B6" />
              <circle cx="32" cy="-5" r="3.5" fill="#FBBF24" />
            </g>

            {/* Center Birthday Cake */}
            <g transform="translate(96, 46)">
              <rect x="6" y="42" width="56" height="30" rx="8" fill="#FFF0F5" stroke="#EC4899" strokeWidth="2" />
              <path d="M6 48 Q18 58 34 48 Q50 58 62 48 L62 42 Q62 36 56 36 L12 36 Q6 36 6 42 Z" fill="#F472B6" />
              <rect x="31" y="16" width="6" height="20" rx="2" fill="#FBBF24" />
              <path d="M34 4 C38 10 37 15 34 16 C31 15 30 10 34 4 Z" fill="#FB923C" className="animate-candle-flame" />
            </g>

            {/* Right cute character */}
            <g transform="translate(166, 32)">
              <circle cx="32" cy="36" r="24" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2.5" />
              <circle cx="24" cy="33" r="3" fill="#4A2034" />
              <circle cx="40" cy="33" r="3" fill="#4A2034" />
              <circle cx="19" cy="39" r="3.5" fill="#FB7185" opacity="0.5" />
              <circle cx="45" cy="39" r="3.5" fill="#FB7185" opacity="0.5" />
              <path d="M27 42 Q32 47 37 42" fill="none" stroke="#4A2034" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M22 15 L32 -4 L42 15 Z" fill="#A78BFA" />
              <circle cx="32" cy="-5" r="3.5" fill="#F472B6" />
            </g>
          </svg>
        </div>

        <h1 className="font-cursive text-4xl font-bold leading-tight text-pink-600">
          {birthdayConfig.welcome.headingPrefix}
          <br />
          <span className="text-pink-700">{birthdayConfig.recipientName}!</span>
        </h1>

        <p className="mt-5 text-base font-bold text-pink-900/80">
          {birthdayConfig.welcome.question}
        </p>

        {noClicked && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-xs font-semibold text-pink-500"
          >
            {birthdayConfig.welcome.noReaction}
          </motion.p>
        )}

        <div className="mt-6 flex items-center justify-center gap-4">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            whileHover={{ scale: 1.04 }}
            onClick={onNext}
            className="flex-1 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 py-3.5 text-sm font-extrabold tracking-wider text-white shadow-[0_8px_20px_rgba(236,72,153,0.35)]"
          >
            {birthdayConfig.welcome.yesLabel}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            animate={noClicked ? { x: [0, 8, -8, 0] } : {}}
            onClick={() => setNoClicked(true)}
            className="flex-1 rounded-full border-2 border-pink-300 bg-pink-50 py-3.5 text-sm font-extrabold tracking-wider text-pink-600 transition-colors hover:bg-pink-100"
          >
            {birthdayConfig.welcome.noLabel}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
