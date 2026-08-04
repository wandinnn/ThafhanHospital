'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Phone,
  MessageCircle,
  User,
  ChevronDown,
  Search,
  Globe,
  ChevronRight,
  Menu,
  X,
  Activity,
} from 'lucide-react'
import { BRAND, WHATSAPP_URL } from '@/lib/constants'
import {
  informasiMenuData,
  layananMegaLinks,
  navLinks,
} from '@/data/navigation'

type MegaKey = 'layanan' | 'informasi' | null

export default function Header() {
  const [activeMega, setActiveMega] = useState<MegaKey>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="w-full">
      <div className="h-10 bg-blue-900 flex items-center px-4 lg:px-8">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/dashboard" className="text-xs font-light text-white/90 hover:text-white transition-colors">
              Pasien & Pengunjung
            </Link>
            <Link href="/services" className="text-xs font-light text-white/90 hover:text-white transition-colors">
              Perusahaan
            </Link>
            <Link href="/articles" className="text-xs font-light text-white/90 hover:text-white transition-colors">
              Healthpedia
            </Link>
          </nav>

          <div className="flex items-center space-x-4 ml-auto">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-white/90 hover:text-white transition-colors"
            >
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle size={11} strokeWidth={2.5} className="text-white" />
              </div>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/90">
              <Phone size={12} strokeWidth={2} />
              <span>Hubungi Kami</span>
              <span className="font-semibold text-white">{BRAND.hotline}</span>
            </div>

            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-white text-xs font-semibold px-3 py-1 rounded-full transition-colors"
            >
              <User size={12} />
              <span>Masuk/Daftar</span>
            </Link>

            <div className="hidden sm:flex items-center gap-1 text-xs text-white/80">
              <Globe size={12} />
              <span>ID / EN</span>
              <ChevronDown size={10} />
            </div>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
                <Activity size={18} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-black text-blue-900 tracking-tight">
                Thafhan<span className="text-teal-500">Hospital</span>
              </span>
            </Link>

            <nav className="hidden xl:flex items-center space-x-1">
              {navLinks.map((link) =>
                link.megaKey ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setActiveMega(link.megaKey ?? null)}
                    onMouseLeave={() => setActiveMega(null)}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-900 rounded-lg hover:bg-slate-50 transition-all whitespace-nowrap"
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          activeMega === link.megaKey ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-900 rounded-lg hover:bg-slate-50 transition-all whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            <div className="hidden lg:flex items-center relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari di ThafhanHospital..."
                className="rounded-full bg-slate-100 border border-slate-200 px-5 py-1.5 pr-10 text-sm w-56 text-slate-700 font-normal focus:border-emerald-400 transition-colors"
              />
              <Search size={15} className="absolute right-3.5 text-emerald-500" strokeWidth={2.5} />
            </div>

            <button
              type="button"
              className="xl:hidden p-2 text-slate-700 hover:text-blue-900"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {activeMega === 'layanan' && (
          <div
            className="absolute w-full left-0 bg-white border-t border-slate-100 shadow-2xl rounded-b-3xl z-50 animate-fadeIn"
            onMouseEnter={() => setActiveMega('layanan')}
            onMouseLeave={() => setActiveMega(null)}
          >
            <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-4 gap-8">
              <div className="col-span-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-5 pb-2 border-b border-slate-100">
                  Medical Check Up
                </h3>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                  {layananMegaLinks.mcu.map((link) => (
                    <Link
                      key={link}
                      href="/services"
                      className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                    >
                      <ChevronRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500"
                      />
                      {link}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-5 pb-2 border-b border-slate-100">
                  Diagnostik
                </h3>
                {layananMegaLinks.diagnostik.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                  >
                    <ChevronRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500"
                    />
                    {link.label}
                  </Link>
                ))}

                <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mt-6 mb-4 pb-2 border-b border-slate-100">
                  Thafhan Homecare
                </h3>
                <Link
                  href="/services"
                  className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                >
                  <ChevronRight
                    size={12}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500"
                  />
                  Thafhan Homecare Service Portal
                </Link>
              </div>

              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-5 pb-2 border-b border-slate-100">
                  Lainnya
                </h3>
                {layananMegaLinks.lainnya.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                  >
                    <ChevronRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500"
                    />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeMega === 'informasi' && (
          <div
            className="absolute w-full left-0 bg-white border-t border-slate-100 shadow-2xl rounded-b-3xl z-50 animate-fadeIn"
            onMouseEnter={() => setActiveMega('informasi')}
            onMouseLeave={() => setActiveMega(null)}
          >
            <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-3 gap-8">
              {informasiMenuData.map((col) => (
                <div key={col.title}>
                  <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-5 pb-2 border-b border-slate-100">
                    {col.title}
                  </h3>
                  <div className="flex flex-col">
                    {col.links.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                      >
                        <ChevronRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500"
                        />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-slate-100 py-4 px-4 animate-fadeIn max-h-[70vh] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-3 text-sm font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg transition-all"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/dashboard"
                className="px-4 py-3 text-sm font-medium text-blue-900 hover:bg-blue-50 rounded-lg transition-all"
                onClick={() => setMobileOpen(false)}
              >
                Portal Pasien
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
