import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { profile } from '../data/portfolioData';

export default function IntroSequence({ onComplete }) {
  const overlayRef = useRef(null);
  const lettersRef = useRef([]);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      tl.fromTo(
        lettersRef.current,
        { y: 26, opacity: 0, rotateX: -35, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 0.42,
          stagger: 0.08,
          ease: 'back.out(1.7)',
        }
      )
        .to(
          lettersRef.current,
          {
            y: 4,
            duration: 0.12,
            stagger: 0.03,
            yoyo: true,
            repeat: 1,
            ease: 'power1.inOut',
          },
          '+=0.08'
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            opacity: 0.96,
            duration: 0.65,
            ease: 'power3.inOut',
          },
          '+=0.15'
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  const letters = profile.introWord.split('');

  return (
    <div
      ref={overlayRef}
      onClick={onComplete}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F6DEBA] cursor-pointer select-none"
      aria-label="Intro animation — click to skip"
    >
      <div className="flex items-center gap-2 sm:gap-3.5" style={{ perspective: '700px' }}>
        {letters.map((char, idx) => (
          <div
            key={`${char}-${idx}`}
            ref={(el) => {
              lettersRef.current[idx] = el;
            }}
            className="w-11 h-12 sm:w-16 sm:h-18 md:w-20 md:h-22 rounded-2xl bg-[#FFF8EB] border-2 border-rust/25 shadow-[0_6px_0_#71351F,0_14px_26px_-10px_rgba(58,29,19,0.3)] flex items-center justify-center"
          >
            <span className="font-serif font-bold text-2xl sm:text-4xl md:text-5xl text-chocolate">
              {char}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-8 font-hand text-xl sm:text-2xl text-rust/80">
        turning rabbit holes into web apps...
      </p>
      <span className="mt-3 text-[11px] uppercase tracking-[0.22em] text-rust/50">
        Click anywhere to skip
      </span>
    </div>
  );
}
