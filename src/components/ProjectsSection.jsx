import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Radio, ArrowUpRight, Sparkles } from 'lucide-react';
import { projects } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function ProjectArtwork({ type }) {
  switch (type) {
    case 'tripnest':
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#F6DFC0" />
          <circle cx="450" cy="68" r="46" fill="#E99A37" opacity="0.32" />
          {/* Curved flight route */}
          <path d="M54 185 C150 65, 290 60, 462 120" fill="none" stroke="#C94D20" strokeWidth="3.2" strokeDasharray="8 7" strokeLinecap="round" />
          <circle cx="54" cy="185" r="8" fill="#3A1D13" />
          <circle cx="242" cy="86" r="7" fill="#E99A37" stroke="#3A1D13" strokeWidth="2.5" />
          <circle cx="462" cy="120" r="10" fill="#C94D20" stroke="#3A1D13" strokeWidth="2.5" />
          {/* Soft hills */}
          <path d="M0 212 Q140 165 280 205 T560 185 L560 250 L0 250 Z" fill="#EBB689" opacity="0.7" />
          <path d="M0 226 Q180 194 350 226 T560 210 L560 250 L0 250 Z" fill="#B95B35" opacity="0.45" />
          {/* Itinerary card */}
          <g transform="translate(86,102)">
            <rect width="196" height="96" rx="14" fill="#FFF9EE" stroke="#3A1D13" strokeWidth="2.5" />
            <rect x="14" y="14" width="66" height="10" rx="5" fill="#C94D20" />
            <rect x="14" y="36" width="150" height="8" rx="4" fill="#3A1D13" opacity="0.2" />
            <rect x="14" y="54" width="128" height="8" rx="4" fill="#3A1D13" opacity="0.16" />
            <rect x="14" y="72" width="84" height="12" rx="6" fill="#E6B45D" opacity="0.8" />
          </g>
          {/* Paper plane */}
          <polygon points="352,72 396,86 364,96 360,108" fill="#FFF9EE" stroke="#3A1D13" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );
    case 'scamshield':
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#F2D7B4" />
          {/* Shield */}
          <path d="M168 42 L248 70 V126 C248 172 212 204 168 218 C124 204 88 172 88 126 V70 Z" fill="#3A1D13" stroke="#C94D20" strokeWidth="4" strokeLinejoin="round" />
          <path d="M168 62 L226 83 V125 C226 158 200 183 168 195 C136 183 110 158 110 125 V83 Z" fill="#C94D20" opacity="0.22" />
          <path d="M142 128 L160 146 L196 106" fill="none" stroke="#E6B45D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Risk score panel */}
          <g transform="translate(278,52)">
            <rect width="234" height="146" rx="16" fill="#FFF9EE" stroke="#3A1D13" strokeWidth="2.6" />
            <text x="20" y="34" fill="#71351F" fontSize="11" fontWeight="700" letterSpacing="1.5">RISK ANALYSIS · 0–100</text>
            <rect x="20" y="48" width="194" height="14" rx="7" fill="#F4C49B" />
            <rect x="20" y="48" width="142" height="14" rx="7" fill="#C94D20" />
            <text x="20" y="92" fill="#3A1D13" fontFamily="Georgia,serif" fontWeight="700" fontSize="28">74 / 100</text>
            <rect x="148" y="72" width="66" height="24" rx="12" fill="#E99A37" opacity="0.3" />
            <text x="181" y="88" textAnchor="middle" fill="#C94D20" fontSize="11" fontWeight="700">Flagged</text>
            <rect x="20" y="110" width="184" height="8" rx="4" fill="#3A1D13" opacity="0.16" />
            <rect x="20" y="126" width="142" height="8" rx="4" fill="#C94D20" opacity="0.45" />
          </g>
        </svg>
      );
    case 'airquality':
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#EFE4C9" />
          {/* Soft city skyline */}
          <rect x="44" y="140" width="46" height="110" rx="4" fill="#B95B35" opacity="0.25" />
          <rect x="98" y="108" width="56" height="142" rx="4" fill="#71351F" opacity="0.28" />
          <rect x="162" y="128" width="42" height="122" rx="4" fill="#C94D20" opacity="0.22" />
          <rect x="378" y="116" width="54" height="134" rx="4" fill="#7EA04E" opacity="0.3" />
          <rect x="442" y="92" width="64" height="158" rx="4" fill="#4F6E2B" opacity="0.26" />
          {/* Floating leaf waves */}
          <path d="M40 78 Q180 42 320 82 T520 56" fill="none" stroke="#7EA04E" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="8 6" />
          {/* Center AQI gauge card */}
          <g transform="translate(182,42)">
            <rect width="196" height="168" rx="20" fill="#FFF9EE" stroke="#3A1D13" strokeWidth="2.8" />
            <text x="98" y="34" textAnchor="middle" fill="#71351F" fontSize="11" fontWeight="700" letterSpacing="1.4">LIVE CPCB AQI</text>
            <circle cx="98" cy="94" r="42" fill="none" stroke="#EED0A7" strokeWidth="10" />
            <path d="M62 116 A42 42 0 1 1 134 74" fill="none" stroke="#6B8E3D" strokeWidth="10" strokeLinecap="round" />
            <text x="98" y="98" textAnchor="middle" fill="#3A1D13" fontFamily="Georgia,serif" fontWeight="700" fontSize="26">68</text>
            <text x="98" y="114" textAnchor="middle" fill="#6B8E3D" fontSize="10" fontWeight="700">GOOD</text>
            <rect x="34" y="138" width="128" height="18" rx="9" fill="#7EA04E" opacity="0.2" />
            <text x="98" y="151" textAnchor="middle" fill="#4F6E2B" fontSize="10" fontWeight="700">92 Tests Passing</text>
          </g>
        </svg>
      );
    case 'suratgym':
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#2D150D" />
          {/* Subtle grid */}
          <line x1="0" y1="84" x2="560" y2="84" stroke="#E6B45D" opacity="0.08" />
          <line x1="0" y1="168" x2="560" y2="168" stroke="#E6B45D" opacity="0.08" />
          {/* Swagger API panel */}
          <g transform="translate(46,38)">
            <rect width="468" height="174" rx="16" fill="#3A1D13" stroke="#71351F" strokeWidth="2.5" />
            <text x="24" y="34" fill="#E6B45D" fontFamily="monospace" fontSize="12" fontWeight="700">NestJS · TypeORM · MySQL · Swagger</text>
            {/* Endpoints */}
            <rect x="24" y="52" width="420" height="28" rx="8" fill="#FFF9EE" fillOpacity="0.08" />
            <rect x="32" y="58" width="52" height="16" rx="4" fill="#7EA04E" />
            <text x="58" y="69.5" textAnchor="middle" fill="#FFF9EE" fontSize="9.5" fontWeight="700">POST</text>
            <text x="96" y="70" fill="#F8E4C5" fontFamily="monospace" fontSize="11">/api/bookings/create</text>
            <text x="428" y="70" textAnchor="end" fill="#E6B45D" fontSize="10" fontWeight="600">Admin</text>

            <rect x="24" y="88" width="420" height="28" rx="8" fill="#FFF9EE" fillOpacity="0.08" />
            <rect x="32" y="94" width="52" height="16" rx="4" fill="#E99A37" />
            <text x="58" y="105.5" textAnchor="middle" fill="#2D150D" fontSize="9.5" fontWeight="700">GET</text>
            <text x="96" y="106" fill="#F8E4C5" fontFamily="monospace" fontSize="11">/api/attendance/daily</text>
            <text x="428" y="106" textAnchor="end" fill="#F4C49B" fontSize="10" fontWeight="600">Trainer</text>

            <rect x="24" y="124" width="420" height="28" rx="8" fill="#FFF9EE" fillOpacity="0.08" />
            <rect x="32" y="130" width="52" height="16" rx="4" fill="#C94D20" />
            <text x="58" y="141.5" textAnchor="middle" fill="#FFF9EE" fontSize="9.5" fontWeight="700">GET</text>
            <text x="96" y="142" fill="#F8E4C5" fontFamily="monospace" fontSize="11">/api/reports/summary</text>
            <text x="428" y="142" textAnchor="end" fill="#E6B45D" fontSize="10" fontWeight="600">Receptionist</text>
          </g>
        </svg>
      );
    case 'wavechat':
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#F6D9B6" />
          {/* Chat window */}
          <g transform="translate(88,28)">
            <rect width="384" height="194" rx="22" fill="#FFF9EE" stroke="#3A1D13" strokeWidth="2.8" />
            {/* Header */}
            <rect width="384" height="44" rx="22" fill="#3A1D13" />
            <rect y="24" width="384" height="20" fill="#3A1D13" />
            <circle cx="34" cy="22" r="10" fill="#E99A37" />
            <text x="54" y="26" fill="#FFF9EE" fontSize="13" fontWeight="700">WaveChat · Live Socket.io</text>
            <circle cx="352" cy="22" r="5" fill="#7EA04E" />
            {/* Incoming bubble */}
            <rect x="24" y="64" width="198" height="36" rx="16" fill="#F4C49B" opacity="0.65" />
            <text x="40" y="86" fill="#3A1D13" fontSize="12" fontWeight="600">Hey! Are we shipping today?</text>
            {/* Outgoing bubble */}
            <rect x="134" y="110" width="226" height="36" rx="16" fill="#C94D20" />
            <text x="152" y="132" fill="#FFF9EE" fontSize="12" fontWeight="600">Yes! Deployed with MongoDB ✓✓</text>
            {/* Typing pill */}
            <rect x="24" y="156" width="84" height="24" rx="12" fill="#F8E4C5" stroke="#71351F" strokeWidth="1.2" />
            <circle cx="48" cy="168" r="3.5" fill="#C94D20" />
            <circle cx="66" cy="168" r="3.5" fill="#E99A37" />
            <circle cx="84" cy="168" r="3.5" fill="#71351F" opacity="0.5" />
          </g>
        </svg>
      );
    case 'luxe':
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#EED1B0" />
          <circle cx="280" cy="128" r="96" fill="#FFF7E8" opacity="0.8" />
          {/* Arch frame */}
          <path d="M188 220 L188 106 A92 78 0 0 1 372 106 L372 220 Z" fill="none" stroke="#71351F" strokeWidth="2.5" opacity="0.45" />
          {/* Handbag illustration */}
          <path d="M242 118 C242 74, 318 74, 318 118" fill="none" stroke="#3A1D13" strokeWidth="8" strokeLinecap="round" />
          <path d="M214 118 L346 118 L334 206 C332 214, 326 218, 318 218 L242 218 C234 218, 228 214, 226 206 Z" fill="#C94D20" stroke="#3A1D13" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M214 118 L280 156 L346 118" fill="#B95B35" stroke="#3A1D13" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="270" y="146" width="20" height="22" rx="5" fill="#E6B45D" stroke="#3A1D13" strokeWidth="2.2" />
          <text x="64" y="68" fill="#3A1D13" opacity="0.6" fontFamily="Georgia,serif" fontStyle="italic" fontSize="22">Atelier</text>
          <text x="415" y="198" fill="#71351F" opacity="0.65" fontFamily="Georgia,serif" fontSize="18">No. 03</text>
        </svg>
      );
    case 'surti':
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#F6D8B4" />
          {/* Warm plate */}
          <circle cx="280" cy="134" r="88" fill="#FFF9EE" stroke="#3A1D13" strokeWidth="3" />
          <circle cx="280" cy="134" r="68" fill="#F8E4C5" stroke="#C94D20" strokeWidth="2" strokeDasharray="6 5" />
          {/* Steaming bites */}
          <rect x="234" y="122" width="38" height="36" rx="10" fill="#E99A37" stroke="#3A1D13" strokeWidth="2.6" />
          <rect x="286" y="114" width="40" height="40" rx="10" fill="#E6B45D" stroke="#3A1D13" strokeWidth="2.6" />
          <circle cx="272" cy="156" r="14" fill="#C94D20" stroke="#3A1D13" strokeWidth="2.4" />
          {/* Steam */}
          <path d="M254 96 C248 82, 260 76, 254 62" fill="none" stroke="#71351F" strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />
          <path d="M294 90 C288 76, 300 70, 294 56" fill="none" stroke="#71351F" strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />
          {/* Pin tags */}
          <g transform="translate(64,154)">
            <rect width="108" height="36" rx="18" fill="#3A1D13" />
            <text x="54" y="23" textAnchor="middle" fill="#F8E4C5" fontSize="13" fontWeight="600">Surat Local</text>
          </g>
          <g transform="translate(390,62)">
            <rect width="108" height="36" rx="18" fill="#C94D20" />
            <text x="54" y="23" textAnchor="middle" fill="#FFF9EE" fontSize="13" fontWeight="600">Locho &amp; More</text>
          </g>
        </svg>
      );
    case 'rental':
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#F3D8B8" />
          {/* Road */}
          <rect x="0" y="182" width="560" height="68" fill="#3A1D13" opacity="0.88" />
          <line x1="20" y1="216" x2="540" y2="216" stroke="#E6B45D" strokeWidth="4" strokeDasharray="24 22" strokeLinecap="round" />
          {/* Sun */}
          <circle cx="446" cy="70" r="36" fill="#E99A37" opacity="0.5" />
          {/* Minimal vintage car */}
          <g transform="translate(150,96)">
            <path d="M24 58 L64 16 C72 8, 86 6, 102 6 L178 6 C198 6, 214 16, 224 34 L242 58 L266 64 C276 66, 282 74, 282 84 L282 104 L6 104 L6 78 C6 66, 14 58, 24 58 Z" fill="#C94D20" stroke="#3A1D13" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M74 52 L92 22 L176 22 L202 52 Z" fill="#FFF7E8" stroke="#3A1D13" strokeWidth="2.6" strokeLinejoin="round" />
            <line x1="142" y1="22" x2="142" y2="52" stroke="#3A1D13" strokeWidth="2.6" />
            <circle cx="70" cy="102" r="24" fill="#2E1812" stroke="#3A1D13" strokeWidth="3" />
            <circle cx="70" cy="102" r="10" fill="#E6B45D" />
            <circle cx="218" cy="102" r="24" fill="#2E1812" stroke="#3A1D13" strokeWidth="3" />
            <circle cx="218" cy="102" r="10" fill="#E6B45D" />
          </g>
        </svg>
      );
    case 'golghar':
    default:
      return (
        <svg viewBox="0 0 560 250" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="560" height="250" fill="#F6E0BE" />
          {/* Golden field waves */}
          <path d="M0 178 Q140 132 280 170 T560 154 L560 250 L0 250 Z" fill="#E6B45D" opacity="0.65" />
          <path d="M0 202 Q180 172 360 204 T560 186 L560 250 L0 250 Z" fill="#B95B35" opacity="0.4" />
          {/* Wheat / Grain stalks */}
          <g stroke="#71351F" strokeWidth="3" fill="#E99A37" strokeLinecap="round">
            <line x1="210" y1="214" x2="210" y2="76" />
            <ellipse cx="198" cy="102" rx="10" ry="6" transform="rotate(-32 198 102)" />
            <ellipse cx="222" cy="102" rx="10" ry="6" transform="rotate(32 222 102)" />
            <ellipse cx="198" cy="126" rx="10" ry="6" transform="rotate(-32 198 126)" />
            <ellipse cx="222" cy="126" rx="10" ry="6" transform="rotate(32 222 126)" />
            <ellipse cx="210" cy="76" rx="7" ry="12" />
          </g>
          {/* Heritage stamp */}
          <g transform="translate(278,76)">
            <rect width="206" height="98" rx="16" fill="#FFF9EE" stroke="#3A1D13" strokeWidth="2.6" />
            <text x="20" y="38" fill="#3A1D13" fontFamily="Georgia,serif" fontWeight="700" fontSize="22">Golghar Rice</text>
            <text x="20" y="62" fill="#C94D20" fontSize="13" fontWeight="600">Premium Katarni · Mansuri</text>
            <rect x="20" y="74" width="96" height="10" rx="5" fill="#E6B45D" opacity="0.7" />
          </g>
        </svg>
      );
  }
}

function RetroForgeRadio({ activeIndex, onSelect }) {
  const active = projects[activeIndex] || projects[0];

  return (
    <div className="paper-card rounded-[28px] p-5 sm:p-6 border-2 border-rust/20 shadow-[0_24px_48px_-20px_rgba(58,29,19,0.28)]">
      {/* Top plate */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-burnt-orange text-cream flex items-center justify-center">
            <Radio className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust m-0">
              Project Forge
            </p>
            <p className="text-[12px] text-chocolate/65 m-0">Scroll-synced tuner</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-chocolate text-golden font-mono text-[12px] font-bold tracking-wider">
          CH {active.number}/0{projects.length}
        </span>
      </div>

      {/* Warm retro display window */}
      <div className="rounded-2xl bg-[#2D150D] p-4 sm:p-5 border border-chocolate text-cream relative overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-peach/70 mb-2">
          <span>{active.slug}</span>
          <span>{active.year}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-serif font-bold text-[24px] leading-tight text-cream m-0">
              {active.title}
            </p>
            <p className="mt-1.5 text-[13px] text-peach/90 m-0 leading-relaxed">
              {active.highlight}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Analog Dial Bar */}
        <div className="mt-5 pt-3.5 border-t border-cream/15">
          <svg viewBox="0 0 260 52" className="w-full h-auto" aria-hidden="true">
            <rect x="6" y="24" width="248" height="6" rx="3" fill="#5E2D1B" />
            {projects.map((p, idx) => {
              const step = projects.length > 1 ? 216 / (projects.length - 1) : 0;
              const x = 22 + idx * step;
              const isSelected = idx === activeIndex;
              return (
                <g key={p.id}>
                  <line x1={x} y1="14" x2={x} y2="38" stroke={isSelected ? '#E99A37' : '#F8E4C5'} strokeWidth={isSelected ? '3' : '1.5'} opacity={isSelected ? 1 : 0.4} />
                  <text x={x} y="49" textAnchor="middle" fill={isSelected ? '#E99A37' : '#F8E4C5'} fontSize="9" fontFamily="monospace" opacity={isSelected ? 1 : 0.5}>
                    {p.number}
                  </text>
                </g>
              );
            })}
            {/* Active tuner indicator */}
            <motion.circle
              animate={{
                cx:
                  22 +
                  activeIndex *
                    (projects.length > 1 ? 216 / (projects.length - 1) : 0),
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              cy="27"
              r="7.5"
              fill="#C94D20"
              stroke="#FFF9EE"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </div>

      {/* Quick channel buttons */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {projects.map((p, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(idx)}
              className={`px-2.5 py-2 rounded-xl text-[12px] font-semibold transition-all cursor-pointer truncate border ${
                isCurrent
                  ? 'bg-burnt-orange text-cream border-burnt-orange shadow-[0_6px_14px_-8px_rgba(201,77,32,0.75)]'
                  : 'bg-[#FFF8EC] text-chocolate/80 border-rust/15 hover:bg-peach/45'
              }`}
            >
              {p.number} · {p.title.split(' ')[0]}
            </button>
          );
        })}
      </div>

      {/* Speaker grille footer */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex-1 flex flex-col gap-1.5" aria-hidden="true">
          <div className="h-1.5 rounded-full bg-chocolate/18" />
          <div className="h-1.5 rounded-full bg-chocolate/18" />
          <div className="h-1.5 rounded-full bg-chocolate/18" />
        </div>
        <a
          href={active.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-chocolate text-cream text-[12.5px] font-semibold hover:bg-burnt-orange transition-colors shrink-0"
        >
          <span>{active.linkLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current.querySelectorAll('[data-project-card]');
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top center+=60',
          end: 'bottom center',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToProject = (idx) => {
    setActiveIndex(idx);
    const el = document.getElementById(`project-${projects[idx].id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-peach/55 border border-rust/15 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-rust">
            <Sparkles className="w-3.5 h-3.5 text-burnt-orange" />
            Selected Builds
          </span>
          <h2 className="mt-4 font-serif font-bold tracking-[-0.03em] text-chocolate text-[clamp(2.25rem,4.6vw,3.6rem)] leading-[1.08]">
            Things I&apos;ve{' '}
            <span className="italic text-burnt-orange text-highlight">forged</span>{' '}
            lately.
          </h2>
          <p className="mt-3 text-[16px] text-chocolate/75 leading-relaxed">
            Seven shipped builds spanning Gemini AI products, freelance full-stack &amp; NestJS
            backends, real-time Socket.io chat, and Razorpay e-commerce.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Stacked macOS-style browser chrome windows */}
          <div className="lg:col-span-7 space-y-9">
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.article
                  key={project.id}
                  id={`project-${project.id}`}
                  data-project-card
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`rounded-[24px] overflow-hidden bg-[#FFF9EE] border transition-all duration-300 ${
                    isActive
                      ? 'border-burnt-orange/45 shadow-[0_24px_48px_-22px_rgba(201,77,32,0.32)]'
                      : 'border-rust/15 shadow-[0_14px_34px_-20px_rgba(58,29,19,0.22)]'
                  }`}
                >
                  {/* Browser Chrome Bar */}
                  <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#F3DFC1] border-b border-rust/15">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-burnt-orange" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber" />
                      <span className="w-2.5 h-2.5 rounded-full bg-golden" />
                    </div>
                    <div className="flex-1 max-w-[260px] mx-auto px-3 py-1 rounded-full bg-[#FFF9EE]/90 border border-rust/12 text-center font-mono text-[11px] text-rust truncate">
                      {project.slug}
                    </div>
                    <span className="font-mono text-[11px] font-bold text-chocolate/60">
                      #{project.number}
                    </span>
                  </div>

                  {/* Artwork viewport */}
                  <div className="aspect-[16/7.4] w-full overflow-hidden border-b border-rust/10">
                    <ProjectArtwork type={project.art} />
                  </div>

                  {/* Details */}
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-rust">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-amber/22 text-chocolate text-[12px] font-semibold border border-amber/35">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif font-bold text-[26px] sm:text-[30px] leading-tight text-chocolate m-0">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.68] text-chocolate/80 m-0">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full bg-cream border border-rust/15 text-[12.5px] font-medium text-chocolate/85"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-rust/12 flex items-center justify-between gap-4">
                      <span className="font-hand text-[19px] text-burnt-orange">
                        {project.tagline}
                      </span>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-chocolate hover:text-burnt-orange transition-colors shrink-0"
                      >
                        <span>{project.linkLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Right: Sticky RetroForgeRadio Machine */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <RetroForgeRadio activeIndex={activeIndex} onSelect={jumpToProject} />
          </div>
        </div>
      </div>
    </section>
  );
}
