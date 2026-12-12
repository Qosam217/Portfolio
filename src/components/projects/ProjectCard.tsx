import { useState } from 'react';
import { ArrowUpRight, Film, Lock, Globe } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { resolveMediaUrl } from '../../lib/media';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  const thumbnailUrl = resolveMediaUrl(project.thumbnailPath);
  const [thumbFailed, setThumbFailed] = useState(false);
  const showThumb = Boolean(thumbnailUrl && !thumbFailed);

  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-200 hover:border-accent/60">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Poster / Thumbnail (16:9 preserved) */}
        <div className="lg:col-span-7 relative bg-surface-elevated/50 aspect-video lg:aspect-auto lg:min-h-[300px] overflow-hidden border-b lg:border-b-0 lg:border-r border-line">
          {showThumb ? (
            <img
              src={thumbnailUrl}
              alt={`${project.name} preview thumbnail`}
              onError={() => setThumbFailed(true)}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                <Film className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Demo Thumbnail Pending
                </p>
                <p className="text-xs text-ink-muted/80">
                  16:9 poster &amp; video hosted via Supabase Storage
                </p>
              </div>
            </div>
          )}

          {/* Top-left metadata pill */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            {project.status === 'in-progress' ? (
              <span className="rounded-md border border-accent/40 bg-bg/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[11px] text-accent">
                In Progress
              </span>
            ) : null}
            {project.repositoryVisibility !== 'none' ? (
              <span className="inline-flex items-center gap-1 rounded-md border border-line bg-bg/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                {project.repositoryVisibility === 'private' ? (
                  <Lock className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Globe className="h-3 w-3" aria-hidden="true" />
                )}
                <span>
                  {project.repositoryVisibility === 'private' ? 'Private Repo' : 'Public Repo'}
                </span>
              </span>
            ) : null}
          </div>
        </div>

        {/* Summary & Open Modal CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-6 lg:p-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {project.subtitle}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ink">
              {project.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {project.summary}
            </p>

            <ul
              aria-label="Technologies used"
              className="mt-5 flex flex-wrap gap-1.5"
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-line bg-surface-elevated/70 px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-line/70 flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-ink-muted">
              Video demo &amp; architecture
            </span>
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-contrast cursor-pointer transition-opacity duration-200 hover:opacity-90"
            >
              <span>Inspect Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
