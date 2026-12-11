import type { Metadata } from 'next';
import { HomeHubClient, type FaqItem } from '@/components/HomeHubClient';

export const metadata: Metadata = {
  title: 'LeonidaHub — Free GTA 6 Tools, Trackers & Leonida Guides',
  description:
    '100% completion checklist, safe codes finder, PC requirements & FPS estimator, Leonida license plate maker, and RP generators. Instant browser tools—no login required.',
  alternates: {
    canonical: '/',
  },
};

const HOMEPAGE_FAQS: FaqItem[] = [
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeHubClient faqs={HOMEPAGE_FAQS} />
    </>
  );
}
