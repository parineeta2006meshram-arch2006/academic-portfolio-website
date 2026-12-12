import React, { useMemo, useState } from 'react';
import { PageRoute, AwardRecognition } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  CountUpNumber,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

type AwardCategoryFilter = 'All' | AwardRecognition['category'];

const AWARD_CATEGORIES: AwardCategoryFilter[] = [
  'All',
  'Institutional',
  'Research Excellence',
  'Pedagogy & Mentorship',
  'Fellowship',
];

interface AwardsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AwardsPage({ onNavigate }: AwardsPageProps) {
  const { awards, profile } = portfolioData;
  const [categoryFilter, setCategoryFilter] = useState<AwardCategoryFilter>('All');

  const filteredAwards = useMemo(() => {
    if (categoryFilter === 'All') return awards;
    return awards.filter((a) => a.category === categoryFilter);
  }, [awards, categoryFilter]);

  return (
    <div>
      <PageHeader
        route="awards"
        headline="Awards & Recognition"
        lead="Chronological record of institutional leadership citations, scholarly fellowships, best paper commendations, and mentorship honours."
        onNavigate={onNavigate}
      />

      {/* RECOGNITION SUMMARY BAND */}
      <section className="bg-[#173F35] dark:bg-[#0D1E19] text-[#F5F0E6] border-b border-[#26332F] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#F5F0E6]/15">
            <div className="lg:pr-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={awards.length} />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Major Distinctions</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">Recorded sample honours</p>
            </div>
            <div className="lg:px-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={2} />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Academic Fellowships</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">National &amp; international societies</p>
            </div>
            <div className="lg:px-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={2014} />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Earliest Fellowship</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">European visiting residency (Sample)</p>
            </div>
            <div className="lg:pl-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={2025} />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Latest Citation</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">Institutional Leadership Forum (Sample)</p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ACHIEVEMENT TIMELINE */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                01. Achievement Timeline
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Honours, Fellowships &amp; Commendations
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]"
              role="tablist"
              aria-label="Filter awards by category"
            >
              {AWARD_CATEGORIES.map((cat) => {
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                        : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:text-[#173F35] dark:hover:text-[#F5F0E6]'
                    }`}
                  >
                    {cat === 'All' ? 'All Honours' : cat}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <StaggerContainer className="divide-y divide-[#D8D0C2] dark:divide-[#2C473F] border-y border-[#D8D0C2] dark:border-[#2C473F]">
            {filteredAwards.map((aw) => (
              <StaggerItem
                key={aw.id}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <span className="font-mono text-lg font-semibold text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                    {aw.year}
                  </span>
                  <p className="text-xs font-medium text-[#173F35] dark:text-[#F5F0E6]">
                    {aw.category}
                  </p>
                  <p className="text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70">{aw.location}</p>
                </div>

                <div className="md:col-span-9 space-y-2">
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    {aw.title}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                    Conferred by: {aw.conferringBody}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed max-w-3xl pt-1">
                    {aw.citation}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <p className="text-xs text-[#26332F]/65 dark:text-[#E7E1D6]/65">{profile.sampleNotice}</p>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'publications',
            kicker: 'Scholarship',
            title: 'Publications & Scholarly Work',
            description: 'Explore peer-reviewed journals, conference papers, and citation metrics.',
          },
          {
            route: 'activities',
            kicker: 'Service',
            title: 'Professional Activities',
            description: 'Review editorial boards, accreditation audits, and society roles.',
          },
          {
            route: 'leadership',
            kicker: 'Vision',
            title: 'Leadership, Vision & Governance',
            description: 'Inspect autonomous initiatives and institutional milestones.',
          },
        ]}
      />
    </div>
  );
}
