import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-[#27272A] bg-zinc-100/60 dark:bg-[#09090B] mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2 space-y-3">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-display inline-block"
            >
              GTA 6{' '}
              <span className="bg-gradient-to-r from-pink-500 to-cyan-500 bg-clip-text text-transparent">
                Tools
              </span>
            </Link>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
              Fast, browser-native GTA 6 utilities, completion checklists, PC hardware calculators,
              and Vice City creative tools. All progress saves locally on your device.
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-relaxed max-w-lg">
              Unofficial Fan Disclaimer: GTA 6 Tools is an independent, unofficial fan-made utility
              site and is not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two
              Interactive.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Trackers &amp; Codes
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  href="/tools/100-percent-completion-tracker"
                  className="hover:text-pink-500 transition-colors"
                >
                  100% Completion Tracker
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/safe-codes-finder"
                  className="hover:text-pink-500 transition-colors"
                >
                  Safe Codes Finder
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/trophy-platinum-roadmap"
                  className="hover:text-pink-500 transition-colors"
                >
                  Trophy &amp; Platinum Roadmap
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/collectibles-checklist"
                  className="hover:text-pink-500 transition-colors"
                >
                  Collectibles Checklist
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/save-slot-manager"
                  className="hover:text-pink-500 transition-colors"
                >
                  Save Slot Manager
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Calculators &amp; Makers
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  href="/tools/pc-requirements-checker"
                  className="hover:text-cyan-500 transition-colors"
                >
                  PC Requirements Checker
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/fps-estimator"
                  className="hover:text-cyan-500 transition-colors"
                >
                  FPS Estimator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/download-storage-calculator"
                  className="hover:text-cyan-500 transition-colors"
                >
                  Download &amp; Storage Calc
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/license-plate-generator"
                  className="hover:text-cyan-500 transition-colors"
                >
                  Leonida License Plate Maker
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/money-goal-planner"
                  className="hover:text-cyan-500 transition-colors"
                >
                  Money Goal Planner
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Site &amp; Legal
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-pink-500 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-pink-500 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-pink-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-pink-500 transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-pink-500 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-[#27272A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} GTA 6 Tools. Independent Fan Utility Hub.</p>
          <p>Runs locally in your browser with zero sign-up required.</p>
        </div>
      </div>
    </footer>
  );
}
