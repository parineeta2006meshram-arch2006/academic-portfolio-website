import React from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

interface LaboratoryPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function LaboratoryPage({ onNavigate }: LaboratoryPageProps) {
  const { laboratory } = portfolioData.research;

  return (
    <div>
      <PageHeader
        route="laboratory"
        headline="Laboratory & Research Facilities"
        lead="Instrumentation benches, deterministic networking clusters, and autonomous robotics testbeds supporting experimental validation and doctoral training."
        onNavigate={onNavigate}
      />

      {/* FACILITY HERO & METADATA */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                01. Facility Overview
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                {laboratory.name}
              </h2>
              <p className="text-sm text-[#26332F]/80 dark:text-[#E7E1D6]/80">
                {laboratory.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-[1.78]">
                {laboratory.description}
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#D8D0C2] dark:border-[#2C473F] text-xs">
              <div>
                <dt className="text-[#26332F]/65 dark:text-[#E7E1D6]/65">Timeline</dt>
                <dd className="font-medium text-[#173F35] dark:text-[#F5F0E6] mt-0.5">
                  {laboratory.established}
                </dd>
              </div>
              <div>
                <dt className="text-[#26332F]/65 dark:text-[#E7E1D6]/65">Campus Location</dt>
                <dd className="font-medium text-[#173F35] dark:text-[#F5F0E6] mt-0.5">
                  {laboratory.location}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[#26332F]/65 dark:text-[#E7E1D6]/65">Footprint</dt>
                <dd className="font-medium text-[#8E5630] dark:text-[#BD8056] mt-0.5">
                  {laboratory.areaSqFt}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <EditorialImage
              src={laboratory.image}
              alt="Centre for Autonomous and Distributed Computing Systems laboratory"
              caption={laboratory.imageCaption}
              aspectClass="aspect-[4/3] lg:h-full"
              className="h-full flex flex-col justify-between"
            />
          </Reveal>
        </div>
      </section>

      {/* FOCUS DOMAINS */}
      <section className="py-16 lg:py-20 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              02. Experimental Domains
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Research Tracks &amp; Validation Priorities
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {laboratory.focusAreas.map((area, idx) => (
              <StaggerItem
                key={area.title}
                className="p-6 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-2.5"
              >
                <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                  Track 0{idx + 1}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  {area.title}
                </h3>
                <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                  {area.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* INSTRUMENTATION SPECIFICATIONS */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              03. Instrumentation Ledger
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Hardware Benches &amp; Compute Infrastructure
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {laboratory.equipmentHighlights.map((eq) => (
              <StaggerItem
                key={eq.name}
                className="p-6 sm:p-7 bg-[#F5F0E6] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-3"
              >
                <div className="flex items-center gap-2 text-xs text-[#8E5630] dark:text-[#BD8056]">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono">{eq.specification}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  {eq.name}
                </h3>
                <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                  {eq.purpose}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* PROTOCOLS & COLLABORATIVE ACCESS */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              04. Laboratory Governance
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Open Science Checklists &amp; Colloquium Access
            </h2>
            <ul className="space-y-3 pt-2">
              {laboratory.labPolicies.map((pol, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90"
                >
                  <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] pt-0.5 tabular-nums shrink-0">
                    0{i + 1}
                  </span>
                  <span className="leading-relaxed">{pol}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="p-6 sm:p-8 bg-[#173F35] dark:bg-[#0D1E19] border border-transparent dark:border-[#2C473F] text-[#F5F0E6] space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#F5F0E6]">
                Visiting Researchers &amp; Doctoral Inquiries
              </h3>
              <p className="text-sm text-[#F5F0E6]/80 leading-relaxed">
                External collaborators and prospective doctoral fellows interested in bench access or
                joint instrumentation benchmarks may contact the laboratory office.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#BD8056] text-[#132520] text-xs font-semibold hover:bg-[#F5F0E6] transition-colors"
              >
                <span>Request Lab Collaboration</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'projects',
            kicker: 'Funding',
            title: 'Research Projects & Collaborations',
            description: 'Inspect sponsored grants utilizing these testbeds.',
          },
          {
            route: 'mentorship',
            kicker: 'Scholars',
            title: 'Student Mentorship & Supervision',
            description: 'Explore doctoral and postgraduate research supervision cohorts.',
          },
          {
            route: 'patents',
            kicker: 'IP',
            title: 'Patents, Books & Monographs',
            description: 'View hardware patents developed within the laboratory.',
          },
        ]}
      />
    </div>
  );
}
