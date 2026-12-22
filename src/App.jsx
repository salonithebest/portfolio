import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import IntroSequence from './components/IntroSequence';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SectionMarquee from './components/SectionMarquee';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import TechnicalToolkit from './components/TechnicalToolkit';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MatchaScrollCompanion from './components/MatchaScrollCompanion';
import { navLinks } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(() => {
    try {
      return sessionStorage.getItem('saloni-intro-seen') === '1';
    } catch {
      return false;
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState('daylight');

  const handleIntroComplete = () => {
    setIntroDone(true);
    try {
      sessionStorage.setItem('saloni-intro-seen', '1');
    } catch {
      // ignore storage errors
    }
  };

  // Apply warm lamplight theme attribute on <html>
  useEffect(() => {
    if (theme === 'lamplight') {
      document.documentElement.setAttribute('data-theme', 'lamplight');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);

  // Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Scroll-spy for active navbar pill
  useEffect(() => {
    const ids = navLinks.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {!introDone && <IntroSequence onComplete={handleIntroComplete} />}

      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--ink-primary)] overflow-x-clip">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'daylight' ? 'lamplight' : 'daylight'))
          }
        />

        <MatchaScrollCompanion activeSection={activeSection} />

        <main>
          <HeroSection introDone={introDone} />
          <SectionMarquee />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <TechnicalToolkit />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
