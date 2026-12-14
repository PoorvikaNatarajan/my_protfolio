import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap, BookOpen } from 'lucide-react';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="py-20 sm:py-24 bg-[#E5E5E5]/55 border-t border-[#392B2B]/10"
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
            Academic Background
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#702C42]">
            Education
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Current Higher Education */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            className="p-7 sm:p-8 rounded-2xl bg-white border border-[#392B2B]/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-medium text-[#702C42] tabular-nums">
                  2025–2029 · Currently Pursuing
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#F5EBDD] flex items-center justify-center text-[#702C42]">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#392B2B] mb-2">
                B.Tech Information Technology
              </h3>
              <p className="text-base font-medium text-[#702C42] mb-4">
                Karpagam Institute of Technology
              </p>
              <p className="text-sm leading-relaxed text-[#392B2B]/85 mb-4">
                <span className="font-semibold text-[#392B2B]">
                  Relevant Coursework:
                </span>{' '}
                Data Structures, Database Management Systems (DBMS),
                Object-Oriented Programming (OOP), Operating Systems, Computer
                Networks.
              </p>
            </div>

            <div className="mt-4 pt-5 border-t border-[#392B2B]/10 text-xs text-[#392B2B]/75 flex flex-wrap items-center gap-2">
              <span>Languages Known: Tamil, English</span>
              <span aria-hidden="true">·</span>
              <span>Undergraduate</span>
            </div>
          </motion.article>

          {/* School Education */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            className="p-7 sm:p-8 rounded-2xl bg-white border border-[#392B2B]/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-medium text-[#702C42]">
                  School Education · Higher Secondary &amp; Secondary
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#F5EBDD] flex items-center justify-center text-[#702C42]">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#392B2B] mb-2">
                Sri Sarada Vidyalaya
              </h3>
              <p className="text-sm sm:text-base text-[#392B2B]/85 leading-relaxed mb-6">
                Completed secondary and higher secondary schooling with strong
                academic consistency across core science and mathematics subjects.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#392B2B]/10">
              <div className="p-3.5 rounded-xl bg-[#F5EBDD]/65">
                <div className="text-xs text-[#392B2B]/75 mb-1">
                  Class 12 (Higher Secondary)
                </div>
                <div className="font-display text-2xl font-semibold text-[#702C42] tabular-nums">
                  91%
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F5EBDD]/65">
                <div className="text-xs text-[#392B2B]/75 mb-1">
                  Class 10 (Secondary)
                </div>
                <div className="font-display text-2xl font-semibold text-[#702C42] tabular-nums">
                  92%
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
