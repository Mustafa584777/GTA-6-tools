import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center space-y-6">
      <div className="text-sm font-mono-tabular text-pink-500 font-semibold">404</div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
        Page Not Found in Leonida
      </h1>
      <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
        The tool or guide you requested does not exist or moved. Return to the main hub to browse all
        20 utilities.
      </p>
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to LeonidaHub</span>
        </Link>
      </div>
    </main>
  );
}
