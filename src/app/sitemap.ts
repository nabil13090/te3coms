import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { DEPARTMENTS, allCityPaths } from '@/lib/seo-local'
import { BLOG_POSTS } from '@/lib/blog-data'
import { SERVICES } from '@/lib/data'
import { hasCityContent } from '@/lib/seo-local-content'
import { MARKETPLACE_PROJECTS } from '@/lib/marketplace-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/services',
    '/realisations',
    '/agence',
    '/workflow',
    '/contact',
    '/offre/landing-page',
    '/zones',
    '/blog',
    '/faq',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
  }))

  const services = SERVICES.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: now,
  }))

  const projects = MARKETPLACE_PROJECTS.map((p) => ({
    url: `${SITE_URL}/marketplace/${p.slug}`,
    lastModified: now,
  }))

  const depts = DEPARTMENTS.map((d) => ({
    url: `${SITE_URL}/zones/${d.slug}`,
    lastModified: now,
  }))

  // Seules les villes avec un contenu propre sont indexables (les autres sont en noindex)
  const cities = allCityPaths()
    .filter(({ ville }) => hasCityContent(ville))
    .map(({ dept, ville }) => ({
    url: `${SITE_URL}/zones/${dept}/${ville}`,
    lastModified: now,
  }))

  const posts = BLOG_POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }))

  return [...staticRoutes, ...services, ...projects, ...depts, ...cities, ...posts]
}
