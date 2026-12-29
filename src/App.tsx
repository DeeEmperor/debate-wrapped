import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { ProgressBars } from './components/ProgressBars';
import { Slide01Cover } from './components/slides/Slide01Cover';
import { Slide02Numbers } from './components/slides/Slide02Numbers';
import { Slide03WhipEra } from './components/slides/Slide03WhipEra';
import { Slide04Birthday } from './components/slides/Slide04Birthday';
import { Slide05CircuitRun } from './components/slides/Slide05CircuitRun';
import { Slide06FinalBoss } from './components/slides/Slide06FinalBoss';
import { Slide07Partners } from './components/slides/Slide07Partners';
import { Slide08Mentors } from './components/slides/Slide08Mentors';
import { Slide09RealOnes } from './components/slides/Slide09RealOnes';
import { Slide10Receipt } from './components/slides/Slide10Receipt';
import { PRELOAD_IMAGES, SLIDES } from './data/season2026';

const THEME_BG: Record<(typeof SLIDES)[number]['theme'], string> = {
  vermilion: 'bg-[#FF4522]',
  cream: 'bg-[#F6F2E9]',
  ink: 'bg-[#111111]',
  lime: 'bg-[#D4FF00]',
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '8%' : '-8%',
    opacity: 0,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-6%' : '6%',
    opacity: 0,
  }),
};

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [replayCount, setReplayCount] = useState(0);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [isHoldPaused, setIsHoldPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const activeProgress = useMotionValue(0);
  const elapsedRef = useRef(0);
  const pointerDownInfoRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const isPointerHoldingRef = useRef(false);

  const isPaused = isManualPaused || isHoldPaused;
  const currentSlide = SLIDES[currentIndex];

  // Preload all 5 editorial photos on initial mount for zero-flash transitions
  useEffect(() => {
    const preloaded: HTMLImageElement[] = PRELOAD_IMAGES.map((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      return img;
    });

    return () => {
      preloaded.length = 0;
    };
  }, []);

  const goToSlide = useCallback(
    (targetIndex: number, forcedDirection?: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, targetIndex));
      setDirection(forcedDirection ?? (clamped >= currentIndex ? 1 : -1));
      setCurrentIndex(clamped);
      elapsedRef.current = 0;
      activeProgress.set(0);
    },
    [currentIndex, activeProgress]
  );

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev >= SLIDES.length - 1) return prev;
      setDirection(1);
      elapsedRef.current = 0;
      activeProgress.set(0);
      return prev + 1;
    });
  }, [activeProgress]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => {
      setDirection(-1);
      elapsedRef.current = 0;
      activeProgress.set(0);
      if (prev <= 0) {
        setReplayCount((c) => c + 1);
        return 0;
      }
      return prev - 1;
    });
  }, [activeProgress]);

  const handleReplay = useCallback(() => {
    setDirection(-1);
    setCurrentIndex(0);
    setIsManualPaused(false);
    setIsHoldPaused(false);
    elapsedRef.current = 0;
    activeProgress.set(0);
    setReplayCount((c) => c + 1);
  }, [activeProgress]);

  // Smooth requestAnimationFrame story timer (pauses cleanly on hold or Space)
  useEffect(() => {
    const duration = SLIDES[currentIndex].durationMs;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;

      if (!isManualPaused && !isHoldPaused && !isPointerHoldingRef.current) {
        elapsedRef.current = Math.min(duration, elapsedRef.current + delta);
        const progress = elapsedRef.current / duration;
        activeProgress.set(progress);

        if (elapsedRef.current >= duration) {
          if (currentIndex < SLIDES.length - 1) {
            setDirection(1);
            elapsedRef.current = 0;
            activeProgress.set(0);
            setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
            return;
          }
          // Stay cleanly at 100% on the final shareable receipt slide
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [currentIndex, replayCount, isManualPaused, isHoldPaused, activeProgress]);

  // Keyboard navigation for desktop: ArrowLeft, ArrowRight, Space
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        setIsManualPaused((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]);

  const clearHoldTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  // Pointer press-and-hold + Left 30% / Right 70% tap navigation
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    pointerDownInfoRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
    };
    isPointerHoldingRef.current = true;

    clearHoldTimer();
    holdTimerRef.current = window.setTimeout(() => {
      setIsHoldPaused(true);
    }, 160);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerDownInfoRef.current;
    pointerDownInfoRef.current = null;
    isPointerHoldingRef.current = false;
    clearHoldTimer();
    setIsHoldPaused(false);

    if (!start || !stageRef.current) return;

    const elapsedPress = performance.now() - start.time;
    const movedDistance = Math.hypot(e.clientX - start.x, e.clientY - start.y);

    // Quick tap (< 220ms and minimal movement) triggers 30% left / 70% right navigation
    if (elapsedPress < 220 && movedDistance < 18) {
      const rect = stageRef.current.getBoundingClientRect();
      const relativeX = (e.clientX - rect.left) / rect.width;

      if (relativeX < 0.3) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  const handlePointerCancelOrLeave = () => {
    pointerDownInfoRef.current = null;
    isPointerHoldingRef.current = false;
    clearHoldTimer();
    setIsHoldPaused(false);
  };

  const renderSlide = () => {
    switch (currentSlide.id) {
      case 'cover':
        return <Slide01Cover isPaused={isPaused} />;
      case 'numbers':
        return <Slide02Numbers />;
      case 'whip':
        return <Slide03WhipEra isPaused={isPaused} />;
      case 'birthday':
        return <Slide04Birthday isPaused={isPaused} />;
      case 'run':
        return <Slide05CircuitRun />;
      case 'paudc':
        return <Slide06FinalBoss />;
      case 'partners':
        return <Slide07Partners />;
      case 'shoutouts-mentors':
        return <Slide08Mentors />;
      case 'shoutouts-real-ones':
        return <Slide09RealOnes />;
      case 'receipt':
        return <Slide10Receipt onReplay={handleReplay} />;
      default:
        return null;
    }
  };

  return (
    <main className="relative flex h-[100dvh] w-full items-center justify-center bg-[#111111] overflow-hidden sm:px-4">
      {/* Subtle desktop editorial framing markers */}
      <div className="pointer-events-none hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col gap-2 font-mono text-[10px] font-bold tracking-[0.2em] text-[#EAE3D2]/40 uppercase">
        <span>DAVE // 2026</span>
        <span className="h-px w-8 bg-[#EAE3D2]/30" />
        <span>DEBATE WRAPPED</span>
      </div>

      <div className="pointer-events-none hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col items-end gap-2 font-mono text-[10px] font-bold tracking-[0.16em] text-[#EAE3D2]/40 uppercase">
        <span>← / → NAVIGATE</span>
        <span>SPACE TO PAUSE</span>
        <span>HOLD TO FREEZE</span>
      </div>

      {/* Centered mobile-first story container (full-bleed on mobile, max-w-md framed on desktop) */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancelOrLeave}
        onPointerLeave={handlePointerCancelOrLeave}
        onContextMenu={(e) => e.preventDefault()}
        className={`story-stage relative flex h-[100dvh] w-full max-w-md flex-col overflow-hidden sm:h-[min(100dvh,900px)] sm:border-x-2 sm:border-[#EAE3D2]/30 md:h-[min(94dvh,880px)] md:border-2 md:border-[#EAE3D2]/35 transition-colors duration-200 ${THEME_BG[currentSlide.theme]}`}
      >
        {/* Subtle SVG noise / paper grain overlay across story surface */}
        <div
          aria-hidden="true"
          className="zine-grain pointer-events-none absolute inset-0 z-40 opacity-[0.075] mix-blend-multiply"
        />

        {/* Top segmented progress bars & metadata */}
        <ProgressBars
          slides={SLIDES}
          currentIndex={currentIndex}
          activeProgress={activeProgress}
          isPaused={isPaused}
          onTogglePause={() => setIsManualPaused((prev) => !prev)}
          onJumpToSlide={(idx) => goToSlide(idx)}
        />

        {/* Active slide stage */}
        <div className="relative flex-1 min-h-0 w-full overflow-hidden">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.section
              key={`${currentSlide.id}-${replayCount}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              {renderSlide()}
            </motion.section>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
