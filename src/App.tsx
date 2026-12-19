import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TopHud } from './components/TopHud';
import { InteractiveChoiceScene } from './components/InteractiveChoiceScene';
import { Scene01Demoted } from './components/scenes/Scene01Demoted';
import { Scene03Deadline } from './components/scenes/Scene03Deadline';
import { Scene05Excel } from './components/scenes/Scene05Excel';
import { Scene06Meeting } from './components/scenes/Scene06Meeting';
import { Scene07CaringBoss } from './components/scenes/Scene07CaringBoss';
import { Scene08FinalMission } from './components/scenes/Scene08FinalMission';
import { Scene09Birthday } from './components/scenes/Scene09Birthday';
import { SCENE_02_DATA, SCENE_04_DATA } from './data/storyData';
import { audioManager } from './audio/AudioManager';

export function App() {
  const [scene, setScene] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [shakeKey, setShakeKey] = useState<number>(0);

  const triggerShake = useCallback(() => {
    setShakeKey((k) => k + 1);
  }, []);

  const handleToggleMute = useCallback(() => {
    audioManager.unlock();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioManager.setMuted(nextMuted);
    if (!nextMuted) {
      audioManager.playClick();
    }
  }, [isMuted]);

  const handleReplay = useCallback(() => {
    audioManager.playBGM('none');
    setScene(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goToScene = useCallback((nextScene: number) => {
    setScene(nextScene);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col pb-10">
      <TopHud
        currentScene={scene}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onReplay={handleReplay}
      />

      <main
        key={shakeKey > 0 ? `shake-${shakeKey}` : 'main-stage'}
        className={`w-full max-w-4xl mx-auto px-3 pt-3 flex-1 flex flex-col items-center ${
          shakeKey > 0 ? 'animate-shake' : ''
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`scene-${scene}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {scene === 1 && (
              <Scene01Demoted
                onNext={() => goToScene(2)}
                onTriggerShake={triggerShake}
              />
            )}

            {scene === 2 && (
              <InteractiveChoiceScene
                sceneNumber={2}
                prompt={SCENE_02_DATA.greeting}
                subtitleBadge={SCENE_02_DATA.systemRule}
                choices={SCENE_02_DATA.choices}
                closingBanner={SCENE_02_DATA.closingBanner}
                onComplete={() => goToScene(3)}
                onTriggerShake={triggerShake}
              />
            )}

            {scene === 3 && (
              <Scene03Deadline
                onNext={() => goToScene(4)}
                onTriggerShake={triggerShake}
              />
            )}

            {scene === 4 && (
              <InteractiveChoiceScene
                sceneNumber={4}
                prompt={SCENE_04_DATA.prompt}
                choices={SCENE_04_DATA.choices}
                closingBanner={SCENE_04_DATA.closingBanner}
                onComplete={() => goToScene(5)}
                onTriggerShake={triggerShake}
              />
            )}

            {scene === 5 && (
              <Scene05Excel
                onNext={() => goToScene(6)}
                onTriggerShake={triggerShake}
              />
            )}

            {scene === 6 && (
              <Scene06Meeting
                onNext={() => goToScene(7)}
                onTriggerShake={triggerShake}
              />
            )}

            {scene === 7 && <Scene07CaringBoss onNext={() => goToScene(8)} />}

            {scene === 8 && (
              <Scene08FinalMission
                onNext={() => goToScene(9)}
                onTriggerShake={triggerShake}
              />
            )}

            {scene === 9 && <Scene09Birthday onReplay={handleReplay} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="w-full text-center text-[11px] font-bold text-[#5c677d] mt-6 px-4">
        QC BOSS SURVIVAL – HAPPY BIRTHDAY KWON • OPTRONTEC VINA QC DEPARTMENT
      </footer>
    </div>
  );
}

export default App;
