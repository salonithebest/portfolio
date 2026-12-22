import { Sparkles } from 'lucide-react';
import { marqueeItems } from '../data/portfolioData';

export default function SectionMarquee() {
  const repeated = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-label="Core stack marquee"
      className="relative py-8 sm:py-10 bg-cream overflow-hidden select-none"
    >
      {/* Back ribbon (chocolate, slight opposite tilt) */}
      <div className="marquee-track -mx-6 -rotate-[1.6deg] bg-chocolate text-cream/90 py-3 border-y border-chocolate/20 shadow-sm">
        <div className="marquee-right flex items-center gap-7 pr-7">
          {repeated.map((item, idx) => (
            <span
              key={`back-${item}-${idx}`}
              className="inline-flex items-center gap-7 font-serif italic text-[17px] sm:text-[20px] tracking-wide whitespace-nowrap"
            >
              <span>{item}</span>
              <Sparkles className="w-4 h-4 text-golden shrink-0" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Front ribbon (burnt orange, overlapping forward tilt) */}
      <div className="marquee-track -mx-6 -mt-5 rotate-[1.4deg] bg-burnt-orange text-cream py-3.5 border-y-2 border-chocolate/15 shadow-[0_10px_24px_-12px_rgba(58,29,19,0.45)]">
        <div className="marquee-left flex items-center gap-8 pr-8">
          {repeated.map((item, idx) => (
            <span
              key={`front-${item}-${idx}`}
              className="inline-flex items-center gap-8 font-serif font-semibold text-[18px] sm:text-[22px] tracking-[0.04em] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-2 h-2 rounded-full bg-golden shrink-0" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
