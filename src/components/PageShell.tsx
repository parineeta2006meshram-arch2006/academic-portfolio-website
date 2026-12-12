import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryMediaItem, PageRoute } from '../types/portfolio';
import { PAGE_META } from '../config/navigation';

interface PageHeaderProps {
  route: PageRoute;
  headline: string;
  lead: string;
  onNavigate: (page: PageRoute) => void;
  rightSlot?: React.ReactNode;
}

export function PageHeader({ route, headline, lead, onNavigate, rightSlot }: PageHeaderProps) {
  const prefersReduced = useReducedMotion();
  const meta = PAGE_META[route];

  return (
    <section className="pt-10 pb-12 lg:pt-14 lg:pb-16 border-b border-[#D8D0C2] dark:border-[#2C473F] bg-[#EDE6D8]/55 dark:bg-[#172D27]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Editorial Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#173F35] dark:hover:text-[#F5F0E6] transition-colors"
          >
            Home
          </button>
          {meta.breadcrumbParent && meta.breadcrumbParent.route !== 'home' && (
            <>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate(meta.breadcrumbParent!.route)}
                className="hover:text-[#173F35] dark:hover:text-[#F5F0E6] transition-colors"
              >
                {meta.breadcrumbParent.label}
              </button>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#8E5630] dark:text-[#BD8056]">{meta.shortLabel}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`${rightSlot ? 'lg:col-span-8' : 'lg:col-span-9'} space-y-3`}
          >
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
              <span>{meta.sectionCode}</span>
              <span aria-hidden="true">·</span>
              <span>Academic Dossier</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#173F35] dark:text-[#F5F0E6] leading-[1.08] text-balance">
              {headline}
            </h1>
            <p className="text-base sm:text-lg text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed max-w-3xl">
              {lead}
            </p>
          </motion.div>

          {rightSlot && <div className="lg:col-span-4">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}

interface CrossLinkCard {
  route: PageRoute;
  kicker: string;
  title: string;
  description: string;
}

export function PageCrossLinks({
  links,
  onNavigate,
}: {
  links: CrossLinkCard[];
  onNavigate: (page: PageRoute) => void;
}) {
  return (
    <section className="py-14 lg:py-16 border-t border-[#D8D0C2] dark:border-[#2C473F] bg-[#EDE6D8]/40 dark:bg-[#142722]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630] dark:text-[#BD8056]">
          Related Academic Dossiers
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {links.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="group text-left p-6 bg-[#F5F0E6] dark:bg-[#1A332C] border border-[#D8D0C2] dark:border-[#2C473F] hover:border-[#173F35] dark:hover:border-[#BD8056] transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-[#8E5630] dark:text-[#BD8056]">
                  {item.kicker}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#173F35] dark:text-[#F5F0E6] group-hover:text-[#8E5630] dark:group-hover:text-[#BD8056] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#26332F]/75 dark:text-[#E7E1D6]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                <span>Open Dossier</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface GalleryLightboxModalProps {
  items: GalleryMediaItem[];
  activeIndex: number | null;
  onChangeIndex: (idx: number | null) => void;
}

export function GalleryLightboxModal({
  items,
  activeIndex,
  onChangeIndex,
}: GalleryLightboxModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onChangeIndex(null);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onChangeIndex]);

  const activeItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onChangeIndex(null)}
            className="fixed inset-0 bg-[#173F35]/90 dark:bg-[#091411]/92 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl bg-[#F5F0E6] dark:bg-[#162C26] border border-[#D8D0C2] dark:border-[#2C473F] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-[#D8D0C2] dark:border-[#2C473F] flex items-center justify-between gap-4 bg-[#F5F0E6] dark:bg-[#162C26]">
              <div className="flex items-center gap-3 text-xs text-[#8E5630] dark:text-[#BD8056]">
                <span className="font-mono tabular-nums">
                  {activeIndex + 1} / {items.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium">{activeItem.category}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous photograph"
                  className="w-9 h-9 inline-flex items-center justify-center border border-[#D8D0C2] dark:border-[#2C473F] text-[#173F35] dark:text-[#F5F0E6] hover:bg-[#EDE6D8] dark:hover:bg-[#1F3C34] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  aria-label="Next photograph"
                  className="w-9 h-9 inline-flex items-center justify-center border border-[#D8D0C2] dark:border-[#2C473F] text-[#173F35] dark:text-[#F5F0E6] hover:bg-[#EDE6D8] dark:hover:bg-[#1F3C34] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex(null)}
                  aria-label="Close gallery lightbox"
                  className="w-9 h-9 inline-flex items-center justify-center bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520] hover:bg-[#26332F] dark:hover:bg-[#D1956B] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#26332F] dark:bg-[#0D1E19] flex items-center justify-center max-h-[64vh] overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                decoding="async"
                referrerPolicy="no-referrer"
                className="max-h-[64vh] w-auto object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 bg-[#F5F0E6] dark:bg-[#162C26] border-t border-[#D8D0C2] dark:border-[#2C473F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-serif text-2xl font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#26332F]/85 dark:text-[#E7E1D6]/85 leading-relaxed">
                  {activeItem.caption}
                </p>
              </div>
              <div className="text-xs text-[#26332F]/70 dark:text-[#E7E1D6]/70 sm:text-right shrink-0">
                <p className="font-medium text-[#8E5630] dark:text-[#BD8056]">{activeItem.date}</p>
                <p>{activeItem.location}</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
