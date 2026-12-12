import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { downloadFullCV } from '../utils/cvExport';

interface CVModalProps {
  open: boolean;
  onClose: () => void;
}

export function CVModal({ open, onClose }: CVModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#173F35]/65 dark:bg-[#091411]/80 backdrop-blur-xs"
          />

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#F5F0E6] dark:bg-[#162C26] border border-[#D8D0C2] dark:border-[#2C473F] shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 bg-[#F5F0E6]/95 dark:bg-[#162C26]/95 backdrop-blur-sm border-b border-[#D8D0C2] dark:border-[#2C473F] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#8E5630] dark:text-[#BD8056] uppercase">
                  Academic Curriculum Vitae
                </p>
                <h2
                  id="cv-modal-title"
                  className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]"
                >
                  {portfolioData.profile.fullName}
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => downloadFullCV(portfolioData)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520] hover:bg-[#26332F] dark:hover:bg-[#D1956B] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download
                    className="w-3.5 h-3.5 text-[#BD8056] dark:text-[#132520]"
                    aria-hidden="true"
                  />
                  <span>Download CV (.txt)</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#D8D0C2] dark:border-[#2C473F] text-[#173F35] dark:text-[#F5F0E6] hover:bg-[#EDE6D8] dark:hover:bg-[#1F3C34] transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Curriculum Vitae modal"
                  className="w-9 h-9 inline-flex items-center justify-center border border-[#D8D0C2] dark:border-[#2C473F] text-[#26332F] dark:text-[#F5F0E6] hover:bg-[#EDE6D8] dark:hover:bg-[#1F3C34] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-8 text-sm text-[#26332F] dark:text-[#E7E1D6]">
              <div className="p-4 bg-[#EDE6D8] dark:bg-[#1D3830] border border-[#D8D0C2] dark:border-[#2C473F] text-xs text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                {portfolioData.profile.sampleNotice}
              </div>

              <div>
                <p className="font-medium text-[#173F35] dark:text-[#F5F0E6]">
                  {portfolioData.profile.designation}
                </p>
                <p className="text-[#26332F]/80 dark:text-[#E7E1D6]/80">
                  {portfolioData.profile.department} · {portfolioData.profile.institution}
                </p>
                <p className="text-xs text-[#8E5630] dark:text-[#BD8056] mt-1">
                  {portfolioData.profile.honorific}
                </p>
              </div>

              <section className="space-y-3 border-t border-[#D8D0C2] dark:border-[#2C473F] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  Academic Qualifications
                </h3>
                <div className="space-y-3">
                  {portfolioData.qualifications.map((q) => (
                    <div
                      key={q.id}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2.5 border-b border-[#D8D0C2]/50 dark:border-[#2C473F]/60 last:border-none"
                    >
                      <div>
                        <p className="font-medium text-[#173F35] dark:text-[#F5F0E6]">
                          {q.degree} — {q.discipline}
                        </p>
                        <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                          {q.institution}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#8E5630] dark:text-[#BD8056] tabular-nums shrink-0">
                        {q.year}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3 border-t border-[#D8D0C2] dark:border-[#2C473F] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  Executive &amp; Academic Appointments
                </h3>
                <div className="space-y-3">
                  {portfolioData.careerTimeline.map((item) => (
                    <div key={item.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <span className="sm:col-span-3 font-mono text-xs text-[#8E5630] dark:text-[#BD8056] tabular-nums">
                        {item.period}
                      </span>
                      <div className="sm:col-span-9">
                        <p className="font-medium text-[#173F35] dark:text-[#F5F0E6]">
                          {item.role}
                        </p>
                        <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75">
                          {item.institution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3 border-t border-[#D8D0C2] dark:border-[#2C473F] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  Selected Scholarly Works
                </h3>
                <ol className="space-y-2.5 list-decimal list-inside">
                  {portfolioData.research.publications.slice(0, 5).map((pub) => (
                    <li
                      key={pub.id}
                      className="text-xs leading-relaxed text-[#26332F]/90 dark:text-[#E7E1D6]/90"
                    >
                      <span className="font-medium text-[#173F35] dark:text-[#F5F0E6]">
                        {pub.title}
                      </span>
                      . {pub.authors} ({pub.year}). <span className="italic">{pub.venue}</span>.
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
