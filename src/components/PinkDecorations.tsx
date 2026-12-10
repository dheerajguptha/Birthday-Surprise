import React from 'react';
import { motion } from 'framer-motion';

const FLOATING_HEARTS = [
  { left: '8%', top: '14%', size: 18, delay: 0, duration: 5.2, color: '#F472B6' },
  { left: '84%', top: '12%', size: 22, delay: 0.8, duration: 6.1, color: '#FB7185' },
  { left: '14%', top: '76%', size: 16, delay: 1.4, duration: 5.8, color: '#EC4899' },
  { left: '88%', top: '72%', size: 20, delay: 0.4, duration: 5.4, color: '#F9A8D4' },
  { left: '50%', top: '8%', size: 14, delay: 1.9, duration: 6.4, color: '#F472B6' },
  { left: '72%', top: '42%', size: 14, delay: 1.1, duration: 5.9, color: '#FDA4AF' },
];

const CONFETTI_DOTS = [
  { left: '18%', top: '24%', color: '#F472B6', size: 7 },
  { left: '78%', top: '26%', color: '#FBBF24', size: 6 },
  { left: '25%', top: '58%', color: '#A78BFA', size: 7 },
  { left: '82%', top: '56%', color: '#34D399', size: 6 },
  { left: '12%', top: '44%', color: '#60A5FA', size: 6 },
  { left: '66%', top: '84%', color: '#FB7185', size: 7 },
  { left: '34%', top: '88%', color: '#FBBF24', size: 6 },
];

export const PinkDecorations: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {FLOATING_HEARTS.map((h, i) => (
        <motion.svg
          key={`heart-${i}`}
          viewBox="0 0 24 24"
          width={h.size}
          height={h.size}
          style={{ left: h.left, top: h.top }}
          animate={{
            y: [0, -16, 0],
            rotate: [-6, 6, -6],
            opacity: [0.45, 0.78, 0.45],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute"
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill={h.color}
          />
        </motion.svg>
      ))}

      {CONFETTI_DOTS.map((d, i) => (
        <motion.span
          key={`dot-${i}`}
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            backgroundColor: d.color,
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.4, 0.85, 0.4],
          }}
          transition={{
            duration: 3.6 + (i % 3),
            delay: i * 0.35,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full"
        />
      ))}
    </div>
  );
};
