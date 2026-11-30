'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  Handshake,
  Headset,
  Rocket,
  ShieldCheck,
  Zap,
} from 'lucide-react'

const TRUST_BADGES = [
  { icon: ShieldCheck, line1: 'Qualité', line2: 'garantie' },
  { icon: Headset, line1: 'Support', line2: 'réactif' },
  { icon: Zap, line1: 'Livraison', line2: 'rapide' },
  { icon: Handshake, line1: 'Partenaire', line2: 'de confiance' },
]

export default function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-24 md:pb-32 overflow-hidden bg-[#021242] text-white min-h-[620px] lg:min-h-[680px] flex items-center">
      {/* Vraie image de bannière fournie par l'utilisateur (rendu HD sans recompression Next.js) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/screenshots/hero-banner-bg.jpg"
          alt="Bannière TE3COMS Agence Web"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-right md:object-center scale-[1.02] [image-rendering:auto]"
        />
        {/* Voile léger uniquement sur mobile pour garder le texte 100% lisible par-dessus le laptop */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#02103A]/95 via-[#02154A]/80 to-transparent lg:from-transparent lg:via-transparent lg:to-transparent" />
      </div>

      <div className="container-wide relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Colonne Gauche : Textes & Boutons interactifs placés exactement sur la zone bleue gauche de la bannière */}
          <div className="lg:col-span-7 xl:col-span-6 pt-2">
            {/* Badge Pilule Verre Dépoli */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#072366]/80 backdrop-blur-md border border-blue-400/30 mb-5 shadow-md">
              <Zap size={14} className="text-amber-400 fill-amber-400 shrink-0" />
              <span className="text-xs md:text-[13px] font-medium text-blue-50 tracking-wide">
                Agence Web &amp; Solutions Numériques
              </span>
            </div>

            {/* Titre Principal */}
            <h1 className="font-display text-[2.4rem] sm:text-[3.1rem] md:text-[3.6rem] xl:text-[3.9rem] font-extrabold tracking-tight leading-[1.06] mb-5 text-white drop-shadow-sm">
              Donnez vie à vos idées <br />
              avec{' '}
              <span className="bg-gradient-to-r from-[#0099FF] via-[#00B4FF] to-[#38BDF8] bg-clip-text text-transparent">
                TE3COMS
              </span>
            </h1>

            {/* Sous-titre */}
            <p className="text-blue-100/95 text-sm sm:text-base md:text-[17px] leading-relaxed max-w-xl mb-8">
              Conception de sites web modernes, développement sur mesure, référencement SEO et solutions digitales pour faire grandir votre activité.
            </p>

            {/* CTA principal */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                href="#services"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#0099FF] text-white font-semibold text-sm shadow-[0_10px_28px_rgba(0,119,255,0.55)] hover:shadow-[0_14px_35px_rgba(0,153,255,0.75)] hover:-translate-y-0.5 transition-all border border-sky-300/40"
              >
                <Rocket size={16} />
                <span>Découvrir nos services</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* 4 Piliers de réassurance avec séparateurs verticaux */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-xl">
              {TRUST_BADGES.map((badge, i) => {
                const Icon = badge.icon
                return (
                  <div
                    key={badge.line1}
                    className={`flex items-center gap-2.5 ${
                      i < 3 ? 'sm:border-r sm:border-blue-400/25 sm:pr-3' : ''
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#0077FF]/30 border border-sky-400/35 flex items-center justify-center text-sky-300 shrink-0 shadow-sm">
                      <Icon size={18} />
                    </div>
                    <div className="text-xs leading-tight text-blue-100">
                      <p className="font-medium">{badge.line1}</p>
                      <p className="text-white font-semibold">{badge.line2}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Colonne Droite : Laisse apparaître le MacBook, l'iPhone, la plante et les 4 badges de hero-banner-bg.jpg */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-6 min-h-[380px]" />
        </div>
      </div>

    </section>
  )
}
