import { motion, type MotionValue } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import type { SlideConfig } from '../data/season2026';

interface ProgressBarsProps {
  slides: SlideConfig[];
  currentIndex: number;
  activeProgress: MotionValue<number>;
  isPaused: boolean;
  onTogglePause: () => void;
  onJumpToSlide: (index: number) => void;
}

export function ProgressBars({
  slides,
  currentIndex,
  activeProgress,
  isPaused,
  onTogglePause,
  onJumpToSlide,
}: ProgressBarsProps) {
  const currentSlide = slides[currentIndex];
  const isDarkSlide = currentSlide.theme === 'ink';

  const trackBg = isDarkSlide ? 'bg-[#EAE3D2]/25' : 'bg-[#111111]/20';
  const fillBg = isDarkSlide ? 'bg-[#D4FF00]' : 'bg-[#111111]';
  const textColor = isDarkSlide ? 'text-[#F6F2E9]' : 'text-[#111111]';
  const borderColor = isDarkSlide ? 'border-[#F6F2E9]/35' : 'border-[#111111]/35';

  const slideNum = String(currentIndex + 1).padStart(2, '0');
  const totalNum = String(slides.length).padStart(2, '0');

  return (
    <div className="relative z-30 w-full px-3.5 pt-3 pb-2 shrink-0">
      {/* Segmented progress track */}
      <div className="flex items-center gap-1.5" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={slides.length}>
        {slides.map((slide, idx) => {
          const isCompleted = idx < currentIndex;
          const isActive = idx === currentIndex;

          return (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
              onPointerDown={(e) => e.stopPropagation()}
              onPointerUp={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onJumpToSlide(idx);
              }}
              className="group relative py-1.5 flex-1 cursor-pointer focus:outline-none"
            >
              <div className={`h-[3px] w-full overflow-hidden ${trackBg}`}>
                {isCompleted ? (
                  <div className={`h-full w-full ${fillBg}`} />
                ) : isActive ? (
                  <motion.div
                    className={`h-full w-full origin-left ${fillBg}`}
                    style={{ scaleX: activeProgress }}
                  />
                ) : (
                  <div className="h-full w-0" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Top editorial metadata strip */}
      <div className={`mt-1 flex items-center justify-between font-mono text-[11px] font-semibold tracking-wider uppercase ${textColor}`}>
        <div className="flex items-center gap-2">
          <span className="tabular-nums">
            {slideNum} / {totalNum}
          </span>
          <span className="opacity-45">•</span>
          <span className="opacity-85">{currentSlide.label}</span>
        </div>

        <button
          type="button"
          aria-label={isPaused ? 'Resume story' : 'Pause story'}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onTogglePause();
          }}
          className={`flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider uppercase transition-colors cursor-pointer ${borderColor} ${
            isPaused
              ? isDarkSlide
                ? 'bg-[#D4FF00] text-[#111111] border-[#D4FF00]'
                : 'bg-[#111111] text-[#F6F2E9] border-[#111111]'
              : 'hover:opacity-80'
          }`}
        >
          {isPaused ? (
            <>
              <Play className="h-2.5 w-2.5 fill-current" />
              <span>PAUSED</span>
            </>
          ) : (
            <>
              <Pause className="h-2.5 w-2.5 fill-current" />
              <span>2026</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
