import React from 'react';
import { motion } from 'framer-motion';
import type { BossExpression } from '../data/storyData';

interface ChibiBossProps {
  expression?: BossExpression;
  isNewEmployee?: boolean;
  holdingCoffee?: boolean;
  size?: number;
  className?: string;
}

export const ChibiBoss: React.FC<ChibiBossProps> = ({
  expression = 'serious',
  isNewEmployee = false,
  holdingCoffee = false,
  size = 180,
  className = '',
}) => {
  const isPanicking = expression === 'stressed' || expression === 'shocked';
  const showSweat = expression === 'sweating' || expression === 'stressed' || expression === 'shocked';
  const showTears = expression === 'crying_laughing';

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      animate={
        isPanicking
          ? { x: [-2, 2, -2, 2, 0], y: [0, -3, 0] }
          : expression === 'happy'
          ? { y: [0, -8, 0] }
          : { y: [0, -3, 0] }
      }
      transition={{
        duration: isPanicking ? 0.35 : 2.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 210" className="w-full h-full overflow-visible drop-shadow-md">
        {/* Soft shadow */}
        <ellipse cx="100" cy="198" rx="48" ry="9" fill="#2b2d42" opacity="0.14" />

        {/* Body / Suit */}
        <g>
          {/* Jacket / Shirt */}
          <path
            d="M58 142 C58 124, 142 124, 142 142 L148 188 C148 193, 140 196, 100 196 C60 196, 52 193, 52 188 Z"
            fill={isNewEmployee ? '#93c5fd' : '#334155'}
            stroke="#2b2d42"
            strokeWidth="4"
          />
          {/* White shirt V-neck */}
          <polygon
            points="84,132 116,132 100,172"
            fill="#ffffff"
            stroke="#2b2d42"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Tie */}
          <polygon
            points="96,138 104,138 107,168 100,178 93,168"
            fill={isNewEmployee ? '#ffd166' : '#2ec4b6'}
            stroke="#2b2d42"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Name Tag */}
          <rect
            x="114"
            y="152"
            width="24"
            height="14"
            rx="3"
            fill="#fffdf7"
            stroke="#2b2d42"
            strokeWidth="2"
          />
          <text
            x="126"
            y="162"
            textAnchor="middle"
            fontSize="7"
            fontWeight="800"
            fill="#2b2d42"
          >
            {isNewEmployee ? 'NEW' : 'BOSS'}
          </text>
        </g>

        {/* Left Arm */}
        <motion.g
          animate={
            isPanicking
              ? { rotate: [-15, 20, -15] }
              : expression === 'happy'
              ? { rotate: [-25, -45, -25] }
              : { rotate: [0, 4, 0] }
          }
          transition={{ duration: isPanicking ? 0.3 : 1.8, repeat: Infinity }}
          style={{ transformOrigin: '60px 144px' }}
        >
          <path
            d="M58 142 C42 146, 36 165, 44 175 C49 180, 58 176, 60 168"
            fill={isNewEmployee ? '#93c5fd' : '#334155'}
            stroke="#2b2d42"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="47" cy="173" r="8" fill="#ffe5d9" stroke="#2b2d42" strokeWidth="3" />
        </motion.g>

        {/* Right Arm */}
        <motion.g
          animate={
            isPanicking
              ? { rotate: [15, -20, 15] }
              : expression === 'happy'
              ? { rotate: [25, 45, 25] }
              : holdingCoffee
              ? { rotate: [-8, -14, -8] }
              : { rotate: [0, -4, 0] }
          }
          transition={{ duration: isPanicking ? 0.3 : 1.8, repeat: Infinity }}
          style={{ transformOrigin: '140px 144px' }}
        >
          <path
            d="M142 142 C158 146, 164 165, 156 175 C151 180, 142 176, 140 168"
            fill={isNewEmployee ? '#93c5fd' : '#334155'}
            stroke="#2b2d42"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="153" cy="173" r="8" fill="#ffe5d9" stroke="#2b2d42" strokeWidth="3" />

          {/* Optional Coffee Cup */}
          {holdingCoffee && (
            <g transform="translate(148, 152)">
              <rect
                x="0"
                y="6"
                width="18"
                height="20"
                rx="4"
                fill="#fffdf7"
                stroke="#2b2d42"
                strokeWidth="2.5"
              />
              <rect x="2" y="10" width="14" height="6" fill="#d4a373" />
              <path
                d="M18 10 C23 10, 23 20, 18 20"
                fill="none"
                stroke="#2b2d42"
                strokeWidth="2.5"
              />
            </g>
          )}
        </motion.g>

        {/* Ears */}
        <circle cx="44" cy="88" r="10" fill="#ffe5d9" stroke="#2b2d42" strokeWidth="3.5" />
        <circle cx="156" cy="88" r="10" fill="#ffe5d9" stroke="#2b2d42" strokeWidth="3.5" />

        {/* Chibi Head */}
        <rect
          x="46"
          y="32"
          width="108"
          height="102"
          rx="48"
          fill="#ffe5d9"
          stroke="#2b2d42"
          strokeWidth="4"
        />

        {/* Hair (Cute Korean Chibi neat side-part) */}
        <path
          d="M44 76 C40 42, 68 20, 102 22 C136 22, 160 44, 156 76 C148 56, 134 48, 114 52 C104 54, 96 44, 86 52 C70 58, 56 56, 44 76 Z"
          fill="#2b2d42"
          stroke="#2b2d42"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Cute hair highlight */}
        <path
          d="M72 34 C84 29, 98 29, 108 33"
          fill="none"
          stroke="#64748b"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Cheeks */}
        <ellipse cx="66" cy="98" rx="9" ry="5" fill="#ff9ebb" opacity="0.55" />
        <ellipse cx="134" cy="98" rx="9" ry="5" fill="#ff9ebb" opacity="0.55" />

        {/* EYES & EYEBROWS BY EXPRESSION */}
        {expression === 'serious' && (
          <g>
            {/* Brows */}
            <path d="M64 72 L84 76" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M136 72 L116 76" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            {/* Eyes */}
            <circle cx="75" cy="86" r="6.5" fill="#2b2d42" className="chibi-eye" />
            <circle cx="125" cy="86" r="6.5" fill="#2b2d42" className="chibi-eye" />
            <circle cx="73" cy="84" r="2" fill="#fff" />
            <circle cx="123" cy="84" r="2" fill="#fff" />
            {/* Mouth */}
            <path d="M92 108 L108 108" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        )}

        {expression === 'shocked' && (
          <g>
            <path d="M64 66 Q75 60 84 68" fill="none" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M116 68 Q125 60 136 66" fill="none" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="75" cy="86" r="10" fill="#ffffff" stroke="#2b2d42" strokeWidth="3" />
            <circle cx="125" cy="86" r="10" fill="#ffffff" stroke="#2b2d42" strokeWidth="3" />
            <circle cx="75" cy="86" r="3" fill="#2b2d42" />
            <circle cx="125" cy="86" r="3" fill="#2b2d42" />
            <ellipse cx="100" cy="110" rx="8" ry="10" fill="#ff6b6b" stroke="#2b2d42" strokeWidth="3" />
          </g>
        )}

        {expression === 'stressed' && (
          <g>
            <path d="M62 70 L84 78" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M138 70 L116 78" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            {/* Spiral/X meme eyes */}
            <path d="M68 82 L82 92 M82 82 L68 92" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M118 82 L132 92 M132 82 L118 92" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            {/* Wavy screaming mouth */}
            <path
              d="M84 110 Q90 102 96 110 Q102 118 108 110 Q114 102 118 110"
              fill="none"
              stroke="#2b2d42"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>
        )}

        {expression === 'sweating' && (
          <g>
            <path d="M64 71 Q75 66 84 72" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            <path d="M116 72 Q125 66 136 71" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            <circle cx="75" cy="86" r="7" fill="#2b2d42" className="chibi-eye" />
            <circle cx="125" cy="86" r="7" fill="#2b2d42" className="chibi-eye" />
            <circle cx="73" cy="84" r="2.2" fill="#fff" />
            <circle cx="123" cy="84" r="2.2" fill="#fff" />
            {/* Nervous crooked smile */}
            <path
              d="M88 108 Q95 113 100 108 Q106 103 112 109"
              fill="none"
              stroke="#2b2d42"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}

        {expression === 'helpless' && (
          <g>
            <path d="M64 74 L84 74" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            <path d="M116 74 L136 74" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            {/* Blank dot eyes */}
            <circle cx="75" cy="87" r="3.5" fill="#2b2d42" />
            <circle cx="125" cy="87" r="3.5" fill="#2b2d42" />
            <path d="M90 110 Q100 104 110 110" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {expression === 'crying_laughing' && (
          <g>
            <path d="M65 86 Q75 78 85 86" fill="none" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M115 86 Q125 78 135 86" fill="none" stroke="#2b2d42" strokeWidth="3.5" strokeLinecap="round" />
            <path
              d="M86 104 Q100 118 114 104 Z"
              fill="#ff6b6b"
              stroke="#2b2d42"
              strokeWidth="2.8"
            />
          </g>
        )}

        {expression === 'caring' && (
          <g>
            <path d="M65 73 Q75 69 84 73" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            <path d="M116 73 Q125 69 135 73" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            <circle cx="75" cy="86" r="6.5" fill="#2b2d42" className="chibi-eye" />
            <circle cx="125" cy="86" r="6.5" fill="#2b2d42" className="chibi-eye" />
            <circle cx="73" cy="84" r="2.2" fill="#fff" />
            <circle cx="123" cy="84" r="2.2" fill="#fff" />
            <path d="M90 106 Q100 114 110 106" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {expression === 'happy' && (
          <g>
            <path d="M65 86 Q75 74 85 86" fill="none" stroke="#2b2d42" strokeWidth="4" strokeLinecap="round" />
            <path d="M115 86 Q125 74 135 86" fill="none" stroke="#2b2d42" strokeWidth="4" strokeLinecap="round" />
            <path
              d="M85 103 Q100 120 115 103 Z"
              fill="#ff6b6b"
              stroke="#2b2d42"
              strokeWidth="3"
            />
            {/* Sparkles */}
            <path d="M32 48 L36 38 L40 48 L50 52 L40 56 L36 66 L32 56 L22 52 Z" fill="#ffd166" />
            <path d="M164 42 L167 34 L170 42 L178 45 L170 48 L167 56 L164 48 L156 45 Z" fill="#ffd166" />
          </g>
        )}

        {/* Sweat Drop */}
        {showSweat && (
          <path
            d="M142 54 C142 54, 150 66, 142 72 C134 72, 136 60, 142 54 Z"
            fill="#4ea8de"
            stroke="#2b2d42"
            strokeWidth="2"
            className="animate-sweat"
          />
        )}

        {/* Meme Tears */}
        {showTears && (
          <g>
            <path d="M62 90 Q54 102 58 112" fill="none" stroke="#4ea8de" strokeWidth="5" strokeLinecap="round" />
            <path d="M138 90 Q146 102 142 112" fill="none" stroke="#4ea8de" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </motion.div>
  );
};
