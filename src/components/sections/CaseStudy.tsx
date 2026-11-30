import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { CASE_STUDY } from '@/lib/data'
import { SectionHeader } from '@/components/ui/SectionParts'

export default function CaseStudy() {
  return (
    <section className="section-padding bg-white border-b border-slate-200">
      <div className="container-wide">
        <SectionHeader
          index="04"
          eyebrow="Étude de Cas"
          title={
            <>
              Comment nous avons accompagné{' '}
              <span className="text-[#0055FF]">{CASE_STUDY.client}.</span>
            </>
          }
          description={CASE_STUDY.summary}
        />

        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-12">
            {/* Visuel */}
            <div className="lg:col-span-7 p-6 md:p-8 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 mb-6">
                <Image
                  src={CASE_STUDY.image}
                  alt={CASE_STUDY.client}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CASE_STUDY.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 text-center"
                  >
                    <p className="font-display text-2xl font-bold text-[#0055FF]">
                      {m.value}
                      <span className="text-sm">{m.suffix}</span>
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-0.5">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Détails */}
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <span className="tag-accent mb-3">{CASE_STUDY.sector}</span>
                <h3 className="font-display text-xl md:text-2xl font-bold text-slate-900 mb-3">
                  {CASE_STUDY.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {CASE_STUDY.context}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#0055FF] mb-1">
                      Le Défi
                    </p>
                    <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                      {CASE_STUDY.challenge}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-600 mb-1">
                      Notre Solution
                    </p>
                    <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                      {CASE_STUDY.solution}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {CASE_STUDY.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs md:text-sm text-slate-700">
                      <CheckCircle2 size={15} className="text-[#0055FF] mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200">
                <a
                  href={CASE_STUDY.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Visiter le site live
                  <ArrowUpRight size={15} />
                </a>
                <Link href={`/marketplace/${CASE_STUDY.slug}`} className="btn-secondary">
                  Fiche étude de cas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
