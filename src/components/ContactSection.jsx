import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  FileText,
  Check,
  Copy,
  ArrowUpRight,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { profile } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-cream to-[#F2D3A7] overflow-hidden"
    >
      {/* Decorative soft peach circle */}
      <div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-peach/45 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-peach/65 border border-rust/20 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-chocolate">
            {profile.availability}
          </span>

          <div className="relative inline-block mt-6">
            <h2 className="font-serif font-bold tracking-[-0.03em] text-chocolate text-[clamp(2.8rem,7vw,5.4rem)] leading-[1.02] m-0">
              Let&apos;s Work
              <br />
              <span className="italic text-burnt-orange text-highlight">Together.</span>
            </h2>

            {/* Floating tilted Hire Me badge */}
            <motion.span
              animate={{ rotate: [6, 11, 6], y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-burnt-orange text-cream font-hand font-bold text-[24px] leading-none shadow-[0_10px_22px_-8px_rgba(201,77,32,0.75)] border-2 border-cream absolute -top-3 -right-20"
            >
              Hire Me!
            </motion.span>
          </div>

          <p className="mt-6 max-w-xl mx-auto text-[16px] sm:text-[17.5px] leading-[1.7] text-chocolate/80 font-medium">
            Whether it&apos;s a full-stack MERN role, an AI-integrated web idea, or a fun
            developer collaboration — my inbox is always warm and open.
          </p>

          {/* Email CTA + Copy */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-burnt-orange text-cream font-semibold text-[15px] shadow-[0_14px_26px_-10px_rgba(201,77,32,0.7)] hover:bg-[#b54118] hover:-translate-y-0.5 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>{profile.contact.email}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#FFF7E8] hover:bg-peach/65 text-chocolate font-semibold text-[14.5px] border border-rust/20 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-burnt-orange" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-rust" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Direct social + phone + resume row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={profile.contact.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF7E8]/85 border border-rust/18 text-[14px] font-semibold text-chocolate hover:bg-burnt-orange hover:text-cream hover:border-burnt-orange transition-colors"
            >
              <Phone className="w-4 h-4" />
              {profile.contact.phone}
            </a>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF7E8]/85 border border-rust/18 text-[14px] font-semibold text-chocolate hover:bg-chocolate hover:text-cream transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF7E8]/85 border border-rust/18 text-[14px] font-semibold text-chocolate hover:bg-chocolate hover:text-cream transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href={profile.contact.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF7E8]/85 border border-rust/18 text-[14px] font-semibold text-chocolate hover:bg-chocolate hover:text-cream transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              @salonie_techie
            </a>
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF7E8]/85 border border-rust/18 text-[14px] font-semibold text-chocolate hover:bg-burnt-orange hover:text-cream hover:border-burnt-orange transition-colors"
            >
              <FileText className="w-4 h-4" />
              Resume PDF
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
