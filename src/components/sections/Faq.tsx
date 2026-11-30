'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { FAQ } from '@/lib/data'
import { SectionHeader } from '@/components/ui/SectionParts'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
      <div className="container-wide max-w-4xl">
        <SectionHeader
          index="09"
          eyebrow="FAQ"
          title="Questions fréquentes."
          align="center"
        />

        <div className="space-y-3">
          {FAQ.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className={`rounded-2xl border transition-colors overflow-hidden bg-white ${
                  isOpen
                    ? 'border-[#0055FF] shadow-sm'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 p-5 md:p-6 text-left"
                >
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0055FF] block mb-1">
                      {item.category}
                    </span>
                    <span className="font-display text-base font-bold text-slate-900">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'bg-[#0055FF] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 md:px-6 pb-5 md:pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
