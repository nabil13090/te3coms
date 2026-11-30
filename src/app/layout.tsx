import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Outfit, JetBrains_Mono } from 'next/font/google'
import CookieBanner from '@/components/ui/CookieBanner'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const display = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'TE3COMS — Agence web & SEO local PACA | Marseille',
    template: '%s | TE3COMS',
  },
  description:
    'Agence web TE3COMS : création de sites, refontes et SEO local en Bouches-du-Rhône, Var, Vaucluse, Alpes-de-Haute-Provence et Hautes-Alpes.',
  keywords: [
    'TE3COMS',
    'agence web Marseille',
    'création site internet PACA',
    'SEO local Bouches-du-Rhône',
    'agence web Var',
    'création site Avignon',
    'SEO Gap',
    'refonte site web',
  ],
  openGraph: {
    title: 'TE3COMS — Agence web & SEO local PACA',
    description: 'Sites sur mesure, refontes et référencement local sur 5 départements.',
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: 'TE3COMS',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${sans.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-[#F8FAFC] text-slate-900 selection:bg-[#0055FF] selection:text-white">
        {children}
        <CookieBanner />
      </body>
    </html>
  )
}
