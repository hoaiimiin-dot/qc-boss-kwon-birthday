import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet, ArrowRight } from 'lucide-react';
import { SCENE_05_DATA } from '../../data/storyData';
import { ChibiBoss } from '../ChibiBoss';
import { ChibiStaff } from '../ChibiStaff';
import { SubtitleBox } from '../SubtitleBox';
import { MemePopup } from '../MemePopup';
import { audioManager } from '../../audio/AudioManager';

interface Scene05Props {
  onNext: () => void;
  onTriggerShake: () => void;
}

const EXCEL_CELLS = ['#VALUE!', '#REF!', '#N/A', 'ERR!', '#DIV/0!', '#VALUE!', '#N/A', '#REF!', 'NULL!'];

export const Scene05Excel: React.FC<Scene05Props> = ({ onNext, onTriggerShake }) => {
  const [errorCount, setErrorCount] = useState(3);

  useEffect(() => {
    audioManager.playBGM('panic');
    audioManager.playExcelError();

    const t1 = window.setTimeout(() => {
      setErrorCount(6);
      audioManager.playExcelError();
      onTriggerShake();
    }, 1100);

    const t2 = window.setTimeout(() => {
      setErrorCount(9);
      audioManager.playMemeWrong();
    }, 2200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onTriggerShake]);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="pop-card-lg w-full p-4 sm:p-6 bg-gradient-to-b from-[#ecfdf5] to-[#fffdf7] flex flex-col items-center gap-4">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16a34a] text-white border-2 border-[#2b2d42] text-xs font-extrabold mb-1">
            <FileSpreadsheet className="w-4 h-4" />
            <span>MICROSOFT EXCEL BOSS</span>
          </div>
          <h2 className="text-base sm:text-xl font-extrabold text-[#2b2d42]">
            {SCENE_05_DATA.title.vi}
          </h2>
          <p className="text-xs sm:text-sm font-bold text-[#5c677d]">
            {SCENE_05_DATA.title.kr}
          </p>
        </div>

        {/* Giant Broken Excel Sheet */}
        <div className="pop-card w-full max-w-xl p-3 bg-white font-mono-code">
          <div className="flex items-center justify-between text-xs font-bold text-[#16a34a] border-b-2 border-slate-200 pb-2 mb-2">
            <span>📊 QC_Master_Data_v999_FINAL.xlsx</span>
            <span className="text-[#ff6b6b] animate-pulse">CHART MISSING!</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {EXCEL_CELLS.slice(0, errorCount).map((err, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-2 rounded-lg bg-[#fee2e2] border-2 border-[#ef4444] text-[#b91c1c] font-extrabold text-xs sm:text-sm text-center"
              >
                {err}
              </motion.div>
            ))}
          </div>
        </div>

        <MemePopup text={SCENE_05_DATA.badge} color="orange" />

        {/* Characters */}
        <div className="flex items-end justify-center gap-4">
          <ChibiBoss expression="stressed" isNewEmployee size={150} />
          <ChibiStaff variant="cap" mood="normal" size={100} label="QC Staff" />
        </div>

        <div className="w-full max-w-xl space-y-2">
          <SubtitleBox
            speaker={{ vi: 'Nhân viên QC', kr: 'QC 직원' }}
            text={SCENE_05_DATA.staffLine}
            variant="staff"
          />
          <SubtitleBox
            speaker={{ vi: 'Sếp Kwon', kr: '권 사원' }}
            text={SCENE_05_DATA.bossLine}
            variant="boss"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            audioManager.playClick();
            onNext();
          }}
          className="pop-btn px-6 py-3 bg-[#2ec4b6] text-white font-display font-extrabold text-sm sm:text-base flex items-center gap-2"
        >
          <span>Bước vào phòng họp! / 회의실로 이동!</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
