import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Eye, EyeOff, KeyRound, Sparkles } from 'lucide-react';
import { storyConfig } from '../../storyConfig';
import { RoyalCoverBackdrop } from '../scene1/RoyalCoverBackdrop';

interface Scene1LoginProps {
  onSuccess: () => void;
  onUnlockStart?: () => void;
}

const IntricateGoldCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="ornateCornerGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F8DFA2" />
        <stop offset="50%" stopColor="#CFA054" />
        <stop offset="100%" stopColor="#9B6A2B" />
      </linearGradient>
    </defs>
    {/* Outer gilded bracket */}
    <path
      d="M6 54 L6 12 Q6 6 12 6 L54 6"
      fill="none"
      stroke="url(#ornateCornerGold)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Inner filigree scrolls */}
    <path
      d="M11 44 Q11 18 28 13 Q18 20 18 33 M14 14 Q28 10 42 11 M20 22 C26 16 32 17 34 22 C28 24 23 24 20 22 Z M22 20 C16 26 17 32 22 34 C24 28 24 23 22 20 Z"
      fill="none"
      stroke="url(#ornateCornerGold)"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
    <circle cx="12.5" cy="12.5" r="2.7" fill="url(#ornateCornerGold)" />
    <circle cx="29" cy="13" r="1.5" fill="url(#ornateCornerGold)" />
    <circle cx="13" cy="29" r="1.5" fill="url(#ornateCornerGold)" />
    <circle cx="46" cy="11" r="1.2" fill="url(#ornateCornerGold)" />
    <circle cx="11" cy="46" r="1.2" fill="url(#ornateCornerGold)" />
  </svg>
);

const RoseGoldWaxSeal: React.FC = () => (
  <div className="relative flex h-20 w-20 items-center justify-center">
    {/* Hand-pressed scalloped organic wax silhouette */}
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full drop-shadow-[0_12px_22px_rgba(130,58,68,0.42)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="roseGoldWaxGrad" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FCE4DC" />
          <stop offset="28%" stopColor="#EAA8A2" />
          <stop offset="68%" stopColor="#CA777B" />
          <stop offset="100%" stopColor="#9E4F56" />
        </radialGradient>
        <linearGradient id="waxRimHighlight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF5E8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B86B70" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path
        d="M50 6 C57 6 62 10 68 9 C75 8 81 13 84 20 C88 26 94 31 93 39 C92 46 96 53 93 60 C90 67 91 74 85 80 C79 85 74 92 66 91 C59 90 53 95 46 93 C39 91 31 93 25 88 C19 83 12 80 11 72 C10 65 5 59 7 51 C9 44 6 36 11 30 C16 24 17 16 25 13 C32 10 38 6 45 7 Z"
        fill="url(#roseGoldWaxGrad)"
        stroke="url(#waxRimHighlight)"
        strokeWidth="1.5"
      />
      {/* Pressed inner seal ring */}
      <circle
        cx="50"
        cy="50"
        r="31"
        fill="none"
        stroke="#FBE4B4"
        strokeOpacity="0.72"
        strokeWidth="1.6"
      />
      <circle
        cx="50"
        cy="50"
        r="27"
        fill="none"
        stroke="#8B4047"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
    </svg>
    <Crown className="absolute h-6 w-6 text-[#FFF4D6] drop-shadow-[0_1px_2px_rgba(95,35,42,0.5)]" />
  </div>
);

const PAPER_NOISE_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.045'/%3E%3C/svg%3E\")";

export const Scene1Login: React.FC<Scene1LoginProps> = ({
  onSuccess,
  onUnlockStart,
}) => {
  const [value, setValue] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const { login } = storyConfig;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isUnlocking) return;

    if (value.trim() === login.password) {
      setHasError(false);
      setIsUnlocking(true);
      onUnlockStart?.();
      window.setTimeout(() => {
        onSuccess();
      }, 540);
    } else {
      setHasError(true);
      setErrorCount((c) => c + 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    if (hasError) {
      setHasError(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full items-center justify-center px-4 py-14"
      aria-label="Royal birthday invitation cover screen"
    >
      {/* Full-Screen Dreamy Vintage Pastel-Pink Bedroom Backdrop */}
      <RoyalCoverBackdrop />

      {/* Main Luxurious Fairytale Invitation */}
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.96 }}
        animate={
          isUnlocking
            ? { scale: 1.045, opacity: 0, y: -12 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: isUnlocking ? 0.48 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-6 w-full max-w-[460px]"
      >
        {/* Warm Champagne-Gold Atmospheric Halo */}
        <div
          className="pointer-events-none absolute -inset-6 rounded-[40px] bg-[#FFF2D4]/45 blur-2xl"
          aria-hidden="true"
        />

        {/* Layered Backing Folio Card for Stationary Depth */}
        <div
          className="pointer-events-none absolute -inset-2 rotate-[1.4deg] rounded-[28px] border border-[#E5C690]/75 bg-gradient-to-br from-[#F9E4EB] via-[#F6E6D4] to-[#EED2C7] shadow-[0_24px_55px_rgba(122,52,76,0.22)]"
          aria-hidden="true"
        />

        {/* Sculpted Rose-Gold Wax Seal crowning the top border */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={
            isUnlocking
              ? { scale: 1.28, opacity: 0, rotate: 12 }
              : { scale: 1, opacity: 1, y: [0, -2.5, 0] }
          }
          transition={
            isUnlocking
              ? { duration: 0.36 }
              : { y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }, default: { duration: 0.45, delay: 0.05 } }
          }
          className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2"
        >
          <RoseGoldWaxSeal />
        </motion.div>

        {/* Cream Parchment Invitation Card Body */}
        <div
          className="relative overflow-hidden rounded-[26px] border-2 border-[#CFA054] px-7 pt-14 pb-9 text-center shadow-[0_32px_82px_rgba(116,48,72,0.3),0_2px_18px_rgba(255,253,242,0.92)_inset] sm:px-11 sm:pt-16 sm:pb-10"
          style={{
            background:
              'radial-gradient(circle at 26% 18%, #FFFDF9 0%, #FAF0DC 54%, #EFE0C2 100%)',
          }}
        >
          {/* Woven Cotton Parchment Fiber Texture */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: PAPER_NOISE_URI }}
            aria-hidden="true"
          />

          {/* Subtle Inner Edge Shading for Paper Thickness */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0_0_26px_rgba(180,132,76,0.12)]"
            aria-hidden="true"
          />

          {/* Intricate Double Champagne-Gold Border */}
          <div
            className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-[#CFA054]/75 sm:inset-3 sm:rounded-[20px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-[14px] rounded-[14px] border border-[#DFB979]/45 sm:inset-[16px] sm:rounded-[16px]"
            aria-hidden="true"
          />

          {/* Four Intricate Gold Ornamental Corners */}
          <IntricateGoldCorner className="pointer-events-none absolute top-3.5 left-3.5 h-13 w-13 opacity-90 sm:top-4 sm:left-4" />
          <IntricateGoldCorner className="pointer-events-none absolute top-3.5 right-3.5 h-13 w-13 -scale-x-100 opacity-90 sm:top-4 sm:right-4" />
          <IntricateGoldCorner className="pointer-events-none absolute bottom-3.5 left-3.5 h-13 w-13 -scale-y-100 opacity-90 sm:bottom-4 sm:left-4" />
          <IntricateGoldCorner className="pointer-events-none absolute right-3.5 bottom-3.5 h-13 w-13 -scale-x-100 -scale-y-100 opacity-90 sm:right-4 sm:bottom-4" />

          {/* Subtle Shimmering Corner Sparkles */}
          <motion.span
            animate={{ opacity: [0.3, 0.85, 0.3], scale: [0.85, 1.12, 0.85] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-13 left-9 text-[#CFA054]"
            aria-hidden="true"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </motion.span>
          <motion.span
            animate={{ opacity: [0.35, 0.9, 0.35], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 3.8, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-13 right-9 text-[#D98890]"
            aria-hidden="true"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </motion.span>

          {/* Embossed Royal Eyebrow Plaque */}
          <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#DFB979] bg-[#FFFBF2]/95 px-4 py-1 text-[10px] font-bold tracking-[0.22em] text-[#94612B] uppercase shadow-[0_1px_4px_rgba(166,118,62,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]">
            <span className="text-[9px] text-[#C89448]">✦</span>
            <span>{login.badge}</span>
            <span className="text-[9px] text-[#C89448]">✦</span>
          </div>

          {/* Main Serif Heading */}
          <h1
            className="relative z-10 mt-4 font-display text-[2.2rem] leading-[1.1] font-bold tracking-[0.02em] text-[#7E2549] sm:text-[2.6rem]"
            style={{ textShadow: '0 1px 0 rgba(255, 255, 255, 0.75)' }}
          >
            {login.title}
          </h1>

          {/* Mysterious Subtitle */}
          <p className="relative z-10 mx-auto mt-2.5 max-w-[320px] font-display text-[1.14rem] leading-snug font-medium text-[#764358] italic sm:text-[1.22rem]">
            {login.subtitle}
          </p>

          {/* Ornate Embossed Gold Divider */}
          <div className="relative z-10 my-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-transparent via-[#CFA054]/75 to-[#CFA054]" />
            <span className="text-xs text-[#C58E43]">✦</span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent via-[#CFA054]/75 to-[#CFA054]" />
          </div>

          {/* Visibly Displayed Royal Key Plaque */}
          <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#D8B06E] bg-[#FFFDF8]/95 px-4 py-1.5 text-xs font-bold tracking-[0.1em] text-[#8A5626] shadow-[0_2px_8px_rgba(166,118,62,0.1),inset_0_1px_0_rgba(255,255,255,0.95)]">
            <KeyRound className="h-3.5 w-3.5 text-[#C58E43]" />
            <span>{login.passwordLabel}</span>
          </div>

          {/* Royal Secret-Code Password Input Form */}
          <form onSubmit={handleSubmit} className="relative z-10 mt-5 space-y-3.5" noValidate>
            <motion.div
              key={errorCount}
              animate={hasError ? { x: [-8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <input
                type={showCode ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                value={value}
                onChange={handleChange}
                placeholder={login.inputPlaceholder}
                aria-label="Enter royal secret password"
                className={`w-full rounded-xl border-2 bg-[#FFFDF9]/95 px-5 py-3.5 pr-12 text-center text-base font-bold tracking-[0.26em] text-[#5B2B42] placeholder:font-medium placeholder:tracking-normal placeholder:text-[#B58975] shadow-[inset_0_2px_8px_rgba(155,106,56,0.13),0_1px_0_rgba(255,255,255,0.8)] transition-all focus:outline-none ${
                  hasError
                    ? 'border-rose-400 bg-rose-50/75 focus:border-rose-400 focus:ring-4 focus:ring-rose-200/55'
                    : 'border-[#D9AE68] focus:border-[#BD823A] focus:ring-4 focus:ring-[#F5D693]/50'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowCode((prev) => !prev)}
                aria-label={showCode ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1.5 text-[#A57A56] transition-colors hover:bg-[#FAF0DD] hover:text-[#7D4B28]"
              >
                {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </motion.div>

            {/* Refined Error Message */}
            <AnimatePresence mode="wait">
              {hasError && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  role="alert"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-200/90 bg-rose-50/95 px-3 py-2 text-xs font-bold text-rose-700 shadow-2xs"
                >
                  <motion.span
                    animate={{ rotate: [0, 18, 0], scale: [0.95, 1.1, 0.95] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    aria-hidden="true"
                  >
                    ✦
                  </motion.span>
                  <span>{login.errorMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Premium Rose-Silk & Champagne-Gold Enter Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, y: -1.5 }}
              whileTap={{ scale: 0.97 }}
              disabled={isUnlocking}
              className="group relative w-full overflow-hidden rounded-full border border-[#EBC788]/85 bg-gradient-to-r from-[#BA4B72] via-[#D36C89] to-[#AC3F66] py-3.5 text-sm font-extrabold tracking-[0.22em] text-[#FFFDF9] uppercase shadow-[0_12px_30px_rgba(154,54,88,0.36),inset_0_1px_0_rgba(255,244,225,0.45)] transition-all hover:shadow-[0_16px_38px_rgba(154,54,88,0.48)] focus:outline-none focus:ring-4 focus:ring-[#F5C5D2]/75 disabled:opacity-80"
            >
              {/* Luminous satin hover sheen */}
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                aria-hidden="true"
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span>{isUnlocking ? 'Unsealing...' : login.enterButtonLabel}</span>
                <Sparkles className="h-4 w-4 text-[#FFEAB8] transition-transform duration-300 group-hover:rotate-12" />
              </span>
            </motion.button>
          </form>
        </div>
      </motion.div>
    </motion.section>
  );
};
