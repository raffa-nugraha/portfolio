import { Lightbulb, LightbulbOff } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export function ThemeToggleButton() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-cv-detect="LAMP_SWITCH | 1.00"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`brutal-press inline-flex items-center justify-center w-10 h-10 min-w-10 min-h-10 border-2 border-border rounded-none cursor-pointer ${
        isDark
          ? 'bg-surface hover:bg-surface-muted text-ink'
          : 'bg-mint/25 hover:bg-mint text-ink'
      }`}
    >
      {isDark ? (
        <LightbulbOff className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
      ) : (
        <Lightbulb
          className="w-[18px] h-[18px] shrink-0 fill-mint/70"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
