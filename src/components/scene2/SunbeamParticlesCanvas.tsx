import React, { useEffect, useRef } from 'react';

interface SunbeamParticlesCanvasProps {
  isWindowOpen: boolean;
  intensity?: 'calm' | 'radiant';
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
  hue: 'gold' | 'cream' | 'peach';
}

export const SunbeamParticlesCanvas: React.FC<SunbeamParticlesCanvasProps> = ({
  isWindowOpen,
  intensity = 'calm',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const openRef = useRef(isWindowOpen);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    openRef.current = isWindowOpen;
  }, [isWindowOpen]);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 900;
    const height = 560;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles: DustParticle[] = Array.from({ length: 48 }, (_, idx) => ({
      x: 240 + Math.random() * 540,
      y: 65 + Math.random() * 440,
      vx: 0.14 + Math.random() * 0.34,
      vy: -0.06 + (Math.random() - 0.5) * 0.24,
      radius: 1.1 + Math.random() * 2.4,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
      hue: idx % 3 === 0 ? 'gold' : idx % 3 === 1 ? 'cream' : 'peach',
    }));

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const openBoost = openRef.current ? 1.65 : 0.72;
      const windMultiplier = openRef.current ? 1.85 : 0.55;
      const radiantBoost = intensityRef.current === 'radiant' ? 1.3 : 1;

      for (const p of particles) {
        p.phase += p.speed;
        p.x += p.vx * windMultiplier + Math.sin(p.phase * 0.7) * 0.15;
        p.y += p.vy + Math.cos(p.phase) * 0.16;

        if (p.x > width - 30) {
          p.x = 230 + Math.random() * 140;
          p.y = 70 + Math.random() * 340;
        }
        if (p.y < 30) p.y = height - 40;
        if (p.y > height - 30) p.y = 50;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase * 1.4);
        const finalAlpha = Math.min(0.95, p.alpha * twinkle * openBoost * radiantBoost);

        const fill =
          p.hue === 'gold'
            ? `rgba(255, 240, 186, ${finalAlpha})`
            : p.hue === 'peach'
              ? `rgba(255, 218, 198, ${finalAlpha})`
              : `rgba(255, 253, 244, ${finalAlpha})`;

        const glowRadius = p.radius * (openRef.current ? 3.8 : 2.6);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        grad.addColorStop(0, fill);
        grad.addColorStop(0.45, fill.replace(/[\d.]+\)$/, `${finalAlpha * 0.45})`));
        grad.addColorStop(1, 'rgba(255, 248, 220, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
    />
  );
};
