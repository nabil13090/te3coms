import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import JsonLd from '@/components/seo/JsonLd'
import { FAQ } from '@/lib/data'
import { LOCAL_FAQ } from '@/lib/seo-local'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'FAQ — Création de site & SEO local PACA | TE3COMS',
  description:
    'Questions fréquentes sur la création de site, le SEO local, Google Business Profile, délais et tarifs en Bouches-du-Rhône, Var, Vaucluse, 04 et 05.',
  alternates: { canonical: `${SITE_URL}/faq` },
}

export default function FaqPage() {
  const allFaq = [...LOCAL_FAQ, ...FAQ]

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  const categories = Array.from(new Set(allFaq.map((f) => f.category)))

  return (
    <>
      <JsonLd data={schema} />
      <Navbar />
      <main>
        <PageHero
          index="FAQ"
          eyebrow="Questions fréquentes"
          title="Tout savoir avant de lancer votre site."
          description="SEO local PACA, délais, WordPress vs Next.js, Google Business Profile, offre 699 € — réponses claires pour décideurs du 13, 83, 84, 04 et 05."
        />

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide max-w-3xl space-y-10">
            {categories.map((cat) => (
              <div key={cat}>
                <h2 className="font-display text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
                  {cat}
                </h2>
                <div className="space-y-3">
                  {allFaq
                    .filter((f) => f.category === cat)
                    .map((item) => (
                      <details
                        key={item.question}
                        className="rounded-2xl border border-slate-200/90 bg-white p-5 md:p-6 shadow-sm group"
                      >
                        <summary className="font-display font-bold text-slate-900 cursor-pointer list-none flex justify-between gap-4">
                          {item.question}
                          <span className="text-[#0055FF] shrink-0 group-open:rotate-45 transition-transform">
                            +
                          </span>
                        </summary>
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.answer}</p>
                      </details>
                    ))}
                </div>
              </div>
            ))}

            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-slate-900 mb-1">Pas trouvé votre réponse ?</p>
                <p className="text-sm text-slate-600">Écrivez-nous, réponse sous 24h.</p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0">
                Contacter TE3COMS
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
