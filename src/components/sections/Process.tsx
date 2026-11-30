'use client'

import { PROCESS } from '@/lib/data'
import { SectionHeader } from '@/components/ui/SectionParts'

export default function Process() {
  return (
    <section id="processus" className="section-padding bg-[#F8FAFC] border-b border-slate-200">
      <div className="container-wide">
        <SectionHeader
          index="04"
          eyebrow="Méthode"
          title="Quatre étapes, zéro improvisation."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0055FF] to-[#0088FF] text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm">
                  {step.num}
                </span>
                <span className="h-px flex-1 bg-slate-200" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight text-slate-900 mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
