import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Film, Github, Globe, Lock, X } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { resolveMediaUrl } from '../../lib/media';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  const videoUrl = resolveMediaUrl(project?.videoPath);
  const posterUrl = resolveMediaUrl(project?.thumbnailPath);

  useEffect(() => {
    setVideoError(false);
  }, [project?.id]);

  // Synchronize native <dialog> top-layer modal open/close state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Stop & release media on native dialog close (covers Close button, Esc, and backdrop dismiss)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  // Mandatory fallback for browsers without native `closedby="any"` support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutsideDialog = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutsideDialog(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutsideDialog(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleRequestClose = () => {
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="project-modal-title"
      className="project-modal"
    >
      {project ? (
        <div className="relative flex flex-col lg:grid lg:grid-cols-2 lg:h-full">
          {/* Visible Close Button */}
          <button
            type="button"
            onClick={handleRequestClose}
            aria-label={`Close ${project.name} details`}
            autoFocus
            className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-elevated/90 text-ink cursor-pointer transition-colors hover:border-accent hover:text-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Left Column (50% on desktop): 16:9 Video Preview */}
          <div className="flex flex-col justify-center bg-bg/70 p-4 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-line">
            <div className="w-full overflow-hidden rounded-xl border border-line bg-surface-elevated aspect-video flex items-center justify-center">
              {videoUrl && !videoError ? (
                <video
                  ref={videoRef}
                  src={videoUrl}
                  poster={posterUrl}
                  controls
                  playsInline
                  preload="none"
                  onError={() => setVideoError(true)}
                  className="h-full w-full object-contain bg-black"
                >
                  Your browser does not support HTML5 video playback.
                </video>
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                    <Film className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-ink">
                      {videoError ? 'Video Unavailable' : 'Demo Video Pending'}
                    </p>
                    <p className="text-xs text-ink-muted max-w-[30ch]">
                      {videoError
                        ? 'The demonstration video could not be loaded. Check your Supabase Storage URL or network connection.'
                        : 'Upload an optimized MP4/WebM demo to Supabase Storage and configure videoPath in src/data/projects.ts.'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-3 font-mono text-[11px] text-ink-muted">
              Playback starts manually &middot; Close modal to inspect another project
            </p>
          </div>

          {/* Right Column (50% on desktop): Concise Project Information (No desktop vertical scroll) */}
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:p-7 lg:pr-14 lg:overflow-hidden">
            <div className="space-y-4">
              {/* 1. Project Name & Status */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    {project.subtitle}
                  </span>
                  {project.status === 'in-progress' ? (
                    <span className="rounded border border-accent/40 bg-accent-muted px-2 py-0.5 font-mono text-[10px] text-accent">
                      In Progress
                    </span>
                  ) : null}
                </div>
                <h1
                  id="project-modal-title"
                  className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-ink"
                >
                  {project.name}
                </h1>
              </div>

              {/* 2. Purpose */}
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                  Purpose
                </h2>
                <p className="text-sm leading-relaxed text-ink/90">
                  {project.purpose}
                </p>
              </div>

              {/* 3. Key Features */}
              {project.features.length > 0 ? (
                <div>
                  <h2 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1.5">
                    Key Features
                  </h2>
                  <ul className="space-y-1.5 text-sm text-ink/90">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                        />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* 4. Technology Stack */}
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1.5">
                  Technology Stack
                </h2>
                <ul className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-line bg-surface-elevated px-2.5 py-0.5 font-mono text-xs text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 5 & 6. Repository Status & Optional Public External Links */}
            <div className="mt-5 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
              {project.repositoryVisibility !== 'none' ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                  {project.repositoryVisibility === 'private' ? (
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  )}
                  <span>
                    Repository:{' '}
                    {project.repositoryVisibility === 'private' ? 'Private' : 'Public'}
                  </span>
                </span>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2">
                {project.repositoryVisibility === 'public' && project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Source</span>
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-contrast transition-opacity hover:opacity-90"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
