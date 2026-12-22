import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Compass } from 'lucide-react';
import { journeyItems, archMarqueeItems } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const dotColors = {
  'burnt-orange': 'bg-burnt-orange',
  amber: 'bg-amber',
  terracotta: 'bg-terracotta',
  golden: 'bg-golden',
  rust: 'bg-rust',
  chocolate: 'bg-chocolate',
};

export default function ExperienceSection() {
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.4,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  const repeatedArch = [...archMarqueeItems, ...archMarqueeItems, ...archMarqueeItems, ...archMarqueeItems];

  return (
    <section
      id="journey"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-cream via-[#F5DCBA] to-peach/55 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF7E8] border border-rust/15 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-rust">
            <Compass className="w-3.5 h-3.5 text-burnt-orange" />
            The Path So Far
          </span>
          <h2 className="mt-4 font-serif font-bold tracking-[-0.03em] text-chocolate text-[clamp(2.25rem,4.6vw,3.6rem)] leading-[1.08]">
            My{' '}
            <span className="italic text-burnt-orange text-highlight">journey</span>{' '}
            so far.
          </h2>
          <p className="mt-3 text-[16px] text-chocolate/75">
            From Reliance Industries training and B.Sc. IT (8.65/10) to full-time MERN
            development at Palm Infotech, national hackathon rankings, and teaching online.
          </p>
        </motion.div>

        {/* Scroll-drawn timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-0">
          {/* Background vertical line */}
          <div
            className="absolute left-[11px] sm:left-1/2 sm:-translate-x-1/2 top-2 bottom-2 w-[3px] rounded-full bg-rust/18"
            aria-hidden="true"
          />
          {/* Animated progress line */}
          <div
            ref={progressLineRef}
            className="origin-top absolute left-[11px] sm:left-1/2 sm:-translate-x-1/2 top-2 bottom-2 w-[3px] rounded-full bg-burnt-orange"
            aria-hidden="true"
          />

          <div className="space-y-9 sm:space-y-12">
            {journeyItems.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="relative grid grid-cols-1 sm:grid-cols-2 sm:gap-12 items-center"
                >
                  {/* Node dot */}
                  <span
                    className={`absolute -left-[27px] sm:left-1/2 sm:-translate-x-1/2 top-6 sm:top-1/2 sm:-translate-y-1/2 w-5 h-5 rounded-full ${
                      dotColors[item.accent] || 'bg-burnt-orange'
                    } border-4 border-cream shadow-[0_2px_8px_rgba(58,29,19,0.28)] z-10`}
                    aria-hidden="true"
                  />

                  <div
                    className={`${
                      isLeft
                        ? 'sm:col-start-1 sm:text-right'
                        : 'sm:col-start-2 sm:text-left'
                    }`}
                  >
                    <div className="paper-card rounded-2xl p-5 sm:p-6 hover:-translate-y-1 transition-transform duration-200">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? 'sm:justify-end' : 'sm:justify-start'
                        }`}
                      >
                        <span className="px-2.5 py-0.5 rounded-full bg-amber/22 text-rust text-[11.5px] font-bold uppercase tracking-wider">
                          {item.tag}
                        </span>
                        <span className="text-[12.5px] font-mono text-chocolate/65">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif font-bold text-[20px] sm:text-[22px] leading-snug text-chocolate m-0">
                        {item.title}
                      </h3>
                      <div
                        className={`mt-2 flex items-center gap-2.5 ${
                          isLeft ? 'sm:justify-end' : 'sm:justify-start'
                        }`}
                      >
                        {item.logo && (
                          <span className="inline-flex items-center px-2 py-1 rounded-lg bg-[#FFFDF8] border border-rust/12 shrink-0">
                            <img
                              src={item.logo}
                              alt={item.org}
                              className="h-6 sm:h-7 w-auto object-contain mix-blend-multiply"
                            />
                          </span>
                        )}
                        <p className="text-[13.5px] font-semibold text-burnt-orange m-0">
                          {item.org}
                        </p>
                      </div>
                      <p className="mt-2.5 text-[14.5px] leading-[1.68] text-chocolate/80 m-0">
                        {item.description}
                      </p>

                      {item.link && (
                        <div className={`mt-3.5 ${isLeft ? 'sm:flex sm:justify-end' : ''}`}>
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[13px] font-semibold text-chocolate hover:text-burnt-orange transition-colors"
                          >
                            <span>Learn more</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Golden curved marquee strip (matches reference golden band) */}
      <div className="mt-20 -mx-6 marquee-track bg-golden text-chocolate py-4 border-y-2 border-chocolate/15 shadow-sm rotate-[-1deg]">
        <div className="marquee-left flex items-center gap-8 pr-8">
          {repeatedArch.map((word, idx) => (
            <span
              key={`arch-${word}-${idx}`}
              className="inline-flex items-center gap-8 font-serif font-bold text-[19px] sm:text-[23px] tracking-[0.04em] whitespace-nowrap"
            >
              <span>{word}</span>
              <span className="text-burnt-orange">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
