import { motion } from 'framer-motion';
import { Cake, Trophy } from 'lucide-react';

interface Slide04BirthdayProps {
  isPaused: boolean;
}

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  width: number;
  height: number;
  color: string;
  shape: 'rect' | 'square' | 'bar';
  delay: number;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { id: 1, x: -145, y: -155, rotate: -38, width: 14, height: 8, color: '#D4FF00', shape: 'rect', delay: 0.05 },
  { id: 2, x: 138, y: -148, rotate: 42, width: 12, height: 12, color: '#111111', shape: 'square', delay: 0.08 },
  { id: 3, x: -92, y: -188, rotate: 24, width: 18, height: 6, color: '#111111', shape: 'bar', delay: 0.12 },
  { id: 4, x: 85, y: -178, rotate: -22, width: 16, height: 7, color: '#D4FF00', shape: 'bar', delay: 0.1 },
  { id: 5, x: -162, y: -45, rotate: 65, width: 11, height: 11, color: '#D4FF00', shape: 'square', delay: 0.14 },
  { id: 6, x: 158, y: -55, rotate: -55, width: 15, height: 8, color: '#111111', shape: 'rect', delay: 0.16 },
  { id: 7, x: -135, y: 128, rotate: -28, width: 16, height: 6, color: '#111111', shape: 'bar', delay: 0.18 },
  { id: 8, x: 142, y: 135, rotate: 34, width: 14, height: 10, color: '#D4FF00', shape: 'rect', delay: 0.2 },
  { id: 9, x: -42, y: -205, rotate: 15, width: 10, height: 10, color: '#D4FF00', shape: 'square', delay: 0.09 },
  { id: 10, x: 38, y: -195, rotate: -48, width: 13, height: 7, color: '#111111', shape: 'rect', delay: 0.13 },
  { id: 11, x: -158, y: 48, rotate: 82, width: 12, height: 6, color: '#D4FF00', shape: 'bar', delay: 0.17 },
  { id: 12, x: 152, y: 58, rotate: -72, width: 10, height: 10, color: '#111111', shape: 'square', delay: 0.19 },
  { id: 13, x: -64, y: 175, rotate: 46, width: 14, height: 7, color: '#D4FF00', shape: 'rect', delay: 0.21 },
  { id: 14, x: 74, y: 182, rotate: -32, width: 12, height: 12, color: '#111111', shape: 'square', delay: 0.22 },
];

export function Slide04Birthday({ isPaused }: Slide04BirthdayProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#FF4522] px-5 pt-2 pb-6 text-[#111111] overflow-hidden">
      {/* Minimal geometric confetti burst in Acid Lime & Ink Black */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        {CONFETTI_PIECES.map((piece) => (
          <motion.div
            key={piece.id}
            initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
            animate={
              isPaused
                ? { x: piece.x, y: piece.y, scale: 1, rotate: piece.rotate, opacity: 1 }
                : {
                    x: piece.x,
                    y: [0, piece.y, piece.y + 10, piece.y],
                    scale: 1,
                    rotate: [0, piece.rotate, piece.rotate + 10, piece.rotate],
                    opacity: 1,
                  }
            }
            transition={{
              x: { type: 'spring', stiffness: 120, damping: 14, delay: piece.delay },
              scale: { type: 'spring', stiffness: 200, damping: 16, delay: piece.delay },
              y: { duration: 3.4, delay: piece.delay, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 3.4, delay: piece.delay, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{
              width: piece.width,
              height: piece.height,
              backgroundColor: piece.color,
            }}
            className="absolute border border-[#111111]"
          />
        ))}
      </div>

      {/* Top kicker */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 flex items-center justify-between border-y-2 border-[#111111] py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
      >
        <span className="flex items-center gap-1.5">
          <Cake className="h-3.5 w-3.5 stroke-[2.4]" />
          THE BIRTHDAY TROPHY
        </span>
        <span>CORE MEMORY</span>
      </motion.div>

      {/* Center spotlight card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 24, rotate: -1.5 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.1 }}
        className="relative z-10 my-auto border-2 border-[#111111] bg-[#F6F2E9] shadow-[7px_7px_0px_#111111]"
      >
        {/* Card header */}
        <div className="flex items-center justify-between border-b-2 border-[#111111] bg-[#111111] px-4 py-2.5 text-[#F6F2E9]">
          <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[#D4FF00]">
            PRE-EVC 2026 // 1ST PLACE
          </span>
          <div className="flex h-7 w-7 items-center justify-center border border-[#111111] bg-[#D4FF00] text-[#111111]">
            <Trophy className="h-4 w-4 stroke-[2.4]" />
          </div>
        </div>

        {/* Card body */}
        <div className="p-5">
          <p className="font-mono text-[10px] font-bold tracking-wider text-[#111111]/70 uppercase">
            PROF. SAUDAT SALAH ABDULBAQI
          </p>

          <h2 className="mt-1 font-display text-[clamp(2.2rem,10vw,2.9rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#111111] uppercase">
            PRE-EVC 2026
          </h2>

          <motion.div
            initial={{ scale: 0.85, rotate: -4 }}
            animate={{ scale: 1, rotate: -1.5 }}
            transition={{ type: 'spring', stiffness: 280, damping: 16, delay: 0.28 }}
            className="mt-3 inline-block border-2 border-[#111111] bg-[#D4FF00] px-3.5 py-1 font-display text-2xl font-extrabold tracking-tight text-[#111111] uppercase shadow-[3px_3px_0px_#111111]"
          >
            CHAMPION
          </motion.div>

          <div className="my-4 border-t-2 border-dashed border-[#111111]/40" />

          <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-[#111111]">
            Most people cut cake on their birthday. Dave took home the trophy at{' '}
            <span className="font-bold underline decoration-[#FF4522] decoration-2 underline-offset-2">
              Prof. Saudat Salah AbdulBaqi Pre-EVC 2026
            </span>
            .
          </p>
        </div>
      </motion.div>

      {/* Bottom punchline stamp */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.45 }}
        className="relative z-10 flex items-center justify-between border-2 border-[#111111] bg-[#D4FF00] px-3.5 py-2 font-mono text-[11px] font-bold uppercase shadow-[3px_3px_0px_#111111]"
      >
        <span>BEST BIRTHDAY GIFT?</span>
        <span>SILVERWARE.</span>
      </motion.div>
    </div>
  );
}
