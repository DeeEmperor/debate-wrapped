import { motion } from 'framer-motion';
import { getShoutoutsByGroup } from '../../data/season2026';
import { ZinePhoto } from '../ZinePhoto';

const mentorShoutouts = getShoutoutsByGroup('mentors');

export function Slide08Mentors() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#111111] px-5 pt-2 pb-5 text-[#F6F2E9] overflow-hidden">
      {/* Header with subtle grayscale auditorium cutout tucked in top-right */}
      <div className="shrink-0 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="inline-block border border-[#FF4522] bg-[#FF4522] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111] uppercase"
          >
            SPECIAL SHOUTOUTS // PT. 1
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.06 }}
            className="mt-2 font-display text-[clamp(1.6rem,7vw,2.1rem)] font-extrabold leading-[0.94] tracking-[-0.03em] text-[#F6F2E9] uppercase"
          >
            THE ONES WHO SHAPED THE RUN
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.12 }}
          className="shrink-0 pt-0.5"
        >
          <ZinePhoto
            src="/images/auditorium.jpg"
            alt="Debate tournament auditorium hall"
            tilt="right"
            className="h-[70px] w-[58px] sm:h-[78px] sm:w-[64px]"
            borderClassName="border-[1.5px] border-[#F6F2E9]/50"
            shadowClassName="shadow-[3px_3px_0px_#FF4522]"
            imgClassName="object-[50%_24%] grayscale contrast-125 opacity-90"
          />
        </motion.div>
      </div>

      {/* Stacked editorial list with crisp 1px #F6F2E9/20 dividers */}
      <div
        onWheel={(e) => e.stopPropagation()}
        onScroll={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        className="my-auto flex min-h-0 flex-col overflow-y-auto py-2 pr-0.5 touch-pan-y"
      >
        <div className="border-t border-[#F6F2E9]/20">
          {mentorShoutouts.map((item, idx) => {
            const isLime = item.accent === 'lime';
            const indexLabel = String(idx + 1).padStart(2, '0');

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 22,
                  delay: 0.1 + idx * 0.075,
                }}
                className="border-b border-[#F6F2E9]/20 py-2 sm:py-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 shrink-0 font-mono text-[10px] font-bold tracking-wider ${
                      isLime ? 'text-[#D4FF00]' : 'text-[#FF4522]'
                    }`}
                  >
                    {indexLabel}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="font-display text-[15.5px] sm:text-[17px] font-extrabold leading-tight tracking-[-0.015em] text-[#F6F2E9]">
                        {item.names}
                      </h3>
                      {item.highlight && (
                        <span className="border border-[#D4FF00] bg-[#D4FF00] px-1.5 py-[1px] font-mono text-[9px] font-bold italic tracking-wide text-[#111111] uppercase">
                          {item.highlight}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-[12px] sm:text-[12.5px] leading-[1.38] text-[#EAE3D2]/90">
                      {item.copy}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Hold-to-pause editorial reminder */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.52 }}
        className="shrink-0 flex items-center justify-between pt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#EAE3D2]/70"
      >
        <span>HOLD SCREEN TO PAUSE &amp; READ</span>
        <span className="text-[#D4FF00]">01 / 02</span>
      </motion.div>
    </div>
  );
}
