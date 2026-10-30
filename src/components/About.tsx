import { useRef, type CSSProperties } from 'react';
import { profile } from '../data/profile';
import { useProgress } from '../hooks/useProgress';
import { useReducedMotion } from '../hooks/useMedia';
import Reveal from './Reveal';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const p = useProgress(ref, 'pin');

  const words = profile.aboutHeading.join(' ').split(' ');
  const bodyOpacity = reduced ? 1 : Math.min(1, Math.max(0, (p - 0.55) * 2.6));

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div ref={ref} className={`about-pin ${reduced ? 'about-pin--static' : ''}`}>
        <div className="about-stage">
          <p className="eyebrow mono">04 — About</p>
          <h2 id="about-title" className="about-title">
            {words.map((w, i) => {
              const local = reduced ? 1 : Math.min(1, Math.max(0, p * (words.length + 2) - i));
              return (
                <span key={`${w}-${i}`} className="about-word" style={{ '--lit': local.toFixed(3) } as CSSProperties}>
                  {w}{' '}
                </span>
              );
            })}
          </h2>
          <p className="about-body" style={{ opacity: bodyOpacity }}>{profile.aboutBody}</p>
        </div>
      </div>

      <div className="about-details">
        <Reveal>
          <p className="eyebrow mono">Experience</p>
          <ol className="timeline">
            {profile.experience.map((job) => (
              <li key={job.org} className="timeline-item">
                <div>
                  <p className="mono timeline-when">{job.when || 'Vocational training'}</p>
                  <h3 className="timeline-label">{job.role}</h3>
                  <p className="timeline-org">{job.org}</p>
                  <ul className="timeline-points">
                    {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow mono">Education</p>
          <ol className="timeline">
            {profile.education.map((ed) => (
              <li key={ed.degree} className="timeline-item">
                <div>
                  <p className="mono timeline-when">{ed.when}{ed.note ? ` · ${ed.note}` : ''}</p>
                  <h3 className="timeline-label">{ed.degree}</h3>
                  <p className="timeline-org">{ed.school}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={200}>
          <p className="eyebrow mono">Currently exploring</p>
          <ul className="exploring">
            {profile.exploring.map((e) => <li key={e} className="mono">{e}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
