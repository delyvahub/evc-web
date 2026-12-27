import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { OfferBar } from '@/components/site/OfferBar';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { DisplaySettings } from '@/components/site/DisplaySettings';
import { SITE_META } from '@/data/site';
import { THEME_SCRIPT } from '@/lib/theme';
import '@/styles/globals.css';
import '@/styles/offer.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.url),
  icons: { icon: SITE_META.favicon, apple: SITE_META.appleTouchIcon }
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <MotionProvider>
          <OfferBar />
          {children}
        </MotionProvider>
        <DisplaySettings />
      </body>
    </html>
  );
}
