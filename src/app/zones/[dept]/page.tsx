import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import JsonLd from '@/components/seo/JsonLd'
import { DEPARTMENTS, getDepartment, LOCAL_FAQ } from '@/lib/seo-local'
import { BLOG_POSTS } from '@/lib/blog-data'
import { SITE_URL } from '@/lib/site'

type Props = { params: { dept: string } }

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ dept: d.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const dept = getDepartment(params.dept)
  if (!dept) return {}
  return {
    title: dept.title,
    description: dept.metaDescription,
    keywords: dept.seoFocus,
    alternates: { canonical: `${SITE_URL}/zones/${dept.slug}` },
    openGraph: {
      title: dept.title,
      description: dept.metaDescription,
      type: 'website',
      url: `${SITE_URL}/zones/${dept.slug}`,
    },
  }
}

export default function DepartmentPage({ params }: Props) {
  const dept = getDepartment(params.dept)
  if (!dept) notFound()

  const relatedPosts = BLOG_POSTS.filter((p) => p.relatedDepts?.includes(dept.slug)).slice(0, 3)
  const faqItems = LOCAL_FAQ.slice(0, 5)

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'TE3COMS',
      url: SITE_URL,
      areaServed: {
        '@type': 'AdministrativeArea',
        name: `${dept.name} (${dept.code})`,
      },
      serviceType: ['Création de site web', 'Refonte de site', 'SEO local', 'Google Business Profile'],
      description: dept.metaDescription,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Zones', item: `${SITE_URL}/zones` },
        {
          '@type': 'ListItem',
          position: 3,
          name: dept.name,
          item: `${SITE_URL}/zones/${dept.slug}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ]

  return (
    <>
      <JsonLd data={schema} />
      <Navbar />
      <main>
        <PageHero
          index={dept.code}
          eyebrow={`Département · ${dept.name}`}
          title={dept.title}
          description={dept.intro}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0055FF] font-semibold text-sm shadow-lg hover:bg-blue-50 transition-all"
          >
            Demander un devis {dept.code}
            <ArrowRight size={15} />
          </Link>
        </PageHero>

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide">
            <p className="eyebrow mb-3">Villes couvertes</p>
            <h2 className="heading-lg mb-8">
              Création de site & SEO local dans le {dept.code}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {dept.cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/zones/${dept.slug}/${city.slug}`}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all group"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#0055FF] mb-2 font-semibold">
                    {city.populationHint}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-2 group-hover:text-[#0055FF] transition-colors">
                    Agence web {city.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{city.pitch}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0055FF]">
                    Page locale
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {dept.bodyParagraphs?.length ? (
          <section className="section-padding bg-white border-b border-slate-200">
            <div className="container-wide max-w-3xl">
              <p className="eyebrow mb-3">Agence web {dept.name}</p>
              <h2 className="heading-lg mb-6">Votre visibilité Google dans le {dept.code}</h2>
              <div className="space-y-4">
                {dept.bodyParagraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="body-lg">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section-padding bg-white border-b border-slate-200">
          <div className="container-wide grid lg:grid-cols-2 gap-8">
            <div>
              <p className="eyebrow mb-3">Mots-clés ciblés</p>
              <h2 className="heading-lg mb-5">Intentions de recherche {dept.name}</h2>
              <p className="body-lg mb-6">
                Nous structurons vos pages autour des requêtes réellement tapées par vos prospects
                dans le {dept.code} — pas autour de mots-clés fantaisistes.
              </p>
              <ul className="space-y-3">
                {dept.seoFocus.map((kw) => (
                  <li key={kw} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check size={16} className="text-[#0055FF] shrink-0 mt-0.5" />
                    <span className="font-medium">{kw}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-7 md:p-8 shadow-sm">
              <p className="eyebrow mb-4">Livrables SEO local</p>
              <ul className="space-y-3 text-sm text-slate-600">
                {[
                  'Architecture de pages services + locales',
                  'Optimisation technique & Core Web Vitals',
                  'Balises Title / Meta / Hn géolocalisées',
                  'Schema.org + sitemap',
                  'Google Business Profile & Search Console',
                  'Suivi des positions et des demandes',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check size={14} className="text-[#0055FF] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/services/referencement-seo" className="btn-primary mt-8">
                Voir l’offre SEO
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {relatedPosts.length > 0 && (
          <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
            <div className="container-wide">
              <p className="eyebrow mb-3">Blog</p>
              <h2 className="heading-lg mb-8">Guides utiles pour le {dept.code}</h2>
              <div className="grid md:grid-cols-3 gap-5">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-[#0055FF]/40 transition-all"
                  >
                    <span className="tag-accent mb-3">{post.category}</span>
                    <h3 className="font-display font-bold text-slate-900 mb-2">{post.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-2">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section-padding bg-white border-b border-slate-200">
          <div className="container-wide max-w-3xl">
            <p className="eyebrow mb-3">FAQ</p>
            <h2 className="heading-lg mb-8">Questions fréquentes — {dept.name}</h2>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <details
                  key={item.question}
                  className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 md:p-6 group"
                >
                  <summary className="font-display font-bold text-slate-900 cursor-pointer list-none flex justify-between gap-4">
                    {item.question}
                    <span className="text-[#0055FF] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
            <Link href="/faq" className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-[#0055FF]">
              Toute la FAQ
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  )
}
