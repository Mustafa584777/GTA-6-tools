import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Unofficial fan disclaimer and calculation notice for GTA 6 Tools. Not affiliated with Rockstar Games or Take-Two Interactive.',
  alternates: {
    canonical: '/disclaimer',
  },
};

export default function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-8">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to GTA 6 Tools</span>
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Disclaimer
        </h1>
        <p className="text-xs text-zinc-500 font-mono-tabular">Last Updated: December 2026</p>
      </div>

      <article className="space-y-8 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 sm:p-8 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            1. Unofficial Fan-Made Website
          </h2>
          <p>
            <strong>GTA 6 Tools</strong> is an independent, unofficial fan-made utility platform. It
            is <strong>not affiliated with, endorsed by, sponsored by, or officially connected to</strong>{' '}
            Rockstar Games, Take-Two Interactive Software, Inc., or any of their subsidiaries or
            partners.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            2. Trademarks &amp; Intellectual Property
          </h2>
          <p>
            All game titles, district names, vehicle references, trademarks, and registered
            trademarks (including Grand Theft Auto, GTA, Vice City, Leonida, PlayStation, Xbox,
            GeForce, and Radeon) remain the property of their respective owners and are referenced
            strictly for informational and fan-utility purposes.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            3. Estimates &amp; Informational Accuracy
          </h2>
          <p>
            Calculators and planners—including the PC Requirements Checker, FPS Estimator, Download
            &amp; Storage Calculator, Sensitivity Converter, Money Goal Planner, Vehicle
            Comparison, and Safe Codes directory—provide community-modeled estimates and planning
            references. Actual game specifications, hardware frame rates, file sizes, and in-game
            values may differ upon official patches or platform updates.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            4. No Warranty &amp; Takedown Requests
          </h2>
          <p>
            All tools are provided &ldquo;as is&rdquo; without warranties of any kind. If you are a
            rights holder with a concern or takedown notice, please message us directly through our{' '}
            <Link href="/contact" className="text-pink-500 hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
