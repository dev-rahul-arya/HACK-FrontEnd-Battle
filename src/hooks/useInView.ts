import { useEffect, useRef, useState } from 'react';

interface Options {
  /** Stop observing after the first intersection. Default: true. */
  once?: boolean;
  /** Fraction of the element that must be visible to trigger. */
  threshold?: number;
  rootMargin?: string;
}

/**
 * Lightweight IntersectionObserver hook. Returns a ref to attach and a boolean
 * that flips to true when the element enters the viewport.
 */
export function useInView<T extends Element = HTMLDivElement>({
  once = true,
  threshold = 0.3,
  rootMargin = '0px',
}: Options = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No IntersectionObserver (or already triggered) → show immediately.
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return { ref, inView };
}
