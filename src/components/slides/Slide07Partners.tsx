import { motion } from 'framer-motion';
import { Heart, Users } from 'lucide-react';
import { SEASON_2026 } from '../../data/season2026';
import { ZinePhoto } from '../ZinePhoto';

export function Slide07Partners() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#D4FF00] px-5 pt-1.5 pb-5 text-[#111111] overflow-hidden">
      {/* Decorative dot patch */}
      <div className="pointer-events-none absolute top-14 right-4 h-16 w-16 opacity-20 zine-dots-dark" />

      {/* Headline */}
      <div className="shrink-0">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#F6F2E9] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
        >
          <Users className="h-3 w-3 stroke-[2.5]" />
          THE CO-SPEAKERS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 20, delay: 0.08 }}
          className="mt-2 font-display text-[clamp(2rem,9.2vw,2.75rem)] font-extrabold leading-[0.89] tracking-[-0.04em] uppercase"
        >
          COULDN&apos;T DO IT SOLO.
        </motion.h2>
      </div>

      {/* Squad medals photo + Co-speaker badges + Featured spotlight card */}
      <div className="my-auto flex flex-col gap-3 py-2">
        {/* Crisp slightly tilted squad medals photo */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 230, damping: 20, delay: 0.14 }}
          className="px-0.5"
        >
          <ZinePhoto
            src="/images/squad-medals.jpg"
            alt="Dave and the debate squad wearing their medals"
            caption="HARDWARE CHECK // 2026 SQUAD"
            captionTone="cream"
            tilt="right"
            className="h-[112px] sm:h-[132px] w-full"
            imgClassName="object-[50%_26%]"
            shadowClassName="shadow-[5px_5px_0px_#111111]"
          />
        </motion.div>

        {/* Bold shoutout badges */}
        <div>
          <p className="mb-1.5 font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#111111]/75 uppercase">
            SHARED THE BENCH WITH
          </p>
          <div className="flex flex-wrap gap-2">
            {SEASON_2026.partners.coSpeakers.map((partner, idx) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, scale: 0.88, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 18,
                  delay: 0.22 + idx * 0.08,
                }}
                className="border-2 border-[#111111] bg-[#F6F2E9] px-3 py-1.5 shadow-[3px_3px_0px_#111111]"
              >
                <span className="font-display text-sm sm:text-base font-extrabold tracking-[-0.02em] text-[#111111]">
                  {partner.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Distinct elevated editorial spotlight card for Sanni Hadiza */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 210,
            damping: 19,
            delay: 0.44,
          }}
          className="relative border-2 border-[#111111] bg-[#111111] p-4 sm:p-4.5 text-[#F6F2E9] shadow-[6px_6px_0px_#FF4522]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-block border border-[#111111] bg-[#FF4522] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#F6F2E9] uppercase">
              {SEASON_2026.partners.featured.roleTag}
            </span>
            <Heart className="h-4 w-4 fill-[#FF4522] text-[#FF4522]" />
          </div>

          <h3 className="mt-2.5 font-display text-[clamp(1.85rem,8.5vw,2.5rem)] font-extrabold leading-[0.92] tracking-[-0.035em] text-[#F6F2E9]">
            {SEASON_2026.partners.featured.name}
          </h3>

          <div className="my-2.5 border-t border-dashed border-[#EAE3D2]/35" />

          <p className="text-xs sm:text-[13px] font-medium leading-relaxed text-[#EAE3D2]">
            The partner behind the sharpest prep rooms, cleanest extensions, and biggest moments of 2026.
          </p>
        </motion.div>
      </div>

      {/* Footer credit line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.62 }}
        className="shrink-0 flex items-center justify-between border-t-2 border-[#111111] pt-2 font-mono text-[10px] font-bold uppercase tracking-wider"
      >
        <span>EVERY BREAK IS A TEAM SPORT</span>
        <span>4 CO-SPEAKERS</span>
      </motion.div>
    </div>
  );
}
