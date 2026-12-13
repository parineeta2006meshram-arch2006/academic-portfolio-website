import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown, Copy, Search } from 'lucide-react';
import {
  citationTrajectory,
  professorProfile,
  publicationsList,
  teachingPhilosophy,
} from '../data/professorData';
import { PublicationItem } from '../types/portfolio';
import { ParallaxMediaFrame, Reveal } from './MotionPrimitives';

type PubFilter = 'All' | PublicationItem['type'];

export function TeachingResearchSection() {
  const prefersReduced = useReducedMotion();
  const [activePillarId, setActivePillarId] = useState(teachingPhilosophy.pillars[0].id);
  const [hoveredYearIdx, setHoveredYearIdx] = useState(citationTrajectory.length - 1);

  const [pubFilter, setPubFilter] = useState<PubFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPubId, setExpandedPubId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activePillar =
    teachingPhilosophy.pillars.find((p) => p.id === activePillarId) ||
    teachingPhilosophy.pillars[0];

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publicationsList.filter((pub) => {
      const matchesType = pubFilter === 'All' || pub.type === pubFilter;
      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        String(pub.year).includes(q);
      return matchesType && matchesQuery;
    });
  }, [pubFilter, searchQuery]);

  const handleCopyBibtex = async (pub: PublicationItem) => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  // Interactive SVG Citation Trajectory geometry
  const chartW = 360;
  const chartH = 128;
  const padX = 18;
  const padY = 18;
  const minVal = 1100;
  const maxVal = 5500;

  const points = citationTrajectory.map((pt, idx) => {
    const x = padX + (idx / (citationTrajectory.length - 1)) * (chartW - padX * 2);
    const y = chartH - padY - ((pt.count - minVal) / (maxVal - minVal)) * (chartH - padY * 2);
    return { ...pt, x, y };
  });

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `${points[0].x},${chartH - padY} ${linePoints} ${points[points.length - 1].x},${
    chartH - padY
  }`;
  const activePoint = points[hoveredYearIdx] || points[points.length - 1];

  return (
    <>
      {/* 4. TEACHING PHILOSOPHY */}
      <section
        id="teaching"
        className="py-20 lg:py-28 border-b border-[#DFE4EA] dark:border-[#232E45] bg-[#FFFFFF] dark:bg-[#0E1420]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                  04. Teaching Philosophy
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  Student-Centered Inquiry &amp; Studio Mentorship
                </h2>
              </div>

              <blockquote className="p-6 rounded-2xl bg-[#F8F9FA] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] font-serif italic text-lg sm:text-xl text-[#0F172A] dark:text-[#F1F5F9] leading-relaxed">
                “{teachingPhilosophy.quote}”
              </blockquote>

              <p className="text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-[1.78]">
                {teachingPhilosophy.summary}
              </p>
            </Reveal>

            <div className="lg:col-span-6">
              <ParallaxMediaFrame
                src={professorProfile.colloquiumImage}
                alt={professorProfile.colloquiumCaption}
                caption={professorProfile.colloquiumCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          {/* Interactive 4-Pillar Pedagogical Framework */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {teachingPhilosophy.pillars.map((pillar) => {
                const active = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`p-5 text-left rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-2 ${
                      active
                        ? 'bg-[#1D4ED8] dark:bg-[#3B82F6] text-white border-[#1D4ED8] dark:border-[#60A5FA]'
                        : 'bg-[#F8F9FA] dark:bg-[#121826] text-[#0F172A] dark:text-[#F1F5F9] border-[#DFE4EA] dark:border-[#232E45] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? 'text-[#DBEAFE]' : 'text-[#1D4ED8] dark:text-[#60A5FA]'
                      }`}
                    >
                      Principle {pillar.step}
                    </span>
                    <h3 className="font-serif text-xl font-semibold">{pillar.title}</h3>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <motion.div
                key={activePillar.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="h-full p-7 rounded-2xl bg-[#F8F9FA] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] flex flex-col justify-center space-y-4"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA]">
                  Pedagogical Pillar {activePillar.step}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {activePillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  {activePillar.statement}
                </p>
                <p className="pt-3 border-t border-[#DFE4EA] dark:border-[#232E45] text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  <strong className="font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    In the Classroom:
                  </strong>{' '}
                  {activePillar.practice}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESEARCH AND PUBLICATIONS */}
      <section
        id="research"
        className="py-20 lg:py-28 border-b border-[#DFE4EA] dark:border-[#232E45]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                05. Research &amp; Scholarly Publications
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                Peer-Reviewed Papers, Monographs &amp; Citation Trajectory
              </h2>
              <p className="text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] max-w-2xl leading-relaxed">
                Search and filter curated sample publications across optical computing, edge
                autonomy, and deterministic real-time engineering.
              </p>
            </Reveal>

            {/* Interactive SVG Citation Chart */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#475569] dark:text-[#94A3B8] font-medium">
                    Cumulative Citations (Sample)
                  </span>
                  <span className="font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                    {activePoint.year}: {activePoint.count.toLocaleString()}
                  </span>
                </div>

                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-28 overflow-visible"
                  role="img"
                  aria-label="Interactive citation trajectory chart 2020 to 2025"
                >
                  <defs>
                    <linearGradient id="cobaltAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <polygon points={areaPoints} fill="url(#cobaltAreaGrad)" />
                  <polyline
                    fill="none"
                    stroke="currentColor"
                    className="text-[#1D4ED8] dark:text-[#60A5FA]"
                    strokeWidth="2.2"
                    points={linePoints}
                  />
                  {points.map((pt, idx) => {
                    const focused = idx === hoveredYearIdx;
                    return (
                      <circle
                        key={pt.year}
                        cx={pt.x}
                        cy={pt.y}
                        r={focused ? 5.5 : 3.5}
                        className={`cursor-pointer transition-all ${
                          focused
                            ? 'fill-[#0F172A] dark:fill-white stroke-[#1D4ED8] dark:stroke-[#60A5FA]'
                            : 'fill-[#1D4ED8] dark:fill-[#60A5FA] stroke-white dark:stroke-[#121826]'
                        }`}
                        strokeWidth="2"
                        onMouseEnter={() => setHoveredYearIdx(idx)}
                        onClick={() => setHoveredYearIdx(idx)}
                      />
                    );
                  })}
                </svg>

                <div className="flex justify-between text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                  {points.map((pt, idx) => (
                    <button
                      key={pt.year}
                      type="button"
                      onClick={() => setHoveredYearIdx(idx)}
                      className={`hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] ${
                        idx === hoveredYearIdx
                          ? 'text-[#1D4ED8] dark:text-[#60A5FA] font-semibold'
                          : ''
                      }`}
                    >
                      {pt.year}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45]">
            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Filter publications by format"
            >
              {(['All', 'Journal', 'Conference', 'Monograph'] as PubFilter[]).map((tp) => {
                const active = pubFilter === tp;
                return (
                  <button
                    key={tp}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPubFilter(tp)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1D4ED8] dark:bg-[#3B82F6] text-white'
                        : 'text-[#475569] dark:text-[#CBD5E1] hover:bg-[#EFF2F5] dark:hover:bg-[#182032]'
                    }`}
                  >
                    {tp === 'All' ? 'All Works' : tp}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search
                className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, venue, or year..."
                aria-label="Search publications"
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#F8F9FA] dark:bg-[#0B0F17] border border-[#DFE4EA] dark:border-[#232E45] text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#60A5FA]"
              />
            </div>
          </div>

          {/* Publications Ledger */}
          {filteredPublications.length === 0 ? (
            <div className="p-10 text-center rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] space-y-2">
              <p className="font-serif text-xl text-[#0F172A] dark:text-[#F1F5F9]">
                No matching publications found
              </p>
              <button
                type="button"
                onClick={() => {
                  setPubFilter('All');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
              >
                Reset search &amp; filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPublications.map((pub) => {
                const isOpen = expandedPubId === pub.id;
                const isCopied = copiedId === pub.id;
                return (
                  <div
                    key={pub.id}
                    className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] hover:border-[#1D4ED8]/45 dark:hover:border-[#60A5FA]/45 transition-colors space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                          {pub.year}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                          {pub.type}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{pub.citations} Citations</span>
                      </div>
                      <span className="font-mono text-[11px]">DOI: {pub.doi}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9] leading-snug">
                      {pub.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
                      {pub.authors} —{' '}
                      <span className="font-serif italic text-[#0F172A] dark:text-[#F1F5F9]">
                        {pub.venue}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPubId((prev) => (prev === pub.id ? null : pub.id))
                        }
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4"
                      >
                        <span>{isOpen ? 'Hide Abstract' : 'Read Abstract'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyBibtex(pub)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] transition-colors"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                            <span>BibTeX Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy BibTeX</span>
                          </>
                        )}
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="pt-3 border-t border-[#DFE4EA] dark:border-[#232E45] text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
                        >
                          {pub.abstract}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
