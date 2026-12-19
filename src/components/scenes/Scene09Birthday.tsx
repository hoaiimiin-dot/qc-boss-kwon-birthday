import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Cake, Heart } from 'lucide-react';
import { SCENE_09_DATA } from '../../data/storyData';
import { ChibiStaff } from '../ChibiStaff';
import { audioManager } from '../../audio/AudioManager';
import bossSticker from '../../assets/boss-kwon-sticker.jpg';

interface Scene09Props {
  onReplay: () => void;
}

export const Scene09Birthday: React.FC<Scene09Props> = ({ onReplay }) => {
  useEffect(() => {
    audioManager.playBGM('birthday');

    const fireConfetti = () => {
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#ff6b6b', '#ffd166', '#2ec4b6', '#4ea8de', '#ff8fa3'],
      });
    };

    fireConfetti();
    const interval = window.setInterval(fireConfetti, 2800);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="pop-card-lg w-full p-5 sm:p-8 bg-gradient-to-b from-[#fff8dc] via-[#ffeaf0] to-[#e6f9f4] flex flex-col items-center gap-5 text-center relative overflow-hidden"
      >
        {/* Top Birthday Headline */}
        <motion.div
          initial={{ y: -15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-1"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ff6b6b] text-white border-2 border-[#2b2d42] text-xs font-extrabold">
            <Cake className="w-4 h-4" />
            <span>SPECIAL BIRTHDAY SURPRISE</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#2b2d42] tracking-tight mt-2">
            🎉 {SCENE_09_DATA.headline.vi}
          </h1>
          <p className="text-lg sm:text-2xl font-extrabold text-[#ff6b6b]">
            {SCENE_09_DATA.headline.kr}
          </p>
        </motion.div>

        {/* Party Stage: Cake + Boss Sticker + QC Staff */}
        <div className="flex flex-wrap items-end justify-center gap-2 sm:gap-4 my-1">
          <ChibiStaff variant="glasses" mood="cheer" size={80} />
          <ChibiStaff variant="ponytail" mood="cheer" size={80} />
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.7, rotate: -6 }}
              animate={{ scale: 1, rotate: [-2, 1.5, -2] }}
              transition={{ rotate: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: 0.45 } }}
              className="polaroid-frame mb-1"
            >
              <img
                src={bossSticker}
                alt="Happy Birthday Boss Kwon"
                className="w-36 h-44 sm:w-44 sm:h-52 object-cover rounded-xl"
              />
              <div className="text-[11px] font-extrabold text-[#eb5e82] mt-1.5">
                💗 권 팀장님 생신 축하해요!
              </div>
            </motion.div>
            {/* Cute Birthday Cake */}
            <div className="text-4xl sm:text-5xl -mt-3 animate-float select-none" aria-label="Birthday Cake">
              🎂
            </div>
          </div>
          <ChibiStaff variant="cap" mood="cheer" size={80} />
          <ChibiStaff variant="party" mood="cheer" size={80} />
        </div>

        {/* Heartfelt Bilingual Wishes */}
        <div className="w-full max-w-2xl space-y-2.5 text-left">
          {SCENE_09_DATA.wishes.map((wish, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + idx * 0.25 }}
              className="pop-card p-3.5 bg-white/95"
            >
              <p className="text-sm sm:text-base font-bold text-[#2b2d42] leading-snug">
                {wish.vi}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#5c677d] mt-1 leading-snug">
                {wish.kr}
              </p>
            </motion.div>
          ))}
        </div>

        {/* From Team & Final Joke */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="space-y-3 pt-2"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-2xl bg-[#2b2d42] text-white font-extrabold text-xs sm:text-sm tracking-wide">
            <Heart className="w-4 h-4 fill-[#ff6b6b] text-[#ff6b6b]" />
            <span>{SCENE_09_DATA.fromTeam}</span>
          </div>

          <div className="pop-card px-4 py-2.5 bg-[#ffd166] max-w-md mx-auto">
            <div className="text-sm font-extrabold text-[#2b2d42]">
              😜 "{SCENE_09_DATA.finalJoke.vi}"
            </div>
            <div className="text-xs font-bold text-[#5c4033] mt-0.5">
              "{SCENE_09_DATA.finalJoke.kr}"
            </div>
          </div>
        </motion.div>

        {/* Replay Button */}
        <button
          type="button"
          onClick={() => {
            audioManager.playClick();
            onReplay();
          }}
          className="pop-btn px-7 py-3.5 bg-[#2ec4b6] hover:bg-[#25b0a3] text-white font-display font-extrabold text-base flex items-center gap-2 mt-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>{SCENE_09_DATA.replayButton.vi} / {SCENE_09_DATA.replayButton.kr}</span>
        </button>
      </motion.div>
    </div>
  );
};
