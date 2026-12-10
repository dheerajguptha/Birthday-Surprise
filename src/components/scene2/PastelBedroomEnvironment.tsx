import React from 'react';
import { motion } from 'framer-motion';

interface PastelBedroomEnvironmentProps {
  isUnlatching: boolean;
  isWindowOpen: boolean;
  isNoticing: boolean;
}

export const PastelBedroomEnvironment: React.FC<PastelBedroomEnvironmentProps> = ({
  isUnlatching,
  isWindowOpen,
  isNoticing,
}) => {
  return (
    <>
      {/* ================= LAYER 1: BEDROOM WALLS, FLOOR & FURNITURE WITH WINDOW CUTOUT ================= */}
      <svg
        viewBox="0 0 900 560"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="royalWallGrad" x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stopColor="#FFF4F8" />
            <stop offset="50%" stopColor="#FFE2ED" />
            <stop offset="100%" stopColor="#F6CCE0" />
          </linearGradient>

          <linearGradient id="royalWainscotGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF9FB" />
            <stop offset="100%" stopColor="#F8DFEA" />
          </linearGradient>

          <linearGradient id="royalFloorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F3D1C6" />
            <stop offset="65%" stopColor="#E6B8AC" />
            <stop offset="100%" stopColor="#D9A79B" />
          </linearGradient>

          <linearGradient id="royalDuvetGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBC3D9" />
            <stop offset="55%" stopColor="#F19EC0" />
            <stop offset="100%" stopColor="#E484AD" />
          </linearGradient>

          <linearGradient id="woodTrimGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBF4EC" />
            <stop offset="55%" stopColor="#EED9C7" />
            <stop offset="100%" stopColor="#DFC2AE" />
          </linearGradient>

          <linearGradient id="goldAccentGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7DC9C" />
            <stop offset="50%" stopColor="#DFB36B" />
            <stop offset="100%" stopColor="#C4914B" />
          </linearGradient>

          <radialGradient id="roomLampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0C7" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#FFD7B5" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FFD7B5" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ambientAO" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8E4E68" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8E4E68" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="artSkyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D8BBE3" />
            <stop offset="50%" stopColor="#F8C8DA" />
            <stop offset="100%" stopColor="#FFE6CC" />
          </linearGradient>

          <filter id="furnitureShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#9A4D6D" floodOpacity="0.18" />
          </filter>

          {/* Cutout mask so the outside backdrop shows cleanly through the window opening */}
          <mask id="windowApertureMask">
            <rect x="0" y="0" width="900" height="560" fill="#FFFFFF" />
            <rect x="286" y="46" width="288" height="278" rx="6" fill="#000000" />
          </mask>
        </defs>

        {/* Walls & Paneling (masked at the window opening) */}
        <g mask="url(#windowApertureMask)">
          <rect x="0" y="0" width="900" height="428" fill="url(#royalWallGrad)" />

          {/* Subtle damask/striped wall molding */}
          {[55, 130, 205, 650, 725, 800, 875].map((x) => (
            <line
              key={x}
              x1={x}
              y1="0"
              x2={x}
              y2="342"
              stroke="#FFFFFF"
              strokeOpacity="0.32"
              strokeWidth="2"
            />
          ))}

          {/* Crown molding at ceiling */}
          <rect x="0" y="0" width="900" height="16" fill="#FFFDFB" opacity="0.88" />
          <line x1="0" y1="16" x2="900" y2="16" stroke="#E9C2D3" strokeWidth="2" />

          {/* Wainscoting */}
          <rect x="0" y="340" width="900" height="90" fill="url(#royalWainscotGrad)" />
          <rect x="0" y="336" width="900" height="7" rx="3" fill="#FFFFFF" opacity="0.9" />
          <rect x="26" y="354" width="212" height="58" rx="6" fill="none" stroke="#F0CCDA" strokeWidth="1.8" />
          <rect x="646" y="354" width="222" height="58" rx="6" fill="none" stroke="#F0CCDA" strokeWidth="1.8" />
        </g>

        {/* Warm Honey-Oak Plank Floor */}
        <rect x="0" y="425" width="900" height="135" fill="url(#royalFloorGrad)" />
        {[448, 476, 508, 542].map((y) => (
          <line key={y} x1="0" y1={y} x2="900" y2={y} stroke="#C9968A" strokeOpacity="0.35" strokeWidth="1.4" />
        ))}

        {/* Woven Cream & Pastel-Rose Rug */}
        <ellipse cx="472" cy="496" rx="232" ry="45" fill="#FFF9FA" opacity="0.95" />
        <ellipse cx="472" cy="496" rx="212" ry="37" fill="none" stroke="#EAB8CC" strokeWidth="2.5" />
        <ellipse cx="472" cy="496" rx="186" ry="29" fill="none" stroke="#DFB36B" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="8 6" />

        {/* Architectural Window Trim & Recessed Wooden Jamb */}
        <rect
          x="278"
          y="38"
          width="304"
          height="294"
          rx="8"
          fill="none"
          stroke="url(#woodTrimGrad)"
          strokeWidth="18"
          filter="url(#furnitureShadow)"
        />
        <rect x="286" y="46" width="288" height="278" rx="4" fill="none" stroke="#D2B29C" strokeWidth="3" />
        {/* Deep wooden sill */}
        <rect x="260" y="322" width="340" height="18" rx="7" fill="url(#woodTrimGrad)" stroke="#CEAE98" strokeWidth="2" />
        {/* Small porcelain flower pot on left sill */}
        <path d="M294 322 L289 298 L314 298 L309 322 Z" fill="#FFFDFB" stroke="#E5B9C9" strokeWidth="1.6" />
        <path d="M301 298 Q294 282 288 276 M301 298 Q304 279 310 273" fill="none" stroke="#7EB193" strokeWidth="2" />
        <circle cx="288" cy="276" r="5.5" fill="#F8AFC8" />
        <circle cx="310" cy="273" r="5.5" fill="#FFD6E4" />

        {/* ================= ORNATE CANOPY BED (LEFT) ================= */}
        <g id="royal-canopy-bed">
          <ellipse cx="130" cy="444" rx="130" ry="16" fill="url(#ambientAO)" />
          <g filter="url(#furnitureShadow)">
            {/* Canopy Posts & Draped Blush Canopy */}
            <rect x="14" y="64" width="12" height="378" rx="5" fill="url(#woodTrimGrad)" stroke="#D4B5A0" strokeWidth="1.5" />
            <rect x="228" y="88" width="12" height="354" rx="5" fill="url(#woodTrimGrad)" stroke="#D4B5A0" strokeWidth="1.5" />
            <path d="M12 68 Q128 96 244 88 L236 122 Q128 112 18 118 Z" fill="#FFE6EF" opacity="0.92" />
            <path d="M18 110 Q38 228 24 342 L10 342 Q12 225 14 110 Z" fill="#FFF2F6" opacity="0.88" />

            {/* Tufted Headboard with Gold Crest */}
            <path
              d="M24 236 Q24 200 62 200 L194 200 Q230 200 230 236 L230 352 L24 352 Z"
              fill="#FFF9FB"
              stroke="#E9BBD0"
              strokeWidth="3"
            />
            <circle cx="127" cy="214" r="6" fill="url(#goldAccentGrad)" />

            {/* Silk Pillows & Embroidered Bolster (NO hearts) */}
            <rect x="38" y="274" width="76" height="44" rx="18" fill="#FFFFFF" stroke="#F4CADB" strokeWidth="2" />
            <rect x="118" y="276" width="78" height="42" rx="18" fill="#FFF2F7" stroke="#F4CADB" strokeWidth="2" />
            <rect x="78" y="294" width="54" height="24" rx="12" fill="#FFE3D6" stroke="#EEBCA9" strokeWidth="1.5" />

            {/* Mattress & Draped Silk Duvet */}
            <rect x="16" y="314" width="226" height="106" rx="20" fill="#FFFDFB" stroke="#E9B8CD" strokeWidth="2.5" />
            <path
              d="M16 334 Q129 318 242 334 L242 408 Q242 424 224 424 L34 424 Q16 424 16 408 Z"
              fill="url(#royalDuvetGrad)"
            />
            <path
              d="M16 372 Q129 360 242 372 L242 408 Q242 424 224 424 L34 424 Q16 424 16 408 Z"
              fill="#FFE5D8"
              opacity="0.95"
            />
          </g>
        </g>

        {/* ================= BEDSIDE TABLE & WARM CRYSTAL LAMP ================= */}
        <g id="bedside-lamp">
          <ellipse cx="268" cy="442" rx="34" ry="8" fill="url(#ambientAO)" />
          <circle cx="268" cy="276" r="72" fill="url(#roomLampGlow)" />
          <rect x="242" y="330" width="52" height="108" rx="10" fill="#FFF9FA" stroke="#E7BACB" strokeWidth="2.2" />
          <rect x="250" y="342" width="36" height="26" rx="6" fill="#FFEBF2" />
          <circle cx="268" cy="355" r="2.8" fill="url(#goldAccentGrad)" />
          <rect x="250" y="376" width="36" height="26" rx="6" fill="#FFEBF2" />
          <circle cx="268" cy="389" r="2.8" fill="url(#goldAccentGrad)" />

          {/* Lamp */}
          <rect x="262" y="308" width="12" height="22" rx="4" fill="url(#goldAccentGrad)" />
          <ellipse cx="268" cy="328" rx="14" ry="4" fill="#D5A664" />
          <path d="M249 308 L256 276 L280 276 L287 308 Z" fill="#FFF0D8" stroke="#E5B789" strokeWidth="2" />
        </g>

        {/* ================= RIGHT VANITY / BOOKCASE & BOTANICAL ART ================= */}
        <g id="right-furniture">
          {/* Gilded Framed Painting (NO hearts) */}
          <rect
            x="702"
            y="102"
            width="88"
            height="108"
            rx="10"
            fill="#FFFDFB"
            stroke="url(#goldAccentGrad)"
            strokeWidth="4"
            filter="url(#furnitureShadow)"
          />
          <rect x="713" y="113" width="66" height="86" rx="5" fill="url(#artSkyGrad)" />
          <circle cx="746" cy="140" r="11" fill="#FFF9E0" opacity="0.9" />
          <path d="M713 174 Q740 160 779 175 L779 199 L713 199 Z" fill="#C493B5" opacity="0.72" />

          {/* Carved Bookcase */}
          <ellipse cx="782" cy="448" rx="94" ry="12" fill="url(#ambientAO)" />
          <rect
            x="694"
            y="298"
            width="174"
            height="146"
            rx="12"
            fill="#FFF7FA"
            stroke="#DFABC1"
            strokeWidth="2.5"
            filter="url(#furnitureShadow)"
          />
          <rect x="708" y="316" width="146" height="46" rx="7" fill="#FBE5EE" stroke="#ECC6D6" strokeWidth="1.4" />
          <rect x="708" y="374" width="146" height="46" rx="7" fill="#FBE5EE" stroke="#ECC6D6" strokeWidth="1.4" />
          <circle cx="781" cy="339" r="3.5" fill="url(#goldAccentGrad)" />
          <circle cx="781" cy="397" r="3.5" fill="url(#goldAccentGrad)" />

          {/* Vintage books & peony vase */}
          <rect x="716" y="282" width="48" height="16" rx="3" fill="#F4B2C9" />
          <rect x="722" y="268" width="40" height="14" rx="3" fill="#FFE0CF" />
          <path d="M816 298 L810 264 L840 264 L834 298 Z" fill="#FFFDFB" stroke="#E5B7C9" strokeWidth="2" />
          <circle cx="815" cy="248" r="8" fill="#F6A6C2" />
          <circle cx="831" cy="246" r="8" fill="#FBC4D8" />
          <circle cx="823" cy="238" r="7.5" fill="#FFE2EE" />
        </g>

        {/* ================= WINDOW BENCH ================= */}
        <g id="royal-window-bench">
          <ellipse cx="622" cy="444" rx="58" ry="10" fill="url(#ambientAO)" />
          <g filter="url(#furnitureShadow)">
            <rect x="572" y="382" width="100" height="58" rx="14" fill="#FFF9FB" stroke="#E9BCD0" strokeWidth="2.5" />
            <rect x="575" y="368" width="94" height="19" rx="9" fill="#F6B2CC" />
          </g>
        </g>
      </svg>

      {/* ================= LAYER 2: TRUE 3D PERSPECTIVE WOODEN WINDOW PANELS ================= */}
      <div
        className="pointer-events-none absolute z-15"
        style={{
          left: '31.78%',
          top: '8.21%',
          width: '32%',
          height: '49.64%',
          perspective: '1250px',
        }}
        aria-hidden="true"
      >
        {/* Left Wooden Casement Door */}
        <motion.div
          initial={false}
          animate={{
            rotateY: isWindowOpen ? -108 : 0,
          }}
          transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
          }}
          className="absolute top-0 left-0 h-full w-1/2 rounded-l-[4px] border-[5px] border-[#EFE0D0] bg-white/15 shadow-[inset_0_0_0_2px_#D2B19B,4px_0_14px_rgba(140,86,108,0.18)] backdrop-blur-[0.5px]"
        >
          {/* Wooden muntins dividing glass panes */}
          <div className="pointer-events-none absolute inset-x-0 top-1/3 h-[3px] bg-[#EFE0D0]" />
          <div className="pointer-events-none absolute inset-x-0 top-2/3 h-[3px] bg-[#EFE0D0]" />
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#EFE0D0]" />
          {/* Diagonal glass sheen */}
          <div
            className="absolute inset-0 opacity-35"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.08) 38%, transparent 55%)',
            }}
          />
          {/* Animated Brass Latch */}
          <motion.div
            animate={{ rotate: isUnlatching || isWindowOpen ? -55 : 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute top-1/2 right-1 h-4 w-1.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#F5D68E] to-[#C69049] shadow-xs"
          />
        </motion.div>

        {/* Right Wooden Casement Door */}
        <motion.div
          initial={false}
          animate={{
            rotateY: isWindowOpen ? 108 : 0,
          }}
          transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: 'right center',
            transformStyle: 'preserve-3d',
          }}
          className="absolute top-0 right-0 h-full w-1/2 rounded-r-[4px] border-[5px] border-[#EFE0D0] bg-white/15 shadow-[inset_0_0_0_2px_#D2B19B,-4px_0_14px_rgba(140,86,108,0.18)] backdrop-blur-[0.5px]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-1/3 h-[3px] bg-[#EFE0D0]" />
          <div className="pointer-events-none absolute inset-x-0 top-2/3 h-[3px] bg-[#EFE0D0]" />
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#EFE0D0]" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.05) 42%, transparent 60%)',
            }}
          />
          <motion.div
            animate={{ rotate: isUnlatching || isWindowOpen ? 55 : 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute top-1/2 left-1 h-4 w-1.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#F5D68E] to-[#C69049] shadow-xs"
          />
        </motion.div>
      </div>

      {/* ================= LAYER 3: GOLDEN SUNLIGHT BEAMS & BILLOWING SHEER CURTAINS ================= */}
      <svg
        viewBox="0 0 900 560"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sunFloodClosed" x1="0.1" y1="0" x2="0.65" y2="1">
            <stop offset="0%" stopColor="#FFF9E3" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#FFE6CE" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFE6CE" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="sunFloodOpen" x1="0.08" y1="0" x2="0.62" y2="1">
            <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.82" />
            <stop offset="48%" stopColor="#FFE8C7" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#FFE4DA" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="chiffonFold1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFDFD" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#FFE9F2" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#F8CADB" stopOpacity="0.82" />
          </linearGradient>

          <linearGradient id="chiffonFold2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF8FA" stopOpacity="0.74" />
            <stop offset="55%" stopColor="#FFE4DF" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#F4B7CE" stopOpacity="0.66" />
          </linearGradient>
        </defs>

        {/* Volumetric Sunlight Shafts */}
        <motion.polygon
          points="288,322 572,322 738,545 225,545"
          fill={isWindowOpen ? 'url(#sunFloodOpen)' : 'url(#sunFloodClosed)'}
          animate={{
            opacity: isWindowOpen ? 0.94 : isNoticing ? 0.68 : 0.52,
          }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Sunlit Floor Reflection */}
        <motion.polygon
          points="318,428 578,428 666,512 272,512"
          fill="#FFF6DE"
          animate={{ opacity: isWindowOpen ? 0.44 : 0.16 }}
          transition={{ duration: 1.5 }}
        />

        {/* Curtain Rod */}
        <rect x="234" y="28" width="392" height="7" rx="3.5" fill="url(#goldAccentGrad)" />
        <circle cx="234" cy="31.5" r="8" fill="url(#goldAccentGrad)" />
        <circle cx="626" cy="31.5" r="8" fill="url(#goldAccentGrad)" />

        {/* Left Sheer Curtains (3 organic layered pleats) */}
        {[
          { d: 'M246 34 L306 34 Q298 170 310 310 Q294 364 274 378 Q248 368 240 312 Q250 170 246 34 Z', delay: 0, amp: -12 },
          { d: 'M270 34 L318 34 Q310 172 322 314 Q306 360 288 372 Q270 362 262 310 Q272 172 270 34 Z', delay: 0.2, amp: -9 },
          { d: 'M292 34 L334 34 Q326 174 336 312 Q322 354 306 365 Q290 356 284 306 Q294 172 292 34 Z', delay: 0.4, amp: -15 },
        ].map((pleat, idx) => (
          <motion.path
            key={`l-curtain-${idx}`}
            d={pleat.d}
            fill={idx === 1 ? 'url(#chiffonFold2)' : 'url(#chiffonFold1)'}
            stroke="#F4C7D8"
            strokeWidth="1"
            style={{ transformOrigin: '286px 34px' }}
            animate={
              isWindowOpen
                ? {
                    rotate: [-2, pleat.amp, -4, pleat.amp * 0.8, -2],
                    skewX: [0, -6.5, -2, -7.5, -2],
                  }
                : { rotate: [0, -0.7, 0], skewX: 0 }
            }
            transition={{
              duration: isWindowOpen ? 3.8 : 5.5,
              delay: pleat.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Right Sheer Curtains (3 organic layered pleats) */}
        {[
          { d: 'M554 34 L614 34 Q620 170 622 312 Q610 368 586 378 Q560 364 550 310 Q562 170 554 34 Z', delay: 0.1, amp: 12 },
          { d: 'M542 34 L590 34 Q596 172 598 310 Q586 362 568 372 Q552 360 540 314 Q550 172 542 34 Z', delay: 0.3, amp: 10 },
          { d: 'M528 34 L570 34 Q574 172 576 306 Q566 356 550 365 Q536 354 526 312 Q536 174 528 34 Z', delay: 0.5, amp: 15 },
        ].map((pleat, idx) => (
          <motion.path
            key={`r-curtain-${idx}`}
            d={pleat.d}
            fill={idx === 1 ? 'url(#chiffonFold2)' : 'url(#chiffonFold1)'}
            stroke="#F4C7D8"
            strokeWidth="1"
            style={{ transformOrigin: '574px 34px' }}
            animate={
              isWindowOpen
                ? {
                    rotate: [2, pleat.amp, 4, pleat.amp * 0.8, 2],
                    skewX: [0, 6.5, 2, 7.5, 2],
                  }
                : { rotate: [0, 0.7, 0], skewX: 0 }
            }
            transition={{
              duration: isWindowOpen ? 3.6 : 5.5,
              delay: pleat.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </>
  );
};
