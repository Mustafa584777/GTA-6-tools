'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  Search,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  X,
  BookOpen,
} from 'lucide-react';
import { TOOLS_DATA, TOOL_TABS, type ToolTabCategory } from '@/lib/tools-data';
import { GUIDES_DATA } from '@/lib/guides-data';
import { RECOMMENDED_GEAR } from '@/lib/gear-data';
import { ToolIcon } from '@/components/ToolIcon';
import heroSkylineImg from '@/src/assets/images/hero_leonida_skyline_1796972811891.jpg';

export interface FaqItem {
  question: string;
  answer: string;
}

interface HomeHubClientProps {
  faqs: FaqItem[];
}

export function HomeHubClient({ faqs }: HomeHubClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'All Tools' | ToolTabCategory>('All Tools');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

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
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 space-y-20">
      {/* HERO SECTION */}
      <section aria-labelledby="hero-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>100% Free · No Sign-Up · Runs Locally in Browser</span>
          </div>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.08] text-balance"
            >
              Free GTA 6 Tools, Trackers &amp; Leonida Guides
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              100% completion checklist, safe codes finder, PC requirements &amp; FPS estimator,
              Leonida license plate maker, and RP generators. Instant browser tools—no login
              required.
            </p>
          </div>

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

          {/* Primary CTA + Secondary Link */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#tools-hub"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500 hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
            >
              <span>Browse All 20 Tools</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#guides-hub"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border border-zinc-300 dark:border-[#27272A] bg-white dark:bg-[#18181B] text-zinc-800 dark:text-zinc-200 hover:border-cyan-500/60 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read Prep Guides</span>
            </a>
          </div>

          {/* Quick Stats & Unofficial Note */}
          <div className="space-y-2 pt-1">
            <p className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 font-mono-tabular">
              20 Free Browser Tools <span aria-hidden="true">·</span> PS5, Xbox &amp; PC Prep{' '}
              <span aria-hidden="true">·</span> Auto-Saves Progress Locally
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-500">
              Independent, unofficial fan-made utility site — not affiliated with Rockstar Games or
              Take-Two Interactive.
            </p>
          </div>
        </div>

        {/* Hero Visual Anchor */}
        <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-zinc-200 dark:border-[#27272A] bg-zinc-900">
          {!heroImgFailed ? (
            <Image
              src={heroSkylineImg}
              alt="Twilight coastal skyline inspired by Vice City and Leonida ocean boulevard"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/30 via-zinc-900 to-cyan-500/30" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-3">
            <div className="text-xs font-medium text-cyan-300">Quick Launch Utilities</div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/tools/100-percent-completion-tracker"
                className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/15 text-xs font-medium text-white hover:border-pink-400/70 transition-colors"
              >
                <span className="truncate">100% Tracker</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-pink-400" />
              </Link>
              <Link
                href="/tools/license-plate-generator"
                className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/15 text-xs font-medium text-white hover:border-cyan-400/70 transition-colors"
              >
                <span className="truncate">Plate Maker</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
              </Link>
              <Link
                href="/tools/pc-requirements-checker"
                className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/15 text-xs font-medium text-white hover:border-pink-400/70 transition-colors"
              >
                <span className="truncate">PC Checker</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-pink-400" />
              </Link>
              <Link
                href="/tools/safe-codes-finder"
                className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/15 text-xs font-medium text-white hover:border-cyan-400/70 transition-colors"
              >
                <span className="truncate">Safe Codes</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
              </Link>
            </div>
          </div>
        </div>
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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, delay: Math.min(index * 0.02, 0.2) }}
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

      {/* RECOMMENDED GAMING GEAR */}
      <section id="gear-hub" aria-labelledby="gear-heading" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2
              id="gear-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              Recommended Gaming Gear
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Hardware upgrades tailored for high-bandwidth open-world streaming, fast SSD loads, and
              1440p gameplay.
            </p>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm">
            Amazon Associate Disclosure: As an Amazon Associate, LeonidaHub earns from qualifying
            purchases at no extra cost to you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RECOMMENDED_GEAR.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden"
            >
              <div>
                <div className="relative aspect-[4/3] w-full bg-zinc-900 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{item.category}</span>
                    <span className="font-mono-tabular font-medium text-zinc-800 dark:text-zinc-200">
                      {item.priceRange}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-pink-600 dark:text-pink-400">
                    {item.specHighlight}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <a
                  href={item.affiliateUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-zinc-900 dark:bg-zinc-800 hover:bg-gradient-to-r hover:from-pink-500 hover:to-cyan-500 transition-colors"
                >
                  <span>Check Price on Amazon</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section aria-labelledby="faq-heading" className="space-y-6 max-w-4xl">
        <div className="space-y-1.5">
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Quick answers about browser-local saving, hardware estimates, and tool availability.
          </p>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-[#27272A] rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B]">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 hover:text-pink-500 dark:hover:text-cyan-400 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-zinc-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
