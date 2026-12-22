import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Sparkles, Video, GraduationCap } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { PushPin } from './DecorativeElements';

function PortraitFallback() {
  return (
    <div className="w-full h-full bg-gradient-to-b from-[#F4C49B] to-[#E6AE7E] flex flex-col items-center justify-center relative overflow-hidden p-4">
      <svg viewBox="0 0 240 280" className="w-full h-full max-w-[220px]" aria-hidden="true">
        <circle cx="120" cy="140" r="105" fill="#F8E4C5" opacity="0.55" />
        {/* Hair behind */}
        <path d="M70 116 C64 164, 62 206, 78 240 L162 240 C178 206, 176 164, 170 116 Z" fill="#2E1812" />
        {/* Bun */}
        <circle cx="120" cy="56" r="26" fill="#2E1812" />
        <path d="M98 73 C108 81, 132 81, 142 73" fill="none" stroke="#C94D20" strokeWidth="8" strokeLinecap="round" />
        {/* Sweater */}
        <path d="M52 280 C52 214, 82 192, 120 192 C158 192, 188 214, 188 280 Z" fill="#C94D20" stroke="#3A1D13" strokeWidth="3" />
        <path d="M94 196 C104 214, 136 214, 146 196" fill="#F8E4C5" stroke="#3A1D13" strokeWidth="2.8" />
        {/* Neck */}
        <rect x="106" y="168" width="28" height="32" rx="10" fill="#E7B38C" stroke="#3A1D13" strokeWidth="2.8" />
        {/* Face */}
        <path d="M76 116 C76 76, 164 76, 164 116 L161 140 C158 172, 140 184, 120 184 C100 184, 82 172, 79 140 Z" fill="#F0C29D" stroke="#3A1D13" strokeWidth="3" />
        {/* Bangs */}
        <path d="M72 118 C72 78, 96 66, 122 68 C148 70, 168 86, 168 118 C158 102, 146 92, 128 90 C110 88, 90 98, 72 118 Z" fill="#2E1812" stroke="#3A1D13" strokeWidth="2.8" />
        {/* Golden clip */}
        <rect x="142" y="88" width="15" height="4.5" rx="2" transform="rotate(24 149 90)" fill="#E6B45D" />
        {/* Glasses */}
        <circle cx="101" cy="132" r="14" fill="#FFF8EC" fillOpacity="0.32" stroke="#3A1D13" strokeWidth="2.8" />
        <circle cx="139" cy="132" r="14" fill="#FFF8EC" fillOpacity="0.32" stroke="#3A1D13" strokeWidth="2.8" />
        <path d="M115 131 Q120 126 125 131" fill="none" stroke="#3A1D13" strokeWidth="2.6" />
        {/* Eyes */}
        <circle cx="101" cy="132" r="3.4" fill="#2E1812" />
        <circle cx="139" cy="132" r="3.4" fill="#2E1812" />
        {/* Blush */}
        <ellipse cx="90" cy="148" rx="8" ry="4.5" fill="#E68B6B" opacity="0.45" />
        <ellipse cx="150" cy="148" rx="8" ry="4.5" fill="#E68B6B" opacity="0.45" />
        {/* Smile */}
        <path d="M110 156 Q120 165 130 156" fill="none" stroke="#3A1D13" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
      <span className="absolute bottom-2.5 inset-x-3 text-center text-[10px] font-medium text-chocolate/75 bg-cream/85 backdrop-blur-sm rounded-full py-1 px-2 border border-rust/15">
        Drop photo at <code className="font-mono">public/saloni-photo.jpg</code>
      </span>
    </div>
  );
}

export default function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-cream to-[#F6DEC0]"
    >
      {/* Organic split peach backdrop with burnt-orange dividing curve */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        {/* Left Peach Zone */}
        <div className="relative lg:col-span-5 bg-peach/65 flex items-center justify-center px-6 sm:px-10 py-20 lg:py-28">
          {/* Flowing burnt-orange SVG divider on desktop */}
          <svg
            viewBox="0 0 120 800"
            preserveAspectRatio="none"
            className="hidden lg:block absolute top-0 -right-[58px] h-full w-[116px] z-10 pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M60,0 C18,190 112,340 48,540 C8,660 66,740 56,800 L120,800 L120,0 Z"
              fill="#F8E4C5"
            />
            <path
              d="M60,0 C18,190 112,340 48,540 C8,660 66,740 56,800"
              fill="none"
              stroke="#C94D20"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>

          {/* Swaying Sticky-Note Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
            className="relative z-20 w-full max-w-[300px] sm:max-w-[320px] sway-slow"
          >
            <div className="relative bg-[#FFF9EE] p-3.5 pb-6 rounded-[6px] shadow-[0_22px_45px_-16px_rgba(58,29,19,0.34)] border border-rust/15">
              <PushPin className="-top-2 left-1/2 -translate-x-1/2 z-20" />
              <span className="masking-tape absolute -top-3 left-6 w-14 h-5 rotate-[-14deg] z-10" />
              <span className="masking-tape absolute -top-3 right-6 w-14 h-5 rotate-[12deg] z-10" />

              <div className="aspect-[4/5] w-full rounded-[4px] overflow-hidden bg-peach/40 border border-rust/10">
                {!imgFailed ? (
                  <img
                    src={profile.photoPath}
                    alt={`${profile.name} portrait`}
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-[62%_28%]"
                  />
                ) : (
                  <PortraitFallback />
                )}
              </div>

              <div className="mt-4 flex items-center justify-between px-1">
                <p className="font-hand font-bold text-[22px] leading-none text-chocolate m-0">
                  Saloni Singh
                </p>
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-rust">
                  <MapPin className="w-3.5 h-3.5 text-burnt-orange" />
                  {profile.location}
                </span>
              </div>
              <p className="mt-1 px-1 font-hand text-[17px] text-burnt-orange m-0">
                @salonie_techie · chai + code
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Cream Editorial Bio Zone */}
        <div className="relative lg:col-span-7 bg-cream flex flex-col justify-center px-6 sm:px-12 lg:pl-20 lg:pr-14 py-16 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-peach/55 border border-rust/15 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-rust">
              <Sparkles className="w-3.5 h-3.5 text-burnt-orange" />
              Field Notes · About Me
            </span>

            <h2 className="mt-4 font-serif font-bold tracking-[-0.03em] text-chocolate text-[clamp(2.25rem,4.6vw,3.6rem)] leading-[1.08]">
              {profile.aboutHeading}
            </h2>

            <div className="mt-7 space-y-5 text-[16px] sm:text-[17px] leading-[1.78] text-chocolate/85">
              {profile.aboutParagraphs.map((p, idx) => (
                <p key={idx} className="m-0">
                  {p.before}
                  <span className="text-highlight font-semibold text-chocolate">
                    {p.mark}
                  </span>
                  {p.after}
                </p>
              ))}
            </div>

            {/* Quick Snapshot Chips */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="paper-card rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-14 h-11 rounded-xl bg-[#FFFDF8] border border-rust/12 flex items-center justify-center shrink-0 px-1.5">
                  <img
                    src="/logos/aqentiss.png"
                    alt="Aqentiss (Palm Infotech)"
                    className="max-h-9 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-rust/75 m-0">
                    Current Role
                  </p>
                  <p className="text-[14px] font-bold text-chocolate m-0 mt-0.5">
                    Palm Infotech (Aqentiss)
                  </p>
                  <p className="text-[12px] text-chocolate/65 m-0">Intern Aug 2025 · Full-Time Jan 2026</p>
                </div>
              </div>

              <div className="paper-card rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-14 h-11 rounded-xl bg-[#FFFDF8] border border-rust/12 flex items-center justify-center shrink-0 px-1.5">
                  <img
                    src="/logos/reliance-industries.png"
                    alt="Reliance Industries Limited"
                    className="max-h-9 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-rust/75 m-0">
                    Training
                  </p>
                  <p className="text-[14px] font-bold text-chocolate m-0 mt-0.5">
                    Reliance Industries
                  </p>
                  <p className="text-[12px] text-chocolate/65 m-0">May – Jul 2025 · Security Gate</p>
                </div>
              </div>

              <div className="paper-card rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-14 h-11 rounded-xl bg-burnt-orange/12 text-burnt-orange flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-rust/75 m-0">
                    Studying
                  </p>
                  <p className="text-[14px] font-bold text-chocolate m-0 mt-0.5">
                    MCA · UTU (2028)
                  </p>
                  <p className="text-[12px] text-chocolate/65 m-0">B.Sc. IT · 8.65/10 CGPA</p>
                </div>
              </div>

              <div className="paper-card rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-14 h-11 rounded-xl bg-terracotta/15 text-burnt-orange flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-rust/75 m-0">
                    Creator
                  </p>
                  <p className="text-[14px] font-bold text-chocolate m-0 mt-0.5">
                    @salonie_techie
                  </p>
                  <p className="text-[12px] text-chocolate/65 m-0">Teaching MERN</p>
                </div>
              </div>
            </div>

            {/* Currently Exploring strip */}
            <div className="mt-7 pt-6 border-t border-rust/15">
              <p className="font-hand font-semibold text-[21px] text-burnt-orange m-0 mb-2.5">
                Currently exploring:
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.exploring.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full bg-[#FFF7E8] border border-rust/15 text-[13px] font-medium text-chocolate/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
