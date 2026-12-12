import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, BookOpen, ChevronDown, Maximize2 } from 'lucide-react';
import { PageRoute, GalleryMediaItem } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { GalleryLightboxModal, PageCrossLinks, PageHeader } from '../components/PageShell';

type CourseLevelFilter = 'All' | 'Undergraduate' | 'Postgraduate & Doctoral';
type GalleryFilter = 'All' | GalleryMediaItem['category'];

const GALLERY_CATEGORIES: GalleryFilter[] = [
  'All',
  'Campus & Governance',
  'Research & Lab',
  'Teaching & Symposia',
];

interface TeachingPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function TeachingPage({ onNavigate }: TeachingPageProps) {
  const prefersReduced = useReducedMotion();
  const { teaching } = portfolioData;

  const [courseFilter, setCourseFilter] = useState<CourseLevelFilter>('All');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(
    teaching.courses[0]?.id || null
  );
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredCourses = useMemo(() => {
    if (courseFilter === 'All') return teaching.courses;
    return teaching.courses.filter((c) => c.level === courseFilter);
  }, [teaching.courses, courseFilter]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return teaching.gallery;
    return teaching.gallery.filter((g) => g.category === galleryFilter);
  }, [teaching.gallery, galleryFilter]);

  return (
    <div>
      <PageHeader
        route="teaching"
        headline="Teaching, Learning & Academic Engagement"
        lead="Instruction grounded in systems first principles, doctoral research supervision, academic symposia, and institutional photography."
        onNavigate={onNavigate}
      />

      {/* TEACHING PHILOSOPHY & PEDAGOGICAL PILLARS */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal className="lg:col-span-6 space-y-6 flex flex-col justify-center">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                  01. Teaching Philosophy
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                  {teaching.philosophyHeadline}
                </h2>
              </div>

              <div className="space-y-4 text-[15px] sm:text-base text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-[1.75]">
                {teaching.philosophyParagraphs.map((para, i) => (
                  <p key={i} className={i === 0 ? 'editorial-dropcap' : ''}>
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <EditorialImage
                src={teaching.mentorshipImage}
                alt="Professor mentoring graduate engineering students at oak seminar table"
                caption={teaching.mentorshipCaption}
                aspectClass="aspect-[4/3] lg:h-full"
                className="h-full flex flex-col justify-between"
              />
            </Reveal>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teaching.pedagogicalPillars.map((pillar, i) => (
              <StaggerItem
                key={pillar.title}
                className="p-6 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-2"
              >
                <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                  Principle 0{i + 1}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                  {pillar.summary}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* COURSES TAUGHT */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                02. Curriculum &amp; Instruction
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Courses Taught
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]"
              role="tablist"
              aria-label="Filter courses by level"
            >
              {(['All', 'Undergraduate', 'Postgraduate & Doctoral'] as CourseLevelFilter[]).map(
                (lvl) => {
                  const active = courseFilter === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCourseFilter(lvl)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                          : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:text-[#173F35] dark:hover:text-[#F5F0E6]'
                      }`}
                    >
                      {lvl === 'All' ? 'All Courses' : lvl}
                    </button>
                  );
                }
              )}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.map((course) => {
              const isOpen = expandedCourseId === course.id;
              return (
                <div
                  key={course.id}
                  className="p-6 sm:p-7 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#8E5630] dark:text-[#BD8056]">
                        {course.code}
                      </span>
                      <span className="text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                        {course.level} · {course.term} · {course.credits}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                      {course.title}
                    </h3>

                    <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCourseId((prev) => (prev === course.id ? null : course.id))
                      }
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isOpen ? 'Hide Syllabus Outline' : 'View Syllabus Outline'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F] space-y-3"
                        >
                          <ul className="space-y-1.5 text-xs text-[#26332F]/90 dark:text-[#E7E1D6]/90">
                            {course.syllabusTopics.map((topic, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="font-mono text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                                  0{idx + 1}.
                                </span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="text-xs font-serif italic text-[#26332F]/75 dark:text-[#E7E1D6]/75 pt-1">
                            Assessment: {course.assessmentModel}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Weekly Instruction & Colloquium Timetable */}
          <div className="p-6 bg-[#F5F0E6] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Weekly Instruction &amp; Research Clinic Schedule (Sample Term)
              </h3>
              <span className="text-xs font-mono text-[#8E5630] dark:text-[#BD8056]">
                Academic Block A &amp; B
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                { day: 'Monday', slot: '10:30 – 12:00', title: 'CS 601 · Distributed Systems' },
                { day: 'Tuesday', slot: '14:00 – 16:00', title: 'CS 402 · Kernel Lab' },
                { day: 'Wednesday', slot: '11:00 – 12:30', title: 'CS 514 · Cyber-Physical' },
                { day: 'Thursday', slot: '16:00 – 17:30', title: 'Doctoral Research Clinic' },
                { day: 'Friday', slot: '14:30 – 16:30', title: 'CS 308 & Office Hours' },
              ].map((row) => (
                <div
                  key={row.day}
                  className="p-3.5 bg-[#EDE6D8] dark:bg-[#132520] border border-[#D8D0C2] dark:border-[#2C473F] space-y-1"
                >
                  <p className="text-xs font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    {row.day}
                  </p>
                  <p className="font-mono text-[11px] text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                    {row.slot}
                  </p>
                  <p className="text-xs text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-snug">
                    {row.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MENTORSHIP PREVIEW */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                03. Mentorship &amp; Supervision
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Doctoral, Postgraduate &amp; Honors Scholars
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('mentorship')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
            >
              <span>Full Mentorship Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teaching.scholars.map((sch) => (
              <StaggerItem
                key={sch.id}
                className="p-6 bg-[#F5F0E6] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8E5630] dark:text-[#BD8056]">
                    <span className="font-medium">{sch.program}</span>
                    <span className="font-mono tabular-nums">{sch.year}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    {sch.scholarName}
                  </h3>
                  <p className="text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed">
                    “{sch.thesisTitle}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D8D0C2] dark:border-[#2C473F] text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                  <span className="font-medium text-[#173F35] dark:text-[#F5F0E6]">Outcome:</span>{' '}
                  {sch.outcome}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* WORKSHOPS & CONFERENCES PREVIEW */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                04. Symposia &amp; Lectures
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                Workshops, Keynotes &amp; Academic Events
              </h2>
              <p className="text-sm sm:text-base text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                Selected plenary addresses, technical committee chairs, and faculty pedagogical
                workshops convened across partner institutions.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('conferences')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
              >
                <span>Explore Conferences &amp; Lectures</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <EditorialImage
                src={teaching.symposiumImage}
                alt="Keynote plenary lecture at the International Engineering Symposium"
                caption={teaching.symposiumCaption}
                aspectClass="aspect-[16/9]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* MEDIA & PHOTOGRAPH GALLERY */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                05. Visual Archive
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Media &amp; Photograph Gallery
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]"
              role="tablist"
              aria-label="Filter gallery photographs"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const active = galleryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setGalleryFilter(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                        : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:text-[#173F35] dark:hover:text-[#F5F0E6]'
                    }`}
                  >
                    {cat === 'All' ? 'All Media' : cat}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout={!prefersReduced}
                onClick={() => setLightboxIndex(idx)}
                className="group text-left bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] hover:border-[#BD8056] transition-colors flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F35] dark:focus-visible:outline-[#BD8056]"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#D8D0C2] dark:bg-[#132520]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#173F35]/0 group-hover:bg-[#173F35]/25 transition-colors flex items-end justify-end p-3">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#173F35]/90 text-[#F5F0E6] text-[11px] font-medium">
                      <Maximize2 className="w-3 h-3 text-[#BD8056]" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#8E5630] dark:text-[#BD8056]">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.date}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">{item.location}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'mentorship',
            kicker: 'Supervision',
            title: 'Student Mentorship & Research Supervision',
            description: 'Explore cohort supervision framework, thesis topics, and prospective scholar guidance.',
          },
          {
            route: 'conferences',
            kicker: 'Symposia',
            title: 'Conferences, Workshops & Guest Lectures',
            description: 'Browse full archive of keynote lectures, chairs, and faculty development workshops.',
          },
          {
            route: 'contact',
            kicker: 'Media & Office',
            title: 'Editorial Gallery & Contact',
            description: 'Open full masonry archive and send an academic or administrative inquiry.',
          },
        ]}
      />

      <GalleryLightboxModal
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
