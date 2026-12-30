'use client';

import { Moon, Sun } from 'lucide-react';
import { useUiStore } from '@/store/uiStore';
import { useDictionary } from '@/i18n/useDictionary';

export default function ThemeToggle() {
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const dictionary = useDictionary();

  return (
    <button
      onClick={toggleTheme}
      aria-pressed={theme === 'dark'}
      title={dictionary.app.toggleTheme}
      aria-label={dictionary.app.toggleTheme}
      className="inline-flex rounded-lg border p-2"
    >
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
