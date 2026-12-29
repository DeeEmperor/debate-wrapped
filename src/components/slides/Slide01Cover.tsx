import { motion } from 'framer-motion';
import { ArrowRight, Mic } from 'lucide-react';
import { SEASON_2026 } from '../../data/season2026';

interface Slide01CoverProps {
  isPaused: boolean;
}

const headlineLines = ["DAVE'S", '2026', 'DEBATE', 'WRAPPED'];

export function Slide01Cover({ isPaused }: Slide01CoverProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#FF4522] px-5 pt-2 pb-6 text-[#111111] overflow-hidden">
      {/* Decorative editorial registration grid corners */}
      <div className="pointer-events-none absolute top-14 right-4 opacity-20">
        <div className="h-16 w-16 zine-dots-dark" />
      </div>

      {/* Top masthead rule */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between border-y-2 border-[#111111] py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
      >
        <span className="flex items-center gap-1.5">
          <Mic className="h-3 w-3 stroke-[2.5]" />
          CIRCUIT EDITION
        </span>
        <span>SEASON ARCHIVE // VOL. 26</span>
      </motion.div>

      {/* Massive kinetic stacked headline */}
      <div className="my-auto flex flex-col justify-center py-2">
        <div className="flex flex-col">
          {headlineLines.map((line, index) => {
            const isYear = line === '2026';
            return (
              <div key={line} className="overflow-hidden py-0.5">
                <motion.div
                  initial={{ y: '105%', rotate: index % 2 === 0 ? -2 : 2 }}
                  animate={{ y: '0%', rotate: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 22,
                    delay: 0.08 + index * 0.08,
                  }}
                  className="flex items-center gap-2.5"
                >
                  {isYear ? (
                    <span className="inline-block border-2 border-[#111111] bg-[#D4FF00] px-3 py-0.5 font-display text-[clamp(3.3rem,15vw,4.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-[#111111] shadow-[5px_5px_0px_#111111] -rotate-1">
                      {line}
                    </span>
                  ) : (
                    <span className="font-display text-[clamp(3.3rem,15vw,4.6rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-[#111111] uppercase">
                      {line}
                    </span>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Monospace stamp badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: -1.2 }}
          transition={{
            type: 'spring',
            stiffness: 280,
            damping: 18,
            delay: 0.45,
          }}
          className="mt-6 self-start border-2 border-[#111111] bg-[#F6F2E9] px-3 py-2 shadow-[4px_4px_0px_#111111]"
        >
          <p className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.06em] text-[#111111] uppercase">
            {SEASON_2026.tagline}
          </p>
        </motion.div>
      </div>

      {/* Bottom playful "Tap to start" pill */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="flex items-center justify-between pt-2"
      >
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/80">
          HOLD TO PAUSE
        </span>

        <motion.div
          animate={isPaused ? { x: 0 } : { x: [0, 4, 0] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#111111] px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF00] shadow-[3px_3px_0px_#F6F2E9]"
        >
          <span>Tap to start</span>
          <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
        </motion.div>
      </motion.div>
    </div>
  );
}
