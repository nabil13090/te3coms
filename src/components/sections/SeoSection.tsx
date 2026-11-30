import Link from 'next/link'
import { ArrowUpRight, Search, TrendingUp, MapPin, FileText, CheckCircle2 } from 'lucide-react'
import { SEO_OFFER } from '@/lib/data'
import { SectionHeader } from '@/components/ui/SectionParts'

const ICONS = [Search, TrendingUp, MapPin, FileText]

export default function SeoSection() {
  return (
    <section id="seo" className="section-padding bg-[#F8FAFC] border-b border-slate-200">
      <div className="container-wide">
        <SectionHeader
          index="03"
          eyebrow="Acquisition & SEO Google"
          title={
            <>
              Un site performant, positionné{' '}
              <span className="text-[#0055FF]">en tête de Google.</span>
            </>
          }
          description={SEO_OFFER.intro}
        />

        <div className="grid lg:grid-cols-12 gap-6 mb-6">
          {/* Carte principale SEO en Bleu TE3COMS */}
          <div className="lg:col-span-5 rounded-2xl p-7 md:p-9 bg-gradient-to-br from-[#0055FF] to-[#0088FF] text-white flex flex-col justify-between shadow-lg">
            <div>
              <span className="inline-block px-3 py-1 rounded-lg bg-white/15 text-white font-mono text-[10px] uppercase tracking-wider mb-5">
                {SEO_OFFER.badge}
              </span>
              <h3 className="font-display text-2xl font-bold mb-3">
                {SEO_OFFER.headline}
              </h3>
              <p className="text-blue-50 text-sm leading-relaxed mb-6">
                {SEO_OFFER.description}
              </p>

              <ul className="space-y-3 mb-8">
                {SEO_OFFER.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white">
                    <CheckCircle2 size={16} className="text-sky-200 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/services/referencement-seo"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0055FF] font-semibold text-sm hover:bg-blue-50 transition-colors w-fit"
            >
              Découvrir l&apos;offre SEO
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* 4 Piliers */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {SEO_OFFER.pillars.map((pillar, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl p-6 border border-slate-200 bg-white shadow-sm hover:border-blue-300 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-[#0055FF] flex items-center justify-center mb-4">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <h4 className="font-display text-lg font-bold text-slate-900 mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* 3 Métriques SEO */}
        <div className="grid md:grid-cols-3 gap-5">
          {SEO_OFFER.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-6 border border-slate-200 bg-white shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 mb-0.5">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-400">Performance mesurée sur nos sites</p>
              </div>
              <p className="font-display text-3xl font-bold text-[#0055FF]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
