import { MARQUEE_ITEMS } from '@/lib/data'

export default function MarqueeBar() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div className="relative overflow-hidden border-y border-slate-200 bg-white py-4">
      <div className="flex w-max animate-[marquee_30s_linear_infinite] items-center">
        {repeated.map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="mx-6 font-display text-xs md:text-sm font-semibold uppercase tracking-wider text-slate-600">
              {item}
            </span>
            <span className="text-[#0055FF] text-sm">•</span>
          </div>
        ))}
      </div>
    </div>
  )
}
