import { useEffect, useRef, useState } from 'react';

const sectionLabels = {
  home: 'matcha & code',
  about: 'about saloni',
  projects: 'forging apps',
  journey: 'the journey',
  toolkit: 'my toolkit',
  contact: 'say hi!',
};

export default function MatchaScrollCompanion({ activeSection = 'home' }) {
  const companionRef = useRef(null);
  const [label, setLabel] = useState(sectionLabels.home);

  useEffect(() => {
    setLabel(sectionLabels[activeSection] || 'matcha & code');
  }, [activeSection]);

  useEffect(() => {
    const el = companionRef.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let currentX = 0;
    let currentY = 0;
    let currentRot = 0;
    let lastScrollY = window.scrollY;

    const getTarget = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - h
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // On mobile keep compact on bottom-right edge
      if (w < 768) {
        return {
          x: w - 74,
          y: h - 104 - Math.sin(progress * Math.PI) * 32,
          rot: Math.sin(progress * Math.PI * 4) * 5,
        };
      }

      // Smooth winding S-curve across left/right margins covering the whole site
      // progress 0 (Hero): upper-right edge (where the old bird sat!)
      // progress ~0.22 (About): glides toward right-mid
      // progress ~0.45 (Projects): gently arcs across to left margin
      // progress ~0.68 (Journey): swings to right margin
      // progress ~0.88 (Toolkit): eases to lower-left
      // progress 1.0 (Contact): settles happily on bottom-right near CTA
      const margin = w >= 1280 ? 44 : 24;
      const glassW = 86;
      const leftX = margin;
      const rightX = w - margin - glassW;
      const midWave = (Math.cos(progress * Math.PI * 3.2) + 1) / 2; // 1 → 0 → 1 → 0 → 1
      const targetX = leftX + (rightX - leftX) * midWave;

      // Vertical sweep from top (Hero bird area) smoothly through viewport
      const topY = 148;
      const bottomY = h - 165;
      const targetY =
        topY + (bottomY - topY) * (0.5 - 0.42 * Math.cos(progress * Math.PI * 2.1));

      const velocity = Math.max(-18, Math.min(18, window.scrollY - lastScrollY));
      lastScrollY = window.scrollY;
      const targetRot =
        velocity * 0.65 + Math.sin(progress * Math.PI * 6) * 5;

      return { x: targetX, y: targetY, rot: targetRot };
    };

    const initial = getTarget();
    currentX = initial.x;
    currentY = initial.y;
    currentRot = initial.rot;
    el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${currentRot}deg)`;

    if (prefersReduced) return;

    const tick = () => {
      const target = getTarget();
      currentX += (target.x - currentX) * 0.085;
      currentY += (target.y - currentY) * 0.085;
      currentRot += (target.rot - currentRot) * 0.1;

      el.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(${currentRot.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      ref={companionRef}
      className="fixed top-0 left-0 z-40 pointer-events-none select-none will-change-transform flex flex-col items-center"
      aria-hidden="true"
    >
      {/* Floating aesthetic Matcha Glass */}
      <div className="bird-bob relative">
        <svg
          viewBox="0 0 110 140"
          className="w-[62px] md:w-[82px] h-auto drop-shadow-[0_14px_22px_rgba(58,29,19,0.22)]"
        >
          <defs>
            <linearGradient id="matchaLayer" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8DB359" />
              <stop offset="55%" stopColor="#6B8E3D" />
              <stop offset="100%" stopColor="#4F6E2B" />
            </linearGradient>
            <linearGradient id="milkLayer" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFDF7" />
              <stop offset="100%" stopColor="#F2DFBE" />
            </linearGradient>
            <linearGradient id="glassShine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
              <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.08" />
              <stop offset="76%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.4" />
            </linearGradient>
            <clipPath id="cupClip">
              <path d="M26 42 L84 42 L77 120 C76 125, 72 128, 67 128 L43 128 C38 128, 34 125, 33 120 Z" />
            </clipPath>
          </defs>

          {/* Tiny floating sparkle & tea leaf */}
          <path
            d="M92 26 C100 18, 108 24, 98 34 C94 36, 90 32, 92 26 Z"
            fill="#6B8E3D"
            stroke="#3A1D13"
            strokeWidth="1.5"
          />
          <path
            d="M16 54 L18 59 L23 61 L18 63 L16 68 L14 63 L9 61 L14 59 Z"
            fill="#E99A37"
            opacity="0.85"
          />

          {/* Bamboo / Matcha Straw */}
          <line
            x1="56"
            y1="52"
            x2="72"
            y2="8"
            stroke="#4D6D2E"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1="56"
            y1="52"
            x2="72"
            y2="8"
            stroke="#A5C973"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          <line
            x1="56"
            y1="52"
            x2="72"
            y2="8"
            stroke="#3A1D13"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.35"
          />

          {/* Inside glass layers clipped neatly */}
          <g clipPath="url(#cupClip)">
            {/* Creamy oat milk base */}
            <rect x="20" y="74" width="70" height="58" fill="url(#milkLayer)" />
            {/* Matcha marbled swirl */}
            <path
              d="M22 44 L88 44 L88 82 Q70 94 56 80 T22 86 Z"
              fill="url(#matchaLayer)"
            />
            <path
              d="M26 86 Q44 98 58 84 Q72 74 84 90 L84 98 Q68 88 54 96 Q38 106 26 95 Z"
              fill="#7EA04E"
              opacity="0.48"
            />
            {/* Floating translucent ice cubes */}
            <rect
              x="34"
              y="52"
              width="17"
              height="16"
              rx="4"
              transform="rotate(-14 42 60)"
              fill="#FFFFFF"
              fillOpacity="0.55"
              stroke="#4F6E2B"
              strokeWidth="1.2"
            />
            <rect
              x="56"
              y="58"
              width="18"
              height="16"
              rx="4"
              transform="rotate(16 65 66)"
              fill="#FFFFFF"
              fillOpacity="0.5"
              stroke="#4F6E2B"
              strokeWidth="1.2"
            />
            <rect
              x="44"
              y="72"
              width="14"
              height="14"
              rx="3"
              transform="rotate(8 51 79)"
              fill="#FFFFFF"
              fillOpacity="0.42"
            />
            {/* Cold foam top */}
            <path
              d="M22 42 L88 42 L88 51 Q72 56 56 50 T22 52 Z"
              fill="#FFFDF7"
            />
            {/* Vertical ribbed glass lines */}
            <line x1="40" y1="44" x2="42" y2="128" stroke="#3A1D13" strokeWidth="1" opacity="0.09" />
            <line x1="55" y1="44" x2="55" y2="128" stroke="#3A1D13" strokeWidth="1" opacity="0.09" />
            <line x1="70" y1="44" x2="68" y2="128" stroke="#3A1D13" strokeWidth="1" opacity="0.09" />
            {/* Glass shine */}
            <rect x="24" y="42" width="62" height="86" fill="url(#glassShine)" />
          </g>

          {/* Outer Glass Outline */}
          <path
            d="M26 42 L84 42 L77 120 C76 125, 72 128, 67 128 L43 128 C38 128, 34 125, 33 120 Z"
            fill="none"
            stroke="#3A1D13"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Rim */}
          <ellipse
            cx="55"
            cy="42"
            rx="29"
            ry="6.5"
            fill="#FFFDF7"
            fillOpacity="0.7"
            stroke="#3A1D13"
            strokeWidth="2.6"
          />
          {/* Cute tiny condensation droplets */}
          <circle cx="31" cy="96" r="2.2" fill="#FFFFFF" opacity="0.85" />
          <circle cx="78" cy="108" r="1.9" fill="#FFFFFF" opacity="0.8" />
          {/* Cute subtle warm blush / face on glass */}
          <circle cx="46" cy="98" r="2.1" fill="#3A1D13" opacity="0.65" />
          <circle cx="64" cy="98" r="2.1" fill="#3A1D13" opacity="0.65" />
          <path
            d="M51 103 Q55 107 59 103"
            fill="none"
            stroke="#3A1D13"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>
      </div>

      {/* Tiny handwritten section tag */}
      <span className="hidden md:inline-block -mt-1 px-2.5 py-0.5 rounded-full bg-[#FFF9EE]/92 border border-rust/18 shadow-sm font-hand font-bold text-[15px] leading-none text-chocolate whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}
