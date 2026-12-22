import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, FileText } from 'lucide-react';
import { profile } from '../data/portfolioData';
import DecorativeElements from './DecorativeElements';
import DeveloperIllustration from './DeveloperIllustration';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ introDone = true }) {
  const sectionRef = useRef(null);
  const bgWordRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Parallax for oversized background word
      if (bgWordRef.current) {
        gsap.to(bgWordRef.current, {
          yPercent: 18,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // Parallax for sticky notes
      const items = sectionRef.current.querySelectorAll('[data-parallax]');
      items.forEach((el) => {
        const factor = parseFloat(el.getAttribute('data-parallax') || '0.15');
        gsap.to(el, {
          y: -140 * factor,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full hero-backdrop overflow-hidden flex flex-col justify-between pt-24 sm:pt-28"
    >
      {/* Sunlight beam */}
      <div
        className="sunlight-beam absolute -top-24 -left-24 w-[62%] h-[68%] pointer-events-none"
        aria-hidden="true"
      />

      {/* Organic warm peach edge waves matching Vedraj's hero */}
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M0,0 L210,0 C170,150 40,210 110,370 C170,510 50,620 190,800 L0,800 Z"
          fill="#EBB88D"
          opacity="0.34"
        />
        <path
          d="M1440,0 L1250,0 C1280,140 1390,220 1340,390 C1290,540 1400,660 1240,800 L1440,800 Z"
          fill="#EBB88D"
          opacity="0.32"
        />
        <path
          d="M0,660 C220,620 380,740 720,700 C1040,660 1260,720 1440,650 L1440,800 L0,800 Z"
          fill="#E9B487"
          opacity="0.28"
        />
      </svg>

      {/* Floating pinned sticky notes, code polaroid & bird */}
      <DecorativeElements />

      {/* Center Editorial Content */}
      <div className="relative z-30 max-w-4xl mx-auto px-5 sm:px-8 text-center pt-4 sm:pt-8">
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-bold tracking-[-0.03em] text-chocolate text-[clamp(2.65rem,6.4vw,5.15rem)] leading-[1.03]"
        >
          <span className="block">{profile.heroHeadline.line1}</span>
          <span className="block">{profile.heroHeadline.line2}</span>
          <span className="relative inline-block italic text-burnt-orange mt-1">
            <span className="relative z-10">{profile.heroHeadline.highlight}</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.55, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="origin-left absolute left-[-6px] right-[-6px] bottom-[0.06em] h-[0.22em] rounded-full bg-golden/80 -z-0"
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
          className="mt-6 max-w-[610px] mx-auto text-[15px] sm:text-[17px] leading-[1.68] text-chocolate/80 font-medium"
        >
          {profile.heroDescription}
        </motion.p>

        {/* 3 Action Pills matching screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5"
        >
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-burnt-orange text-cream font-semibold text-[14.5px] shadow-[0_12px_24px_-10px_rgba(201,77,32,0.7)] hover:bg-[#b54118] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <span>Explore My Work</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center px-6 py-3 rounded-full bg-peach/65 hover:bg-peach text-chocolate font-semibold text-[14.5px] border border-rust/20 backdrop-blur-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            Contact Me
          </button>

          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFF7E8]/85 hover:bg-[#FFF7E8] text-chocolate font-semibold text-[14.5px] border border-rust/20 shadow-[0_6px_14px_-10px_rgba(58,29,19,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <FileText className="w-4 h-4 text-burnt-orange" />
            <span>My Resume</span>
          </a>
        </motion.div>

        {/* Subtle Experience Logo Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.54, duration: 0.6 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust/70 mr-1">
            Experience
          </span>
          {profile.companies.map((company) => (
            <div
              key={company.name}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FFF8EC]/80 border border-rust/18 backdrop-blur-sm shadow-[0_4px_12px_-8px_rgba(58,29,19,0.25)]"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="h-5 sm:h-6 w-auto object-contain mix-blend-multiply"
              />
              <span className="h-3.5 w-px bg-rust/20" aria-hidden="true" />
              <span className="text-[11.5px] font-semibold text-chocolate/80 whitespace-nowrap">
                {company.role}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Lower layer: Oversized background typography + Girl Developer Desk Illustration */}
      <div className="relative w-full mt-8 sm:mt-4 pt-6 sm:pt-10 flex flex-col items-center justify-end">
        {/* Oversized Resourceful word */}
        <div
          ref={bgWordRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[86px] sm:bottom-[104px] md:bottom-[116px] flex justify-center overflow-hidden pointer-events-none select-none z-0"
        >
          <span className="font-serif font-extrabold tracking-[-0.04em] text-[#C94D20]/[0.26] text-[clamp(4.4rem,16vw,15rem)] leading-[0.86] whitespace-nowrap">
            {profile.bgWord}
          </span>
        </div>

        {/* Desk Scene */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 w-full px-3 sm:px-6"
        >
          <DeveloperIllustration startAnimation={introDone} />
        </motion.div>
      </div>
    </section>
  );
}
