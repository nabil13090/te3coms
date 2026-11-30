import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, Star, User } from 'lucide-react'

const BULLETS = [
  'Expertise et expérience',
  'Solutions sur mesure',
  'Accompagnement personnalisé',
  'Support réactif',
]

export default function Values() {
  return (
    <section className="py-10 md:py-16 bg-gradient-to-b from-[#EBF3FF] to-[#F8FAFC] border-b border-blue-100">
      <div className="container-wide">
        <div className="rounded-[28px] bg-white/95 border border-blue-100 p-6 md:p-8 lg:p-10 shadow-[0_15px_45px_rgba(0,70,200,0.08)]">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Colonne Gauche : Vraie photo du bureau TE3COMS Agence Web fournie par l'utilisateur */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-blue-100 shadow-lg bg-slate-900">
                <Image
                  src="/screenshots/agency-office.jpg"
                  alt="Bureau TE3COMS Agence Web"
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
              </div>
            </div>

            {/* Colonne Centrale : Pourquoi choisir TE3COMS ? */}
            <div className="lg:col-span-5">
              <span className="inline-block px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0055FF] text-xs font-bold mb-3 shadow-sm">
                Pourquoi choisir TE3COMS ?
              </span>

              <h2 className="font-display text-2xl md:text-[30px] font-extrabold text-slate-900 leading-[1.15] mb-3">
                Une agence web <br />
                proche de <span className="text-[#0066FF]">vos ambitions</span>
              </h2>

              <p className="text-xs md:text-sm text-slate-600 leading-relaxed mb-5">
                Nous mettons notre expertise et notre passion au service de vos projets pour vous offrir des solutions digitales performantes, innovantes et durables.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                <ul className="space-y-2">
                  {BULLETS.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-xs md:text-sm font-semibold text-slate-800">
                      <CheckCircle2 size={17} className="text-[#0066FF] fill-blue-50 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/agence"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#0055FF] to-[#0088FF] text-white font-semibold text-xs md:text-sm shadow-[0_8px_22px_rgba(0,85,255,0.35)] hover:shadow-[0_10px_28px_rgba(0,85,255,0.5)] hover:-translate-y-0.5 transition-all shrink-0 w-fit"
                >
                  <span>En savoir plus</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Colonne Droite : Carte Témoignage identique à la maquette */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-[#F2F7FF] border border-blue-100/90 p-6 shadow-sm relative">
                <div className="font-display text-4xl font-extrabold text-[#0055FF] leading-none mb-2">
                  “
                </div>
                <p className="text-xs md:text-[13px] text-slate-700 italic leading-relaxed mb-5">
                  « TE3COMS a transformé notre présence en ligne. Une équipe professionnelle, à l&apos;écoute et ultra réactive ! »
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-blue-200/60">
                  <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 overflow-hidden border border-white shadow-sm">
                    <User size={22} className="text-slate-700 mt-1" />
                  </div>
                  <div>
                    <div className="flex gap-0.5 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} fill="#F59E0B" stroke="#F59E0B" />
                      ))}
                    </div>
                    <p className="text-xs font-bold text-slate-700">Client satisfait</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
