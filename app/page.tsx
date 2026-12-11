import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { HomeSearchCatalogClient } from '@/components/HomeSearchCatalogClient';
import { RECOMMENDED_GEAR } from '@/lib/gear-data';
import heroSkylineImg from '@/src/assets/images/hero_leonida_skyline_1796972811891.jpg';

export const metadata: Metadata = {
  title: 'LeonidaHub — Free GTA 6 Tools, Trackers & Leonida Guides',
  description:
    '100% completion checklist, safe codes finder, PC requirements & FPS estimator, Leonida license plate maker, and RP generators. Instant browser tools—no login required.',
  alternates: {
    canonical: '/',
  },
};

const HOMEPAGE_FAQS = [
  {
    question: 'Do I need an account to save my 100% completion or safe codes progress?',
    answer:
      'No. All checklists, trophy trackers, money goals, and save slot notes automatically persist in your browser localStorage so your progress stays private on your device with zero login required.',
  },
  {
    question: 'Is LeonidaHub affiliated with Rockstar Games or Take-Two Interactive?',
    answer:
      'No. LeonidaHub is an independent, unofficial fan-made utility and strategy hub created for players preparing for GTA 6 across PS5, Xbox Series X|S, and PC.',
  },
  {
    question: 'How accurate are the GTA 6 PC Requirements Checker and FPS Estimator?',
    answer:
      'Both tools model projected modern RAGE-engine VRAM, CPU thread, and PCIe NVMe streaming demands based on current-generation console targets and PC upscaling benchmarks (DLSS, FSR, and Frame Generation).',
  },
  {
    question: 'Can I download custom Leonida license plates, thumbnails, and completion cards?',
    answer:
      'Yes. Our 100% Completion Tracker, Leonida License Plate Maker, Thumbnail Banner Maker, and Meme Generator render directly onto HTML5 Canvas in your browser and export crisp PNG files locally.',
  },
  {
    question: 'Why does the Download Calculator reserve extra SSD space beyond the download size?',
    answer:
      'Digital storefronts download compressed or encrypted pre-load packages first, then decrypt and unpack files simultaneously on your drive—requiring temporary free headroom on your NVMe SSD.',
  },
];

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOMEPAGE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const heroHeader = (
    <>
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
          Leonida license plate maker, and RP generators. Instant browser tools—no login required.
        </p>
      </div>
    </>
  );

  const heroMeta = (
    <>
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
    </>
  );

  const heroVisual = (
    <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-zinc-200 dark:border-[#27272A] bg-zinc-900">
      <Image
        src={heroSkylineImg}
        alt="Twilight coastal skyline inspired by Vice City and Leonida ocean boulevard"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 42vw"
        className="object-cover"
        referrerPolicy="no-referrer"
      />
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
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 space-y-20">
        <HomeSearchCatalogClient
          heroHeader={heroHeader}
          heroMeta={heroMeta}
          heroVisual={heroVisual}
        />

        {/* RECOMMENDED GAMING GEAR (SERVER RENDERED) */}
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
                Hardware upgrades tailored for high-bandwidth open-world streaming, fast SSD loads,
                and 1440p gameplay.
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

        {/* FAQ SECTION (SERVER RENDERED WITH FULL TEXT IN INITIAL HTML) */}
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
            {HOMEPAGE_FAQS.map((faq, idx) => (
              <details key={faq.question} open={idx === 0} className="group">
                <summary className="list-none cursor-pointer w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 hover:text-pink-500 dark:hover:text-cyan-400 transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 text-zinc-500 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-5 pb-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
