import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, PhoneCall } from 'lucide-react';
import { SCENE_08_DATA } from '../../data/storyData';
import { ChibiBoss } from '../ChibiBoss';
import { ChibiStaff } from '../ChibiStaff';
import { SubtitleBox } from '../SubtitleBox';
import { MemePopup } from '../MemePopup';
import { audioManager } from '../../audio/AudioManager';

interface Scene08Props {
  onNext: () => void;
  onTriggerShake: () => void;
}

export const Scene08FinalMission: React.FC<Scene08Props> = ({ onNext, onTriggerShake }) => {
  const [twistActive, setTwistActive] = useState(false);

  useEffect(() => {
    audioManager.playBGM('office');
    const t = window.setTimeout(() => {
      setTwistActive(true);
      audioManager.playMemeWrong();
      onTriggerShake();
    }, 2200);

    return () => window.clearTimeout(t);
  }, [onTriggerShake]);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="pop-card-lg w-full p-4 sm:p-6 bg-gradient-to-b from-[#fff8dc] to-[#fffdf7] flex flex-col items-center gap-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffd166] border-2 border-[#2b2d42] text-xs font-extrabold">
          <span>🔥 FINAL MISSION: MOTIVATE THE TEAM!</span>
        </div>

        {/* Characters */}
        <div className="flex flex-wrap items-end justify-center gap-3 sm:gap-5 my-1">
          <div className="flex flex-col items-center">
            {twistActive && (
              <span className="mb-1 px-2 py-0.5 rounded bg-white border border-[#2b2d42] text-[10px] font-bold flex items-center gap-1">
                <FileText className="w-3 h-3 text-[#4ea8de]" /> +Tài liệu
              </span>
            )}
            <ChibiStaff variant="glasses" mood="cheer" size={88} />
          </div>

          <ChibiBoss
            expression={twistActive ? 'crying_laughing' : 'caring'}
            isNewEmployee
            size={165}
          />

          <div className="flex flex-col items-center">
            {twistActive && (
              <span className="mb-1 px-2 py-0.5 rounded bg-[#ff6b6b] text-white border border-[#2b2d42] text-[10px] font-bold flex items-center gap-1 animate-vibrate">
                <PhoneCall className="w-3 h-3" /> Deadline!
              </span>
            )}
            <ChibiStaff variant="cap" mood="cheer" size={88} />
          </div>
        </div>

        <div className="w-full max-w-xl space-y-2">
          <SubtitleBox
            speaker={{ vi: 'Sếp Kwon', kr: '권 팀장님' }}
            text={SCENE_08_DATA.bossMotivate}
            variant="boss"
          />
          <SubtitleBox
            speaker={{ vi: 'Nhân viên QC', kr: 'QC 직원들' }}
            text={SCENE_08_DATA.staffCheer}
            variant="staff"
          />
        </div>

        {twistActive && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <MemePopup text={SCENE_08_DATA.survivedBanner.vi} color="mint" />
            <div className="text-sm font-extrabold text-[#0f766e]">
              {SCENE_08_DATA.survivedBanner.kr}
            </div>
          </motion.div>
        )}

        <button
          type="button"
          onClick={() => {
            audioManager.playBirthdayChime();
            onNext();
          }}
          className="pop-btn px-7 py-3.5 bg-[#ff6b6b] hover:bg-[#f45b5b] text-white font-display font-extrabold text-base sm:text-lg flex items-center gap-2 mt-1"
        >
          <Sparkles className="w-5 h-5" />
          <span>MỞ QUÀ BÍ MẬT! / 깜짝 선물 열기!</span>
        </button>
      </div>
    </div>
  );
};
