'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { DASHBOARD_NAV } from '@/data/patient'

export default function DashboardNav() {
  const pathname = usePathname()

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {DASHBOARD_NAV.map((item) => {
        const active =
          item.href === '/dashboard'
            ? pathname === '/dashboard'
            : pathname.startsWith(item.href)

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
              active
                ? 'bg-blue-900 text-white border-blue-900'
                : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-900'
            }`}
          >
            {item.label}
          </Link>
        )
      })}
    </div>
  )
}
