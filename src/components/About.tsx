import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Code2, Database, Globe, Terminal, Wrench } from 'lucide-react';
import { SKILLS_DATA, SkillItem } from '../data/portfolioData';

type SkillFilter =
  | 'All'
  | 'Languages'
  | 'Frontend'
  | 'Backend & Databases'
  | 'Tools';

const FILTERS: SkillFilter[] = [
  'All',
  'Languages',
  'Frontend',
  'Backend & Databases',
  'Tools',
];

function getSkillIcon(category: SkillItem['category']) {
  switch (category) {
    case 'Languages':
      return Terminal;
    case 'Frontend':
      return Globe;
    case 'Backend & Databases':
      return Database;
    case 'Tools':
      return Wrench;
    default:
      return Code2;
  }
}

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedFilter, setSelectedFilter] = useState<SkillFilter>('All');

  const filteredSkills =
    selectedFilter === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === selectedFilter);

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-[#F5EBDD] border-t border-[#392B2B]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="text-sm font-medium text-[#702C42] mb-2">
            Introduction &amp; Technical Foundation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#702C42] [text-wrap:balance]">
            A Little About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Personal Narrative & Interests */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="lg:col-span-6 space-y-8"
          >
            <p className="text-base sm:text-lg leading-relaxed text-[#392B2B]">
              I&apos;m Poorvika Natarajan, currently pursuing B.Tech Information
              Technology at Karpagam Institute of Technology (2025–2029) with
              foundational knowledge of programming, full-stack web development,
              and database concepts. Experienced with C, C++, JavaScript, HTML,
              CSS, React.js, and MySQL through a hands-on web development
              internship and practical software projects.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#392B2B]/12">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#702C42] mb-2">
                  Core Strengths
                </h3>
                <p className="text-sm leading-relaxed text-[#392B2B]/85">
                  Problem-solving mindset, teamwork, clear communication, and quick
                  learning focused on building reliable, user-focused applications.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[#702C42] mb-2">
                  Technical Focus
                </h3>
                <p className="text-sm leading-relaxed text-[#392B2B]/85">
                  Full-stack web workflows with React.js, Flask, MySQL, and
                  MongoDB alongside practical AI and image-classification projects.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Skills Grid with Interactive Category Filter */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="flex flex-col gap-4 mb-6">
              <h3 className="font-display text-xl font-semibold text-[#392B2B]">
                Technical Skills
              </h3>

              {/* Interactive segmented filter tabs */}
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E5E5E5] self-start"
              >
                {FILTERS.map((filter) => {
                  const active = selectedFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedFilter(filter)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#702C42] ${
                        active
                          ? 'bg-white text-[#702C42] shadow-sm'
                          : 'text-[#392B2B]/80 hover:text-[#702C42]'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {filteredSkills.map((skill) => {
                const Icon = getSkillIcon(skill.category);
                return (
                  <motion.div
                    layout
                    key={skill.name}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.18 }}
                    className="p-4 rounded-xl bg-white border border-[#392B2B]/10 hover:border-[#702C42]/35 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-sm sm:text-base font-semibold text-[#392B2B] truncate">
                          {skill.name}
                        </div>
                        <div className="mt-1 text-xs text-[#392B2B]/70 truncate">
                          {skill.category}
                        </div>
                      </div>
                      <Icon
                        className="w-4 h-4 text-[#702C42]/75 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
