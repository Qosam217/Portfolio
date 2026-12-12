import type { Project } from '../../types/portfolio';
import { projectsData } from '../../data/projects';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectShowcase } from '../projects/ProjectShowcase';

interface ProjectsSectionProps {
  onOpenProject: (project: Project) => void;
  isModalOpen: boolean;
}

export function ProjectsSection({
  onOpenProject,
  isModalOpen,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="page-section relative flex items-center py-16 sm:py-20 lg:py-20 px-5 sm:px-8 lg:pl-12 lg:pr-24 border-t border-line/60"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader
          indexLabel="03 / PROJECTS"
          heading="Selected Projects"
          headingId="projects-heading"
          subtitle="Select a project below to preview it, then open the detail modal for a video demonstration and technical overview."
        />

        <ProjectShowcase
          projects={projectsData}
          onOpenDetails={onOpenProject}
          isModalOpen={isModalOpen}
        />
      </div>
    </section>
  );
}
