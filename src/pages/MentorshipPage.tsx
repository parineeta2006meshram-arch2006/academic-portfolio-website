import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MentoredScholar, PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  CountUpNumber,
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

type ScholarFilter = 'All' | MentoredScholar['program'];

const SCHOLAR_FILTERS: ScholarFilter[] = [
  'All',
  'Ph.D. Dissertation',
  'M.Tech. Thesis',
  'Undergraduate Honors',
];

interface MentorshipPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function MentorshipPage({ onNavigate }: MentorshipPageProps) {
  const { teaching } = portfolioData;
  const [programFilter, setProgramFilter] = useState<ScholarFilter>('All');

  const filteredScholars = useMemo(() => {
    if (programFilter === 'All') return teaching.scholars;
    return teaching.scholars.filter((s) => s.program === programFilter);
  }, [teaching.scholars, programFilter]);

  return (
    <div>
      <PageHeader
        route="mentorship"
        headline="Student Mentorship & Research Supervision"
        lead="Structured supervision clinics guiding doctoral candidates, postgraduate researchers, and undergraduate honours teams from first principles to archival publication."
        onNavigate={onNavigate}
      />

      {/* SUPERVISION METRICS */}
      <section className="bg-[#173F35] dark:bg-[#0D1E19] text-[#F5F0E6] border-b border-[#26332F] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[#F5F0E6]/15">
            <div className="lg:pr-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={28} />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Doctoral Scholars</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">Awarded &amp; active Ph.D. candidates (Sample)</p>
            </div>
            <div className="lg:px-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={65} suffix="+" />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Postgraduate Theses</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">M.Tech. systems &amp; hardware capstones (Sample)</p>
            </div>
            <div className="lg:pl-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                <CountUpNumber value={100} suffix="%" />
              </div>
              <p className="mt-1 text-sm font-medium text-[#BD8056]">Reproducible Artifacts</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/70">Open benchmark &amp; documentation standard</p>
            </div>
          </div>
        </div>
      </section>

      {/* SUPERVISION METHODOLOGY + SEMINAR PHOTO */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <Reveal className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                01. Supervision Framework
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Three-Stage Scholarly Mentorship Model
              </h2>
            </div>

            <div className="space-y-4">
              {teaching.supervisionFramework.map((stage) => (
                <div
                  key={stage.step}
                  className="p-5 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-1.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                      Stage {stage.step}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <EditorialImage
              src={teaching.mentorshipImage}
              alt="Senior professor mentoring postgraduate scholars at seminar table"
              caption={teaching.mentorshipCaption}
              aspectClass="aspect-[4/3] lg:h-full"
              className="h-full flex flex-col justify-between"
            />
          </Reveal>
        </div>
      </section>

      {/* FILTERABLE SCHOLARS DIRECTORY */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                02. Supervised Cohort
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Dissertations, Theses &amp; Alumni Placements
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]"
              role="tablist"
              aria-label="Filter mentored scholars by programme"
            >
              {SCHOLAR_FILTERS.map((prog) => {
                const active = programFilter === prog;
                return (
                  <button
                    key={prog}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setProgramFilter(prog)}
                    className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                        : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:text-[#173F35] dark:hover:text-[#F5F0E6]'
                    }`}
                  >
                    {prog === 'All' ? 'All Scholars' : prog}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScholars.map((sch) => (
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
                  <p className="text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70">
                    Focus: {sch.researchArea}
                  </p>
                  <p className="text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed pt-1">
                    “{sch.thesisTitle}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D8D0C2] dark:border-[#2C473F] text-xs text-[#26332F]/80 dark:text-[#E7E1D6]/80">
                  <span className="font-medium text-[#173F35] dark:text-[#F5F0E6]">Outcome:</span>{' '}
                  {sch.outcome}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* PROSPECTIVE SCHOLARS CALLOUT */}
      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 bg-[#173F35] dark:bg-[#0D1E19] border border-transparent dark:border-[#2C473F] text-[#F5F0E6] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#BD8056]">
                Prospective Researchers
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F0E6]">
                Applying for Doctoral or Postgraduate Supervision
              </h2>
              <p className="text-sm text-[#F5F0E6]/80 leading-relaxed">
                Candidates interested in distributed consensus, embedded verification, or sustainable
                edge architectures are encouraged to share a concise two-page statement of inquiry.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#BD8056] text-[#132520] text-xs font-semibold hover:bg-[#F5F0E6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Submit Supervision Inquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'teaching',
            kicker: 'Pedagogy',
            title: 'Teaching & Learning',
            description: 'Inspect undergraduate and doctoral syllabi and studio pedagogy.',
          },
          {
            route: 'laboratory',
            kicker: 'Testbeds',
            title: 'Laboratory & Research Facilities',
            description: 'Explore instrumentation benches utilized by supervised cohorts.',
          },
          {
            route: 'publications',
            kicker: 'Publications',
            title: 'Publications & Scholarly Work',
            description: 'Read peer-reviewed papers co-authored with supervised scholars.',
          },
        ]}
      />
    </div>
  );
}
