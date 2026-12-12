import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  CountUpNumber,
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';
import { PublicationArchiveSection } from '../components/PublicationArchiveSection';

interface ResearchPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ResearchPage({ onNavigate }: ResearchPageProps) {
  const { research } = portfolioData;

  return (
    <div>
      <PageHeader
        route="research"
        headline="Research & Innovation Overview"
        lead="Peer-reviewed systems scholarship, funded engineering grants, and experimental testbeds advancing resilient autonomous and distributed computing."
        onNavigate={onNavigate}
      />

      {/* RESEARCH STATISTICS BAND */}
      <section className="bg-[#173F35] dark:bg-[#0D1E19] text-[#F5F0E6] border-b border-[#26332F] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 lg:py-11">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x lg:divide-[#F5F0E6]/15">
            {research.metrics.map((m) => (
              <div key={m.id} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F0E6] tabular-nums">
                  {typeof m.numericValue === 'number' ? (
                    <CountUpNumber value={m.numericValue} prefix={m.prefix} suffix={m.suffix} />
                  ) : (
                    m.displayText
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-[#BD8056]">{m.label}</p>
                <p className="mt-1 text-xs text-[#F5F0E6]/70 leading-relaxed">{m.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INNOVATION PILLARS */}
      <section className="py-16 lg:py-20 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                01. Research Agenda
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                Core Innovation Themes &amp; Technical Focus
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('patents')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors shrink-0"
            >
              <span>Patents &amp; Monographs</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {research.innovationPillars.map((pillar) => (
              <StaggerItem
                key={pillar.code}
                className="p-6 sm:p-7 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs font-medium text-[#8E5630] dark:text-[#BD8056]">
                    {pillar.code}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
                <p className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F] text-xs font-medium text-[#173F35] dark:text-[#BD8056]">
                  {pillar.metric}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* LABORATORY SPOTLIGHT */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                  02. Research Laboratory
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                  {research.laboratory.name}
                </h2>
                <p className="text-xs font-mono text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                  {research.laboratory.established} · {research.laboratory.location}
                </p>
                <p className="text-sm sm:text-[15px] text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-[1.75]">
                  {research.laboratory.description}
                </p>
              </div>

              <div className="p-5 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-serif text-lg font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    Instrumentation &amp; Testbed Specifications
                  </p>
                  <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                    {research.laboratory.areaSqFt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('laboratory')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520] text-xs font-medium hover:bg-[#26332F] dark:hover:bg-[#D1956B] transition-colors"
                >
                  <span>Full Lab Facility Dossier</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#BD8056] dark:text-[#132520]"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <EditorialImage
                src={research.laboratory.image}
                alt="Centre for Autonomous and Distributed Computing Systems laboratory"
                caption={research.laboratory.imageCaption}
                aspectClass="aspect-[4/3] lg:h-full"
                className="h-full flex flex-col justify-between"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* PUBLICATIONS ARCHIVE */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PublicationArchiveSection
            publications={research.publications}
            kicker="03. Selected Publications"
            heading="Journals, Proceedings & Monographs"
            showSort={false}
          />
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('publications')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
            >
              <span>Open Dedicated Publications Archive</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* GRANTS PREVIEW */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                04. Extramural Funding
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Sponsored Research Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
            >
              <span>Explore Projects &amp; Collaborations</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {research.projects.map((proj) => (
              <StaggerItem
                key={proj.id}
                className="p-6 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#8E5630] dark:text-[#BD8056]">
                      Status: {proj.status}
                    </span>
                    <span className="font-mono text-[#26332F]/75 dark:text-[#E7E1D6]/75 tabular-nums">
                      {proj.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6] leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F] space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#26332F]/70 dark:text-[#E7E1D6]/70">Agency</span>
                    <span className="font-medium text-[#173F35] dark:text-[#F5F0E6] text-right">
                      {proj.fundingAgency}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#26332F]/70 dark:text-[#E7E1D6]/70">Grant Outlay</span>
                    <span className="font-mono font-medium text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                      {proj.grantAmount}
                    </span>
                  </div>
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
            route: 'projects',
            kicker: 'Grants',
            title: 'Research Projects & Collaborations',
            description: 'Inspect grant outcomes, partner laboratories, and international alliances.',
          },
          {
            route: 'patents',
            kicker: 'Intellectual Property',
            title: 'Patents, Books & Monographs',
            description: 'Examine patent filings, hardware claims, and authored monographs.',
          },
          {
            route: 'laboratory',
            kicker: 'Infrastructure',
            title: 'Laboratory & Research Facilities',
            description: 'Review instrumentation benches, robotics testbeds, and lab guidelines.',
          },
        ]}
      />
    </div>
  );
}
