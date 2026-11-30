import Link from 'next/link'
import { ArrowUpRight, MessageCircle, Zap } from 'lucide-react'
import { CONTACT, LANDING_OFFER } from '@/lib/data'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

export default function Cta() {
  const waUrl = buildWhatsAppUrl(
    CONTACT.whatsapp,
    'Bonjour TE3COMS, je souhaite un devis pour la création / refonte de mon site web.',
  )

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-wide">
        <div className="relative rounded-3xl p-8 md:p-12 bg-gradient-to-br from-[#0055FF] to-[#0088FF] text-white overflow-hidden shadow-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7">
              <span className="inline-block px-3 py-1 rounded-lg bg-white/15 text-white font-mono text-[10px] uppercase tracking-wider mb-4">
                Démarrer votre projet web
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
                Donnez à votre activité le site web qu&apos;elle mérite.
              </h2>
              <p className="text-blue-50 text-sm md:text-base leading-relaxed max-w-xl">
                Étude gratuite de votre projet, conseils personnalisés et proposition chiffrée sous 24h.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                href="/contact"
                className="flex items-center justify-between gap-4 px-6 py-4 rounded-xl bg-white text-[#0055FF] font-semibold text-sm hover:bg-blue-50 transition-all group shadow-md"
              >
                <span>Demander un devis gratuit</span>
                <ArrowUpRight size={18} />
              </Link>

              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-4 px-6 py-4 rounded-xl border border-white/30 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-all"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle size={17} />
                  Échanger sur WhatsApp Direct
                </span>
                <ArrowUpRight size={17} />
              </a>

              <Link
                href="/offre/landing-page"
                className="inline-flex items-center justify-center gap-1.5 text-center text-xs text-blue-100 hover:text-white transition-colors pt-1"
              >
                <Zap size={13} />
                Ou découvrir l&apos;offre Landing Page clé en main à {LANDING_OFFER.price} € HT →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
