'use client'

import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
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
  Calendar,
} from 'lucide-react'
import BrandLogo from '@/components/branding/BrandLogo'
import { BRAND, WHATSAPP_URL } from '@/lib/constants'
import {
  informasiMenuData,
  layananMegaLinks,
  navLinks,
} from '@/data/navigation'

type MegaKey = 'layanan' | 'informasi' | null
type MobileSection = 'layanan' | 'informasi' | null

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [activeMega, setActiveMega] = useState<MegaKey>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<MobileSection>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileSearch, setMobileSearch] = useState('')
  const [authName, setAuthName] = useState<string | null>(null)

  useEffect(() => {
    setMobileOpen(false)
    setMobileSection(null)
    setActiveMega(null)
  }, [pathname])

  useEffect(() => {
    let cancelled = false
    async function loadAuth() {
      try {
        const res = await fetch('/api/auth/me')
        if (!res.ok) {
          if (!cancelled) setAuthName(null)
          return
        }
        const data = await res.json()
        if (!cancelled) setAuthName(data.patient?.name?.split(' ')[0] ?? null)
      } catch {
        if (!cancelled) setAuthName(null)
      }
    }
    loadAuth()
    return () => {
      cancelled = true
    }
  }, [pathname])

  const closeMobile = () => {
    setMobileOpen(false)
    setMobileSection(null)
  }

  const toggleMobileSection = (section: Exclude<MobileSection, null>) => {
    setMobileSection((prev) => (prev === section ? null : section))
  }

  const submitSearch = (e: FormEvent, query: string) => {
    e.preventDefault()
    const q = query.trim()
    const href = q ? `/find-doctor?q=${encodeURIComponent(q)}` : '/find-doctor'
    closeMobile()
    router.push(href)
  }

  const navItemClass = (href: string, extra = '') => {
    const active = isActivePath(pathname, href)
    return [
      'px-3 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap',
      active
        ? 'text-blue-900 bg-blue-50'
        : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50',
      extra,
    ].join(' ')
  }

  return (
    <header className="w-full">
      {/* Top utility bar */}
      <div className="h-10 bg-blue-900 flex items-center px-4 lg:px-8">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/dashboard"
              className="text-xs font-light text-white/90 hover:text-white transition-colors"
            >
              Pasien & Pengunjung
            </Link>
            <Link
              href="/services"
              className="text-xs font-light text-white/90 hover:text-white transition-colors"
            >
              Perusahaan
            </Link>
            <Link
              href="/articles"
              className="text-xs font-light text-white/90 hover:text-white transition-colors"
            >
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

            <a
              href="tel:1500911"
              className="hidden sm:flex items-center gap-1.5 text-xs text-white/90 hover:text-white transition-colors"
            >
              <Phone size={12} strokeWidth={2} />
              <span>Hubungi Kami</span>
              <span className="font-semibold text-white">{BRAND.hotline}</span>
            </a>

            <Link
              href={authName ? '/dashboard' : '/login'}
              className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-white text-xs font-semibold px-3 py-1 rounded-full transition-colors"
            >
              <User size={12} />
              <span>{authName ? `Halo, ${authName}` : 'Masuk/Daftar'}</span>
            </Link>

            <div className="hidden sm:flex items-center gap-1 text-xs text-white/80">
              <Globe size={12} />
              <span>ID / EN</span>
              <ChevronDown size={10} />
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky nav */}
      <div className="sticky top-0 z-50 relative bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <BrandLogo
                size={38}
                priority
                className="rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-slate-100"
              />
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
                      className={[
                        'flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap',
                        activeMega === link.megaKey || isActivePath(pathname, link.href)
                          ? 'text-blue-900 bg-blue-50'
                          : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50',
                      ].join(' ')}
                      aria-expanded={activeMega === link.megaKey}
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
                    className={navItemClass(link.href)}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            <form
              onSubmit={(e) => submitSearch(e, searchQuery)}
              className="hidden lg:flex items-center relative"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari dokter..."
                aria-label="Cari dokter"
                className="rounded-full bg-slate-100 border border-slate-200 px-5 py-1.5 pr-10 text-sm w-56 text-slate-700 font-normal focus:border-emerald-400 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-3 text-emerald-500 hover:text-emerald-600"
                aria-label="Kirim pencarian"
              >
                <Search size={15} strokeWidth={2.5} />
              </button>
            </form>

            <button
              type="button"
              className="xl:hidden p-2 text-slate-700 hover:text-blue-900"
              onClick={() => {
                setMobileOpen((open) => !open)
                setActiveMega(null)
              }}
              aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop mega: Layanan */}
        {activeMega === 'layanan' && (
          <div
            className="hidden xl:block absolute w-full left-0 bg-white border-t border-slate-100 shadow-2xl rounded-b-3xl z-50 animate-fadeIn"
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

        {/* Desktop mega: Informasi */}
        {activeMega === 'informasi' && (
          <div
            className="hidden xl:block absolute w-full left-0 bg-white border-t border-slate-100 shadow-2xl rounded-b-3xl z-50 animate-fadeIn"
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

        {/* Mobile panel */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-slate-100 py-4 px-4 animate-fadeIn max-h-[min(78vh,640px)] overflow-y-auto shadow-lg">
            {/* Patient shortcuts */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <Link
                href="/find-doctor"
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-3 py-3 rounded-xl transition-colors"
              >
                <Search size={14} />
                Cari Dokter
              </Link>
              <Link
                href="/appointments/new"
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-white text-xs font-bold px-3 py-3 rounded-xl transition-colors"
              >
                <Calendar size={14} />
                Buat Janji
              </Link>
            </div>

            {/* Mobile search */}
            <form
              onSubmit={(e) => submitSearch(e, mobileSearch)}
              className="relative mb-4"
            >
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={mobileSearch}
                onChange={(e) => setMobileSearch(e.target.value)}
                placeholder="Cari nama dokter..."
                className="w-full rounded-xl bg-slate-100 border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-slate-700 focus:border-emerald-400 transition-colors"
              />
            </form>

            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                if (link.megaKey === 'layanan') {
                  const open = mobileSection === 'layanan'
                  return (
                    <div key={link.label} className="rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleMobileSection('layanan')}
                        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg transition-all"
                        aria-expanded={open}
                      >
                        {link.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${open ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {open && (
                        <div className="px-2 pb-3 space-y-3">
                          <div>
                            <p className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-blue-900/60">
                              Medical Check Up
                            </p>
                            {layananMegaLinks.mcu.slice(0, 8).map((item) => (
                              <Link
                                key={item}
                                href="/services"
                                onClick={closeMobile}
                                className="block px-3 py-2 text-sm text-slate-600 hover:text-blue-900 hover:bg-slate-50 rounded-lg"
                              >
                                {item}
                              </Link>
                            ))}
                            <Link
                              href="/services"
                              onClick={closeMobile}
                              className="block px-3 py-2 text-sm font-semibold text-teal-600 hover:bg-teal-50 rounded-lg"
                            >
                              Lihat semua paket →
                            </Link>
                          </div>
                          <div>
                            <p className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-blue-900/60">
                              Diagnostik & Lainnya
                            </p>
                            {[
                              ...layananMegaLinks.diagnostik,
                              { label: 'Homecare', href: '/services' },
                              ...layananMegaLinks.lainnya,
                            ].map((item) => (
                              <Link
                                key={item.label}
                                href={item.href}
                                onClick={closeMobile}
                                className="block px-3 py-2 text-sm text-slate-600 hover:text-blue-900 hover:bg-slate-50 rounded-lg"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                }

                if (link.megaKey === 'informasi') {
                  const open = mobileSection === 'informasi'
                  return (
                    <div key={link.label} className="rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleMobileSection('informasi')}
                        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg transition-all"
                        aria-expanded={open}
                      >
                        {link.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${open ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {open && (
                        <div className="px-2 pb-3 space-y-3">
                          {informasiMenuData.map((col) => (
                            <div key={col.title}>
                              <p className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-blue-900/60">
                                {col.title}
                              </p>
                              {col.links.map((item) => (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  onClick={closeMobile}
                                  className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                                    isActivePath(pathname, item.href)
                                      ? 'text-blue-900 bg-blue-50 font-semibold'
                                      : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50'
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMobile}
                    className={`px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                      isActivePath(pathname, link.href)
                        ? 'text-blue-900 bg-blue-50'
                        : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}

              <Link
                href={authName ? '/dashboard' : '/login'}
                onClick={closeMobile}
                className={`px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                  isActivePath(pathname, authName ? '/dashboard' : '/login')
                    ? 'text-blue-900 bg-blue-50'
                    : 'text-blue-900 hover:bg-blue-50'
                }`}
              >
                {authName ? 'Portal Pasien' : 'Masuk / Daftar'}
              </Link>
            </div>

            {/* Contact row */}
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold px-3 py-2.5 rounded-xl"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
              <a
                href="tel:1500911"
                className="flex items-center justify-center gap-2 border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold px-3 py-2.5 rounded-xl"
              >
                <Phone size={14} />
                {BRAND.hotline}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
