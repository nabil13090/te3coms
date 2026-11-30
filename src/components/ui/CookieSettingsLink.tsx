'use client'

import { OPEN_EVENT } from './CookieBanner'

export default function CookieSettingsLink({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={className}
    >
      Gérer les cookies
    </button>
  )
}
