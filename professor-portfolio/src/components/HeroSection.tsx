import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { heroMetrics, professorProfile } from '../data/professorData';
import { CountUpNumber } from './MotionPrimitives';

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#DFE4EA] dark:border-[#232E45]"
    >
      {/* Architectural Geometric Grid Backdrop */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40 dark:opacity-25"
      >
        <defs>
          <pattern id="portfolioTopoGrid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="currentColor"
              className="text-[#CBD5E1] dark:text-[#1E293B]"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#portfolioTopoGrid)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
        {/* Split Hero Composition: Typography on Left, Full Uncropped 3:4 Portrait on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Identity & Manifesto */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: HERO_EASE }}
              className="text-xs font-mono font-medium tracking-[0.14em] uppercase text-[#1D4ED8] dark:text-[#60A5FA]"
            >
              Faculty Dossier · Demonstration Academic Profile
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: HERO_EASE }}
              className="space-y-3"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] leading-[1.06] text-balance">
                {professorProfile.fullName}
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-[#1D4ED8] dark:text-[#60A5FA] font-medium leading-snug">
                {professorProfile.designation}
              </p>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
                {professorProfile.department}
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                {professorProfile.institution}
              </p>
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: HERO_EASE }}
              className="text-base sm:text-lg text-[#334155] dark:text-[#CBD5E1] leading-[1.7] max-w-2xl"
            >
              {professorProfile.heroIntro}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: HERO_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] dark:bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#1E40AF] dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0F17] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Profile</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('research')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#DFE4EA] dark:border-[#232E45] bg-[#FFFFFF] dark:bg-[#121826] text-[#0F172A] dark:text-[#F1F5F9] text-sm font-semibold hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Research</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          </div>

          {/* Right Portrait: Preserves full 3:4 framing — never crops head or face */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
            className="lg:col-span-5 max-w-md mx-auto lg:max-w-none w-full"
          >
            <div className="p-3 sm:p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] shadow-sm">
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-xl bg-[#EFF2F5] dark:bg-[#0B0F17]">
                <img
                  src={professorProfile.portraitImage}
                  alt={`${professorProfile.fullName} — ${professorProfile.designation}`}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-top block"
                />
              </div>
              <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                <span className="font-serif italic">{professorProfile.portraitCaption}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Animated Key Metrics Strip Below Hero Split */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: HERO_EASE }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-[#DFE4EA] dark:border-[#232E45]"
        >
          {heroMetrics.map((m) => (
            <div
              key={m.id}
              className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] hover:border-[#1D4ED8]/50 dark:hover:border-[#60A5FA]/50 transition-colors"
            >
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                <CountUpNumber value={m.numericValue} prefix={m.prefix} suffix={m.suffix} />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {m.label}
              </p>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {m.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
