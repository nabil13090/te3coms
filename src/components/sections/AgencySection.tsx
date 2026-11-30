import Link from 'next/link'
import { AGENCY } from '@/lib/data'
import { SectionHeader } from '@/components/ui/SectionParts'

export default function AgencySection() {
  return (
    <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 md:p-12 shadow-sm">
            <SectionHeader
              index="05"
              eyebrow="L'agence"
              title={AGENCY.title}
              description={AGENCY.description}
            />
            <Link href="/agence" className="btn-secondary">
              En savoir plus
            </Link>
          </div>

          <div className="space-y-4">
            {AGENCY.values.map((value, i) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-7 md:p-8 shadow-sm hover:border-[#0055FF]/40 transition-all"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0055FF] mb-2 font-semibold">
                  0{i + 1}
                </p>
                <h3 className="font-display text-xl font-bold tracking-tight mb-2 text-slate-900">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
