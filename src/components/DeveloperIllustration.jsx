import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

export default function DeveloperIllustration({ startAnimation = true }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'walking' | 'sitting' | 'coding'
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('coding');
      return;
    }

    setPhase('walking');

    const sitTimer = setTimeout(() => setPhase('sitting'), 2350);
    const codeTimer = setTimeout(() => setPhase('coding'), 3100);

    return () => {
      clearTimeout(sitTimer);
      clearTimeout(codeTimer);
    };
  }, [startAnimation, runKey]);

  const isWalking = phase === 'walking';
  const isSitting = phase === 'sitting';
  const isCoding = phase === 'coding';
  const isSeated = isSitting || isCoding;

  const handleReplay = () => {
    setPhase('idle');
    requestAnimationFrame(() => setRunKey((k) => k + 1));
  };

  return (
    <div className="relative w-full max-w-[860px] mx-auto select-none">
      {/* Subtle warm ambient light behind the character */}
      <div
        className="ambient-glow absolute left-1/2 -translate-x-1/2 bottom-10 w-[560px] h-[250px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle replay trigger once coding */}
      {isCoding && (
        <button
          type="button"
          onClick={handleReplay}
          title="Replay walk-in animation"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7E8]/85 hover:bg-[#FFF7E8] text-rust border border-rust/18 text-[11px] font-semibold absolute right-4 top-2 z-30 shadow-sm transition-all cursor-pointer opacity-75 hover:opacity-100"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      )}

      <svg
        viewBox="0 0 900 360"
        className="relative z-10 w-full h-auto block overflow-visible"
        role="img"
        aria-label="Animated illustration of Saloni walking across her studio, sitting down at her wooden desk, and coding on her laptop"
      >
        <defs>
          <radialGradient id="lampGlow" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.68" />
            <stop offset="48%" stopColor="#E99A37" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#F8E4C5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="screenWarmGlow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#FFEBB5" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FFEBB5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="woodTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B86B43" />
            <stop offset="100%" stopColor="#8E4826" />
          </linearGradient>
          <linearGradient id="woodEdge" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#71351F" />
            <stop offset="100%" stopColor="#4A2112" />
          </linearGradient>
          <linearGradient id="sweaterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C94D20" />
            <stop offset="100%" stopColor="#9B3918" />
          </linearGradient>
          <linearGradient id="laptopLid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF5E4" />
            <stop offset="100%" stopColor="#EACBA3" />
          </linearGradient>
        </defs>

        {/* Soft oval floor shadow */}
        <ellipse cx="450" cy="336" rx="370" ry="14" fill="#3A1D13" opacity="0.1" />

        {/* === Chair back behind desk center === */}
        <g>
          <path
            d="M372 162 C372 134, 528 134, 528 162 L536 270 L364 270 Z"
            fill="#8E5434"
            stroke="#3A1D13"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M382 165 C382 146, 518 146, 518 165"
            fill="none"
            stroke="#B97B52"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>

        {/* === Lamp warm cone glow === */}
        <polygon
          className="lamp-beam-ambient"
          points="220,148 310,166 402,306 112,306"
          fill="url(#lampGlow)"
        />

        {/* === Desk Props BEHIND Walking Path (subtle desk legs / shadow) === */}
        <rect x="116" y="302" width="18" height="34" rx="5" fill="#71351F" stroke="#3A1D13" strokeWidth="2.6" />
        <rect x="766" y="302" width="18" height="34" rx="5" fill="#71351F" stroke="#3A1D13" strokeWidth="2.6" />

        {/* === ARTICULATED GIRL DEVELOPER (Walks from left → sits → codes) === */}
        <motion.g
          key={runKey}
          initial={{ x: -335, y: 0 }}
          animate={
            phase === 'idle'
              ? { x: -335, y: 0 }
              : isWalking
              ? { x: 0, y: 0 }
              : { x: 0, y: 18 }
          }
          transition={
            isWalking
              ? { x: { duration: 2.35, ease: [0.32, 0.04, 0.25, 1] } }
              : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* Walking bounce wrapper */}
          <motion.g
            animate={
              isWalking
                ? { y: [0, -7, 0, -7, 0, -6, 0] }
                : isCoding
                ? { y: [0, -2.5, 0] }
                : { y: 0 }
            }
            transition={
              isWalking
                ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                : isCoding
                ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.3 }
            }
          >
            {/* Dynamic feet/floor shadow while walking */}
            <motion.ellipse
              cx="450"
              cy="332"
              rx="42"
              ry="7"
              fill="#3A1D13"
              animate={{ opacity: isWalking ? 0.16 : 0 }}
              transition={{ duration: 0.35 }}
            />

            {/* === Articulated Legs (visible during walk, fade as she sits behind desk) === */}
            <motion.g
              animate={{ opacity: isSeated ? 0 : 1 }}
              transition={{ duration: 0.45 }}
            >
              {/* Back/Left Leg */}
              <motion.g
                style={{ originX: '434px', originY: '248px' }}
                animate={
                  isWalking
                    ? { rotate: [-22, 22, -22] }
                    : { rotate: 0 }
                }
                transition={{ duration: 0.52, repeat: isWalking ? Infinity : 0, ease: 'easeInOut' }}
              >
                <rect x="423" y="246" width="22" height="68" rx="10" fill="#4E352A" stroke="#3A1D13" strokeWidth="3" />
                {/* Cute cream sneaker */}
                <path
                  d="M420 310 L452 310 C458 310, 461 317, 458 324 L420 324 C416 324, 416 310, 420 310 Z"
                  fill="#FFF7E8"
                  stroke="#3A1D13"
                  strokeWidth="2.8"
                />
                <line x1="419" y1="320" x2="458" y2="320" stroke="#C94D20" strokeWidth="2.6" />
              </motion.g>

              {/* Front/Right Leg */}
              <motion.g
                style={{ originX: '466px', originY: '248px' }}
                animate={
                  isWalking
                    ? { rotate: [22, -22, 22] }
                    : { rotate: 0 }
                }
                transition={{ duration: 0.52, repeat: isWalking ? Infinity : 0, ease: 'easeInOut' }}
              >
                <rect x="455" y="246" width="22" height="68" rx="10" fill="#3F2A21" stroke="#3A1D13" strokeWidth="3" />
                <path
                  d="M452 310 L484 310 C490 310, 493 317, 490 324 L452 324 C448 324, 448 310, 452 310 Z"
                  fill="#FFF7E8"
                  stroke="#3A1D13"
                  strokeWidth="2.8"
                />
                <line x1="451" y1="320" x2="490" y2="320" stroke="#C94D20" strokeWidth="2.6" />
              </motion.g>
            </motion.g>

            {/* === Back Hair Volume === */}
            <path
              d="M392 108 C386 138, 384 176, 395 202 L505 202 C516 176, 514 138, 508 108 Z"
              fill="#2E1812"
              stroke="#3A1D13"
              strokeWidth="3"
            />
            {/* High cozy hair bun (gentle bounce) */}
            <motion.g
              style={{ originX: '450px', originY: '68px' }}
              animate={isWalking ? { rotate: [-4, 4, -4] } : { rotate: 0 }}
              transition={{ duration: 0.5, repeat: isWalking ? Infinity : 0, ease: 'easeInOut' }}
            >
              <circle cx="450" cy="54" r="24" fill="#2E1812" stroke="#3A1D13" strokeWidth="3.2" />
              <path
                d="M429 69 C438 76, 462 76, 471 69"
                fill="none"
                stroke="#C94D20"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </motion.g>

            {/* === Walking Arms (swing while walking, tucked when seated) === */}
            <motion.g
              animate={{ opacity: isSeated ? 0 : 1 }}
              transition={{ duration: 0.35 }}
            >
              <motion.g
                style={{ originX: '396px', originY: '188px' }}
                animate={isWalking ? { rotate: [20, -20, 20] } : { rotate: 0 }}
                transition={{ duration: 0.52, repeat: isWalking ? Infinity : 0, ease: 'easeInOut' }}
              >
                <rect x="382" y="184" width="22" height="58" rx="11" fill="#B6421B" stroke="#3A1D13" strokeWidth="3" />
                <circle cx="393" cy="246" r="9.5" fill="#F0C29D" stroke="#3A1D13" strokeWidth="2.6" />
              </motion.g>
              <motion.g
                style={{ originX: '504px', originY: '188px' }}
                animate={isWalking ? { rotate: [-20, 20, -20] } : { rotate: 0 }}
                transition={{ duration: 0.52, repeat: isWalking ? Infinity : 0, ease: 'easeInOut' }}
              >
                <rect x="496" y="184" width="22" height="58" rx="11" fill="#B6421B" stroke="#3A1D13" strokeWidth="3" />
                <circle cx="507" cy="246" r="9.5" fill="#F0C29D" stroke="#3A1D13" strokeWidth="2.6" />
              </motion.g>
            </motion.g>

            {/* === Cozy Sweater Torso === */}
            <path
              d="M388 262 C388 202, 412 178, 450 178 C488 178, 512 202, 512 262 Z"
              fill="url(#sweaterGrad)"
              stroke="#3A1D13"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Cream sweater collar */}
            <path
              d="M424 182 C432 197, 468 197, 476 182"
              fill="#F8E4C5"
              stroke="#3A1D13"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Tiny matcha tote / laptop carried while walking */}
            <motion.g
              animate={{ opacity: isWalking ? 1 : 0, y: isWalking ? 0 : 10 }}
              transition={{ duration: 0.35 }}
            >
              <rect x="488" y="218" width="44" height="32" rx="6" fill="#FFF5E4" stroke="#3A1D13" strokeWidth="2.6" />
              <circle cx="510" cy="234" r="5" fill="#E99A37" />
            </motion.g>

            {/* Neck */}
            <rect x="438" y="160" width="24" height="24" rx="8" fill="#E7B38C" stroke="#3A1D13" strokeWidth="3" />
            <path d="M439 162 Q450 174 461 162 Z" fill="#C98A63" opacity="0.55" />

            {/* Subtle Head Tilt while coding */}
            <motion.g
              style={{ originX: '450px', originY: '162px' }}
              animate={isCoding ? { rotate: [0, -1.6, 1.2, 0] } : { rotate: 0 }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Earrings */}
              <circle cx="398" cy="134" r="4" fill="none" stroke="#E6B45D" strokeWidth="2.5" />
              <circle cx="502" cy="134" r="4" fill="none" stroke="#E6B45D" strokeWidth="2.5" />
              {/* Ears */}
              <circle cx="402" cy="123" r="9.5" fill="#E7B38C" stroke="#3A1D13" strokeWidth="3" />
              <circle cx="498" cy="123" r="9.5" fill="#E7B38C" stroke="#3A1D13" strokeWidth="3" />

              {/* Face */}
              <path
                d="M406 112 C406 76, 494 76, 494 112 L492 132 C490 158, 472 169, 450 169 C428 169, 410 158, 408 132 Z"
                fill="#F0C29D"
                stroke="#3A1D13"
                strokeWidth="3.2"
              />

              {/* Side-swept dark wavy bangs */}
              <path
                d="M403 114 C402 76, 426 64, 454 66 C482 68, 498 84, 497 115 C490 100, 478 92, 462 90 C446 88, 426 96, 412 114 Z"
                fill="#2E1812"
                stroke="#3A1D13"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Loose hair wisps */}
              <path d="M406 108 C402 122, 405 138, 412 146" fill="none" stroke="#2E1812" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M494 108 C498 122, 495 138, 488 146" fill="none" stroke="#2E1812" strokeWidth="4.5" strokeLinecap="round" />
              {/* Golden hair clip */}
              <rect x="472" y="84" width="14" height="4" rx="2" transform="rotate(24 479 86)" fill="#E6B45D" stroke="#3A1D13" strokeWidth="1.2" />

              {/* Soft rosy cheeks */}
              <ellipse cx="423" cy="138" rx="8" ry="4.5" fill="#E68B6B" opacity="0.45" />
              <ellipse cx="477" cy="138" rx="8" ry="4.5" fill="#E68B6B" opacity="0.45" />

              {/* Eyebrows */}
              <path d="M422 111 Q431 107 439 110" fill="none" stroke="#2E1812" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M461 110 Q469 107 478 111" fill="none" stroke="#2E1812" strokeWidth="2.8" strokeLinecap="round" />

              {/* Round Glasses */}
              <circle cx="431" cy="126" r="13.5" fill={isCoding ? '#FFF3CC' : '#FFF8EC'} fillOpacity={isCoding ? '0.45' : '0.32'} stroke="#3A1D13" strokeWidth="2.8" />
              <circle cx="469" cy="126" r="13.5" fill={isCoding ? '#FFF3CC' : '#FFF8EC'} fillOpacity={isCoding ? '0.45' : '0.32'} stroke="#3A1D13" strokeWidth="2.8" />
              <path d="M444.5 125 Q450 121 455.5 125" fill="none" stroke="#3A1D13" strokeWidth="2.6" />
              <line x1="417" y1="125" x2="408" y2="122" stroke="#3A1D13" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="483" y1="125" x2="492" y2="122" stroke="#3A1D13" strokeWidth="2.6" strokeLinecap="round" />

              {/* Blinking Eyes */}
              <circle className="char-eye" cx="431" cy="126" r="3.2" fill="#2E1812" />
              <circle className="char-eye" cx="469" cy="126" r="3.2" fill="#2E1812" />
              <circle cx="432.2" cy="124.8" r="1" fill="#FFF8EC" />
              <circle cx="470.2" cy="124.8" r="1" fill="#FFF8EC" />

              {/* Nose & Smile */}
              <path d="M450 131 Q452 136 448 138" fill="none" stroke="#B67A57" strokeWidth="2" strokeLinecap="round" />
              <path d="M441 146 Q450 153 459 146" fill="none" stroke="#3A1D13" strokeWidth="2.5" strokeLinecap="round" />
            </motion.g>
          </motion.g>
        </motion.g>

        {/* === Potted Plant (left side of desk) === */}
        <g>
          <path d="M128 258 C112 238, 108 216, 120 208 C130 218, 136 238, 136 258 Z" fill="#6D8C54" stroke="#3A1D13" strokeWidth="2.6" />
          <path d="M140 256 C144 230, 156 212, 166 214 C166 228, 156 246, 148 258 Z" fill="#84A364" stroke="#3A1D13" strokeWidth="2.6" />
          <path d="M134 258 C132 232, 136 210, 144 204 C148 218, 146 238, 142 258 Z" fill="#5E7B48" stroke="#3A1D13" strokeWidth="2.6" />
          <polygon points="116,262 160,262 154,296 122,296" fill="#C9653B" stroke="#3A1D13" strokeWidth="3" strokeLinejoin="round" />
          <rect x="111" y="254" width="54" height="10" rx="4" fill="#D97B4D" stroke="#3A1D13" strokeWidth="3" />
        </g>

        {/* === Retro Desk Lamp (left-center) === */}
        <g>
          <path d="M204 294 L204 228 L244 160" fill="none" stroke="#3A1D13" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="204" cy="228" r="5" fill="#E6B45D" stroke="#3A1D13" strokeWidth="2.5" />
          <path d="M180 296 C180 284, 228 284, 228 296 Z" fill="#C94D20" stroke="#3A1D13" strokeWidth="3" />
          <path d="M228 158 C242 130, 280 126, 298 154 L248 182 Z" fill="#C94D20" stroke="#3A1D13" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="273" cy="168" rx="26" ry="7" transform="rotate(-29 273 168)" fill="#FFE79E" stroke="#3A1D13" strokeWidth="2" />
        </g>

        {/* === Tiny Matcha Latte on Desk (right side) === */}
        <g>
          {/* Straw */}
          <line x1="636" y1="248" x2="646" y2="210" stroke="#4D6D2E" strokeWidth="5" strokeLinecap="round" />
          <line x1="636" y1="248" x2="646" y2="210" stroke="#3A1D13" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
          {/* Glass body */}
          <path d="M610 242 L656 242 L650 295 L616 295 Z" fill="#FBF2DF" stroke="#3A1D13" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Matcha top layer */}
          <path d="M612 248 L654 248 L651 274 Q633 280 614 273 Z" fill="#7EA04E" />
          {/* Foam */}
          <rect x="610" y="242" width="46" height="8" rx="4" fill="#FFFDF6" stroke="#3A1D13" strokeWidth="2" />
          {/* Ice cube */}
          <rect x="622" y="253" width="12" height="12" rx="3" transform="rotate(-12 628 259)" fill="#FFFFFF" opacity="0.55" />
        </g>

        {/* === Stacked Books (far right) === */}
        <g>
          <rect x="692" y="276" width="96" height="20" rx="4" fill="#71351F" stroke="#3A1D13" strokeWidth="2.8" />
          <line x1="706" y1="286" x2="774" y2="286" stroke="#E6B45D" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="702" y="256" width="80" height="20" rx="4" fill="#E6B45D" stroke="#3A1D13" strokeWidth="2.8" />
          <line x1="714" y1="266" x2="768" y2="266" stroke="#3A1D13" strokeWidth="2" opacity="0.4" strokeLinecap="round" />
          <rect x="710" y="238" width="64" height="18" rx="4" fill="#C94D20" stroke="#3A1D13" strokeWidth="2.8" />
        </g>

        {/* === Warm Screen Glow rising when coding === */}
        <motion.polygon
          points="374,230 526,230 554,158 346,158"
          fill="url(#screenWarmGlow)"
          animate={{ opacity: isCoding ? [0.55, 0.9, 0.55] : 0 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* === Open Laptop in Center (pops open as she sits!) === */}
        <motion.g
          style={{ originX: '450px', originY: '296px' }}
          animate={
            isSeated
              ? { scaleY: 1, opacity: 1 }
              : { scaleY: 0.22, opacity: 0.72 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect x="372" y="226" width="156" height="72" rx="10" fill="url(#laptopLid)" stroke="#3A1D13" strokeWidth="3.2" />
          <circle cx="450" cy="262" r="9" fill="#7EA04E" opacity="0.9" />
          <path d="M446 262 L449 265 L455 258" fill="none" stroke="#FFF9EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M392 242 L394 247 L399 249 L394 251 L392 256 L390 251 L385 249 L390 247 Z" fill="#C94D20" opacity="0.72" />
        </motion.g>

        {/* === Typing Hands peeking beside laptop when seated & coding === */}
        <motion.g
          animate={{ opacity: isSeated ? 1 : 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.ellipse
            cx="368"
            cy="288"
            rx="13"
            ry="8"
            fill="#F0C29D"
            stroke="#3A1D13"
            strokeWidth="2.6"
            animate={isCoding ? { y: [0, -3.5, 0, -2, 0] } : { y: 0 }}
            transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.ellipse
            cx="532"
            cy="288"
            rx="13"
            ry="8"
            fill="#F0C29D"
            stroke="#3A1D13"
            strokeWidth="2.6"
            animate={isCoding ? { y: [0, -2, 0, -3.5, 0] } : { y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>

        {/* Subtle status pill showing Walk / Sit / Code story */}
        <motion.g
          animate={{ opacity: isCoding ? 1 : 0 }}
          transition={{ duration: 0.45 }}
        >
          <rect x="405" y="198" width="90" height="20" rx="10" fill="#2D150D" opacity="0.82" />
          <text x="450" y="211.5" textAnchor="middle" fill="#E6B45D" fontFamily="monospace" fontSize="9.5" fontWeight="700">
            &lt;coding /&gt;
          </text>
        </motion.g>

        {/* === Wooden Desk Surface === */}
        <rect x="64" y="294" width="772" height="18" rx="9" fill="url(#woodTop)" stroke="#3A1D13" strokeWidth="3.2" />
        <rect x="86" y="312" width="728" height="14" rx="4" fill="url(#woodEdge)" stroke="#3A1D13" strokeWidth="2.6" />
        <line x1="140" y1="301" x2="230" y2="301" stroke="#F8E4C5" strokeWidth="2" opacity="0.26" strokeLinecap="round" />
        <line x1="580" y1="302" x2="680" y2="302" stroke="#F8E4C5" strokeWidth="2" opacity="0.22" strokeLinecap="round" />
      </svg>
    </div>
  );
}
