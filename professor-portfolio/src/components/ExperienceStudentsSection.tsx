import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Bell, BookOpen, Download, Eye, X } from 'lucide-react';
import {
  careerAndAwardsTimeline,
  courseResources,
  studentAnnouncements,
  usefulAcademicLinks,
} from '../data/professorData';
import { CourseResource, TimelineEntry } from '../types/portfolio';
import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

type TimelineFilter = 'All' | TimelineEntry['category'];

function downloadTextResource(filename: string, text: string) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function ExperienceStudentsSection() {
  const prefersReduced = useReducedMotion();
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>('All');
  const [previewResource, setPreviewResource] = useState<CourseResource | null>(null);

  const filteredTimeline = useMemo(() => {
    if (timelineFilter === 'All') return careerAndAwardsTimeline;
    return careerAndAwardsTimeline.filter((t) => t.category === timelineFilter);
  }, [timelineFilter]);

  return (
    <>
      {/* 6. ACHIEVEMENTS AND EXPERIENCE */}
      <section
        id="experience"
        className="py-20 lg:py-28 border-b border-[#DFE4EA] dark:border-[#232E45] bg-[#FFFFFF] dark:bg-[#0E1420]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                06. Achievements &amp; Career Chronology
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                Awards, Appointments &amp; Institutional Milestones
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1 p-1 rounded-xl bg-[#EFF2F5] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45]"
              role="tablist"
              aria-label="Filter career timeline entries"
            >
              {(['All', 'Appointment', 'Award', 'Milestone'] as TimelineFilter[]).map((cat) => {
                const active = timelineFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTimelineFilter(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FFFFFF] dark:bg-[#1D4ED8] text-[#0F172A] dark:text-white shadow-xs'
                        : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    {cat === 'All' ? 'All Entries' : `${cat}s`}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <StaggerContainer className="divide-y divide-[#DFE4EA] dark:divide-[#232E45] border-y border-[#DFE4EA] dark:border-[#232E45]">
            {filteredTimeline.map((entry) => (
              <StaggerItem
                key={entry.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start group"
              >
                <div className="md:col-span-3 space-y-1">
                  <p className="font-mono text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                    {entry.period}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {entry.category} · {entry.location}
                  </p>
                </div>

                <div className="md:col-span-9 space-y-1.5">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                    {entry.title}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    {entry.organization}
                  </p>
                  <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed max-w-3xl pt-1">
                    {entry.summary}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. STUDENT CORNER */}
      <section
        id="students"
        className="py-20 lg:py-28 border-b border-[#DFE4EA] dark:border-[#232E45]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
              07. Student Corner
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              Course Materials, Notices &amp; Scholarly References
            </h2>
          </Reveal>

          {/* Sample Course Materials */}
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
              <BookOpen className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>Learning Resources &amp; Sample Course Notes</span>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {courseResources.map((res) => (
                <StaggerItem
                  key={res.id}
                  className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] flex flex-col justify-between space-y-5 hover:border-[#1D4ED8]/45 dark:hover:border-[#60A5FA]/45 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <span className="font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                        {res.courseCode}
                      </span>
                      <span>
                        {res.format} · {res.updated}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {res.title}
                    </h3>
                    <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                      {res.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DFE4EA] dark:border-[#232E45] flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setPreviewResource(res)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview Note</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadTextResource(res.filename, res.downloadText)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </button>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Announcements + Useful Academic Links */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA]">
                <Bell className="w-4 h-4" aria-hidden="true" />
                <span>Important Student Announcements (Sample)</span>
              </div>

              <div className="divide-y divide-[#DFE4EA] dark:divide-[#232E45]">
                {studentAnnouncements.map((ann) => (
                  <div key={ann.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <span className="font-mono text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                        {ann.date}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{ann.audience}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {ann.title}
                    </h3>
                    <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                      {ann.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] space-y-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA]">
                Useful Academic Links
              </p>
              <div className="divide-y divide-[#DFE4EA] dark:divide-[#232E45]">
                {usefulAcademicLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                        {link.label}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                        {link.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Resource Preview Modal */}
      <AnimatePresence>
        {previewResource && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={previewResource.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewResource(null)}
              className="fixed inset-0 bg-[#0B0F17]/75 backdrop-blur-xs"
            />
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-xl rounded-2xl bg-[#FFFFFF] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA]">
                    {previewResource.courseCode} · {previewResource.updated}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    {previewResource.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewResource(null)}
                  aria-label="Close resource preview"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#DFE4EA] dark:border-[#232E45] text-[#0F172A] dark:text-[#F1F5F9] hover:bg-[#EFF2F5] dark:hover:bg-[#182032]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#0B0F17] border border-[#DFE4EA] dark:border-[#232E45] text-xs font-mono text-[#334155] dark:text-[#CBD5E1] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {previewResource.downloadText}
              </pre>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() =>
                    downloadTextResource(previewResource.filename, previewResource.downloadText)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D4ED8] dark:bg-[#3B82F6] text-white text-xs font-semibold hover:bg-[#1E40AF]"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download Note (.txt)</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
