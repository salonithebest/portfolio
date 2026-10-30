import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { profile } from '../data/profile';
import { useProgress } from '../hooks/useProgress';
import { useReducedMotion } from '../hooks/useMedia';

const year = new Date().getFullYear();

function Letters({ text, offset }: { text: string; offset: number }) {
  return (
    <>
      {text.split('').map((ch, i) => (
        <span key={i} className="letter" style={{ '--i': offset + i } as CSSProperties} data-ch={ch}>
          {ch}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const progress = useProgress(ref, 'hero');

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
  };

  return (
    <section
      ref={ref}
      id="top"
      className="hero"
      style={{ '--p': reduced ? 0 : progress.toFixed(3) } as CSSProperties}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-name"
    >
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-top">
        <span className="chip mono">
          <i aria-hidden="true" />
          {profile.availability}
        </span>
        <span className="mono hero-index">Portfolio · {year}</span>
      </div>

      <h1 id="hero-name" className="hero-name">
        <span className="hero-line hero-line--first">
          <span className="sr-only">{profile.firstName}</span>
          <span aria-hidden="true"><Letters text={profile.firstName} offset={0} /></span>
        </span>
        <span className="hero-line hero-line--outline">
          <span className="sr-only">{profile.lastName}</span>
          <span aria-hidden="true"><Letters text={profile.lastName} offset={profile.firstName.length} /></span>
        </span>
        <span className="hero-sub">{profile.heroTitle}</span>
      </h1>

      <div className="hero-orb" aria-hidden="true">
        <div className="orb-sphere" />
        <div className="orb-ring orb-ring--a" />
        <div className="orb-ring orb-ring--b" />
        <div className="orb-shadow" />
      </div>

      <div className="hero-foot">
        <p className="hero-role mono">{profile.role}</p>
        <p className="hero-quote">
          {profile.heroLines.map((line, i) => (
            <span key={line} className="hero-quote-line" style={{ '--i': i + 6 } as CSSProperties}>
              {line}
            </span>
          ))}
        </p>
      </div>

      <a href="#work" className="scroll-cue mono" data-cursor="hover">
        Scroll to explore <span className="scroll-cue-arrow" aria-hidden="true">↓</span>
      </a>
      <p className="hero-meta mono">{profile.location} · © {year}</p>
    </section>
  );
}
