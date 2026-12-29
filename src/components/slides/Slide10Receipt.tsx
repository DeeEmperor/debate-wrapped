import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { toPng } from 'html-to-image';
import { Check, Download, RotateCcw } from 'lucide-react';
import { SEASON_2026 } from '../../data/season2026';

interface Slide10ReceiptProps {
  onReplay: () => void;
}

const RECEIPT_BARS = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 3, 1, 4, 1, 2, 2, 1, 3, 1, 2, 3, 2, 1, 2, 3];

export function Slide10Receipt({ onReplay }: Slide10ReceiptProps) {
  const receiptRef = useRef<HTMLDivElement>(null);
  const [exportState, setExportState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const handleDownload = async (e: React.SyntheticEvent) => {
    e.stopPropagation();
    if (!receiptRef.current || exportState === 'saving') return;

    try {
      setExportState('saving');
      let dataUrl: string;
      try {
        dataUrl = await toPng(receiptRef.current, {
          cacheBust: true,
          pixelRatio: 3,
          backgroundColor: '#EAE3D2',
        });
      } catch {
        dataUrl = await toPng(receiptRef.current, {
          cacheBust: true,
          pixelRatio: 3,
          backgroundColor: '#EAE3D2',
          skipFonts: true,
        });
      }

      const link = document.createElement('a');
      link.download = 'dave-2026-debate-wrapped.png';
      link.href = dataUrl;
      link.click();

      setExportState('saved');
      window.setTimeout(() => setExportState('idle'), 2400);
    } catch {
      setExportState('error');
      window.setTimeout(() => setExportState('idle'), 2400);
    }
  };

  const handleReplay = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    onReplay();
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#F6F2E9] px-4 sm:px-5 pt-1.5 pb-5 text-[#111111] overflow-hidden">
      {/* Capture wrapper exported to PNG */}
      <div className="my-auto flex flex-col justify-center">
        <motion.div
          ref={receiptRef}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="bg-[#EAE3D2] p-2.5 sm:p-3 border-2 border-[#111111]"
        >
          <div className="border-2 border-[#111111] bg-[#F6F2E9] px-4 py-3.5 shadow-[4px_4px_0px_#111111]">
            {/* Receipt masthead */}
            <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2">
              <div>
                <p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#111111]/65 uppercase">
                  OFFICIAL SEASON SUMMARY
                </p>
                <h2 className="mt-0.5 font-display text-lg sm:text-xl font-extrabold tracking-[-0.03em] text-[#111111] uppercase">
                  {SEASON_2026.receipt.header}
                </h2>
              </div>
              <span className="border-2 border-[#111111] bg-[#FF4522] px-2 py-0.5 font-mono text-[10px] font-bold text-[#F6F2E9] uppercase">
                2026
              </span>
            </div>

            {/* Meta serial & club strip */}
            <div className="mt-2 flex items-center justify-between font-mono text-[9.5px] font-semibold text-[#111111]/75">
              <span>REF: {SEASON_2026.receipt.serial}</span>
              <span>8/8 BREAKS</span>
            </div>

            <div className="mt-1.5 flex items-center justify-between border border-[#111111] bg-[#111111] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#D4FF00] uppercase">
              <span>{SEASON_2026.receipt.clubLine}</span>
              <span className="text-[#F6F2E9]">UNILORIN</span>
            </div>

            {/* Dotted ledger */}
            <div className="my-2.5 border-y-2 border-dashed border-[#111111]/45 py-2.5 flex flex-col gap-1.5">
              {SEASON_2026.receipt.items.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-2 font-mono text-xs"
                >
                  <span className="text-[10px] font-semibold tracking-wider text-[#111111]/70 uppercase">
                    {row.label}
                  </span>
                  <span className="flex-1 border-b border-dotted border-[#111111]/35 mx-1" />
                  <span className="font-bold text-[#111111] text-right">{row.value}</span>
                </div>
              ))}
            </div>

            {/* Highlight stamp pills */}
            <div className="flex flex-wrap gap-1.5">
              <span className="border border-[#111111] bg-[#D4FF00] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase">
                PRE-EVC BIRTHDAY CHAMP
              </span>
              <span className="border border-[#111111] bg-[#EAE3D2] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase">
                EWW VII NOVICE CHAMP
              </span>
            </div>

            {/* Partner credits */}
            <div className="mt-2.5 border-t border-dashed border-[#111111]/45 pt-2">
              <p className="font-mono text-[9px] font-bold tracking-[0.14em] text-[#111111]/65 uppercase">
                CO-SPEAKER CREDITS
              </p>
              <p className="mt-1 text-[11px] font-semibold leading-snug text-[#111111]">
                <span className="bg-[#D4FF00] px-1 font-bold">Sanni Hadiza</span> • Peace Atere •
                David Adeniyi • Solomon Iheci
              </p>
            </div>

            {/* Barcode footer */}
            <div className="mt-3 flex items-center justify-between gap-2 border-t-2 border-[#111111] pt-2.5">
              <div className="flex h-6 items-stretch gap-[2px]" aria-hidden="true">
                {RECEIPT_BARS.map((w, i) => (
                  <div key={i} style={{ width: `${w * 1.6}px` }} className="bg-[#111111]" />
                ))}
              </div>
              <span className="font-mono text-[9px] font-bold tracking-wider text-[#111111] uppercase">
                ZERO CHILL // 2026
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action buttons (stopPropagation prevents accidental slide skip) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.25 }}
        className="mt-2 grid grid-cols-[1fr_auto] gap-2.5 shrink-0"
      >
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={handleDownload}
          disabled={exportState === 'saving'}
          className="flex items-center justify-center gap-2 border-2 border-[#111111] bg-[#FF4522] px-4 py-3 font-mono text-xs font-bold tracking-wider text-[#F6F2E9] uppercase shadow-[4px_4px_0px_#111111] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#111111] cursor-pointer disabled:opacity-70"
        >
          {exportState === 'saved' ? (
            <>
              <Check className="h-4 w-4 stroke-[2.6]" />
              <span>Card Saved!</span>
            </>
          ) : exportState === 'saving' ? (
            <span>Rendering PNG...</span>
          ) : exportState === 'error' ? (
            <span>Try Again</span>
          ) : (
            <>
              <Download className="h-4 w-4 stroke-[2.5]" />
              <span>Download Card (PNG)</span>
            </>
          )}
        </button>

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={handleReplay}
          aria-label="Replay story from slide 1"
          className="flex items-center justify-center gap-1.5 border-2 border-[#111111] bg-[#D4FF00] px-4 py-3 font-mono text-xs font-bold tracking-wider text-[#111111] uppercase shadow-[4px_4px_0px_#111111] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#111111] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4 stroke-[2.5]" />
          <span>Replay</span>
        </button>
      </motion.div>
    </div>
  );
}
