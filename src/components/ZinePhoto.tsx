interface ZinePhotoProps {
  src: string;
  alt: string;
  caption?: string;
  captionTone?: 'cream' | 'lime' | 'ink' | 'vermilion';
  tilt?: 'left' | 'right' | 'none';
  className?: string;
  imgClassName?: string;
  shadowClassName?: string;
  borderClassName?: string;
}

const TILT_MAP = {
  left: '-rotate-2',
  right: 'rotate-2',
  none: 'rotate-0',
} as const;

const CAPTION_TONE_MAP = {
  cream: 'bg-[#F6F2E9] text-[#111111] border-[#111111]',
  lime: 'bg-[#D4FF00] text-[#111111] border-[#111111]',
  ink: 'bg-[#111111] text-[#F6F2E9] border-[#111111]',
  vermilion: 'bg-[#FF4522] text-[#F6F2E9] border-[#111111]',
} as const;

export function ZinePhoto({
  src,
  alt,
  caption,
  captionTone = 'cream',
  tilt = 'left',
  className = '',
  imgClassName = '',
  shadowClassName = 'shadow-[4px_4px_0px_#111111]',
  borderClassName = 'border-2 border-[#111111]',
}: ZinePhotoProps) {
  return (
    <figure
      className={`relative shrink-0 overflow-hidden bg-[#EAE3D2] ${borderClassName} ${shadowClassName} ${TILT_MAP[tilt]} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="sync"
        draggable={false}
        className={`block h-full w-full object-cover select-none ${imgClassName}`}
      />
      {caption && (
        <figcaption
          className={`absolute inset-x-0 bottom-0 border-t-[1.5px] px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.1em] uppercase truncate ${CAPTION_TONE_MAP[captionTone]}`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
