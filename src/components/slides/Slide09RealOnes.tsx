import { motion } from 'framer-motion';
import { Gavel, Home } from 'lucide-react';
import { getShoutoutsByGroup, SEASON_2026 } from '../../data/season2026';
import { ZinePhoto } from '../ZinePhoto';

const realOnes = getShoutoutsByGroup('real-ones');

const CARD_BG = {
  lime: 'bg-[#D4FF00]',
  sand: 'bg-[#EAE3D2]',
  cream: 'bg-[#F6F2E9]',
  vermilion: 'bg-[#FF4522]',
} as const;

export function Slide09RealOnes() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#F6F2E9] px-4 sm:px-5 pt-1.5 pb-4 text-[#111111] overflow-hidden">
      {/* Header paired with compact trio-wall ZinePhoto accent */}
      <div className="shrink-0 flex items-center justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="inline-block border-[1.5px] border-[#111111] bg-[#D4FF00] px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#111111] uppercase"
          >
            SPECIAL SHOUTOUTS // PT. 2
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="mt-1.5 font-display text-[clamp(1.65rem,7.6vw,2.2rem)] font-extrabold leading-[0.92] tracking-[-0.035em] text-[#111111] uppercase"
          >
            THE REAL ONES
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 20, delay: 0.1 }}
          className="shrink-0 pr-0.5"
        >
          <ZinePhoto
            src="/images/trio-wall.jpg"
            alt="Dave with friends at PAUDC"
            tilt="right"
            className="h-[58px] w-[76px] sm:h-[64px] sm:w-[86px]"
            imgClassName="object-[50%_58%]"
            shadowClassName="shadow-[3px_3px_0px_#111111]"
          />
        </motion.div>
      </div>

      {/* Scroll-safe container for 2-column sticker grid + Judges box + UILDC banner */}
      <div
        onWheel={(e) => e.stopPropagation()}
        onScroll={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        className="my-auto flex min-h-0 flex-col gap-2 overflow-y-auto py-1.5 pr-0.5 touch-pan-y"
      >
        {/* Compact 2-column zine grid of sticker-style cards */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          {realOnes.map((person, idx) => {
            const bgClass = CARD_BG[person.accent ?? 'cream'];
            const tilt = idx % 3 === 0 ? -0.5 : idx % 3 === 1 ? 0.5 : -0.25;

            return (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: tilt }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: 0.08 + idx * 0.05,
                }}
                className={`flex flex-col justify-between border-[1.5px] border-[#111111] px-2.5 py-1.5 shadow-[2.5px_2.5px_0px_#111111] ${bgClass}`}
              >
                <h3 className="font-display text-[13px] sm:text-[14px] font-extrabold leading-tight tracking-[-0.015em] text-[#111111]">
                  {person.names}
                </h3>
                <p className="mt-0.5 text-[10.5px] sm:text-[11px] font-medium leading-[1.28] text-[#111111]/90">
                  {person.copy}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Full-width Judges feature box */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 20,
            delay: 0.38,
          }}
          className="border-2 border-[#111111] bg-[#111111] px-3 py-2.5 text-[#D4FF00] shadow-[4px_4px_0px_#FF4522]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-block border border-[#111111] bg-[#FF4522] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-[#F6F2E9] uppercase">
              {SEASON_2026.judgesShoutout.badge}
            </span>
            <Gavel className="h-3.5 w-3.5 stroke-[2.4] text-[#D4FF00]" />
          </div>

          <p className="mt-1.5 text-[11.5px] sm:text-[12px] font-semibold leading-[1.36] text-[#D4FF00]">
            {SEASON_2026.judgesShoutout.copy}
          </p>
        </motion.div>

        {/* Bold UILDC Home Base stamp banner */}
        <motion.div
          initial={{ opacity: 0, y: 14, rotate: -0.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 230,
            damping: 20,
            delay: 0.48,
          }}
          className="border-2 border-[#111111] bg-[#FF4522] px-3 py-2 text-[#111111] shadow-[4px_4px_0px_#111111]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 border border-[#111111] bg-[#111111] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-[#D4FF00] uppercase">
              <Home className="h-2.5 w-2.5 stroke-[2.5]" />
              {SEASON_2026.uildcShoutout.tag}
            </span>
            <span className="font-mono text-[9px] font-bold tracking-widest text-[#111111] uppercase">
              UILDC
            </span>
          </div>

          <p className="mt-1.5 font-mono text-[10px] sm:text-[10.5px] font-bold leading-[1.34] tracking-[0.02em] text-[#111111] uppercase">
            {SEASON_2026.uildcShoutout.copy}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
