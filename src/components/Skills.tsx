import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { profile } from '../data/profile';
import Reveal from './Reveal';

export default function Skills() {
  const groups = profile.skillGroups;
  const [active, setActive] = useState(0);
  const current = groups[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + groups.length) % groups.length;
    setActive(next);
    document.getElementById(`skill-tab-${next}`)?.focus();
  };

  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <Reveal>
        <p className="eyebrow mono">05 — Toolkit</p>
        <h2 id="skills-title" className="section-title">Tech I<br />use daily.</h2>
      </Reveal>

      <div className="skills-grid">
        <div className="skills-tabs" role="tablist" aria-orientation="vertical" aria-label="Skill groups">
          {groups.map((g, i) => (
            <button
              key={g.id}
              id={`skill-tab-${i}`}
              role="tab"
              aria-selected={i === active}
              aria-controls="skills-panel"
              tabIndex={i === active ? 0 : -1}
              className={`skill-tab ${i === active ? 'is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              onKeyDown={onKey}
              data-cursor="hover"
            >
              <span className="mono">{g.id} /</span>
              <span className="skill-tab-name">{g.name}</span>
            </button>
          ))}
        </div>

        <div id="skills-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`} className="skills-panel" key={current.id}>
          <p className="skills-count mono">{String(current.items.length).padStart(2, '0')} tools</p>
          <ul className="skill-chips">
            {current.items.map((item, i) => (
              <li key={item} className="skill-chip" style={{ '--i': i } as CSSProperties}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
