import React, { useMemo, useState } from 'react';
import { AcademicEvent, PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

type EventTypeFilter = 'All' | AcademicEvent['type'];

const EVENT_FILTERS: EventTypeFilter[] = [
  'All',
  'Keynote Address',
  'Conference Chair',
  'Invited Workshop',
  'Guest Lecture',
];

interface ConferencesPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ConferencesPage({ onNavigate }: ConferencesPageProps) {
  const { teaching } = portfolioData;
  const [typeFilter, setTypeFilter] = useState<EventTypeFilter>('All');

  const filteredEvents = useMemo(() => {
    if (typeFilter === 'All') return teaching.events;
    return teaching.events.filter((e) => e.type === typeFilter);
  }, [teaching.events, typeFilter]);

  return (
    <div>
      <PageHeader
        route="conferences"
        headline="Conferences, Workshops & Guest Lectures"
        lead="Plenary keynote addresses, international technical committee chairs, and faculty pedagogical workshops convened across academic forums."
        onNavigate={onNavigate}
      />

      {/* FEATURED SYMPOSIUM VISUAL */}
      <section className="py-16 lg:py-20 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              01. Distinguished Addresses
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
              Advancing Academic Dialogue Across Symposia
            </h2>
            <p className="text-sm sm:text-base text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-[1.75]">
              Public engagement bridges specialized systems research and institutional policy—from
              keynote addresses on engineering autonomy to hands-on faculty workshops on studio-based
              assessment.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <EditorialImage
              src={teaching.symposiumImage}
              alt="Keynote address at the International Engineering Symposium"
              caption={teaching.symposiumCaption}
              aspectClass="aspect-[16/9]"
            />
          </Reveal>
        </div>
      </section>

      {/* FILTERABLE ARCHIVE OF LECTURES & WORKSHOPS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                02. Engagement Ledger
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Keynotes, Chairs &amp; Workshops
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]"
              role="tablist"
              aria-label="Filter academic events by format"
            >
              {EVENT_FILTERS.map((tp) => {
                const active = typeFilter === tp;
                return (
                  <button
                    key={tp}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTypeFilter(tp)}
                    className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                        : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:text-[#173F35] dark:hover:text-[#F5F0E6]'
                    }`}
                  >
                    {tp === 'All' ? 'All Engagements' : tp}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <StaggerContainer className="divide-y divide-[#D8D0C2] dark:divide-[#2C473F] border-y border-[#D8D0C2] dark:border-[#2C473F]">
            {filteredEvents.map((ev) => (
              <StaggerItem
                key={ev.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <p className="font-mono text-sm font-medium text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                    {ev.date}
                  </p>
                  <p className="text-xs font-medium text-[#173F35] dark:text-[#F5F0E6]">
                    {ev.type}
                  </p>
                  <p className="text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70">{ev.audience}</p>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    {ev.title}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                    {ev.venue}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed max-w-3xl">
                    {ev.summary}
                  </p>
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
            route: 'teaching',
            kicker: 'Courses',
            title: 'Teaching & Learning',
            description: 'Explore academic courses taught, assessment rubrics, and syllabi.',
          },
          {
            route: 'activities',
            kicker: 'Service',
            title: 'Professional Activities',
            description: 'Review editorial advisory boards and accreditation audit leadership.',
          },
          {
            route: 'contact',
            kicker: 'Invitations',
            title: 'Gallery, Media & Contact',
            description: 'Submit speaking invitations or browse symposium photography.',
          },
        ]}
      />
    </div>
  );
}
