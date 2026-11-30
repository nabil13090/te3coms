import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { CONTACT } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Confidentialité, cookies & mentions légales | TE3COMS',
  description: 'Politique de confidentialité, gestion des cookies et mentions légales du site te3coms.fr.',
}

export default function ConfidentialitePage() {
  return (
    <>
      <Navbar />
      <main className="section-padding bg-slate-100">
        <article className="container-wide max-w-3xl space-y-10 text-slate-600 text-sm leading-relaxed">
          <h1 className="font-display text-3xl font-semibold text-slate-900">
            Confidentialité, cookies &amp; mentions légales
          </h1>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-900">Données du formulaire de contact</h2>
            <p>
              Les informations saisies dans le formulaire (nom, prénom, téléphone, email, message et photos) sont
              envoyées par email à TE3COMS uniquement pour répondre à votre demande de devis ou de renseignement.
              Elles ne sont ni revendues ni utilisées à des fins publicitaires, et sont conservées au maximum 3 ans
              après notre dernier échange.
            </p>
            <p>
              Conformément au RGPD, vous pouvez demander l&apos;accès, la rectification ou la suppression de vos
              données en écrivant à <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              Vous pouvez aussi saisir la CNIL (cnil.fr).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-900">Cookies</h2>
            <p>
              Ce site n&apos;utilise que des éléments techniques nécessaires à son fonctionnement, dont
              l&apos;enregistrement de votre choix concernant les cookies (stocké dans votre navigateur). Aucun outil de
              mesure d&apos;audience ni de publicité n&apos;est actif. Si cela change, ces outils ne seront activés
              qu&apos;après votre accord.
            </p>
            <p>Vous pouvez modifier votre choix à tout moment via le lien « Gérer les cookies » en bas de page.</p>
          </section>

          <section id="mentions" className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-900">Mentions légales</h2>
            <p>
              Éditeur : TE3COMS — {CONTACT.city}
              <br />
              {/* À COMPLÉTER : forme juridique, SIRET, adresse, directeur de la publication */}
              Contact : <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
            <p>
              Hébergeur : Hostinger International Ltd, 61 Lordou Vironos Street, 6023 Larnaca, Chypre —
              www.hostinger.fr
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  )
}
