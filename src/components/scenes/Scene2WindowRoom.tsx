import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, RotateCcw, Sparkles } from 'lucide-react';
import { storyConfig } from '../../storyConfig';
import { FantasyOutsideBackdrop } from '../scene2/FantasyOutsideBackdrop';
import { PastelBedroomEnvironment } from '../scene2/PastelBedroomEnvironment';
import { PrincessGirlCharacter, GirlPose } from '../scene2/PrincessGirlCharacter';
import { RoyalMessengerBird } from '../scene2/RoyalMessengerBird';
import { SunbeamParticlesCanvas } from '../scene2/SunbeamParticlesCanvas';

type StoryPhase =
  | 'sitting'
  | 'noticing'
  | 'approaching'
  | 'pause'
  | 'opening'
  | 'sky-approach'
  | 'wing-closeup'
  | 'entering-room'
  | 'delivering'
  | 'received';

interface Scene2WindowRoomProps {
  onLetterReady: () => void;
}

const PHASE_ORDER: StoryPhase[] = [
  'sitting',
  'noticing',
  'approaching',
  'pause',
  'opening',
  'sky-approach',
  'wing-closeup',
  'entering-room',
  'delivering',
  'received',
];

const PHASE_INDEX: Record<StoryPhase, number> = {
  sitting: 0,
  noticing: 1,
  approaching: 2,
  pause: 3,
  opening: 4,
  'sky-approach': 5,
  'wing-closeup': 6,
  'entering-room': 7,
  delivering: 8,
  received: 9,
};

const BEDROOM_CAMERA: Record<string, { scale: number; x: string; y: string }> = {
  sitting: { scale: 1, x: '0%', y: '0%' },
  noticing: { scale: 1.06, x: '-2%', y: '1%' },
  approaching: { scale: 1.11, x: '-3.5%', y: '1.5%' },
  pause: { scale: 1.13, x: '-4%', y: '1.8%' },
  opening: { scale: 1.06, x: '-1.5%', y: '0.6%' },
  'entering-room': { scale: 1.03, x: '-0.8%', y: '0%' },
  delivering: { scale: 1.08, x: '-2.6%', y: '0.5%' },
  received: { scale: 1.1, x: '-3.2%', y: '0.2%' },
};

export const Scene2WindowRoom: React.FC<Scene2WindowRoomProps> = ({ onLetterReady }) => {
  const [phase, setPhase] = useState<StoryPhase>('sitting');
  const [narrationIdx, setNarrationIdx] = useState<number | null>(0);
  const [showOpenButton, setShowOpenButton] = useState(false);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    setPhase('sitting');
    setNarrationIdx(0);
    setShowOpenButton(false);

    const timers = [
      // Sentence 1 (0s - 3.6s): "It was a beautiful, peaceful day..."
      window.setTimeout(() => setPhase('noticing'), 3400),
      window.setTimeout(() => setNarrationIdx(null), 3500),

      // Sentence 2 (3.9s - 7.3s): "She noticed something outside her window."
      window.setTimeout(() => setNarrationIdx(1), 3900),
      window.setTimeout(() => setPhase('approaching'), 5200),
      window.setTimeout(() => setPhase('pause'), 6800),
      window.setTimeout(() => setNarrationIdx(null), 7300),

      // Sentence 3 (7.6s - 11.4s): "With curiosity, she slowly opened the window..."
      window.setTimeout(() => setNarrationIdx(2), 7600),
      window.setTimeout(() => setPhase('opening'), 7900),
      window.setTimeout(() => setPhase('sky-approach'), 10300),
      window.setTimeout(() => setNarrationIdx(null), 11400),

      // Sentence 4 (12.6s - 16.4s): "A little messenger had arrived with something special!"
      window.setTimeout(() => setPhase('wing-closeup'), 12400),
      window.setTimeout(() => setNarrationIdx(3), 12600),
      window.setTimeout(() => setPhase('entering-room'), 14300),
      window.setTimeout(() => setNarrationIdx(null), 16400),

      // Bird lands & delivers envelope (17.0s -> 18.6s)
      window.setTimeout(() => setPhase('delivering'), 17000),
      window.setTimeout(() => setPhase('received'), 18600),

      // 2-second pause after delivery, then Sentence 5 (20.6s+)
      window.setTimeout(() => setNarrationIdx(4), 20600),
      window.setTimeout(() => setShowOpenButton(true), 21800),
    ];

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [runKey]);

  const phaseNum = PHASE_INDEX[phase];
  const isNoticing = phaseNum >= 1;
  const isWindowOpen = phaseNum >= 4;
  const isUnlatching = phase === 'opening';
  const isExteriorShot = phase === 'sky-approach' || phase === 'wing-closeup';

  const girlPose: GirlPose =
    phase === 'sitting'
      ? 'sitting'
      : phase === 'noticing'
        ? 'noticing'
        : phase === 'approaching'
          ? 'approaching'
          : phase === 'pause'
            ? 'pause'
            : phase === 'opening'
              ? 'opening'
              : phase === 'entering-room'
                ? 'surprised'
                : 'receiving';

  const camera = BEDROOM_CAMERA[phase] ?? BEDROOM_CAMERA.sitting;
  const activeNarration =
    narrationIdx !== null ? storyConfig.roomStory.narration[narrationIdx] : null;

  const handleReplay = () => {
    setRunKey((k) => k + 1);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-3 py-10 sm:px-6"
      aria-label="Cinematic bedroom window and royal messenger bird story"
    >
      <div className="w-full max-w-4xl">
        {/* Cinematic 16:10 Short-Film Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="relative aspect-[900/560] w-full overflow-hidden rounded-[28px] border-2 border-white/90 bg-[#FFF5F8] shadow-[0_28px_80px_rgba(184,66,115,0.24)] sm:rounded-[36px]"
        >
          <AnimatePresence mode="sync">
            {!isExteriorShot ? (
              /* ================= INTERIOR BEDROOM SHOTS ================= */
              <motion.div
                key="interior-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full"
              >
                {/* Camera Pan & Zoom Rig */}
                <motion.div
                  animate={{
                    scale: camera.scale,
                    x: camera.x,
                    y: camera.y,
                  }}
                  transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full origin-center"
                >
                  {/* Outside Scenery visible cleanly behind the window aperture */}
                  <div className="absolute inset-0 z-0">
                    <FantasyOutsideBackdrop
                      isWindowOpen={isWindowOpen}
                      isNoticing={isNoticing}
                      variant="windowed"
                    />
                  </div>

                  {/* Detailed Bedroom, 3D Swinging Wooden Windows & Billowing Curtains */}
                  <PastelBedroomEnvironment
                    isUnlatching={isUnlatching}
                    isWindowOpen={isWindowOpen}
                    isNoticing={isNoticing}
                  />

                  {/* Refined Girl Character */}
                  <PrincessGirlCharacter pose={girlPose} isWindowOpen={isWindowOpen} />

                  {/* Volumetric Sunlight Dust Particles */}
                  <SunbeamParticlesCanvas
                    isWindowOpen={isWindowOpen}
                    intensity={isWindowOpen ? 'radiant' : 'calm'}
                  />

                  {/* Royal Messenger Bird flying inside the room -> delivering letter -> departing */}
                  {(phase === 'entering-room' ||
                    phase === 'delivering' ||
                    phase === 'received') && (
                    <motion.div
                      key="bird-room-flight"
                      initial={{
                        left: '36%',
                        top: '16%',
                        scale: 0.42,
                        opacity: 0,
                        rotate: -6,
                      }}
                      animate={
                        phase === 'entering-room'
                          ? {
                              left: ['36%', '18%', '30%', '43%'],
                              top: ['16%', '25%', '14%', '33%'],
                              scale: [0.42, 0.72, 0.88, 0.92],
                              opacity: [0, 1, 1, 1],
                              rotate: [-6, 12, -8, 3],
                            }
                          : phase === 'delivering'
                            ? {
                                left: '45%',
                                top: '39%',
                                scale: 0.92,
                                opacity: 1,
                                rotate: -4,
                              }
                            : {
                                left: '24%',
                                top: '12%',
                                scale: 0.65,
                                opacity: 0.85,
                                rotate: -14,
                              }
                      }
                      transition={
                        phase === 'entering-room'
                          ? { duration: 3.0, ease: [0.22, 1, 0.36, 1] }
                          : phase === 'delivering'
                            ? { duration: 1.5, ease: [0.22, 1, 0.36, 1] }
                            : { duration: 2.2, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="pointer-events-none absolute z-35 h-[28%] w-[24%]"
                    >
                      <RoyalMessengerBird
                        carryingLetter={phase === 'entering-room' || phase === 'delivering'}
                        facing={phase === 'entering-room' ? 'right' : 'left'}
                        wingSpeed={phase === 'delivering' ? 0.5 : 0.64}
                      />
                    </motion.div>
                  )}

                  {/* Delivered Royal Parchment Envelope resting in the girl's hands */}
                  {(phase === 'delivering' || phase === 'received') && (
                    <motion.button
                      type="button"
                      onClick={phase === 'received' ? onLetterReady : undefined}
                      initial={{ opacity: 0, scale: 0.7, left: '53%', top: '48%' }}
                      animate={
                        phase === 'received'
                          ? {
                              opacity: 1,
                              scale: [1, 1.05, 1],
                              left: '53.5%',
                              top: '50.5%',
                            }
                          : { opacity: 0.95, scale: 0.9, left: '53%', top: '49%' }
                      }
                      transition={
                        phase === 'received'
                          ? {
                              scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
                              default: { duration: 0.7 },
                            }
                          : { delay: 0.7, duration: 0.6 }
                      }
                      aria-label="Inspect delivered royal birthday letter"
                      className={`absolute z-40 -translate-x-1/2 -translate-y-1/2 rounded-lg focus:outline-none ${
                        phase === 'received' ? 'cursor-pointer' : 'pointer-events-none'
                      }`}
                    >
                      <div className="relative rounded-lg p-1.5 shadow-[0_0_24px_rgba(255,235,180,0.85)]">
                        <svg viewBox="0 0 80 54" className="h-9 w-13 sm:h-11 sm:w-16">
                          <rect
                            x="2"
                            y="2"
                            width="76"
                            height="50"
                            rx="5"
                            fill="#FAF0DE"
                            stroke="#D9AA5F"
                            strokeWidth="2.4"
                          />
                          <path
                            d="M4 4 L40 28 L76 4"
                            fill="#F4E2C6"
                            stroke="#D9AA5F"
                            strokeWidth="1.8"
                          />
                          <line x1="2" y1="27" x2="78" y2="27" stroke="#BA4166" strokeWidth="3.5" />
                          <circle cx="40" cy="27" r="7.5" fill="#B53D63" stroke="#8C2847" strokeWidth="1.2" />
                          <circle cx="40" cy="27" r="3" fill="#F6D58E" />
                        </svg>
                      </div>
                    </motion.button>
                  )}
                </motion.div>
              </motion.div>
            ) : (
              /* ================= EXTERIOR SKY & WING CLOSE-UP SHOTS ================= */
              <motion.div
                key="exterior-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full"
              >
                {/* Camera following the bird smoothly through golden sky */}
                <motion.div
                  animate={
                    phase === 'wing-closeup'
                      ? { scale: 1.24, x: '-6%', y: '3%' }
                      : { scale: 1.06, x: '0%', y: '0%' }
                  }
                  transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <FantasyOutsideBackdrop isWindowOpen variant="panoramic" />
                  <SunbeamParticlesCanvas isWindowOpen intensity="radiant" />

                  {/* Approaching Messenger Bird -> Wing Close-up */}
                  <motion.div
                    key={phase}
                    initial={
                      phase === 'sky-approach'
                        ? { left: '54%', top: '26%', scale: 0.24, opacity: 0.35 }
                        : { left: '26%', top: '24%', scale: 1.45, opacity: 0.9 }
                    }
                    animate={
                      phase === 'sky-approach'
                        ? {
                            left: ['54%', '46%', '36%'],
                            top: ['26%', '30%', '26%'],
                            scale: [0.24, 0.56, 1.02],
                            opacity: [0.35, 1, 1],
                          }
                        : {
                            left: '34%',
                            top: '28%',
                            scale: 1.85,
                            opacity: 1,
                          }
                    }
                    transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute z-35 h-[42%] w-[36%]"
                  >
                    <RoyalMessengerBird
                      carryingLetter
                      facing="left"
                      wingSpeed={phase === 'wing-closeup' ? 0.82 : 0.62}
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle Cinema Vignette for Film Depth */}
          <div
            className="pointer-events-none absolute inset-0 z-40 rounded-[28px] shadow-[inset_0_0_48px_rgba(125,52,82,0.16)] sm:rounded-[36px]"
            aria-hidden="true"
          />

          {/* Cinematic Fairytale Narration Overlay */}
          <motion.div
            animate={{ opacity: activeNarration ? 1 : 0 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-45 flex flex-col items-center justify-end bg-gradient-to-t from-[#4D1E32]/58 via-[#4D1E32]/22 to-transparent px-4 pt-10 pb-3.5 text-center sm:px-8 sm:pt-14 sm:pb-5"
          >
            <div className="flex min-h-[2.25rem] items-center justify-center sm:min-h-[2.75rem]">
              <AnimatePresence mode="wait">
                {activeNarration && (
                  <motion.p
                    key={narrationIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-xl font-display text-[1.02rem] leading-snug font-medium tracking-[0.015em] text-[#FFF8EC] italic [text-shadow:0_2px_10px_rgba(56,18,34,0.72)] sm:text-[1.42rem]"
                  >
                    {activeNarration}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Subtle Replay Story button */}
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay room story animation"
            title="Replay story"
            className="absolute top-3.5 left-3.5 z-50 flex items-center gap-1.5 rounded-full border border-white/85 bg-white/78 px-3 py-1.5 text-[11px] font-bold text-[#9C4269] shadow-xs backdrop-blur-md transition-all hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>
        </motion.div>

        {/* Progress Indicator & Transition CTA */}
        <div className="mt-4 flex min-h-[82px] flex-col items-center justify-start text-center">
          {/* Story progress indicator */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {PHASE_ORDER.map((stepName) => {
              const active = stepName === phase;
              const passed = PHASE_INDEX[stepName] < phaseNum;
              return (
                <span
                  key={stepName}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    active
                      ? 'w-5 bg-[#DF8B9E]'
                      : passed
                        ? 'w-1.5 bg-[#F3B6C6]'
                        : 'w-1.5 bg-white/85'
                  }`}
                />
              );
            })}
          </div>

          {/* Transition button appears after the final sentence settles */}
          <AnimatePresence>
            {showOpenButton && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onLetterReady}
                className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#EC6B9E] via-[#F2849E] to-[#E96196] px-7 py-3.5 text-sm font-extrabold tracking-[0.12em] text-white uppercase shadow-[0_12px_30px_rgba(236,107,158,0.4)] transition-shadow hover:shadow-[0_16px_36px_rgba(236,107,158,0.5)] focus:outline-none focus:ring-4 focus:ring-pink-300/60"
              >
                <Mail className="h-4 w-4" />
                <span>{storyConfig.roomStory.openLetterPrompt}</span>
                <Sparkles className="h-4 w-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};
