import { motion } from 'framer-motion';
import { getCircuitRunTournaments } from '../../data/season2026';
import { ZinePhoto } from '../ZinePhoto';

const runItems = getCircuitRunTournaments();

export function Slide05CircuitRun() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#F6F2E9] px-4 sm:px-5 pt-1.5 pb-4 sm:pb-5 text-[#111111] overflow-hidden">
      {/* Header */}
      <div className="shrink-0">
        <div className="flex items-center justify-between gap-2">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="inline-block border-2 border-[#111111] bg-[#FF4522] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#F6F2E9] uppercase"
          >
            THE 2026 RUN
          </motion.span>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#111111]/65 uppercase">
            CIRCUIT GRIND
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="mt-1.5 font-display text-[clamp(1.65rem,7.4vw,2.15rem)] font-extrabold leading-[0.95] tracking-[-0.03em] uppercase"
        >
          WEEKEND AFTER WEEKEND.
        </motion.h2>
      </div>

      {/* Staggered editorial tournament list */}
      <div
        onWheel={(e) => e.stopPropagation()}
        onScroll={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        className="my-auto flex min-h-0 flex-col gap-1.5 sm:gap-2 overflow-y-auto py-1.5 pr-0.5 touch-pan-y"
      >
        {runItems.map((item, idx) => {
          const isChampion = item.isChampion;
          const badgeClass =
            item.badgeTone === 'vermilion'
              ? 'bg-[#FF4522] text-[#F6F2E9] border-[#111111]'
              : item.badgeTone === 'lime'
                ? 'bg-[#D4FF00] text-[#111111] border-[#111111]'
                : 'bg-[#EAE3D2] text-[#111111] border-[#111111]';

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 22,
                delay: 0.09 + idx * 0.065,
              }}
              className={`border-[1.5px] border-[#111111] px-3 py-1.5 sm:py-2 shadow-[3px_3px_0px_#111111] ${
                isChampion ? 'bg-[#EAE3D2]' : 'bg-[#F6F2E9]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display text-[14.5px] sm:text-[15.5px] font-extrabold leading-tight tracking-[-0.015em] text-[#111111]">
                    {item.shortName}
                  </h3>
                  <p className="mt-0.5 text-[11px] sm:text-xs font-medium leading-snug text-[#111111]/85">
                    {item.result}
                  </p>
                </div>

                <span
                  className={`shrink-0 border px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider uppercase ${badgeClass}`}
                >
                  {item.badgeText}
                </span>
              </div>

              {item.sideQuest && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 19,
                    delay: 0.34,
                  }}
                  className="mt-2 flex items-center gap-2.5 border-t border-dashed border-[#111111]/35 pt-2"
                >
                  <ZinePhoto
                    src="/images/ashish.jpg"
                    alt="Dave with Ashish Kumar at Tournament of Champions"
                    tilt="left"
                    className="h-12 w-12 sm:h-13 sm:w-13"
                    imgClassName="object-[50%_24%]"
                    shadowClassName="shadow-[3px_3px_0px_#111111]"
                  />

                  <div className="min-w-0 flex-1 border-[1.5px] border-[#111111] bg-[#D4FF00] px-2 py-1 shadow-[2px_2px_0px_#111111] rotate-[0.6deg]">
                    <p className="font-mono text-[8.5px] sm:text-[9px] font-bold leading-[1.3] tracking-[0.03em] text-[#111111] uppercase">
                      {item.sideQuest}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Footer note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.56 }}
        className="shrink-0 flex items-center justify-between border-t-2 border-[#111111] pt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/80"
      >
        <span>PLUS PRE-EVC CHAMP &amp; PAUDC QF</span>
        <span className="bg-[#D4FF00] border border-[#111111] px-1.5 py-0.5 text-[#111111]">
          8 FOR 8
        </span>
      </motion.div>
    </div>
  );
}
