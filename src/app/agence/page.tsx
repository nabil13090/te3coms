import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Process from '@/components/sections/Process'
import Cta from '@/components/sections/Cta'
import { AGENCY, STATS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Agence web Marseille & Aix-en-Provence',
  description: 'TE3COMS — agence digitale spécialisée en sites web, SaaS, CRM et PWA.',
  alternates: { canonical: `${SITE_URL}/agence` },
  openGraph: { url: `${SITE_URL}/agence`, type: 'website', locale: 'fr_FR', siteName: 'TE3COMS' },
}

export default function AgencePage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          index="05"
          eyebrow="L'agence"
          title="Une équipe digitale, une exigence constante."
          description={AGENCY.description}
        />

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide grid md:grid-cols-3 gap-5">
            {AGENCY.values.map((value, i) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-8 md:p-10 shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all"
              >
                <span className="inline-flex w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#0055FF] font-mono text-sm font-bold items-center justify-center mb-5">
                  0{i + 1}
                </span>
                <h2 className="font-display text-xl font-bold mb-3 text-slate-900">{value.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14 border-b border-slate-200 bg-white">
          <div className="container-wide grid grid-cols-2 md:grid-cols-4 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 text-center shadow-sm"
              >
                <p className="font-display text-3xl font-bold tracking-tight mb-1 text-slate-900">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <Process />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
