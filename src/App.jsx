import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import OpeningIntro from './components/OpeningIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { useGitHubSync } from './hooks/useGitHubSync';

function shouldShowIntroInitially() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  return true;
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [showIntro, setShowIntro] = useState(shouldShowIntroInitially);
  const [selectedProject, setSelectedProject] = useState(null);
  const { projects, githubStats } = useGitHubSync();

  useEffect(() => {
    const root = document.documentElement;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    if (theme === 'dark') {
      root.classList.add('dark');
      if (themeColorMeta) themeColorMeta.setAttribute('content', '#080A0D');
    } else {
      root.classList.remove('dark');
      if (themeColorMeta) themeColorMeta.setAttribute('content', '#F8F7F4');
    }

    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <OpeningIntro visible={showIntro} onComplete={handleIntroComplete} />

        <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

        <main id="main-content">
          <Hero githubStats={githubStats} introActive={showIntro} />
          <ProjectsSection projects={projects} onSelectProject={setSelectedProject} />
          <SkillsSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
