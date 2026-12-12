import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { Project, SectionId } from './types/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { trackPortfolioEvent } from './lib/supabase';
import { SectionIndicator } from './components/layout/SectionIndicator';
import { ThemeToggle } from './components/layout/ThemeToggle';
import { SummarySection } from './components/sections/SummarySection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { EducationSection } from './components/sections/EducationSection';
import { ProjectDetailModal } from './components/projects/ProjectDetailModal';

export function App() {
  const scrollContainerRef = useRef<HTMLElement>(null);
  const activeSection = useActiveSection(scrollContainerRef);
  const { theme, toggleTheme } = useTheme();
  const [selectedModalProject, setSelectedModalProject] = useState<Project | null>(null);

  const handleNavigateSection = useCallback((id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    const heading = document.getElementById(`${id}-heading`);
    if (heading) {
      heading.focus({ preventScroll: true });
    }
  }, []);

  const handleOpenProject = useCallback((project: Project) => {
    setSelectedModalProject((current) => {
      // Enforce spec rule: never open another project while a modal is already open
      if (current !== null) return current;
      void trackPortfolioEvent('project_view', project.id);
      return project;
    });
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedModalProject(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100svh] bg-bg text-ink tech-grid-bg">
        <a
          href="#summary"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-contrast"
        >
          Skip to main content
        </a>

        <main
          ref={scrollContainerRef}
          tabIndex={0}
          aria-label="Portfolio sections"
          className="main-scroll-container focus:outline-none"
        >
          <SummarySection />
          <ExperienceSection />
          <ProjectsSection
            onOpenProject={handleOpenProject}
            isModalOpen={selectedModalProject !== null}
          />
          <EducationSection />
        </main>

        <SectionIndicator
          activeSection={activeSection}
          onNavigate={handleNavigateSection}
        />

        <ThemeToggle theme={theme} onToggle={toggleTheme} />

        <ProjectDetailModal
          project={selectedModalProject}
          onClose={handleCloseProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
