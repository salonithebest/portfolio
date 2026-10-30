import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useMedia';

/** A terminal that types itself out once it scrolls into view. */
export default function Terminal() {
  const { ref, inView } = useInView<HTMLElement>(0.35);
  const reduced = useReducedMotion();
  const lines = profile.terminal;
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (reduced) { setLine(lines.length); return; }
    if (!inView) return;
    if (line >= lines.length) return;
    const target = lines[line].text;
    if (chars < target.length) {
      const t = window.setTimeout(() => setChars((c) => c + 1), lines[line].type === 'cmd' ? 42 : 12);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => { setLine((l) => l + 1); setChars(0); }, 380);
    return () => window.clearTimeout(t);
  }, [inView, line, chars, lines, reduced]);

  const shown = reduced ? lines.length : line;

  return (
    <section ref={ref} className="terminal-section" aria-label="Terminal introduction">
      <div className="terminal" role="img" aria-label="Terminal showing Saloni Singh's short introduction">
        <div className="terminal-bar">
          <span /><span /><span />
          <p className="mono">saloni — zsh — 80×24</p>
        </div>
        <div className="terminal-body">
          {lines.slice(0, shown).map((l, i) => (
            <p key={i} className={l.type === 'cmd' ? 'cmd' : 'out'}>
              {l.type === 'cmd' ? <><span className="prompt">➜ ~</span> {l.text}</> : l.text}
            </p>
          ))}
          {!reduced && line < lines.length && (
            <p className={lines[line].type === 'cmd' ? 'cmd' : 'out'}>
              {lines[line].type === 'cmd' && <span className="prompt">➜ ~ </span>}
              {lines[line].text.slice(0, chars)}
              <span className="caret" />
            </p>
          )}
          {(reduced || line >= lines.length) && <p className="cmd"><span className="prompt">➜ ~</span> <span className="caret" /></p>}
        </div>
      </div>
    </section>
  );
}
