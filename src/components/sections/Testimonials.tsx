'use client'

import { TESTIMONIALS } from '@/lib/data'
import { Star } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionParts'

export default function Testimonials() {
  return (
    <section className="section-padding bg-white border-b border-slate-200">
      <div className="container-wide">
        <SectionHeader
          index="08"
          eyebrow="Avis Clients"
          title={
            <>
              Ils nous ont confié{' '}
              <span className="text-[#0055FF]">leur projet digital.</span>
            </>
          }
          description="+25 entreprises, clubs et organisations accompagnés avec une note moyenne de 5.0/5."
          align="center"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, i) => (
            <blockquote
              key={i}
              className="rounded-2xl p-7 border border-slate-200 bg-[#F8FAFC] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, j) => (
                      <Star key={j} size={14} fill="#F59E0B" stroke="#F59E0B" />
                    ))}
                  </div>
                  <span className="tag-accent">{item.type}</span>
                </div>
                <p className="text-slate-700 leading-relaxed mb-6 text-sm">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="border-t border-slate-200 pt-4">
                <p className="font-display font-bold text-slate-900 text-sm">{item.author}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
