import { motion } from 'framer-motion';
import { Award, Flame, Trophy } from 'lucide-react';
import { SEASON_2026 } from '../../data/season2026';
import { AnimatedCounter } from '../AnimatedCounter';

const statIcons = [Flame, Trophy, Award] as const;

export function Slide02Numbers() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#F6F2E9] px-5 pt-2 pb-6 text-[#111111] overflow-hidden">
      {/* Header */}
      <div>
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="inline-block border-2 border-[#111111] bg-[#D4FF00] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
        >
          THE HEADLINE NUMBERS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="mt-2.5 font-display text-[clamp(2rem,9vw,2.6rem)] font-extrabold leading-[0.95] tracking-[-0.03em] uppercase"
        >
          SHOWED UP.
          <br />
          BROKE EVERY TIME.
        </motion.h2>
      </div>

      {/* Stacked editorial stat blocks */}
      <div className="my-auto flex flex-col gap-3.5 py-3">
        {SEASON_2026.headlineStats.map((stat, idx) => {
          const Icon = statIcons[idx];
          const isLime = stat.accent === 'lime';

          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                type: 'spring',
                stiffness: 230,
                damping: 22,
                delay: 0.14 + idx * 0.12,
              }}
              className="flex items-stretch border-2 border-[#111111] bg-[#EAE3D2] shadow-[4px_4px_0px_#111111]"
            >
              {/* Massive counter tile */}
              <div
                className={`flex w-26 sm:w-28 shrink-0 items-center justify-center border-r-2 border-[#111111] px-3 py-3 ${
                  isLime ? 'bg-[#D4FF00] text-[#111111]' : 'bg-[#FF4522] text-[#F6F2E9]'
                }`}
              >
                <AnimatedCounter
                  target={stat.value}
                  padTwo={stat.padTwo}
                  delay={0.22 + idx * 0.14}
                  className="font-display text-[3.1rem] sm:text-[3.5rem] font-extrabold leading-none tracking-[-0.04em]"
                />
              </div>

              {/* Label + sharp mono badge */}
              <div className="flex flex-1 flex-col justify-between bg-[#F6F2E9] px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold tracking-wider text-[#111111]/70 uppercase">
                    {stat.tag}
                  </span>
                  <Icon className="h-4 w-4 shrink-0 stroke-[2.2] text-[#111111]" />
                </div>
                <p className="mt-1 font-display text-xl sm:text-[1.4rem] font-extrabold leading-tight tracking-[-0.02em] text-[#111111]">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Punchy footer */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.6 }}
        className="border-t-2 border-[#111111] pt-3 flex items-center justify-between gap-3"
      >
        <p className="font-display text-lg font-extrabold tracking-[-0.02em]">
          Not a single wasted weekend.
        </p>
        <span className="shrink-0 border border-[#111111] bg-[#D4FF00] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
          8 / 8
        </span>
      </motion.div>
    </div>
  );
}
