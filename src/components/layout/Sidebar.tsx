'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { X, PanelLeftOpen } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FlaskConical,
  Atom,
  TestTubes,
  ShieldPlus,
  User,
  Compass,
  Puzzle,
  Boxes,
  Beaker,
  House,
  Grid3x3,
} from 'lucide-react';
import { useUiStore } from '@/store/uiStore';
import { useDictionary } from '@/i18n/useDictionary';

export default function Sidebar() {
  const pathname = usePathname();
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleCollapsed = useUiStore((s) => s.toggleCollapsed);
  const dictionary = useDictionary();

  const links = [
    { href: '/', label: dictionary.nav.home, icon: House },
    { href: '/explore', label: dictionary.nav.explore, icon: Compass },
    { href: '/challenges', label: dictionary.nav.challenges, icon: Puzzle },
    { href: '/lab/chemistry', label: dictionary.nav.chemistryLab, icon: FlaskConical },
    { href: '/chemistry/periodic-table', label: dictionary.nav.periodicTable, icon: Grid3x3 },
    { href: '/lab', label: dictionary.nav.simulations, icon: Beaker },
    { href: '/lab/3d', label: dictionary.nav.lab3d, icon: Boxes },
    { href: '/elements', label: dictionary.nav.elements, icon: Atom },
    { href: '/reactions', label: dictionary.nav.reactions, icon: TestTubes },
    { href: '/admin', label: dictionary.nav.admin, icon: ShieldPlus },
    { href: '/profile', label: dictionary.nav.profile, icon: User },
  ];

  const close = useUiStore((s) => s.closeSidebar);
  function isActive(href: string) {
    if (href === '/explore' && pathname.startsWith('/learn/')) return true;
    if (href === '/lab')
      return (
        pathname === '/lab' || (pathname.startsWith('/lab/') && !['/lab/3d', '/lab/chemistry'].includes(pathname))
      );
    return pathname === href || pathname.startsWith(`${href}/`);
  }
  const menu = (compact: boolean) => (
    <>
      <div className="flex items-center gap-3 px-4 min-h-16 font-bold text-brand">
        <FlaskConical className="shrink-0 rounded-xl bg-[#142b49] text-white p-2" size={40} />
        {!compact && 'Everyday Learning Lab'}
      </div>
      <nav aria-label={dictionary.nav.sections} className="flex flex-col gap-1 px-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              title={label}
              aria-label={label}
              onClick={close}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center min-h-11 gap-3 rounded-lg px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                active
                  ? 'bg-[#142b49] text-white dark:bg-blue-600'
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              <Icon size={18} aria-hidden />
              {!compact && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>
    </>
  );
  return (
    <>
      <aside
        className={`sticky top-0 h-dvh overflow-y-auto hidden lg:flex flex-col shrink-0 border-r border-line bg-surface ${collapsed ? 'w-18' : 'w-64'}`}
      >
        {menu(collapsed)}
        <button
          onClick={toggleCollapsed}
          title={collapsed ? dictionary.nav.expand : dictionary.nav.collapse}
          aria-expanded={!collapsed}
          className="m-3 mt-auto min-h-11 rounded-lg bg-raised text-sm"
        >
          {collapsed ? <PanelLeftOpen className="mx-auto" /> : dictionary.nav.collapse}
        </button>
      </aside>
      <Dialog.Root
        open={sidebarOpen}
        onOpenChange={(open) => {
          if (!open) close();
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40" />
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              document.querySelector<HTMLButtonElement>('.shell-header button')?.focus();
            }}
            className="fixed inset-y-0 left-0 z-50 w-72 max-w-full overflow-auto bg-surface pb-6"
          >
            <Dialog.Title className="sr-only">{dictionary.nav.primary}</Dialog.Title>
            <Dialog.Close className="float-right p-3" aria-label={dictionary.app.closeMenu}>
              <X />
            </Dialog.Close>
            {menu(false)}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <nav
        aria-label={dictionary.nav.primary}
        className="mobile-nav fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 bg-surface border-t border-line lg:hidden"
      >
        {links
          .filter((l) => ['/', '/explore', '/lab', '/profile'].includes(l.href))
          .map(({ icon: Icon, label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={
                isActive(href) || (href === '/lab' && pathname.startsWith('/lab/')) ? 'page' : undefined
              }
              className="flex min-h-16 flex-col items-center justify-center gap-1 text-center text-xs text-muted aria-current:text-interactive aria-current:font-bold"
            >
              <Icon size={20} />
              {label}
            </Link>
          ))}
      </nav>
    </>
  );
}
