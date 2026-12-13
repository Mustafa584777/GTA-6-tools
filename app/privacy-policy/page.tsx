import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for GTA 6 Tools explaining browser-local storage, zero-account operation, and how contact form messages are handled.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-xs text-zinc-500 font-mono-tabular">Last Updated: December 2026</p>
      </div>

      <article className="space-y-8 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 sm:p-8 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            1. Browser-Local Storage Only
          </h2>
          <p>
            GTA 6 Tools does not require user registration or accounts. Preferences and tracker data
            — including your Light/Dark theme selection, 100% completion checklist, safe codes,
            trophy roadmap, collectibles, money goals, saved crew names, and 15 save-slot notes —
            are stored strictly in your browser&apos;s <code>localStorage</code>. This data never
            leaves your device and can be cleared anytime via your browser settings or each
            tool&apos;s reset button.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            2. Local Canvas &amp; File Processing
          </h2>
          <p>
            Image tools such as the Leonida License Plate Maker, Thumbnail Banner Maker, Completion
            Card Exporter, and Meme Generator (including any image you select from your device) run
            entirely client-side using HTML5 Canvas. Uploaded images are not uploaded to or stored
            on our servers.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            3. Contact Form Submissions
          </h2>
          <p>
            When you voluntarily submit a message through our{' '}
            <Link href="/contact" className="text-pink-500 hover:underline">
              Contact page
            </Link>
            , we collect your name, email address, topic, and message content solely to review and
            respond to your inquiry. We never sell, rent, or trade contact submissions with third
            parties.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            4. Edge Hosting &amp; Operational Logs
          </h2>
          <p>
            Our web pages are served over Cloudflare&apos;s global edge network, which may process
            standard transient network metadata (such as IP-based security filtering and request
            routing) to protect against abuse and maintain site reliability.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            5. Contact for Privacy Questions
          </h2>
          <p>
            To ask questions about this Privacy Policy or request removal of a prior contact
            message, please reach out through our{' '}
            <Link href="/contact" className="text-cyan-500 hover:underline">
              Contact form
            </Link>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
