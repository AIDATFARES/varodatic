import { Red_Hat_Display, Red_Hat_Text } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/Chrome';
import LangSwitch from '@/components/LangSwitch';
import { JsonLd } from '@/components/ui';
import { site } from '@/config/site';
import { graph, organizationLd, websiteLd } from '@/lib/jsonld';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import '@/styles/varodatic.css';

const redHatText = Red_Hat_Text({ subsets: ['latin'], variable: '--font-body-face', display: 'swap' });
const redHatDisplay = Red_Hat_Display({ subsets: ['latin'], variable: '--font-head', display: 'swap', weight: ['500', '700', '800', '900'] });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Varodatic | IPTV Spain & Europe – 50K Channels, 200K VOD, 4K', template: '%s | Varodatic' },
  keywords: ['Varodatic', 'IPTV Spain', 'IPTV España', 'IPTV Europe', 'premium IPTV Europe', '4K IPTV Spain', 'IPTV subscription Spain', 'suscripción IPTV', 'lista IPTV', 'IPTV free trial', 'IPTV Firestick Spain', 'IPTV Smart TV', 'IPTV Portugal', 'IPTV France', 'IPTV Italia', 'IPTV Deutschland', 'IPTV UK', 'IPTV reseller panel'],
  description: site.description,
  applicationName: site.name,
  manifest: '/manifest.webmanifest',
  formatDetection: { telephone: false },
  openGraph: {
    siteName: site.name,
    type: 'website',
    locale: site.ogLocale,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: 'Varodatic: 50,000+ live channels and 200,000+ movies and series in 4K and Full HD for homes in Spain and across Europe' }],
  },
  twitter: { card: 'summary_large_image' },
  ...verificationMeta(),
};

/** Only emit verification tags that have a real code in config/site.js. */
function verificationMeta() {
  const { google, bing, yandex } = site.verification || {};
  if (!google && !bing && !yandex) return {};
  return {
    verification: {
      ...(google ? { google } : {}),
      ...(yandex ? { yandex } : {}),
      ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
    },
  };
}

export const viewport = {
  themeColor: site.themeColor,
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang={site.locale} className={`${redHatText.variable} ${redHatDisplay.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <div className="vd-glow" aria-hidden="true" />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <LangSwitch />
        <div id="vd-google-translate" hidden />
        <JsonLd data={graph(organizationLd(), websiteLd())} />
      </body>
    </html>
  );
}
