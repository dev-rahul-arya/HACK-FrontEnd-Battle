import { useEffect, useMemo, useRef, useState } from 'react';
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
 * true. Non-numeric prefix/suffix (%, ms, M+, /5) are preserved and decimal
 * precision is matched to the target. Honours reduced-motion.
 *
 * The value is parsed once (memoised) so the animation effect depends only on
 * stable primitives — re-renders during the count never restart it.
 */
export function CountUp({
  value,
  start,
  durationMs = 1600,
  className,
}: CountUpProps) {
  const reducedMotion = usePrefersReducedMotion();

  const parsed = useMemo(() => {
    const match = value.match(PARTS);
    if (!match) return null;
    const numeric = match[2];
    return {
      prefix: match[1],
      suffix: match[3],
      target: parseFloat(numeric),
      decimals: numeric.includes('.') ? numeric.split('.')[1].length : 0,
    };
  }, [value]);

  const target = parsed?.target ?? 0;
  const [display, setDisplay] = useState(0);
  const frame = useRef<number>(0);

  useEffect(() => {
    if (!parsed) return;
    if (!start || reducedMotion) {
      setDisplay(target);
      return;
    }

    let startTime: number | null = null;
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / durationMs, 1);
      setDisplay(target * easeOutCubic(progress));
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDisplay(target); // pin to the exact final value
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [start, target, durationMs, reducedMotion, parsed]);

  if (!parsed) return <span className={className}>{value}</span>;

  return (
    <span className={className}>
      {parsed.prefix}
      {display.toLocaleString(undefined, {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
      })}
      {parsed.suffix}
    </span>
  );
}
