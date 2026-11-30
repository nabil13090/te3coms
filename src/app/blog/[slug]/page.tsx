import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Cta from '@/components/sections/Cta'
import JsonLd from '@/components/seo/JsonLd'
import { BLOG_POSTS, getPost } from '@/lib/blog-data'
import { DEPARTMENTS } from '@/lib/seo-local'
import { SITE_URL, SITE_NAME } from '@/lib/site'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: `${post.title} | Blog TE3COMS`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const relatedDepts = DEPARTMENTS.filter((d) => post.relatedDepts?.includes(d.slug))
  const morePosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    keywords: post.keywords.join(', '),
  }

  return (
    <>
      <JsonLd data={schema} />
      <Navbar />
      <main className="bg-[#F8FAFC] min-h-screen">
        <article className="pt-28 md:pt-32 pb-16">
          <div className="container-wide max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0055FF] mb-8"
            >
              <ArrowLeft size={14} />
              Retour au blog
            </Link>

            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="tag-accent">{post.category}</span>
              <span className="tag">{post.coverLabel}</span>
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                {post.readingTime}
              </span>
            </div>

            <h1 className="heading-xl mb-4">{post.title}</h1>
            <p className="body-lg mb-2">{post.excerpt}</p>
            <time className="font-mono text-xs text-slate-400" dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>

            <div className="mt-10 rounded-2xl border border-slate-200/90 bg-white p-7 md:p-10 shadow-sm prose-content space-y-5">
              {post.content.map((block, i) => {
                if (block.type === 'h2') {
                  return (
                    <h2 key={i} className="font-display text-2xl font-bold text-slate-900 pt-2">
                      {block.text}
                    </h2>
                  )
                }
                if (block.type === 'ul') {
                  return (
                    <ul key={i} className="space-y-2.5 pl-1">
                      {block.items?.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-slate-600 text-[15px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0055FF] mt-2 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )
                }
                return (
                  <p key={i} className="text-slate-600 leading-relaxed text-[15px] md:text-base">
                    {block.text}
                  </p>
                )
              })}
            </div>

            {relatedDepts.length > 0 && (
              <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
                <p className="eyebrow mb-3">Zones liées</p>
                <div className="flex flex-wrap gap-2">
                  {relatedDepts.map((d) => (
                    <Link
                      key={d.slug}
                      href={`/zones/${d.slug}`}
                      className="px-4 py-2 rounded-xl bg-white border border-blue-100 text-sm font-semibold text-[#0055FF] hover:border-[#0055FF] transition-colors"
                    >
                      {d.name} ({d.code})
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Parler de mon projet
                <ArrowRight size={15} />
              </Link>
              <Link href="/zones" className="btn-secondary">
                Voir les zones SEO
              </Link>
            </div>
          </div>
        </article>

        <section className="pb-16">
          <div className="container-wide max-w-3xl">
            <h2 className="font-display text-xl font-bold mb-5">À lire aussi</h2>
            <div className="space-y-3">
              {morePosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#0055FF]/40 transition-all"
                >
                  <span className="font-semibold text-slate-900 text-sm">{p.title}</span>
                  <ArrowRight size={14} className="text-[#0055FF] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  )
}
