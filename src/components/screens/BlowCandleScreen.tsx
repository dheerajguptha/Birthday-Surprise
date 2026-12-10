import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Wind } from 'lucide-react';
import { birthdayConfig } from '../../birthdayConfig';

interface BlowCandleScreenProps {
  onNext: () => void;
}

export const BlowCandleScreen: React.FC<BlowCandleScreenProps> = ({ onNext }) => {
  const [blown, setBlown] = useState(false);
  const [listening, setListening] = useState(false);
  const [micStatus, setMicStatus] = useState<string>('');
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);

  const stopMic = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (ctxRef.current) {
      void ctxRef.current.close();
      ctxRef.current = null;
    }
    setListening(false);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const extinguishCandle = () => {
    stopMic();
    setBlown(true);
  };

  const handleStartMic = async () => {
    if (blown) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus('Microphone not supported here—use the button below!');
      return;
    }

    try {
      setMicStatus('Listening... blow gently into your mic!');
      setListening(true);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let consecutiveHits = 0;

      const detectBlow = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;

        if (avg > 42) {
          consecutiveHits += 1;
          if (consecutiveHits >= 4) {
            extinguishCandle();
            return;
          }
        } else {
          consecutiveHits = Math.max(0, consecutiveHits - 1);
        }
        rafRef.current = window.requestAnimationFrame(detectBlow);
      };

      rafRef.current = window.requestAnimationFrame(detectBlow);
    } catch {
      setListening(false);
      setMicStatus('Mic permission denied—tap the button below to blow it out!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-12 text-center"
    >
      <div className="w-full max-w-sm rounded-[2rem] border border-pink-200 bg-white/85 p-7 shadow-[0_18px_45px_rgba(236,72,153,0.14)] backdrop-blur-md">
        <h2 className="font-cursive text-4xl font-bold text-pink-600">
          {birthdayConfig.candle.headingPrefix} {birthdayConfig.recipientName}
        </h2>

        {/* Animated Birthday Cake with Candle */}
        <div className="relative mx-auto my-6 flex h-52 w-56 items-center justify-center">
          <svg viewBox="0 0 220 200" className="h-full w-full overflow-visible drop-shadow-md">
            {/* Plate */}
            <ellipse cx="110" cy="176" rx="86" ry="12" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2" />
            {/* Cake base */}
            <rect x="42" y="106" width="136" height="66" rx="14" fill="#FFF0F5" stroke="#EC4899" strokeWidth="2.5" />
            {/* Frosting */}
            <path
              d="M42 114 Q60 130 78 114 Q96 132 114 114 Q132 130 150 114 Q166 128 178 114 L178 106 Q178 96 168 96 L52 96 Q42 96 42 106 Z"
              fill="#F472B6"
            />
            {/* Decorative dots */}
            {[68, 96, 124, 152].map((cx, i) => (
              <circle key={i} cx={cx} cy="146" r="4" fill="#FB7185" opacity="0.65" />
            ))}
            {/* Candle */}
            <rect x="103" y="54" width="14" height="42" rx="4" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.5" />
            <line x1="110" y1="46" x2="110" y2="54" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />

            {/* Flame */}
            <AnimatePresence>
              {!blown && (
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.2, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <circle cx="110" cy="34" r="18" fill="#FDE047" opacity="0.35" />
                  <path
                    d="M110 14 C118 25 117 39 110 43 C103 39 102 25 110 14 Z"
                    fill="#FB923C"
                    className="animate-candle-flame"
                  />
                  <path
                    d="M110 24 C113 30 113 38 110 41 C107 38 107 30 110 24 Z"
                    fill="#FEF08A"
                  />
                </motion.g>
              )}
            </AnimatePresence>

            {/* Smoke wisps when blown */}
            {blown && (
              <motion.path
                d="M110 44 Q102 30 114 18 T106 -4"
                fill="none"
                stroke="#9CA3AF"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.7 }}
                animate={{ pathLength: 1, opacity: 0, y: -16 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            )}
          </svg>
        </div>

        <AnimatePresence mode="wait">
          {!blown ? (
            <motion.div
              key="controls"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-3"
            >
              {micStatus && (
                <p className="text-xs font-semibold text-pink-500">{micStatus}</p>
              )}

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={handleStartMic}
                className={`flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(236,72,153,0.35)] ${
                  listening
                    ? 'animate-pulse bg-rose-500'
                    : 'bg-gradient-to-r from-pink-500 to-rose-400'
                }`}
              >
                <Mic className="h-4 w-4" />
                <span>{birthdayConfig.candle.micButtonLabel}</span>
              </motion.button>

              <button
                type="button"
                onClick={extinguishCandle}
                className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-pink-200 bg-pink-50 py-3 text-xs font-bold tracking-wider text-pink-600 uppercase transition-colors hover:bg-pink-100"
              >
                <Wind className="h-3.5 w-3.5" />
                <span>{birthdayConfig.candle.fallbackButtonLabel}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="wish-screen"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <p className="font-cursive text-3xl font-bold leading-snug text-pink-600">
                {birthdayConfig.candle.wishLineOne}
                <br />
                {birthdayConfig.candle.wishLineTwo} ✨
              </p>

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(236,72,153,0.35)]"
              >
                Continue
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
