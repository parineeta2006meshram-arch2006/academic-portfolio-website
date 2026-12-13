import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BookOpen, ChevronDown, GraduationCap } from 'lucide-react';
import {
  coursesTaught,
  professorProfile,
  specializationDomains,
} from '../data/professorData';
import {
  ParallaxMediaFrame,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';

type CourseFilter = 'All' | 'Undergraduate' | 'Postgraduate';

export function AboutExpertiseSection() {
  const prefersReduced = useReducedMotion();
  const [selectedDomainId, setSelectedDomainId] = useState(specializationDomains[0].id);
  const [courseFilter, setCourseFilter] = useState<CourseFilter>('All');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(coursesTaught[0].id);

  const activeDomain =
    specializationDomains.find((d) => d.id === selectedDomainId) || specializationDomains[0];

  const filteredCourses =
    courseFilter === 'All'
      ? coursesTaught
      : coursesTaught.filter((c) => c.level === courseFilter);

  return (
    <>
      {/* 2. ABOUT THE PROFESSOR */}
      <section
        id="about"
        className="py-20 lg:py-28 border-b border-[#DFE4EA] dark:border-[#232E45]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                  01. Academic Biography
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  Scholarship Anchored in Rigor &amp; Physical Systems
                </h2>
              </div>

              <div className="space-y-4 text-[15px] sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-[1.78]">
                {professorProfile.biography.map((para, i) => (
                  <p key={i} className={i === 0 ? 'editorial-dropcap' : ''}>
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="lg:col-span-6 space-y-6">
              <ParallaxMediaFrame
                src={professorProfile.labImage}
                alt={professorProfile.labCaption}
                caption={professorProfile.labCaption}
                aspectClass="aspect-[16/9]"
              />
            </div>
          </div>

          {/* Educational Qualifications */}
          <div className="space-y-6">
            <Reveal className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Educational Background &amp; Degrees (Sample)</span>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {professorProfile.qualifications.map((qual) => (
                <StaggerItem
                  key={qual.id}
                  className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] flex flex-col justify-between space-y-4 hover:border-[#1D4ED8]/50 dark:hover:border-[#60A5FA]/50 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                        {qual.year}
                      </span>
                      <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">Degree</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {qual.degree}
                    </h3>
                    <p className="text-sm font-medium text-[#334155] dark:text-[#CBD5E1]">
                      {qual.field}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {qual.institution}
                    </p>
                  </div>
                  {qual.distinction && (
                    <p className="pt-3 border-t border-[#DFE4EA] dark:border-[#232E45] text-xs font-serif italic text-[#475569] dark:text-[#94A3B8]">
                      {qual.distinction}
                    </p>
                  )}
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 3. EXPERTISE AND SUBJECTS */}
      <section
        id="expertise"
        className="py-20 lg:py-28 border-b border-[#DFE4EA] dark:border-[#232E45]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Interactive Areas of Specialization */}
          <div className="space-y-8">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                02. Areas of Specialization
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                Research Domains &amp; Core Expertise
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {specializationDomains.map((dom) => {
                  const active = dom.id === activeDomain.id;
                  return (
                    <button
                      key={dom.id}
                      type="button"
                      onClick={() => setSelectedDomainId(dom.id)}
                      className={`p-5 text-left rounded-2xl border transition-all duration-200 ${
                        active
                          ? 'bg-[#0F172A] dark:bg-[#1D4ED8] text-white border-[#0F172A] dark:border-[#3B82F6] shadow-sm'
                          : 'bg-[#FFFFFF] dark:bg-[#121826] text-[#0F172A] dark:text-[#F1F5F9] border-[#DFE4EA] dark:border-[#232E45] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span
                          className={
                            active ? 'text-[#93C5FD]' : 'text-[#1D4ED8] dark:text-[#60A5FA]'
                          }
                        >
                          Domain {dom.code}
                        </span>
                        <span className="opacity-70">{active ? 'Active' : 'Inspect'}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold">{dom.title}</h3>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7">
                <motion.div
                  key={activeDomain.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full p-7 sm:p-9 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA]">
                      Domain {activeDomain.code} · Focus Brief
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {activeDomain.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                      {activeDomain.summary}
                    </p>

                    <div className="pt-4 border-t border-[#DFE4EA] dark:border-[#232E45] space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                        Technical Investigation Threads
                      </p>
                      <ul className="space-y-2">
                        {activeDomain.focusTopics.map((topic, i) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                          >
                            <span className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA] pt-0.5 tabular-nums">
                              0{i + 1}.
                            </span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DFE4EA] dark:border-[#232E45] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#64748B] dark:text-[#94A3B8]">Measured Benchmark</span>
                    <span className="font-mono font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                      {activeDomain.impactMetric}
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Subjects Taught with Syllabus Toggle */}
          <div className="space-y-8">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                  03. Curriculum &amp; Instruction
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  Subjects Taught
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-1 p-1 rounded-xl bg-[#EFF2F5] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45]"
                role="tablist"
                aria-label="Filter courses by academic level"
              >
                {(['All', 'Undergraduate', 'Postgraduate'] as CourseFilter[]).map((lvl) => {
                  const active = courseFilter === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCourseFilter(lvl)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#FFFFFF] dark:bg-[#1D4ED8] text-[#0F172A] dark:text-white shadow-xs'
                          : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                      }`}
                    >
                      {lvl === 'All' ? 'All Subjects' : lvl}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCourses.map((course) => {
                const isOpen = expandedCourseId === course.id;
                return (
                  <div
                    key={course.id}
                    className="p-6 sm:p-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] flex flex-col justify-between space-y-5 hover:border-[#1D4ED8]/45 dark:hover:border-[#60A5FA]/45 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                          {course.code}
                        </span>
                        <span className="text-[#64748B] dark:text-[#94A3B8]">
                          {course.level} · {course.semester} · {course.credits}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                        {course.title}
                      </h3>

                      <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                        {course.overview}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCourseId((prev) => (prev === course.id ? null : course.id))
                        }
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isOpen ? 'Hide Core Modules' : 'Inspect Core Modules'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="pt-4 border-t border-[#DFE4EA] dark:border-[#232E45] space-y-2 text-xs text-[#334155] dark:text-[#CBD5E1]"
                          >
                            {course.modules.map((mod, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="font-mono text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                                  0{idx + 1}.
                                </span>
                                <span>{mod}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
