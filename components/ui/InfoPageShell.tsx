import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import type { InfoPageMeta } from '@/types'

interface InfoPageShellProps extends InfoPageMeta {
  children: React.ReactNode
  ctaHref?: string
  ctaLabel?: string
}

export default function InfoPageShell({
  eyebrow,
  title,
  description,
  children,
  ctaHref = '/appointments/new',
  ctaLabel = 'Buat Janji Temu',
}: InfoPageShellProps) {
  const isExternal = ctaHref.startsWith('http')
  const ctaClassName =
    'inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-bold px-5 py-3 rounded-full text-sm transition-colors'

  return (
    <div className="bg-slate-50">
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #0c4a6e 55%, #134e4a 100%)' }}
      >
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-16 md:py-20">
          <nav className="flex items-center gap-2 text-xs text-white/70 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
            <ChevronRight size={12} />
            <span className="text-white font-medium">{title}</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300 mb-3">{eyebrow}</p>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight max-w-3xl mb-4">
            {title}
          </h1>
          <p className="text-white/75 text-sm md:text-base leading-relaxed max-w-2xl mb-8">
            {description}
          </p>
          {isExternal ? (
            <a href={ctaHref} target="_blank" rel="noreferrer" className={ctaClassName}>
              {ctaLabel}
              <ArrowRight size={15} />
            </a>
          ) : (
            <Link href={ctaHref} className={ctaClassName}>
              {ctaLabel}
              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-12 md:py-16">{children}</section>
    </div>
  )
}
