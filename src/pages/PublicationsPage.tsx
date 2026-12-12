import React from 'react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import { CountUpNumber } from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';
import { PublicationArchiveSection } from '../components/PublicationArchiveSection';

interface PublicationsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function PublicationsPage({ onNavigate }: PublicationsPageProps) {
  const { research } = portfolioData;

  return (
    <div>
      <PageHeader
        route="publications"
        headline="Publications & Scholarly Work"
        lead="Searchable digital archive of peer-reviewed journal articles, international conference proceedings, technical monographs, and BibTeX citation dossiers."
        onNavigate={onNavigate}
      />

      {/* BIBLIOMETRIC OVERVIEW */}
      <section className="bg-[#173F35] dark:bg-[#0D1E19] text-[#F5F0E6] border-b border-[#26332F] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#F5F0E6]/15">
            {research.metrics.slice(0, 4).map((m) => (
              <div key={m.id} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                  {typeof m.numericValue === 'number' ? (
                    <CountUpNumber value={m.numericValue} prefix={m.prefix} suffix={m.suffix} />
                  ) : (
                    m.displayText
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-[#BD8056]">{m.label}</p>
                <p className="mt-1 text-xs text-[#F5F0E6]/70">{m.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL SEARCHABLE ARCHIVE */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PublicationArchiveSection
            publications={research.publications}
            kicker="01. Complete Digital Archive"
            heading="Filter by Category, Year, Citation Impact or Keyword"
            showSort
          />
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'patents',
            kicker: 'IP & Books',
            title: 'Patents, Books & Monographs',
            description: 'Explore granted hardware patents and authored graduate textbooks.',
          },
          {
            route: 'projects',
            kicker: 'Funding',
            title: 'Research Projects & Collaborations',
            description: 'Review funded grants and multi-university research consortia.',
          },
          {
            route: 'research',
            kicker: 'Overview',
            title: 'Research & Innovation Overview',
            description: 'Return to the primary research themes and laboratory snapshot.',
          },
        ]}
      />
    </div>
  );
}
