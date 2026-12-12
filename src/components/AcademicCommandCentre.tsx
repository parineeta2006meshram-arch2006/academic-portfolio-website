import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  BookMarked,
  Calendar,
  Compass,
  FlaskConical,
  GraduationCap,
  Layers,
  Mic,
  ShieldCheck,
} from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import { PAGE_META } from '../config/navigation';
import { Reveal } from './MotionPrimitives';

type CommandCluster = 'all' | 'executive' | 'research' | 'teaching';

interface AcademicCommandCentreProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
}

const CITATION_SERIES = [
  { year: '2020', count: 4120 },
  { year: '2021', count: 5080 },
  { year: '2022', count: 6150 },
  { year: '2023', count: 7290 },
  { year: '2024', count: 8410 },
  { year: '2025', count: 9420 },
];

const VISION_QUADRANTS = [
  {
    id: 'governance',
    label: 'Governance',
    detail: 'Statutory Academic Council, IQAC & transparent autonomous stewardship.',
    route: 'leadership' as PageRoute,
  },
  {
    id: 'research',
    label: 'Research',
    detail: 'Fault-tolerant edge consensus & sustainable distributed architectures.',
    route: 'research' as PageRoute,
  },
  {
    id: 'pedagogy',
    label: 'Pedagogy',
    detail: 'Studio-based systems engineering & primary literature seminars.',
    route: 'teaching' as PageRoute,
  },
  {
    id: 'stewardship',
    label: 'Stewardship',
    detail: 'Solar microgrid campus, open archives & doctoral mentorship.',
    route: 'activities' as PageRoute,
  },
];

const QUICK_INDEX_ORDER: PageRoute[] = [
  'home',
  'about',
  'leadership',
  'qualifications',
  'research',
  'projects',
  'publications',
  'patents',
  'teaching',
  'mentorship',
  'awards',
  'laboratory',
  'conferences',
  'activities',
  'contact',
];

export function AcademicCommandCentre({
  onNavigate,
  onOpenCV,
}: AcademicCommandCentreProps) {
  const prefersReduced = useReducedMotion();
  const [cluster, setCluster] = useState<CommandCluster>('all');
  const [activeQuadrant, setActiveQuadrant] = useState(VISION_QUADRANTS[0]);
  const [hoveredCitationIdx, setHoveredCitationIdx] = useState<number>(
    CITATION_SERIES.length - 1
  );
  const [hoveredPanel, setHoveredPanel] = useState<string | null>(null);

  const isHighlighted = (panelCluster: Exclude<CommandCluster, 'all'>) =>
    cluster === 'all' || cluster === panelCluster;

  // Build SVG polyline points for Citation Trajectory Chart
  const chartW = 280;
  const chartH = 92;
  const padX = 12;
  const padY = 12;
  const minVal = 3500;
  const maxVal = 9800;

  const points = CITATION_SERIES.map((pt, idx) => {
    const x =
      padX + (idx / (CITATION_SERIES.length - 1)) * (chartW - padX * 2);
    const y =
      chartH -
      padY -
      ((pt.count - minVal) / (maxVal - minVal)) * (chartH - padY * 2);
    return { ...pt, x, y };
  });

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `${points[0].x},${chartH - padY} ${linePoints} ${
    points[points.length - 1].x
  },${chartH - padY}`;

  const activeCitation = points[hoveredCitationIdx] || points[points.length - 1];

  return (
    <section
      id="academic-command-centre"
      className="relative py-16 lg:py-24 bg-[#173F35] dark:bg-[#0D1E19] text-[#F5F0E6] border-b border-[#26332F] dark:border-[#2C473F] overflow-hidden"
    >
      {/* Subtle Architectural Blueprint Grid & Geometric Connectors */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
      >
        <defs>
          <pattern
            id="commandGrid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#BD8056"
              strokeWidth="0.4"
              strokeOpacity="0.35"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#commandGrid)" />
        {/* Diagonal architectural connecting vectors */}
        <line
          x1="15%"
          y1="20%"
          x2="85%"
          y2="45%"
          stroke="#BD8056"
          strokeWidth="0.75"
          strokeDasharray="4 6"
          strokeOpacity="0.45"
        />
        <line
          x1="22%"
          y1="78%"
          x2="78%"
          y2="24%"
          stroke="#F5F0E6"
          strokeWidth="0.6"
          strokeDasharray="3 7"
          strokeOpacity="0.25"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Interactive Domain Filter */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#BD8056]">
              <span>Executive Architecture</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Academic Command Centre</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#F5F0E6] leading-tight text-balance">
              Connected Portfolio Matrix Across Governance, Scholarship &amp; Pedagogy
            </h2>
            <p className="text-sm sm:text-[15px] text-[#F5F0E6]/75 leading-relaxed">
              Inspect live previews of institutional leadership, citation trajectories, funded
              laboratories, monographs, and teaching schedules—select any panel to open its
              dedicated dossier.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 p-1 bg-[#26332F] dark:bg-[#152B25] border border-[#F5F0E6]/15 shrink-0"
            role="tablist"
            aria-label="Filter command centre panels"
          >
            {(
              [
                { id: 'all', label: 'All Pillars' },
                { id: 'executive', label: 'Executive & Governance' },
                { id: 'research', label: 'Research & Grants' },
                { id: 'teaching', label: 'Teaching & Reach' },
              ] as { id: CommandCluster; label: string }[]
            ).map((tab) => {
              const active = cluster === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCluster(tab.id)}
                  className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#BD8056] text-[#173F35]'
                      : 'text-[#F5F0E6]/75 hover:text-[#F5F0E6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 6 INTERCONNECTED COMMAND PANELS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* PANEL 01: THE EXECUTIVE HELM (Col 4) */}
          <motion.div
            onMouseEnter={() => setHoveredPanel('p1')}
            onMouseLeave={() => setHoveredPanel(null)}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-4 p-6 bg-[#1E3B33] dark:bg-[#142923] border transition-all duration-200 flex flex-col justify-between space-y-5 ${
              hoveredPanel === 'p1'
                ? 'border-[#BD8056] shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
                : 'border-[#F5F0E6]/18'
            } ${!isHighlighted('executive') ? 'opacity-45' : 'opacity-100'}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F5F0E6]/12">
                <div className="flex items-center gap-2 text-xs text-[#BD8056]">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono">01. Executive Helm</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F0E6]/85 hover:text-[#BD8056] transition-colors"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={portfolioData.profile.portraitImage}
                  alt={portfolioData.profile.shortName}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-16 h-20 object-cover object-top border border-[#BD8056]/50 shrink-0"
                />
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-semibold text-[#F5F0E6]">
                    {portfolioData.profile.shortName}
                  </h3>
                  <p className="text-xs text-[#F5F0E6]/75 leading-snug">
                    {portfolioData.profile.designation}
                  </p>
                  <p className="font-mono text-[11px] text-[#BD8056] tabular-nums">
                    Tenure 1994–Present · NAAC A+
                  </p>
                </div>
              </div>

              {/* Interactive 4-Quadrant Strategic Vision Matrix */}
              <div className="p-3.5 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] text-[#F5F0E6]/70">
                  <span>Strategic Vision Wheel</span>
                  <span className="text-[#BD8056] font-medium">{activeQuadrant.label}</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {VISION_QUADRANTS.map((q) => {
                    const active = activeQuadrant.id === q.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onMouseEnter={() => setActiveQuadrant(q)}
                        onClick={() => onNavigate(q.route)}
                        className={`px-2.5 py-2 text-left text-xs border transition-colors ${
                          active
                            ? 'bg-[#BD8056] text-[#173F35] border-[#BD8056] font-semibold'
                            : 'bg-[#26332F]/60 text-[#F5F0E6]/85 border-[#F5F0E6]/15 hover:border-[#BD8056]'
                        }`}
                      >
                        {q.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[#F5F0E6]/75 leading-relaxed min-h-[2.4rem]">
                  {activeQuadrant.detail}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F5F0E6]/12 flex flex-wrap items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('qualifications')}
                className="text-[#F5F0E6]/80 hover:text-[#BD8056] transition-colors"
              >
                Qualifications →
              </button>
              <button
                type="button"
                onClick={onOpenCV}
                className="text-[#BD8056] hover:text-[#F5F0E6] font-medium transition-colors"
              >
                Open CV Dossier
              </button>
            </div>
          </motion.div>

          {/* PANEL 02: RESEARCH & CITATION MATRIX (Col 4) */}
          <motion.div
            onMouseEnter={() => setHoveredPanel('p2')}
            onMouseLeave={() => setHoveredPanel(null)}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-4 p-6 bg-[#1E3B33] dark:bg-[#142923] border transition-all duration-200 flex flex-col justify-between space-y-5 ${
              hoveredPanel === 'p2'
                ? 'border-[#BD8056] shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
                : 'border-[#F5F0E6]/18'
            } ${!isHighlighted('research') ? 'opacity-45' : 'opacity-100'}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F5F0E6]/12">
                <div className="flex items-center gap-2 text-xs text-[#BD8056]">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono">02. Citation Matrix</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('publications')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F0E6]/85 hover:text-[#BD8056] transition-colors"
                >
                  <span>Publications</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-2.5 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12">
                  <div className="font-serif text-2xl font-semibold text-[#F5F0E6] tabular-nums">
                    54
                  </div>
                  <div className="text-[11px] text-[#BD8056]">h-index</div>
                </div>
                <div className="p-2.5 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12">
                  <div className="font-serif text-2xl font-semibold text-[#F5F0E6] tabular-nums">
                    9,420
                  </div>
                  <div className="text-[11px] text-[#BD8056]">Citations</div>
                </div>
                <div className="p-2.5 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12">
                  <div className="font-serif text-2xl font-semibold text-[#F5F0E6] tabular-nums">
                    142
                  </div>
                  <div className="text-[11px] text-[#BD8056]">i10-index</div>
                </div>
              </div>

              {/* Interactive SVG Citation Trajectory */}
              <div className="p-3.5 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#F5F0E6]/70">Citation Trajectory (Sample)</span>
                  <span className="font-mono text-[#BD8056] tabular-nums">
                    {activeCitation.year}: {activeCitation.count.toLocaleString()}
                  </span>
                </div>
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-24 overflow-visible"
                  role="img"
                  aria-label="Sample cumulative citation growth chart from 2020 to 2025"
                >
                  <defs>
                    <linearGradient id="copperArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#BD8056" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#BD8056" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <polygon points={areaPoints} fill="url(#copperArea)" />
                  <polyline
                    fill="none"
                    stroke="#BD8056"
                    strokeWidth="2"
                    points={linePoints}
                  />
                  {points.map((pt, i) => {
                    const isFocused = i === hoveredCitationIdx;
                    return (
                      <g key={pt.year}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isFocused ? 5 : 3.2}
                          fill={isFocused ? '#F5F0E6' : '#BD8056'}
                          stroke="#173F35"
                          strokeWidth="1.5"
                          className="cursor-pointer transition-all"
                          onMouseEnter={() => setHoveredCitationIdx(i)}
                          onClick={() => setHoveredCitationIdx(i)}
                        />
                      </g>
                    );
                  })}
                </svg>
                <div className="flex justify-between text-[10px] font-mono text-[#F5F0E6]/60 tabular-nums">
                  {points.map((pt, i) => (
                    <button
                      key={pt.year}
                      type="button"
                      onClick={() => setHoveredCitationIdx(i)}
                      className={`hover:text-[#BD8056] ${
                        i === hoveredCitationIdx ? 'text-[#BD8056] font-semibold' : ''
                      }`}
                    >
                      {pt.year}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F5F0E6]/12 flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="text-[#F5F0E6]/80 hover:text-[#BD8056] transition-colors"
              >
                Research Overview →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="text-[#BD8056] hover:text-[#F5F0E6] font-medium transition-colors"
              >
                Search 7 Works
              </button>
            </div>
          </motion.div>

          {/* PANEL 03: GRANTS, LAB & RESEARCH SPHERE (Col 4) */}
          <motion.div
            onMouseEnter={() => setHoveredPanel('p3')}
            onMouseLeave={() => setHoveredPanel(null)}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-4 p-6 bg-[#1E3B33] dark:bg-[#142923] border transition-all duration-200 flex flex-col justify-between space-y-5 ${
              hoveredPanel === 'p3'
                ? 'border-[#BD8056] shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
                : 'border-[#F5F0E6]/18'
            } ${!isHighlighted('research') ? 'opacity-45' : 'opacity-100'}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F5F0E6]/12">
                <div className="flex items-center gap-2 text-xs text-[#BD8056]">
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono">03. Lab &amp; Grants</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('laboratory')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F0E6]/85 hover:text-[#BD8056] transition-colors"
                >
                  <span>Lab Facility</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Lab Image Preview */}
              <button
                type="button"
                onClick={() => onNavigate('laboratory')}
                className="group relative w-full h-28 overflow-hidden border border-[#F5F0E6]/15 text-left block"
              >
                <img
                  src={portfolioData.research.laboratory.image}
                  alt="Autonomous Systems Laboratory"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173F35]/90 via-[#173F35]/35 to-transparent flex items-end p-3">
                  <span className="text-xs font-medium text-[#F5F0E6]">
                    Centre for Autonomous &amp; Distributed Systems
                  </span>
                </div>
              </button>

              {/* Active Grant Outlays */}
              <div className="space-y-2.5">
                {portfolioData.research.projects.slice(0, 2).map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => onNavigate('projects')}
                    className="w-full text-left p-2.5 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12 hover:border-[#BD8056] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-[#BD8056] font-mono tabular-nums">
                        {pr.grantAmount}
                      </span>
                      <span className="text-[#F5F0E6]/65">{pr.duration}</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#F5F0E6] line-clamp-1">
                      {pr.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#F5F0E6]/12 flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="text-[#F5F0E6]/80 hover:text-[#BD8056] transition-colors"
              >
                Projects &amp; Grants →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('patents')}
                className="text-[#BD8056] hover:text-[#F5F0E6] font-medium transition-colors"
              >
                Patents &amp; IP
              </button>
            </div>
          </motion.div>

          {/* PANEL 04: GOVERNANCE CHRONICLES & GROWTH RING (Col 4) */}
          <motion.div
            onMouseEnter={() => setHoveredPanel('p4')}
            onMouseLeave={() => setHoveredPanel(null)}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-4 p-6 bg-[#1E3B33] dark:bg-[#142923] border transition-all duration-200 flex flex-col justify-between space-y-5 ${
              hoveredPanel === 'p4'
                ? 'border-[#BD8056] shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
                : 'border-[#F5F0E6]/18'
            } ${!isHighlighted('executive') ? 'opacity-45' : 'opacity-100'}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F5F0E6]/12">
                <div className="flex items-center gap-2 text-xs text-[#BD8056]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono">04. Governance</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('leadership')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F0E6]/85 hover:text-[#BD8056] transition-colors"
                >
                  <span>Leadership</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* SVG Impact Ring + Statutory Boards */}
              <div className="flex items-center gap-4 p-3.5 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12">
                <svg viewBox="0 0 64 64" className="w-16 h-16 shrink-0" aria-hidden="true">
                  <circle
                    cx="32"
                    cy="32"
                    r="25"
                    fill="none"
                    stroke="#26332F"
                    strokeWidth="6"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="25"
                    fill="none"
                    stroke="#BD8056"
                    strokeWidth="6"
                    strokeDasharray="128 157"
                    strokeLinecap="butt"
                    transform="rotate(-90 32 32)"
                  />
                  <text
                    x="32"
                    y="35"
                    textAnchor="middle"
                    fill="#F5F0E6"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    100%
                  </text>
                </svg>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#F5F0E6]">
                    Autonomous Curriculum Alignment
                  </p>
                  <p className="text-[11px] text-[#F5F0E6]/70 leading-snug">
                    5 statutory boards · 42% solar microgrid energy offset (Sample)
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                {portfolioData.leadership.governanceRoles.slice(0, 3).map((g) => (
                  <div
                    key={g.id}
                    className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#F5F0E6]/10 last:border-none last:pb-0"
                  >
                    <span className="text-[#F5F0E6]/90 font-medium truncate">{g.body}</span>
                    <span className="text-[#BD8056] text-[11px] shrink-0">{g.designation}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#F5F0E6]/12 flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="text-[#F5F0E6]/80 hover:text-[#BD8056] transition-colors"
              >
                Professional Activities →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('awards')}
                className="text-[#BD8056] hover:text-[#F5F0E6] font-medium transition-colors"
              >
                Awards Timeline
              </button>
            </div>
          </motion.div>

          {/* PANEL 05: DISCOURSE, KEYNOTES & MONOGRAPHS (Col 4) */}
          <motion.div
            onMouseEnter={() => setHoveredPanel('p5')}
            onMouseLeave={() => setHoveredPanel(null)}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-4 p-6 bg-[#1E3B33] dark:bg-[#142923] border transition-all duration-200 flex flex-col justify-between space-y-5 ${
              hoveredPanel === 'p5'
                ? 'border-[#BD8056] shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
                : 'border-[#F5F0E6]/18'
            } ${!isHighlighted('teaching') ? 'opacity-45' : 'opacity-100'}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F5F0E6]/12">
                <div className="flex items-center gap-2 text-xs text-[#BD8056]">
                  <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono">05. Discourse &amp; IP</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('conferences')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F0E6]/85 hover:text-[#BD8056] transition-colors"
                >
                  <span>Conferences</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('conferences')}
                className="group relative w-full h-28 overflow-hidden border border-[#F5F0E6]/15 text-left block"
              >
                <img
                  src={portfolioData.teaching.symposiumImage}
                  alt="International Engineering Symposium Keynote"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173F35]/90 via-[#173F35]/35 to-transparent flex items-end p-3">
                  <span className="text-xs font-medium text-[#F5F0E6]">
                    Plenary Keynote · International Engineering Symposium
                  </span>
                </div>
              </button>

              <div className="p-3 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12 space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] text-[#BD8056]">
                  <BookMarked className="w-3 h-3" aria-hidden="true" />
                  <span>Authored Monograph (2022)</span>
                </div>
                <p className="text-xs font-medium text-[#F5F0E6] leading-snug">
                  {portfolioData.research.books[0].title}
                </p>
                <p className="text-[11px] text-[#F5F0E6]/65">
                  {portfolioData.research.books[0].pages}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F5F0E6]/12 flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('patents')}
                className="text-[#F5F0E6]/80 hover:text-[#BD8056] transition-colors"
              >
                Books &amp; Patents →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('awards')}
                className="inline-flex items-center gap-1 text-[#BD8056] hover:text-[#F5F0E6] font-medium transition-colors"
              >
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                <span>5 Honours</span>
              </button>
            </div>
          </motion.div>

          {/* PANEL 06: TEACHING, MENTORSHIP & ACADEMIC REACH (Col 4) */}
          <motion.div
            onMouseEnter={() => setHoveredPanel('p6')}
            onMouseLeave={() => setHoveredPanel(null)}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-4 p-6 bg-[#1E3B33] dark:bg-[#142923] border transition-all duration-200 flex flex-col justify-between space-y-5 ${
              hoveredPanel === 'p6'
                ? 'border-[#BD8056] shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
                : 'border-[#F5F0E6]/18'
            } ${!isHighlighted('teaching') ? 'opacity-45' : 'opacity-100'}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F5F0E6]/12">
                <div className="flex items-center gap-2 text-xs text-[#BD8056]">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono">06. Teaching &amp; Reach</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('teaching')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F0E6]/85 hover:text-[#BD8056] transition-colors"
                >
                  <span>Curriculum</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Compact Courses Grid */}
              <div className="grid grid-cols-2 gap-2">
                {portfolioData.teaching.courses.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onNavigate('teaching')}
                    className="p-2.5 text-left bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12 hover:border-[#BD8056] transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[#BD8056]">{c.code}</span>
                    <p className="mt-0.5 text-xs font-medium text-[#F5F0E6] line-clamp-1">
                      {c.title}
                    </p>
                  </button>
                ))}
              </div>

              {/* Office Hours & Consultation Preview */}
              <div className="p-3 bg-[#173F35] dark:bg-[#0F201B] border border-[#F5F0E6]/12 space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] text-[#BD8056]">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  <span>Consultation &amp; Office Hours</span>
                </div>
                <p className="text-xs text-[#F5F0E6]/85">
                  {portfolioData.contact.officeHours}
                </p>
                <p className="text-[11px] text-[#F5F0E6]/65">
                  28 Doctoral Scholars Mentored · Studio Labs
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F5F0E6]/12 flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('mentorship')}
                className="text-[#F5F0E6]/80 hover:text-[#BD8056] transition-colors"
              >
                Mentorship →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-[#BD8056] hover:text-[#F5F0E6] font-medium transition-colors"
              >
                Gallery &amp; Contact
              </button>
            </div>
          </motion.div>
        </div>

        {/* COMPLETE 15-DOSSIER ARCHITECTURAL INDEX */}
        <div className="pt-6 border-t border-[#F5F0E6]/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#BD8056]">
              Complete 15-Section Dossier Index
            </span>
            <span className="text-xs text-[#F5F0E6]/65">
              Select any chapter to open its dedicated academic page
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {QUICK_INDEX_ORDER.map((route, idx) => {
              const meta = PAGE_META[route];
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => onNavigate(route)}
                  className="group px-3 py-2.5 text-left bg-[#1E3B33]/80 dark:bg-[#142923]/90 border border-[#F5F0E6]/12 hover:border-[#BD8056] hover:bg-[#26332F] dark:hover:bg-[#1B352D] transition-colors flex items-center justify-between gap-2"
                >
                  <span className="text-xs text-[#F5F0E6]/90 group-hover:text-[#F5F0E6] truncate">
                    <span className="font-mono text-[11px] text-[#BD8056] mr-1.5 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {meta.shortLabel}
                  </span>
                  <ArrowUpRight
                    className="w-3 h-3 text-[#BD8056] opacity-70 group-hover:opacity-100 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
