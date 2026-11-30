'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/data'
import { ArrowLink, SectionHeader } from '@/components/ui/SectionParts'

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[#F8FAFC] border-b border-slate-200">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
          <SectionHeader
            index="01"
            eyebrow="Services"
            title="Cinq expertises, une seule exigence."
            description="Chaque projet est traité avec la même rigueur — que ce soit un site vitrine ou une plateforme SaaS complète."
          />
          <ArrowLink href="/services">Tous les services</ArrowLink>
        </div>

        <div className="space-y-4">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group grid md:grid-cols-12 items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 md:p-6 shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all"
            >
              <div className="md:col-span-1 flex md:justify-center">
                <span className="inline-flex w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#0055FF] font-mono text-sm font-bold items-center justify-center">
                  {service.num}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-slate-900 group-hover:text-[#0055FF] transition-colors">
                  {service.title}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm text-slate-600 leading-relaxed">{service.shortDesc}</p>
              </div>
              <div className="md:col-span-2 flex md:justify-end">
                <span className="inline-flex items-center gap-1.5 font-semibold text-xs text-[#0055FF]">
                  Détails
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
