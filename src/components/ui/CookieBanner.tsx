'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const STORAGE_KEY = 'te3coms_cookie_consent'
export const OPEN_EVENT = 'te3coms:open-cookie-banner'

/** Lit le choix du visiteur (null = pas encore répondu) */
export function getCookieConsent(): 'accepted' | 'refused' | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    return v === 'accepted' || v === 'refused' ? v : null
  } catch {
    return null
  }
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(getCookieConsent() === null)
    const reopen = () => setVisible(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  function choose(value: 'accepted' | 'refused') {
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {}
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Gestion des cookies"
      className="fixed left-5 right-5 bottom-5 md:left-8 md:right-auto md:max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-lg z-[12000] shadow-none"
    >
      <p className="text-sm text-slate-500 leading-relaxed mb-4">
        Ce site n&apos;utilise que des cookies nécessaires à son fonctionnement. Si nous ajoutons un
        jour des outils de mesure d&apos;audience, ils ne seront activés qu&apos;avec votre accord.{' '}
        <Link href="/confidentialite" className="underline hover:text-slate-900">
          En savoir plus
        </Link>
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => choose('refused')}
          className="flex-1 py-2.5 border border-slate-200 font-mono text-[10px] uppercase tracking-widest text-slate-600 hover:bg-slate-50"
        >
          Refuser
        </button>
        <button
          onClick={() => choose('accepted')}
          className="flex-1 py-2.5 bg-slate-900 text-white font-mono text-[10px] uppercase tracking-widest hover:bg-[#0055FF]"
        >
          Accepter
        </button>
      </div>
    </div>
  )
}
