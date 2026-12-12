import { useState } from 'react';
import { Download, FileText, User } from 'lucide-react';
import { motion } from 'motion/react';
import { profileData } from '../../data/profile';
import { skillCategories } from '../../data/skills';
import { resolveMediaUrl } from '../../lib/media';
import { trackPortfolioEvent } from '../../lib/supabase';

export function SummarySection() {
  const portraitUrl = resolveMediaUrl(profileData.portraitPath);
  const resumeUrl = resolveMediaUrl(profileData.resumePath);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const showPortrait = Boolean(portraitUrl && !portraitFailed);

  return (
    <section
      id="summary"
      aria-labelledby="summary-heading"
      className="page-section relative flex items-center py-16 sm:py-20 lg:py-16 px-5 sm:px-8 lg:pl-12 lg:pr-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-6xl"
      >
        <p className="font-mono text-xs tracking-[0.18em] uppercase text-accent mb-6 lg:mb-8">
          01 / ABOUT ME
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column (~40%): Rectangular portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto lg:mx-0 max-w-xs sm:max-w-sm lg:max-w-none overflow-hidden rounded-2xl border border-line bg-surface aspect-[4/5]">
              {showPortrait ? (
                <img
                  src={portraitUrl}
                  alt={profileData.portraitAlt}
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center bg-surface-elevated/40">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-line bg-surface text-ink-muted">
                    <User className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      Portrait Pending
                    </p>
                    <p className="text-xs text-ink-muted/80 max-w-[22ch]">
                      Upload portrait to Supabase Storage and set portraitPath in profile.ts
                    </p>
                  </div>
                </div>
              )}

              {/* Subtle technical corner marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-accent/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-accent/60"
              />
            </div>
          </div>

          {/* Right column (~60%): Identity, statement, CV CTA, categorized skills */}
          <div className="lg:col-span-7 flex flex-col">
            <h1
              id="summary-heading"
              tabIndex={-1}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink focus:outline-none"
            >
              {profileData.name}
            </h1>

            <p className="mt-2 font-mono text-sm sm:text-base text-accent">
              {profileData.title}
            </p>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-ink-muted max-w-2xl">
              {profileData.statement}
            </p>

            {/* CV Download Action */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  download={profileData.resumeDownloadFilename}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => void trackPortfolioEvent('cv_download')}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-accent-contrast transition-opacity duration-200 hover:opacity-90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Upload your final PDF CV to Supabase Storage and set resumePath in src/data/profile.ts"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface-elevated/60 px-5 py-2.5 text-sm font-medium text-ink-muted cursor-not-allowed"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV (PDF Pending)</span>
                </button>
              )}
            </div>

            {/* Technical Skills grouped by category */}
            <div className="mt-8 pt-6 border-t border-line">
              <h2 className="font-mono text-xs uppercase tracking-[0.15em] text-ink-muted mb-4">
                Technical Skills
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillCategories.map((category) => (
                  <div
                    key={category.id}
                    className="rounded-xl border border-line bg-surface/80 p-3.5"
                  >
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2.5">
                      {category.name}
                    </h3>
                    <ul className="flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-line bg-surface-elevated/70 px-2.5 py-1 text-xs font-medium text-ink"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
