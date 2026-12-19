import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, AlertTriangle, FileSpreadsheet, Coffee, PhoneCall, Clock } from 'lucide-react';
import type { BilingualText, ChoiceOption } from '../data/storyData';
import { ChibiBoss } from './ChibiBoss';
import { ChibiStaff } from './ChibiStaff';
import { MemePopup } from './MemePopup';
import { audioManager } from '../audio/AudioManager';

interface InteractiveChoiceSceneProps {
  sceneNumber: 2 | 4;
  prompt: BilingualText;
  choices: ChoiceOption[];
  closingBanner: BilingualText;
  onComplete: () => void;
  onTriggerShake: () => void;
}

export const InteractiveChoiceScene: React.FC<InteractiveChoiceSceneProps> = ({
  sceneNumber,
  prompt,
  choices,
  closingBanner,
  onComplete,
  onTriggerShake,
}) => {
  const [selectedChoice, setSelectedChoice] = useState<ChoiceOption | null>(null);
  const [showClosing, setShowClosing] = useState(false);

  const handleSelect = (choice: ChoiceOption) => {
    if (selectedChoice) return;
    audioManager.playClick();
    setSelectedChoice(choice);
    onTriggerShake();

    // Play specific meme/event sound
    setTimeout(() => {
      switch (choice.soundEffect) {
        case 'excelError':
          audioManager.playExcelError();
          break;
        case 'meetingDoor':
          audioManager.playMeetingDoor();
          break;
        case 'alarm':
          audioManager.playAlarm();
          break;
        case 'phoneRing':
          audioManager.playPhoneRing();
          break;
        case 'memeWrong':
        default:
          audioManager.playMemeWrong();
          break;
      }
    }, 120);
  };

  useEffect(() => {
    if (!selectedChoice) return;

    const closingTimer = window.setTimeout(() => {
      setShowClosing(true);
      audioManager.playPop();
    }, 2600);

    const nextTimer = window.setTimeout(() => {
      onComplete();
    }, 4600);

    return () => {
      window.clearTimeout(closingTimer);
      window.clearTimeout(nextTimer);
    };
  }, [selectedChoice, onComplete]);

  const renderReactionVisual = (choice: ChoiceOption) => {
    switch (choice.visualType) {
      case 'excel_errors':
        return (
          <div className="pop-card p-3 bg-[#f8fafc] w-full max-w-sm text-left font-mono-code text-xs">
            <div className="flex items-center gap-1.5 text-[#16a34a] font-bold mb-2">
              <FileSpreadsheet className="w-4 h-4" />
              <span>QC_Report_Final_v99.xlsx</span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-[11px]">
              <div className="p-1.5 bg-red-100 border border-red-400 text-red-700 font-bold animate-pulse">#VALUE!</div>
              <div className="p-1.5 bg-red-100 border border-red-400 text-red-700 font-bold">#REF!</div>
              <div className="p-1.5 bg-red-100 border border-red-400 text-red-700 font-bold animate-pulse">#N/A</div>
              <div className="p-1.5 bg-amber-100 border border-amber-400 text-amber-800">Row 847...</div>
              <div className="p-1.5 bg-red-100 border border-red-400 text-red-700 font-bold">ERR 404</div>
              <div className="p-1.5 bg-red-100 border border-red-400 text-red-700 font-bold">FIX x3!</div>
            </div>
          </div>
        );

      case 'meeting_spotlight':
        return (
          <div className="relative pop-card p-3 bg-[#1e293b] text-white w-full max-w-sm overflow-hidden">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-40 h-28 bg-yellow-300/25 blur-xl rounded-full pointer-events-none" />
            <div className="flex items-center justify-around">
              <ChibiStaff variant="glasses" mood="urgent" size={72} />
              <ChibiStaff variant="ponytail" mood="urgent" size={72} />
              <ChibiStaff variant="cap" mood="urgent" size={72} />
            </div>
            <div className="mt-2 text-center text-xs font-bold text-yellow-300">
              👀 ALL EYES ON BOSS KWON!
            </div>
          </div>
        );

      case 'qc_warnings':
        return (
          <div className="pop-card p-3 bg-[#fff1f2] w-full max-w-sm">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <motion.div
                  key={n}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: n * 0.12 }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ff6b6b] text-white border-2 border-[#2b2d42] text-xs font-extrabold"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>ISSUE #{n}</span>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'coffee_drop':
        return (
          <div className="pop-card p-3 bg-[#fff8dc] w-full max-w-sm flex items-center justify-center gap-4">
            <ChibiStaff variant="cap" mood="urgent" size={84} label="QC STAFF" />
            <motion.div
              initial={{ y: -15, rotate: 0 }}
              animate={{ y: 12, rotate: 115 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="flex flex-col items-center"
            >
              <Coffee className="w-10 h-10 text-[#92400e]" />
              <span className="text-xs font-extrabold text-[#ff6b6b]">SPLASH!!</span>
            </motion.div>
          </div>
        );

      case 'staff_questions':
        return (
          <div className="pop-card p-3 bg-[#e6f9f4] w-full max-w-sm flex items-center justify-center gap-2">
            <ChibiStaff variant="glasses" mood="urgent" size={76} label="Hỏi 1" />
            <ChibiStaff variant="ponytail" mood="urgent" size={76} label="Hỏi 2" />
            <ChibiStaff variant="cap" mood="urgent" size={76} label="Hỏi 3" />
          </div>
        );

      case 'report_tower':
        return (
          <div className="pop-card p-3 bg-[#fef2f2] w-full max-w-sm flex flex-col items-center">
            <div className="flex flex-col-reverse items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-44 h-5 rounded bg-white border-2 border-[#2b2d42] text-[10px] font-bold flex items-center justify-center"
                >
                  📄 QC_TASK_#{i * 2}
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'deadline_same':
        return (
          <div className="pop-card p-3 bg-[#fff8dc] w-full max-w-sm flex items-center justify-center gap-3">
            <Clock className="w-10 h-10 text-[#ff6b6b] animate-spin" style={{ animationDuration: '3s' }} />
            <div className="text-left">
              <div className="text-xs font-bold line-through text-slate-400">EXTEND +2 HOURS</div>
              <div className="text-sm font-extrabold text-[#ff6b6b]">DEADLINE: STILL TODAY!</div>
            </div>
          </div>
        );

      case 'emergency_call':
        return (
          <div className="pop-card p-3 bg-[#ffeaf0] w-full max-w-sm flex items-center justify-center gap-3">
            <div className="p-2.5 rounded-full bg-[#ff6b6b] text-white border-2 border-[#2b2d42] animate-vibrate">
              <PhoneCall className="w-7 h-7" />
            </div>
            <div className="text-left">
              <div className="text-xs font-extrabold text-[#ff6b6b]">RING RING RING!!</div>
              <div className="text-sm font-bold text-[#2b2d42]">URGENT MEETING IN 5 MIN!</div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-4">
      {/* Header Badge */}
      <div className="text-center">
        <div className="inline-block px-3 py-1 rounded-full bg-[#ffd166] border-2 border-[#2b2d42] text-xs font-extrabold mb-1">
          📋 QC DAILY MISSION • SCENE 0{sceneNumber}
        </div>
      </div>

      {/* Main Stage */}
      <AnimatePresence mode="wait">
        {!selectedChoice ? (
          <motion.div
            key="choice-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="w-full flex flex-col items-center gap-4"
          >
            {/* Boss & Prompt */}
            <div className="pop-card-lg w-full p-4 sm:p-5 bg-[#eaf4fc] flex flex-col sm:flex-row items-center gap-4">
              <ChibiBoss expression="serious" isNewEmployee size={135} className="shrink-0" />
              <div className="text-center sm:text-left">
                <p className="text-base sm:text-lg font-extrabold text-[#2b2d42] leading-snug">
                  {prompt.vi}
                </p>
                <p className="text-sm font-semibold text-[#475569] mt-1.5">
                  {prompt.kr}
                </p>
              </div>
            </div>

            {/* 4 Choice Cards */}
            <div className="text-xs sm:text-sm font-bold text-[#eb5e82] bg-[#fff0f4] px-4 py-1.5 rounded-full border border-[#ffc2d1]">
              👆 Chọn 1 phương án bên dưới để tiếp tục / 아래 항목 중 하나를 선택해 주세요!
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              {choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleSelect(choice)}
                  className="pop-btn p-4 bg-white hover:bg-[#fff8dc] text-left flex items-start gap-3 min-h-[88px]"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#e6f9f4] border-2 border-[#2b2d42] flex items-center justify-center text-xl shrink-0">
                    {choice.emoji}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-[#2ec4b6] tracking-wider">
                      OPTION {choice.id}
                    </div>
                    <div className="text-sm sm:text-base font-extrabold text-[#2b2d42] leading-tight mt-0.5">
                      {choice.label.vi}
                    </div>
                    <div className="text-xs font-semibold text-[#5c677d] mt-1">
                      {choice.label.kr}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="reaction-view"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full pop-card-lg p-5 sm:p-6 bg-white flex flex-col items-center gap-4 text-center"
          >
            <MemePopup text={selectedChoice.memeBadge} color="red" />

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full">
              <ChibiBoss
                expression={selectedChoice.bossExpression}
                isNewEmployee
                size={155}
              />
              {renderReactionVisual(selectedChoice)}
            </div>

            <div className="pop-card p-3.5 sm:p-4 bg-[#fff8dc] w-full max-w-xl">
              <p className="text-sm sm:text-base font-extrabold text-[#2b2d42]">
                {selectedChoice.reactionTitle.vi}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#5c677d] mt-0.5">
                {selectedChoice.reactionTitle.kr}
              </p>
              <div className="my-2 border-t-2 border-dashed border-[#cbd5e1]" />
              <p className="text-sm sm:text-base font-extrabold text-[#ff6b6b]">
                "{selectedChoice.reactionBody.vi}"
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#e11d48] mt-0.5">
                "{selectedChoice.reactionBody.kr}"
              </p>
            </div>

            {showClosing && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 py-2.5 rounded-2xl bg-[#2b2d42] text-white font-bold text-xs sm:text-sm"
              >
                <div>🎉 {closingBanner.vi}</div>
                <div className="text-[#ffd166] text-xs mt-0.5">{closingBanner.kr}</div>
              </motion.div>
            )}

            {/* Auto-progress bar + manual skip */}
            <div className="w-full max-w-md flex flex-col items-center gap-2">
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden border border-[#2b2d42]">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 4.5, ease: 'linear' }}
                  className="h-full bg-[#2ec4b6]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  audioManager.playClick();
                  onComplete();
                }}
                className="pop-btn px-4 py-1.5 bg-[#e6f9f4] text-xs font-extrabold inline-flex items-center gap-1.5"
              >
                <span>Tiếp tục / 계속하기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
