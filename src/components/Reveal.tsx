import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/** One-shot entrance reveal. Animates opacity and transform only. */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const style = { '--d': `${delay}ms` } as CSSProperties;
  return (
    <div ref={ref} style={style} className={`reveal ${inView ? 'is-in' : ''} ${className}`}>
      {children}
    </div>
  );
}
