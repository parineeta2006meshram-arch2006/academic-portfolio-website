import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Award, BookOpen, Compass, FileText } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import {
  CountUpNumber,
  EditorialImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageCrossLinks } from '../components/PageShell';
import { AcademicCommandCentre } from '../components/AcademicCommandCentre';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
}

interface VisionDomain {
  id: string;
  code: string;
  label: string;
  metric: string;
  summary: string;
  route: PageRoute;
  ctaLabel: string;
  arcPath: string;
  labelX: number;
  labelY: number;
}

const VISION_DOMAINS: VisionDomain[] = [
  {
    id: 'governance',
    code: '01',
    label: 'Governance',
    metric: '5 Statutory Boards',
    summary:
      'Autonomous curriculum reform, IQAC quality assurance, and ethical institutional stewardship.',
    route: 'leadership',
    ctaLabel: 'Explore Leadership & Vision',
    arcPath: 'M 100 100 L 100 16 A 84 84 0 0 1 184 100 Z',
    labelX: 138,
    labelY: 64,
  },
  {
    id: 'research',
    code: '02',
    label: 'Research',
    metric: '₹48 Cr Grants · 12 Patents',
    summary:
      'Deterministic edge consensus, energy-proportional computing, and cyber-physical assurance.',
    route: 'research',
    ctaLabel: 'Inspect Research Matrix',
    arcPath: 'M 100 100 L 184 100 A 84 84 0 0 1 100 184 Z',
    labelX: 138,
    labelY: 140,
  },
  {
    id: 'pedagogy',
    code: '03',
    label: 'Pedagogy',
    metric: '28 Ph.D. Scholars',
    summary:
      'Studio-grounded systems instruction, primary literature seminars, and doctoral supervision.',
    route: 'teaching',
    ctaLabel: 'Explore Teaching & Mentorship',
    arcPath: 'M 100 100 L 100 184 A 84 84 0 0 1 16 100 Z',
    labelX: 62,
    labelY: 140,
  },
  {
    id: 'stewardship',
    code: '04',
    label: 'Impact',
    metric: '9 Global MoUs · 42% Solar',
    summary:
      'Translational incubation catalysts, open-access scholarly archives, and sustainable campus labs.',
    route: 'laboratory',
    ctaLabel: 'Tour Research Facilities',
    arcPath: 'M 100 100 L 16 100 A 84 84 0 0 1 100 16 Z',
    labelX: 62,
    labelY: 64,
  },
];

export function HomePage({ onNavigate, onOpenCV }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [activeDomainId, setActiveDomainId] = useState<string>(VISION_DOMAINS[0].id);

  const {
    profile,
    homeMetrics,
    qualifications,
    currentChairs,
    careerTimeline,
    recentHighlights,
    leadership,
  } = portfolioData;

  const activeDomain =
    VISION_DOMAINS.find((d) => d.id === activeDomainId) || VISION_DOMAINS[0];

  return (
    <div>
      {/* 1. EXECUTIVE HELM HERO SECTION (INSPIRED BY PAGE 01) */}
      <section className="relative bg-[#173F35] dark:bg-[#0D1E19] text-[#F5F0E6] border-b border-[#26332F] dark:border-[#2C473F] overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-18">
        {/* Subtle Architectural Grid & Geometric Backdrop */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        >
          <defs>
            <pattern id="execHelmGrid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M 56 0 L 0 0 0 56"
                fill="none"
                stroke="#BD8056"
                strokeWidth="0.4"
                strokeOpacity="0.32"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#execHelmGrid)" />
          <line
            x1="0%"
            y1="18%"
            x2="100%"
            y2="82%"
            stroke="#BD8056"
            strokeWidth="0.6"
            strokeDasharray="4 8"
            strokeOpacity="0.28"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Main Split Composition: Portrait on Left, Executive Identity + Vision Wheel on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
            {/* LEFT COLUMN: High-Resolution Framed Portrait + Accreditation Indicator */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col gap-4 max-w-md mx-auto lg:max-w-none w-full"
            >
              <div className="p-3.5 sm:p-4 bg-[#1E4439]/80 dark:bg-[#152B25]/90 border border-[#BD8056]/45 backdrop-blur-xs">
                <div className="relative w-full aspect-[4/5] overflow-hidden border border-[#F5F0E6]/15 bg-[#122D26]">
                  <img
                    src={profile.portraitImage}
                    alt={`${profile.fullName} — ${profile.designation}`}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top block"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#112A23]/95 via-[#112A23]/60 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-[11px] font-mono text-[#F5F0E6]/90">
                    <span>OFFICE OF THE PRINCIPAL</span>
                    <span className="text-[#BD8056]">TENURE 1994–PRESENT</span>
                  </div>
                </div>

                <p className="mt-3 text-xs font-serif italic text-[#F5F0E6]/75 leading-relaxed">
                  {profile.portraitCaption}
                </p>
              </div>

              {/* Accreditation & Credentials Indicator Panel */}
              <div className="p-4 sm:p-5 bg-[#1E4439]/80 dark:bg-[#152B25]/90 border border-[#F5F0E6]/18 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#BD8056]">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Institutional Accreditation (Sample)</span>
                  </div>
                  <p className="text-xs text-[#F5F0E6]/80">{profile.honorific}</p>
                </div>
                <div className="text-right shrink-0 pl-4 border-l border-[#F5F0E6]/15">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F0E6] leading-none">
                    NAAC A+
                  </div>
                  <p className="mt-1 text-[10px] font-mono text-[#BD8056] uppercase tracking-wider">
                    Autonomous Standing
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Executive Identity, KPI Strip, Circular Vision Diagram & Manifesto */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between gap-6"
            >
              {/* Identity Block */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tracking-[0.14em] uppercase text-[#BD8056]">
                  <span>01 / Executive Helm</span>
                  <span aria-hidden="true">·</span>
                  <span>Academic Profile &amp; Strategic Vision</span>
                </div>

                <div className="space-y-2">
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.45rem] font-semibold tracking-tight text-[#F5F0E6] leading-[1.06] text-balance">
                    {profile.fullName}
                  </h1>
                  <p className="font-serif text-xl sm:text-2xl text-[#BD8056] font-medium">
                    {profile.designation}
                  </p>
                  <p className="text-sm text-[#F5F0E6]/80">
                    {profile.department}
                    <span className="mx-2 text-[#BD8056]" aria-hidden="true">
                      /
                    </span>
                    {profile.institution}
                  </p>
                </div>

                {/* Concise Vision Statement / Manifesto */}
                <div className="p-4 sm:p-5 bg-[#1E4439]/65 dark:bg-[#152B25]/80 border border-[#F5F0E6]/15 space-y-2">
                  <p className="text-sm sm:text-[15px] text-[#F5F0E6]/90 leading-[1.7]">
                    {profile.executiveBio}
                  </p>
                  <p className="font-serif italic text-sm text-[#BD8056]">
                    “{leadership.philosophyQuote}”
                  </p>
                </div>
              </div>

              {/* Prominent Executive Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 bg-[#1E4439]/80 dark:bg-[#152B25]/90 border border-[#F5F0E6]/18">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F0E6] tabular-nums">
                    <CountUpNumber value={32} suffix="+" />
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#BD8056]">Years in Academia</p>
                  <p className="text-[11px] text-[#F5F0E6]/65">Teaching &amp; Governance</p>
                </div>
                <div className="p-3.5 bg-[#1E4439]/80 dark:bg-[#152B25]/90 border border-[#F5F0E6]/18">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F0E6] tabular-nums">
                    <CountUpNumber value={48} prefix="₹" suffix=" Cr" />
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#BD8056]">Sponsored Grants</p>
                  <p className="text-[11px] text-[#F5F0E6]/65">Extramural Portfolio</p>
                </div>
                <div className="p-3.5 bg-[#1E4439]/80 dark:bg-[#152B25]/90 border border-[#F5F0E6]/18">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F0E6] tabular-nums">
                    <CountUpNumber value={12} />
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#BD8056]">Patents Filed</p>
                  <p className="text-[11px] text-[#F5F0E6]/65">28 Ph.D. Scholars</p>
                </div>
                <div className="p-3.5 bg-[#1E4439]/80 dark:bg-[#152B25]/90 border border-[#F5F0E6]/18">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F0E6] tabular-nums">
                    <CountUpNumber value={240} suffix="+" />
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#BD8056]">Scholarly Works</p>
                  <p className="text-[11px] text-[#F5F0E6]/65">h-index 54 (Sample)</p>
                </div>
              </div>

              {/* Interactive Circular Academic Visualization (Vision & Domain Wheel) */}
              <div className="p-5 bg-[#1E4439]/80 dark:bg-[#152B25]/90 border border-[#BD8056]/40 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5 flex items-center justify-center">
                  <svg
                    viewBox="0 0 200 200"
                    className="w-44 h-44 sm:w-48 sm:h-48 select-none"
                    role="img"
                    aria-label="Interactive circular diagram of academic vision and expertise domains"
                  >
                    <circle
                      cx="100"
                      cy="100"
                      r="93"
                      fill="none"
                      stroke="#BD8056"
                      strokeOpacity="0.35"
                      strokeDasharray="3 4"
                      strokeWidth="1"
                    />
                    {VISION_DOMAINS.map((dom) => {
                      const isActive = dom.id === activeDomain.id;
                      return (
                        <g
                          key={dom.id}
                          onMouseEnter={() => setActiveDomainId(dom.id)}
                          onClick={() => setActiveDomainId(dom.id)}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          aria-label={`Select ${dom.label} pillar`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveDomainId(dom.id);
                            }
                          }}
                        >
                          <path
                            d={dom.arcPath}
                            fill={isActive ? '#BD8056' : '#173F35'}
                            fillOpacity={isActive ? 0.92 : 0.85}
                            stroke="#F5F0E6"
                            strokeOpacity={isActive ? 0.8 : 0.25}
                            strokeWidth="1.2"
                            className="transition-colors duration-200"
                          />
                          <text
                            x={dom.labelX}
                            y={dom.labelY}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill={isActive ? '#173F35' : '#F5F0E6'}
                            fontSize="10.5"
                            fontWeight={isActive ? '700' : '500'}
                            fontFamily="Plus Jakarta Sans, sans-serif"
                            className="pointer-events-none"
                          >
                            {dom.label}
                          </text>
                        </g>
                      );
                    })}
                    {/* Central Hub */}
                    <circle
                      cx="100"
                      cy="100"
                      r="31"
                      fill="#122D26"
                      stroke="#BD8056"
                      strokeWidth="1.5"
                    />
                    <text
                      x="100"
                      y="96"
                      textAnchor="middle"
                      fill="#BD8056"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                      letterSpacing="0.8"
                    >
                      VISION
                    </text>
                    <text
                      x="100"
                      y="109"
                      textAnchor="middle"
                      fill="#F5F0E6"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="Cormorant Garamond, serif"
                    >
                      WHEEL
                    </text>
                  </svg>
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#BD8056] uppercase tracking-wider">
                      Pillar {activeDomain.code} · {activeDomain.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#F5F0E6]/75 tabular-nums">
                      {activeDomain.metric}
                    </span>
                  </div>

                  <p className="text-sm text-[#F5F0E6]/90 leading-relaxed">
                    {activeDomain.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {VISION_DOMAINS.map((dom) => {
                      const active = dom.id === activeDomain.id;
                      return (
                        <button
                          key={dom.id}
                          type="button"
                          onClick={() => setActiveDomainId(dom.id)}
                          className={`px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                            active
                              ? 'bg-[#BD8056] text-[#173F35] border-[#BD8056]'
                              : 'bg-transparent text-[#F5F0E6]/80 border-[#F5F0E6]/20 hover:border-[#BD8056]'
                          }`}
                        >
                          {dom.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(activeDomain.route)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BD8056] hover:text-[#F5F0E6] transition-colors pt-1"
                  >
                    <span>{activeDomain.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('leadership')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#BD8056] text-[#173F35] text-sm font-semibold hover:bg-[#F5F0E6] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD8056]"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Explore Institutional Vision</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="inline-flex items-center gap-2.5 px-5 py-3 border border-[#F5F0E6]/35 text-[#F5F0E6] bg-transparent text-sm font-medium hover:border-[#BD8056] hover:text-[#BD8056] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F0E6]"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Browse Scholarly Archive</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCV}
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs font-medium text-[#F5F0E6]/85 hover:text-[#BD8056] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="w-3.5 h-3.5 text-[#BD8056]" aria-hidden="true" />
                  <span>Curriculum Vitae Dossier</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* FEATURED INSTITUTIONAL HIGHLIGHT STRIP */}
          <div className="p-5 sm:p-6 bg-[#1E4439]/85 dark:bg-[#152B25]/95 border border-[#BD8056]/40 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#BD8056]">
                <span>Featured Institutional Initiative</span>
                <span aria-hidden="true">·</span>
                <span>{recentHighlights[0].date}</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#F5F0E6]">
                {recentHighlights[0].title}
              </h2>
              <p className="text-xs sm:text-sm text-[#F5F0E6]/80 leading-relaxed max-w-3xl">
                {recentHighlights[0].summary}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => onNavigate('leadership')}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#BD8056] text-[#F5F0E6] text-xs font-medium hover:bg-[#BD8056] hover:text-[#173F35] transition-colors whitespace-nowrap"
              >
                <span>Vision 2030 Dossier</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href="#academic-command-centre"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('academic-command-centre')?.scrollIntoView({
                    behavior: prefersReduced ? 'auto' : 'smooth',
                    block: 'start',
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#F5F0E6]/25 text-[#F5F0E6]/85 text-xs font-medium hover:border-[#F5F0E6] hover:text-[#F5F0E6] transition-colors whitespace-nowrap"
              >
                <span>Command Centre ↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY ACHIEVEMENTS & STATISTICS BAND */}
      <section className="bg-[#173F35] dark:bg-[#10221D] text-[#F5F0E6] border-b border-[#26332F] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#F5F0E6]/15">
            {homeMetrics.map((metric) => (
              <div key={metric.id} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F0E6] tabular-nums">
                  {typeof metric.numericValue === 'number' ? (
                    <CountUpNumber
                      value={metric.numericValue}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  ) : (
                    metric.displayText
                  )}
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#BD8056]">{metric.label}</p>
                <p className="mt-1 text-xs text-[#F5F0E6]/70 leading-relaxed">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ACADEMIC COMMAND CENTRE */}
      <AcademicCommandCentre onNavigate={onNavigate} onOpenCV={onOpenCV} />

      {/* 3. ACADEMIC EXPERIENCE & CREDENTIALS */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                  01. Executive Profile
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                  Scholarship Anchored in Institutional Stewardship
                </h2>
              </div>

              <div className="space-y-4 text-[15px] sm:text-base text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-[1.75]">
                {profile.extendedBio.slice(0, 2).map((para, index) => (
                  <p key={index} className={index === 0 ? 'editorial-dropcap' : ''}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
                >
                  <span>Read Full Academic Profile &amp; Ethos</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-4 border-t border-[#D8D0C2] dark:border-[#2C473F]">
                <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6] mb-4">
                  Concurrent Appointments &amp; Editorial Roles
                </h3>
                <div className="space-y-3">
                  {currentChairs.map((chair) => (
                    <div
                      key={chair.title}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#D8D0C2]/60 dark:border-[#2C473F]/60 last:border-none"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#173F35] dark:text-[#F5F0E6]">
                          {chair.title}
                        </p>
                        <p className="text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/75">
                          {chair.organization}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] tabular-nums shrink-0">
                        {chair.since}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="p-6 sm:p-8 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                        02. Academic Credentials
                      </p>
                      <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                        Degrees &amp; Formal Training
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('qualifications')}
                      className="text-xs font-medium text-[#8E5630] dark:text-[#BD8056] hover:text-[#173F35] dark:hover:text-[#F5F0E6] underline underline-offset-4 shrink-0"
                    >
                      Full Dossier
                    </button>
                  </div>

                  <div className="mt-8 space-y-6">
                    {qualifications.map((qual) => (
                      <div
                        key={qual.id}
                        className="pb-6 border-b border-[#D8D0C2] dark:border-[#2C473F] last:border-none last:pb-0"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                            {qual.degree}
                          </h3>
                          <span className="font-mono text-xs font-medium text-[#8E5630] dark:text-[#BD8056] tabular-nums shrink-0">
                            {qual.year}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#26332F] dark:text-[#E7E1D6]">
                          {qual.discipline}
                        </p>
                        <p className="mt-0.5 text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                          {qual.institution}
                        </p>
                        {qual.note && (
                          <p className="mt-2 text-xs font-serif italic text-[#26332F]/75 dark:text-[#BD8056]">
                            {qual.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#D8D0C2] dark:border-[#2C473F] text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/70">
                  {profile.sampleNotice}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. PROFESSIONAL JOURNEY TIMELINE */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                03. Career Progression
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                Three Decades of Academic &amp; Executive Service
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('qualifications')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors shrink-0"
            >
              <span>Interactive Career Timeline</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </Reveal>

          <StaggerContainer className="relative space-y-0 border-t border-[#D8D0C2] dark:border-[#2C473F]">
            {careerTimeline.map((item) => (
              <StaggerItem
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-b border-[#D8D0C2] dark:border-[#2C473F] group hover:bg-[#EDE6D8]/50 dark:hover:bg-[#1A332C]/60 transition-colors px-2 sm:px-4 -mx-2 sm:-mx-4"
              >
                <div className="md:col-span-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm font-medium text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                    {item.period}
                  </span>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                      {item.role}
                    </h3>
                    {item.highlight && (
                      <span className="text-xs font-medium text-[#8E5630] dark:text-[#BD8056]">
                        {item.highlight}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#26332F]/65 dark:text-[#E7E1D6]/70">
                    {item.institution} · {item.location}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed max-w-3xl">
                    {item.summary}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. RECENT ACADEMIC MILESTONES & FEATURED CONTRIBUTIONS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
                04. Institutional Footprint
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6] text-balance">
                Recent Milestones &amp; Portfolio Highlights
              </h2>
              <p className="text-sm sm:text-base text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                Explore dedicated dossiers detailing autonomous institutional governance,
                sponsored laboratories, peer-reviewed scholarship, and doctoral mentorship.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <EditorialImage
                src={profile.campusImage}
                alt="Institutional campus quadrangle and engineering colonnade"
                caption={profile.campusCaption}
                aspectClass="aspect-[16/9]"
              />
            </Reveal>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {recentHighlights.map((hl) => (
              <StaggerItem
                key={hl.id}
                className="p-6 sm:p-7 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between hover:border-[#BD8056] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#8E5630] dark:text-[#BD8056]">
                    <span>{hl.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{hl.date}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6] leading-snug">
                    {hl.title}
                  </h3>
                  <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                    {hl.summary}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#D8D0C2] dark:border-[#2C473F]">
                  <button
                    type="button"
                    onClick={() => onNavigate(hl.targetPage)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
                  >
                    <span>{hl.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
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
            route: 'awards',
            kicker: 'Recognition',
            title: 'Awards & Honours Timeline',
            description: 'Browse fellowships, institutional leadership citations, and academic distinctions.',
          },
          {
            route: 'publications',
            kicker: 'Scholarship',
            title: 'Publications & Citations Archive',
            description: 'Search peer-reviewed journal papers, conference proceedings, and BibTeX records.',
          },
          {
            route: 'contact',
            kicker: 'Engagement',
            title: 'Gallery, Media & Office Contact',
            description: 'Explore campus photography and reach the administrative office desk.',
          },
        ]}
      />
    </div>
  );
}
