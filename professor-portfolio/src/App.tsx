import { useEffect, useState } from 'react';
import { ThemeMode } from './types/portfolio';
import { BackToTopButton, ScrollProgressBar, SectionMarquee } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutExpertiseSection } from './components/AboutExpertiseSection';
import { TeachingResearchSection } from './components/TeachingResearchSection';
import { ExperienceStudentsSection } from './components/ExperienceStudentsSection';
import { ContactFooterSection } from './components/ContactFooterSection';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem('prof-portfolio-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('prof-portfolio-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0B0F17] text-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-200">
      <ScrollProgressBar />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <SectionMarquee
          items={[
            'Computational Photonics',
            'Verifiable Edge Autonomy',
            'Systems Architecture',
            'Doctoral Mentorship',
            'Open Reproducible Science',
          ]}
        />
        <AboutExpertiseSection />
        <TeachingResearchSection />
        <ExperienceStudentsSection />
        <ContactFooterSection />
      </main>
      <BackToTopButton />
    </div>
  );
}
