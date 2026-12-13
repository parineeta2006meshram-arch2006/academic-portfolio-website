/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageRoute } from './types/portfolio';
import { portfolioData } from './data/portfolioData';
import { PAGE_META } from './config/navigation';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CVModal } from './components/CVModal';
import { BackToTopButton, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { QualificationsPage } from './pages/QualificationsPage';
import { ResearchPage } from './pages/ResearchPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { PatentsBooksPage } from './pages/PatentsBooksPage';
import { TeachingPage } from './pages/TeachingPage';
import { MentorshipPage } from './pages/MentorshipPage';
import { AwardsPage } from './pages/AwardsPage';
import { LaboratoryPage } from './pages/LaboratoryPage';
import { ConferencesPage } from './pages/ConferencesPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { GalleryContactPage } from './pages/GalleryContactPage';

const VALID_ROUTES = new Set<PageRoute>(Object.keys(PAGE_META) as PageRoute[]);

function parseRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase().trim() as PageRoute;
  if (VALID_ROUTES.has(raw)) {
    return raw;
  }
  return 'home';
}

const THEME_STORAGE_KEY = 'academic-portfolio-theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => parseRouteFromHash());
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getInitialTheme());
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = `${portfolioData.profile.shortName} — ${PAGE_META[activePage].title}`;
  }, [activePage]);

  const handleNavigate = (page: PageRoute) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E6] dark:bg-[#132520] text-[#26332F] dark:text-[#F5F0E6] transition-colors duration-200">
      <ScrollProgressBar />
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenCV={() => setCvModalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HomePage onNavigate={handleNavigate} onOpenCV={() => setCvModalOpen(true)} />
            )}
            {activePage === 'about' && (
              <AboutPage onNavigate={handleNavigate} onOpenCV={() => setCvModalOpen(true)} />
            )}
            {activePage === 'leadership' && (
              <LeadershipPage onNavigate={handleNavigate} onOpenCV={() => setCvModalOpen(true)} />
            )}
            {activePage === 'qualifications' && (
              <QualificationsPage onNavigate={handleNavigate} />
            )}
            {activePage === 'research' && <ResearchPage onNavigate={handleNavigate} />}
            {activePage === 'projects' && <ProjectsPage onNavigate={handleNavigate} />}
            {activePage === 'publications' && <PublicationsPage onNavigate={handleNavigate} />}
            {activePage === 'patents' && <PatentsBooksPage onNavigate={handleNavigate} />}
            {activePage === 'teaching' && <TeachingPage onNavigate={handleNavigate} />}
            {activePage === 'mentorship' && <MentorshipPage onNavigate={handleNavigate} />}
            {activePage === 'awards' && <AwardsPage onNavigate={handleNavigate} />}
            {activePage === 'laboratory' && <LaboratoryPage onNavigate={handleNavigate} />}
            {activePage === 'conferences' && <ConferencesPage onNavigate={handleNavigate} />}
            {activePage === 'activities' && <ActivitiesPage onNavigate={handleNavigate} />}
            {activePage === 'contact' && <GalleryContactPage onNavigate={handleNavigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} onOpenCV={() => setCvModalOpen(true)} />

      <CVModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      <BackToTopButton />
    </div>
  );
}
