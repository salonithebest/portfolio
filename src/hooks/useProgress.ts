import { useEffect, useState, type RefObject } from 'react';

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Scroll progress (0 → 1) for an element.
 * - 'hero': progress across the element's own height (0 at top, 1 once scrolled past it).
 * - 'pin':  progress across the pinned scroll distance (offsetHeight − viewport).
 * Updates are rAF-throttled and cleaned up on unmount.
 */
export function useProgress(
  ref: RefObject<HTMLElement | null>,
  mode: 'hero' | 'pin',
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const range = mode === 'hero' ? el.offsetHeight : el.offsetHeight - window.innerHeight;
      const next = range <= 0 ? 0 : clamp(-rect.top / range);
      setProgress((prev) => (Math.abs(prev - next) > 0.001 ? next : prev));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, mode]);

  return progress;
}
