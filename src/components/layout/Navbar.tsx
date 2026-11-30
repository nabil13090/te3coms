'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Home, Menu, Rocket, X } from 'lucide-react'

const MOCKUP_NAV = [
  { href: '/', label: 'Accueil', isHome: true },
  { href: '/services', label: 'Nos Services', hasDropdown: true },
  { href: '/realisations', label: 'Nos Réalisations' },
  { href: '/zones', label: 'SEO Local' },
  { href: '/blog', label: 'Blog' },
  { href: '/agence', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-3.5 md:pt-5 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1260px] mx-auto flex items-center justify-between px-4 md:px-7 h-16 md:h-[72px] rounded-full bg-white transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_14px_40px_rgba(3,27,78,0.18)] border border-blue-100'
            : 'shadow-[0_12px_35px_rgba(0,0,0,0.22)] border border-white/80'
        }`}
      >
        {/* Logo officiel TE3COMS */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/screenshots/logo.png"
            alt="TE3COMS — Des solutions numériques sur mesure"
            width={175}
            height={48}
            priority
            className="w-[140px] md:w-[165px] h-auto object-contain"
          />
        </Link>

        {/* Liens centraux style maquette */}
        <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
          {MOCKUP_NAV.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all duration-200 inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-gradient-to-r from-[#0055FF] to-[#0077FF] text-white shadow-[0_4px_14px_rgba(0,85,255,0.35)]'
                    : 'text-slate-700 hover:text-[#0055FF] hover:bg-blue-50/70'
                }`}
              >
                {link.isHome && <Home size={14} className={active ? 'text-white' : 'text-[#0055FF]'} />}
                <span>{link.label}</span>
                {link.hasDropdown && <ChevronDown size={14} className="opacity-70" />}
              </Link>
            )
          })}
        </nav>

        {/* Bouton Demander un devis avec fusée */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#0055FF] to-[#0088FF] text-white font-semibold text-[13.5px] shadow-[0_6px_20px_rgba(0,85,255,0.38)] hover:shadow-[0_8px_25px_rgba(0,85,255,0.55)] hover:-translate-y-0.5 transition-all"
          >
            <Rocket size={15} />
            <span>Demander un devis</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Bouton Mobile */}
        <button
          className="lg:hidden w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055FF]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer' : 'Menu'}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="pointer-events-auto lg:hidden mt-2.5 rounded-3xl bg-white border border-blue-100 p-5 shadow-2xl"
          >
            <nav className="flex flex-col gap-1.5">
              {MOCKUP_NAV.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-4 py-3 rounded-2xl font-display text-sm font-semibold flex items-center justify-between transition-colors ${
                      active
                        ? 'bg-[#0055FF] text-white'
                        : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {link.isHome && <Home size={15} />}
                      {link.label}
                    </span>
                    <ArrowRight size={15} />
                  </Link>
                )
              })}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#0055FF] to-[#0088FF] text-white font-semibold text-sm shadow-lg"
              >
                <Rocket size={15} />
                <span>Demander un devis</span>
                <ArrowRight size={15} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
