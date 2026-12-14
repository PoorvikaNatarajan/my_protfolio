import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { HERO_PORTRAIT_URL } from '../data/portfolioData';
import { PortfolioImage } from './PortfolioImage';

const TYPED_ROLES = [
  'Aspiring Software Developer',
  'B.Tech Information Technology Student',
  'Web Development Enthusiast',
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(TYPED_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Subtle cursor parallax for the portrait frame
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(TYPED_ROLES[0]);
      return;
    }

    const currentFullText = TYPED_ROLES[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayText === currentFullText) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % TYPED_ROLES.length);
    } else {
      const stepSpeed = isDeleting ? 35 : 65;
      timeoutId = window.setTimeout(() => {
        const nextText = isDeleting
          ? currentFullText.slice(0, displayText.length - 1)
          : currentFullText.slice(0, displayText.length + 1);
        setDisplayText(nextText);
      }, stepSpeed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayText, isDeleting, roleIndex, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(normX * 14);
    rawY.set(normY * 14);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#F5EBDD] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:min-h-[calc(100vh-4.5rem)] flex items-center"
    >
      {/* Gentle decorative architectural backdrop geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#702C42]/[0.04]" />
        <div className="absolute -bottom-28 -left-24 w-[340px] h-[340px] rounded-full bg-[#E5E5E5]/55" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LEFT SIDE: Typography & Call to Action */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center py-2"
          >
            <p className="text-sm font-semibold tracking-[0.18em] text-[#702C42] mb-3">
              HELLO, I&apos;M
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-semibold leading-[1.08] tracking-tight text-[#702C42] [text-wrap:balance] mb-4">
              Poorvika Natarajan
            </h1>

            <div className="min-h-[2.25rem] flex items-center mb-6">
              <p className="text-xl sm:text-2xl font-medium text-[#392B2B]">
                <span>{displayText}</span>
                {!prefersReducedMotion && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-[1.1em] ml-1 align-middle bg-[#702C42] animate-pulse"
                  />
                )}
              </p>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-[#392B2B]/85 max-w-[54ch] mb-9">
              I&apos;m an Information Technology student passionate about programming,
              web development and creating meaningful digital experiences.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#702C42] text-white text-sm sm:text-base font-medium hover:bg-[#572032] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#702C42]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-[#702C42] border border-[#702C42]/25 hover:border-[#702C42] hover:bg-white/90 text-sm sm:text-base font-medium transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#702C42]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Clean inline academic anchor without pills */}
            <div className="mt-10 pt-6 border-t border-[#392B2B]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#392B2B]/75">
              <span>B.Tech Information Technology (2025–2029)</span>
              <span aria-hidden="true">·</span>
              <span>Karpagam Institute of Technology</span>
              <span aria-hidden="true">·</span>
              <span>Currently Pursuing</span>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Anime Girl Illustration */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
              className="relative w-full max-w-[440px] lg:max-w-none"
            >
              {/* Soft architectural back frame */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-[#702C42]/20 bg-[#E5E5E5]/45"
              />

              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -8, 0] }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative rounded-3xl overflow-hidden bg-[#F5EBDD] border border-[#702C42]/18 shadow-[0_24px_60px_-24px_rgba(57,43,43,0.28)] aspect-[10/9]"
              >
                <PortfolioImage
                  src={HERO_PORTRAIT_URL}
                  alt="Illustrated portrait representing Poorvika Natarajan in maroon and cream tones"
                  fallbackLabel="Poorvika Natarajan"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle warm cream perimeter vignette for seamless theme blending */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F5EBDD]/25 via-transparent to-transparent"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
