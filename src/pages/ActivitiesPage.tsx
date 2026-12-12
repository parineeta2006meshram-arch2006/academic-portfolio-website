import React, { useMemo, useState } from 'react';
import { PageRoute, ProfessionalActivity } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

type ActivityFilter = 'All' | ProfessionalActivity['category'];

const ACTIVITY_FILTERS: ActivityFilter[] = [
  'All',
  'Editorial Service',
  'Accreditation & Policy',
  'Technical Societies',
  'Community & Industry',
];

interface ActivitiesPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ActivitiesPage({ onNavigate }: ActivitiesPageProps) {
  const { activities, leadership } = portfolioData;
  const [filter, setFilter] = useState<ActivityFilter>('All');

  const filteredActivities = useMemo(() => {
    if (filter === 'All') return activities;
    return activities.filter((a) => a.category === filter);
  }, [activities, filter]);

  return (
    <div>
      <PageHeader
        route="activities"
        headline="Professional Activities & Institutional Contributions"
        lead="Editorial stewardship, external accreditation assessment, technical society leadership, and incubation mentoring beyond statutory campus administration."
        onNavigate={onNavigate}
      />

      {/* CONTEXTUAL EDITORIAL INTRO */}
      <section className="py-16 lg:py-20 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              01. Peer &amp; Civic Stewardship
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
              Contributing to the Broader Academic &amp; Engineering Ecosystem
            </h2>
            <p className="text-sm sm:text-base text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-[1.75]">
              Academic leadership extends beyond a single campus through rigorous peer review,
              inter-university accreditation audits, doctoral thesis examinations, and translational
              innovation mentorship at regional incubation studios.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <EditorialImage
              src={leadership.convocationImage}
              alt="Academic council and inter-institutional governance assembly"
              caption="Fig. 03 — Inter-institutional academic quality and senate deliberation."
              aspectClass="aspect-[4/3]"
            />
          </Reveal>
        </div>
      </section>

      {/* FILTERABLE SERVICE LEDGER */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                02. Service Directory
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Editorial, Accreditation &amp; Society Appointments
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]"
              role="tablist"
              aria-label="Filter professional activities"
            >
              {ACTIVITY_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                        : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:text-[#173F35] dark:hover:text-[#F5F0E6]'
                    }`}
                  >
                    {cat === 'All' ? 'All Contributions' : cat}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredActivities.map((act) => (
              <StaggerItem
                key={act.id}
                className="p-6 sm:p-8 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#8E5630] dark:text-[#BD8056]">
                      {act.category}
                    </span>
                    <span className="font-mono text-[#26332F]/75 dark:text-[#E7E1D6]/75 tabular-nums">
                      {act.period}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                    {act.role}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                    {act.organization}
                  </p>
                  <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed pt-1">
                    {act.description}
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
            route: 'leadership',
            kicker: 'Governance',
            title: 'Leadership, Vision & Governance',
            description: 'Return to institutional strategic roadmap and statutory committee boards.',
          },
          {
            route: 'conferences',
            kicker: 'Symposia',
            title: 'Conferences, Workshops & Guest Lectures',
            description: 'Explore keynote addresses, committee chairs, and invited workshops.',
          },
          {
            route: 'contact',
            kicker: 'Engagement',
            title: 'Gallery, Media & Contact',
            description: 'Send invitations for keynote addresses, accreditation panels, or advisories.',
          },
        ]}
      />
    </div>
  );
}
