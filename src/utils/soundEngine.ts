/**
 * Web Audio API sound & ambient music engine.
 * - Never autoplays before explicit user interaction.
 * - Supports an optional external MP3/audio URL from birthdayConfig,
 *   or falls back to a warm generative ambient nocturne pad.
 */

type ChimeType = 'enter' | 'candle' | 'blow' | 'box' | 'wish';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientTimer: number | null = null;
  private audioElement: HTMLAudioElement | null = null;
  private isPlaying = false;
  private isMuted = true;
  private customSrc = '';
  private stepIndex = 0;

  // Warm Dmaj9 / Bm9 / Gmaj7 / A6 arpeggio frequencies (Hz)
  private readonly chords: number[][] = [
    [146.83, 220.0, 277.18, 329.63, 369.99], // Dmaj9
    [123.47, 185.0, 220.0, 293.66, 329.63],  // Bm9
    [98.0, 146.83, 185.0, 220.0, 293.66],    // Gmaj9
    [110.0, 164.81, 220.0, 277.18, 329.63],  // A6
  ];

  public configure(musicSrc: string) {
    this.customSrc = musicSrc.trim();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getEnabled(): boolean {
    return !this.isMuted;
  }

  public setEnabled(enabled: boolean) {
    this.isMuted = !enabled;
    if (enabled) {
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  }

  public toggle(): boolean {
    this.setEnabled(this.isMuted);
    return !this.isMuted;
  }

  private startAmbient() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (this.customSrc) {
      if (!this.audioElement) {
        this.audioElement = new Audio(this.customSrc);
        this.audioElement.loop = true;
        this.audioElement.volume = 0.35;
      }
      void this.audioElement.play().catch(() => {
        // Fallback silently if external audio fails to load
        this.startGenerativePad();
      });
      return;
    }

    this.startGenerativePad();
  }

  private startGenerativePad() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.32, now + 1.4);

    const scheduleStep = () => {
      if (this.isMuted || !this.ctx || !this.masterGain) return;
      const chord = this.chords[Math.floor(this.stepIndex / 5) % this.chords.length];
      const noteFreq = chord[this.stepIndex % chord.length];
      this.triggerSoftNote(noteFreq, 3.8, 0.08);

      // Gentle bass anchor at the start of each chord
      if (this.stepIndex % 5 === 0) {
        this.triggerSoftNote(chord[0] / 2, 5.2, 0.07);
      }
      this.stepIndex += 1;
    };

    scheduleStep();
    this.ambientTimer = window.setInterval(scheduleStep, 1150);
  }

  private stopAmbient() {
    this.isPlaying = false;
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.audioElement) {
      this.audioElement.pause();
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  private triggerSoftNote(freq: number, duration: number, peakGain: number, delay = 0) {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(peakGain, start + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  public playChime(type: ChimeType) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (this.masterGain.gain.value < 0.1) {
      this.masterGain.gain.setValueAtTime(0.32, ctx.currentTime);
    }

    switch (type) {
      case 'enter': {
        const notes = [293.66, 369.99, 440.0, 554.37, 659.25];
        notes.forEach((n, idx) => this.triggerSoftNote(n, 2.8, 0.09, idx * 0.11));
        break;
      }
      case 'candle': {
        this.triggerSoftNote(587.33, 1.4, 0.08, 0);
        this.triggerSoftNote(880.0, 1.8, 0.06, 0.08);
        break;
      }
      case 'blow': {
        const notes = [659.25, 554.37, 440.0, 293.66];
        notes.forEach((n, idx) => this.triggerSoftNote(n, 2.2, 0.07, idx * 0.09));
        break;
      }
      case 'box': {
        const notes = [329.63, 440.0, 554.37, 659.25, 880.0];
        notes.forEach((n, idx) => this.triggerSoftNote(n, 2.2, 0.08, idx * 0.075));
        break;
      }
      case 'wish': {
        const notes = [293.66, 440.0, 554.37, 659.25, 739.99, 880.0, 1174.66];
        notes.forEach((n, idx) => this.triggerSoftNote(n, 3.4, 0.085, idx * 0.08));
        break;
      }
    }
  }
}

export const soundEngine = new SoundEngine();
