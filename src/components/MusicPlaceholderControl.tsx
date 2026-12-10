import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Upload } from 'lucide-react';
import { storyConfig } from '../storyConfig';
import { BackgroundMusicState } from '../hooks/useBackgroundMusic';

interface MusicPlaceholderControlProps {
  music: BackgroundMusicState;
  isUnlocked: boolean;
}

const WAVE_BANDS = [
  { bin: 0, weight: 0.72 },
  { bin: 1, weight: 0.88 },
  { bin: 2, weight: 1.05 },
  { bin: 4, weight: 1.45 },
  { bin: 6, weight: 1.95 },
  { bin: 9, weight: 2.45 },
];
const REST_HEIGHT = 4;
const MAX_HEIGHT = 18;

const LiveSoundWaves: React.FC<{
  isPlaying: boolean;
  volume: number;
  getAnalyser: () => AnalyserNode | null;
}> = ({ isPlaying, volume, getAnalyser }) => {
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!isPlaying) {
      for (const bar of barRefs.current) {
        if (bar) {
          bar.style.height = `${REST_HEIGHT}px`;
          bar.style.opacity = '0.5';
        }
      }
      return;
    }

    let rafId = 0;
    let freqData: Uint8Array<ArrayBuffer> | null = null;

    const tick = () => {
      const analyser = getAnalyser();
      if (analyser) {
        if (!freqData || freqData.length !== analyser.frequencyBinCount) {
          freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
        }
        analyser.getByteFrequencyData(freqData);

        // Compensate for 40% playback volume and apply perceptual EQ weights across bands
        const baseScale = 0.85 / Math.max(0.28, volume);

        WAVE_BANDS.forEach(({ bin, weight }, i) => {
          const bar = barRefs.current[i];
          if (!bar || !freqData) return;

          const safeIdx = Math.min(bin, freqData.length - 1);
          const raw = freqData[safeIdx] ?? 0;
          const normalized = Math.min(1, (raw / 255) * baseScale * weight);
          const curved = Math.pow(normalized, 0.88);
          const heightPx = REST_HEIGHT + curved * (MAX_HEIGHT - REST_HEIGHT);

          bar.style.height = `${heightPx.toFixed(1)}px`;
          bar.style.opacity = `${(0.58 + curved * 0.42).toFixed(2)}`;
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, volume, getAnalyser]);

  return (
    <span
      className="inline-flex h-[18px] items-center gap-[3px] pr-0.5"
      aria-hidden="true"
    >
      {WAVE_BANDS.map((_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            barRefs.current[idx] = el;
          }}
          style={{ height: `${REST_HEIGHT}px`, opacity: 0.5 }}
          className="w-[2.5px] rounded-full bg-gradient-to-t from-[#E293AC] via-[#DFB287] to-[#E6C57D] transition-[height,opacity] duration-100 ease-out will-change-[height]"
        />
      ))}
    </span>
  );
};

export const MusicPlaceholderControl: React.FC<MusicPlaceholderControlProps> = ({
  music,
  isUnlocked,
}) => {
  const { placeholderHint } = storyConfig.music;
  const {
    isPlaying,
    hasSource,
    isUnavailable,
    volume,
    togglePlayback,
    loadLocalFile,
    getAnalyser,
  } = music;

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!infoMessage) return;
    const timer = window.setTimeout(() => setInfoMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [infoMessage]);

  const handleToggle = () => {
    if (!hasSource || isUnavailable) {
      setInfoMessage((prev) =>
        prev
          ? null
          : isUnavailable
            ? 'Audio file could not be loaded. Check the file path in src/storyConfig.ts or choose a local audio file below.'
            : placeholderHint,
      );
      return;
    }

    if (!isUnlocked) {
      setInfoMessage('Enter password 2008 to unlock the story and begin the music.');
      return;
    }

    const handled = togglePlayback();
    if (!handled) {
      setInfoMessage('Audio is currently unavailable.');
    } else {
      setInfoMessage(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    loadLocalFile(file);
    setInfoMessage(
      isUnlocked
        ? 'Loaded audio — playing softly.'
        : 'Loaded audio — it will start once you enter 2008.',
    );
    e.target.value = '';
  };

  return (
    <div className="fixed top-4 right-4 z-40 flex flex-col items-end gap-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Choose local audio file"
      />

      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleToggle}
        aria-label={
          hasSource && !isUnavailable
            ? isPlaying
              ? 'Pause music'
              : 'Play music'
            : 'Music setup'
        }
        className="flex items-center gap-2.5 rounded-full border border-[#DFB979]/45 bg-white/88 px-3 py-2 shadow-[0_6px_22px_rgba(166,76,104,0.14)] backdrop-blur-md transition-colors hover:bg-white"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#FBE6EE] to-[#FAF0DC] text-[#C85C81] shadow-2xs">
          {hasSource && !isUnavailable ? (
            isPlaying ? (
              <Pause className="h-3 w-3" />
            ) : (
              <Play className="ml-0.5 h-3 w-3" />
            )
          ) : (
            <Music className="h-3 w-3" />
          )}
        </span>

        <LiveSoundWaves
          isPlaying={isPlaying}
          volume={volume}
          getAnalyser={getAnalyser}
        />
      </motion.button>

      <AnimatePresence>
        {infoMessage && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="max-w-[260px] rounded-2xl border border-[#DFB979]/65 bg-[#FFFDF9]/96 px-3.5 py-3 text-right text-[11px] leading-relaxed text-[#6E3652] shadow-[0_12px_30px_rgba(166,76,104,0.18)] backdrop-blur-md"
          >
            <p>{infoMessage}</p>
            {(!hasSource || isUnavailable) && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#DFB979] bg-[#FAF0DC] px-3 py-1 text-[10px] font-bold tracking-wide text-[#8A5626] uppercase transition-colors hover:bg-[#F3E2C3]"
              >
                <Upload className="h-3 w-3" />
                <span>Choose Audio File</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
