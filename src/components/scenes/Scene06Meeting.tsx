import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Presentation, Clock, ArrowRight } from 'lucide-react';
import { SCENE_06_DATA } from '../../data/storyData';
import { ChibiBoss } from '../ChibiBoss';
import { SubtitleBox } from '../SubtitleBox';
import { MemePopup } from '../MemePopup';
import { audioManager } from '../../audio/AudioManager';

interface Scene06Props {
  onNext: () => void;
  onTriggerShake: () => void;
}

export const Scene06Meeting: React.FC<Scene06Props> = ({ onNext, onTriggerShake }) => {
  const [qIndex, setQIndex] = useState(1);
  const [showNextMeeting, setShowNextMeeting] = useState(false);

  useEffect(() => {
    audioManager.playMeetingDoor();
    const t1 = window.setTimeout(() => {
      setQIndex(2);
      audioManager.playPop();
    }, 900);
    const t2 = window.setTimeout(() => {
      setQIndex(3);
      audioManager.playPop();
    }, 1800);
    const t3 = window.setTimeout(() => {
      setShowNextMeeting(true);
      audioManager.playAlarm();
      onTriggerShake();
    }, 2800);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onTriggerShake]);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="pop-card-lg w-full p-4 sm:p-6 bg-gradient-to-b from-[#e0f2fe] to-[#fffdf7] flex flex-col items-center gap-4">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4ea8de] text-white border-2 border-[#2b2d42] text-xs font-extrabold mb-1">
            <Presentation className="w-4 h-4" />
            <span>QC REVIEW MEETING</span>
          </div>
          <h2 className="text-base sm:text-xl font-extrabold text-[#2b2d42]">
            {SCENE_06_DATA.title.vi}
          </h2>
          <p className="text-xs sm:text-sm font-bold text-[#5c677d]">
            {SCENE_06_DATA.title.kr}
          </p>
        </div>

        {/* Projector Screen */}
        <div className="pop-card w-full max-w-xl p-3.5 bg-[#1e293b] text-white">
          <div className="flex items-center justify-between text-[11px] font-mono-code text-sky-300 mb-2">
            <span>PROJECTOR: RTY & DEFECT TREND</span>
            <span className="flex items-center gap-1 text-amber-300">
              <Clock className="w-3.5 h-3.5" /> 30m → 3h
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-600">
              <div className="text-[10px] text-slate-400">RTY</div>
              <div className="text-sm font-extrabold text-emerald-400">97.4%</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-600">
              <div className="text-[10px] text-slate-400">DEFECT TREND</div>
              <div className="text-sm font-extrabold text-rose-400">↗ +1.2%</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-600">
              <div className="text-[10px] text-slate-400">IMPROVEMENT</div>
              <div className="text-sm font-extrabold text-amber-300">PLANNING...</div>
            </div>
          </div>
        </div>

        {/* Rapid-fire Questions */}
        <div className="w-full max-w-xl flex flex-wrap justify-center gap-2">
          {SCENE_06_DATA.questions.slice(0, qIndex).map((q, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="pop-card px-3 py-2 bg-[#fff8dc] text-center"
            >
              <div className="text-xs sm:text-sm font-extrabold text-[#2b2d42]">❓ {q.vi}</div>
              <div className="text-[11px] font-semibold text-[#5c677d]">{q.kr}</div>
            </motion.div>
          ))}
        </div>

        <ChibiBoss
          expression={showNextMeeting ? 'helpless' : 'sweating'}
          isNewEmployee
          size={150}
        />

        {showNextMeeting && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-xl flex flex-col items-center gap-3"
          >
            <MemePopup text="NO ESCAPE!" color="red" />
            <SubtitleBox
              speaker={{ vi: 'Hệ thống Lịch họp', kr: '회의 알림' }}
              text={SCENE_06_DATA.nextMeeting}
              variant="system"
              className="w-full"
            />
          </motion.div>
        )}

        <button
          type="button"
          onClick={() => {
            audioManager.playClick();
            onNext();
          }}
          className="pop-btn px-6 py-3 bg-[#ffd166] font-display font-extrabold text-sm sm:text-base flex items-center gap-2"
        >
          <span>Tiếp tục / 계속하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
