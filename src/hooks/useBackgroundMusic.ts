import { useCallback, useEffect, useRef, useState } from 'react';
import { storyConfig } from '../storyConfig';

export interface BackgroundMusicState {
  isPlaying: boolean;
  hasSource: boolean;
  isUnavailable: boolean;
  volume: number;
  startOnUnlock: () => void;
  togglePlayback: () => boolean;
  loadLocalFile: (file: File) => void;
  getAnalyser: () => AnalyserNode | null;
}

export function useBackgroundMusic(isUnlocked: boolean): BackgroundMusicState {
  const { src, loop, volume } = storyConfig.music;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const connectedSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const hasStartedOnceRef = useRef(false);
  const pendingPlayRef = useRef(false);

  const [customSrc, setCustomSrc] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);

  const activeSrc = (customSrc || src).trim();
  const hasSource = activeSrc.length > 0;

  const ensureAnalyser = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || typeof window === 'undefined') return;

    try {
      if (!audioCtxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      if (!analyserRef.current) {
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.78;
        analyser.connect(ctx.destination);
        analyserRef.current = analyser;
      }

      if (!connectedSourceRef.current) {
        const source = ctx.createMediaElementSource(audio);
        source.connect(analyserRef.current);
        connectedSourceRef.current = source;
      }
    } catch {
      // Fallback safely: HTMLAudioElement continues playing even if Web Audio API is unavailable
    }
  }, []);

  // Create and manage a single persistent HTMLAudioElement across all scenes
  useEffect(() => {
    if (!activeSrc) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      connectedSourceRef.current = null;
      setIsPlaying(false);
      setIsUnavailable(false);
      return;
    }

    const audio = new Audio(activeSrc);
    audio.loop = loop;
    audio.volume = volume;
    audio.preload = 'auto';
    audioRef.current = audio;
    connectedSourceRef.current = null;
    setIsUnavailable(false);

    const handleEnded = () => {
      if (!loop) setIsPlaying(false);
    };
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handleError = () => {
      setIsUnavailable(true);
      setIsPlaying(false);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('error', handleError);

    if (pendingPlayRef.current) {
      pendingPlayRef.current = false;
      hasStartedOnceRef.current = true;
      ensureAnalyser();
      void audio.play().catch(() => {
        hasStartedOnceRef.current = false;
        setIsPlaying(false);
      });
    }

    return () => {
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('error', handleError);
      if (connectedSourceRef.current) {
        try {
          connectedSourceRef.current.disconnect();
        } catch {
          // Ignore disconnect errors on cleanup
        }
        connectedSourceRef.current = null;
      }
      audioRef.current = null;
    };
  }, [activeSrc, loop, volume, ensureAnalyser]);

  // Clean up object URLs and AudioContext on unmount
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  // Start playback synchronously on successful 2008 password entry without restarting on replay
  const startOnUnlock = useCallback(() => {
    const audio = audioRef.current;
    if (!hasSource || !audio || isUnavailable) return;

    // Never restart if already playing or already started once
    if (!audio.paused || hasStartedOnceRef.current) return;

    hasStartedOnceRef.current = true;
    ensureAnalyser();
    void audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setIsUnavailable(false);
      })
      .catch(() => {
        hasStartedOnceRef.current = false;
        setIsPlaying(false);
      });
  }, [hasSource, isUnavailable, ensureAnalyser]);

  const togglePlayback = useCallback((): boolean => {
    if (!isUnlocked) return false;
    const audio = audioRef.current;
    if (!hasSource || !audio || isUnavailable) return false;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return true;
    }

    hasStartedOnceRef.current = true;
    ensureAnalyser();
    void audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setIsUnavailable(false);
      })
      .catch(() => {
        hasStartedOnceRef.current = false;
        setIsPlaying(false);
      });
    return true;
  }, [hasSource, isUnavailable, isUnlocked, ensureAnalyser]);

  const loadLocalFile = useCallback(
    (file: File) => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      const url = URL.createObjectURL(file);
      objectUrlRef.current = url;
      setCustomSrc(url);
      setIsUnavailable(false);
      hasStartedOnceRef.current = false;

      if (isUnlocked) {
        pendingPlayRef.current = true;
      }
    },
    [isUnlocked],
  );

  const getAnalyser = useCallback(() => analyserRef.current, []);

  return {
    isPlaying,
    hasSource,
    isUnavailable,
    volume,
    startOnUnlock,
    togglePlayback,
    loadLocalFile,
    getAnalyser,
  };
}
