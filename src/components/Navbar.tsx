import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, FileText, Menu, X } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import { getGroupForRoute, NAV_GROUPS } from '../config/navigation';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
}

export function AcademicMonogram({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="36" height="36" stroke="currentColor" strokeWidth="1.25" />
      <rect x="5" y="5" width="30" height="30" stroke="#BD8056" strokeWidth="0.75" />
      <path
        d="M13 13.5H18.5C21.5376 13.5 23.5 15.2 23.5 18C23.5 20.8 21.5376 22.5 18.5 22.5H13V13.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M19.5 17.5H25C26.933 17.5 28.5 19.067 28.5 21C28.5 22.933 26.933 24.5 25 24.5H19.5V26.5H26.5"
        stroke="#BD8056"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function Navbar({ activePage, onNavigate, onOpenCV }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(() =>
    getGroupForRoute(activePage)
  );
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const activeGroupId = getGroupForRoute(activePage);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setExpandedMobileGroup(getGroupForRoute(activePage));
  }, [activePage]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdownId(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    setOpenDropdownId(null);
    onNavigate(page);
  };

  const openMenu = (groupId: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdownId(groupId);
  };

  const scheduleCloseMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
    }, 150);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F5F0E6]/95 backdrop-blur-md border-[#D8D0C2] shadow-[0_1px_12px_rgba(23,63,53,0.06)]'
          : 'bg-[#F5F0E6]/90 backdrop-blur-sm border-[#D8D0C2]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark & Academic Monogram */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-3 text-left text-[#173F35] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F35]"
          aria-label="Return to Home"
        >
          <AcademicMonogram className="w-8 h-8 text-[#173F35] shrink-0" />
          <span className="font-serif text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#173F35] whitespace-nowrap shrink-0">
            {portfolioData.profile.shortName}
          </span>
        </button>

        {/* Zone 2: 5 Grouped Navigation Links with Editorial Dropdowns */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_GROUPS.map((group) => {
            const isGroupActive = activeGroupId === group.id;
            const hasSubItems = group.items.length > 1;
            const isMenuOpen = openDropdownId === group.id;

            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => hasSubItems && openMenu(group.id)}
                onMouseLeave={() => hasSubItems && scheduleCloseMenu()}
              >
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => handleSelect(group.primaryRoute)}
                    aria-current={activePage === group.primaryRoute ? 'page' : undefined}
                    className={`relative py-2 text-xs font-medium tracking-[0.13em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F35] ${
                      isGroupActive
                        ? 'text-[#173F35]'
                        : 'text-[#26332F]/70 hover:text-[#173F35]'
                    }`}
                  >
                    {group.label}
                    {isGroupActive && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'navActiveUnderline'}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#BD8056]"
                      />
                    )}
                  </button>

                  {hasSubItems && (
                    <button
                      type="button"
                      onClick={() => setOpenDropdownId(isMenuOpen ? null : group.id)}
                      aria-expanded={isMenuOpen}
                      aria-label={`Toggle ${group.label} submenu`}
                      className="p-1 text-[#26332F]/60 hover:text-[#173F35] transition-colors"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isMenuOpen ? 'rotate-180 text-[#8E5630]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>

                {/* Dropdown Panel */}
                <AnimatePresence>
                  {hasSubItems && isMenuOpen && (
                    <motion.div
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      onMouseEnter={() => openMenu(group.id)}
                      onMouseLeave={scheduleCloseMenu}
                      className="absolute left-0 top-full mt-2 w-80 bg-[#F5F0E6] border border-[#D8D0C2] shadow-xl py-2 z-50"
                      role="menu"
                    >
                      {group.items.map((sub) => {
                        const subActive = activePage === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handleSelect(sub.id)}
                            className={`w-full text-left px-4 py-2.5 transition-colors border-b border-[#D8D0C2]/40 last:border-none ${
                              subActive
                                ? 'bg-[#EDE6D8] text-[#173F35]'
                                : 'hover:bg-[#EDE6D8]/70 text-[#26332F]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#173F35]">
                                {sub.label}
                              </span>
                              {subActive && (
                                <span className="text-[11px] font-serif italic text-[#8E5630]">
                                  Active
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#26332F]/70 leading-snug">
                              {sub.description}
                            </p>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile/Tablet Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCV}
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide bg-[#173F35] text-[#F5F0E6] border border-[#173F35] hover:bg-[#26332F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F35]"
          >
            <FileText className="w-3.5 h-3.5 text-[#BD8056]" aria-hidden="true" />
            <span>Curriculum Vitae</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#173F35] border border-[#D8D0C2] bg-[#F5F0E6] hover:bg-[#EDE6D8] transition-colors focus-visible:outline-2 focus-visible:outline-[#173F35]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Accordion Navigation Drawer for Mobile & Tablet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#D8D0C2] bg-[#F5F0E6] px-4 py-4 shadow-xl max-h-[82vh] overflow-y-auto"
          >
            <nav className="space-y-2" aria-label="Mobile Navigation">
              {NAV_GROUPS.map((group) => {
                const isExpanded = expandedMobileGroup === group.id;
                const hasSub = group.items.length > 1;
                const isGroupActive = activeGroupId === group.id;

                if (!hasSub) {
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => handleSelect(group.primaryRoute)}
                      className={`w-full min-h-[44px] px-3 py-2.5 text-left text-xs font-medium tracking-[0.13em] flex items-center justify-between border-b border-[#D8D0C2]/60 ${
                        isGroupActive ? 'bg-[#EDE6D8] text-[#173F35]' : 'text-[#26332F]'
                      }`}
                    >
                      <span>{group.label}</span>
                      {isGroupActive && (
                        <span className="text-[11px] font-serif italic text-[#8E5630]">
                          Current
                        </span>
                      )}
                    </button>
                  );
                }

                return (
                  <div key={group.id} className="border-b border-[#D8D0C2]/60 pb-1">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMobileGroup(isExpanded ? null : group.id)
                      }
                      aria-expanded={isExpanded}
                      className={`w-full min-h-[44px] px-3 py-2.5 text-left text-xs font-medium tracking-[0.13em] flex items-center justify-between ${
                        isGroupActive ? 'text-[#173F35] font-semibold' : 'text-[#26332F]/85'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isExpanded ? 'rotate-180 text-[#8E5630]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <div className="pl-3 pr-1 pb-2 space-y-1">
                        {group.items.map((sub) => {
                          const subActive = activePage === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => handleSelect(sub.id)}
                              className={`w-full min-h-[40px] px-3 py-2 text-left text-xs transition-colors flex items-center justify-between ${
                                subActive
                                  ? 'bg-[#EDE6D8] text-[#173F35] font-semibold'
                                  : 'text-[#26332F]/80 hover:bg-[#EDE6D8]/50'
                              }`}
                            >
                              <span>{sub.label}</span>
                              {subActive && (
                                <span className="text-[11px] font-serif italic text-[#8E5630]">
                                  Active
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCV();
                }}
                className="mt-3 w-full min-h-[44px] px-4 py-2.5 bg-[#173F35] text-[#F5F0E6] text-xs font-medium tracking-wide inline-flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#BD8056]" aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
