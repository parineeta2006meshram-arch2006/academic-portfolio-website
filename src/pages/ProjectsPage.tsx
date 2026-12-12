import React, { useMemo, useState } from 'react';
import { Globe, Layers } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  CountUpNumber,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

type GrantStatusFilter = 'All' | 'Active' | 'Completed';

interface ProjectsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const { research } = portfolioData;
  const [statusFilter, setStatusFilter] = useState<GrantStatusFilter>('All');

  const filteredProjects = useMemo(() => {
    if (statusFilter === 'All') return research.projects;
    return research.projects.filter((p) => p.status === statusFilter);
  }, [research.projects, statusFilter]);

  return (
    <div>
      <PageHeader
        route="projects"
        headline="Research Projects & Collaborations"
        lead="Extramurally funded systems engineering grants, deliverable testbeds, and multi-institutional research alliances across cyber-physical infrastructure."
        onNavigate={onNavigate}
      />

      {/* FUNDING SNAPSHOT STRIP */}
      <section className="bg-[#173F35] dark:bg-[#0D1E19] text-[#F5F0E6] border-b border-[#26332F] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[#F5F0E6]/15">
            <div className="lg:pr-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={48} prefix="₹" suffix=" Cr" />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Cumulative Portfolio</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">Sponsored research &amp; modernization (Sample)</p>
            </div>
            <div className="lg:px-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={research.projects.length} />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Featured Grants</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">Active &amp; completed flagship projects (Sample)</p>
            </div>
            <div className="lg:pl-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={research.collaborations.length} />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Research Alliances</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">National &amp; international twin labs (Sample)</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SPONSORED PROJECTS */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                01. Funded Grants
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Sponsored Research Portfolio
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]"
              role="tablist"
              aria-label="Filter grants by status"
            >
              {(['All', 'Active', 'Completed'] as GrantStatusFilter[]).map((st) => {
                const active = statusFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                        : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:text-[#173F35] dark:hover:text-[#F5F0E6]'
                    }`}
                  >
                    {st === 'All' ? 'All Grants' : st}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="space-y-8">
            {filteredProjects.map((proj, index) => (
              <Reveal
                key={proj.id}
                delay={index * 0.05}
                className="p-6 sm:p-8 lg:p-10 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E5630] dark:text-[#BD8056]">
                    <span className="font-medium">Status: {proj.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{proj.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{proj.duration}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6] leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed">
                    {proj.summary}
                  </p>

                  <div className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-[#26332F]/65 dark:text-[#E7E1D6]/65">Funding Agency</p>
                      <p className="font-medium text-[#173F35] dark:text-[#F5F0E6] mt-0.5">
                        {proj.fundingAgency}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#26332F]/65 dark:text-[#E7E1D6]/65">Investigator Role</p>
                      <p className="font-medium text-[#173F35] dark:text-[#F5F0E6] mt-0.5">
                        {proj.role}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#26332F]/65 dark:text-[#E7E1D6]/65">Grant Outlay</p>
                      <p className="font-mono font-semibold text-[#8E5630] dark:text-[#BD8056] tabular-nums mt-0.5">
                        {proj.grantAmount}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#D8D0C2] dark:lg:border-[#2C473F] lg:pl-8 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#8E5630] dark:text-[#BD8056]">
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Key Deliverables &amp; Outcomes</span>
                  </div>
                  <ul className="space-y-3">
                    {proj.outcomes.map((out, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90"
                      >
                        <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] pt-0.5 tabular-nums shrink-0">
                          0{i + 1}
                        </span>
                        <span className="leading-relaxed">{out}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-[#D8D0C2] dark:border-[#2C473F] text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                    <span className="font-medium text-[#173F35] dark:text-[#F5F0E6]">
                      Partner Consortia:
                    </span>{' '}
                    {proj.collaborators}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COLLABORATIONS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              02. International &amp; National Partnerships
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Institutional Research Collaborations
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {research.collaborations.map((col) => (
              <StaggerItem
                key={col.institution}
                className="p-6 sm:p-7 bg-[#F5F0E6] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8E5630] dark:text-[#BD8056]">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{col.country}</span>
                    </span>
                    <span className="font-mono tabular-nums">{col.since}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    {col.institution}
                  </h3>
                </div>
                <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                  {col.focus}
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
            route: 'laboratory',
            kicker: 'Facilities',
            title: 'Laboratory & Research Facilities',
            description: 'Inspect hardware testbeds and telemetry clusters supporting these grants.',
          },
          {
            route: 'publications',
            kicker: 'Scholarly Work',
            title: 'Publications & Citations',
            description: 'Browse archival papers and proceedings emerging from funded research.',
          },
          {
            route: 'patents',
            kicker: 'IP & Books',
            title: 'Patents, Books & Monographs',
            description: 'View intellectual property filings and technical monographs.',
          },
        ]}
      />
    </div>
  );
}
