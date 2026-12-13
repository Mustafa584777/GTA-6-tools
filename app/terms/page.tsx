import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service governing acceptable use, locally generated content, and liability limits on GTA 6 Tools.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="text-xs text-zinc-500 font-mono-tabular">Last Updated: December 2026</p>
      </div>

      <article className="space-y-8 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 sm:p-8 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using GTA 6 Tools, you agree to comply with these Terms of Service and
            all applicable laws. If you do not agree with any part of these terms, please discontinue
            using the site.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            2. Permitted Use of Tools &amp; Exports
          </h2>
          <p>
            You may freely use our calculators, checklists, name generators, and PNG image tools for
            personal gaming, community roleplay, and content creation. You agree not to automate
            abusive scraping, attempt denial-of-service requests against our endpoints, or submit spam
            through our contact form.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            3. Browser Data Responsibility
          </h2>
          <p>
            Progress saved in checklists, trophy roadmaps, and the 15-slot save planner relies on
            your local browser storage. Clearing browser data or switching devices removes local
            records unless you export them manually using the provided JSON or PNG downloads.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            4. Limitation of Liability
          </h2>
          <p>
            GTA 6 Tools is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
            To the fullest extent permitted by law, we are not liable for hardware purchasing
            decisions, lost local browser data, or indirect damages arising from use of our
            estimates or utilities.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            5. Changes &amp; Questions
          </h2>
          <p>
            We may update these terms as new tools are added or updated. Questions about these
            terms can be submitted anytime via our{' '}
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
