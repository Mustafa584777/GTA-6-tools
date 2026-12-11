'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { CommandSearchModal } from '@/components/CommandSearchModal';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-zinc-200 dark:border-[#27272A] bg-white/90 dark:bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Title */}
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap shrink-0 font-display focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded"
          >
            GTA 6{' '}
            <span className="bg-gradient-to-r from-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Tools
            </span>
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-300"
          >
            <Link
              href="/#tools-hub"
              className="whitespace-nowrap shrink-0 hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              All Tools
            </Link>
            <Link
              href="/tools/100-percent-completion-tracker"
              className="whitespace-nowrap shrink-0 hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Trackers
            </Link>
            <Link
              href="/tools/pc-requirements-checker"
              className="whitespace-nowrap shrink-0 hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              PC &amp; FPS
            </Link>
            <Link
              href="/tools/license-plate-generator"
              className="whitespace-nowrap shrink-0 hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Generators
            </Link>
          </nav>

          {/* Zone 3: Search Trigger & Theme Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2.5 h-10 px-3.5 rounded-lg border border-zinc-200 dark:border-[#27272A] bg-zinc-100/80 dark:bg-[#18181B] text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-pink-500/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
              aria-label="Open tool search"
            >
              <Search className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
              <span className="hidden sm:inline">Search tools</span>
              <kbd className="hidden sm:inline-block font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-[#27272A] bg-zinc-100/80 dark:bg-[#18181B] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-cyan-500/60 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-[#27272A] bg-zinc-100/80 dark:bg-[#18181B] text-zinc-700 dark:text-zinc-300"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-b border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#09090B] px-4 py-4 space-y-2">
            <Link
              href="/#tools-hub"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              All Tools
            </Link>
            <Link
              href="/tools/100-percent-completion-tracker"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Trackers
            </Link>
            <Link
              href="/tools/pc-requirements-checker"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              PC &amp; FPS
            </Link>
            <Link
              href="/tools/license-plate-generator"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Generators
            </Link>
          </div>
        )}
      </header>

      <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
