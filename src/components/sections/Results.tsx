'use client'

import { RESULTS } from '@/lib/data'
import { SectionHeader } from '@/components/ui/SectionParts'

export default function Results() {
  return (
    <section className="section-padding bg-white border-b border-slate-200">
      <div className="container-wide">
        <SectionHeader
          index="06"
          eyebrow="Performance & Impact"
          title={
            <>
              Le design rassure.{' '}
              <span className="text-[#0055FF]">La performance convertit.</span>
            </>
          }
          description="Des indicateurs concrets mesurés après la mise en ligne des sites web et refontes de nos clients."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESULTS.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 border border-slate-200 bg-[#F8FAFC] hover:border-blue-300 transition-colors"
            >
              <p className="font-display text-4xl font-bold tracking-tight text-[#0055FF] mb-3">
                +{item.value}
                <span className="text-2xl">{item.suffix}</span>
              </p>
              <p className="font-display text-base font-bold text-slate-900 mb-1.5">{item.label}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
