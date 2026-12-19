import React from 'react';
import { motion } from 'framer-motion';

interface MemePopupProps {
  text: string;
  color?: 'red' | 'orange' | 'mint' | 'yellow';
}

const COLOR_MAP = {
  red: 'bg-[#ff6b6b] text-white',
  orange: 'bg-[#ff9f1c] text-[#2b2d42]',
  mint: 'bg-[#2ec4b6] text-white',
  yellow: 'bg-[#ffd166] text-[#2b2d42]',
};

export const MemePopup: React.FC<MemePopupProps> = ({ text, color = 'red' }) => {
  return (
    <motion.div
      initial={{ scale: 2.2, rotate: -14, opacity: 0 }}
      animate={{ scale: 1, rotate: -4, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={`inline-block px-4 py-1.5 rounded-xl border-3 border-[#2b2d42] shadow-[4px_4px_0px_#2b2d42] font-display font-extrabold text-sm sm:text-lg tracking-wide uppercase ${COLOR_MAP[color]}`}
    >
      {text}
    </motion.div>
  );
};
