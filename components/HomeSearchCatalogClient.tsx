'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Search, ArrowRight, X, BookOpen } from 'lucide-react';
import { TOOLS_DATA, TOOL_TABS, type ToolTabCategory } from '@/lib/tools-data';
import { GUIDES_DATA } from '@/lib/guides-data';
import { ToolIcon } from '@/components/ToolIcon';

interface HomeSearchCatalogClientProps {
  heroHeader: React.ReactNode;
  heroMeta: React.ReactNode;
  heroVisual: React.ReactNode;
}

export function HomeSearchCatalogClient({
  heroHeader,
  heroMeta,
  heroVisual,
}: HomeSearchCatalogClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'All Tools' | ToolTabCategory>('All Tools');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTools = useMemo(() => {
    return TOOLS_DATA.filter((tool) => {
      const matchesTab = activeTab === 'All Tools' || tool.tabCategory === activeTab;
      if (!matchesTab) return false;
      if (!normalizedQuery) return true;
      return (
        tool.title.toLowerCase().includes(normalizedQuery) ||
        tool.shortTitle.toLowerCase().includes(normalizedQuery) ||
        tool.description.toLowerCase().includes(normalizedQuery) ||
        tool.subCategory.toLowerCase().includes(normalizedQuery) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [activeTab, normalizedQuery]);

  const filteredGuides = useMemo(() => {
    if (!normalizedQuery) return GUIDES_DATA;
    return GUIDES_DATA.filter(
      (g) =>
        g.title.toLowerCase().includes(normalizedQuery) ||
        g.summary.toLowerCase().includes(normalizedQuery) ||
        g.category.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const tabCount = (tab: 'All Tools' | ToolTabCategory) => {
    if (tab === 'All Tools') return TOOLS_DATA.length;
    return TOOLS_DATA.filter((t) => t.tabCategory === tab).length;
  };

  return (
    <>
      {/* HERO SECTION */}
      <section aria-labelledby="hero-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          {heroHeader}

          {/* Instant Live Search Bar */}
          <div className="relative max-w-xl">
            <label htmlFor="hub-live-search" className="sr-only">
              Filter all 20 tools and 6 guides
            </label>
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="hub-live-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter 20 tools & 6 guides (e.g. safe codes, FPS, license plate, RP)..."
              className="w-full h-12 pl-11 pr-10 rounded-xl border border-zinc-300 dark:border-[#27272A] bg-white dark:bg-[#18181B] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {heroMeta}
        </div>

        {heroVisual}
      </section>

      {/* 20-TOOL HUB GRID */}
      <section id="tools-hub" aria-labelledby="tools-heading" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2
              id="tools-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              Interactive Browser Tools
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {normalizedQuery
                ? `Showing ${filteredTools.length} matching tools for "${searchQuery}"`
                : 'Select a category or launch any utility instantly in your browser.'}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Tool categories"
            className="flex items-center gap-1.5 p-1 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-zinc-100 dark:bg-[#18181B] overflow-x-auto"
          >
            {TOOL_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 ${
                    isActive
                      ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab} ({tabCount(tab)})
                </button>
              );
            })}
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-12 text-center space-y-4">
            <p className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              No tools matched &ldquo;{searchQuery}&rdquo; in {activeTab}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTab('All Tools');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredTools.map((tool, index) => (
              <motion.div
                key={tool.slug}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, delay: Math.min(index * 0.015, 0.15) }}
              >
                <Link
                  href={`/tools/${tool.slug}`}
                  className="group flex flex-col justify-between h-full rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 hover:border-pink-500/60 dark:hover:border-cyan-500/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-pink-500 group-hover:text-cyan-500 transition-colors">
                        <ToolIcon name={tool.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-tabular">
                        {tool.estimatedTime}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        {tool.subCategory}
                        {tool.savesLocally ? ' · Auto-Saves' : ''}
                      </div>
                      <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 group-hover:text-pink-500 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                        {tool.shortTitle}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                        {tool.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-pink-500 dark:group-hover:text-cyan-400 transition-colors">
                    <span>Open Tool</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* TRENDING GUIDES & PREP HUB */}
      <section id="guides-hub" aria-labelledby="guides-heading" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2
              id="guides-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              Leonida Strategy &amp; Prep Guides
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Structured breakdowns paired directly with interactive browser calculators and
              checklists.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 hover:border-cyan-500/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                  <span>{guide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{guide.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                  {guide.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {guide.summary}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-cyan-500 transition-colors">
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
