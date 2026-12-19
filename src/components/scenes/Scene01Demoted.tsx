import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Siren, Play } from 'lucide-react';
import { SCENE_01_DATA } from '../../data/storyData';
import { ChibiBoss } from '../ChibiBoss';
import { MemePopup } from '../MemePopup';
import { audioManager } from '../../audio/AudioManager';
import bossSticker from '../../assets/boss-kwon-sticker.jpg';

interface Scene01Props {
  onNext: () => void;
  onTriggerShake: () => void;
}

export const Scene01Demoted: React.FC<Scene01Props> = ({ onNext, onTriggerShake }) => {
  const [step, setStep] = useState<'intro' | 'alert' | 'demoted'>('intro');

  useEffect(() => {
    const t1 = window.setTimeout(() => setStep('alert'), 1100);
    const t2 = window.setTimeout(() => {
      setStep('demoted');
      onTriggerShake();
    }, 2400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onTriggerShake]);

  const handleStartWork = () => {
    audioManager.unlock();
    audioManager.playStamp();
    audioManager.playClick();
    audioManager.playBGM('office');
    onNext();
  };

  return (
    <div className="w-full flex flex-col items-center gap-4">
      {/* Theme Banner */}
      <div className="text-center">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#e6f9f4] border-2 border-[#2b2d42] text-xs font-extrabold text-[#0f766e]">
          🎂 {SCENE_01_DATA.themeTag.kr} • {SCENE_01_DATA.themeTag.vi}
        </span>
      </div>

      {/* Main Office Stage */}
      <div className="pop-card-lg w-full p-5 sm:p-7 bg-gradient-to-b from-[#eaf4fc] to-[#fffdf7] relative overflow-hidden flex flex-col items-center gap-4">
        {/* Emergency Alert Header */}
        {step !== 'intro' && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-xl pop-card px-4 py-2.5 bg-[#ff6b6b] text-white flex items-center justify-center gap-2 text-center"
          >
            <Siren className="w-5 h-5 animate-bounce shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-extrabold">{SCENE_01_DATA.alertTitle.vi}</div>
              <div className="text-[11px] sm:text-xs font-bold text-[#fff8dc]">{SCENE_01_DATA.alertTitle.kr}</div>
            </div>
          </motion.div>
        )}

        {/* Boss Character & Desk Transition */}
        <div className="relative flex flex-col items-center my-2">
          {step === 'demoted' && (
            <motion.div
              initial={{ scale: 2.5, opacity: 0, rotate: -18 }}
              animate={{ scale: 1, opacity: 1, rotate: -8 }}
              transition={{ type: 'spring', stiffness: 360, damping: 16 }}
              className="mb-2 z-10"
            >
              <MemePopup text="DEMOTED! ⬇️" color="red" />
            </motion.div>
          )}

          <div className="flex items-end justify-center gap-4">
            <ChibiBoss
              expression={step === 'intro' ? 'serious' : step === 'alert' ? 'shocked' : 'helpless'}
              isNewEmployee={step === 'demoted'}
              holdingCoffee={step === 'intro'}
              size={175}
            />
            <motion.div
              initial={{ rotate: 6, scale: 0.9 }}
              animate={{ rotate: [4, -4, 4], scale: 1 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex flex-col items-center pop-card p-1.5 bg-white"
            >
              <img
                src={bossSticker}
                alt="Boss Kwon"
                className="w-24 h-28 object-cover rounded-xl"
              />
              <span className="text-[10px] font-extrabold text-[#ff6b6b] mt-1">
                ★ BOSS KWON ★
              </span>
            </motion.div>
          </div>

          {/* Desk */}
          <div className="w-64 sm:w-80 h-6 bg-[#f3d5b5] border-3 border-[#2b2d42] rounded-xl -mt-3 shadow-sm flex items-center justify-center">
            <span className="text-[10px] font-extrabold text-[#5c4033] tracking-widest">
              {step === 'demoted' ? 'ROOKIE DESK • BÀN NHÂN VIÊN MỚI' : 'BOSS DESK • BÀN SẾP KWON'}
            </span>
          </div>
        </div>

        {/* Notice Message */}
        <div className="pop-card p-4 bg-white w-full max-w-xl text-center space-y-2">
          <p className="text-sm sm:text-base font-extrabold text-[#2b2d42]">
            {SCENE_01_DATA.lines[0].vi}
          </p>
          <p className="text-xs sm:text-sm font-semibold text-[#5c677d]">
            {SCENE_01_DATA.lines[0].kr}
          </p>
          <div className="border-t-2 border-dashed border-slate-200 pt-2">
            <p className="text-sm sm:text-base font-extrabold text-[#ff6b6b]">
              {SCENE_01_DATA.lines[1].vi}
            </p>
            <p className="text-xs sm:text-sm font-bold text-[#e11d48]">
              {SCENE_01_DATA.lines[1].kr}
            </p>
          </div>
        </div>

        {/* New Role Badge */}
        {step === 'demoted' && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="px-4 py-2 rounded-2xl bg-[#ffd166] border-3 border-[#2b2d42] text-center shadow-sm"
          >
            <div className="text-[11px] font-extrabold uppercase text-[#5c4033]">
              CHỨC VỤ MỚI HÔM NAY / 오늘의 새로운 직책
            </div>
            <div className="text-sm sm:text-base font-extrabold text-[#2b2d42]">
              {SCENE_01_DATA.newRole.vi}
            </div>
            <div className="text-xs font-extrabold text-[#b45309]">
              {SCENE_01_DATA.newRole.kr}
            </div>
          </motion.div>
        )}

        {/* Start Button */}
        <button
          type="button"
          onClick={handleStartWork}
          className="pop-btn px-7 py-3.5 bg-[#2ec4b6] hover:bg-[#25b0a3] text-white font-display font-extrabold text-base sm:text-lg flex items-center gap-2.5 mt-1"
        >
          <Play className="w-5 h-5 fill-current" />
          <span>
            {SCENE_01_DATA.startButton.kr} / {SCENE_01_DATA.startButton.vi}
          </span>
        </button>
      </div>
    </div>
  );
};
