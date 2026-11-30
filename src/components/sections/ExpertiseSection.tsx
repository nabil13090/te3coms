import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  Handshake,
  Rocket,
  Star,
  Trophy,
  Users,
} from 'lucide-react'

const FIVE_SERVICES = [
  {
    title: 'Développement Web',
    desc: 'Sites vitrines, applications web sur mesure',
    href: '/services/site-web',
    image: '/screenshots/service-icon-1.png',
  },
  {
    title: 'Référencement SEO',
    desc: 'Améliorez votre visibilité sur Google',
    href: '/services/referencement-seo',
    image: '/screenshots/service-icon-2.png',
  },
  {
    title: 'Design UI/UX',
    desc: 'Des interfaces modernes et intuitives',
    href: '/services/refonte-site',
    image: '/screenshots/service-icon-3.png',
  },
  {
    title: 'Solutions Cloud',
    desc: 'Hébergement et infogérance sécurisée',
    href: '/services/creation-saas',
    image: '/screenshots/service-icon-4.png',
  },
  {
    title: 'Maintenance & Support',
    desc: 'Un accompagnement continu',
    href: '/services',
    image: '/screenshots/service-icon-5.png',
  },
]

const KPI_BAR = [
  { icon: Trophy, val: '25+', label: 'Sites réalisés', iconColor: 'text-sky-400' },
  { icon: Users, val: '98%', label: 'Clients satisfaits', iconColor: 'text-sky-400' },
  { icon: Star, val: '5.0', label: 'Avis Google', iconColor: 'text-amber-400 fill-amber-400' },
  { icon: Rocket, val: '2 à 5 sem.', label: 'Délai de livraison', iconColor: 'text-sky-400' },
]

export default function ExpertiseSection() {
  return (
    <section id="services" className="pt-4 pb-12 md:pb-16 bg-gradient-to-b from-[#F4F8FF] to-[#EBF3FF]">
      <div className="container-wide">
        {/* Titre centré avec traits bleus de chaque côté (identique à la maquette) */}
        <div className="text-center mb-9">
          <div className="inline-flex items-center gap-3 mb-1.5">
            <span className="w-8 h-[2px] bg-[#0055FF]/40 rounded-full" />
            <h2 className="font-display text-2xl md:text-[28px] font-extrabold text-slate-900">
              Nos Services
            </h2>
            <span className="w-8 h-[2px] bg-[#0055FF]/40 rounded-full" />
          </div>
          <p className="text-sm md:text-[15px] text-slate-600 font-medium">
            Une expertise complète pour tous vos projets
          </p>
        </div>

        {/* 5 Cartes blanches alignées avec les vraies icônes 3D fournies + flèche ronde bleue en bas à droite */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
          {FIVE_SERVICES.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative rounded-[22px] bg-white border border-blue-100/90 px-5 pt-5 pb-4 text-center shadow-[0_10px_30px_rgba(0,70,210,0.07)] hover:shadow-[0_16px_38px_rgba(0,85,255,0.16)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-between"
            >
              <div className="flex flex-col items-center w-full">
                {/* Vraie icône 3D fournie */}
                <div className="relative w-24 h-20 mb-2 group-hover:scale-105 transition-transform">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-contain"
                    sizes="100px"
                  />
                </div>
                <h3 className="font-display text-[15.5px] font-extrabold text-slate-900 group-hover:text-[#0055FF] transition-colors mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[180px] mb-2">
                  {item.desc}
                </p>
              </div>

              <div className="w-full flex justify-end">
                <span className="w-7 h-7 rounded-full bg-[#0055FF] text-white flex items-center justify-center shadow-md group-hover:bg-[#0088FF] transition-colors">
                  <ArrowRight size={14} strokeWidth={2.5} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Barre horizontale en capsule Bleu Marine Profond + vague Cyan à droite (identique à la capture) */}
        <div className="rounded-full bg-gradient-to-r from-[#02123A] via-[#041E58] to-[#031B4E] text-white shadow-[0_14px_35px_rgba(2,18,58,0.25)] overflow-hidden grid lg:grid-cols-12 items-center border border-blue-900/30">
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 py-4 px-4 md:px-6">
            {KPI_BAR.map((kpi) => {
              const Icon = kpi.icon
              return (
                <div key={kpi.label} className="flex items-center justify-center gap-3 px-2 py-1.5">
                  <Icon size={26} className={`${kpi.iconColor} shrink-0`} />
                  <div>
                    <p className="font-display text-xl md:text-2xl font-extrabold text-white leading-none">
                      {kpi.val}
                    </p>
                    <p className="text-[11px] text-blue-100/90 mt-1 font-medium">{kpi.label}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="lg:col-span-4 h-full bg-gradient-to-r from-[#0066FF] via-[#0088FF] to-[#00A3FF] py-4 px-6 flex items-center justify-center gap-3.5 lg:rounded-l-full shadow-[-10px_0_25px_rgba(0,102,255,0.3)]">
            <Handshake size={28} className="text-white shrink-0" />
            <p className="font-display text-xs sm:text-sm font-bold text-white leading-snug">
              Ensemble, construisons <br />
              votre réussite digitale !
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
