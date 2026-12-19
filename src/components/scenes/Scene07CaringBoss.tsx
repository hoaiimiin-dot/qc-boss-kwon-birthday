import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { SCENE_07_DATA } from '../../data/storyData';
import { ChibiBoss } from '../ChibiBoss';
import { ChibiStaff } from '../ChibiStaff';
import { SubtitleBox } from '../SubtitleBox';
import { audioManager } from '../../audio/AudioManager';

interface Scene07Props {
  onNext: () => void;
}

export const Scene07CaringBoss: React.FC<Scene07Props> = ({ onNext }) => {
  const [phase, setPhase] = useState<'strict' | 'caring'>('strict');

  useEffect(() => {
    audioManager.playBGM('emotional');
    const timer = window.setTimeout(() => {
      setPhase('caring');
    }, 2600);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="pop-card-lg w-full p-5 sm:p-7 bg-gradient-to-b from-[#ffeaf0] via-[#fffdf7] to-[#fff8dc] flex flex-col items-center gap-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff8fa3] text-[#2b2d42] border-2 border-[#2b2d42] text-xs font-extrabold">
          <Heart className="w-4 h-4 fill-[#ff6b6b] text-[#ff6b6b]" />
          <span>STRICT BUT CARING • 겉바속촉 팀장님</span>
        </div>

        {/* Characters */}
        <div className="flex items-end justify-center gap-4 sm:gap-8 my-2">
          <ChibiStaff
            variant="ponytail"
            mood={phase === 'strict' ? 'shy' : 'normal'}
            size={115}
            label="Nhân viên QC"
          />
          <motion.div
            animate={phase === 'caring' ? { x: -10 } : { x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ChibiBoss
              expression={phase === 'strict' ? 'serious' : 'caring'}
              isNewEmployee={false}
              size={165}
            />
          </motion.div>
        </div>

        {phase === 'strict' ? (
          <div className="w-full max-w-xl space-y-2.5">
            <SubtitleBox
              speaker={{ vi: 'Nhân viên QC', kr: 'QC 직원' }}
              text={SCENE_07_DATA.staffLine}
              variant="staff"
            />
            <SubtitleBox
              speaker={{ vi: 'Sếp Kwon', kr: '권 팀장님' }}
              text={SCENE_07_DATA.bossStrictLine}
              variant="boss"
            />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xl space-y-2.5"
          >
            <SubtitleBox
              speaker={{ vi: 'Tập thể QC', kr: 'QC팀의 시선' }}
              text={SCENE_07_DATA.narration1}
              variant="warm"
            />
            <SubtitleBox
              speaker={{ vi: 'Tập thể QC', kr: '진심' }}
              text={SCENE_07_DATA.narration2}
              variant="warm"
            />
          </motion.div>
        )}

        <button
          type="button"
          onClick={() => {
            audioManager.playClick();
            onNext();
          }}
          className="pop-btn px-6 py-3 bg-[#ff8fa3] text-[#2b2d42] font-display font-extrabold text-sm sm:text-base flex items-center gap-2 mt-1"
        >
          <span>Nhiệm vụ cuối cùng! / 마지막 미션!</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
