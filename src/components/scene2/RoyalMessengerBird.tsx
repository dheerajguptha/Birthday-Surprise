import React from 'react';
import { motion } from 'framer-motion';

interface RoyalMessengerBirdProps {
  /** Whether the miniature royal scroll/envelope is attached via satin ribbon */
  carryingLetter?: boolean;
  /** Scale of the bird inside the viewBox */
  scale?: number;
  /** Facing direction: 'left' (toward window/girl) or 'right' (approaching from left sky) */
  facing?: 'left' | 'right';
  /** Wingbeat speed in seconds per cycle */
  wingSpeed?: number;
}

export const RoyalMessengerBird: React.FC<RoyalMessengerBirdProps> = ({
  carryingLetter = true,
  scale = 1,
  facing = 'right',
  wingSpeed = 0.68,
}) => {
  const flipX = facing === 'left' ? -1 : 1;

  return (
    <motion.div
      style={{ transform: `scale(${scale})` }}
      className="pointer-events-none relative select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 200"
        className="h-full w-full overflow-visible drop-shadow-[0_12px_22px_rgba(145,86,108,0.28)]"
      >
        <defs>
          <linearGradient id="doveBodyGrad" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FDF6F3" />
            <stop offset="100%" stopColor="#E9D9DF" />
          </linearGradient>

          <linearGradient id="doveWingPrimary" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFDFB" />
            <stop offset="50%" stopColor="#FFF6F0" />
            <stop offset="100%" stopColor="#E4D4DC" />
          </linearGradient>

          <linearGradient id="doveWingFar" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8EEF2" />
            <stop offset="100%" stopColor="#D6C2CD" />
          </linearGradient>

          <linearGradient id="goldRimFeather" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFF4CC" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFE1AC" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="royalRibbonGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DF6D92" />
            <stop offset="100%" stopColor="#A8385E" />
          </linearGradient>
        </defs>

        <g transform={`translate(120, 105) scale(${flipX}, 1)`}>
          {/* Subtle vertical body lift synchronized with wingbeat */}
          <motion.g
            animate={{ y: [0, -4, 1, 0] }}
            transition={{ duration: wingSpeed, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* ================= FAR WING (BEHIND BODY) ================= */}
            <motion.g
              style={{ transformOrigin: '-6px -8px' }}
              animate={{
                rotate: [-34, 24, -34],
                scaleY: [1, 0.72, 1],
              }}
              transition={{ duration: wingSpeed, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M-6 -8 Q-24 -64 -76 -76 Q-58 -42 -42 -26 Q-56 -28 -68 -24 Q-40 -12 -14 -4 Z"
                fill="url(#doveWingFar)"
                stroke="#D8C6D0"
                strokeWidth="1"
              />
            </motion.g>

            {/* ================= FANNED TAIL FEATHERS ================= */}
            <motion.g
              style={{ transformOrigin: '-34px 10px' }}
              animate={{ rotate: [-3, 5, -3] }}
              transition={{ duration: wingSpeed * 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M-32 6 L-82 22 Q-76 30 -64 30 L-30 14 Z"
                fill="#F5EAEF"
                stroke="#DECED6"
                strokeWidth="0.9"
              />
              <path
                d="M-32 8 L-86 8 Q-80 18 -68 20 L-30 14 Z"
                fill="#FFFDFB"
                stroke="#E5D5DD"
                strokeWidth="0.9"
              />
            </motion.g>

            {/* ================= SCULPTED BODY & HEAD ================= */}
            <path
              d="M-36 10 Q-18 -14 16 -12 Q34 -10 42 -24 Q50 -36 62 -30 Q70 -26 68 -18 Q62 -10 50 -2 Q38 18 10 22 Q-18 24 -36 10 Z"
              fill="url(#doveBodyGrad)"
              stroke="#E5D4DC"
              strokeWidth="1.2"
            />

            {/* Golden sunlight crest highlight on head & chest */}
            <path
              d="M44 -26 Q56 -34 66 -24"
              fill="none"
              stroke="url(#goldRimFeather)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M-12 -10 Q18 -14 38 -2"
              fill="none"
              stroke="#FFF7DA"
              strokeWidth="2"
              opacity="0.7"
            />

            {/* Expressive dark eye & delicate golden beak */}
            <circle cx="57" cy="-23" r="2.2" fill="#3B232D" />
            <circle cx="56.3" cy="-23.8" r="0.8" fill="#FFFFFF" />
            <path d="M67 -22 L77 -19 L66 -17 Z" fill="#E8B982" />

            {/* ================= ROYAL PARCEL & RIBBON HELD BY MESSENGER BIRD ================= */}
            {carryingLetter && (
              <g transform="translate(24, 24)">
                {/* Delicate satin ribbon suspending the letter from beak/claws */}
                <path
                  d="M44 -41 Q30 -18 8 -4 M-4 14 Q-12 24 -18 28 M8 14 Q16 25 22 26"
                  fill="none"
                  stroke="url(#royalRibbonGrad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Cream Royal Parchment Envelope with gold border & deep-rose wax seal */}
                <g transform="rotate(-12)">
                  <rect
                    x="-18"
                    y="-10"
                    width="38"
                    height="25"
                    rx="3.5"
                    fill="#FAF0DE"
                    stroke="#D9AA5F"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M-17 -8 L1 4 L19 -8"
                    fill="#F4E2C6"
                    stroke="#D9AA5F"
                    strokeWidth="1.2"
                  />
                  {/* Deep-rose wax seal with tiny gold crown dot (NO hearts) */}
                  <circle cx="1" cy="3" r="4.5" fill="#B53D63" />
                  <circle cx="1" cy="3" r="1.7" fill="#F6D58E" />
                </g>
              </g>
            )}

            {/* ================= NEAR WING (FOREGROUND WITH FEATHER DETAIL) ================= */}
            <motion.g
              style={{ transformOrigin: '2px -6px' }}
              animate={{
                rotate: [-42, 32, -42],
                scaleY: [1, 0.78, 1],
              }}
              transition={{ duration: wingSpeed, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Main feathered wing */}
              <path
                d="M6 -6 Q-12 -68 -74 -84 Q-64 -52 -44 -34 Q-68 -42 -82 -36 Q-56 -20 -36 -14 Q-58 -14 -68 -6 Q-32 4 8 2 Z"
                fill="url(#doveWingPrimary)"
                stroke="#DFCDD6"
                strokeWidth="1.2"
              />
              {/* Individual primary feather separation lines */}
              <path
                d="M-12 -22 Q-42 -54 -70 -76 M-18 -14 Q-48 -36 -76 -34 M-18 -6 Q-44 -14 -64 -6"
                fill="none"
                stroke="#D9C3CE"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              {/* Warm golden sunlit rim along leading edge of wing */}
              <path
                d="M4 -8 Q-14 -64 -70 -82"
                fill="none"
                stroke="#FFF4CC"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.88"
              />
            </motion.g>
          </motion.g>
        </g>
      </svg>
    </motion.div>
  );
};
