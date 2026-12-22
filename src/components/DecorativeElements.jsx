import { motion } from 'motion/react';

export function PushPin({ className = '' }) {
  return (
    <span
      className={`absolute w-3.5 h-3.5 rounded-full bg-burnt-orange border border-chocolate/50 shadow-[0_2px_4px_rgba(58,29,19,0.35)] ${className}`}
      aria-hidden="true"
    >
      <span className="absolute top-[2px] left-[3px] w-1.5 h-1.5 rounded-full bg-peach/80" />
    </span>
  );
}

export default function DecorativeElements() {
  return (
    <>
      {/* Left upper tilted code note */}
      <motion.div
        data-parallax="0.16"
        initial={{ opacity: 0, y: 18, rotate: -9 }}
        animate={{ opacity: 1, y: 0, rotate: -6 }}
        transition={{ delay: 0.45, duration: 0.7 }}
        className="hidden lg:block absolute left-[6%] xl:left-[12%] top-[192px] z-20 pointer-events-none select-none"
      >
        <div className="relative paper-card px-4 py-3 rounded-[4px] w-[205px]">
          <span className="masking-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 rotate-[2deg]" />
          <pre className="font-mono text-[11px] leading-[1.55] text-chocolate/90 m-0">
            <span className="text-burnt-orange font-semibold">const</span> build = () =&gt; {'{'}
            {'\n'}  <span className="text-rust">return</span>{' '}
            <span className="text-terracotta">"MERN + AI"</span>;
            {'\n'}{'}'};
          </pre>
        </div>
      </motion.div>

      {/* Left lower pinned note */}
      <motion.div
        data-parallax="0.22"
        initial={{ opacity: 0, y: 20, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ delay: 0.58, duration: 0.75 }}
        className="hidden lg:block absolute left-[3.5%] xl:left-[6.5%] top-[345px] z-20 pointer-events-none select-none"
      >
        <div className="relative paper-card px-6 py-5 rounded-[4px] w-[148px] text-center">
          <PushPin className="-top-1.5 left-1/2 -translate-x-1/2" />
          <span className="masking-tape absolute -top-2 right-3 w-11 h-4 rotate-[8deg]" />
          <p className="font-hand font-bold text-[26px] leading-[1.08] text-chocolate m-0">
            Build.
            <br />
            Learn.
            <br />
            Repeat.
          </p>
        </div>
      </motion.div>

      {/* Right upper pinned witty note */}
      <motion.div
        data-parallax="0.18"
        initial={{ opacity: 0, y: 18, rotate: 6 }}
        animate={{ opacity: 1, y: 0, rotate: 3.5 }}
        transition={{ delay: 0.52, duration: 0.7 }}
        className="hidden lg:block absolute right-[13%] xl:right-[19%] top-[168px] z-20 pointer-events-none select-none"
      >
        <div className="relative paper-card px-5 py-3.5 rounded-[4px] w-[186px]">
          <PushPin className="-top-1.5 left-[42%]" />
          <p className="font-hand font-semibold text-[19px] leading-[1.2] text-chocolate m-0">
            47 tabs open.
            <br />1 is playing music.
            <br />
            <span className="text-burnt-orange">Still shipping.</span>
          </p>
        </div>
      </motion.div>

      {/* Right lower polaroid code window */}
      <motion.div
        data-parallax="0.24"
        initial={{ opacity: 0, y: 20, rotate: 7 }}
        animate={{ opacity: 1, y: 0, rotate: 4 }}
        transition={{ delay: 0.64, duration: 0.75 }}
        className="hidden lg:block absolute right-[4%] xl:right-[7.5%] top-[300px] z-20 pointer-events-none select-none"
      >
        <div className="relative bg-[#FFF9EE] p-2.5 pb-4 rounded-[4px] shadow-[0_14px_28px_-12px_rgba(58,29,19,0.28)] border border-rust/15 w-[174px]">
          <span className="masking-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 rotate-[-2deg]" />
          <div className="rounded-[4px] bg-[#2D150D] p-2.5 text-left">
            <div className="flex gap-1 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-burnt-orange" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber" />
              <span className="w-1.5 h-1.5 rounded-full bg-golden" />
            </div>
            <pre className="font-mono text-[8.8px] leading-[1.55] text-cream/90 m-0">
              <span className="text-amber">app</span>.get(
              <span className="text-golden">'/hi'</span>,
              {'\n'}  (req, res) =&gt;
              {'\n'}  res.send(
              {'\n'}    <span className="text-peach">"Saloni!"</span>
              {'\n'}  )
              {'\n'});
            </pre>
          </div>
          <p className="mt-2.5 text-center font-hand font-semibold text-[17px] text-chocolate/80 m-0">
            field notes · 2026
          </p>
        </div>
      </motion.div>

      {/* Subtle hand-drawn curved dashed arrows & sparks */}
      <svg
        viewBox="0 0 1200 500"
        className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-10"
        aria-hidden="true"
      >
        {/* Top-left curved arrow near headline */}
        <path
          d="M362 128 Q376 112 396 108"
          fill="none"
          stroke="#C94D20"
          strokeWidth="2.2"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
        <path
          d="M388 102 L397 108 L390 116"
          fill="none"
          stroke="#C94D20"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sparks near right side of headline */}
        <g stroke="#C94D20" strokeWidth="2.2" strokeLinecap="round" opacity="0.72">
          <line x1="775" y1="210" x2="782" y2="196" />
          <line x1="784" y1="216" x2="795" y2="207" />
          <line x1="772" y1="204" x2="770" y2="192" />
        </g>
        {/* Bottom-left curly trail */}
        <path
          d="M110 385 Q145 360 155 415 T210 438"
          fill="none"
          stroke="#71351F"
          strokeWidth="1.8"
          strokeDasharray="4 5"
          opacity="0.45"
        />
        <text x="155" y="458" fill="#71351F" opacity="0.55" fontFamily="monospace" fontSize="14">
          &lt;/&gt;
        </text>
      </svg>
    </>
  );
}
