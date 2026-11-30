import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { WORKFLOW_STEPS } from '@/lib/data'
import { SectionHeader } from '@/components/ui/SectionParts'

export default function WorkflowPreview() {
  return (
    <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeader
            index="05"
            eyebrow="Notre Méthode"
            title={
              <>
                5 étapes claires,{' '}
                <span className="text-[#0055FF]">du brief à la mise en ligne.</span>
              </>
            }
            description="Un accompagnement structuré avec des maquettes validées ensemble et des délais garantis."
          />
          <Link href="/workflow" className="btn-secondary shrink-0 mb-10 lg:mb-14">
            Détails & délais
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl p-6 border border-slate-200 bg-white shadow-sm hover:border-blue-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="w-9 h-9 rounded-xl bg-[#0055FF] text-white font-mono text-xs font-bold flex items-center justify-center">
                    {step.num}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  {step.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                {step.deliverables.map((d) => (
                  <span
                    key={d}
                    className="px-2 py-0.5 rounded-md bg-slate-50 text-slate-500 font-mono text-[9px] border border-slate-200"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
