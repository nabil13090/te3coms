import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import MarketplaceClient from '@/components/marketplace/MarketplaceClient'
import { MARKETPLACE_PROJECTS } from '@/lib/marketplace-data'

export const metadata: Metadata = {
  title: 'Réalisations web : sites vitrines, refontes & plateformes',
  description:
    'Explorez nos sites web réalisés : sites vitrines haut de gamme, refontes corporate, catalogues B2B, réservation en ligne et plateformes SaaS.',
  alternates: { canonical: `${SITE_URL}/realisations` },
  openGraph: { url: `${SITE_URL}/realisations`, type: 'website', locale: 'fr_FR', siteName: 'TE3COMS' },
}

export default function RealisationsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#F8FAFC] min-h-screen">
        <PageHero
          index="01"
          eyebrow="Selected Works · Portfolio"
          title="Nos sites web & plateformes réalisés."
          description={`${MARKETPLACE_PROJECTS.length} réalisations documentées : études de cas complètes, objectifs de conversion, architecture SEO, pages livrées et stack technique (Next.js, React, WordPress, Node.js).`}
        />
        <MarketplaceClient />
      </main>
      <Footer />
    </>
  )
}
