import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Layers,
  Sparkles,
  Wrench,
  ArrowUpRight,
} from 'lucide-react';
import { toolkitDomains, projects } from '../data/portfolioData';

const iconMap = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  layers: Layers,
  sparkles: Sparkles,
};

const levelStyles = {
  'Used in Projects': 'bg-burnt-orange/14 text-burnt-orange border-burnt-orange/28',
  'Practical Familiarity': 'bg-amber/22 text-rust border-amber/35',
  'Currently Learning': 'bg-chocolate text-golden border-chocolate',
};

export default function TechnicalToolkit() {
  const defaultSkill = toolkitDomains[0].skills[0];
  const [selectedSkill, setSelectedSkill] = useState({
    ...defaultSkill,
    domain: toolkitDomains[0].title,
  });

  const linkedProjects = projects.filter((p) =>
    selectedSkill.projectIds.includes(p.id)
  );

  const handleJumpToProject = (projectId) => {
    const el = document.getElementById(`project-${projectId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="toolkit"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-peach/45 via-cream to-cream"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF7E8] border border-rust/15 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-rust">
            <Wrench className="w-3.5 h-3.5 text-burnt-orange" />
            Capability Map
          </span>
          <h2 className="mt-4 font-serif font-bold tracking-[-0.03em] text-chocolate text-[clamp(2.25rem,4.6vw,3.6rem)] leading-[1.08]">
            Technical{' '}
            <span className="italic text-burnt-orange text-highlight">toolkit.</span>
          </h2>
          <p className="mt-3 text-[16px] text-chocolate/75 leading-relaxed">
            An honest map of what I reach for daily, what I&apos;m familiar with, and what
            I&apos;m actively learning. Click any skill to inspect its field note.
          </p>

          {/* Legend */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            {Object.entries(levelStyles).map(([label, style]) => (
              <span
                key={label}
                className={`px-3 py-1 rounded-full border text-[12px] font-semibold ${style}`}
              >
                {label}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 5 Domain Groups */}
          <div className="lg:col-span-8 space-y-5">
            {toolkitDomains.map((domain) => {
              const Icon = iconMap[domain.icon] || Wrench;
              return (
                <motion.div
                  key={domain.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45 }}
                  className="paper-card rounded-[24px] p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-peach/65 border border-rust/15 text-burnt-orange flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-serif font-bold text-[21px] text-chocolate m-0 leading-tight">
                        {domain.title}
                      </h3>
                      <p className="text-[12.5px] text-chocolate/65 m-0">
                        {domain.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {domain.skills.map((skill) => {
                      const isSelected = selectedSkill.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() =>
                            setSelectedSkill({ ...skill, domain: domain.title })
                          }
                          className={`relative px-4 py-2 rounded-full text-[13.5px] font-semibold border transition-all cursor-pointer ${
                            isSelected
                              ? 'text-cream border-burnt-orange'
                              : 'bg-[#FFF9EE] text-chocolate border-rust/18 hover:border-burnt-orange/50 hover:bg-peach/35'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="activeSkillPill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-burnt-orange shadow-[0_6px_14px_-8px_rgba(201,77,32,0.75)] -z-0"
                            />
                          )}
                          <span className="relative z-10">{skill.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Sticky Field Note Inspector */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="relative paper-card rounded-[24px] p-6 sm:p-7 border-2 border-rust/18 shadow-[0_22px_42px_-20px_rgba(58,29,19,0.28)]">
              <span className="masking-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rotate-[-1deg]" />

              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-rust/75 m-0">
                Field Note Inspector
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="mt-3 font-serif font-bold text-[28px] leading-tight text-chocolate m-0">
                    {selectedSkill.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-cream border border-rust/15 text-[11.5px] font-semibold text-chocolate/75">
                      {selectedSkill.domain}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full border text-[11.5px] font-semibold ${
                        levelStyles[selectedSkill.level] || ''
                      }`}
                    >
                      {selectedSkill.level}
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.7] text-chocolate/85 m-0">
                    {selectedSkill.note}
                  </p>

                  <div className="mt-6 pt-4 border-t border-rust/15">
                    <p className="font-hand font-semibold text-[19px] text-burnt-orange m-0 mb-2.5">
                      Seen in projects:
                    </p>
                    {linkedProjects.length > 0 ? (
                      <div className="flex flex-col gap-2">
                        {linkedProjects.map((proj) => (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => handleJumpToProject(proj.id)}
                            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-rust/15 hover:border-burnt-orange/45 hover:bg-peach/40 text-left transition-colors cursor-pointer group"
                          >
                            <span className="text-[13.5px] font-semibold text-chocolate">
                              {proj.number} · {proj.title}
                            </span>
                            <ArrowUpRight className="w-4 h-4 text-burnt-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[13.5px] text-chocolate/65 italic m-0">
                        Applied across coursework, internship exercises &amp; daily experiments.
                      </p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
