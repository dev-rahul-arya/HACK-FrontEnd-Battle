import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger offset in ms. */
  delay?: number;
}

/**
 * Wraps content so it rises + fades in once scrolled into view (entrance
 * motion). Reduced-motion users get the final state instantly (handled by the
 * global reduced-motion rule that collapses transition durations).
 */
export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  return (
    <div
      ref={ref}
      className={`reveal-item ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
