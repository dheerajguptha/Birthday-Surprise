import React from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../../birthdayConfig';

interface RoseBouquetScreenProps {
  onNext: () => void;
}

const BUBBLE_POSITIONS = [
  'top-1 left-0 -rotate-3',
  'top-3 right-0 rotate-3',
  'bottom-14 left-0 rotate-2',
  'bottom-12 right-0 -rotate-2',
];

export const RoseBouquetScreen: React.FC<RoseBouquetScreenProps> = ({ onNext }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45 }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-10 text-center"
    >
      <div className="w-full max-w-sm rounded-[2rem] border border-pink-200 bg-white/88 px-5 py-7 shadow-[0_18px_45px_rgba(236,72,153,0.16)] backdrop-blur-md">
        <h2 className="font-cursive text-4xl font-bold text-pink-600">
          {birthdayConfig.bouquet.heading}
        </h2>

        {/* Prominent Rose Bouquet Stage with Decorative Trees, Hearts & Surrounding Message Bubbles */}
        <div className="relative mx-auto my-5 flex h-76 w-full max-w-[310px] items-center justify-center">
          {/* Decorative Small Trees */}
          <svg
            viewBox="0 0 60 80"
            className="absolute bottom-4 left-2 h-16 w-12 opacity-85"
            aria-hidden="true"
          >
            <rect x="26" y="54" width="8" height="20" rx="3" fill="#B45309" />
            <circle cx="30" cy="40" r="18" fill="#34D399" />
            <circle cx="22" cy="46" r="12" fill="#10B981" />
            <circle cx="38" cy="46" r="12" fill="#10B981" />
          </svg>
          <svg
            viewBox="0 0 60 80"
            className="absolute right-2 bottom-4 h-16 w-12 opacity-85"
            aria-hidden="true"
          >
            <rect x="26" y="54" width="8" height="20" rx="3" fill="#B45309" />
            <circle cx="30" cy="40" r="18" fill="#34D399" />
            <circle cx="22" cy="46" r="12" fill="#10B981" />
            <circle cx="38" cy="46" r="12" fill="#10B981" />
          </svg>

          {/* Prominent Bouquet SVG */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55 }}
            className="relative z-10 h-60 w-56"
          >
            <svg viewBox="0 0 220 230" className="h-full w-full drop-shadow-md">
              {/* Leaves */}
              <ellipse cx="62" cy="96" rx="24" ry="12" fill="#34D399" transform="rotate(-35 62 96)" />
              <ellipse cx="158" cy="96" rx="24" ry="12" fill="#34D399" transform="rotate(35 158 96)" />
              <ellipse cx="110" cy="64" rx="15" ry="26" fill="#10B981" />
              <ellipse cx="82" cy="68" rx="14" ry="20" fill="#059669" transform="rotate(-22 82 68)" />
              <ellipse cx="138" cy="68" rx="14" ry="20" fill="#059669" transform="rotate(22 138 68)" />

              {/* Wrapping Cone */}
              <path d="M52 108 L168 108 L110 216 Z" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2.5" />
              <path d="M66 108 L154 108 L110 194 Z" fill="#FDF2F8" />

              {/* Full Cluster of Red Roses */}
              {[
                { cx: 74, cy: 90, r: 21 },
                { cx: 146, cy: 90, r: 21 },
                { cx: 92, cy: 66, r: 22 },
                { cx: 128, cy: 66, r: 22 },
                { cx: 110, cy: 52, r: 23 },
                { cx: 110, cy: 94, r: 24 },
              ].map((rose, i) => (
                <g key={i}>
                  <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill="#E11D48" />
                  <circle cx={rose.cx} cy={rose.cy} r={rose.r * 0.72} fill="#F43F5E" />
                  <path
                    d={`M${rose.cx - 8} ${rose.cy} Q${rose.cx} ${rose.cy - 10} ${rose.cx + 8} ${rose.cy} Q${rose.cx} ${rose.cy + 8} ${rose.cx - 6} ${rose.cy + 2}`}
                    fill="none"
                    stroke="#9F1239"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>
              ))}

              {/* Pink Satin Ribbon */}
              <path d="M86 154 Q110 166 134 154" fill="none" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
              <path d="M110 160 C90 144 80 162 100 169 Z" fill="#EC4899" />
              <path d="M110 160 C130 144 140 162 120 169 Z" fill="#EC4899" />
              <circle cx="110" cy="160" r="5.5" fill="#BE185D" />
            </svg>
          </motion.div>

          {/* Small Message Bubbles Around Bouquet */}
          {birthdayConfig.bouquet.messages.slice(0, 4).map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.75, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.18, duration: 0.4 }}
              className={`absolute z-20 max-w-[132px] rounded-2xl border border-pink-200 bg-white/95 px-2.5 py-1.5 text-[11px] font-bold leading-tight text-pink-600 shadow-md ${BUBBLE_POSITIONS[idx]}`}
            >
              <span>💕 {msg}</span>
            </motion.div>
          ))}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="mt-2 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(236,72,153,0.35)]"
        >
          Continue
        </motion.button>
      </div>
    </motion.div>
  );
};
