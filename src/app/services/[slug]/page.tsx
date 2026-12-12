import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import { SERVICES } from '@/lib/data'
import { SITE_URL } from '@/lib/site'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const service = SERVICES.find((s) => s.slug === params.slug)
  if (!service) return {}
  const url = `${SITE_URL}/services/${service.slug}`
  const title = `${service.title} à Marseille`
  const description = `${service.shortDesc} Agence TE3COMS à Marseille, Aix-en-Provence et en PACA. Devis gratuit sous 24 h.`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', locale: 'fr_FR', siteName: 'TE3COMS' },
  }
}

function TechGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3 font-semibold">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="tag bg-white">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function ServiceDetailPage({ params }: Props) {
  const service = SERVICES.find((s) => s.slug === params.slug)
  if (!service) notFound()

  const others = SERVICES.filter((s) => s.slug !== params.slug)
  const ts = service.techStack

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          index={service.num}
          eyebrow={service.title}
          title={service.shortDesc}
          description={service.desc}
        >
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0055FF] font-semibold text-sm shadow-lg hover:bg-blue-50 transition-all"
            >
              Demander un devis
              <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
            <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
              Délai : {service.deliveryRange}
            </p>
          </div>
        </PageHero>

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-7 md:p-9 shadow-sm">
                <p className="eyebrow mb-4">En détail</p>
                <h2 className="heading-lg mb-5">Comment nous vous accompagnons</h2>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg mb-2">
                  {service.longDesc}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-4 font-semibold">
                    Bénéfices
                  </p>
                  <ul className="space-y-3">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <Check size={14} className="text-[#0055FF] shrink-0 mt-0.5" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6 shadow-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0055FF] mb-4 font-semibold">
                    Pour qui ?
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.forWho}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 md:p-8 shadow-sm">
                <p className="eyebrow mb-4">Périmètre type</p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check size={14} className="text-[#0055FF] shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-8 h-fit shadow-sm">
              <p className="eyebrow mb-2">Délai indicatif</p>
              <p className="font-display text-lg font-bold text-slate-900 mb-6">
                {service.deliveryRange}
              </p>

              <p className="eyebrow mb-4">Livrables</p>
              <ul className="space-y-3 mb-8">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="text-[#0055FF] font-bold">→</span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-8">
                {service.tags.map((tag) => (
                  <span key={tag} className="tag-accent">
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="/workflow"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0055FF] hover:gap-3 transition-all"
              >
                Voir notre méthode →
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white border-b border-slate-200">
          <div className="container-wide">
            <p className="eyebrow mb-3">Technologies</p>
            <h2 className="heading-lg mb-8">Stack technique pour ce type de projet</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-7 md:p-8 shadow-sm">
              <TechGroup label="Front-end" items={ts.frontend} />
              <TechGroup label="Back-end" items={ts.backend} />
              {'cms' in ts && ts.cms && ts.cms.length > 0 && (
                <TechGroup label="CMS" items={ts.cms} />
              )}
              <TechGroup label="Outils" items={ts.tools} />
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide">
            <p className="eyebrow mb-6">Autres expertises</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all"
                >
                  <p className="font-mono text-xs text-[#0055FF] mb-2 font-bold">{s.num}</p>
                  <h3 className="font-display font-bold text-slate-900">{s.title}</h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">{s.shortDesc}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#0055FF] mt-3 font-semibold">
                    {s.deliveryRange}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  )
}
