import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import './globals.css';
import { SITE } from '@/content/site';
import { SiteChrome } from '@/components/SiteChrome';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { organizationLd, websiteLd } from '@/lib/jsonld';
import { Analytics } from '@vercel/analytics/next';

const inter = localFont({
  src: './inter-latin.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  title: { default: `${SITE.name} | Cybersecurity, VAPT & Web Development`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: '#0c0d14',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

/**
 * Taps on the menu button before React has hydrated would otherwise do nothing. This tiny inline script
 * remembers such a tap; Header replays it as soon as it hydrates (see Header.tsx).
 */
const EARLY_MENU_TAP =
  "document.addEventListener('click',function(e){var t=e.target,b=t&&t.closest?t.closest('[data-menu-toggle]'):null;if(b&&!window.__gnReady){window.__gnEarlyTap=true;}},true);";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={SITE.language} className={inter.variable}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: EARLY_MENU_TAP }} />
                {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <SiteChrome footer={<Footer />}>{children}</SiteChrome>
        <Analytics />
      </body>
    </html>
  );
}
