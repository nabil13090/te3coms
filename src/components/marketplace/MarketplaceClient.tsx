'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { ArrowUpRight, Layers, Search } from 'lucide-react'
import { MARKETPLACE_CATEGORIES, MARKETPLACE_PROJECTS } from '@/lib/marketplace-data'

export default function MarketplaceClient() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<(typeof MARKETPLACE_CATEGORIES)[number]>('Toutes')

  const filtered = useMemo(() => {
    return MARKETPLACE_PROJECTS.filter((app) => {
      const categoryMatch = activeCategory === 'Toutes' || app.category === activeCategory
      const search = query.trim().toLowerCase()
      if (!search) return categoryMatch
      const text = `${app.name} ${app.shortDesc} ${app.category} ${app.projectType} ${app.stack.join(' ')} ${app.deliveryTime}`.toLowerCase()
      return categoryMatch && text.includes(search)
    })
  }, [activeCategory, query])

  return (
    <section className="relative z-10 px-5 md:px-8 py-12 pb-20 bg-[#F8FAFC]">
      <div className="container-wide">
        {/* Barre de filtres + Recherche */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 mb-10 shadow-sm">
          <div className="flex flex-wrap gap-2 mb-5">
            {MARKETPLACE_CATEGORIES.map((category) => {
              const count =
                category === 'Toutes'
                  ? MARKETPLACE_PROJECTS.length
                  : MARKETPLACE_PROJECTS.filter((p) => p.category === category).length
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl font-medium text-xs transition-all flex items-center gap-2 border ${
                    active
                      ? 'bg-[#0055FF] text-white border-[#0055FF] font-semibold'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#0055FF]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="relative">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une réalisation (FC Aixois, Kays Yakhlef, Electrotech, Kadély, Renova…)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 py-3 text-slate-900 text-sm outline-none focus:border-[#0055FF] focus:bg-white placeholder:text-slate-400 transition-colors"
            />
          </div>
        </div>

        {/* Grille Projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {filtered.map((app, idx) => {
            const isLarge = idx === 0 || idx === 1
            const colSpan = isLarge ? 'lg:col-span-6' : 'lg:col-span-4'

            return (
              <article
                key={app.slug}
                className={`${colSpan} group rounded-2xl border border-slate-200/90 bg-white hover:border-[#0055FF]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl`}
              >
                <div>
                  <a
                    href={app.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-[16/10] relative overflow-hidden border-b border-slate-100 bg-slate-100"
                  >
                    {app.screenshot && (
                      <Image
                        src={app.screenshot}
                        alt={app.name}
                        fill
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    )}
                    <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-[#0055FF] text-white flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                      <ArrowUpRight size={18} />
                    </div>
                  </a>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0055FF]">
                        {app.category} · {app.projectType}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400 flex items-center gap-1">
                        <Layers size={12} />
                        {app.pages.length} pages
                      </span>
                    </div>

                    <a href={app.demoUrl} target="_blank" rel="noreferrer">
                      <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-[#0055FF] transition-colors mb-2">
                        {app.name}
                      </h3>
                    </a>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                      {app.shortDesc}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {app.stack.slice(0, 4).map((tag) => (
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

                <div className="px-6 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    href={`/marketplace/${app.slug}`}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0055FF] transition-colors"
                  >
                    Fiche projet
                  </Link>

                  <a
                    href={app.demoUrl}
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
