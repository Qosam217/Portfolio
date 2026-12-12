import { Github, GraduationCap, Linkedin, Mail, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { contactData, educationData } from '../../data/education';
import { SectionHeader } from '../ui/SectionHeader';

function formatEducationDates(startDate?: string, endDate?: string): string | null {
  if (startDate && endDate) return `${startDate} — ${endDate}`;
  return endDate ?? startDate ?? null;
}

export function EducationSection() {
  const currentYear = new Date().getFullYear();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="page-section relative flex flex-col justify-between pt-16 sm:pt-20 lg:pt-20 pb-24 lg:pb-12 px-5 sm:px-8 lg:pl-12 lg:pr-24 border-t border-line/60"
    >
      <div className="mx-auto w-full max-w-6xl my-auto">
        <SectionHeader
          indexLabel="04 / EDUCATION"
          heading="Education & Training"
          headingId="education-heading"
          subtitle="Academic background and focused software engineering training."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {educationData.map((entry, index) => {
            const isPrimary = entry.emphasis !== 'secondary';
            const dateLabel = formatEducationDates(entry.startDate, entry.endDate);

            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors duration-200 ${
                  isPrimary
                    ? 'lg:col-span-7 border-accent/40 bg-surface'
                    : 'lg:col-span-5 border-line bg-surface/85'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isPrimary
                          ? 'border-accent/40 bg-accent-muted text-accent'
                          : 'border-line bg-surface-elevated text-ink-muted'
                      }`}
                    >
                      {isPrimary ? (
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Terminal className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>

                    {dateLabel ? (
                      <span className="font-mono text-xs text-ink-muted">
                        {dateLabel}
                      </span>
                    ) : null}
                  </div>

                  <h3
                    className={`mt-4 font-display font-semibold text-ink ${
                      isPrimary ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                    }`}
                  >
                    {entry.institution}
                  </h3>

                  <p className="mt-1 text-sm sm:text-base font-medium text-accent">
                    {entry.program}
                  </p>

                  {entry.field ? (
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      Field of study: {entry.field}
                    </p>
                  ) : null}

                  {entry.description ? (
                    <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                      {entry.description}
                    </p>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Integrated Contact Footer (Bottom of Section 04 — NOT a 5th section) */}
      <footer className="mx-auto w-full max-w-6xl mt-14 pt-8 border-t border-line">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            {contactData.closingStatement ? (
              <p className="text-sm text-ink-muted max-w-xl">
                {contactData.closingStatement}
              </p>
            ) : null}
            <p className="font-mono text-xs text-ink-muted/80">
              &copy; {currentYear} {contactData.copyrightOwner}. All rights reserved.
            </p>
          </div>

          <ul
            aria-label="Contact links"
            className="flex flex-wrap items-center gap-2.5"
          >
            <li>
              {contactData.email ? (
                <a
                  href={`mailto:${contactData.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              ) : (
                <span
                  title="Set email in src/data/education.ts"
                  className="inline-flex items-center gap-2 rounded-xl border border-line/70 bg-surface/50 px-3.5 py-2 text-sm text-ink-muted"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email (Pending)</span>
                </span>
              )}
            </li>

            <li>
              {contactData.linkedinUrl ? (
                <a
                  href={contactData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <span
                  title="Set linkedinUrl in src/data/education.ts"
                  className="inline-flex items-center gap-2 rounded-xl border border-line/70 bg-surface/50 px-3.5 py-2 text-sm text-ink-muted"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn (Pending)</span>
                </span>
              )}
            </li>

            <li>
              {contactData.githubUrl ? (
                <a
                  href={contactData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : (
                <span
                  title="Set githubUrl in src/data/education.ts"
                  className="inline-flex items-center gap-2 rounded-xl border border-line/70 bg-surface/50 px-3.5 py-2 text-sm text-ink-muted"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub (Pending)</span>
                </span>
              )}
            </li>
          </ul>
        </div>
      </footer>
    </section>
  );
}
