import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CONTACT } from '@/lib/data'
import { DEPARTMENTS } from '@/lib/seo-local'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import CookieSettingsLink from '@/components/ui/CookieSettingsLink'

export default function Footer() {
  const waUrl = buildWhatsAppUrl(
    CONTACT.whatsapp,
    'Bonjour TE3COMS, je souhaite échanger sur la création ou la refonte de mon site web.',
  )

  const navLinks = [
    { href: '/services', label: 'Services' },
    { href: '/realisations', label: 'Réalisations' },
    { href: '/zones', label: 'SEO Local PACA' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/agence', label: 'L’Agence' },
    { href: '/offre/landing-page', label: 'Landing 699€' },
    { href: '/contact', label: 'Contact & Devis' },
  ]

  const serviceLinks = [
    { label: 'Création de Sites Web', href: '/services/site-web' },
    { label: 'Refonte de Site', href: '/services/refonte-site' },
    { label: 'SEO & Google Local', href: '/services/referencement-seo' },
    { label: 'Catalogues & SaaS', href: '/services/creation-saas' },
    { label: 'CRM & Outils Métier', href: '/services/crm-sur-mesure' },
  ]

  return (
    <footer className="bg-white text-slate-900 border-t border-slate-200 pt-16 pb-10">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/screenshots/logo.png"
                alt="TE3COMS — Agence web PACA"
                width={170}
                height={46}
                className="w-[155px] h-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Agence web & SEO local en PACA. Création de sites, refontes et référencement Google
              pour les entreprises du 13, 83, 84, 04 et 05.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-100 text-xs text-[#0055FF] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
              13 · 83 · 84 · 04 · 05
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-[#0055FF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-5">
              SEO Local
            </h4>
            <ul className="space-y-2.5">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.slug}>
                  <Link
                    href={`/zones/${dept.slug}`}
                    className="text-sm text-slate-600 hover:text-[#0055FF] transition-colors"
                  >
                    {dept.name} ({dept.code})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-5">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 mb-6">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#0055FF] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  WhatsApp Direct <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-[#0055FF] transition-colors break-all"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="text-slate-400 text-xs pt-1">{CONTACT.hours}</li>
            </ul>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-2">
              Expertises
            </p>
            <ul className="space-y-1.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-slate-500 hover:text-[#0055FF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TE3COMS.FR — Agence web & SEO local PACA.</p>
          <div className="flex gap-6">
            <Link href="/confidentialite#mentions" className="hover:text-[#0055FF] transition-colors">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-[#0055FF] transition-colors">
              Confidentialité
            </Link>
            <CookieSettingsLink className="hover:text-[#0055FF] transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  )
}
