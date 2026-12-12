import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import { getGroupForRoute, NAV_GROUPS } from '../config/navigation';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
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

export function Navbar({
  activePage,
  onNavigate,
  onOpenCV,
  theme,
  onToggleTheme,
}: NavbarProps) {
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
  const isDark = theme === 'dark';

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
          ? 'bg-[#F5F0E6]/95 dark:bg-[#132520]/95 backdrop-blur-md border-[#D8D0C2] dark:border-[#2C473F] shadow-[0_1px_12px_rgba(23,63,53,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)]'
          : 'bg-[#F5F0E6]/90 dark:bg-[#132520]/92 backdrop-blur-sm border-[#D8D0C2]/70 dark:border-[#2C473F]/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark & Academic Monogram */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-3 text-left text-[#173F35] dark:text-[#F5F0E6] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F35] dark:focus-visible:outline-[#BD8056]"
          aria-label="Return to Home"
        >
          <AcademicMonogram className="w-8 h-8 text-[#173F35] dark:text-[#F5F0E6] shrink-0" />
          <span className="font-serif text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#173F35] dark:text-[#F5F0E6] whitespace-nowrap shrink-0">
            {portfolioData.profile.shortName}
          </span>
        </button>

        {/* Zone 2: 5 Grouped Navigation Links with Editorial Dropdowns */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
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
                    className={`relative py-2 text-xs font-medium tracking-[0.13em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F35] dark:focus-visible:outline-[#BD8056] ${
                      isGroupActive
                        ? 'text-[#173F35] dark:text-[#F5F0E6]'
                        : 'text-[#26332F]/70 dark:text-[#F5F0E6]/70 hover:text-[#173F35] dark:hover:text-[#F5F0E6]'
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
                      className="p-1 text-[#26332F]/60 dark:text-[#F5F0E6]/60 hover:text-[#173F35] dark:hover:text-[#F5F0E6] transition-colors"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isMenuOpen ? 'rotate-180 text-[#8E5630] dark:text-[#BD8056]' : ''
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
                      className="absolute left-0 top-full mt-2 w-80 bg-[#F5F0E6] dark:bg-[#172D27] border border-[#D8D0C2] dark:border-[#2E4B42] shadow-xl py-2 z-50"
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
                            className={`w-full text-left px-4 py-2.5 transition-colors border-b border-[#D8D0C2]/40 dark:border-[#2E4B42]/60 last:border-none ${
                              subActive
                                ? 'bg-[#EDE6D8] dark:bg-[#203D35] text-[#173F35] dark:text-[#F5F0E6]'
                                : 'hover:bg-[#EDE6D8]/70 dark:hover:bg-[#203D35]/70 text-[#26332F] dark:text-[#F5F0E6]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#173F35] dark:text-[#F5F0E6]">
                                {sub.label}
                              </span>
                              {subActive && (
                                <span className="text-[11px] font-serif italic text-[#8E5630] dark:text-[#BD8056]">
                                  Active
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#26332F]/70 dark:text-[#E7E1D6]/75 leading-snug">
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

        {/* Zone 3: Theme Toggle, Primary Action & Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 border border-[#D8D0C2] dark:border-[#2E4B42] bg-[#EDE6D8]/70 dark:bg-[#1B332D] text-[#173F35] dark:text-[#F5F0E6] hover:border-[#BD8056] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F35] dark:focus-visible:outline-[#BD8056]"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#BD8056]" aria-hidden="true" />
                <span className="hidden sm:inline text-xs font-medium">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#8E5630]" aria-hidden="true" />
                <span className="hidden sm:inline text-xs font-medium">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCV}
            className="hidden lg:inline-flex items-center gap-2 h-9 px-4 text-xs font-medium tracking-wide bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520] border border-[#173F35] dark:border-[#BD8056] hover:bg-[#26332F] dark:hover:bg-[#D1956B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F35] dark:focus-visible:outline-[#BD8056]"
          >
            <FileText className="w-3.5 h-3.5 text-[#BD8056] dark:text-[#132520]" aria-hidden="true" />
            <span>Curriculum Vitae</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#173F35] dark:text-[#F5F0E6] border border-[#D8D0C2] dark:border-[#2E4B42] bg-[#F5F0E6] dark:bg-[#1B332D] hover:bg-[#EDE6D8] dark:hover:bg-[#213D35] transition-colors focus-visible:outline-2 focus-visible:outline-[#173F35] dark:focus-visible:outline-[#BD8056]"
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
            className="lg:hidden border-t border-[#D8D0C2] dark:border-[#2C473F] bg-[#F5F0E6] dark:bg-[#162C26] px-4 py-4 shadow-xl max-h-[82vh] overflow-y-auto"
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
                      className={`w-full min-h-[44px] px-3 py-2.5 text-left text-xs font-medium tracking-[0.13em] flex items-center justify-between border-b border-[#D8D0C2]/60 dark:border-[#2C473F]/60 ${
                        isGroupActive
                          ? 'bg-[#EDE6D8] dark:bg-[#203D35] text-[#173F35] dark:text-[#F5F0E6]'
                          : 'text-[#26332F] dark:text-[#E7E1D6]'
                      }`}
                    >
                      <span>{group.label}</span>
                      {isGroupActive && (
                        <span className="text-[11px] font-serif italic text-[#8E5630] dark:text-[#BD8056]">
                          Current
                        </span>
                      )}
                    </button>
                  );
                }

                return (
                  <div
                    key={group.id}
                    className="border-b border-[#D8D0C2]/60 dark:border-[#2C473F]/60 pb-1"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMobileGroup(isExpanded ? null : group.id)
                      }
                      aria-expanded={isExpanded}
                      className={`w-full min-h-[44px] px-3 py-2.5 text-left text-xs font-medium tracking-[0.13em] flex items-center justify-between ${
                        isGroupActive
                          ? 'text-[#173F35] dark:text-[#F5F0E6] font-semibold'
                          : 'text-[#26332F]/85 dark:text-[#E7E1D6]/85'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isExpanded ? 'rotate-180 text-[#8E5630] dark:text-[#BD8056]' : ''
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
                                  ? 'bg-[#EDE6D8] dark:bg-[#203D35] text-[#173F35] dark:text-[#F5F0E6] font-semibold'
                                  : 'text-[#26332F]/80 dark:text-[#E7E1D6]/80 hover:bg-[#EDE6D8]/50 dark:hover:bg-[#203D35]/50'
                              }`}
                            >
                              <span>{sub.label}</span>
                              {subActive && (
                                <span className="text-[11px] font-serif italic text-[#8E5630] dark:text-[#BD8056]">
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
                className="mt-3 w-full min-h-[44px] px-4 py-2.5 bg-[#173F35] dark:bg-[#BD8056] text-[#F5F0E6] dark:text-[#132520] text-xs font-medium tracking-wide inline-flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#BD8056] dark:text-[#132520]" aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
