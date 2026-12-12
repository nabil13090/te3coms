import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import { Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import ContactForm from '@/components/ui/ContactForm'
import Faq from '@/components/sections/Faq'
import { CONTACT } from '@/lib/data'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'Contact & devis gratuit sous 24 h',
  description: 'Demandez un devis ou un renseignement à TE3COMS, agence web à Marseille — réponse sous 24 h.',
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: { url: `${SITE_URL}/contact`, type: 'website', locale: 'fr_FR', siteName: 'TE3COMS' },
}

export default function ContactPage() {
  const waUrl = buildWhatsAppUrl(
    CONTACT.whatsapp,
    'Bonjour TE3COMS, je souhaite des renseignements sur vos services.',
  )

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          index="08"
          eyebrow="Contact"
          title="Parlons de votre projet."
          description="Remplissez le formulaire : votre demande nous arrive directement par email et nous vous répondons sous 24 h ouvrées. Vous préférez WhatsApp ? C'est possible aussi."
        />

        <section className="section-padding bg-[#F8FAFC] border-b border-slate-200">
          <div className="container-wide grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
            <div className="lg:col-span-2 space-y-5">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm">
                <p className="eyebrow mb-6">Coordonnées</p>
                <ul className="space-y-5">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      <MessageCircle size={16} className="text-[#0055FF]" strokeWidth={1.5} />
                    </span>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#0055FF] transition-colors pt-2 font-medium"
                    >
                      WhatsApp — réponse rapide
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      <Mail size={16} className="text-[#0055FF]" strokeWidth={1.5} />
                    </span>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="hover:text-[#0055FF] transition-colors pt-2"
                    >
                      {CONTACT.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-[#0055FF]" strokeWidth={1.5} />
                    </span>
                    <span className="pt-2">{CONTACT.city}</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      <Clock size={16} className="text-[#0055FF]" strokeWidth={1.5} />
                    </span>
                    <span className="pt-2">{CONTACT.hours}</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-[#0055FF] to-[#0088FF] text-white p-8 shadow-lg">
                <p className="font-mono text-[10px] uppercase tracking-widest text-blue-100 mb-3">
                  WhatsApp
                </p>
                <p className="text-sm text-blue-50 leading-relaxed">
                  Besoin d&apos;une réponse rapide ? Cliquez sur « Plutôt sur WhatsApp » sous le formulaire :
                  votre message s&apos;ouvre déjà rédigé dans WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Faq />
      </main>
      <Footer />
    </>
  )
}
