import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { DEPARTMENTS } from '@/lib/seo-local'

export default function LocalSeoSection() {
  return (
    <section className="section-padding bg-white border-b border-slate-200">
      <div className="container-wide">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-[#0055FF]/40 rounded-full" />
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0055FF]">
              SEO Local PACA
            </p>
            <span className="w-8 h-[2px] bg-[#0055FF]/40 rounded-full" />
          </div>
          <h2 className="heading-lg mb-3">Visible dans votre département</h2>
          <p className="body-lg max-w-2xl mx-auto">
            Bouches-du-Rhône, Var, Vaucluse, 04 et 05 — pages locales, blog et FAQ pour capter vos
            prospects sur Google et Google Maps.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {DEPARTMENTS.map((dept) => (
            <Link
              key={dept.slug}
              href={`/zones/${dept.slug}`}
              className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 text-center shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all group"
            >
              <span className="inline-flex w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#0055FF] font-mono text-sm font-bold items-center justify-center mb-3">
                {dept.code}
              </span>
              <p className="font-display font-bold text-slate-900 text-sm group-hover:text-[#0055FF] transition-colors">
                {dept.name}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">{dept.cities.length} villes</p>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/zones" className="btn-primary">
            <MapPin size={15} />
            Toutes les zones
            <ArrowRight size={15} />
          </Link>
          <Link href="/blog" className="btn-secondary">
            Lire le blog SEO
          </Link>
          <Link href="/faq" className="btn-secondary">
            FAQ complète
          </Link>
        </div>
      </div>
    </section>
  )
}
