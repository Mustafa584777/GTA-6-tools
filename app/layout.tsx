import type { Metadata, Viewport } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const SITE_URL = process.env.APP_URL || 'https://leonidahub.com';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090B' },
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'LeonidaHub — Free GTA 6 Tools, Trackers & Leonida Guides',
    template: '%s | LeonidaHub',
  },
  description:
    '100% completion checklist, safe codes finder, PC requirements & FPS estimator, Leonida license plate maker, and RP generators. Instant browser tools—no login required.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'LeonidaHub — Free GTA 6 Tools, Trackers & Leonida Guides',
    description:
      '20 free browser tools for GTA 6 prep: 100% completion tracker, safe codes, FPS estimator, Leonida license plate maker, and strategy guides.',
    type: 'website',
    siteName: 'LeonidaHub',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LeonidaHub — Free GTA 6 Tools, Trackers & Leonida Guides',
    description:
      '20 free browser tools for GTA 6 prep: completion checklists, safe codes, PC benchmarks, and RP generators.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('leonida-theme');var r=document.documentElement;if(t==='light'){r.classList.remove('dark');}else{r.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 antialiased selection:bg-pink-500/20 selection:text-pink-500 flex flex-col"
      >
        <ThemeProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
