'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Layers } from 'lucide-react'
import { MARKETPLACE_CATEGORIES, MARKETPLACE_PROJECTS } from '@/lib/marketplace-data'
import { ArrowLink, SectionHeader } from '@/components/ui/SectionParts'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>('Toutes')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Toutes') return MARKETPLACE_PROJECTS
    return MARKETPLACE_PROJECTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <section id="realisations" className="section-padding bg-[#F8FAFC] border-b border-slate-200">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeader
            index="01"
            eyebrow="Portfolio · Projets Livrés"
            title={
              <>
                Nos sites web réalisés,{' '}
                <span className="text-[#0055FF]">en production.</span>
              </>
            }
            description="Découvrez nos dernières créations : clubs sportifs, athlètes de haut niveau, entreprises du BTP, cabinets de conseil et marques industrielles."
          />
          <ArrowLink href="/realisations">Toutes les réalisations ({MARKETPLACE_PROJECTS.length})</ArrowLink>
        </div>

        {/* Filtres par secteur */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {MARKETPLACE_CATEGORIES.map((cat) => {
            const count =
              cat === 'Toutes'
                ? MARKETPLACE_PROJECTS.length
                : MARKETPLACE_PROJECTS.filter((p) => p.category === cat).length
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl font-medium text-xs transition-all flex items-center gap-2 border ${
                  active
                    ? 'bg-[#0055FF] text-white border-[#0055FF] font-semibold shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#0055FF]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Grille équilibrée et lumineuse */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {filteredProjects.map((project, idx) => {
            const isLarge = idx === 0 || idx === 1 || idx === 5 || idx === 6
            const colSpan = isLarge ? 'lg:col-span-6' : 'lg:col-span-4'

            return (
              <article
                key={project.slug}
                className={`${colSpan} group relative rounded-2xl border border-slate-200/90 bg-white hover:border-[#0055FF]/50 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl`}
              >
                <div>
                  {/* Image plein cadre bord à bord */}
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block relative aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-100"
                  >
                    {project.screenshot && (
                      <Image
                        src={project.screenshot}
                        alt={`Site web ${project.name}`}
                        fill
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes={isLarge ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 1024px) 100vw, 33vw'}
                      />
                    )}

                    {/* Bouton rond bleu au survol */}
                    <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-[#0055FF] text-white flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                      <ArrowUpRight size={18} />
                    </div>
                  </a>

                  {/* Description & Infos */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0055FF]">
                        {project.category} · {project.projectType}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400 flex items-center gap-1 shrink-0">
                        <Layers size={12} />
                        {project.pages.length} pages
                      </span>
                    </div>

                    <a href={project.demoUrl} target="_blank" rel="noreferrer">
                      <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-[#0055FF] transition-colors mb-2">
                        {project.name}
                      </h3>
                    </a>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                      {project.shortDesc}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-[10px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pied de carte */}
                <div className="px-6 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/marketplace/${project.slug}`}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0055FF] transition-colors"
                  >
                    Fiche projet
                  </Link>

                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-[#0055FF] hover:bg-blue-700 text-white font-semibold text-xs transition-colors inline-flex items-center gap-1"
                  >
                    Visiter le site
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
