import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import { SERVICES, TECH_STACK_GROUPS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Services : création de site, SEO local, SaaS & CRM',
  description: 'Création SaaS, sites web WordPress & Next.js, CRM sur mesure, applications PWA, refonte et SEO.',
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: { url: `${SITE_URL}/services`, type: 'website', locale: 'fr_FR', siteName: 'TE3COMS' },
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          index="01"
          eyebrow="Nos Services"
          title="Expertises digitales sur mesure."
          description="De la landing page à la plateforme SaaS — HTML, CSS, JavaScript, React, Next.js, Node.js, PHP et WordPress. Chaque projet avec un délai adapté à son périmètre."
        />

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide space-y-5">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 md:p-8 shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all"
              >
                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  <div className="lg:col-span-1">
                    <span className="inline-flex w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#0055FF] font-mono text-sm font-bold items-center justify-center">
                      {service.num}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-slate-900 mb-3">
                      {service.title}
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-sm mb-4">{service.desc}</p>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#0055FF] font-semibold">
                      {service.deliveryRange}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3 font-semibold">
                      Périmètre
                    </p>
                    <ul className="space-y-2.5">
                      {service.scope.slice(0, 4).map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0055FF] mt-2 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-3 flex flex-col justify-between gap-5 h-full">
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span key={tag} className="tag-accent">{tag}</span>
                      ))}
                    </div>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0055FF] hover:gap-3 transition-all"
                    >
                      Détails complets
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-padding bg-white border-b border-slate-200">
          <div className="container-wide">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#0055FF]/40 rounded-full" />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0055FF]">
                  Stack maîtrisé
                </p>
                <span className="w-8 h-[2px] bg-[#0055FF]/40 rounded-full" />
              </div>
              <h2 className="heading-lg">Les technologies que nous utilisons</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {TECH_STACK_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-7 shadow-sm"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0055FF] font-semibold mb-4">
                    {group.label}
                  </p>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-slate-600">{item}</li>
                    ))}
                  </ul>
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
