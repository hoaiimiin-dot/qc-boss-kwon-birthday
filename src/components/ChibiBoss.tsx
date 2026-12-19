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
        <defs>
          {/* Cream-white micro-dot shirt pattern inspired by Boss Kwon's meme photo */}
          <pattern id="kwonShirtDots" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#fdfbf7" />
            <circle cx="3" cy="3" r="0.9" fill="#cbd5e1" />
            <circle cx="7" cy="7" r="0.9" fill="#cbd5e1" />
          </pattern>
        </defs>

        {/* Soft shadow */}
        <ellipse cx="100" cy="198" rx="48" ry="9" fill="#2b2d42" opacity="0.14" />

        {/* Body / Cream-white patterned dress shirt */}
        <g>
          <path
            d="M58 142 C58 124, 142 124, 142 142 L148 188 C148 193, 140 196, 100 196 C60 196, 52 193, 52 188 Z"
            fill="url(#kwonShirtDots)"
            stroke="#2b2d42"
            strokeWidth="4"
          />
          {/* Shirt Collar */}
          <polygon
            points="84,132 100,148 92,152 78,136"
            fill="#ffffff"
            stroke="#2b2d42"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="116,132 100,148 108,152 122,136"
            fill="#ffffff"
            stroke="#2b2d42"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Center shirt placket */}
          <line x1="100" y1="148" x2="100" y2="195" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="100" cy="158" r="1.8" fill="#64748b" />
          <circle cx="100" cy="172" r="1.8" fill="#64748b" />
          <circle cx="100" cy="186" r="1.8" fill="#64748b" />

          {/* Name / Role Badge */}
          <rect
            x="113"
            y="152"
            width="27"
            height="14"
            rx="4"
            fill={isNewEmployee ? '#ffd166' : '#2ec4b6'}
            stroke="#2b2d42"
            strokeWidth="2"
          />
          <text
            x="126.5"
            y="162"
            textAnchor="middle"
            fontSize="7"
            fontWeight="800"
            fill="#2b2d42"
          >
            {isNewEmployee ? 'NEW' : 'BOSS'}
          </text>
        </g>

        {/* Left Arm (rolled sleeve + silver watch) */}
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
            fill="url(#kwonShirtDots)"
            stroke="#2b2d42"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Silver Watch */}
          <rect
            x="40"
            y="161"
            width="12"
            height="6"
            rx="2"
            fill="#cbd5e1"
            stroke="#2b2d42"
            strokeWidth="2"
            transform="rotate(-20 46 164)"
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
            fill="url(#kwonShirtDots)"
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

        {/* Hair (Short swept-up Korean style matching the meme photo) */}
        <path
          d="M46 72 C42 44, 60 22, 98 20 C134 18, 158 40, 154 72 C146 54, 134 40, 108 38 C86 36, 70 42, 58 50 C52 56, 48 64, 46 72 Z"
          fill="#2b2d42"
          stroke="#2b2d42"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Subtle hair strands */}
        <path
          d="M78 27 C88 23, 102 23, 114 27"
          fill="none"
          stroke="#64748b"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Cute Rosy Cheeks with Meme Blush Lines (///) */}
        <ellipse cx="64" cy="100" rx="11" ry="6.5" fill="#ff758f" opacity="0.55" />
        <ellipse cx="136" cy="100" rx="11" ry="6.5" fill="#ff758f" opacity="0.55" />
        <path d="M58 102 L60 97 M63 102 L65 97 M68 102 L70 97" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
        <path d="M131 102 L133 97 M136 102 L138 97 M141 102 L143 97" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />

        {/* EYES & EYEBROWS BY EXPRESSION */}
        {expression === 'serious' && (
          <g>
            <path d="M64 72 L84 75" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M136 72 L116 75" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="75" cy="86" r="6" fill="#2b2d42" className="chibi-eye" />
            <circle cx="125" cy="86" r="6" fill="#2b2d42" className="chibi-eye" />
            <circle cx="73" cy="84" r="2" fill="#fff" />
            <circle cx="123" cy="84" r="2" fill="#fff" />
            <path d="M92 110 L108 110" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {expression === 'shocked' && (
          <g>
            <path d="M64 66 Q75 60 84 68" fill="none" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M116 68 Q125 60 136 66" fill="none" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="75" cy="86" r="9" fill="#ffffff" stroke="#2b2d42" strokeWidth="2.8" />
            <circle cx="125" cy="86" r="9" fill="#ffffff" stroke="#2b2d42" strokeWidth="2.8" />
            <circle cx="75" cy="86" r="3" fill="#2b2d42" />
            <circle cx="125" cy="86" r="3" fill="#2b2d42" />
            <ellipse cx="100" cy="112" rx="7.5" ry="9" fill="#ff6b6b" stroke="#2b2d42" strokeWidth="2.8" />
          </g>
        )}

        {expression === 'stressed' && (
          <g>
            <path d="M62 70 L84 77" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M138 70 L116 77" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M69 82 L81 91 M81 82 L69 91" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M119 82 L131 91 M131 82 L119 91" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <path
              d="M84 111 Q90 103 96 111 Q102 119 108 111 Q114 103 118 111"
              fill="none"
              stroke="#2b2d42"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}

        {expression === 'sweating' && (
          <g>
            <path d="M64 71 Q75 66 84 72" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            <path d="M116 72 Q125 66 136 71" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
            <circle cx="75" cy="86" r="6.5" fill="#2b2d42" className="chibi-eye" />
            <circle cx="125" cy="86" r="6.5" fill="#2b2d42" className="chibi-eye" />
            <circle cx="73" cy="84" r="2" fill="#fff" />
            <circle cx="123" cy="84" r="2" fill="#fff" />
            <path
              d="M88 110 Q95 115 100 110 Q106 105 112 111"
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
            <circle cx="75" cy="87" r="3.5" fill="#2b2d42" />
            <circle cx="125" cy="87" r="3.5" fill="#2b2d42" />
            <path d="M90 111 Q100 106 110 111" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {expression === 'crying_laughing' && (
          <g>
            <path d="M65 86 Q75 78 85 86" fill="none" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M115 86 Q125 78 135 86" fill="none" stroke="#2b2d42" strokeWidth="3.2" strokeLinecap="round" />
            <path
              d="M86 106 Q100 119 114 106 Z"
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
            <circle cx="75" cy="86" r="6" fill="#2b2d42" className="chibi-eye" />
            <circle cx="125" cy="86" r="6" fill="#2b2d42" className="chibi-eye" />
            <circle cx="73" cy="84" r="2" fill="#fff" />
            <circle cx="123" cy="84" r="2" fill="#fff" />
            <path d="M90 108 Q100 115 110 108" fill="none" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {expression === 'happy' && (
          <g>
            <path d="M65 86 Q75 75 85 86" fill="none" stroke="#2b2d42" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M115 86 Q125 75 135 86" fill="none" stroke="#2b2d42" strokeWidth="3.8" strokeLinecap="round" />
            <path
              d="M85 105 Q100 121 115 105 Z"
              fill="#ff6b6b"
              stroke="#2b2d42"
              strokeWidth="3"
            />
            <path d="M32 48 L36 38 L40 48 L50 52 L40 56 L36 66 L32 56 L22 52 Z" fill="#ffd166" />
            <path d="M164 42 L167 34 L170 42 L178 45 L170 48 L167 56 L164 48 L156 45 Z" fill="#ffd166" />
          </g>
        )}

        {/* Signature Round Black-Rimmed Glasses (matching Boss Kwon's meme photo) */}
        <g fill="none" stroke="#1e293b" strokeWidth="3.5">
          <circle cx="75" cy="86" r="15.5" fill="#ffffff" fillOpacity="0.12" />
          <circle cx="125" cy="86" r="15.5" fill="#ffffff" fillOpacity="0.12" />
          <path d="M90.5 85 Q100 81 109.5 85" strokeLinecap="round" />
          <line x1="47" y1="81" x2="59.5" y2="85" strokeLinecap="round" />
          <line x1="153" y1="81" x2="140.5" y2="85" strokeLinecap="round" />
        </g>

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
            <path d="M62 94 Q54 106 58 116" fill="none" stroke="#4ea8de" strokeWidth="5" strokeLinecap="round" />
            <path d="M138 94 Q146 106 142 116" fill="none" stroke="#4ea8de" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </motion.div>
  );
};
