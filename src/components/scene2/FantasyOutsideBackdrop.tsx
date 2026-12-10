import React from 'react';
import { motion } from 'framer-motion';

interface FantasyOutsideBackdropProps {
  isWindowOpen: boolean;
  isNoticing?: boolean;
  variant?: 'windowed' | 'panoramic';
}

export const FantasyOutsideBackdrop: React.FC<FantasyOutsideBackdropProps> = ({
  isWindowOpen,
  isNoticing = false,
  variant = 'windowed',
}) => {
  const isPanoramic = variant === 'panoramic';

  return (
    <svg
      viewBox="0 0 900 560"
      className="h-full w-full select-none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fantasySkyGrad" x1="0.15" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#CFAEE0" />
          <stop offset="28%" stopColor="#F2BDD2" />
          <stop offset="62%" stopColor="#FFD8C2" />
          <stop offset="100%" stopColor="#FFF2D6" />
        </linearGradient>

        <radialGradient id="fantasySunHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity="1" />
          <stop offset="24%" stopColor="#FFE9B5" stopOpacity="0.88" />
          <stop offset="56%" stopColor="#FFD2B4" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FFD2B4" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="distantHillGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E1B5D4" />
          <stop offset="100%" stopColor="#C492B7" />
        </linearGradient>

        <linearGradient id="midHillGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C694B8" />
          <stop offset="100%" stopColor="#9B6F94" />
        </linearGradient>

        <linearGradient id="meadowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B89F8B" />
          <stop offset="100%" stopColor="#897568" />
        </linearGradient>
      </defs>

      {/* Sky Canvas */}
      <rect x="0" y="0" width="900" height="560" fill="url(#fantasySkyGrad)" />

      {/* Warm Radiant Low Sun */}
      <motion.circle
        cx={isPanoramic ? 450 : 350}
        cy={isPanoramic ? 195 : 178}
        r={isPanoramic ? 175 : 108}
        fill="url(#fantasySunHalo)"
        animate={{ scale: isWindowOpen ? [1, 1.08, 1] : [1, 1.03, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle
        cx={isPanoramic ? 450 : 350}
        cy={isPanoramic ? 195 : 178}
        r={isPanoramic ? 38 : 26}
        fill="#FFFDF4"
        opacity="0.95"
      />

      {/* Sunlit Feathered Cumulus Clouds */}
      <defs>
        <filter id="cloudSoftBlur" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>
      <motion.g
        animate={{ x: [-14, 18, -14] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        opacity="0.72"
        filter="url(#cloudSoftBlur)"
      >
        <ellipse cx="195" cy="116" rx="95" ry="22" fill="#FFE8DE" />
        <ellipse cx="222" cy="102" rx="64" ry="22" fill="#FFFDFB" />
        <ellipse cx="165" cy="108" rx="46" ry="18" fill="#FFF7F2" />

        <ellipse cx="675" cy="132" rx="115" ry="24" fill="#FFE6DC" />
        <ellipse cx="710" cy="116" rx="72" ry="24" fill="#FFFBF8" />
        <ellipse cx="632" cy="122" rx="52" ry="18" fill="#FFF4EE" />

        <ellipse cx="475" cy="86" rx="76" ry="15" fill="#FFF5EF" />
        <ellipse cx="496" cy="78" rx="44" ry="14" fill="#FFFDFC" />
      </motion.g>

      {/* Distant Fairytale Castle Spires in golden mist */}
      <g opacity={isPanoramic ? 0.52 : 0.42} fill="#C69BBF">
        <path d="M585 335 L585 268 L595 245 L605 268 L605 335 Z" />
        <path d="M604 335 L604 252 L618 220 L632 252 L632 335 Z" />
        <path d="M630 335 L630 274 L641 255 L652 274 L652 335 Z" />
        <rect x="576" y="294" width="84" height="44" rx="2" />
      </g>

      {/* Layered Misty Hills */}
      <path
        d="M0 328 Q165 268 340 310 Q515 266 705 304 Q815 282 900 306 L900 560 L0 560 Z"
        fill="url(#distantHillGrad)"
        opacity="0.78"
      />
      <path
        d="M0 368 Q195 316 390 356 Q585 318 765 352 Q845 340 900 354 L900 560 L0 560 Z"
        fill="url(#midHillGrad)"
        opacity="0.88"
      />
      <path
        d="M0 432 Q245 390 480 422 Q710 392 900 424 L900 560 L0 560 Z"
        fill="url(#meadowGrad)"
        opacity="0.65"
      />

      {/* Swaying Flowering Garden Trees & Blossom Branches */}
      <motion.g
        style={{ transformOrigin: '900px 210px' }}
        animate={{ rotate: isWindowOpen ? [-1.6, 2.4, -1.6] : [-0.6, 0.9, -0.6] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M905 186 Q800 202 720 245 M812 204 Q770 172 732 168 M772 222 Q748 254 718 265"
          fill="none"
          stroke="#7A5268"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {[
          { cx: 722, cy: 244, r: 22, c: '#FBCFE8' },
          { cx: 748, cy: 226, r: 26, c: '#F8B4CE' },
          { cx: 786, cy: 204, r: 24, c: '#FFE4EE' },
          { cx: 734, cy: 170, r: 20, c: '#F9A8D4' },
          { cx: 766, cy: 178, r: 22, c: '#FFDCE8' },
          { cx: 718, cy: 266, r: 16, c: '#FFEAF2' },
        ].map((b, i) => (
          <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={b.c} opacity="0.92" />
        ))}
      </motion.g>

      <motion.g
        style={{ transformOrigin: '0px 240px' }}
        animate={{ rotate: isWindowOpen ? [1.4, -2.2, 1.4] : [0.5, -0.7, 0.5] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M-6 232 Q78 248 148 286 M68 252 Q105 224 142 220"
          fill="none"
          stroke="#7A5268"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {[
          { cx: 146, cy: 284, r: 20, c: '#FFDCE8' },
          { cx: 112, cy: 266, r: 24, c: '#F9A8D4' },
          { cx: 78, cy: 246, r: 22, c: '#FFEAF2' },
          { cx: 138, cy: 220, r: 18, c: '#FBCFE8' },
        ].map((b, i) => (
          <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={b.c} opacity="0.9" />
        ))}
      </motion.g>

      {/* Subtle golden shimmer catching the girl's attention outside */}
      {isNoticing && !isWindowOpen && (
        <motion.g
          animate={{ opacity: [0.25, 1, 0.3], scale: [0.85, 1.25, 0.85], y: [0, -8, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '435px 195px' }}
        >
          <circle cx="435" cy="195" r="22" fill="#FFF7D6" opacity="0.48" />
          <path
            d="M435 178 L439 191 L452 195 L439 199 L435 212 L431 199 L418 195 L431 191 Z"
            fill="#FFFDF5"
          />
        </motion.g>
      )}
    </svg>
  );
};
