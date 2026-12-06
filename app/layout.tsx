import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Libre_Caslon_Display } from 'next/font/google';
import { ViewTransition } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { HoldProvider } from '@/components/hold/HoldProvider';
import { MobileBar } from '@/components/MobileBar';
import { business } from '@/content/facts';
import { ogImage } from '@/lib/seo';
import { IS_LIVE, SITE_URL } from '@/lib/site';
import './globals.css';

const caslon = Libre_Caslon_Display({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-caslon' });
const instrument = Instrument_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-instrument' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Women's Boutique in Leonardtown, MD | ${business.name}`,
  applicationName: business.name,
  robots: IS_LIVE ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: 'website', siteName: business.name, locale: 'en_US', images: [ogImage] },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#FAF6F0', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

// Marks the page as scripted before first paint, so tab panels and the rail never jump on hydration.
const jsFlag = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${caslon.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>
        <div id="top" />
        <a href="#main" className="skip-link">Skip to content</a>
        <HoldProvider>
          <Header />
          <ViewTransition>
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
          </ViewTransition>
          <Footer />
          <MobileBar />
        </HoldProvider>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  );
}
