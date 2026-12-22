import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, LampDesk } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { profile, navLinks } from '../data/portfolioData';

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 bg-[var(--bg-base)]/88 backdrop-blur-md border-b border-rust/10 shadow-[0_6px_24px_-16px_rgba(58,29,19,0.22)]'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Left: Monogram + Name */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3 group shrink-0"
          aria-label={`${profile.name} — Back to top`}
        >
          <span className="relative w-9 h-9 flex items-center justify-center">
            <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
              <defs>
                <linearGradient id="ssGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#C94D20" />
                  <stop offset="100%" stopColor="#71351F" />
                </linearGradient>
              </defs>
              <path
                d="M11 8 C6 12, 8 19, 15 20 C21 21, 22 28, 16 32 C12 34, 7 32, 6 28"
                fill="none"
                stroke="#3A1D13"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <path
                d="M31 10 C25 7, 19 12, 21 17 C23 22, 33 21, 32 28 C31 33, 24 35, 19 31"
                fill="none"
                stroke="url(#ssGrad)"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <circle cx="33" cy="8" r="2.2" fill="#E99A37" />
            </svg>
          </span>
          <span className="hidden sm:block h-5 w-px bg-rust/25" aria-hidden="true" />
          <span className="font-semibold text-[15px] tracking-tight text-chocolate group-hover:text-burnt-orange transition-colors">
            {profile.name}
          </span>
        </a>

        {/* Center/Right Nav + Socials */}
        <div className="hidden md:flex items-center gap-4">
          <nav aria-label="Primary navigation" className="flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-cream'
                      : 'text-chocolate/80 hover:text-burnt-orange'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-burnt-orange shadow-[0_6px_14px_-6px_rgba(201,77,32,0.55)] -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <span className="h-5 w-px bg-rust/25" aria-hidden="true" />

          <div className="flex items-center gap-2">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full bg-peach/40 border border-rust/20 flex items-center justify-center text-chocolate hover:bg-burnt-orange hover:text-cream hover:border-burnt-orange transition-all duration-200"
            >
              <GithubIcon className="w-[17px] h-[17px]" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-peach/40 border border-rust/20 flex items-center justify-center text-chocolate hover:bg-burnt-orange hover:text-cream hover:border-burnt-orange transition-all duration-200"
            >
              <LinkedinIcon className="w-[17px] h-[17px]" />
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'lamplight' ? 'Switch to Daylight' : 'Switch to Lamplight'}
              aria-label={theme === 'lamplight' ? 'Switch to daylight theme' : 'Switch to warm lamplight theme'}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer ${
                theme === 'lamplight'
                  ? 'bg-amber/40 border-burnt-orange/40 text-chocolate'
                  : 'bg-peach/30 border-rust/20 text-chocolate/80 hover:bg-amber/30 hover:text-chocolate'
              }`}
            >
              <LampDesk className="w-[17px] h-[17px]" />
            </button>
          </div>
        </div>

        {/* Mobile buttons */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle warm lamplight theme"
            className="w-9 h-9 rounded-full bg-peach/40 border border-rust/20 flex items-center justify-center text-chocolate cursor-pointer"
          >
            <LampDesk className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-9 h-9 rounded-full bg-burnt-orange text-cream flex items-center justify-center cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-2 rounded-2xl bg-[#FFF6E6]/95 backdrop-blur-md border border-rust/15 shadow-xl p-4"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`px-4 py-2.5 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-burnt-orange text-cream'
                        : 'text-chocolate hover:bg-peach/40'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-3 pt-3 border-t border-rust/15 flex items-center justify-center gap-3">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-peach/40 text-chocolate text-sm font-medium"
              >
                <GithubIcon className="w-4 h-4" /> GitHub
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-peach/40 text-chocolate text-sm font-medium"
              >
                <LinkedinIcon className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
