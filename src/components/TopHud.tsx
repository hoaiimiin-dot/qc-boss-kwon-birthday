import React from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { SCENE_META } from '../data/storyData';

interface TopHudProps {
  currentScene: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onReplay: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  currentScene,
  isMuted,
  onToggleMute,
  onReplay,
}) => {
  const meta = SCENE_META.find((s) => s.id === currentScene) ?? SCENE_META[0];
  const progressPercent = Math.round((currentScene / 9) * 100);

  return (
    <header className="w-full max-w-4xl mx-auto px-3 pt-3 pb-1">
      <div className="pop-card px-3.5 py-2.5 sm:px-5 sm:py-3 flex flex-wrap items-center justify-between gap-2 bg-white/95">
        {/* Left: Level & Scene Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="px-2.5 py-1 rounded-xl bg-[#ffd166] border-2 border-[#2b2d42] font-mono-code text-xs sm:text-sm font-bold whitespace-nowrap">
            LV.0{currentScene}/09
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-extrabold text-[#2b2d42] truncate">
              {meta.title.vi}
            </div>
            <div className="text-[11px] sm:text-xs font-semibold text-[#5c677d] truncate">
              {meta.title.kr}
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2">
          {currentScene > 1 && (
            <button
              type="button"
              onClick={onReplay}
              title="Chơi lại từ đầu / 다시 하기"
              className="pop-btn px-2.5 py-1.5 bg-[#fff8dc] text-xs font-bold flex items-center gap-1 text-[#2b2d42]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">REPLAY</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMute}
            className={`pop-btn px-3 py-1.5 text-xs font-extrabold flex items-center gap-1.5 ${
              isMuted ? 'bg-[#ffeaf0] text-[#ff6b6b]' : 'bg-[#e6f9f4] text-[#0f766e]'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isMuted ? 'SOUND OFF' : 'SOUND ON'}</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full mt-1">
          <div className="flex items-center justify-between text-[10px] font-bold text-[#5c677d] mb-1">
            <span>BOSS SURVIVAL LEVEL: 0{currentScene}</span>
            <span>OPTRONTEC VINA • QC DEPT</span>
          </div>
          <div className="w-full h-2.5 bg-[#f1f5f9] rounded-full border-2 border-[#2b2d42] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#2ec4b6] via-[#ffd166] to-[#ff6b6b] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
