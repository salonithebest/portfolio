import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useMedia';

/** Counts a number up once visible. */
function useCountUp(target: number, active: boolean, reduced: boolean) {
  const [value, setValue] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced) { setValue(target); return; }
    if (!active) return;
    const start = performance.now();
    const duration = 1600;
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(eased * target));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target, reduced]);
  return value;
}

export default function Hackathon() {
  const { ref, inView } = useInView<HTMLElement>(0.3);
  const reduced = useReducedMotion();
  const h = profile.hackathon;
  const count = useCountUp(50, inView, reduced);

  return (
    <section ref={ref} id="hackathon" className="hackathon" aria-labelledby="hackathon-title">
      <p className="eyebrow mono">02 — Hackathon</p>
      <div className="hackathon-grid">
        <div className="hackathon-number" aria-hidden="true">
          <span className="top">Top</span>
          <span className="num">{count}</span>
        </div>
        <div className="hackathon-copy">
          <h2 id="hackathon-title" className="hackathon-title">
            {h.resultNote} at {h.event}.
          </h2>
          <p className="hackathon-project mono">Project — {h.project}</p>
          <p className="hackathon-desc">{h.description}</p>
          <a href={h.url} target="_blank" rel="noreferrer noopener" className="btn btn--accent" data-cursor="hover">
            View the hackathon <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
