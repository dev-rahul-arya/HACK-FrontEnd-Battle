import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface CountUpProps {
  /** Target string, e.g. "12M+", "99.99%", "40ms", "4.9/5". */
  value: string;
  /** Start the animation (e.g. when the section scrolls into view). */
  start: boolean;
  durationMs?: number;
  className?: string;
}

// Split "99.99%" → prefix "", number "99.99", suffix "%".
const PARTS = /^(\D*)(\d+(?:\.\d+)?)(.*)$/;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Animates the numeric portion of a label from 0 → target once `start` is
 * true (feedback #2). Non-numeric prefix/suffix (%, ms, M+, /5) are preserved,
 * and decimal precision is matched to the target. Honours reduced-motion.
 */
export function CountUp({
  value,
  start,
  durationMs = 1600,
  className,
}: CountUpProps) {
  const reducedMotion = usePrefersReducedMotion();
  const match = value.match(PARTS);

  // Non-numeric values render verbatim.
  const target = match ? parseFloat(match[2]) : 0;
  const prefix = match?.[1] ?? '';
  const suffix = match?.[3] ?? '';
  const decimals = match?.[2].includes('.') ? match[2].split('.')[1].length : 0;

  const [display, setDisplay] = useState(() => (match ? 0 : NaN));
  const frame = useRef<number>(0);

  useEffect(() => {
    if (!match) return;
    if (!start || reducedMotion) {
      setDisplay(target);
      return;
    }

    let startTime: number | null = null;
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / durationMs, 1);
      setDisplay(target * easeOutCubic(progress));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [start, target, durationMs, reducedMotion, match]);

  if (!match) return <span className={className}>{value}</span>;

  return (
    <span className={className}>
      {prefix}
      {display.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
