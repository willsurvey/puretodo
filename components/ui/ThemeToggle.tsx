'use client';

import { useTheme } from '@/hooks/useTheme';
import { Sun, Moon, Monitor } from 'lucide-react';
import type { Theme } from '@/hooks/useTheme';

const themes: { value: Theme; icon: typeof Sun; label: string }[] = [
  { value: 'light', icon: Sun, label: 'Light mode' },
  { value: 'dark', icon: Moon, label: 'Dark mode' },
  { value: 'system', icon: Monitor, label: 'System preference' },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const currentIndex = themes.findIndex((t) => t.value === theme);
  const nextIndex = (currentIndex + 1) % themes.length;
  const current = themes[currentIndex] ?? themes[0];
  const next = themes[nextIndex];

  // Show CURRENT theme icon so users know which mode is active.
  // aria-label describes what clicking will do (switch to next).
  const CurrentIcon = current.icon;

  return (
    <button
      onClick={() => setTheme(next.value)}
      aria-label={`Currently ${current.label}. Switch to ${next.label}`}
      title={`Currently: ${current.label} — click to switch to ${next.label}`}
      className={`
        relative inline-flex h-8 w-8 items-center justify-center rounded-md
        text-foreground-muted transition-colors duration-150 ease-smooth
        hover:text-foreground hover:bg-background-muted
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30
        focus-visible:ring-offset-2 focus-visible:ring-offset-background
      `}
    >
      <CurrentIcon className="h-4 w-4" />
    </button>
  );
}
