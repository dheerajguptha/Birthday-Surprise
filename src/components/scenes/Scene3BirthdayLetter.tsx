import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, MailOpen, RotateCcw, Sparkles } from 'lucide-react';
import { storyConfig } from '../../storyConfig';

type LetterStage = 'closeup' | 'seal-focus' | 'unsealing' | 'unfolded';

interface Scene3BirthdayLetterProps {
  onReplay: () => void;
}

const LETTER_PARTICLES = [
  { left: '-4%', top: '12%', delay: 0.2, duration: 3.2 },
  { left: '102%', top: '18%', delay: 0.9, duration: 3.6 },
  { left: '-3%', top: '76%', delay: 1.4, duration: 3.4 },
  { left: '101%', top: '80%', delay: 0.5, duration: 3.0 },
];

const CHAR_DELAY_MS = 28;
const PARAGRAPH_PAUSE_MS = 450;

/**
 * Splits a string into grapheme-safe tokens so multi-codepoint emojis like "❤️"
 * appear atomically during character-by-character typing.
 */
function tokenizeParagraph(text: string): string[] {
  const tokens: string[] = [];
  const chars = Array.from(text);
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === '\u2764' && chars[i + 1] === '\uFE0F') {
      tokens.push('\u2764\uFE0F');
      i += 1;
    } else {
      tokens.push(chars[i]);
    }
  }
  return tokens;
}

const RoyalCornerOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="antiqueGoldCorner" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F5D58E" />
        <stop offset="50%" stopColor="#CFA054" />
        <stop offset="100%" stopColor="#9C6E2E" />
      </linearGradient>
    </defs>
    <path
      d="M4 40 L4 10 Q4 4 10 4 L40 4 M8 32 Q8 12 22 10 Q14 16 14 26 M12 12 Q24 8 32 8 M16 18 C20 14 25 14 26 18 C22 20 18 20 16 18 Z"
      fill="none"
      stroke="url(#antiqueGoldCorner)"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="9.5" cy="9.5" r="2.3" fill="url(#antiqueGoldCorner)" />
    <circle cx="22" cy="10" r="1.4" fill="url(#antiqueGoldCorner)" />
    <circle cx="10" cy="22" r="1.4" fill="url(#antiqueGoldCorner)" />
  </svg>
);

export const Scene3BirthdayLetter: React.FC<Scene3BirthdayLetterProps> = ({ onReplay }) => {
  const [stage, setStage] = useState<LetterStage>('closeup');
  const [typingStarted, setTypingStarted] = useState(false);
  const [activeParaIdx, setActiveParaIdx] = useState(0);
  const [typedCharCounts, setTypedCharCounts] = useState<number[]>(() =>
    storyConfig.letter.wishesParagraphs.map(() => 0),
  );
  const [typingDone, setTypingDone] = useState(false);

  const hasTriggeredTypingRef = useRef(false);
  const { letter } = storyConfig;

  const tokenizedParagraphs = useMemo(
    () => letter.wishesParagraphs.map(tokenizeParagraph),
    [letter.wishesParagraphs],
  );

  // Gently push camera focus toward the wax seal shortly after close-up appears
  useEffect(() => {
    if (stage !== 'closeup') return;
    const timer = window.setTimeout(() => {
      setStage('seal-focus');
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [stage]);

  // Smooth character-by-character typewriter effect triggered once after unfold finishes
  useEffect(() => {
    if (!typingStarted || typingDone) return;

    let cancelled = false;
    let timerId = 0;
    let pIdx = 0;
    let cIdx = 0;

    const step = () => {
      if (cancelled) return;
      const currentTokens = tokenizedParagraphs[pIdx];
      if (!currentTokens) {
        setTypingDone(true);
        return;
      }

      if (cIdx < currentTokens.length) {
        cIdx += 1;
        setActiveParaIdx(pIdx);
        setTypedCharCounts((prev) => {
          const next = [...prev];
          next[pIdx] = cIdx;
          return next;
        });

        const justTyped = currentTokens[cIdx - 1];
        const punctuationPause =
          justTyped === '.' || justTyped === '!' || justTyped === ',' ? 65 : 0;

        timerId = window.setTimeout(step, CHAR_DELAY_MS + punctuationPause);
      } else if (pIdx < tokenizedParagraphs.length - 1) {
        pIdx += 1;
        cIdx = 0;
        timerId = window.setTimeout(step, PARAGRAPH_PAUSE_MS);
      } else {
        timerId = window.setTimeout(() => {
          if (!cancelled) {
            setTypingDone(true);
          }
        }, 320);
      }
    };

    timerId = window.setTimeout(step, 260);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [typingStarted, typingDone, tokenizedParagraphs]);

  const handleOpenEnvelope = () => {
    if (stage !== 'closeup' && stage !== 'seal-focus') return;
    setStage('unsealing');
    window.setTimeout(() => {
      setStage('unfolded');
    }, 1550);
  };

  const handleUnfoldComplete = () => {
    if (hasTriggeredTypingRef.current) return;
    hasTriggeredTypingRef.current = true;
    setTypingStarted(true);
  };

  const isSealedStage = stage === 'closeup' || stage === 'seal-focus';
  const isUnsealing = stage === 'unsealing';

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-12 sm:px-6"
      aria-label="Royal birthday letter reveal"
    >
      <AnimatePresence mode="wait">
        {stage !== 'unfolded' ? (
          /* ================= CLOSE-UP ROYAL ENVELOPE & WAX SEAL OPENING ================= */
          <motion.div
            key="royal-envelope-stage"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -22 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full max-w-lg flex-col items-center text-center"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C68E]/80 bg-[#FFF9EE]/85 px-4 py-1 text-[11px] font-bold tracking-[0.16em] text-[#9A6830] uppercase shadow-xs backdrop-blur-md">
              <Crown className="h-3.5 w-3.5 text-[#C89448]" />
              <span>{letter.envelopeBadge}</span>
            </div>

            <h2 className="mt-3 font-cursive text-[2.45rem] leading-tight font-bold text-[#A53E68] sm:text-[2.85rem]">
              {letter.envelopeTitle}
            </h2>

            {/* Interactive Royal Parchment Envelope with Camera Focus on Wax Seal */}
            <motion.div
              animate={
                stage === 'seal-focus'
                  ? { scale: 1.06, y: -3 }
                  : stage === 'closeup'
                    ? { scale: 1, y: [0, -5, 0] }
                    : { scale: 1.04, y: 0 }
              }
              transition={
                stage === 'closeup'
                  ? { y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: 0.6 } }
                  : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative mt-7 w-full max-w-[380px]"
              style={{ perspective: '1200px' }}
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                disabled={!isSealedStage}
                aria-label="Break royal wax seal and open envelope"
                className="group relative block w-full cursor-pointer focus:outline-none disabled:cursor-default"
              >
                {/* Warm sunlit ambient halo */}
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-[#FFE9C2]/45 blur-2xl" />

                {/* Parchment Envelope Body */}
                <div
                  className="relative h-[245px] w-full overflow-visible rounded-2xl border-2 border-[#D4A459] shadow-[0_28px_68px_rgba(148,74,98,0.28),0_2px_10px_rgba(255,250,235,0.8)_inset]"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, #FFFDF7 0%, #FAF0DD 52%, #EFE0C4 100%)',
                  }}
                >
                  {/* Antique Double Golden Inner Border */}
                  <div
                    className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#CFA054]/65"
                    aria-hidden="true"
                  />

                  {/* Delicate Embossed Floral Filigree Corners */}
                  <RoyalCornerOrnament className="pointer-events-none absolute top-3 left-3 z-25 h-11 w-11 opacity-90" />
                  <RoyalCornerOrnament className="pointer-events-none absolute top-3 right-3 z-25 h-11 w-11 -scale-x-100 opacity-90" />
                  <RoyalCornerOrnament className="pointer-events-none absolute bottom-3 left-3 z-25 h-11 w-11 -scale-y-100 opacity-90" />
                  <RoyalCornerOrnament className="pointer-events-none absolute right-3 bottom-3 z-25 h-11 w-11 -scale-x-100 -scale-y-100 opacity-90" />

                  {/* Inner parchment lining visible when flap opens */}
                  <div
                    className="absolute inset-x-3 top-2.5 h-32 rounded-t-xl border-b border-[#DFB979]/45 bg-gradient-to-b from-[#F5E4C8] to-[#FFF6EA]"
                    aria-hidden="true"
                  />

                  {/* Sliding Royal Parchment Sheet peeking out during unsealing */}
                  <motion.div
                    initial={{ y: 18, opacity: 0 }}
                    animate={
                      isUnsealing
                        ? { y: -96, opacity: 1 }
                        : { y: 16, opacity: 0.92 }
                    }
                    transition={{
                      duration: 0.9,
                      delay: isUnsealing ? 0.45 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-6 top-4 z-10 h-48 rounded-xl border border-[#DFB672] bg-[#FFFBF2] px-5 py-4 text-left shadow-lg"
                  >
                    <div className="flex items-center justify-between border-b border-[#EAD3AE] pb-2">
                      <span className="font-lucida text-base font-semibold text-[#9C652D]">
                        {letter.salutation}
                      </span>
                      <Crown className="h-4 w-4 text-[#C89448]" />
                    </div>
                    <div className="mt-3 space-y-2.5">
                      <div className="h-2 w-5/6 rounded-full bg-[#EFE0C7]" />
                      <div className="h-2 w-4/6 rounded-full bg-[#EFE0C7]/80" />
                      <div className="h-2 w-3/4 rounded-full bg-[#EFE0C7]/70" />
                    </div>
                  </motion.div>

                  {/* Envelope Front Parchment Folds + Subtle Botanical Scrollwork */}
                  <svg
                    viewBox="0 0 380 245"
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-2xl"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="parchFoldLeft" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FAF0DC" />
                        <stop offset="100%" stopColor="#F0DEC0" />
                      </linearGradient>
                      <linearGradient id="parchFoldBottom" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FDF6E8" />
                        <stop offset="100%" stopColor="#F3E2C5" />
                      </linearGradient>
                    </defs>
                    <path d="M0 10 L190 135 L0 245 Z" fill="url(#parchFoldLeft)" stroke="#D4A65D" strokeWidth="1.2" />
                    <path d="M380 10 L190 135 L380 245 Z" fill="#F4E5CA" stroke="#D4A65D" strokeWidth="1.2" />
                    <path d="M0 245 L190 122 L380 245 Z" fill="url(#parchFoldBottom)" stroke="#D4A65D" strokeWidth="1.5" />
                    <path
                      d="M120 222 Q155 202 190 218 Q225 202 260 222"
                      fill="none"
                      stroke="#CFA054"
                      strokeOpacity="0.55"
                      strokeWidth="1.3"
                    />
                  </svg>

                  {/* Handwritten-style calligraphy on lower parchment face */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-5 z-25 text-center">
                    <span className="font-cursive text-lg tracking-wide text-[#8C5B2C]/85">
                      For Your Special Day
                    </span>
                  </div>

                  {/* Delicate Deep-Rose Satin Ribbon wrapping the envelope */}
                  <motion.div
                    animate={
                      isUnsealing
                        ? { opacity: 0, scaleX: 1.25 }
                        : { opacity: 1, scaleX: 1 }
                    }
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-x-0 top-[112px] z-28 h-4 bg-gradient-to-b from-[#D4557B] via-[#B4395F] to-[#8E2647] shadow-[0_3px_8px_rgba(142,38,71,0.32)]"
                    aria-hidden="true"
                  >
                    <div className="h-[1px] w-full bg-[#F7B8CC]/45" />
                  </motion.div>

                  {/* Gilded Triangular Top Flap (rotates open upward in 3D) */}
                  <motion.div
                    initial={{ rotateX: 0 }}
                    animate={isUnsealing ? { rotateX: 175 } : { rotateX: 0 }}
                    transition={{ duration: 0.72, delay: isUnsealing ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[140px]"
                  >
                    <svg viewBox="0 0 380 140" className="h-full w-full drop-shadow-sm" aria-hidden="true">
                      <defs>
                        <linearGradient id="royalFlapGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FAF0DD" />
                          <stop offset="100%" stopColor="#F2DFBE" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 2 L190 132 L378 2 Z"
                        fill="url(#royalFlapGrad)"
                        stroke="#D4A65D"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M20 8 L190 120 L360 8"
                        fill="none"
                        stroke="#CFA054"
                        strokeOpacity="0.65"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </motion.div>

                  {/* Deep-Rose Wax Seal with Golden Royal Crown Emblem */}
                  <motion.div
                    animate={
                      isUnsealing
                        ? { scale: 1.38, opacity: 0, rotate: 18 }
                        : stage === 'seal-focus'
                          ? { scale: [1.05, 1.12, 1.05], opacity: 1 }
                          : { scale: [1, 1.05, 1], opacity: 1 }
                    }
                    transition={
                      isUnsealing
                        ? { duration: 0.42 }
                        : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="absolute top-[98px] left-1/2 z-40 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#7E1B3A] bg-[radial-gradient(circle_at_32%_28%,#D9597E_0%,#AD2E53_58%,#7F1B39_100%)] shadow-[0_10px_24px_rgba(127,27,57,0.48),inset_0_2px_6px_rgba(255,210,225,0.45)] transition-transform duration-300 group-hover:scale-110"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F5D185]/60">
                      <Crown className="h-6 w-6 text-[#FCE2A3] drop-shadow-[0_1px_2px_rgba(80,10,30,0.65)]" />
                    </div>
                  </motion.div>
                </div>
              </button>
            </motion.div>

            <p className="mt-6 max-w-xs text-xs font-semibold text-[#8A4D6A]">
              {letter.envelopeHint}
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleOpenEnvelope}
              disabled={!isSealedStage}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D5648B] via-[#C64B76] to-[#B63D68] px-7 py-3.5 text-sm font-extrabold tracking-[0.14em] text-white uppercase shadow-[0_12px_28px_rgba(182,61,104,0.38)] transition-all hover:shadow-[0_16px_34px_rgba(182,61,104,0.48)] focus:outline-none focus:ring-4 focus:ring-pink-300/60"
            >
              <MailOpen className="h-4 w-4" />
              <span>{letter.openButtonLabel}</span>
            </motion.button>
          </motion.div>
        ) : (
          /* ================= UNFOLDED ROYAL PARCHMENT LETTER (EMPTY -> TYPEWRITER) ================= */
          <motion.div
            key="unfolded-letter"
            initial={{ opacity: 0, scaleY: 0.42, scaleX: 0.9, y: 36 }}
            animate={{ opacity: 1, scaleY: 1, scaleX: 1, y: 0 }}
            transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={handleUnfoldComplete}
            style={{ transformOrigin: 'top center' }}
            className="relative w-full max-w-[660px]"
          >
            {/* Subtle golden sparkles & light motes around the parchment */}
            {LETTER_PARTICLES.map((sp, i) => (
              <motion.div
                key={i}
                style={{ left: sp.left, top: sp.top }}
                animate={{
                  y: [0, -9, 0],
                  opacity: [0.35, 0.95, 0.35],
                  scale: [0.85, 1.15, 0.85],
                }}
                transition={{
                  duration: sp.duration,
                  delay: sp.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute hidden sm:block"
                aria-hidden="true"
              >
                {i % 2 === 0 ? (
                  <Sparkles className="h-5 w-5 text-[#CFA054]" />
                ) : (
                  <span className="block h-2.5 w-2.5 rounded-full bg-[#FFF5D6] shadow-[0_0_10px_#FFE8B8]" />
                )}
              </motion.div>
            ))}

            {/* Main Royal Cream Parchment Card */}
            <div
              className="relative overflow-hidden rounded-[30px] border-2 border-[#DFB979] px-6 py-8 shadow-[0_28px_72px_rgba(166,76,104,0.24),0_2px_14px_rgba(255,252,240,0.9)_inset] sm:rounded-[36px] sm:px-11 sm:py-10"
              style={{
                background:
                  'radial-gradient(circle at 20% 15%, #FFFDF8 0%, #FAF1DF 58%, #F3E4CB 100%)',
              }}
            >
              {/* Antique gold inner frame & ornate corners */}
              <div
                className="pointer-events-none absolute inset-3 rounded-[22px] border border-[#CFA054]/55 sm:inset-4 sm:rounded-[26px]"
                aria-hidden="true"
              />
              <RoyalCornerOrnament className="pointer-events-none absolute top-4 left-4 h-10 w-10 opacity-80 sm:top-5 sm:left-5" />
              <RoyalCornerOrnament className="pointer-events-none absolute top-4 right-4 h-10 w-10 -scale-x-100 opacity-80 sm:top-5 sm:right-5" />
              <RoyalCornerOrnament className="pointer-events-none absolute bottom-4 left-4 h-10 w-10 -scale-y-100 opacity-80 sm:bottom-5 sm:left-5" />
              <RoyalCornerOrnament className="pointer-events-none absolute right-4 bottom-4 h-10 w-10 -scale-x-100 -scale-y-100 opacity-80 sm:right-5 sm:bottom-5" />

              {/* Top Royal Crown Emblem */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFB979]/80 bg-gradient-to-br from-[#FFF6E3] to-[#F9E3EC] shadow-xs">
                  <Crown className="h-5 w-5 text-[#C28A3E]" />
                </div>

                {/* Heading appears softly once the empty parchment has unfolded */}
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: typingStarted ? 1 : 0 }}
                  transition={{ duration: 0.45 }}
                  className="mt-3 font-lucida text-[1.45rem] leading-snug font-semibold text-[#8B2E54] sm:text-[1.78rem]"
                >
                  {letter.letterHeading}
                </motion.h2>
              </div>

              {/* Subtle gold divider */}
              <div
                className="pointer-events-none my-4 h-px w-full bg-gradient-to-r from-transparent via-[#CFA054]/60 to-transparent"
                aria-hidden="true"
              />

              {/* Parchment Body: Starts empty while unfolding, then types smoothly character-by-character */}
              <div className="relative z-10 min-h-[340px] text-left sm:min-h-[380px]">
                <div className="space-y-4 font-lucida text-[0.98rem] leading-[1.78] font-normal text-[#56273C] sm:text-[1.06rem]">
                  {tokenizedParagraphs.map((tokens, pIdx) => {
                    const count = typedCharCounts[pIdx] ?? 0;
                    if (count === 0 && (!typingStarted || typingDone || pIdx > activeParaIdx)) {
                      return null;
                    }
                    const visibleText = tokens.slice(0, count).join('');
                    const showCursor = typingStarted && !typingDone && pIdx === activeParaIdx;

                    return (
                      <p key={pIdx}>
                        <span>{visibleText}</span>
                        {showCursor && (
                          <span
                            className="ml-0.5 inline-block h-[1.05em] w-[1.5px] translate-y-[2px] animate-pulse bg-[#9C3B62]/75"
                            aria-hidden="true"
                          />
                        )}
                      </p>
                    );
                  })}
                </div>

                {/* Personal Handwritten Ending & Signature (appears cleanly after typing finishes) */}
                <AnimatePresence>
                  {typingDone && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-7 flex flex-col gap-4 border-t border-[#DFB979]/55 pt-5 font-lucida sm:flex-row sm:items-end sm:justify-between"
                    >
                      <div className="text-[1.08rem] leading-relaxed text-[#8D4966] sm:text-[1.15rem]">
                        <p>{letter.toLabel}</p>
                        <p className="font-semibold text-[#8B2E54]">{letter.recipientName}</p>
                      </div>

                      <div className="text-left text-[1.08rem] leading-relaxed text-[#8D4966] sm:text-right sm:text-[1.15rem]">
                        <p>{letter.closing}</p>
                        <div className="relative inline-block">
                          <motion.p
                            initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
                            animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                            transition={{ delay: 0.25, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                            className="text-[1.28rem] font-semibold tracking-wide text-[#8B2E54] sm:text-[1.42rem]"
                          >
                            {letter.signature}
                          </motion.p>
                          <motion.span
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 0.72 }}
                            transition={{ delay: 0.75, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                            style={{ transformOrigin: 'left center' }}
                            className="block h-[1.5px] w-full rounded-full bg-gradient-to-r from-[#CFA054] via-[#B45376] to-transparent"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Replay Action appears once letter is complete */}
              <AnimatePresence>
                {typingDone && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65, duration: 0.5 }}
                    className="relative z-10 mt-7 flex justify-center"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={onReplay}
                      className="inline-flex items-center gap-2 rounded-full border border-[#DFB979] bg-[#FFFDF8]/95 px-5 py-2.5 text-xs font-bold tracking-[0.1em] text-[#9A6830] uppercase shadow-xs transition-colors hover:bg-[#FFF5E2] focus:outline-none focus:ring-4 focus:ring-amber-200/60"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{letter.replayLabel}</span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
