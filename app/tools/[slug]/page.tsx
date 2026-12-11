import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { TOOLS_DATA, getToolBySlug } from '@/lib/tools-data';
import { getGuideBySlug } from '@/lib/guides-data';
import { ToolRenderer } from '@/components/tools/ToolRenderer';
import { ToolIcon } from '@/components/ToolIcon';

export const dynamicParams = true;
export const revalidate = 86400;

export function generateStaticParams() {
  return TOOLS_DATA.slice(0, 20).map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const siteUrl = process.env.APP_URL || 'https://leonidahub.com';
  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
      type: 'website',
      url: `${siteUrl}/tools/${tool.slug}`,
    },
  };
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const relatedGuide = tool.relatedGuideSlug ? getGuideBySlug(tool.relatedGuideSlug) : undefined;
  const relatedTools = TOOLS_DATA.filter(
    (t) => t.tabCategory === tool.tabCategory && t.slug !== tool.slug
  ).slice(0, 3);

  const siteUrl = process.env.APP_URL || 'https://leonidahub.com';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.title,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web Browser',
    url: `${siteUrl}/tools/${tool.slug}`,
    description: tool.seoDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12">
        {/* Breadcrumb & Header */}
        <div className="space-y-4">
          <Link
            href="/#tools-hub"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All 20 Tools</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <ToolIcon name={tool.iconName} className="w-4 h-4 text-pink-500" />
                <span>{tool.subCategory}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{tool.estimatedTime}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
                {tool.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {tool.description}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
              <span>{tool.savesLocally ? 'Auto-Saves Locally in Browser' : 'Instant Local Calculation'}</span>
            </div>
          </div>
        </div>

        {/* Interactive Tool Workspace */}
        <section aria-label={tool.title}>
          <ToolRenderer slug={tool.slug} />
        </section>

        {/* Related Strategy Guide CTA */}
        {relatedGuide && (
          <section className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-500">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Companion Strategy Guide · {relatedGuide.readTime}</span>
              </div>
              <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                {relatedGuide.title}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{relatedGuide.summary}</p>
            </div>
            <Link
              href={`/guides/${relatedGuide.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500 whitespace-nowrap shrink-0"
            >
              <span>Read Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        )}

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
              More {tool.tabCategory} Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedTools.map((rt) => (
                <Link
                  key={rt.slug}
                  href={`/tools/${rt.slug}`}
                  className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 hover:border-pink-500/60 transition-colors space-y-2"
                >
                  <div className="text-sm font-semibold text-zinc-950 dark:text-white">
                    {rt.shortTitle}
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {rt.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
