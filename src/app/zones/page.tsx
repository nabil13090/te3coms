import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import JsonLd from '@/components/seo/JsonLd'
import { DEPARTMENTS } from '@/lib/seo-local'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Zones d’intervention : agence web SEO local en PACA',
  description:
    'Agence web TE3COMS : création de site et SEO local dans les Bouches-du-Rhône (13), Var (83), Vaucluse (84), Alpes-de-Haute-Provence (04) et Hautes-Alpes (05).',
  alternates: { canonical: `${SITE_URL}/zones` },
}

export default function ZonesPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Zones d’intervention TE3COMS — SEO local PACA',
    url: `${SITE_URL}/zones`,
    about: DEPARTMENTS.map((d) => ({
      '@type': 'AdministrativeArea',
      name: `${d.name} (${d.code})`,
    })),
  }

  return (
    <>
      <JsonLd data={schema} />
      <Navbar />
      <main>
        <PageHero
          index="SEO"
          eyebrow="Zones d’intervention"
          title="Référencement local sur 5 départements PACA."
          description="Bouches-du-Rhône, Var, Vaucluse, Alpes-de-Haute-Provence et Hautes-Alpes : création de sites, refontes et SEO local pour apparaître sur Google et Google Maps dans votre ville."
        />

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {DEPARTMENTS.map((dept) => (
              <Link
                key={dept.slug}
                href={`/zones/${dept.slug}`}
                className="group rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-[#0055FF] font-mono text-sm font-bold flex items-center justify-center">
                    {dept.code}
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900 group-hover:text-[#0055FF] transition-colors">
                      {dept.name}
                    </h2>
                    <p className="text-xs text-slate-500">{dept.region}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
                  {dept.intro}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {dept.cities.slice(0, 4).map((c) => (
                    <span key={c.slug} className="tag">
                      {c.name}
                    </span>
                  ))}
                  {dept.cities.length > 4 && (
                    <span className="tag">+{dept.cities.length - 4}</span>
                  )}
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0055FF]">
                  Voir le département
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section-padding bg-white border-b border-slate-200">
          <div className="container-wide max-w-3xl text-center">
            <MapPin className="mx-auto mb-4 text-[#0055FF]" size={28} />
            <h2 className="heading-lg mb-4">Une stratégie par ville, pas du contenu générique</h2>
            <p className="body-lg mb-8">
              Chaque page département et ville est conçue pour le SEO local : intentions de recherche,
              preuves, maillage interne et appels à l’action. Consultez aussi notre{' '}
              <Link href="/blog" className="text-[#0055FF] font-semibold hover:underline">
                blog
              </Link>{' '}
              et la{' '}
              <Link href="/faq" className="text-[#0055FF] font-semibold hover:underline">
                FAQ
              </Link>
              .
            </p>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  )
}
