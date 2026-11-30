import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type ButtonProps = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline-light'
  className?: string
}

export default function Button({ href, children, variant = 'primary', className = '' }: ButtonProps) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    'outline-light': 'btn-outline-light',
  }

  return (
    <Link href={href} className={`${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  index?: string
  eyebrow: string
  title: React.ReactNode
  description?: string
  align?: 'left' | 'center'
  dark?: boolean
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'items-start'

  return (
    <div className={`flex flex-col gap-3.5 mb-12 md:mb-14 max-w-3xl ${alignClass}`}>
      <div
        className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg border border-blue-200/80 bg-blue-50/80 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        {index && (
          <span className="font-mono text-xs font-bold text-[#0055FF]">
            {index}
          </span>
        )}
        <span className="w-1.5 h-1.5 rounded-full bg-[#0055FF]" />
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0055FF]">
          {eyebrow}
        </p>
      </div>
      <h2 className="heading-lg text-slate-900">{title}</h2>
      {description && <p className="body-lg text-slate-600">{description}</p>}
    </div>
  )
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white font-semibold text-xs text-slate-700 hover:border-[#0055FF] hover:text-[#0055FF] transition-all group shrink-0 shadow-sm"
    >
      {children}
      <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  )
}
