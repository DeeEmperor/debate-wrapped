import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gavel, RotateCcw, Sparkles } from 'lucide-react';
import { SEASON_2026 } from '../../data/season2026';

interface Slide03WhipEraProps {
  isPaused: boolean;
}

export function Slide03WhipEra({ isPaused }: Slide03WhipEraProps) {
  const [revealed, setRevealed] = useState(false);

  const handleToggleReveal = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    setRevealed((prev) => !prev);
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#111111] px-5 pt-2 pb-6 text-[#F6F2E9] overflow-hidden">
      {/* Subtle corner halftone texture */}
      <div className="pointer-events-none absolute top-16 right-4 h-20 w-20 opacity-15 zine-dots-light" />

      {/* Top prompt */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-1.5 border border-[#D4FF00] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#D4FF00] uppercase"
        >
          <Gavel className="h-3 w-3" />
          SIGNATURE ROLE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="mt-3 font-display text-[clamp(1.85rem,8vw,2.35rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F6F2E9]"
        >
          {SEASON_2026.signatureRole.prompt}
        </motion.h2>
      </div>

      {/* Interactive flip / reveal card */}
      <div className="my-auto py-3 [perspective:1000px]">
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={handleToggleReveal}
          aria-expanded={revealed}
          className="w-full text-left cursor-pointer focus:outline-none group"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!revealed ? (
              <motion.div
                key="front"
                initial={{ rotateY: -90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: 90, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative border-2 border-[#D4FF00] bg-[#D4FF00] p-5 text-[#111111] shadow-[6px_6px_0px_#FF4522]"
              >
                <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2 font-mono text-[10px] font-bold tracking-widest uppercase">
                  <span>BRITISH PARLIAMENTARY</span>
                  <span>SEALED DOSSIER</span>
                </div>

                <div className="py-7 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center border-2 border-[#111111] bg-[#F6F2E9]">
                    <Sparkles className="h-6 w-6 stroke-[2.2] text-[#111111]" />
                  </div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.03em]">
                    TAP TO REVEAL SEAT
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-semibold text-[#111111]/80">
                    Hint: Zero new arguments. Maximum chaos.
                  </p>
                </div>

                <motion.div
                  animate={isPaused ? { scale: 1 } : { scale: [1, 1.03, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="border-2 border-[#111111] bg-[#111111] py-2 text-center font-mono text-xs font-bold tracking-widest text-[#D4FF00] uppercase"
                >
                  [ FLIP CARD ]
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="back"
                initial={{ rotateY: -90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: 90, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative border-2 border-[#F6F2E9] bg-[#F6F2E9] text-[#111111] shadow-[6px_6px_0px_#D4FF00]"
              >
                {/* Vermilion header strip */}
                <div className="flex items-center justify-between border-b-2 border-[#111111] bg-[#FF4522] px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-[#111111] uppercase">
                  <span>{SEASON_2026.signatureRole.full}</span>
                  <RotateCcw className="h-3.5 w-3.5 stroke-[2.5]" />
                </div>

                <div className="p-5">
                  <div className="inline-block border-2 border-[#111111] bg-[#D4FF00] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                    CONFIRMED HAZARD ZONE
                  </div>

                  <h3 className="mt-2.5 font-display text-[clamp(2.1rem,9.5vw,2.75rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#111111] uppercase">
                    {SEASON_2026.signatureRole.benchLabel}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] font-medium leading-relaxed text-[#111111]">
                    {SEASON_2026.signatureRole.description}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Fun fake telemetry panel */}
      <div className="border-2 border-[#EAE3D2]/30 bg-[#111111] p-3.5">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold tracking-widest text-[#EAE3D2]/70 uppercase">
          <span>BENCH TELEMETRY // 2026</span>
          <span className="text-[#D4FF00]">{revealed ? 'ACTIVE' : 'TAP CARD ABOVE'}</span>
        </div>

        <div className="flex flex-col gap-2.5">
          {SEASON_2026.signatureRole.telemetry.map((item, idx) => {
            const barColor = idx === 0 ? 'bg-[#D4FF00]' : 'bg-[#FF4522]';
            return (
              <div key={item.label}>
                <div className="mb-1 flex items-center justify-between font-mono text-[11px] font-semibold">
                  <span className="text-[#F6F2E9]">{item.label}</span>
                  <span className={idx === 0 ? 'text-[#D4FF00]' : 'text-[#FF4522]'}>
                    {item.value}
                  </span>
                </div>
                <div className="h-2.5 w-full border border-[#EAE3D2]/40 bg-[#111111] p-[1px]">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: revealed ? `${item.fillPercent}%` : '22%' }}
                    transition={{
                      type: 'spring',
                      stiffness: 120,
                      damping: 18,
                      delay: idx * 0.1,
                    }}
                    className={`h-full ${barColor}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
