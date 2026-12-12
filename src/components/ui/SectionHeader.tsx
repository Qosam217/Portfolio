interface SectionHeaderProps {
  indexLabel: string;
  heading: string;
  headingId: string;
  as?: 'h1' | 'h2';
  subtitle?: string;
}

export function SectionHeader({
  indexLabel,
  heading,
  headingId,
  as = 'h2',
  subtitle,
}: SectionHeaderProps) {
  const HeadingTag = as;

  return (
    <div className="mb-8 lg:mb-10">
      <p className="font-mono text-xs tracking-[0.18em] uppercase text-accent mb-2">
        {indexLabel}
      </p>
      <HeadingTag
        id={headingId}
        tabIndex={-1}
        className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink focus:outline-none"
      >
        {heading}
      </HeadingTag>
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-ink-muted leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
