import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Floating button that fades in after the user scrolls past one viewport and
 * returns them to the top. Fixed bottom-right, 44px target, reduced-motion
 * aware. Scroll listener is passive and throttled via rAF.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > window.innerHeight * 0.75);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? 'auto' : 'smooth',
        })
      }
      className={`fixed bottom-6 right-6 z-50 grid size-11 place-items-center rounded-pill border border-line bg-surface text-ink shadow-card transition-[opacity,transform] duration-250 ease-[var(--ease-out-soft)] hover:-translate-y-0.5 hover:text-deep-saffron ${
        visible
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <Icon name="chevron-up" size={20} />
    </button>
  );
}
