import React from 'react';
import { motion } from 'framer-motion';

export type GirlPose =
  | 'sitting'
  | 'noticing'
  | 'approaching'
  | 'pause'
  | 'opening'
  | 'surprised'
  | 'receiving';

interface PrincessGirlCharacterProps {
  pose: GirlPose;
  isWindowOpen: boolean;
}

export const PrincessGirlCharacter: React.FC<PrincessGirlCharacterProps> = ({
  pose,
  isWindowOpen,
}) => {
  const isStanding = pose !== 'sitting' && pose !== 'noticing';
  const isWalking = pose === 'approaching';
  const isReaching = pose === 'opening';
  const isSurprised = pose === 'surprised';
  const isReceiving = pose === 'receiving';

  return (
    <svg
      viewBox="0 0 900 560"
      className="pointer-events-none absolute inset-0 z-25 h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skinShade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE5DA" />
          <stop offset="65%" stopColor="#F8D2C2" />
          <stop offset="100%" stopColor="#EBBCAE" />
        </linearGradient>

        <linearGradient id="hairMain" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#7C4D59" />
          <stop offset="50%" stopColor="#5D3744" />
          <stop offset="100%" stopColor="#432530" />
        </linearGradient>

        <linearGradient id="hairSunlit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B98276" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7C4D59" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="dressSilk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE8F0" />
          <stop offset="45%" stopColor="#F9BFD4" />
          <stop offset="100%" stopColor="#E390B2" />
        </linearGradient>

        <linearGradient id="dressBodice" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FBCADE" />
          <stop offset="100%" stopColor="#DF83A7" />
        </linearGradient>

        <linearGradient id="dressGoldTrim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBE3A5" />
          <stop offset="100%" stopColor="#CE9D58" />
        </linearGradient>

        <radialGradient id="girlShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8C4B65" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8C4B65" stopOpacity="0" />
        </radialGradient>

        <filter id="characterRim" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="-2" dy="4" stdDeviation="4" floodColor="#8F4663" floodOpacity="0.2" />
        </filter>
      </defs>

      <motion.g
        animate={{
          x: isStanding ? -64 : 0,
          y: isStanding ? -28 : 0,
        }}
        transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
        filter="url(#characterRim)"
      >
        {/* Ground Contact Shadow */}
        <motion.ellipse
          cx="612"
          cy={isStanding ? 472 : 444}
          rx={isStanding ? 34 : 24}
          ry="7"
          fill="url(#girlShadow)"
        />

        {/* Breathing + Graceful Stride Motion */}
        <motion.g
          animate={
            isWalking
              ? { y: [0, -3.5, 0, -3.5, 0] }
              : { y: [0, -1.8, 0] }
          }
          transition={{
            duration: isWalking ? 1.55 : 3.6,
            repeat: isWalking ? 1 : Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* ================= LOWER BODY / LONG SILK DRESS SKIRT ================= */}
          {!isStanding ? (
            <g id="girl-sitting-skirt">
              {/* Seated pastel-pink princess skirt draping smoothly off the cushioned bench */}
              <path
                d="M590 330 Q615 326 638 332 Q652 365 656 392 Q616 408 574 422 Q564 388 576 355 Z"
                fill="url(#dressSilk)"
                stroke="#E59BB8"
                strokeWidth="1.2"
              />
              {/* Soft silk skirt drape folds */}
              <path d="M598 335 Q592 380 584 416" fill="none" stroke="#FFF4F8" strokeOpacity="0.65" strokeWidth="2.2" />
              <path d="M618 336 Q618 375 614 402" fill="none" stroke="#D97DA2" strokeOpacity="0.4" strokeWidth="1.8" />
              {/* Delicate slipper peeking gracefully */}
              <ellipse cx="576" cy="434" rx="10" ry="5" fill="#F29DBB" />
              <ellipse cx="576" cy="432" rx="4" ry="2.2" fill="#FFF8EE" />
            </g>
          ) : (
            <g id="girl-standing-skirt">
              {/* Subtle slippers at hem */}
              <ellipse cx="603" cy="466" rx="10" ry="5" fill="#F29DBB" />
              <ellipse cx="621" cy="466" rx="10" ry="5" fill="#E389AA" />
              {/* Flowing floor-skimming pastel-pink silk gown */}
              <motion.path
                d="M593 324 L635 324 Q654 392 664 460 Q616 472 568 460 Q580 392 593 324 Z"
                fill="url(#dressSilk)"
                stroke="#E496B5"
                strokeWidth="1.3"
                style={{ transformOrigin: '614px 324px' }}
                animate={
                  isWindowOpen
                    ? { skewX: [0, 2.4, 0.5, 2.8, 0] }
                    : isWalking
                      ? { skewX: [0, -2, 1.5, 0] }
                      : { skewX: 0 }
                }
                transition={{ duration: isWindowOpen ? 3.5 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Fine lace & silk pleat highlights */}
              <path d="M604 328 Q595 398 586 459" fill="none" stroke="#FFF6FA" strokeOpacity="0.72" strokeWidth="2.4" />
              <path d="M618 328 Q622 398 626 462" fill="none" stroke="#D7789E" strokeOpacity="0.38" strokeWidth="1.8" />
              <path d="M630 328 Q641 395 650 458" fill="none" stroke="#FFF6FA" strokeOpacity="0.52" strokeWidth="1.8" />
              {/* Gold scalloped lace hem */}
              <path
                d="M571 456 Q616 467 661 456"
                fill="none"
                stroke="url(#dressGoldTrim)"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
            </g>
          )}

          {/* ================= BACK FLOWING LONG WAVY HAIR ================= */}
          <motion.g
            style={{ transformOrigin: '616px 214px' }}
            animate={
              isWindowOpen
                ? { rotate: [0, 6.5, 1.8, 7.5, 0] }
                : isWalking
                  ? { rotate: [0, 3.2, 0] }
                  : { rotate: [0, 1.2, 0] }
            }
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M610 198 Q656 202 662 252 Q668 296 654 336 Q642 356 632 344 Q626 314 624 276 Q616 242 610 198 Z"
              fill="url(#hairMain)"
            />
            {/* Soft wavy hair locks & sunlit highlight */}
            <path
              d="M628 214 Q650 245 648 294 Q646 318 638 334"
              fill="none"
              stroke="url(#hairSunlit)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M636 226 Q656 258 652 308"
              fill="none"
              stroke="#3B1E28"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* ================= TORSO & DETAILED PASTEL-PINK PRINCESS BODICE ================= */}
          <motion.g
            style={{ transformOrigin: '614px 326px' }}
            animate={{
              rotate: pose === 'noticing' ? -4 : pose === 'pause' ? -2 : isSurprised ? 2.5 : 0,
            }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Slender neck & collarbone shading */}
            <path d="M604 252 L618 252 L619 272 L603 272 Z" fill="url(#skinShade)" />
            <ellipse cx="606" cy="272" rx="14" ry="7" fill="#FCE2D7" />

            {/* Fitted Princess Bodice */}
            <path
              d="M592 272 Q614 278 634 272 L636 326 Q614 333 592 326 Z"
              fill="url(#dressBodice)"
              stroke="#DC82A6"
              strokeWidth="1.4"
            />
            {/* Cream silk stomacher insert & delicate gold lacing */}
            <path d="M601 275 L616 276 L613 326 L602 326 Z" fill="#FFF4F8" opacity="0.88" />
            <path
              d="M603 283 L614 290 M614 283 L603 290 M603 296 L614 303 M614 296 L603 303"
              stroke="url(#dressGoldTrim)"
              strokeWidth="1.2"
            />
            {/* Gold waist sash */}
            <path d="M592 323 Q614 330 636 323" fill="none" stroke="url(#dressGoldTrim)" strokeWidth="2.8" />

            {/* Puffed Sheer Princess Sleeve (far/back shoulder) */}
            <ellipse cx="595" cy="278" rx="10" ry="9" fill="#FFE6F0" stroke="#E5A2BE" strokeWidth="1.2" />

            {/* ================= HEAD & EXPRESSIVE FACIAL FEATURES ================= */}
            <motion.g
              style={{ transformOrigin: '609px 236px' }}
              animate={{
                rotate:
                  pose === 'sitting'
                    ? -1
                    : pose === 'noticing'
                      ? -8
                      : isSurprised
                        ? -10
                        : isReceiving
                          ? -4
                          : 0,
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Sculpted face profile / 3/4 view */}
              <path
                d="M585 224 Q584 202 608 201 Q632 202 632 228 Q632 252 608 258 Q592 257 586 244 Q583 235 585 224 Z"
                fill="url(#skinShade)"
              />
              {/* Delicate nose bridge & chin contour */}
              <path
                d="M585 232 L581.5 237.5 Q583.5 240 586 240"
                fill="none"
                stroke="#DFB3A3"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              {/* Soft rosy cheek */}
              <ellipse cx="597" cy="242" rx="6" ry="3.4" fill="#F69EB2" opacity="0.45" />

              {/* Golden sunlight rim on face when window opens */}
              {isWindowOpen && (
                <path
                  d="M585 216 Q581 232 586 248"
                  fill="none"
                  stroke="#FFF7D9"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.78"
                />
              )}

              {/* Expressive Eye (widens softly when surprised by the bird!) */}
              <motion.g
                style={{ transformOrigin: '594px 231px' }}
                animate={
                  isSurprised
                    ? { scaleY: 1.18, scaleX: 1.08 }
                    : { scaleY: [1, 1, 0.08, 1, 1] }
                }
                transition={
                  isSurprised
                    ? { duration: 0.35 }
                    : { duration: 4.8, times: [0, 0.46, 0.49, 0.52, 1], repeat: Infinity }
                }
              >
                <ellipse cx="594" cy="231" rx="3.4" ry="4.2" fill="#FFFDFD" />
                <ellipse cx="593.2" cy="231.2" rx="2.4" ry="3.3" fill="#4A2D3D" />
                <circle cx="592.3" cy="229.8" r="1.0" fill="#FFFFFF" />
                <circle cx="594.3" cy="232.5" r="0.5" fill="#FFE6B5" />
                {/* Upper lash line */}
                <path
                  d="M589.5 229 Q593.5 225.8 598 229"
                  fill="none"
                  stroke="#3E202C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Delicate Eyebrow (raises gently in wonder/surprise) */}
              <motion.path
                d="M589.5 223 Q594 220.5 598.5 222.5"
                fill="none"
                stroke="#5A3441"
                strokeWidth="1.4"
                strokeLinecap="round"
                animate={{ y: isSurprised ? -2.2 : pose === 'noticing' ? -1 : 0 }}
                transition={{ duration: 0.4 }}
              />

              {/* Mouth: gentle serene smile -> softly parted expression in surprise */}
              {isSurprised ? (
                <ellipse cx="589" cy="248" rx="2.2" ry="1.8" fill="#CE7689" />
              ) : (
                <path
                  d="M586.5 247.5 Q590.5 250.5 595 248"
                  fill="none"
                  stroke="#C97387"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}

              {/* Sculpted Crown Hair, Bangs & Golden Pearl Hairpin */}
              <path
                d="M583 224 Q585 194 614 194 Q639 195 639 228 Q638 250 626 264 Q620 242 613 228 Q598 220 583 224 Z"
                fill="url(#hairMain)"
              />
              {/* Soft side lock framing cheek */}
              <path
                d="M604 222 Q608 242 602 260"
                fill="none"
                stroke="#4D2B37"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Pearl & Gold Hair Ornament (NO hearts) */}
              <g transform="translate(623, 214)">
                <ellipse cx="0" cy="0" rx="6" ry="2.6" fill="url(#dressGoldTrim)" transform="rotate(-18)" />
                <circle cx="0" cy="0" r="2.6" fill="#FFFDF8" />
              </g>
            </motion.g>

            {/* ================= ARTICULATED FOREGROUND ARM & PUFFED SLEEVE ================= */}
            <motion.g
              style={{ transformOrigin: '606px 280px' }}
              animate={
                isReaching
                  ? { rotate: 54, x: -16, y: -14 }
                  : isSurprised
                    ? { rotate: 24, x: -5, y: -6 }
                    : isReceiving
                      ? { rotate: 38, x: -10, y: -4 }
                      : pose === 'pause'
                        ? { rotate: 16, x: -3, y: 0 }
                        : isStanding
                          ? { rotate: 8, x: -1, y: 2 }
                          : { rotate: -8, x: 0, y: 10 }
              }
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Sheer Puffed Sleeve */}
              <ellipse cx="608" cy="282" rx="11.5" ry="11" fill="#FFEAF2" stroke="#E49EB9" strokeWidth="1.4" />
              {/* Slender forearm */}
              <path
                d="M604 290 Q585 308 574 326"
                fill="none"
                stroke="url(#skinShade)"
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              {/* Graceful hand */}
              <ellipse cx="571" cy="329" rx="5.5" ry="4.2" fill="#FCE2D7" transform="rotate(-25 571 329)" />
            </motion.g>
          </motion.g>
        </motion.g>
      </motion.g>
    </svg>
  );
};
