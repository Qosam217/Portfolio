import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Project } from '../../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectShowcaseProps {
  projects: Project[];
  onOpenDetails: (project: Project) => void;
  isModalOpen: boolean;
}

export function ProjectShowcase({
  projects,
  onOpenDetails,
  isModalOpen,
}: ProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (projects.length === 0) return null;

  const activeProject = projects[activeIndex] ?? projects[0];

  const selectIndex = (index: number) => {
    if (isModalOpen) return;
    const wrapped = (index + projects.length) % projects.length;
    setActiveIndex(wrapped);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isModalOpen) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isModalOpen || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 48) {
      selectIndex(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <div
      className="space-y-5"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Active Featured Project */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProjectCard
            project={activeProject}
            onOpenDetails={(proj) => {
              if (!isModalOpen) onOpenDetails(proj);
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Horizontal Project Selector Strip + Prev/Next Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Select a project to preview"
          className="flex items-center gap-2.5 overflow-x-auto pb-1 sm:pb-0"
        >
          {projects.map((project, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectIndex(index)}
                className={`shrink-0 rounded-xl border px-3.5 py-2.5 text-left cursor-pointer transition-colors duration-200 ${
                  isSelected
                    ? 'border-accent bg-accent-muted text-ink'
                    : 'border-line bg-surface text-ink-muted hover:border-ink-muted/60 hover:text-ink'
                }`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  0{index + 1}
                </span>
                <span className="block text-xs sm:text-sm font-medium whitespace-nowrap">
                  {project.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Carousel Step Controls */}
        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
          <span className="font-mono text-xs text-ink-muted mr-1">
            0{activeIndex + 1} / 0{projects.length}
          </span>
          <button
            type="button"
            onClick={() => selectIndex(activeIndex - 1)}
            aria-label="Previous project"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink cursor-pointer transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => selectIndex(activeIndex + 1)}
            aria-label="Next project"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink cursor-pointer transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
