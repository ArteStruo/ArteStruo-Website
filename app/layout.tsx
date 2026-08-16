import type { Metadata } from 'next';
import { Sora, Fraunces, Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/theme-provider';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500'],
  style: ['italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const SITE_URL = 'https://artestruo.com'; // TODO: replace with your real production domain

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'ArteStruo — Digital Craftsmen',
  description:
    'ArteStruo builds premium digital experiences — websites, platforms, and systems, crafted with care.',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  themeColor: '#0A1020',
  openGraph: {
    type: 'website',
    siteName: 'ArteStruo',
    title: 'ArteStruo — Digital Craftsmen',
    description: 'Websites, platforms & systems — crafted end to end.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ArteStruo — Digital Craftsmen',
    description: 'Websites, platforms & systems — crafted end to end.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sora.variable} ${fraunces.variable} ${inter.variable} ${spaceGrotesk.variable} font-body`}
      >
        {/* Blocking, pre-hydration theme resolve — sets data-theme on <html>
            before first paint so there's no flash of the wrong theme. Safe
            to keep tiny and inline since it must run before anything renders. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('artestruo-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}