import { useEffect, useState } from 'react';
import { animate } from 'framer-motion';

interface AnimatedCounterProps {
  target: number;
  padTwo?: boolean;
  delay?: number;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  padTwo = true,
  delay = 0.2,
  duration = 1.15,
  className = '',
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    setDisplayValue(0);
    const controls = animate(0, target, {
      duration,
      delay,
      type: 'spring',
      stiffness: 65,
      damping: 15,
      mass: 0.9,
      onUpdate: (latest) => {
        setDisplayValue(Math.min(target, Math.max(0, Math.round(latest))));
      },
    });

    return () => controls.stop();
  }, [target, delay, duration]);

  const formatted = padTwo ? String(displayValue).padStart(2, '0') : String(displayValue);

  return <span className={`tabular-nums ${className}`}>{formatted}</span>;
}
