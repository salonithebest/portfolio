import { useEffect } from 'react';

/**
 * Tracks scroll velocity and writes it to --vel on <html> (-1 … 1).
 * The loop only runs while the page is moving, then settles to 0.
 */
export function useScrollVelocity() {
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    let v = 0;
    let frame = 0;

    const tick = () => {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      v += (delta - v) * 0.18;
      const settled = Math.abs(v) < 0.05;
      root.style.setProperty('--vel', settled ? '0' : Math.max(-1, Math.min(1, v / 40)).toFixed(3));
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
