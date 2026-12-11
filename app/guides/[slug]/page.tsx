import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Wrench } from 'lucide-react';
import { GUIDES_DATA, getGuideBySlug } from '@/lib/guides-data';

export const dynamicParams = true;
export const revalidate = 86400;

export function generateStaticParams() {
  return GUIDES_DATA.slice(0, 24).map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const siteUrl = process.env.APP_URL || 'https://leonidahub.com';
  return {
    title: guide.seoTitle,
    description: guide.seoDescription,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      type: 'article',
      url: `${siteUrl}/guides/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const otherGuides = GUIDES_DATA.filter((g) => g.slug !== guide.slug).slice(0, 3);
  const siteUrl = process.env.APP_URL || 'https://leonidahub.com';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.seoDescription,
    url: `${siteUrl}/guides/${guide.slug}`,
    author: {
      '@type': 'Organization',
      name: 'LeonidaHub Editorial',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LeonidaHub',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12">
        <div className="space-y-4">
          <Link
            href="/#guides-hub"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Strategy Guides</span>
          </Link>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <BookOpen className="w-4 h-4 text-cyan-500" />
              <span>{guide.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{guide.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {guide.updatedAt}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
              {guide.title}
            </h1>
            <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              {guide.summary}
            </p>
          </div>
        </div>

        {/* Embedded Interactive Tool CTA */}
        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-pink-500">
              <Wrench className="w-3.5 h-3.5" />
              <span>Interactive Companion Tool</span>
            </div>
            <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
              {guide.relatedToolLabel}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{guide.relatedToolBlurb}</p>
          </div>
          <Link
            href={`/tools/${guide.relatedToolSlug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500 whitespace-nowrap shrink-0"
          >
            <span>Launch Tool</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Table of Contents + Article Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 lg:sticky lg:top-24 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Table of Contents
            </h2>
            <nav aria-label="Table of contents" className="space-y-2">
              {guide.sections.map((sec, idx) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block text-sm text-zinc-700 dark:text-zinc-300 hover:text-cyan-500 transition-colors"
                >
                  {String(idx + 1).padStart(2, '0')}. {sec.heading}
                </a>
              ))}
            </nav>
          </aside>

          <article className="lg:col-span-8 space-y-10">
            {guide.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="space-y-4 scroll-mt-24">
                <h2 className="text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
                    {sec.bullets.map((b) => (
                      <li key={b} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B]">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-zinc-200 dark:border-[#27272A] bg-zinc-50 dark:bg-zinc-900/60">
                          {sec.table.headers.map((h) => (
                            <th
                              key={h}
                              className="px-4 py-3 text-xs font-semibold text-zinc-700 dark:text-zinc-300 whitespace-nowrap"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-4 py-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-mono-tabular"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </article>
        </div>

        {/* More Guides */}
        <section className="space-y-4 pt-6 border-t border-zinc-200 dark:border-[#27272A]">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            More Leonida Strategy Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherGuides.map((og) => (
              <Link
                key={og.slug}
                href={`/guides/${og.slug}`}
                className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 hover:border-cyan-500/60 transition-colors space-y-2"
              >
                <div className="text-xs text-zinc-500">{og.category} · {og.readTime}</div>
                <div className="text-sm font-semibold text-zinc-950 dark:text-white">{og.title}</div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
