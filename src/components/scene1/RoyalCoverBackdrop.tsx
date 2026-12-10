import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface GoldenDustSpec {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  warmth: 'gold' | 'champagne' | 'ivory';
}

export const RoyalCoverBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const motes: GoldenDustSpec[] = Array.from({ length: 38 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: 0.08 + Math.random() * 0.22,
      vy: -0.14 - Math.random() * 0.16,
      r: 1.2 + Math.random() * 2.5,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.02,
      warmth: i % 3 === 0 ? 'gold' : i % 3 === 1 ? 'champagne' : 'ivory',
    }));

    let rafId = 0;

    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (const m of motes) {
        m.phase += m.speed;
        m.x += m.vx + Math.sin(m.phase * 0.65) * 0.14;
        m.y += m.vy + Math.cos(m.phase * 0.8) * 0.08;

        if (m.y < -16) {
          m.y = h + 16;
          m.x = Math.random() * w;
        }
        if (m.x > w + 16) {
          m.x = -16;
        }

        const shimmer = 0.52 + 0.48 * Math.sin(m.phase * 1.4);
        const a = m.alpha * shimmer;
        const glowR = m.r * 3.6;

        const rgb =
          m.warmth === 'gold'
            ? '255, 224, 152'
            : m.warmth === 'champagne'
              ? '255, 239, 198'
              : '255, 252, 242';

        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, glowR);
        grad.addColorStop(0, `rgba(${rgb}, ${a})`);
        grad.addColorStop(0.42, `rgba(${rgb}, ${a * 0.42})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Full-Screen Vintage Pastel-Pink Bedroom Architecture */}
      <svg
        viewBox="0 0 1280 800"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full select-none"
      >
        <defs>
          <linearGradient id="luxWallGrad" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#FDF0F4" />
            <stop offset="42%" stopColor="#F9D8E5" />
            <stop offset="100%" stopColor="#EDC0D3" />
          </linearGradient>

          <linearGradient id="luxCeilingShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C98BA6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#C98BA6" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="luxSkyGrad" x1="0.15" y1="0" x2="0.75" y2="1">
            <stop offset="0%" stopColor="#C9A8D6" />
            <stop offset="32%" stopColor="#EFB8C8" />
            <stop offset="68%" stopColor="#FFD5B8" />
            <stop offset="100%" stopColor="#FFF0CF" />
          </linearGradient>

          <radialGradient id="luxSunHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF5" stopOpacity="1" />
            <stop offset="25%" stopColor="#FFE7AE" stopOpacity="0.88" />
            <stop offset="58%" stopColor="#FFCFA8" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#FFCFA8" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="luxSunRayMain" x1="0.2" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.58" />
            <stop offset="48%" stopColor="#FFE4BF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFE4DA" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="luxSunRaySub" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#FFF9DF" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#FFE0BE" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFE0BE" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="luxCurtainBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFDFC" stopOpacity="0.88" />
            <stop offset="52%" stopColor="#FCE4EE" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#F2BDD2" stopOpacity="0.78" />
          </linearGradient>

          <linearGradient id="luxCurtainSheer" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF8FA" stopOpacity="0.68" />
            <stop offset="50%" stopColor="#FFE1D8" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#EEB1C9" stopOpacity="0.62" />
          </linearGradient>

          <linearGradient id="luxWoodBevel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBF3EA" />
            <stop offset="48%" stopColor="#E5C8B3" />
            <stop offset="100%" stopColor="#C9A28C" />
          </linearGradient>

          <linearGradient id="luxChampagneGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAE4AA" />
            <stop offset="48%" stopColor="#D6A55D" />
            <stop offset="100%" stopColor="#A9793B" />
          </linearGradient>

          <linearGradient id="luxFloorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ECC5B8" />
            <stop offset="55%" stopColor="#DFAFA2" />
            <stop offset="100%" stopColor="#CE998C" />
          </linearGradient>

          <radialGradient id="luxLampHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF1C9" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#FFD4AF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFD4AF" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="luxContactAO" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7C4057" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7C4057" stopOpacity="0" />
          </radialGradient>

          <filter id="luxSoftFocus">
            <feGaussianBlur stdDeviation="1.8" />
          </filter>

          <filter id="luxCloudBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="4" />
          </filter>

          <mask id="luxWindowMask">
            <rect x="0" y="0" width="1280" height="800" fill="#FFFFFF" />
            <path d="M414 446 L414 166 Q414 58 640 58 Q866 58 866 166 L866 446 Z" fill="#000000" />
          </mask>
        </defs>

        {/* ================= OUTSIDE GOLDEN-HOUR GARDEN SCENERY ================= */}
        <g>
          <rect x="404" y="48" width="472" height="408" fill="url(#luxSkyGrad)" />

          {/* Warm low sun & halo */}
          <motion.circle
            cx="562"
            cy="206"
            r="155"
            fill="url(#luxSunHalo)"
            animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="562" cy="206" r="35" fill="#FFFDF4" opacity="0.94" />

          {/* Sunlit clouds */}
          <motion.g
            animate={{ x: [-12, 16, -12] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.72"
            filter="url(#luxCloudBlur)"
          >
            <ellipse cx="732" cy="144" rx="82" ry="20" fill="#FFFDFB" />
            <ellipse cx="696" cy="154" rx="58" ry="16" fill="#FFE7DC" />
            <ellipse cx="496" cy="134" rx="68" ry="16" fill="#FFF8F3" />
          </motion.g>

          {/* Misty distant hills & faint royal spire silhouette */}
          <path
            d="M404 358 Q516 312 642 346 Q760 318 876 350 L876 456 L404 456 Z"
            fill="#C796BA"
            opacity="0.62"
          />
          <path
            d="M404 388 Q535 352 672 380 Q785 358 876 382 L876 456 L404 456 Z"
            fill="#A6769B"
            opacity="0.74"
          />

          {/* Swaying rose-blossom branches outside the window */}
          <motion.g
            style={{ transformOrigin: '870px 186px' }}
            animate={{ rotate: [-1.4, 2.2, -1.4] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M876 176 Q806 194 748 234" fill="none" stroke="#855870" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="750" cy="232" r="15" fill="#FBCFE8" opacity="0.94" />
            <circle cx="778" cy="214" r="18" fill="#FFE4EE" opacity="0.94" />
            <circle cx="808" cy="196" r="16" fill="#F9A8D4" opacity="0.9" />
          </motion.g>
        </g>

        {/* ================= VINTAGE BEDROOM WALLS & PANELING ================= */}
        <g mask="url(#luxWindowMask)">
          <rect x="0" y="0" width="1280" height="596" fill="url(#luxWallGrad)" />
          <rect x="0" y="0" width="1280" height="120" fill="url(#luxCeilingShadow)" />

          {/* Architectural recessed wall panels */}
          {[
            { x: 42, w: 145 },
            { x: 215, w: 145 },
            { x: 920, w: 145 },
            { x: 1093, w: 145 },
          ].map((p, idx) => (
            <rect
              key={idx}
              x={p.x}
              y="56"
              width={p.w}
              height="404"
              rx="6"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.4"
              strokeWidth="2.2"
            />
          ))}

          {/* Wainscoting & dado rail */}
          <rect x="0" y="488" width="1280" height="114" fill="#FDF2F6" opacity="0.92" />
          <rect x="0" y="482" width="1280" height="8" fill="#FFFFFF" opacity="0.95" />
          <line x1="0" y1="491" x2="1280" y2="491" stroke="#DFB4C6" strokeWidth="1.5" />
        </g>

        {/* ================= POLISHED WOOD FLOOR & WOVEN RUG ================= */}
        <rect x="0" y="596" width="1280" height="204" fill="url(#luxFloorGrad)" />
        {/* Perspective wood plank lines */}
        <g stroke="#B88378" strokeOpacity="0.32" strokeWidth="1.5">
          <line x1="0" y1="636" x2="1280" y2="636" />
          <line x1="0" y1="686" x2="1280" y2="686" />
          <line x1="0" y1="744" x2="1280" y2="744" />
          <line x1="220" y1="596" x2="90" y2="800" />
          <line x1="430" y1="596" x2="365" y2="800" />
          <line x1="850" y1="596" x2="915" y2="800" />
          <line x1="1060" y1="596" x2="1190" y2="800" />
        </g>

        {/* Plush Woven Oval Rug with Champagne-Gold Trim */}
        <ellipse cx="640" cy="706" rx="356" ry="66" fill="#FFF9FB" opacity="0.9" />
        <ellipse cx="640" cy="706" rx="328" ry="56" fill="none" stroke="#E5B2C6" strokeWidth="2.5" />
        <ellipse
          cx="640"
          cy="706"
          rx="302"
          ry="47"
          fill="none"
          stroke="#D6A55D"
          strokeOpacity="0.55"
          strokeWidth="1.5"
          strokeDasharray="10 7"
        />

        {/* ================= DEPTH-OF-FIELD BEDROOM FURNITURE ================= */}
        <g filter="url(#luxSoftFocus)" opacity="0.92">
          {/* Left Ornate Canopy Bed */}
          <ellipse cx="168" cy="616" rx="165" ry="20" fill="url(#luxContactAO)" />
          <rect x="22" y="88" width="16" height="532" rx="6" fill="url(#luxWoodBevel)" />
          <rect x="302" y="132" width="16" height="488" rx="6" fill="url(#luxWoodBevel)" />
          <path d="M18 96 Q165 138 320 130 L310 176 Q165 166 24 174 Z" fill="#FFE6EF" />
          <path d="M24 168 Q48 335 28 492 L12 492 Q14 335 18 168 Z" fill="#FFF2F6" opacity="0.9" />
          <path
            d="M36 336 Q36 286 86 286 L254 286 Q302 286 302 336 L302 500 L36 500 Z"
            fill="#FFF8FA"
            stroke="#E7B5CA"
            strokeWidth="3"
          />
          <circle cx="169" cy="306" r="7" fill="url(#luxChampagneGold)" />
          {/* Silk pillows & duvet */}
          <rect x="58" y="392" width="96" height="52" rx="20" fill="#FFFFFF" stroke="#F2C8D8" strokeWidth="2" />
          <rect x="160" y="394" width="96" height="50" rx="20" fill="#FFF2F7" stroke="#F2C8D8" strokeWidth="2" />
          <rect x="26" y="446" width="286" height="158" rx="24" fill="#F29EC0" />
          <rect x="26" y="520" width="286" height="84" rx="22" fill="#FFE4D6" />

          {/* Bedside Table & Glowing Lamp */}
          <ellipse cx="356" cy="616" rx="44" ry="10" fill="url(#luxContactAO)" />
          <circle cx="356" cy="400" r="105" fill="url(#luxLampHalo)" />
          <rect x="324" y="466" width="64" height="148" rx="12" fill="#FFF8FA" stroke="#E4B4C7" strokeWidth="2.2" />
          <rect x="334" y="482" width="44" height="34" rx="6" fill="#FFEAF2" />
          <circle cx="356" cy="499" r="3.5" fill="url(#luxChampagneGold)" />
          <rect x="349" y="438" width="14" height="28" rx="4" fill="url(#luxChampagneGold)" />
          <path d="M331 438 L340 396 L372 396 L381 438 Z" fill="#FFF1D9" stroke="#E2B283" strokeWidth="2" />

          {/* Right Gilded Oval Mirror, Vanity & Peony Vase */}
          <ellipse cx="1090" cy="618" rx="126" ry="16" fill="url(#luxContactAO)" />
          <ellipse cx="1088" cy="248" rx="68" ry="96" fill="#FFF9FB" stroke="url(#luxChampagneGold)" strokeWidth="6.5" />
          <ellipse cx="1088" cy="248" rx="54" ry="80" fill="#FFEBF3" opacity="0.72" />
          <rect x="972" y="422" width="234" height="192" rx="16" fill="#FFF7FA" stroke="#DCA6BD" strokeWidth="2.8" />
          <rect x="990" y="444" width="198" height="62" rx="8" fill="#FBE6EE" stroke="#EBC4D4" strokeWidth="1.5" />
          <rect x="990" y="520" width="198" height="62" rx="8" fill="#FBE6EE" stroke="#EBC4D4" strokeWidth="1.5" />
          <circle cx="1089" cy="475" r="4" fill="url(#luxChampagneGold)" />
          <circle cx="1089" cy="551" r="4" fill="url(#luxChampagneGold)" />
          {/* Porcelain vase & soft roses */}
          <path d="M1118 422 L1110 376 L1150 376 L1142 422 Z" fill="#FFFDFB" stroke="#E2B3C6" strokeWidth="2" />
          <circle cx="1120" cy="356" r="11" fill="#F5A1BF" />
          <circle cx="1138" cy="353" r="11" fill="#FBC2D7" />
          <circle cx="1129" cy="342" r="10" fill="#FFE2EE" />
        </g>

        {/* ================= VINTAGE ARCHED WOODEN WINDOW ================= */}
        <g id="lux-vintage-window">
          <path
            d="M406 452 L406 166 Q406 50 640 50 Q874 50 874 166 L874 452 Z"
            fill="none"
            stroke="url(#luxWoodBevel)"
            strokeWidth="24"
          />
          <path
            d="M416 446 L416 166 Q416 60 640 60 Q864 60 864 166 L864 446 Z"
            fill="none"
            stroke="#C7A089"
            strokeWidth="3.2"
          />
          {/* Carved wooden mullions */}
          <line x1="640" y1="60" x2="640" y2="446" stroke="url(#luxWoodBevel)" strokeWidth="11" />
          <line x1="528" y1="82" x2="528" y2="446" stroke="url(#luxWoodBevel)" strokeWidth="5.5" />
          <line x1="752" y1="82" x2="752" y2="446" stroke="url(#luxWoodBevel)" strokeWidth="5.5" />
          <line x1="416" y1="205" x2="864" y2="205" stroke="url(#luxWoodBevel)" strokeWidth="6.5" />
          <line x1="416" y1="324" x2="864" y2="324" stroke="url(#luxWoodBevel)" strokeWidth="6.5" />
          {/* Deep wooden window sill */}
          <rect x="382" y="442" width="516" height="24" rx="10" fill="url(#luxWoodBevel)" stroke="#C29D87" strokeWidth="2.2" />
        </g>

        {/* ================= LAYERED ANIMATED GOLDEN SUNLIGHT RAYS ================= */}
        <motion.polygon
          points="416,444 864,444 1095,800 220,800"
          fill="url(#luxSunRayMain)"
          animate={{ opacity: [0.64, 0.96, 0.64] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.polygon
          points="450,205 640,205 930,800 390,800"
          fill="url(#luxSunRaySub)"
          animate={{ opacity: [0.42, 0.8, 0.42] }}
          transition={{ duration: 7.2, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* ================= SOFT FLOWING TRANSPARENT CURTAINS ================= */}
        <g id="lux-curtains">
          <rect x="342" y="38" width="596" height="8" rx="4" fill="url(#luxChampagneGold)" />
          <circle cx="342" cy="42" r="10" fill="url(#luxChampagneGold)" />
          <circle cx="938" cy="42" r="10" fill="url(#luxChampagneGold)" />

          {/* Left Sheer Curtains */}
          {[
            { d: 'M358 46 L446 46 Q434 252 452 468 Q426 544 394 564 Q358 550 348 470 Q364 252 358 46 Z', delay: 0, amp: -5.2 },
            { d: 'M394 46 L464 46 Q452 254 468 470 Q444 538 418 554 Q390 538 380 468 Q394 254 394 46 Z', delay: 0.35, amp: -4.0 },
            { d: 'M424 46 L484 46 Q476 256 490 464 Q468 528 442 544 Q418 530 410 462 Q424 254 424 46 Z', delay: 0.68, amp: -6.4 },
          ].map((fold, i) => (
            <motion.path
              key={`lux-l-curtain-${i}`}
              d={fold.d}
              fill={i === 1 ? 'url(#luxCurtainSheer)' : 'url(#luxCurtainBody)'}
              stroke="#F2C4D6"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              style={{ transformOrigin: '416px 46px' }}
              animate={{
                rotate: [0, fold.amp, -1.4, fold.amp * 0.72, 0],
                skewX: [0, -2.5, -0.7, -3.0, 0],
              }}
              transition={{
                duration: 6.8,
                delay: fold.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Right Sheer Curtains */}
          {[
            { d: 'M834 46 L922 46 Q930 252 932 470 Q916 550 882 564 Q846 544 830 468 Q846 252 834 46 Z', delay: 0.2, amp: 5.2 },
            { d: 'M816 46 L886 46 Q894 254 896 468 Q880 538 854 554 Q828 538 812 470 Q826 254 816 46 Z', delay: 0.5, amp: 4.2 },
            { d: 'M796 46 L856 46 Q862 254 864 462 Q850 530 826 544 Q804 528 790 464 Q802 256 796 46 Z', delay: 0.85, amp: 6.4 },
          ].map((fold, i) => (
            <motion.path
              key={`lux-r-curtain-${i}`}
              d={fold.d}
              fill={i === 1 ? 'url(#luxCurtainSheer)' : 'url(#luxCurtainBody)'}
              stroke="#F2C4D6"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              style={{ transformOrigin: '864px 46px' }}
              animate={{
                rotate: [0, fold.amp, 1.4, fold.amp * 0.72, 0],
                skewX: [0, 2.5, 0.7, 3.0, 0],
              }}
              transition={{
                duration: 6.5,
                delay: fold.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </g>
      </svg>

      {/* Real-Time Canvas Golden Dust & Bokeh Particles */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Atmospheric Vignette & Warm Sunlight Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 245, 248, 0.08) 0%, rgba(242, 198, 216, 0.26) 68%, rgba(214, 158, 184, 0.44) 100%)',
        }}
      />
    </div>
  );
};
