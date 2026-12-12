import React from 'react';
import { FileText } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
}

export function AboutPage({ onNavigate, onOpenCV }: AboutPageProps) {
  const { profile, currentChairs, qualifications } = portfolioData;

  return (
    <div>
      <PageHeader
        route="about"
        headline="About & Academic Profile"
        lead="Intellectual biography, guiding academic principles, and executive appointments across research, teaching, and autonomous governance."
        onNavigate={onNavigate}
        rightSlot={
          <div className="p-5 bg-[#F5F0E6] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-2">
            <p className="text-xs font-medium text-[#8E5630] dark:text-[#BD8056]">
              {profile.designation}
            </p>
            <p className="text-xs text-[#26332F]/80 dark:text-[#E7E1D6]/80">{profile.institution}</p>
            <button
              type="button"
              onClick={onOpenCV}
              className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#BD8056]" aria-hidden="true" />
              <span>View Complete Curriculum Vitae</span>
            </button>
          </div>
        }
      />

      {/* BIOGRAPHY & PORTRAIT ASYMMETRIC SECTION */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <div className="p-4 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F]">
              <EditorialImage
                src={profile.portraitImage}
                alt={profile.fullName}
                caption={profile.portraitCaption}
                aspectClass="aspect-[3/4]"
                imgClassName="object-top"
                priority
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                01. Scholarly Biography
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                Bridging Distributed Systems Research &amp; Institutional Stewardship
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-[1.78]">
              {profile.extendedBio.map((para, i) => (
                <p key={i} className={i === 0 ? 'editorial-dropcap' : ''}>
                  {para}
                </p>
              ))}
            </div>

            <div className="pt-6 border-t border-[#D8D0C2] dark:border-[#2C473F] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#8E5630] dark:text-[#BD8056]">
                  Primary Discipline
                </p>
                <p className="mt-1 text-sm font-medium text-[#173F35] dark:text-[#F5F0E6]">
                  {profile.department}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#8E5630] dark:text-[#BD8056]">
                  Doctoral Credential
                </p>
                <p className="mt-1 text-sm font-medium text-[#173F35] dark:text-[#F5F0E6]">
                  {qualifications[0].degree} ({qualifications[0].year})
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GUIDING ACADEMIC VALUES */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              02. Academic Ethos
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Foundational Commitments in Scholarship &amp; Leadership
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {profile.academicValues.map((val, idx) => (
              <StaggerItem
                key={val.title}
                className="p-6 sm:p-8 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-3"
              >
                <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                  Pillar 0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                  {val.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CONCURRENT CHAIRS & CAMPUS CONTEXT */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                03. Active Chairs &amp; Roles
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                Concurrent Institutional Appointments
              </h2>
            </div>

            <div className="divide-y divide-[#D8D0C2] dark:divide-[#2C473F] border-y border-[#D8D0C2] dark:border-[#2C473F]">
              {currentChairs.map((chair) => (
                <div
                  key={chair.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                      {chair.title}
                    </h3>
                    <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75 mt-0.5">
                      {chair.organization}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] tabular-nums shrink-0">
                    {chair.since}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <EditorialImage
              src={profile.campusImage}
              alt="Main Academic Quadrangle and Engineering Colonnade"
              caption={profile.campusCaption}
              aspectClass="aspect-[16/9]"
            />
          </Reveal>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'qualifications',
            kicker: 'Credentials',
            title: 'Qualifications & Career Timeline',
            description: 'Inspect doctoral degrees, executive training, and interactive appointment history.',
          },
          {
            route: 'leadership',
            kicker: 'Governance',
            title: 'Leadership, Vision & Governance',
            description: 'Read institutional vision 2030 and statutory governance committee mandates.',
          },
          {
            route: 'awards',
            kicker: 'Honours',
            title: 'Awards & Recognition',
            description: 'Explore academic fellowships, citations, and leadership distinctions.',
          },
        ]}
      />
    </div>
  );
}
