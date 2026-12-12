import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  RotateCcw,
  Search,
} from 'lucide-react';
import { Publication, PublicationCategory } from '../types/portfolio';
import { buildBibtex, downloadPublicationBrief } from '../utils/cvExport';
import { Reveal } from './MotionPrimitives';

type CategoryFilter = 'All' | PublicationCategory;
type SortMode = 'newest' | 'cited';

const CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'All', label: 'All Works' },
  { id: 'Journal', label: 'Journal Articles' },
  { id: 'Conference', label: 'Conference Proceedings' },
  { id: 'Patent & Monograph', label: 'Patents & Monographs' },
];

interface PublicationArchiveSectionProps {
  publications: Publication[];
  kicker?: string;
  heading?: string;
  showSort?: boolean;
}

export function PublicationArchiveSection({
  publications,
  kicker = 'Scholarly Archive',
  heading = 'Journals, Proceedings & Monographs',
  showSort = true,
}: PublicationArchiveSectionProps) {
  const prefersReduced = useReducedMotion();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [expandedAbstractId, setExpandedAbstractId] = useState<string | null>(
    publications[0]?.id || null
  );
  const [copiedBibtexId, setCopiedBibtexId] = useState<string | null>(null);

  const availableYears = useMemo(() => {
    return Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a);
  }, [publications]);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publications.filter((pub) => {
      const matchesCat = selectedCategory === 'All' || pub.category === selectedCategory;
      const matchesYear = selectedYear === 'All' || String(pub.year) === selectedYear;
      if (!matchesCat || !matchesYear) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.doi.toLowerCase().includes(q) ||
        pub.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) =>
      sortMode === 'cited' ? b.citationsCount - a.citationsCount : b.year - a.year
    );
  }, [publications, searchQuery, selectedCategory, selectedYear, sortMode]);

  const handleCopyBibtex = async (pubId: string) => {
    const pub = publications.find((p) => p.id === pubId);
    if (!pub) return;
    try {
      await navigator.clipboard.writeText(buildBibtex(pub));
      setCopiedBibtexId(pubId);
      setTimeout(() => setCopiedBibtexId((prev) => (prev === pubId ? null : prev)), 2200);
    } catch {
      setCopiedBibtexId(null);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedYear('All');
    setSortMode('newest');
  };

  return (
    <div className="space-y-8">
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
            {kicker}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
            {heading}
          </h2>
        </div>
        <p className="text-xs font-mono text-[#26332F]/75 dark:text-[#E7E1D6]/75 tabular-nums">
          Showing {filteredPublications.length} of {publications.length} sample records
        </p>
      </Reveal>

      {/* Search & Filter Controls Bar */}
      <div className="p-4 sm:p-5 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 relative">
            <Search
              className="w-4 h-4 text-[#26332F]/55 dark:text-[#E7E1D6]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, co-author, venue, keyword, or DOI..."
              aria-label="Search publications"
              className="w-full pl-10 pr-4 py-2.5 bg-[#F5F0E6] dark:bg-[#12221D] border border-[#D8D0C2] dark:border-[#2C473F] text-sm text-[#173F35] dark:text-[#F5F0E6] placeholder:text-[#26332F]/50 dark:placeholder:text-[#E7E1D6]/45 focus:outline-none focus:border-[#173F35] dark:focus:border-[#BD8056]"
            />
          </div>

          <div className="lg:col-span-2 flex items-center gap-2">
            <label
              htmlFor="pub-year-filter"
              className="text-xs font-medium text-[#26332F]/75 dark:text-[#E7E1D6]/75 whitespace-nowrap"
            >
              Year:
            </label>
            <select
              id="pub-year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F5F0E6] dark:bg-[#12221D] border border-[#D8D0C2] dark:border-[#2C473F] text-sm text-[#173F35] dark:text-[#F5F0E6] focus:outline-none focus:border-[#173F35] dark:focus:border-[#BD8056]"
            >
              <option value="All">All Years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          {showSort && (
            <div className="lg:col-span-3 flex items-center gap-2">
              <label
                htmlFor="pub-sort-select"
                className="text-xs font-medium text-[#26332F]/75 dark:text-[#E7E1D6]/75 whitespace-nowrap"
              >
                Order:
              </label>
              <select
                id="pub-sort-select"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="w-full px-3 py-2.5 bg-[#F5F0E6] dark:bg-[#12221D] border border-[#D8D0C2] dark:border-[#2C473F] text-sm text-[#173F35] dark:text-[#F5F0E6] focus:outline-none focus:border-[#173F35] dark:focus:border-[#BD8056]"
              >
                <option value="newest">Newest First</option>
                <option value="cited">Most Cited</option>
              </select>
            </div>
          )}

          <div className={`${showSort ? 'lg:col-span-2' : 'lg:col-span-5'} flex justify-end`}>
            <button
              type="button"
              onClick={resetFilters}
              disabled={
                searchQuery === '' &&
                selectedCategory === 'All' &&
                selectedYear === 'All' &&
                sortMode === 'newest'
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium border border-[#D8D0C2] dark:border-[#2C473F] bg-[#F5F0E6] dark:bg-[#12221D] text-[#173F35] dark:text-[#F5F0E6] hover:border-[#173F35] dark:hover:border-[#BD8056] disabled:opacity-45 disabled:pointer-events-none transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div
          className="flex flex-wrap gap-1.5 pt-2 border-t border-[#D8D0C2] dark:border-[#2C473F]"
          role="tablist"
          aria-label="Filter publications by type"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520]'
                    : 'bg-[#F5F0E6] dark:bg-[#142722] text-[#26332F]/80 dark:text-[#E7E1D6]/85 border border-[#D8D0C2] dark:border-[#2C473F] hover:border-[#BD8056]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Publication List or Empty State */}
      {filteredPublications.length === 0 ? (
        <div className="p-12 border border-[#D8D0C2] dark:border-[#2C473F] bg-[#EDE6D8]/40 dark:bg-[#1A332C]/60 text-center space-y-4">
          <p className="font-serif text-2xl text-[#173F35] dark:text-[#F5F0E6]">
            No matching archival records found
          </p>
          <p className="text-sm text-[#26332F]/75 dark:text-[#E7E1D6]/75">
            Adjust your search keywords, publication type, or year selection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520] text-xs font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Show All Publications</span>
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#D8D0C2] dark:divide-[#2C473F] border-y border-[#D8D0C2] dark:border-[#2C473F]">
          {filteredPublications.map((pub) => {
            const isExpanded = expandedAbstractId === pub.id;
            const isCopied = copiedBibtexId === pub.id;
            return (
              <article key={pub.id} className="py-7 space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#8E5630] dark:text-[#BD8056]">
                  <span className="font-medium">{pub.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{pub.year}</span>
                  {pub.volumeIssue && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                        {pub.volumeIssue}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[#26332F]/75 dark:text-[#E7E1D6]/75 tabular-nums">
                    {pub.citationsCount} Citations
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6] leading-snug">
                  {pub.title}
                </h3>

                <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85">
                  <span className="font-medium text-[#173F35] dark:text-[#F5F0E6]">
                    {pub.authors}
                  </span>
                  <span className="mx-2 text-[#BD8056]" aria-hidden="true">
                    —
                  </span>
                  <span className="italic">{pub.venue}</span>
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70">
                  <span className="font-mono">DOI: {pub.doi}</span>
                  <span aria-hidden="true">·</span>
                  <span>Keywords: {pub.keywords.join(' / ')}</span>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedAbstractId((prev) => (prev === pub.id ? null : pub.id))
                    }
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D8D0C2] dark:border-[#2C473F] bg-[#F5F0E6] dark:bg-[#1A332C] text-[#173F35] dark:text-[#F5F0E6] hover:border-[#173F35] dark:hover:border-[#BD8056] transition-colors whitespace-nowrap"
                  >
                    <span>{isExpanded ? 'Hide Abstract' : 'Read Abstract'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyBibtex(pub.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D8D0C2] dark:border-[#2C473F] bg-[#F5F0E6] dark:bg-[#1A332C] text-[#173F35] dark:text-[#F5F0E6] hover:border-[#BD8056] transition-colors whitespace-nowrap"
                  >
                    {isCopied ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5 text-[#8E5630] dark:text-[#BD8056]"
                          aria-hidden="true"
                        />
                        <span>BibTeX Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy BibTeX</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadPublicationBrief(pub)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D8D0C2] dark:border-[#2C473F] bg-[#F5F0E6] dark:bg-[#1A332C] text-[#173F35] dark:text-[#F5F0E6] hover:border-[#BD8056] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download Brief</span>
                  </button>

                  <a
                    href={pub.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#8E5630] dark:text-[#BD8056] hover:text-[#173F35] dark:hover:text-[#F5F0E6] transition-colors whitespace-nowrap"
                  >
                    <span>External Record</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="mt-3 p-4 sm:p-5 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed"
                    >
                      <p className="text-xs font-medium uppercase tracking-wider text-[#8E5630] dark:text-[#BD8056] mb-1.5">
                        Abstract
                      </p>
                      <p>{pub.abstract}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
