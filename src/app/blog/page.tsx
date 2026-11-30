import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Cta from '@/components/sections/Cta'
import JsonLd from '@/components/seo/JsonLd'
import { BLOG_POSTS } from '@/lib/blog-data'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Blog SEO & création de site PACA | TE3COMS',
  description:
    'Guides pratiques : création de site à Marseille, SEO local Bouches-du-Rhône, Var, Vaucluse, 04 et 05, Google Business Profile et budgets.',
  alternates: { canonical: `${SITE_URL}/blog` },
}

export default function BlogPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Blog TE3COMS',
    url: `${SITE_URL}/blog`,
    description: 'Conseils SEO local et création de sites web en PACA',
    blogPost: BLOG_POSTS.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      datePublished: p.date,
      url: `${SITE_URL}/blog/${p.slug}`,
      description: p.excerpt,
    })),
  }

  return (
    <>
      <JsonLd data={schema} />
      <Navbar />
      <main>
        <PageHero
          index="Blog"
          eyebrow="Ressources SEO"
          title="Guides pour être visible en PACA."
          description="Articles concrets sur la création de site, le SEO local, Google Maps et les budgets — pour les entreprises du 13, 83, 84, 04 et 05."
        />

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide grid md:grid-cols-2 gap-5">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm hover:border-[#0055FF]/40 hover:shadow-md transition-all flex flex-col"
              >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="tag-accent">{post.category}</span>
                  <span className="tag">{post.coverLabel}</span>
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                    {post.readingTime}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0055FF] transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm">
                  <time className="text-slate-400 font-mono text-xs" dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </time>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0055FF]">
                    Lire
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  )
}
