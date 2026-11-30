type PageHeroProps = {
  index?: string
  eyebrow: string
  title: string
  description: string
  children?: React.ReactNode
}

export default function PageHero({ index, eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative pt-28 md:pt-36 pb-14 md:pb-20 overflow-hidden bg-gradient-to-b from-[#021242] via-[#03205C] to-[#0A3A8F] text-white">
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 50% at 80% 20%, rgba(0,153,255,0.35) 0%, transparent 55%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(0,85,255,0.25) 0%, transparent 50%)',
        }}
      />
      <div className="container-wide relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-5">
            {index && (
              <span className="font-mono text-xs font-bold text-sky-300">{index}</span>
            )}
            <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-100">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-display text-[2.1rem] sm:text-[2.6rem] md:text-[3.1rem] lg:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.12] text-white mb-4">
            {title}
          </h1>
          <p className="text-base md:text-[1.08rem] text-blue-100/90 leading-[1.7] max-w-2xl">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  )
}
