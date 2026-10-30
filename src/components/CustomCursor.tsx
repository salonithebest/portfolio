import { useEffect, useRef } from 'react';

/**
 * Desktop-only cursor. Only mounted for fine pointers with motion allowed.
 * Purely decorative: aria-hidden, pointer-events none, and the native
 * cursor is kept on text inputs.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    const root = document.documentElement;
    root.classList.add('cursor-on');
    const dot = dotRef.current;
    if (!dot) return;

    let x = -100, y = -100, cx = -100, cy = -100, frame = 0;

    const tick = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.classList.toggle('is-text', (e.target as HTMLElement).closest('p,h1,h2,h3,li,span') !== null && !(e.target as HTMLElement).closest('a,button'));
    };
    const onOver = (e: PointerEvent) => {
      const interactive = (e.target as HTMLElement).closest('a,button,[data-cursor="hover"]');
      dot.classList.toggle('is-hover', !!interactive);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      root.classList.remove('cursor-on');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={dotRef} className="cursor" aria-hidden="true" />;
}
