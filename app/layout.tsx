import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = 'https://varietic.example'; // replace with the real production domain

const TITLE = 'Varietic Solutions | Apps, software and AI for growing businesses';
const DESCRIPTION =
  'Varietic Solutions designs and builds websites, mobile apps and custom software, and delivers AI integration and business automation for companies of every kind. One team from first sketch to launch and beyond.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/brand/varietic-mark.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Varietic Solutions',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
  other: {
    'page-type': 'software',
    'site-kind': 'software',
  },
};

export const viewport: Viewport = {
  themeColor: '#f5f2ee',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="software" data-radius="soft" data-buttons="pill" suppressHydrationWarning>
      <head>
        {/* The hero enters once on load; without JS it simply shows */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400..600&family=Funnel+Sans:wght@400..600&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
