import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Heart, Sparkles, X } from 'lucide-react';
import { birthdayConfig } from '../../birthdayConfig';

interface FinalCardScreenProps {
  onReplay: () => void;
}

export const FinalCardScreen: React.FC<FinalCardScreenProps> = ({ onReplay }) => {
  const [modalMode, setModalMode] = useState<'love' | 'thankyou' | null>(null);
  const [noteText, setNoteText] = useState('');
  const [sent, setSent] = useState(false);

  const handleAction = (mode: 'love' | 'thankyou') => {
    const url =
      mode === 'love'
        ? birthdayConfig.finalCard.loveLetterUrl
        : birthdayConfig.finalCard.thankYouUrl;

    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setSent(false);
    setNoteText('');
    setModalMode(mode);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-12 text-center"
    >
      <div className="w-full max-w-sm rounded-[2rem] border border-pink-200 bg-white/90 p-7 shadow-[0_18px_45px_rgba(236,72,153,0.16)] backdrop-blur-md">
        {/* Cute Characters Illustration */}
        <div className="mx-auto mb-3 flex items-center justify-center">
          <svg viewBox="0 0 220 110" className="h-24 w-48">
            <g transform="translate(26, 20)">
              <circle cx="30" cy="36" r="22" fill="#FFD1DC" stroke="#EC4899" strokeWidth="2.5" />
              <circle cx="23" cy="33" r="2.8" fill="#4A2034" />
              <circle cx="37" cy="33" r="2.8" fill="#4A2034" />
              <path d="M25 41 Q30 46 35 41" fill="none" stroke="#4A2034" strokeWidth="2" strokeLinecap="round" />
            </g>
            <path
              d="M110 56 C98 46 92 38 92 32 A9 9 0 0 1 110 29 A9 9 0 0 1 128 32 C128 38 122 46 110 56 Z"
              fill="#EC4899"
            />
            <g transform="translate(134, 20)">
              <circle cx="30" cy="36" r="22" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2.5" />
              <circle cx="23" cy="33" r="2.8" fill="#4A2034" />
              <circle cx="37" cy="33" r="2.8" fill="#4A2034" />
              <path d="M25 41 Q30 46 35 41" fill="none" stroke="#4A2034" strokeWidth="2" strokeLinecap="round" />
            </g>
          </svg>
        </div>

        <h2 className="font-cursive text-4xl font-bold text-pink-600">
          {birthdayConfig.finalCard.heading}
        </h2>

        <p className="mt-1 font-cursive text-2xl font-bold text-pink-500">
          Happy Birthday, {birthdayConfig.recipientName}!
        </p>

        <p className="mt-4 rounded-2xl bg-pink-50/90 p-4 text-sm font-medium leading-relaxed text-pink-900/80">
          {birthdayConfig.finalCard.message}
        </p>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => handleAction('love')}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 px-4 py-3 text-xs font-bold text-white shadow-md transition-transform active:scale-95"
          >
            <Heart className="h-3.5 w-3.5 fill-white" />
            <span>{birthdayConfig.finalCard.loveLetterLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleAction('thankyou')}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-pink-300 bg-pink-50 px-4 py-3 text-xs font-bold text-pink-600 transition-colors hover:bg-pink-100 active:scale-95"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{birthdayConfig.finalCard.thankYouLabel}</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="mt-2 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-pink-400 transition-colors hover:text-pink-600"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{birthdayConfig.finalCard.replayLabel}</span>
          </button>
        </div>
      </div>

      {/* Interactive Card Composer Modal */}
      <AnimatePresence>
        {modalMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalMode(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-pink-950/35 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl border border-pink-200 bg-white p-6 text-left shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-cursive text-2xl font-bold text-pink-600">
                  {modalMode === 'love' ? 'Write a Love Letter' : 'Write a Thank You Card'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="rounded-full p-1 text-pink-400 hover:bg-pink-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {!sent ? (
                <>
                  <textarea
                    rows={4}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Write your sweet message here..."
                    className="mt-4 w-full rounded-2xl border border-pink-200 bg-pink-50/50 p-3 text-sm text-pink-900 placeholder:text-pink-300 focus:border-pink-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSent(true)}
                    className="mt-4 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 py-3 text-xs font-bold tracking-wider text-white uppercase"
                  >
                    Save Card 💕
                  </button>
                </>
              ) : (
                <div className="py-6 text-center">
                  <p className="font-cursive text-3xl font-bold text-pink-600">
                    Saved with love! ❤️
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="mt-4 rounded-full bg-pink-100 px-6 py-2 text-xs font-bold text-pink-600"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
