import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { ContactFormClient } from '@/components/ContactFormClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Send feedback, bug reports, tool suggestions, or legal inquiries to the GTA 6 Tools team via our secure contact form.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-8">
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
            <span>Direct Message Routing · No Public Email Exposure</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Contact GTA 6 Tools
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Found a calculation bug, want to suggest a new utility, or need to reach us regarding
            privacy or takedown notices? Send a message below and we will reply to your submitted
            email address.
          </p>
        </div>
      </div>

      <ContactFormClient />
    </main>
  );
}
