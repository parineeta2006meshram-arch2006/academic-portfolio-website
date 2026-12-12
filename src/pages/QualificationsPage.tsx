import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

interface QualificationsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function QualificationsPage({ onNavigate }: QualificationsPageProps) {
  const prefersReduced = useReducedMotion();
  const { qualifications, certificationsAndTraining, careerTimeline, profile } = portfolioData;
  const [selectedCareerId, setSelectedCareerId] = useState<string>(careerTimeline[0].id);

  const selectedAppointment =
    careerTimeline.find((c) => c.id === selectedCareerId) || careerTimeline[0];

  return (
    <div>
      <PageHeader
        route="qualifications"
        headline="Academic Qualifications & Professional Experience"
        lead="Formal university degrees, executive leadership training, and an interactive chronological record of academic and administrative appointments."
        onNavigate={onNavigate}
      />

      {/* FORMAL DEGREES */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              01. University Degrees
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Formal Academic Training &amp; Theses
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {qualifications.map((q) => (
              <StaggerItem
                key={q.id}
                className="p-6 sm:p-8 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                      {q.year}
                    </span>
                    <span className="text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70">
                      Verified Sample Record
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    {q.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#26332F] dark:text-[#E7E1D6]">
                    {q.discipline}
                  </p>
                  <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                    {q.institution}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F] space-y-2 text-xs">
                  {q.thesisTitle && (
                    <p className="text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                      <span className="font-medium text-[#173F35] dark:text-[#F5F0E6]">
                        Thesis:
                      </span>{' '}
                      {q.thesisTitle}
                    </p>
                  )}
                  {q.note && (
                    <p className="font-serif italic text-[#8E5630] dark:text-[#BD8056]">{q.note}</p>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* INTERACTIVE CAREER TIMELINE */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              02. Interactive Career Timeline
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Academic &amp; Administrative Appointments (1994–Present)
            </h2>
            <p className="mt-2 text-sm text-[#26332F]/80 dark:text-[#E7E1D6]/80">
              Select any career era below to examine core responsibilities, departmental context,
              and key institutional deliverables.
            </p>
          </Reveal>

          {/* Horizontal Chronological Selector */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
            role="tablist"
            aria-label="Career appointment eras"
          >
            {careerTimeline.map((item) => {
              const active = item.id === selectedAppointment.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCareerId(item.id)}
                  className={`p-4 text-left border transition-colors ${
                    active
                      ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520] border-[#173F35] dark:border-[#BD8056]'
                      : 'bg-[#F5F0E6] dark:bg-[#1A332C] text-[#26332F] dark:text-[#E7E1D6] border-[#D8D0C2] dark:border-[#2C473F] hover:border-[#BD8056]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      active
                        ? 'text-[#BD8056] dark:text-[#132520]/80 font-semibold'
                        : 'text-[#8E5630] dark:text-[#BD8056]'
                    }`}
                  >
                    {item.period}
                  </span>
                  <h3
                    className={`mt-1 font-serif text-lg font-semibold leading-snug ${
                      active
                        ? 'text-[#F5F0E6] dark:text-[#132520]'
                        : 'text-[#173F35] dark:text-[#F5F0E6]'
                    }`}
                  >
                    {item.role}
                  </h3>
                  <p
                    className={`mt-1 text-xs truncate ${
                      active
                        ? 'text-[#F5F0E6]/75 dark:text-[#132520]/80'
                        : 'text-[#26332F]/70 dark:text-[#E7E1D6]/70'
                    }`}
                  >
                    {item.institution}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Era Detail Panel */}
          <motion.div
            key={selectedAppointment.id}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 sm:p-10 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E5630] dark:text-[#BD8056]">
                <span className="font-mono font-semibold tabular-nums">
                  {selectedAppointment.period}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedAppointment.location}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                {selectedAppointment.role}
              </h3>
              <p className="text-sm font-medium text-[#26332F] dark:text-[#E7E1D6]">
                {selectedAppointment.department} — {selectedAppointment.institution}
              </p>
              <p className="text-sm sm:text-base text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed pt-1">
                {selectedAppointment.summary}
              </p>
              {selectedAppointment.highlight && (
                <div className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F]">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#8E5630] dark:text-[#BD8056]">
                    Key Milestone
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium text-[#173F35] dark:text-[#F5F0E6]">
                    {selectedAppointment.highlight}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#D8D0C2] dark:lg:border-[#2C473F] lg:pl-8 space-y-4">
              <h4 className="font-serif text-lg font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Core Mandate &amp; Responsibilities
              </h4>
              <ul className="space-y-3">
                {selectedAppointment.responsibilities.map((resp, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90"
                  >
                    <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] pt-0.5 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* EXECUTIVE TRAINING & FELLOWSHIP CERTIFICATIONS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              03. Executive Development
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Specialized Governance Training &amp; Residencies
            </h2>
          </Reveal>

          <div className="divide-y divide-[#D8D0C2] dark:divide-[#2C473F] border-y border-[#D8D0C2] dark:border-[#2C473F]">
            {certificationsAndTraining.map((cert) => (
              <div
                key={cert.title}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-mono text-xs font-medium text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                  {cert.year}
                </span>
                <span className="sm:col-span-6 font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  {cert.title}
                </span>
                <span className="sm:col-span-4 text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75 sm:text-right">
                  {cert.provider}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#26332F]/65 dark:text-[#E7E1D6]/65">{profile.sampleNotice}</p>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'about',
            kicker: 'Biography',
            title: 'About & Academic Profile',
            description: 'Read executive biography, scholarly ethos, and active chair appointments.',
          },
          {
            route: 'awards',
            kicker: 'Distinctions',
            title: 'Awards & Recognition',
            description: 'Browse achievement timeline across leadership, research, and mentorship.',
          },
          {
            route: 'leadership',
            kicker: 'Stewardship',
            title: 'Leadership, Vision & Governance',
            description: 'Review institutional strategic initiatives and statutory committees.',
          },
        ]}
      />
    </div>
  );
}
