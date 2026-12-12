import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { MARKETPLACE_PROJECTS } from '@/lib/marketplace-data'

type PageProps = {
  params: { slug: string }
}

export function generateStaticParams() {
  return MARKETPLACE_PROJECTS.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const app = MARKETPLACE_PROJECTS.find((project) => project.slug === params.slug)
  if (!app) return { title: 'Projet introuvable' }
  const url = `${SITE_URL}/marketplace/${app.slug}`
  const title = `${app.name} — ${app.projectType} | Réalisation`
  return {
    title,
    description: app.shortDesc,
    alternates: { canonical: url },
    openGraph: { title, description: app.shortDesc, url, type: 'website', locale: 'fr_FR', siteName: 'TE3COMS' },
  }
}

function TechGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="tag">{item}</span>
        ))}
      </div>
    </div>
  )
}

export default function MarketplaceDetailPage({ params }: PageProps) {
  const app = MARKETPLACE_PROJECTS.find((project) => project.slug === params.slug)
  if (!app) notFound()

  const related = MARKETPLACE_PROJECTS.filter(
    (project) => project.category === app.category && project.slug !== app.slug,
  ).slice(0, 3)

  const imageSrc = app.screenshot ?? app.mockupImage
  const hasExternalDemo = app.demoUrl.startsWith('http')

  return (
    <>
      <Navbar />
      <main className="pt-28 md:pt-32 pb-20 px-5 md:px-8 bg-[#F8FAFC] min-h-screen border-b border-slate-200">
        <div className="container-wide max-w-5xl">
          <Link
            href="/realisations"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-xs text-slate-600 hover:border-[#0055FF] hover:text-[#0055FF] mb-6 transition-colors shadow-sm"
          >
            <ArrowLeft size={14} />
            Retour aux réalisations ({MARKETPLACE_PROJECTS.length})
          </Link>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-10 mb-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="tag-accent">{app.category}</span>
              <span className="tag">{app.projectType}</span>
              <span className="tag-amber">Livré en {app.deliveryTime}</span>
            </div>

            <h1 className="heading-lg text-slate-900 mb-4">{app.name}</h1>
            <p className="body-lg text-slate-600 mb-3">{app.fullDesc}</p>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">{app.context}</p>

            {imageSrc && (
              <div className="rounded-2xl border border-slate-200 bg-slate-100 shadow-md mb-6 overflow-hidden">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={imageSrc}
                    alt={`Aperçu du site ${app.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {app.results.map((r) => (
                <div
                  key={r.label}
                  className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-center"
                >
                  <p className="font-display text-2xl font-bold text-[#0055FF]">
                    {r.value}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-0.5">
                    {r.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {hasExternalDemo && (
                <a href={app.demoUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  Visiter le site live
                  <ArrowUpRight size={16} />
                </a>
              )}
              <Link href="/contact" className="btn-secondary">
                Demander un devis pour un site similaire
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="rounded-2xl p-6 border border-slate-200 bg-white shadow-sm">
              <p className="eyebrow mb-2">Le défi client</p>
              <p className="text-sm text-slate-600 leading-relaxed">{app.challenge}</p>
            </div>
            <div className="rounded-2xl p-6 border border-blue-200 bg-blue-50/40">
              <p className="eyebrow mb-2">Notre solution web & UX</p>
              <p className="text-sm text-slate-700 leading-relaxed">{app.solution}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="rounded-2xl p-6 border border-slate-200 bg-white shadow-sm">
              <p className="eyebrow mb-4">Arborescence & pages livrées ({app.pages.length})</p>
              <ul className="space-y-2">
                {app.pages.map((page) => (
                  <li key={page} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 size={15} className="text-[#0055FF] shrink-0" />
                    {page}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl p-6 border border-slate-200 bg-white shadow-sm">
              <p className="eyebrow mb-4">Fonctionnalités & optimisations ({app.features.length})</p>
              <ul className="space-y-2">
                {app.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="text-[#0055FF] mt-0.5">→</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 mb-10 shadow-sm">
            <p className="eyebrow mb-5">Stack technique & déploiement</p>
            <div className="grid sm:grid-cols-2 gap-5">
              <TechGroup label="Front-end" items={app.techStack.frontend} />
              <TechGroup label="Back-end" items={app.techStack.backend} />
              {app.techStack.cms && app.techStack.cms.length > 0 && (
                <TechGroup label="CMS" items={app.techStack.cms} />
              )}
              <TechGroup label="Outils & déploiement" items={app.techStack.tools} />
            </div>
          </div>

          {related.length > 0 && (
            <section>
              <p className="eyebrow mb-4">Autres réalisations ({app.category})</p>
              <div className="grid md:grid-cols-3 gap-5">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/marketplace/${item.slug}`}
                    className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#0055FF] transition-colors block shadow-sm"
                  >
                    <span className="tag-accent mb-2.5">{item.projectType}</span>
                    <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">{item.name}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-2.5">{item.shortDesc}</p>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0055FF]">
                      Livré en {item.deliveryTime}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
