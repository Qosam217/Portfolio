import { SECTIONS } from '../../data/sections';
import type { SectionId } from '../../types/portfolio';

interface SectionIndicatorProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function SectionIndicator({ activeSection, onNavigate }: SectionIndicatorProps) {
  return (
    <nav
      aria-label="Section navigation"
      className="fixed z-30 left-4 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] lg:left-auto lg:bottom-auto lg:right-6 lg:top-1/2 lg:-translate-y-1/2"
    >
      <ul className="flex flex-row lg:flex-col items-center gap-2.5 lg:gap-3.5 rounded-full border border-line bg-surface/90 backdrop-blur-md px-3 py-2 lg:px-2 lg:py-3">
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <li key={section.id} className="relative group flex items-center">
              <button
                type="button"
                onClick={() => onNavigate(section.id)}
                aria-label={section.ariaLabel}
                aria-current={isActive ? 'location' : undefined}
                className="relative flex h-7 w-7 lg:h-6 lg:w-6 items-center justify-center rounded-full cursor-pointer transition-colors"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-2 w-5 lg:h-5 lg:w-2 bg-accent'
                      : 'h-2 w-2 bg-ink-muted/45 group-hover:bg-ink-muted'
                  }`}
                />
              </button>

              {/* Subtle desktop tooltip on hover/focus */}
              <span
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute right-full mr-3 whitespace-nowrap rounded-md border border-line bg-surface-elevated px-2.5 py-1 font-mono text-[11px] tracking-wide text-ink opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
              >
                {section.label}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
