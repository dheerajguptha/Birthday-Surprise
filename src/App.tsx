import React, { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { AmbientParticles } from './components/AmbientParticles';
import { MusicPlaceholderControl } from './components/MusicPlaceholderControl';
import { Scene1Login } from './components/scenes/Scene1Login';
import { Scene2WindowRoom } from './components/scenes/Scene2WindowRoom';
import { Scene3BirthdayLetter } from './components/scenes/Scene3BirthdayLetter';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

type StoryScene = 'login' | 'room' | 'letter';

export const App: React.FC = () => {
  const [scene, setScene] = useState<StoryScene>('login');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const music = useBackgroundMusic(isUnlocked);

  const handleUnlockStart = () => {
    setIsUnlocked(true);
    music.startOnUnlock();
  };

  const handleBack = () => {
    if (scene === 'letter') {
      setScene('room');
    } else if (scene === 'room') {
      setScene('login');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="pastel-story-bg relative min-h-[100dvh] w-full overflow-x-hidden">
        <AmbientParticles density={scene === 'letter' ? 'celebrate' : 'soft'} />
        <MusicPlaceholderControl music={music} isUnlocked={isUnlocked} />

        {/* Subtle Back Button on Scenes 2 & 3 */}
        <AnimatePresence>
          {scene !== 'login' && (
            <motion.button
              type="button"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.25 }}
              onClick={handleBack}
              aria-label="Go to previous scene"
              className="fixed top-4 left-4 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-white/85 bg-white/75 text-[#9C4269] shadow-[0_6px_18px_rgba(184,66,115,0.12)] backdrop-blur-md transition-transform hover:bg-white active:scale-90"
            >
              <ArrowLeft className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <main className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            {scene === 'login' && (
              <Scene1Login
                key="scene-login"
                onUnlockStart={handleUnlockStart}
                onSuccess={() => setScene('room')}
              />
            )}

            {scene === 'room' && (
              <Scene2WindowRoom
                key="scene-room"
                onLetterReady={() => setScene('letter')}
              />
            )}

            {scene === 'letter' && (
              <Scene3BirthdayLetter
                key="scene-letter"
                onReplay={() => setScene('login')}
              />
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
