import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-[#27272A] bg-zinc-100/60 dark:bg-[#09090B] mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-3">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-display inline-block"
            >
              Leonida
              <span className="bg-gradient-to-r from-pink-500 to-cyan-500 bg-clip-text text-transparent">
                Hub
              </span>
            </Link>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
              Fast, browser-native GTA 6 preparation utilities, completion checklists, PC hardware
              calculators, and Vice City creative tools. All progress saves locally on your device.
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-relaxed max-w-lg">
              Unofficial Fan Disclaimer: LeonidaHub is an independent, unofficial fan-made utility
              site and is not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two
              Interactive.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Popular Tools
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
                  href="/tools/pc-requirements-checker"
                  className="hover:text-pink-500 transition-colors"
                >
                  PC Requirements Checker
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/fps-estimator"
                  className="hover:text-pink-500 transition-colors"
                >
                  FPS Estimator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/license-plate-generator"
                  className="hover:text-pink-500 transition-colors"
                >
                  Leonida License Plate Maker
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Strategy Guides
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  href="/guides/gta-6-safe-codes-list"
                  className="hover:text-cyan-500 transition-colors"
                >
                  Safe Codes Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/gta-6-pc-requirements-and-upgrade-guide"
                  className="hover:text-cyan-500 transition-colors"
                >
                  PC Requirements &amp; Upgrades
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/how-to-make-money-fast-in-gta-6"
                  className="hover:text-cyan-500 transition-colors"
                >
                  How to Make Money Fast
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/gta-6-100-percent-completion-guide"
                  className="hover:text-cyan-500 transition-colors"
                >
                  100% Completion Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/gta-6-download-size-and-storage-prep"
                  className="hover:text-cyan-500 transition-colors"
                >
                  Download &amp; SSD Prep
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-[#27272A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} LeonidaHub. Independent Fan Utility Hub.</p>
          <p>
            Affiliate Disclosure: Gear links may earn a commission at no extra cost to you as an
            Amazon Associate.
          </p>
        </div>
      </div>
    </footer>
  );
}
