import { motion } from 'framer-motion';
import { Globe, ShieldCheck } from 'lucide-react';
import { ZinePhoto } from '../ZinePhoto';

const BARCODE_WIDTHS = [3, 1, 2, 1, 4, 2, 1, 3, 2, 1, 1, 4, 2, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 3, 1, 2, 3];

export function Slide06FinalBoss() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#111111] px-5 pt-2 pb-6 text-[#F6F2E9] overflow-hidden">
      {/* Subtle grid corner */}
      <div className="pointer-events-none absolute bottom-20 left-3 h-20 w-20 opacity-15 zine-dots-light" />

      {/* Top kicker */}
      <div className="shrink-0">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-1.5 border border-[#FF4522] bg-[#FF4522] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111] uppercase"
        >
          <Globe className="h-3 w-3 stroke-[2.5]" />
          THE FINAL BOSS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="mt-2 font-display text-[clamp(1.85rem,8vw,2.4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F6F2E9] uppercase"
        >
          CONTINENTAL CREDENTIAL.
        </motion.h2>
      </div>

      {/* Tactile boarding pass / tournament credential stub with embedded portrait */}
      <motion.div
        initial={{ opacity: 0, y: 28, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 210, damping: 20, delay: 0.14 }}
        className="relative my-auto border-2 border-[#F6F2E9] bg-[#F6F2E9] text-[#111111] shadow-[6px_6px_0px_#D4FF00]"
      >
        {/* Top vermilion pass header */}
        <div className="flex items-center justify-between border-b-2 border-[#111111] bg-[#FF4522] px-4 py-2">
          <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111] uppercase">
            OFFICIAL DEBATER PASS
          </span>
          <span className="border border-[#111111] bg-[#111111] px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-[#D4FF00] uppercase">
            PRESS // BP
          </span>
        </div>

        {/* Main pass section with portrait */}
        <div className="px-4 pt-3.5 pb-3.5">
          <div className="flex items-stretch justify-between gap-3">
            <div className="min-w-0 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[9.5px] font-bold tracking-widest text-[#111111]/65 uppercase leading-snug">
                  PAN-AFRICAN UNIVERSITIES DEBATE CHAMPIONSHIP
                </p>
                <h3 className="mt-1 font-display text-[clamp(1.75rem,7.8vw,2.25rem)] font-extrabold leading-[0.92] tracking-[-0.035em] text-[#111111] uppercase">
                  18TH PAUDC 2026
                </h3>
              </div>

              <div className="mt-2.5 inline-flex self-start items-center gap-1.5 border border-[#111111] bg-[#EAE3D2] px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider uppercase">
                <span>SPEAKER // DAVE</span>
              </div>
            </div>

            {/* Sharp press-pass portrait photo */}
            <ZinePhoto
              src="/images/paudc-hero.jpg"
              alt="Dave at 18th PAUDC 2026 in Abuja"
              caption="ABUJA '26"
              captionTone="ink"
              tilt="none"
              className="h-[104px] w-[84px] sm:h-[116px] sm:w-[92px]"
              imgClassName="object-[56%_36%]"
              shadowClassName="shadow-[3px_3px_0px_#111111]"
            />
          </div>

          {/* Crisp bordered credential fields */}
          <div className="mt-3.5 grid grid-cols-2 border-2 border-[#111111] bg-[#EAE3D2]">
            <div className="border-r-2 border-b-2 border-[#111111] p-2">
              <p className="font-mono text-[9px] font-bold tracking-widest text-[#111111]/65 uppercase">
                DESTINATION
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#111111] uppercase">
                ABUJA
              </p>
            </div>

            <div className="border-b-2 border-[#111111] bg-[#D4FF00] p-2">
              <p className="font-mono text-[9px] font-bold tracking-widest text-[#111111]/75 uppercase">
                RESULT
              </p>
              <p className="mt-0.5 font-mono text-xs sm:text-sm font-extrabold text-[#111111] uppercase">
                QUARTERFINALIST
              </p>
            </div>

            <div className="col-span-2 flex items-center justify-between bg-[#F6F2E9] p-2">
              <div>
                <p className="font-mono text-[9px] font-bold tracking-widest text-[#111111]/65 uppercase">
                  STATUS
                </p>
                <p className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-[#111111] uppercase">
                  CONTINENTAL STAGE
                </p>
              </div>
              <ShieldCheck className="h-5 w-5 stroke-[2.3] text-[#FF4522]" />
            </div>
          </div>
        </div>

        {/* Perforated tear line with semicircular side cutouts */}
        <div className="relative flex items-center">
          <div className="absolute -left-[11px] h-5 w-5 rounded-full border-r-2 border-[#111111] bg-[#111111]" />
          <div className="w-full border-t-2 border-dashed border-[#111111]/60 mx-3" />
          <div className="absolute -right-[11px] h-5 w-5 rounded-full border-l-2 border-[#111111] bg-[#111111]" />
        </div>

        {/* Barcode stub */}
        <div className="px-4 py-2.5 flex items-center justify-between gap-3 bg-[#EAE3D2]">
          <div className="flex h-7 items-stretch gap-[2px]" aria-hidden="true">
            {BARCODE_WIDTHS.map((w, idx) => (
              <div
                key={idx}
                style={{ width: `${w * 2}px` }}
                className="bg-[#111111]"
              />
            ))}
          </div>
          <div className="text-right font-mono text-[9px] font-bold leading-tight tracking-wider text-[#111111] uppercase">
            <div>PAUDC-18-ABJ</div>
            <div className="text-[#FF4522]">OUTROUNDS CLEARED</div>
          </div>
        </div>
      </motion.div>

      {/* Bottom copy */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.42 }}
        className="shrink-0 border-t border-[#EAE3D2]/30 pt-2.5"
      >
        <p className="font-display text-base sm:text-lg font-bold leading-snug text-[#F6F2E9]">
          Closed out 2026 on Africa&apos;s biggest university debate stage.
        </p>
      </motion.div>
    </div>
  );
}
