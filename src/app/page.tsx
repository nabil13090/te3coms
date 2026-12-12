import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import ExpertiseSection from '@/components/sections/ExpertiseSection'
import Values from '@/components/sections/Values'
import Portfolio from '@/components/sections/Portfolio'
import SeoSection from '@/components/sections/SeoSection'
import CaseStudy from '@/components/sections/CaseStudy'
import WorkflowPreview from '@/components/sections/WorkflowPreview'
import Testimonials from '@/components/sections/Testimonials'
import Faq from '@/components/sections/Faq'
import LocalSeoSection from '@/components/sections/LocalSeoSection'
import Cta from '@/components/sections/Cta'
import JsonLd from '@/components/seo/JsonLd'
import { SITE_URL, SITE_NAME } from '@/lib/site'
import { DEPARTMENTS } from '@/lib/seo-local'

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
}

export default function Home() {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Agence web à Marseille : création de sites, refontes, SEO local et plateformes digitales en PACA.',
    areaServed: DEPARTMENTS.map((d) => ({
      '@type': 'AdministrativeArea',
      name: `${d.name} (${d.code})`,
    })),
    serviceType: [
      'Création de site web',
      'Refonte de site',
      'SEO local',
      'Google Business Profile',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Marseille',
      addressRegion: 'Provence-Alpes-Côte d’Azur',
      addressCountry: 'FR',
    },
  }

  return (
    <>
      <JsonLd data={orgSchema} />
      <Navbar />
      <main>
        <Hero />
        <ExpertiseSection />
        <Values />
        <Portfolio />
        <LocalSeoSection />
        <SeoSection />
        <CaseStudy />
        <WorkflowPreview />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
