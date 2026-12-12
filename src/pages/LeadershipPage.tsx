import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Copy, FileText, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

interface LeadershipPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
}

export function LeadershipPage({ onNavigate, onOpenCV }: LeadershipPageProps) {
  const prefersReduced = useReducedMotion();
  const { leadership, contact } = portfolioData;
  const [selectedPillarId, setSelectedPillarId] = useState<string>(leadership.initiatives[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeInitiative =
    leadership.initiatives.find((item) => item.id === selectedPillarId) ||
    leadership.initiatives[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div>
      <PageHeader
        route="leadership"
        headline="Institutional Leadership, Vision & Governance"
        lead="Guiding autonomous academic transformation, statutory quality assurance, and long-horizon research capacity across engineering disciplines."
        onNavigate={onNavigate}
      />

      {/* LEADERSHIP PHILOSOPHY, VISION & MISSION */}
      <section className="py-16 lg:py-20 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal className="max-w-4xl mx-auto py-8 border-y border-[#D8D0C2] dark:border-[#2C473F] text-center space-y-4">
            <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#173F35] dark:text-[#F5F0E6] leading-relaxed text-balance">
              “{leadership.philosophyQuote}”
            </blockquote>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              {leadership.philosophyAttribution}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <Reveal className="p-6 sm:p-8 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-3">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                  01. Vision Statement
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  {leadership.visionTitle}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-[1.75]">
                  {leadership.visionBody}
                </p>
              </Reveal>

              <Reveal
                delay={0.08}
                className="p-6 sm:p-8 bg-[#173F35] dark:bg-[#0D1E19] text-[#F5F0E6] border border-[#173F35] dark:border-[#2C473F] space-y-3"
              >
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#BD8056]">
                  02. Mission Mandate
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F0E6]">
                  {leadership.missionTitle}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#F5F0E6]/85 leading-[1.75]">
                  {leadership.missionBody}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-6 flex flex-col justify-center">
              <EditorialImage
                src={leadership.convocationImage}
                alt="Formal academic senate and institutional governance council"
                caption={leadership.convocationCaption}
                aspectClass="aspect-[4/3] lg:h-full"
                className="h-full flex flex-col justify-between"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* STRATEGIC INITIATIVES */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                03. Institutional Development
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                Strategic Initiatives &amp; Academic Roadmap
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]"
              role="tablist"
              aria-label="Strategic initiative pillars"
            >
              {leadership.initiatives.map((init) => {
                const isSelected = init.id === activeInitiative.id;
                return (
                  <button
                    key={init.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedPillarId(init.id)}
                    className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                        : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:text-[#173F35] dark:hover:text-[#F5F0E6] hover:bg-[#F5F0E6]/60 dark:hover:bg-[#132520]/60'
                    }`}
                  >
                    {init.pillarCode}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <motion.div
            key={activeInitiative.id}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 sm:p-10 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3 text-xs text-[#8E5630] dark:text-[#BD8056]">
                <span>{activeInitiative.pillarCode}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">Horizon {activeInitiative.horizon}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                {activeInitiative.title}
              </h3>
              <p className="text-sm sm:text-base text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed">
                {activeInitiative.summary}
              </p>
              <div className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F]">
                <p className="text-xs font-medium uppercase tracking-wider text-[#8E5630] dark:text-[#BD8056]">
                  Measured Outcome
                </p>
                <p className="mt-1 font-serif text-lg font-medium text-[#173F35] dark:text-[#F5F0E6]">
                  {activeInitiative.outcomeMetric}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#D8D0C2] dark:lg:border-[#2C473F] lg:pl-8 space-y-4">
              <h4 className="font-serif text-lg font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Core Operational Deliverables
              </h4>
              <ul className="space-y-3">
                {activeInitiative.deliverables.map((deliv, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90"
                  >
                    <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] pt-0.5 tabular-nums shrink-0">
                      0{i + 1}
                    </span>
                    <span className="leading-relaxed">{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.initiatives.map((init) => {
              const isSelected = init.id === activeInitiative.id;
              return (
                <StaggerItem key={init.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedPillarId(init.id)}
                    className={`w-full h-full text-left p-5 border transition-colors flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#173F35] dark:border-[#BD8056] bg-[#F5F0E6] dark:bg-[#1A332C]'
                        : 'border-[#D8D0C2] dark:border-[#2C473F] bg-transparent hover:border-[#BD8056]'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-medium text-[#8E5630] dark:text-[#BD8056]">
                        {init.pillarCode}
                      </span>
                      <h4 className="mt-1.5 font-serif text-lg font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                        {init.title}
                      </h4>
                    </div>
                    <span className="mt-4 text-xs font-mono text-[#26332F]/70 dark:text-[#E7E1D6]/70 tabular-nums">
                      {init.horizon}
                    </span>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* GOVERNANCE COMMITTEES & ADMINISTRATIVE OFFICE */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                  04. Statutory Responsibilities
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  Governance Boards &amp; Committees
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E5630] dark:text-[#BD8056] hover:text-[#173F35] dark:hover:text-[#F5F0E6] transition-colors"
              >
                <span>View Professional Activities</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </Reveal>

            <StaggerContainer className="divide-y divide-[#D8D0C2] dark:divide-[#2C473F] border-y border-[#D8D0C2] dark:border-[#2C473F]">
              {leadership.governanceRoles.map((role) => (
                <StaggerItem
                  key={role.id}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5">
                    <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                      {role.body}
                    </h3>
                    <p className="text-xs font-medium text-[#8E5630] dark:text-[#BD8056] mt-0.5">
                      {role.designation}
                    </p>
                  </div>
                  <div className="sm:col-span-5 text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                    {role.mandate}
                  </div>
                  <div className="sm:col-span-2 sm:text-right font-mono text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70 tabular-nums">
                    {role.tenure}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <Reveal delay={0.1} className="lg:col-span-4">
            <div className="p-6 sm:p-8 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                  Administrative Desk
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  Office Contact &amp; Appointments
                </h3>
              </div>

              <div className="space-y-4 text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#8E5630] dark:text-[#BD8056] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#173F35] dark:text-[#F5F0E6]">
                      {contact.officeRoom}
                    </p>
                    <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75 mt-0.5">
                      {contact.institutionAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#8E5630] dark:text-[#BD8056] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-medium text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] break-all transition-colors"
                    >
                      {contact.email}
                    </a>
                    <div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border border-[#D8D0C2] dark:border-[#2C473F] bg-[#F5F0E6] dark:bg-[#132520] text-[#173F35] dark:text-[#F5F0E6] hover:border-[#BD8056] transition-colors"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3 h-3 text-[#8E5630] dark:text-[#BD8056]" />
                            <span>Address Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Official Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    className="w-4 h-4 text-[#8E5630] dark:text-[#BD8056] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{contact.phone}</span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#8E5630] dark:text-[#BD8056] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-xs leading-relaxed text-[#26332F]/80 dark:text-[#E7E1D6]/80">
                    {contact.officeHours}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F] space-y-2.5">
                <button
                  type="button"
                  onClick={onOpenCV}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520] text-xs font-medium hover:bg-[#26332F] dark:hover:bg-[#D1956B] transition-colors"
                >
                  <FileText
                    className="w-3.5 h-3.5 text-[#BD8056] dark:text-[#132520]"
                    aria-hidden="true"
                  />
                  <span>View Administrative Dossier</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#173F35] dark:border-[#BD8056] text-[#173F35] dark:text-[#F5F0E6] text-xs font-medium hover:bg-[#173F35] dark:hover:bg-[#BD8056] hover:text-[#F5F0E6] dark:hover:text-[#132520] transition-colors"
                >
                  <span>Schedule Governance Inquiry</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAJOR INSTITUTIONAL MILESTONES */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              05. Institutional Record
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Major Institutional Milestones (2019–Present)
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.institutionalMilestones.map((ms) => (
              <StaggerItem
                key={ms.id}
                className="p-6 bg-[#F5F0E6] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-medium text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                      {ms.year}
                    </span>
                    <span className="text-[#26332F]/70 dark:text-[#E7E1D6]/70">{ms.category}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6] leading-snug">
                    {ms.title}
                  </h3>
                </div>
                <p className="text-sm text-[#26332F]/80 dark:text-[#E7E1D6]/85 leading-relaxed">
                  {ms.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'activities',
            kicker: 'Service',
            title: 'Professional Activities & Audits',
            description: 'Editorial board service, external accreditation audits, and incubation mentorship.',
          },
          {
            route: 'qualifications',
            kicker: 'Background',
            title: 'Qualifications & Career Timeline',
            description: 'Inspect academic degrees, executive training, and career appointments.',
          },
          {
            route: 'awards',
            kicker: 'Distinctions',
            title: 'Awards & Recognition',
            description: 'Review institutional leadership citations and scholarly fellowships.',
          },
        ]}
      />
    </div>
  );
}
