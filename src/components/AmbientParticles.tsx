import React from 'react';
import { motion } from 'framer-motion';

interface AmbientParticlesProps {
  density?: 'soft' | 'celebrate';
}

const DUST_MOTES = [
  { left: '8%', top: '18%', size: 5, delay: 0.2, duration: 7.4, color: '#FFF6D8' },
  { left: '16%', top: '64%', size: 4, delay: 1.5, duration: 8.2, color: '#FFE8C2' },
  { left: '28%', top: '31%', size: 6, delay: 0.8, duration: 6.9, color: '#FFFDF7' },
  { left: '44%', top: '12%', size: 4, delay: 2.1, duration: 7.8, color: '#FFE4B8' },
  { left: '63%', top: '24%', size: 5, delay: 0.4, duration: 7.2, color: '#FFF9E6' },
  { left: '76%', top: '58%', size: 6, delay: 1.9, duration: 8.5, color: '#FFE6BE' },
  { left: '88%', top: '20%', size: 5, delay: 1.1, duration: 6.8, color: '#FFFDF9' },
  { left: '84%', top: '79%', size: 4, delay: 0.6, duration: 7.5, color: '#FFE5BD' },
  { left: '22%', top: '86%', size: 5, delay: 2.4, duration: 8.1, color: '#FFF8DF' },
  { left: '54%', top: '88%', size: 4, delay: 1.3, duration: 7.6, color: '#FFE8C7' },
];

const LIGHT_BOKEH = [
  { left: '11%', top: '28%', size: 22, delay: 0.5, duration: 8.5, color: 'rgba(255, 244, 214, 0.45)' },
  { left: '82%', top: '34%', size: 28, delay: 1.7, duration: 9.4, color: 'rgba(255, 232, 206, 0.42)' },
  { left: '37%', top: '76%', size: 18, delay: 0.9, duration: 7.8, color: 'rgba(255, 255, 255, 0.48)' },
  { left: '68%', top: '14%', size: 20, delay: 2.2, duration: 8.9, color: 'rgba(255, 241, 212, 0.4)' },
];

const SPARKLES = [
  { left: '19%', top: '22%', size: 14, delay: 0.3, duration: 3.8, color: '#FFF9E2' },
  { left: '79%', top: '26%', size: 16, delay: 1.1, duration: 4.3, color: '#FFE9BE' },
  { left: '34%', top: '82%', size: 13, delay: 0.7, duration: 4.0, color: '#FFFDF7' },
  { left: '66%', top: '85%', size: 15, delay: 1.6, duration: 4.5, color: '#FFE6B8' },
  { left: '8%', top: '50%', size: 12, delay: 2.0, duration: 3.9, color: '#FFFDF9' },
  { left: '92%', top: '52%', size: 13, delay: 0.5, duration: 4.1, color: '#FFEDCA' },
  { left: '49%', top: '10%', size: 11, delay: 1.4, duration: 4.2, color: '#FFF8DF' },
];

export const AmbientParticles: React.FC<AmbientParticlesProps> = ({ density = 'soft' }) => {
  const activeMotes = density === 'celebrate' ? DUST_MOTES : DUST_MOTES.slice(0, 7);
  const activeSparkles = density === 'celebrate' ? SPARKLES : SPARKLES.slice(0, 5);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft luminous ambient light reflections */}
      <div className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#FFF7EC]/55 blur-3xl" />
      <div className="absolute right-[-6rem] bottom-[-5rem] h-88 w-88 rounded-full bg-[#FFD9C4]/45 blur-3xl" />
      <div className="absolute top-1/3 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-white/30 blur-3xl" />

      {/* Subtle drifting bokeh reflections */}
      {LIGHT_BOKEH.map((orb, idx) => (
        <motion.span
          key={`bokeh-${idx}`}
          style={{
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 72%)`,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, idx % 2 === 0 ? 8 : -8, 0],
            opacity: [0.35, 0.78, 0.35],
            scale: [0.9, 1.12, 0.9],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full will-change-transform"
        />
      ))}

      {/* Tiny glowing golden dust particles */}
      {activeMotes.map((mote, idx) => (
        <motion.span
          key={`dust-mote-${idx}`}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
            backgroundColor: mote.color,
            boxShadow: `0 0 ${mote.size * 2.4}px ${mote.color}`,
          }}
          animate={{
            y: [0, -24, -6, 0],
            x: [0, idx % 2 === 0 ? 7 : -7, 2, 0],
            opacity: [0.22, 0.88, 0.45, 0.22],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full will-change-transform"
        />
      ))}

      {/* Delicate floating 4-point sparkles */}
      {activeSparkles.map((sparkle, idx) => (
        <motion.svg
          key={`ambient-sparkle-${idx}`}
          viewBox="0 0 24 24"
          width={sparkle.size}
          height={sparkle.size}
          style={{ left: sparkle.left, top: sparkle.top }}
          animate={{
            scale: [0.7, 1.2, 0.7],
            opacity: [0.18, 0.85, 0.18],
            rotate: [0, 22, 0],
          }}
          transition={{
            duration: sparkle.duration,
            delay: sparkle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute will-change-transform"
        >
          <path
            d="M12 2L14.1 9.9L22 12L14.1 14.1L12 22L9.9 14.1L2 12L9.9 9.9L12 2Z"
            fill={sparkle.color}
          />
        </motion.svg>
      ))}
    </div>
  );
};
