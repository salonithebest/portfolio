import { useRef, type CSSProperties } from 'react';
import { projects, type Project } from '../data/projects';
import { useProgress } from '../hooks/useProgress';
import { useReducedMotion } from '../hooks/useMedia';

function Art({ art }: { art: Project['art'] }) {
  switch (art) {
    case 'tripnest':
      return (
        <div className="art art-tripnest" aria-hidden="true">
          <span className="orbit o1" /><span className="orbit o2" /><span className="orbit o3" />
          <span className="pin p1" /><span className="pin p2" /><span className="pin p3" />
        </div>
      );
    case 'creator':
      return (
        <div className="art art-creator" aria-hidden="true">
          <div className="bars">
            {[38, 62, 46, 84, 58, 94, 70].map((h, i) => (
              <span key={i} style={{ '--h': `${h}%`, '--d': `${i * 90}ms` } as CSSProperties} />
            ))}
          </div>
        </div>
      );
    case 'luxe':
      return (
        <div className="art art-luxe" aria-hidden="true">
          <span className="art-serif">Luxe</span>
          <span className="gold-orb" />
          <span className="gold-rule" />
        </div>
      );
    case 'surti':
      return (
        <div className="art art-surti" aria-hidden="true">
          <span className="disc d1" /><span className="disc d2" /><span className="disc d3" />
        </div>
      );
    case 'rental':
      return (
        <div className="art art-rental" aria-hidden="true">
          <span className="road" />
          <span className="dash dash1" /><span className="dash dash2" /><span className="dash dash3" />
          <span className="car">▮▮</span>
        </div>
      );
    case 'golghar':
      return (
        <div className="art art-golghar" aria-hidden="true">
          <span className="arc a1" /><span className="arc a2" /><span className="arc a3" />
        </div>
      );
  }
}

/** Big letters that rise one by one whenever the project changes. */
function RiseTitle({ text }: { text: string }) {
  return (
    <>
      {text.split('').map((ch, i) => (
        <span key={`${text}-${i}`} className="rise-char" style={{ '--i': i } as CSSProperties}>
          {ch === ' ' ? '\u00a0' : ch}
        </span>
      ))}
    </>
  );
}

export default function ProjectShowcase() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const progress = useProgress(ref, 'pin');
  const count = projects.length;
  const index = reduced ? 0 : Math.min(count - 1, Math.floor(progress * count * 0.999));
  const active = projects[index];

  if (reduced) {
    return (
      <section id="work" className="showcase showcase--static" aria-labelledby="work-title">
        <p className="eyebrow mono">01 — Projects</p>
        <h2 id="work-title" className="showcase-heading">Things I have built.</h2>
        {projects.map((p) => (
          <article key={p.number} className={`show-static ${p.light ? 'is-light' : ''}`} style={{ background: p.bg }}>
            <div className="show-static-media"><Art art={p.art} /></div>
            <div className="show-static-body">
              <p className="mono">{p.number} / {p.category}</p>
              <h3 className="show-title-static">{p.title}</h3>
              <p>{p.description}</p>
              <p className="mono show-status">{p.status}</p>
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="work"
      className="showcase"
      style={{ height: `${count * 100}vh` }}
      aria-labelledby="work-title"
    >
      <div
        className={`showcase-stage ${active.light ? 'is-light' : ''}`}
        style={{ '--stage-bg': active.bg } as CSSProperties}
      >
        <h2 id="work-title" className="sr-only">Projects</h2>

        <div className="showcase-left">
          <p className="eyebrow mono">01 — Projects</p>
          <p className="show-counter mono" aria-live="polite">
            {String(index + 1).padStart(2, '0')}<span> / {String(count).padStart(2, '0')}</span>
          </p>

          <h3 key={active.number} className="show-title" aria-label={active.title}>
            <RiseTitle text={active.title} />
          </h3>

          <div key={`d-${active.number}`} className="show-info">
            <p className="mono show-cat">{active.category}</p>
            <p className="show-desc">{active.description}</p>
            <p className="mono show-status">{active.status}</p>
            <ul className="tags">
              {active.tech.map((t) => <li key={t} className="mono">{t}</li>)}
            </ul>
          </div>

          <ol className="show-dots" aria-hidden="true">
            {projects.map((p, i) => (
              <li key={p.number} className={i === index ? 'is-on' : ''}>
                <span className="mono">{p.number}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="showcase-right">
          <div key={active.number} className="show-media">
            <Art art={active.art} />
          </div>
          <span className="show-bigno" aria-hidden="true">{active.number}</span>
        </div>

        <div className="show-progress" aria-hidden="true">
          <i style={{ transform: `scaleY(${(index + 1) / count})` }} />
        </div>
      </div>
    </section>
  );
}
