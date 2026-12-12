import { motion } from 'motion/react';
import { experienceData } from '../../data/experience';
import { SectionHeader } from '../ui/SectionHeader';

function formatDateRange(startDate: string, endDate?: string): string {
  return endDate ? `${startDate} — ${endDate}` : startDate;
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="page-section relative flex items-center py-16 sm:py-20 lg:py-20 px-5 sm:px-8 lg:pl-12 lg:pr-24 border-t border-line/60"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader
          indexLabel="02 / EXPERIENCE"
          heading="Experience"
          headingId="experience-heading"
          subtitle="Professional software engineering and research history, ordered newest to oldest."
        />

        <ol className="relative space-y-8 lg:space-y-10">
          {experienceData.map((item, index) => {
            const isMostRecent = index === 0;
            const dateRange = formatDateRange(item.startDate, item.endDate);

            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid grid-cols-1 md:grid-cols-[180px_28px_1fr] lg:grid-cols-[200px_36px_1fr] gap-y-2 md:gap-y-0"
              >
                {/* Left column: Date range */}
                <div className="md:pt-1 md:pr-4 md:text-right">
                  <span className="font-mono text-xs tracking-wide text-ink-muted">
                    {dateRange}
                  </span>
                </div>

                {/* Center column: Vertical muted line + dot */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex flex-col items-center"
                >
                  <span
                    className={`mt-1.5 h-3 w-3 rounded-full border-2 shrink-0 ${
                      isMostRecent
                        ? 'border-accent bg-accent'
                        : 'border-line bg-surface'
                    }`}
                  />
                  {index < experienceData.length - 1 ? (
                    <span className="mt-2 w-px flex-1 bg-line" />
                  ) : null}
                </div>

                {/* Right column: Role details */}
                <article className="rounded-xl border border-line bg-surface/90 p-5 sm:p-6 transition-colors duration-200 hover:border-line/80">
                  <header className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">
                      {item.role}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm text-accent">
                      {item.organization}
                    </p>
                  </header>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>

                  {item.contributions.length > 0 ? (
                    <ul className="mt-4 space-y-2 text-sm text-ink/90">
                      {item.contributions.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/80 shrink-0"
                          />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.technologies && item.technologies.length > 0 ? (
                    <ul
                      aria-label="Relevant technologies"
                      className="mt-4 pt-3.5 border-t border-line/70 flex flex-wrap gap-1.5"
                    >
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-surface-elevated/70 px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
