import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import { LANDING_OFFER, WORKFLOW_STEPS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Landing page à 699 € HT, clé en main',
  description: LANDING_OFFER.description,
  alternates: { canonical: `${SITE_URL}/offre/landing-page` },
  openGraph: { url: `${SITE_URL}/offre/landing-page`, type: 'website', locale: 'fr_FR', siteName: 'TE3COMS' },
}

export default function LandingOfferPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          index="699€"
          eyebrow="Offre fixe · Sans surprise"
          title={LANDING_OFFER.tagline}
          description={LANDING_OFFER.description}
        >
          <div className="flex flex-wrap items-end gap-3 mb-6">
            <span className="font-display text-5xl md:text-6xl font-bold tracking-tight text-white">
              {LANDING_OFFER.price}
            </span>
            <span className="text-2xl font-display text-blue-200 mb-1">€ HT</span>
            <span className="text-sm text-blue-200/80 mb-2 ml-1">
              · page unique · {LANDING_OFFER.deliveryDays}
            </span>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0055FF] font-semibold text-sm shadow-lg hover:bg-blue-50 transition-all"
          >
            Réserver mon créneau
            <ArrowRight size={15} />
          </Link>
        </PageHero>

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide grid lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-8 md:p-10 shadow-sm">
              <p className="eyebrow mb-5">Ce qui est inclus</p>
              <ul className="space-y-4">
                {LANDING_OFFER.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={14} className="text-[#0055FF]" strokeWidth={2.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm">
                <p className="eyebrow mb-4">Idéal pour</p>
                <h2 className="font-display text-xl font-bold mb-5 text-slate-900">
                  Qui est cette offre faite pour ?
                </h2>
                <ul className="space-y-3">
                  {LANDING_OFFER.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0055FF] mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm">
                <p className="eyebrow mb-4">Options</p>
                <h3 className="font-display text-xl font-bold mb-5 text-slate-900">Besoin de plus ?</h3>
                <ul className="space-y-4">
                  {LANDING_OFFER.options.map((opt) => (
                    <li
                      key={opt.name}
                      className="flex justify-between gap-4 text-sm border-b border-slate-100 pb-3 last:border-0 last:pb-0"
                    >
                      <span className="font-medium text-slate-900">{opt.name}</span>
                      <span className="text-[#0055FF] font-semibold shrink-0">{opt.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white border-b border-slate-200">
          <div className="container-wide">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#0055FF]/40 rounded-full" />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0055FF]">
                  Workflow
                </p>
                <span className="w-8 h-[2px] bg-[#0055FF]/40 rounded-full" />
              </div>
              <h2 className="heading-lg mb-3">De l&apos;idée à la mise en ligne</h2>
              <p className="body-lg max-w-2xl mx-auto">
                Un parcours structuré en 5 étapes. Vous savez exactement où nous en sommes à chaque moment.
              </p>
            </div>

            <div className="space-y-4">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] overflow-hidden shadow-sm grid lg:grid-cols-12"
                >
                  <div className="lg:col-span-1 p-5 md:p-6 bg-gradient-to-br from-[#0055FF] to-[#0088FF] text-white flex lg:flex-col items-center lg:items-start justify-between lg:justify-center gap-2">
                    <span className="font-mono text-lg font-bold">{step.num}</span>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-blue-100 lg:mt-1">
                      {step.duration}
                    </span>
                  </div>
                  <div className="lg:col-span-5 p-6 lg:p-8">
                    <h3 className="font-display text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="lg:col-span-6 p-6 lg:p-8 border-t lg:border-t-0 lg:border-l border-slate-200">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-3 font-semibold">
                      Livrables
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {step.deliverables.map((d) => (
                        <li key={d} className="tag bg-white">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/workflow" className="btn-secondary">
                Méthode complète
              </Link>
              <Link href="/contact" className="btn-primary">
                Lancer ma landing à 699 €
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  )
}
