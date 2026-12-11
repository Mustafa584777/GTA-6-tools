'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, BookOpen, X } from 'lucide-react';
import { TOOLS_DATA } from '@/lib/tools-data';
import { GUIDES_DATA } from '@/lib/guides-data';
import { ToolIcon } from '@/components/ToolIcon';

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
}

function CommandSearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedTools = TOOLS_DATA.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.shortTitle.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tabCategory.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    ).map((t) => ({
      type: 'tool' as const,
      title: t.title,
      subtitle: t.tabCategory,
      href: `/tools/${t.slug}`,
      iconName: t.iconName,
    }));

    const matchedGuides = GUIDES_DATA.filter(
      (g) =>
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
    ).map((g) => ({
      type: 'guide' as const,
      title: g.title,
      subtitle: `Guide · ${g.readTime}`,
      href: `/guides/${g.slug}`,
      iconName: 'BookOpen',
    }));

    return [...matchedTools, ...matchedGuides].slice(0, 10);
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        router.push(results[activeIndex].href);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [results, activeIndex, router, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 backdrop-blur-sm px-4 pt-20 sm:pt-28"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick search tools and guides"
    >
      <div
        className="w-full max-w-xl rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-[#27272A]">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search 20 tools & 6 guides (e.g. safe codes, FPS, license plate)..."
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/70">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-zinc-500">
              No matching tools or guides for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.href}
                type="button"
                onClick={() => {
                  router.push(item.href);
                  onClose();
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full flex items-center justify-between gap-4 px-4 py-3 text-left transition-colors ${
                  idx === activeIndex
                    ? 'bg-zinc-100 dark:bg-zinc-800/80'
                    : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-pink-500 shrink-0">
                    {item.type === 'guide' ? (
                      <BookOpen className="w-4 h-4 text-cyan-500" />
                    ) : (
                      <ToolIcon name={item.iconName} className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 text-xs text-zinc-500 bg-zinc-50 dark:bg-[#09090B]/60 border-t border-zinc-200 dark:border-[#27272A]">
          <span>Use ↑↓ to navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}

export function CommandSearchModal({ open, onClose }: CommandSearchModalProps) {
  if (!open) return null;
  return <CommandSearchDialog onClose={onClose} />;
}
