import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About GTA 6 Tools',
  description:
    'Learn about GTA 6 Tools — an independent, privacy-first suite of 20 free browser utilities, completion checklists, PC estimators, and roleplay generators.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-10">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to GTA 6 Tools</span>
        </Link>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>100% Free · Browser-Local · No Accounts Required</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
            About GTA 6 Tools
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            GTA 6 Tools is an independent, fan-built utility hub designed to give players fast,
            clutter-free calculators, completion trackers, hardware estimators, and creative
            generators that run directly in any modern web browser.
          </p>
        </div>
      </div>

      <section className="space-y-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
          Why We Built These Utilities
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Most gaming utility sites lock simple checklists behind mandatory sign-ups, bloated
          scripts, or intrusive popups. Every tool on GTA 6 Tools loads instantaneously at the edge,
          respects your privacy, and saves your checklist, trophy, safe-code, and save-slot
          progress directly in your browser&apos;s local storage.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-lg font-bold font-mono-tabular text-pink-500">20 Tools</div>
            <div className="text-xs text-zinc-500 mt-1">
              Completion trackers, PC calculators, RP generators &amp; Canvas exporters
            </div>
          </div>
          <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-lg font-bold font-mono-tabular text-cyan-500">Zero Logins</div>
            <div className="text-xs text-zinc-500 mt-1">
              Progress stays private inside localStorage on your own device
            </div>
          </div>
          <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-lg font-bold font-mono-tabular text-emerald-500">PNG Exports</div>
            <div className="text-xs text-zinc-500 mt-1">
              License plates, completion cards, thumbnails &amp; memes render locally
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
          Independent Fan Project
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          GTA 6 Tools is not affiliated with, endorsed by, or connected to Rockstar Games or
          Take-Two Interactive. Hardware benchmarks, download estimates, and planning metrics are
          intended as helpful community preparation utilities.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/#tools-hub"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
          >
            <span>Explore All 20 Tools</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700"
          >
            <span>Contact Support</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
