import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, PhoneCall, Coffee, FileText, ArrowRight } from 'lucide-react';
import { SCENE_03_DATA } from '../../data/storyData';
import { ChibiBoss } from '../ChibiBoss';
import { ChibiStaff } from '../ChibiStaff';
import { SubtitleBox } from '../SubtitleBox';
import { audioManager } from '../../audio/AudioManager';

interface Scene03Props {
  onNext: () => void;
  onTriggerShake: () => void;
}

export const Scene03Deadline: React.FC<Scene03Props> = ({ onNext, onTriggerShake }) => {
  const [visibleAlerts, setVisibleAlerts] = useState(1);
  const [deadlinePct, setDeadlinePct] = useState(20);

  useEffect(() => {
    audioManager.playBGM('panic');
    audioManager.playTyping();

    const t1 = window.setTimeout(() => {
      setVisibleAlerts(2);
      setDeadlinePct(58);
      audioManager.playPhoneRing();
      onTriggerShake();
    }, 1000);

    const t2 = window.setTimeout(() => {
      setVisibleAlerts(3);
      setDeadlinePct(96);
      audioManager.playAlarm();
      onTriggerShake();
    }, 2000);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onTriggerShake]);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="pop-card-lg w-full p-4 sm:p-6 bg-gradient-to-b from-[#fff1f2] to-[#fffdf7] flex flex-col items-center gap-4 relative overflow-hidden">
        {/* Top Panic Bar */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-[#ff6b6b] text-white border-2 border-[#2b2d42] text-xs font-extrabold">
            <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '1.2s' }} />
            <span>DEADLINE ATTACK!!</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#ffd166] border-2 border-[#2b2d42] animate-vibrate">
              <PhoneCall className="w-4 h-4 text-[#2b2d42]" />
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border-2 border-[#2b2d42] text-xs font-bold">
              <Coffee className="w-4 h-4 text-[#92400e]" />
              <span>x{visibleAlerts + 2}</span>
            </div>
          </div>
        </div>

        {/* Deadline Gauge */}
        <div className="w-full">
          <div className="flex justify-between text-[11px] font-extrabold mb-1">
            <span className="text-[#ff6b6b]">DEADLINE PRESSURE</span>
            <span>{deadlinePct}%</span>
          </div>
          <div className="w-full h-3.5 bg-white rounded-full border-2 border-[#2b2d42] overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${
                deadlinePct > 80 ? 'bg-[#ff6b6b] animate-pulse' : deadlinePct > 50 ? 'bg-[#ff9f1c]' : 'bg-[#2ec4b6]'
              }`}
              style={{ width: `${deadlinePct}%` }}
            />
          </div>
        </div>

        {/* Floating Papers */}
        <div className="flex items-center justify-center gap-3 text-xs font-bold text-[#5c677d]">
          {[1, 2, 3].map((n) => (
            <motion.div
              key={n}
              animate={{ y: [-4, 4, -4], rotate: [-6, 6, -6] }}
              transition={{ duration: 1.1 + n * 0.2, repeat: Infinity }}
              className="px-2 py-1 rounded bg-white border-2 border-[#2b2d42] flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5 text-[#4ea8de]" />
              <span>RTY_{n}.xlsx</span>
            </motion.div>
          ))}
        </div>

        {/* Characters: Staff flanking Boss */}
        <div className="flex items-end justify-center gap-2 sm:gap-6 my-1">
          <ChibiStaff variant="glasses" mood="urgent" size={96} label="QC 1" />
          <ChibiBoss
            expression={visibleAlerts >= 3 ? 'stressed' : 'sweating'}
            isNewEmployee
            size={155}
          />
          <ChibiStaff variant="ponytail" mood="urgent" size={96} label="QC 2" />
        </div>

        {/* Incoming Alerts */}
        <div className="w-full max-w-xl space-y-2">
          {SCENE_03_DATA.alerts.slice(0, visibleAlerts).map((alert, idx) => (
            <motion.div
              key={idx}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="pop-card px-3.5 py-2 bg-[#fff8dc] flex items-center justify-between gap-2"
            >
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-[#ff6b6b]">🔔 {alert.vi}</div>
                <div className="text-[11px] sm:text-xs font-semibold text-[#5c677d]">{alert.kr}</div>
              </div>
              <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-[#ff6b6b] text-white">
                URGENT
              </span>
            </motion.div>
          ))}
        </div>

        {/* Boss Quote */}
        <SubtitleBox
          speaker={{ vi: 'Sếp Kwon', kr: '권 사원' }}
          text={SCENE_03_DATA.bossLine}
          variant="boss"
          className="w-full max-w-xl"
        />

        <button
          type="button"
          onClick={() => {
            audioManager.playClick();
            onNext();
          }}
          className="pop-btn px-6 py-3 bg-[#ffd166] font-display font-extrabold text-sm sm:text-base flex items-center gap-2"
        >
          <span>Tìm cách thoát khỏi Deadline! / 탈출 방법 찾기!</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
