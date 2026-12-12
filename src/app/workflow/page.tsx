import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import { WORKFLOW_STEPS, PROCESS, LANDING_OFFER, DELIVERY_RANGES } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Notre méthode de création de site web',
  description: 'Découvrez notre processus de A à Z : brief, conception, développement, SEO et mise en ligne.',
  alternates: { canonical: `${SITE_URL}/workflow` },
  openGraph: { url: `${SITE_URL}/workflow`, type: 'website', locale: 'fr_FR', siteName: 'TE3COMS' },
}

export default function WorkflowPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          index="Méthode"
          eyebrow="Workflow"
          title="Un processus clair, du premier appel au lancement."
          description="Que ce soit une landing page à 699 € ou une plateforme SaaS complète, nous suivons une méthode éprouvée. Les délais varient selon le périmètre — jamais de promesse générique."
        />

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide">
            <div className="mb-10">
              <p className="eyebrow mb-3">Landing page 699 €</p>
              <h2 className="heading-lg">Workflow détaillé — 10 à 15 jours</h2>
            </div>

            <div className="space-y-4">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 md:p-8 shadow-sm hover:border-[#0055FF]/40 transition-all"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0055FF] to-[#0088FF] text-white font-mono text-sm font-bold flex items-center justify-center">
                      {step.num}
                    </span>
                    <span className="tag-accent">{step.duration}</span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-5 max-w-2xl">{step.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {step.deliverables.map((d) => (
                      <span key={d} className="tag">{d}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl p-6 md:p-8 bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-100 text-center">
              <p className="font-display text-xl font-bold text-slate-900 mb-2">
                Landing page complète à partir de {LANDING_OFFER.price} €
              </p>
              <p className="text-sm text-slate-600 mb-6">{LANDING_OFFER.tagline}</p>
              <Link href="/offre/landing-page" className="btn-primary">
                Voir l&apos;offre détaillée
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white border-b border-slate-200">
          <div className="container-wide">
            <p className="eyebrow mb-3">Délais</p>
            <h2 className="heading-lg mb-4">Combien de temps pour votre projet ?</h2>
            <p className="body-lg max-w-2xl mb-10">
              Chaque projet a son propre calendrier. Voici des fourchettes indicatives — le délai exact est
              défini au brief, en fonction du nombre de pages, des fonctionnalités et de vos délais de validation.
            </p>
            <div className="space-y-3">
              {DELIVERY_RANGES.map((item) => (
                <div
                  key={item.type}
                  className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 md:p-6 grid md:grid-cols-12 gap-3 md:gap-6 items-center shadow-sm"
                >
                  <div className="md:col-span-4">
                    <p className="font-display font-bold text-slate-900">{item.type}</p>
                  </div>
                  <div className="md:col-span-3">
                    <span className="tag-accent">{item.range}</span>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-sm text-slate-500">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide">
            <p className="eyebrow mb-3">Projets avancés</p>
            <h2 className="heading-lg mb-4">SaaS, CRM & applications</h2>
            <p className="body-lg max-w-2xl mb-10">
              Pour les projets plus ambitieux, nous adaptons le workflow avec des sprints, une roadmap produit
              et des démos régulières.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm"
                >
                  <span className="inline-flex w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#0055FF] font-mono text-sm font-bold items-center justify-center mb-4">
                    {step.num}
                  </span>
                  <h3 className="font-display text-lg font-bold mb-3 text-slate-900">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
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
