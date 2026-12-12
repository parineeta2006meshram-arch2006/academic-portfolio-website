import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, BookOpen, Compass } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  CountUpNumber,
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks } from '../components/PageShell';
import { AcademicCommandCentre } from '../components/AcademicCommandCentre';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
}

export function HomePage({ onNavigate, onOpenCV }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const { profile, homeMetrics, qualifications, currentChairs, careerTimeline, recentHighlights } =
    portfolioData;

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#D8D0C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Academic Identity & CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between py-2"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630]">
                  <span>Academic Portfolio</span>
                  <span aria-hidden="true">·</span>
                  <span>Office of the Principal</span>
                </div>

                <div className="space-y-3">
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold tracking-tight text-[#173F35] leading-[1.06] text-balance">
                    {profile.fullName}
                  </h1>
                  <p className="font-serif text-xl sm:text-2xl text-[#26332F] font-medium">
                    {profile.designation}
                  </p>
                  <p className="text-sm text-[#26332F]/75">
                    {profile.department}
                    <span className="mx-2 text-[#BD8056]" aria-hidden="true">
                      /
                    </span>
                    {profile.institution}
                  </p>
                </div>

                <div className="w-16 h-[1px] bg-[#BD8056]" aria-hidden="true" />

                <p className="text-base sm:text-[1.0625rem] text-[#26332F]/90 leading-[1.7] max-w-2xl">
                  {profile.executiveBio}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('leadership')}
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#173F35] text-[#F5F0E6] text-sm font-medium hover:bg-[#26332F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F35]"
                  >
                    <Compass className="w-4 h-4 text-[#BD8056]" aria-hidden="true" />
                    <span>Explore Institutional Vision</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('research')}
                    className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#173F35] text-[#173F35] bg-transparent text-sm font-medium hover:bg-[#173F35] hover:text-[#F5F0E6] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F35]"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Browse Scholarly Archive</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 pt-5 border-t border-[#D8D0C2] flex flex-wrap items-center justify-between gap-4 text-xs text-[#26332F]/70">
                <span>{profile.honorific}</span>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#academic-command-centre"
                    className="font-medium text-[#173F35] hover:text-[#8E5630] underline underline-offset-4 transition-colors"
                  >
                    Command Centre
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="font-medium text-[#173F35] hover:text-[#8E5630] underline underline-offset-4 transition-colors"
                  >
                    Full Biography
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCV}
                    className="font-medium text-[#8E5630] hover:text-[#173F35] underline underline-offset-4 transition-colors"
                  >
                    Curriculum Vitae Dossier
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Large Framed Professor Portrait */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <div className="p-3 sm:p-4 bg-[#EDE6D8] border border-[#D8D0C2] h-full flex flex-col justify-between">
                <EditorialImage
                  src={profile.portraitImage}
                  alt={`${profile.fullName} — Principal & Professor of Advanced Computing`}
                  aspectClass="aspect-[3/4] lg:aspect-auto lg:h-[490px]"
                  imgClassName="object-top"
                  className="flex-1"
                />
                <p className="mt-3 text-xs font-serif italic text-[#26332F]/75">
                  {profile.portraitCaption}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. KEY ACHIEVEMENTS & STATISTICS BAND */}
      <section className="bg-[#173F35] text-[#F5F0E6] border-b border-[#26332F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#F5F0E6]/15">
            {homeMetrics.map((metric) => (
              <div key={metric.id} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F0E6] tabular-nums">
                  {typeof metric.numericValue === 'number' ? (
                    <CountUpNumber
                      value={metric.numericValue}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  ) : (
                    metric.displayText
                  )}
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#BD8056]">{metric.label}</p>
                <p className="mt-1 text-xs text-[#F5F0E6]/70 leading-relaxed">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ACADEMIC COMMAND CENTRE */}
      <AcademicCommandCentre onNavigate={onNavigate} onOpenCV={onOpenCV} />

      {/* 3. ACADEMIC EXPERIENCE & CREDENTIALS */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630]">
                  01. Executive Profile
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] text-balance">
                  Scholarship Anchored in Institutional Stewardship
                </h2>
              </div>

              <div className="space-y-4 text-[15px] sm:text-base text-[#26332F]/90 leading-[1.75]">
                {profile.extendedBio.slice(0, 2).map((para, index) => (
                  <p key={index} className={index === 0 ? 'editorial-dropcap' : ''}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] hover:text-[#8E5630] transition-colors"
                >
                  <span>Read Full Academic Profile &amp; Ethos</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-4 border-t border-[#D8D0C2]">
                <h3 className="font-serif text-xl font-semibold text-[#173F35] mb-4">
                  Concurrent Appointments &amp; Editorial Roles
                </h3>
                <div className="space-y-3">
                  {currentChairs.map((chair) => (
                    <div
                      key={chair.title}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#D8D0C2]/60 last:border-none"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#173F35]">{chair.title}</p>
                        <p className="text-xs text-[#26332F]/70">{chair.organization}</p>
                      </div>
                      <span className="font-mono text-xs text-[#8E5630] tabular-nums shrink-0">
                        {chair.since}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="p-6 sm:p-8 bg-[#EDE6D8] border border-[#D8D0C2] h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630]">
                        02. Academic Credentials
                      </p>
                      <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#173F35]">
                        Degrees &amp; Formal Training
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('qualifications')}
                      className="text-xs font-medium text-[#8E5630] hover:text-[#173F35] underline underline-offset-4 shrink-0"
                    >
                      Full Dossier
                    </button>
                  </div>

                  <div className="mt-8 space-y-6">
                    {qualifications.map((qual) => (
                      <div
                        key={qual.id}
                        className="pb-6 border-b border-[#D8D0C2] last:border-none last:pb-0"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-xl font-semibold text-[#173F35]">
                            {qual.degree}
                          </h3>
                          <span className="font-mono text-xs font-medium text-[#8E5630] tabular-nums shrink-0">
                            {qual.year}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#26332F]">{qual.discipline}</p>
                        <p className="mt-0.5 text-xs text-[#26332F]/75">{qual.institution}</p>
                        {qual.note && (
                          <p className="mt-2 text-xs font-serif italic text-[#26332F]/75">
                            {qual.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#D8D0C2] text-xs text-[#26332F]/75">
                  {profile.sampleNotice}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. PROFESSIONAL JOURNEY TIMELINE */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630]">
                03. Career Progression
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] text-balance">
                Three Decades of Academic &amp; Executive Service
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('qualifications')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] hover:text-[#8E5630] transition-colors shrink-0"
            >
              <span>Interactive Career Timeline</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </Reveal>

          <StaggerContainer className="relative space-y-0 border-t border-[#D8D0C2]">
            {careerTimeline.map((item) => (
              <StaggerItem
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-b border-[#D8D0C2] group hover:bg-[#EDE6D8]/50 transition-colors px-2 sm:px-4 -mx-2 sm:-mx-4"
              >
                <div className="md:col-span-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm font-medium text-[#8E5630] tabular-nums">
                    {item.period}
                  </span>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#173F35]">
                      {item.role}
                    </h3>
                    {item.highlight && (
                      <span className="text-xs font-medium text-[#8E5630]">{item.highlight}</span>
                    )}
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#26332F]/65">
                    {item.institution} · {item.location}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#26332F]/85 leading-relaxed max-w-3xl">
                    {item.summary}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. RECENT ACADEMIC MILESTONES & FEATURED CONTRIBUTIONS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630]">
                04. Institutional Footprint
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] text-balance">
                Recent Milestones &amp; Portfolio Highlights
              </h2>
              <p className="text-sm sm:text-base text-[#26332F]/85 leading-relaxed">
                Explore dedicated dossiers detailing autonomous institutional governance,
                sponsored laboratories, peer-reviewed scholarship, and doctoral mentorship.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <EditorialImage
                src={profile.campusImage}
                alt="Institutional campus quadrangle and engineering colonnade"
                caption={profile.campusCaption}
                aspectClass="aspect-[16/9]"
              />
            </Reveal>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {recentHighlights.map((hl) => (
              <StaggerItem
                key={hl.id}
                className="p-6 sm:p-7 bg-[#EDE6D8] border border-[#D8D0C2] flex flex-col justify-between hover:border-[#BD8056] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#8E5630]">
                    <span>{hl.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{hl.date}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] leading-snug">
                    {hl.title}
                  </h3>
                  <p className="text-sm text-[#26332F]/85 leading-relaxed">{hl.summary}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#D8D0C2]">
                  <button
                    type="button"
                    onClick={() => onNavigate(hl.targetPage)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] hover:text-[#8E5630] transition-colors"
                  >
                    <span>{hl.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'awards',
            kicker: 'Recognition',
            title: 'Awards & Honours Timeline',
            description: 'Browse fellowships, institutional leadership citations, and academic distinctions.',
          },
          {
            route: 'publications',
            kicker: 'Scholarship',
            title: 'Publications & Citations Archive',
            description: 'Search peer-reviewed journal papers, conference proceedings, and BibTeX records.',
          },
          {
            route: 'contact',
            kicker: 'Engagement',
            title: 'Gallery, Media & Office Contact',
            description: 'Explore campus photography and reach the administrative office desk.',
          },
        ]}
      />
    </div>
  );
}
