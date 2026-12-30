'use client';

import { Menu } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import ProfileButton from './ProfileButton';
import { useUiStore } from '@/store/uiStore';
import { useDictionary } from '@/i18n/useDictionary';

export default function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const dictionary = useDictionary();

  return (
    <header className="shell-header sticky top-0 z-20 border-b border-zinc-200 bg-surface dark:border-zinc-800">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-3 h-14 lg:h-16">
        <button
          onClick={toggleSidebar}
          aria-label={dictionary.app.toggleMenu}
          className="inline-flex rounded-lg border p-2 lg:hidden"
        >
          <Menu size={18} />
        </button>
        <div className="min-w-0" title={title}>
          <p className="truncate text-sm sm:text-base font-bold">{title}</p>
          {subtitle && <p className="hidden md:block truncate text-xs text-zinc-500">{subtitle}</p>}
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <ProfileButton />
        </div>
      </div>
    </header>
  );
}
