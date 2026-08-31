import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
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
  title: 'Lumina — Cabinet de Psihologie',
  description: 'Psihoterapie pentru adulți, în București și online. Un spațiu sigur pentru claritate, echilibru și schimbare autentică.',
  openGraph: {
    title: 'Un loc pentru ce simți. — Lumina',
    description: 'Psihoterapie pentru adulți, în București și online.',
    type: 'website',
    locale: 'ro_RO',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Un loc pentru ce simți — Lumina Cabinet de Psihologie' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Un loc pentru ce simți. — Lumina',
    description: 'Psihoterapie pentru adulți, în București și online.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; window.scrollTo(0, 0);`,
          }}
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
