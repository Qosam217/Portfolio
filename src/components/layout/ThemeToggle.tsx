import { Moon, Sun } from 'lucide-react';
import type { Theme } from '../../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  const ariaLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="fixed z-30 right-4 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] lg:right-6 lg:bottom-6 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface/90 text-ink backdrop-blur-md cursor-pointer transition-colors duration-200 hover:border-accent hover:text-accent"
    >
      {isDark ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
