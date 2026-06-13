import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';
import PageTransition from '@/components/PageTransition';
import Analytics from '@/components/Analytics';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' });

export const metadata: Metadata = {
  metadataBase: new URL('https://revoltech.fr'),
  title: {
    default: 'Revoltech | Transformation digitale, IA & innovation',
    template: '%s | Revoltech'
  },
  description: 'Revoltech accompagne les entreprises dans leur transformation digitale, l’IA, le cloud et la cybersécurité grâce à des solutions technologiques sur mesure.',
  keywords: ['Revoltech', 'transformation digitale', 'IA', 'cloud', 'cybersécurité', 'solutions technologiques', 'innovation'],
  applicationName: 'Revoltech',
  category: 'technology',
  alternates: {
    canonical: 'https://revoltech.fr'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  openGraph: {
    title: 'Revoltech | Transformation digitale, IA & innovation',
    description: 'Des solutions technologiques sur mesure pour accélérer vos projets et moderniser votre activité.',
    url: 'https://revoltech.fr',
    siteName: 'Revoltech',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: 'Revoltech' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Revoltech',
    description: 'Transformation digitale, IA et solutions technologiques sur mesure.',
    images: ['/og-image.svg']
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
        <ThemeProvider>
          <Analytics />
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}