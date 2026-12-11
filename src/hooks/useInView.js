import { useEffect, useRef, useState } from 'react';

/**
 * Observe when an element enters the viewport once, triggering scroll-based animations.
 *
 * @param {object} [options]
 * @param {number} [options.threshold=0.12]
 * @param {string} [options.rootMargin='0px 0px -40px 0px']
 * @returns {[import('react').RefObject, boolean]}
 */
export function useInView({ threshold = 0.12, rootMargin = '0px 0px -40px 0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (isVisible) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin]);

  return [ref, isVisible];
}
