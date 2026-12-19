import React from 'react';
import { motion } from 'framer-motion';
import type { BilingualText } from '../data/storyData';

interface SubtitleBoxProps {
  speaker: BilingualText;
  text: BilingualText;
  variant?: 'boss' | 'staff' | 'system' | 'warm';
  className?: string;
}

const VARIANT_STYLES = {
  boss: { bg: 'bg-[#eaf4fc]', badge: 'bg-[#4ea8de] text-white' },
  staff: { bg: 'bg-[#e6f9f4]', badge: 'bg-[#2ec4b6] text-white' },
  system: { bg: 'bg-[#fff8dc]', badge: 'bg-[#ff6b6b] text-white' },
  warm: { bg: 'bg-[#ffeaf0]', badge: 'bg-[#ff8fa3] text-[#2b2d42]' },
};

export const SubtitleBox: React.FC<SubtitleBoxProps> = ({
  speaker,
  text,
  variant = 'system',
  className = '',
}) => {
  const style = VARIANT_STYLES[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`pop-card p-3.5 sm:p-4 ${style.bg} ${className}`}
    >
      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border-2 border-[#2b2d42] text-xs font-extrabold mb-2 shadow-sm bg-white">
        <span className={`px-1.5 py-0.2 rounded-md text-[11px] ${style.badge}`}>
          {speaker.vi}
        </span>
        <span className="text-[#5c677d] text-[11px]">| {speaker.kr}</span>
      </div>
      <p className="text-sm sm:text-base font-bold text-[#2b2d42] leading-snug">
        {text.vi}
      </p>
      <p className="text-xs sm:text-sm font-semibold text-[#475569] mt-1 leading-snug">
        {text.kr}
      </p>
    </motion.div>
  );
};
