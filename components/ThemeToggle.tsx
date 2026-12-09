'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains('dark');
    setDark(isDark);
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignoruj brak dostępu do localStorage
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? 'Przełącz na tryb jasny' : 'Przełącz na tryb ciemny'}
      title={dark ? 'Tryb jasny' : 'Tryb ciemny'}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink transition duration-150 hover:bg-surface-muted focus:outline-none focus:ring-2 focus:ring-accent-from/35"
    >
      {mounted && dark ? (
        <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-muted" aria-hidden="true" />
      )}
    </button>
  );
}
