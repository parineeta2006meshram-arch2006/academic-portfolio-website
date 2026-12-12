import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BookMarked, Check, ChevronDown, Copy, ShieldCheck } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { PageCrossLinks, PageHeader } from '../components/PageShell';

interface PatentsBooksPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function PatentsBooksPage({ onNavigate }: PatentsBooksPageProps) {
  const prefersReduced = useReducedMotion();
  const { research, profile } = portfolioData;
  const [copiedPatentId, setCopiedPatentId] = useState<string | null>(null);
  const [expandedBookId, setExpandedBookId] = useState<string | null>(
    research.books[0]?.id || null
  );

  const handleCopyPatentRef = async (id: string, refText: string) => {
    try {
      await navigator.clipboard.writeText(refText);
      setCopiedPatentId(id);
      setTimeout(() => setCopiedPatentId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      setCopiedPatentId(null);
    }
  };

  return (
    <div>
      <PageHeader
        route="patents"
        headline="Patents, Books & Intellectual Contributions"
        lead="Translational hardware and firmware patent filings alongside authored graduate monographs and edited academic compendia."
        onNavigate={onNavigate}
      />

      {/* PATENTS SECTION */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2] dark:border-[#2C473F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              01. Intellectual Property
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Patent Filings &amp; Translational Claims
            </h2>
          </Reveal>

          <StaggerContainer className="space-y-6">
            {research.patents.map((pt) => {
              const isCopied = copiedPatentId === pt.id;
              return (
                <StaggerItem
                  key={pt.id}
                  className="p-6 sm:p-8 bg-[#EDE6D8] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#8E5630] dark:text-[#BD8056]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{pt.status}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{pt.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pt.jurisdiction}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                      {pt.title}
                    </h3>

                    <p className="text-xs font-medium text-[#26332F]/80 dark:text-[#E7E1D6]/80">
                      Inventors: {pt.inventors}
                    </p>

                    <p className="text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed pt-1">
                      {pt.abstract}
                    </p>
                  </div>

                  <div className="lg:col-span-4 lg:border-l lg:border-[#D8D0C2] dark:lg:border-[#2C473F] lg:pl-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-3 text-xs">
                      <div>
                        <p className="text-[#26332F]/65 dark:text-[#E7E1D6]/65">
                          Registry Filing Number
                        </p>
                        <p className="font-mono font-semibold text-[#173F35] dark:text-[#F5F0E6] mt-0.5">
                          {pt.filingNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#26332F]/65 dark:text-[#E7E1D6]/65">Scope of Claims</p>
                        <p className="text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed mt-0.5">
                          {pt.claimSummary}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopyPatentRef(
                          pt.id,
                          `${pt.title} — ${pt.filingNumber} (${pt.inventors}, ${pt.year})`
                        )
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#D8D0C2] dark:border-[#2C473F] bg-[#F5F0E6] dark:bg-[#132520] text-[#173F35] dark:text-[#F5F0E6] hover:border-[#BD8056] transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="w-3.5 h-3.5 text-[#8E5630] dark:text-[#BD8056]"
                            aria-hidden="true"
                          />
                          <span>Reference Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Patent Reference</span>
                        </>
                      )}
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* BOOKS & MONOGRAPHS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              02. Books &amp; Monographs
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
              Authored Texts &amp; Edited Academic Volumes
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {research.books.map((book) => {
              const isOpen = expandedBookId === book.id;
              return (
                <div
                  key={book.id}
                  className="p-6 sm:p-8 bg-[#F5F0E6] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E5630] dark:text-[#BD8056]">
                      <span className="font-medium">{book.role}</span>
                      <span className="font-mono tabular-nums">{book.year}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173F35] dark:text-[#F5F0E6] leading-snug">
                      {book.title}
                    </h3>

                    <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                      {book.publisher} · {book.pages}
                    </p>
                    <p className="font-mono text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70">
                      {book.isbn}
                    </p>

                    <p className="text-sm text-[#26332F]/90 dark:text-[#E7E1D6]/90 leading-relaxed pt-1">
                      {book.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-[#D8D0C2] dark:border-[#2C473F]">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedBookId((prev) => (prev === book.id ? null : book.id))
                      }
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#173F35] dark:text-[#F5F0E6] hover:text-[#8E5630] dark:hover:text-[#BD8056] transition-colors"
                    >
                      <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isOpen ? 'Hide Chapter Outline' : 'Inspect Chapter Outline'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="p-4 bg-[#EDE6D8] dark:bg-[#132520] border border-[#D8D0C2] dark:border-[#2C473F] space-y-2 text-xs text-[#26332F]/90 dark:text-[#E7E1D6]/90"
                        >
                          {book.chapters.map((ch, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="font-mono text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                                Ch. 0{idx + 1}
                              </span>
                              <span>{ch}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-[#26332F]/65 dark:text-[#E7E1D6]/65">{profile.sampleNotice}</p>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'publications',
            kicker: 'Archive',
            title: 'Publications & Scholarly Work',
            description: 'Search journal articles and conference proceedings with BibTeX export.',
          },
          {
            route: 'laboratory',
            kicker: 'Testbeds',
            title: 'Laboratory & Research Facilities',
            description: 'See the FPGA and edge-robotics instrumentation behind these patents.',
          },
          {
            route: 'projects',
            kicker: 'Grants',
            title: 'Research Projects & Collaborations',
            description: 'Explore funded research programmes and consortia.',
          },
        ]}
      />
    </div>
  );
}
