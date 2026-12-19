import React from 'react';
import { motion } from 'framer-motion';

export type StaffVariant = 'glasses' | 'ponytail' | 'cap' | 'party';
export type StaffMood = 'normal' | 'urgent' | 'shy' | 'cheer';

interface ChibiStaffProps {
  variant?: StaffVariant;
  mood?: StaffMood;
  size?: number;
  label?: string;
  className?: string;
}

const VARIANT_COLORS: Record<StaffVariant, { shirt: string; hair: string; accent: string }> = {
  glasses: { shirt: '#a7f3d0', hair: '#4a3b32', accent: '#2ec4b6' },
  ponytail: { shirt: '#fbcfe8', hair: '#3b2f2f', accent: '#ff6b6b' },
  cap: { shirt: '#bae6fd', hair: '#1e293b', accent: '#ff9f1c' },
  party: { shirt: '#fde68a', hair: '#5c4033', accent: '#a855f7' },
};

export const ChibiStaff: React.FC<ChibiStaffProps> = ({
  variant = 'glasses',
  mood = 'normal',
  size = 120,
  label,
  className = '',
}) => {
  const colors = VARIANT_COLORS[variant];

  return (
    <motion.div
      className={`relative inline-flex flex-col items-center select-none ${className}`}
      animate={
        mood === 'urgent'
          ? { y: [0, -6, 0], x: [-2, 2, -2, 0] }
          : mood === 'cheer'
          ? { y: [0, -8, 0] }
          : { y: [0, -2, 0] }
      }
      transition={{ duration: mood === 'urgent' ? 0.5 : 2, repeat: Infinity }}
      style={{ width: size }}
    >
      <svg viewBox="0 0 160 175" className="w-full h-auto drop-shadow-sm">
        <ellipse cx="80" cy="166" rx="34" ry="7" fill="#2b2d42" opacity="0.12" />

        {/* Ponytail behind head */}
        {variant === 'ponytail' && (
          <path
            d="M114 48 C136 44, 140 76, 124 94 C118 82, 114 66, 110 56 Z"
            fill={colors.hair}
            stroke="#2b2d42"
            strokeWidth="3"
          />
        )}

        {/* Body */}
        <path
          d="M48 118 C48 104, 112 104, 112 118 L116 156 C116 160, 106 162, 80 162 C54 162, 44 160, 44 156 Z"
          fill={colors.shirt}
          stroke="#2b2d42"
          strokeWidth="3.5"
        />
        {/* QC Badge */}
        <rect x="86" y="128" width="20" height="11" rx="3" fill="#fff" stroke="#2b2d42" strokeWidth="2" />
        <text x="96" y="136.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#2b2d42">
          QC
        </text>

        {/* Arms */}
        <path
          d="M48 120 C34 126, 32 142, 42 146"
          fill="none"
          stroke="#2b2d42"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d={mood === 'cheer' ? 'M112 120 C128 106, 134 94, 128 84' : 'M112 120 C126 126, 128 142, 118 146'}
          fill="none"
          stroke="#2b2d42"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Head */}
        <rect
          x="38"
          y="30"
          width="84"
          height="80"
          rx="38"
          fill="#ffe5d9"
          stroke="#2b2d42"
          strokeWidth="3.5"
        />

        {/* Hair */}
        <path
          d="M36 66 C34 36, 56 20, 80 20 C104 20, 126 36, 124 66 C114 50, 98 44, 80 48 C62 44, 46 50, 36 66 Z"
          fill={colors.hair}
          stroke="#2b2d42"
          strokeWidth="3"
        />

        {/* Cap or Party Hat */}
        {variant === 'cap' && (
          <g>
            <path d="M40 44 C46 22, 114 22, 120 44 Z" fill={colors.accent} stroke="#2b2d42" strokeWidth="3" />
            <path d="M98 42 L132 45 L104 49 Z" fill={colors.accent} stroke="#2b2d42" strokeWidth="2.5" />
          </g>
        )}
        {variant === 'party' && (
          <g>
            <polygon points="80,2 62,34 98,34" fill="#ff6b6b" stroke="#2b2d42" strokeWidth="3" />
            <circle cx="80" cy="4" r="5" fill="#ffd166" stroke="#2b2d42" strokeWidth="2" />
          </g>
        )}

        {/* Cheeks */}
        <ellipse cx="54" cy="82" rx="7" ry="4" fill="#ff9ebb" opacity="0.55" />
        <ellipse cx="106" cy="82" rx="7" ry="4" fill="#ff9ebb" opacity="0.55" />

        {/* Eyes */}
        {mood === 'cheer' ? (
          <g>
            <path d="M55 72 Q62 64 69 72" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            <path d="M91 72 Q98 64 105 72" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <circle cx="62" cy="72" r="5" fill="#2b2d42" className="chibi-eye" />
            <circle cx="98" cy="72" r="5" fill="#2b2d42" className="chibi-eye" />
            <circle cx="60.5" cy="70.5" r="1.6" fill="#fff" />
            <circle cx="96.5" cy="70.5" r="1.6" fill="#fff" />
          </g>
        )}

        {/* Glasses */}
        {variant === 'glasses' && (
          <g fill="none" stroke="#2b2d42" strokeWidth="2.5">
            <rect x="51" y="63" width="22" height="17" rx="5" />
            <rect x="87" y="63" width="22" height="17" rx="5" />
            <line x1="73" y1="71" x2="87" y2="71" />
          </g>
        )}

        {/* Mouth */}
        {mood === 'urgent' ? (
          <ellipse cx="80" cy="91" rx="5.5" ry="6.5" fill="#ff6b6b" stroke="#2b2d42" strokeWidth="2.5" />
        ) : mood === 'shy' ? (
          <path d="M74 91 Q80 87 86 91" fill="none" stroke="#2b2d42" strokeWidth="2.5" strokeLinecap="round" />
        ) : (
          <path d="M72 89 Q80 97 88 89" fill="none" stroke="#2b2d42" strokeWidth="2.8" strokeLinecap="round" />
        )}
      </svg>
      {label && (
        <span className="mt-0.5 px-2 py-0.5 text-[11px] font-bold bg-white border-2 border-[#2b2d42] rounded-full shadow-sm">
          {label}
        </span>
      )}
    </motion.div>
  );
};
