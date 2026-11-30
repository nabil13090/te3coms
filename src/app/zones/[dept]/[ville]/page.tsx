import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, MapPin } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import JsonLd from '@/components/seo/JsonLd'
import { allCityPaths, getCity } from '@/lib/seo-local'
import { SITE_URL } from '@/lib/site'
import { SERVICES } from '@/lib/data'

type Props = { params: { dept: string; ville: string } }

export function generateStaticParams() {
  return allCityPaths()
}

export function generateMetadata({ params }: Props): Metadata {
  const data = getCity(params.dept, params.ville)
  if (!data) return {}
  const { dept, city } = data
  const title = `Agence web ${city.name} (${dept.code}) — Site internet & SEO local | TE3COMS`
  const description = `Création de site internet et référencement SEO local à ${city.name} (${dept.name}). ${city.pitch}`
  return {
    title,
    description,
    keywords: city.keywords,
    alternates: { canonical: `${SITE_URL}/zones/${dept.slug}/${city.slug}` },
    openGraph: { title, description, type: 'website' },
  }
}

export default function CityPage({ params }: Props) {
  const data = getCity(params.dept, params.ville)
  if (!data) notFound()
  const { dept, city } = data
  const otherCities = dept.cities.filter((c) => c.slug !== city.slug)

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: `TE3COMS — Agence web ${city.name}`,
      url: `${SITE_URL}/zones/${dept.slug}/${city.slug}`,
      areaServed: {
        '@type': 'City',
        name: city.name,
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: dept.name,
        },
      },
      serviceType: SERVICES.slice(0, 4).map((s) => s.title),
      description: `Création de site internet, refonte et SEO local à ${city.name} (${dept.code}).`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Zones', item: `${SITE_URL}/zones` },
        {
          '@type': 'ListItem',
          position: 3,
          name: dept.name,
          item: `${SITE_URL}/zones/${dept.slug}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: city.name,
          item: `${SITE_URL}/zones/${dept.slug}/${city.slug}`,
        },
      ],
    },
  ]

  return (
    <>
      <JsonLd data={schema} />
      <Navbar />
      <main>
        <PageHero
          index={dept.code}
          eyebrow={`${dept.name} · ${city.name}`}
          title={`Agence web à ${city.name} — sites & SEO local`}
          description={city.pitch}
        >
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0055FF] font-semibold text-sm shadow-lg hover:bg-blue-50 transition-all"
            >
              Devis {city.name}
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/offre/landing-page"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/40 text-white font-semibold text-sm hover:bg-white/10 transition-all"
            >
              Landing 699 €
            </Link>
          </div>
        </PageHero>

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-7 md:p-9 shadow-sm">
                <div className="inline-flex items-center gap-2 tag-accent mb-4">
                  <MapPin size={12} />
                  {city.populationHint}
                </div>
                <h2 className="heading-lg mb-4">
                  Pourquoi un site local à {city.name} ?
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Les prospects de {city.name} cherchent des prestataires de confiance près de chez
                  eux. TE3COMS conçoit des sites rapides, crédibles et optimisés pour les requêtes
                  locales du {dept.code}, avec un parcours clair vers le devis ou l’appel.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Nous couvrons la création, la refonte, le SEO on-page et l’optimisation Google
                  Business Profile pour renforcer votre présence sur Google Maps à {city.name} et
                  dans le {dept.name}.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm">
                <p className="eyebrow mb-4">Requêtes ciblées</p>
                <div className="flex flex-wrap gap-2">
                  {city.keywords.map((kw) => (
                    <span key={kw} className="tag-accent">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm">
                <p className="eyebrow mb-4">Services à {city.name}</p>
                <ul className="space-y-3">
                  {SERVICES.slice(0, 5).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="flex items-start gap-2.5 text-sm text-slate-700 hover:text-[#0055FF] transition-colors"
                      >
                        <Check size={14} className="text-[#0055FF] shrink-0 mt-0.5" />
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-[#0055FF] to-[#0088FF] text-white p-7 shadow-lg">
                <p className="font-mono text-[10px] uppercase tracking-widest text-blue-100 mb-3">
                  Prochaine étape
                </p>
                <h3 className="font-display text-xl font-bold mb-3">
                  Brief gratuit pour {city.name}
                </h3>
                <p className="text-sm text-blue-50 mb-5 leading-relaxed">
                  Expliquez votre activité et votre zone : proposition chiffrée sous 24h.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0055FF] font-semibold text-sm"
                >
                  Contacter TE3COMS
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {otherCities.length > 0 && (
          <section className="section-padding bg-white border-b border-slate-200">
            <div className="container-wide">
              <p className="eyebrow mb-3">Aussi dans le {dept.code}</p>
              <h2 className="heading-lg mb-8">Autres villes du {dept.name}</h2>
              <div className="flex flex-wrap gap-3">
                {otherCities.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/zones/${dept.slug}/${c.slug}`}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-sm font-semibold text-slate-700 hover:border-[#0055FF] hover:text-[#0055FF] transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
                <Link
                  href={`/zones/${dept.slug}`}
                  className="px-4 py-2.5 rounded-xl bg-[#0055FF] text-white text-sm font-semibold"
                >
                  Tout le {dept.code}
                </Link>
              </div>
            </div>
          </section>
        )}

        <Cta />
      </main>
      <Footer />
    </>
  )
}
