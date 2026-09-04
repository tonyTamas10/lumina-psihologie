import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { siteConfig } from '@/content/site-content';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: 'Lumina — Cabinet de Psihologie',
  description: 'Psihoterapie pentru adulți, în cabinet și online. Un spațiu sigur pentru claritate, echilibru și schimbare autentică.',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Un loc pentru ce simți. — Lumina',
    description: 'Psihoterapie pentru adulți, în cabinet și online.',
    type: 'website',
    locale: 'ro_RO',
    url: '/',
    siteName: siteConfig.name,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Un loc pentru ce simți — Lumina Cabinet de Psihologie' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Un loc pentru ce simți. — Lumina',
    description: 'Psihoterapie pentru adulți, în cabinet și online.',
    images: ['/og.png'],
  },
};

// Datele structurate ajută cabinetul să apară corect în căutările locale, cu
// adresă, telefon și servicii. Se alimentează din aceeași sursă ca pagina.
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Psychologist',
  name: `${siteConfig.name} — Cabinet de Psihologie`,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phoneHref,
  image: `${siteConfig.url}/og.png`,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address[0],
    addressLocality: 'București',
    addressCountry: 'RO',
  },
  areaServed: [
    { '@type': 'City', name: 'București' },
    { '@type': 'Country', name: 'România' },
  ],
  availableLanguage: 'ro',
  founder: { '@type': 'Person', name: siteConfig.practitioner, jobTitle: siteConfig.role },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <head>
        <meta name="theme-color" content="#173c35" />
        <script
          dangerouslySetInnerHTML={{
            // O adresă primită de la altcineva deschide secțiunea ei; o reîncărcare
            // repornește pagina de sus. Hash-ul este șters înainte ca parserul să
            // ajungă la secțiune, altfel browserul sare acolo singur, înaintea
            // oricărui cod al nostru.
            __html: `if('scrollRestoration' in history)history.scrollRestoration='manual';var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'&&location.hash)history.replaceState(null,'',location.pathname+location.search);if(!location.hash)window.scrollTo(0,0);`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
