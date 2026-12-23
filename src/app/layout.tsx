import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/data/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#1C120B',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'JESH INTERNATIONAL | Authentic Indian Spices, Premium Assam Teas & Agricultural Trade',
    template: '%s | JESH INTERNATIONAL',
  },
  description:
    'JESH INTERNATIONAL brings naturally sourced Indian spices, 24 varieties of premium flavoured teas, 7 varieties of Assam tea leaves, fresh agricultural produce, seasonal fruits, and cashews — From Farm to Family.',
  keywords: [
    'JESH INTERNATIONAL',
    'Indian spices wholesale',
    'Assam tea leaves',
    'premium flavoured teas Guwahati',
    'Kerala whole spices',
    'Kashmiri chilli powder',
    'Guntur chilli powder',
    'turmeric fingers',
    'Tumkur Karnataka spice supplier',
  ],
  authors: [{ name: SITE_CONFIG.proprietor }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: 'JESH INTERNATIONAL — From Farm to Family',
    description:
      'Authentic Indian spices, 24 varieties of premium flavoured teas from Guwahati, Assam, agricultural produce, seasonal fruits, and wholesale supply.',
    images: [
      {
        url: '/images/hero-spices.webp',
        width: 1600,
        height: 900,
        alt: 'JESH INTERNATIONAL — Authentic Indian Spices and Premium Assam Teas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JESH INTERNATIONAL | Indian Spices & Premium Assam Teas',
    description:
      'From Farm to Family — Spice Things Up, Naturally! Supplying authentic Indian spices, teas, and agricultural products.',
    images: ['/images/hero-spices.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.siteUrl,
  logo: `${SITE_CONFIG.siteUrl}/images/jesh-logo-full.png`,
  slogan: SITE_CONFIG.primaryTagline,
  founder: {
    '@type': 'Person',
    name: SITE_CONFIG.proprietor,
    jobTitle: 'Proprietor',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${SITE_CONFIG.address.line1} ${SITE_CONFIG.address.line2} ${SITE_CONFIG.address.line3}`,
    addressLocality: 'Tumkur',
    addressRegion: 'Karnataka',
    postalCode: '572124',
    addressCountry: 'IN',
  },
  areaServed: ['Karnataka', 'Andhra Pradesh', 'Rajasthan'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-screen bg-espresso font-sans text-ivory antialiased selection:bg-gold/30 selection:text-ivory">
        <SmoothScrollProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
