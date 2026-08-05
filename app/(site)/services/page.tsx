'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import {
  Search, ShoppingCart, ChevronRight, ChevronLeft,
  X, Filter, Check, Home, FlaskConical, ScanLine,
  HeartPulse, Info, MoreHorizontal, MessageCircle,
} from 'lucide-react'
import { buildWaUrl, serviceOrderMessage } from '@/lib/whatsapp'

type CatalogGroup = 'mcu' | 'lab' | 'radiologi' | 'homecare'
type SortOption = 'relevan' | 'populer' | 'az' | 'price-high' | 'price-low'
type AgeFilter = 'Anak-anak' | 'Dewasa' | 'Lansia'
type GenderFilter = 'Laki-laki' | 'Perempuan' | ''

interface ServicePackage {
  id: number
  name: string
  category: CatalogGroup
  subcategory: string
  itemCount: number
  price: number
  priceFormatted: string
  isPopular: boolean
  isNew?: boolean
  tags: string[]
  icon: string
}

interface CartItem { id: number; name: string; price: number }
interface Toast { id: number; message: string }
interface ActiveFilter { label: string; key: string }

const SERVICES_DATA: ServicePackage[] = [
  { id: 1, name: 'Kanker Seluruh Tubuh (Pria) Komprehensif', category: 'mcu', subcategory: 'Skrining Kanker', itemCount: 26, price: 38000000, priceFormatted: 'Rp38.000.000', isPopular: true, tags: ['Pria', 'Dewasa'], icon: '🔬' },
  { id: 2, name: 'Skrining Hidup Sehat Basic', category: 'mcu', subcategory: 'Skrining Umum', itemCount: 11, price: 649000, priceFormatted: 'Rp649.000', isPopular: false, tags: ['Dewasa', 'Lansia'], icon: '💚' },
  { id: 3, name: 'Complete Vitamin D Screening', category: 'lab', subcategory: 'Lab Panel', itemCount: 5, price: 2226000, priceFormatted: 'Rp2.226.000', isPopular: true, tags: ['Dewasa'], icon: '☀️' },
  { id: 4, name: 'CT Calcium Scoring / CA Score', category: 'radiologi', subcategory: 'CT Scan', itemCount: 3, price: 2850000, priceFormatted: 'Rp2.850.000', isPopular: false, tags: ['Dewasa', 'Lansia'], icon: '🫀' },
  { id: 5, name: 'Paket Skrining Thalassemia', category: 'mcu', subcategory: 'Skrining Pranikah', itemCount: 8, price: 1350000, priceFormatted: 'Rp1.350.000', isPopular: true, tags: ['Dewasa'], icon: '🧬' },
  { id: 6, name: 'Fisioterapi (1x Kunjungan) - Homecare', category: 'homecare', subcategory: 'Fisioterapi', itemCount: 1, price: 450000, priceFormatted: 'Rp450.000', isPopular: false, tags: ['Dewasa', 'Lansia'], icon: '🏃' },
  { id: 7, name: 'Advanced Premium MCU Executive', category: 'mcu', subcategory: 'Advanced Premium MCU', itemCount: 42, price: 12500000, priceFormatted: 'Rp12.500.000', isPopular: true, isNew: true, tags: ['Dewasa', 'Lansia'], icon: '👑' },
  { id: 8, name: 'Skrining Jantung Lengkap', category: 'mcu', subcategory: 'Skrining Jantung', itemCount: 18, price: 3750000, priceFormatted: 'Rp3.750.000', isPopular: false, tags: ['Dewasa', 'Lansia'], icon: '❤️' },
  { id: 9, name: 'MRI Brain Non-Contrast', category: 'radiologi', subcategory: 'MRI / MRA', itemCount: 1, price: 4200000, priceFormatted: 'Rp4.200.000', isPopular: true, tags: ['Dewasa'], icon: '🧠' },
  { id: 10, name: 'Cek Darah Lengkap + Gula Darah', category: 'lab', subcategory: 'Lab Panel', itemCount: 12, price: 185000, priceFormatted: 'Rp185.000', isPopular: false, tags: ['Dewasa', 'Lansia', 'Anak-anak'], icon: '💉' },
  { id: 11, name: 'Immune Booster Homecare Package', category: 'homecare', subcategory: 'Immune Booster', itemCount: 4, price: 890000, priceFormatted: 'Rp890.000', isPopular: true, isNew: true, tags: ['Dewasa', 'Lansia'], icon: '🛡️' },
  { id: 12, name: 'Skrining Prakerja Komprehensif', category: 'mcu', subcategory: 'Skrining Prakerja', itemCount: 9, price: 525000, priceFormatted: 'Rp525.000', isPopular: false, tags: ['Dewasa'], icon: '💼' },
]

const SUBCATEGORIES: Record<CatalogGroup, string[]> = {
  mcu: ['Skrining Kanker', 'Skrining Jantung', 'Aplikasi Visa', 'Vaksinasi', 'Skrining Pelari', 'Advanced Premium MCU', 'Skrining Pranikah'],
  lab: ['Cek Darah Lengkap', 'Panel Hormon', 'Vitamin & Mineral', 'Imunologi', 'Hepatitis Panel', 'Penyakit Infeksi'],
  radiologi: ['CT Scan', 'MRI / MRA', 'Rontgen / X-Ray', 'USG', 'Tumor/Kanker', 'Tulang/Ortopedi', 'Kanker Payudara'],
  homecare: ['Homecare Prima', 'Immune Booster', 'Fisioterapi', 'Kunjungan Dokter Umum', 'Diet Cair'],
}

const CATALOG_TABS: { key: CatalogGroup; label: string; icon: React.ReactNode }[] = [
  { key: 'mcu', label: 'Medical Check-Up', icon: <HeartPulse size={15} /> },
  { key: 'lab', label: 'Lab', icon: <FlaskConical size={15} /> },
  { key: 'radiologi', label: 'Radiologi', icon: <ScanLine size={15} /> },
  { key: 'homecare', label: 'Thafhan Homecare', icon: <Home size={15} /> },
]

function ToastNotification({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: number) => void }) {
  return (
    <div className="fixed top-20 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((t) => (
        <div key={t.id} className="bg-emerald-600 text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-fadeIn">
          <Check size={15} />
          {t.message}
          <button onClick={() => onRemove(t.id)} className="ml-2 opacity-70 hover:opacity-100"><X size={13} /></button>
        </div>
      ))}
    </div>
  )
}

export default function ServicesPage() {
  const [activeCatalogGroup, setActiveCatalogGroup] = useState<CatalogGroup>('mcu')
  const [activeSubcategory, setActiveSubcategory] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')
  const [ageFilters, setAgeFilters] = useState<AgeFilter[]>([])
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('')
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('relevan')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [toasts, setToasts] = useState<Toast[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutDone, setCheckoutDone] = useState(false)
  const [orderCode, setOrderCode] = useState('')
  const [orderWa, setOrderWa] = useState('')
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addToCart = useCallback((pkg: ServicePackage) => {
    setCartItems((prev) => {
      if (prev.find((c) => c.id === pkg.id)) return prev
      return [...prev, { id: pkg.id, name: pkg.name, price: pkg.price }]
    })
    setCartOpen(true)
    setCheckoutDone(false)
    setOrderCode('')
    setOrderWa('')
    setCheckoutError('')
    const toastId = Date.now()
    setToasts((prev) => [...prev, { id: toastId, message: `${pkg.name.substring(0, 30)}... ditambahkan` }])
    setTimeout(() => removeToast(toastId), 3500)
  }, [removeToast])

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((c) => c.id !== id))
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0)
  const formatIdr = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)

  const submitCheckout = async () => {
    if (cartItems.length === 0 || checkoutLoading) return
    setCheckoutLoading(true)
    setCheckoutError('')

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cartItems }),
      })

      if (res.status === 401) {
        window.location.href = `/login?next=${encodeURIComponent('/services')}`
        return
      }

      const data = await res.json()
      if (!res.ok) {
        setCheckoutError(data.error || 'Gagal mengajukan pesanan')
        return
      }

      const wa = buildWaUrl(
        serviceOrderMessage({
          code: data.order.code,
          totalFormatted: formatIdr(data.order.totalAmount),
          items: data.order.items.map((i: CartItem) => i.name),
        })
      )

      setOrderCode(data.order.code)
      setOrderWa(wa)
      setCheckoutDone(true)
      setCartItems([])
      const toastId = Date.now()
      setToasts((prev) => [
        ...prev,
        { id: toastId, message: `Pesanan ${data.order.code} tersimpan (PENDING)` },
      ])
      setTimeout(() => removeToast(toastId), 4500)
    } catch {
      setCheckoutError('Tidak dapat terhubung ke server')
    } finally {
      setCheckoutLoading(false)
    }
  }

  const resetFilters = () => {
    setAgeFilters([]); setGenderFilter(''); setPriceMin(''); setPriceMax('')
    setSortBy('relevan'); setActiveSubcategory(''); setSearchQuery('')
  }

  const toggleAgeFilter = (age: AgeFilter) =>
    setAgeFilters((prev) => prev.includes(age) ? prev.filter((a) => a !== age) : [...prev, age])

  const removeActiveFilter = (key: string) => {
    if (key.startsWith('age-')) setAgeFilters((prev) => prev.filter((a) => a !== key.replace('age-', '') as AgeFilter))
    else if (key === 'gender') setGenderFilter('')
    else if (key === 'subcategory') setActiveSubcategory('')
  }

  const activeFilterTags: ActiveFilter[] = [
    ...(activeSubcategory ? [{ label: activeSubcategory, key: 'subcategory' }] : []),
    ...ageFilters.map((a) => ({ label: a, key: `age-${a}` })),
    ...(genderFilter ? [{ label: genderFilter, key: 'gender' }] : []),
  ]

  const filteredServices = SERVICES_DATA
    .filter((s) => {
      if (s.category !== activeCatalogGroup) return false
      if (activeSubcategory && s.subcategory !== activeSubcategory) return false
      if (searchQuery && !s.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
      if (ageFilters.length > 0 && !ageFilters.some((a) => s.tags.includes(a))) return false
      if (genderFilter && !s.tags.includes(genderFilter)) return false
      if (priceMin && s.price < parseInt(priceMin.replace(/\D/g, ''), 10)) return false
      if (priceMax && s.price > parseInt(priceMax.replace(/\D/g, ''), 10)) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'az') return a.name.localeCompare(b.name)
      if (sortBy === 'price-high') return b.price - a.price
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'populer') return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0)
      return 0
    })

  const catalogLabel: Record<CatalogGroup, string> = {
    mcu: 'Layanan Medical Check Up', lab: 'Layanan Laboratorium',
    radiologi: 'Layanan Radiologi', homecare: 'Thafhan Homecare',
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <ToastNotification toasts={toasts} onRemove={removeToast} />

      {cartItems.length > 0 && (
        <div className="fixed top-20 right-4 z-50 w-[min(100%-2rem,22rem)]">
          <button
            type="button"
            onClick={() => setCartOpen((o) => !o)}
            className="w-full bg-white border border-slate-200 rounded-xl shadow-xl px-4 py-2.5 flex items-center gap-2"
          >
            <ShoppingCart size={16} className="text-blue-900" />
            <span className="text-sm font-bold text-slate-800 flex-1 text-left">
              Keranjang · {cartItems.length} item
            </span>
            <span className="text-xs font-black text-blue-900">{formatIdr(cartTotal)}</span>
          </button>

          {cartOpen && (
            <div className="mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 animate-fadeIn">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-slate-900">Ringkasan Pesanan</h3>
                <button type="button" onClick={() => setCartOpen(false)} className="text-slate-400 hover:text-slate-700">
                  <X size={16} />
                </button>
              </div>
              <ul className="space-y-2 max-h-48 overflow-y-auto mb-3">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-start justify-between gap-2 text-xs">
                    <span className="text-slate-700 font-medium leading-snug">{item.name}</span>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-slate-900">{formatIdr(item.price)}</p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-rose-500 hover:underline"
                      >
                        Hapus
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 mb-3">
                <span className="text-xs font-semibold text-slate-500">Estimasi total</span>
                <span className="text-sm font-black text-blue-900">{formatIdr(cartTotal)}</span>
              </div>
              {checkoutError ? (
                <p className="text-xs text-rose-600 mb-3">{checkoutError}</p>
              ) : null}
              {checkoutDone ? (
                <div className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-xl p-3 mb-3 space-y-2">
                  <p className="font-bold">Pesanan PENDING tersimpan{orderCode ? `: ${orderCode}` : ''}.</p>
                  <p>Belum ada Midtrans — konfirmasi jadwal & pembayaran via WhatsApp.</p>
                  {orderWa ? (
                    <a
                      href={orderWa}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-emerald-700"
                    >
                      <MessageCircle size={13} /> Konfirmasi via WA
                    </a>
                  ) : null}
                  <Link href="/dashboard" className="block font-semibold text-blue-900">
                    Lihat di Portal Pasien →
                  </Link>
                </div>
              ) : null}
              <button
                type="button"
                onClick={submitCheckout}
                disabled={checkoutLoading || cartItems.length === 0}
                className="w-full bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-white text-sm font-bold py-2.5 rounded-xl transition-colors"
              >
                {checkoutLoading ? 'Menyimpan...' : 'Ajukan Pesanan (PENDING)'}
              </button>
              <Link
                href="/appointments/new"
                className="mt-2 block text-center text-xs font-semibold text-blue-900 hover:underline"
              >
                Atau buat janji konsultasi dulu
              </Link>
            </div>
          )}
        </div>
      )}

      <div className="bg-white border-b border-slate-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                <Link href="/" className="hover:text-blue-900">Beranda</Link>
                <ChevronRight size={12} />
                <span className="text-slate-600 font-medium">{activeSubcategory || 'Semua Paket ' + catalogLabel[activeCatalogGroup]}</span>
              </p>
              <h1 className="text-xl font-black text-slate-900">{activeSubcategory || catalogLabel[activeCatalogGroup]}</h1>
            </div>
            <div className="relative w-full sm:w-80">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Cari nama paket...`}
                className="w-full rounded-xl bg-white border border-slate-200 pl-9 pr-4 py-2 text-sm focus:border-blue-900 transition-colors"
              />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {SUBCATEGORIES[activeCatalogGroup].map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubcategory(activeSubcategory === sub ? '' : sub)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeSubcategory === sub ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-900 hover:text-blue-900'
                }`}
              >
                {sub}
              </button>
            ))}
            <button className="flex-shrink-0 flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-semibold border border-slate-200 text-slate-500 hover:border-blue-900 hover:text-blue-900 transition-all">
              <MoreHorizontal size={13} /> Lihat Lebih Banyak
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <div className="flex gap-8">
          <aside className={`w-64 flex-shrink-0 ${sidebarOpen ? 'fixed inset-0 z-50 bg-white overflow-y-auto p-6' : 'hidden lg:block'}`}>
            {sidebarOpen && (
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-black text-slate-900">Filter</h3>
                <button onClick={() => setSidebarOpen(false)}><X size={20} className="text-slate-600" /></button>
              </div>
            )}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden sticky top-44">
              {/* Group A: Catalog Type */}
              <div className="p-5 border-b border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Tipe Layanan</h4>
                <div className="space-y-1">
                  {CATALOG_TABS.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => { setActiveCatalogGroup(tab.key); setActiveSubcategory(''); setCurrentPage(1) }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        activeCatalogGroup === tab.key ? 'bg-blue-900 text-white' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-900'
                      }`}
                    >
                      {tab.icon} {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              {/* Group B: Usia */}
              <div className="p-5 border-b border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Usia</h4>
                <div className="space-y-2">
                  {(['Anak-anak', 'Dewasa', 'Lansia'] as AgeFilter[]).map((age) => (
                    <label key={age} className="flex items-center gap-2.5 cursor-pointer group">
                      <div onClick={() => toggleAgeFilter(age)} className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${ageFilters.includes(age) ? 'bg-blue-900 border-blue-900' : 'border-slate-300 group-hover:border-blue-900'}`}>
                        {ageFilters.includes(age) && <Check size={10} className="text-white" strokeWidth={3} />}
                      </div>
                      <span className="text-sm text-slate-700">{age}</span>
                    </label>
                  ))}
                </div>
              </div>
              {/* Group C: Gender */}
              <div className="p-5 border-b border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Jenis Kelamin</h4>
                <div className="space-y-2">
                  {(['Laki-laki', 'Perempuan'] as GenderFilter[]).map((g) => (
                    <label key={g} className="flex items-center gap-2.5 cursor-pointer group">
                      <div onClick={() => setGenderFilter(genderFilter === g ? '' : g)} className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${genderFilter === g ? 'border-blue-900' : 'border-slate-300 group-hover:border-blue-900'}`}>
                        {genderFilter === g && <div className="w-2 h-2 bg-blue-900 rounded-full" />}
                      </div>
                      <span className="text-sm text-slate-700">{g}</span>
                    </label>
                  ))}
                </div>
              </div>
              {/* Group D: Price */}
              <div className="p-5 border-b border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Rentang Harga</h4>
                <div className="space-y-2">
                  <input type="text" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} placeholder="Rp Harga Minimal" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs focus:border-blue-900 transition-colors" />
                  <input type="text" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} placeholder="Rp Harga Maksimal" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs focus:border-blue-900 transition-colors" />
                </div>
              </div>
              {/* Group E: Sort */}
              <div className="p-5 border-b border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Urutkan Dari</h4>
                <div className="space-y-2">
                  {([
                    { value: 'relevan', label: 'Paling Relevan' },
                    { value: 'populer', label: 'Paling Populer' },
                    { value: 'az', label: 'Alfabetis A-Z' },
                    { value: 'price-high', label: 'Harga dari Tinggi ke Rendah' },
                    { value: 'price-low', label: 'Harga dari Rendah ke Tinggi' },
                  ] as { value: SortOption; label: string }[]).map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
                      <div onClick={() => setSortBy(opt.value)} className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${sortBy === opt.value ? 'border-blue-900' : 'border-slate-300 group-hover:border-blue-900'}`}>
                        {sortBy === opt.value && <div className="w-2 h-2 bg-blue-900 rounded-full" />}
                      </div>
                      <span className="text-xs text-slate-700">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <button onClick={resetFilters} className="w-full border-2 border-slate-200 text-slate-600 text-sm font-bold py-2.5 rounded-xl hover:border-blue-900 hover:text-blue-900 transition-all">
                  Reset Filter
                </button>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {activeSubcategory || 'Semua Layanan'} <span className="text-slate-400 font-normal">({filteredServices.length})</span>
                </h2>
                {activeFilterTags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {activeFilterTags.map((f) => (
                      <button key={f.key} onClick={() => removeActiveFilter(f.key)} className="flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full hover:border-red-400 hover:text-red-500 transition-all">
                        {f.label} <X size={11} />
                      </button>
                    ))}
                    <button onClick={resetFilters} className="text-xs text-blue-900 font-semibold hover:underline">Hapus Semua</button>
                  </div>
                )}
              </div>
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 text-sm font-semibold px-3 py-2 rounded-xl">
                <Filter size={14} /> Filter
              </button>
            </div>

            {filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
                {filteredServices.map((pkg) => (
                  <ServiceCard key={pkg.id} pkg={pkg} onAddToCart={addToCart} inCart={cartItems.some((c) => c.id === pkg.id)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
                <Search size={32} className="text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-slate-600 mb-1">Tidak ada hasil</h3>
                <p className="text-sm text-slate-400">Coba ubah filter atau kata kunci pencarian</p>
                <button onClick={resetFilters} className="mt-4 text-sm text-blue-900 font-semibold hover:underline">Reset Filter</button>
              </div>
            )}

            <div className="relative bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl overflow-hidden p-8 mb-8">
              <div className="relative z-10 flex-1">
                <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">Layanan Homecare</p>
                <h3 className="text-xl font-black text-white mb-2 leading-snug">Selalu berada di samping Anda untuk memberikan yang terbaik.</h3>
                <p className="text-white/70 text-sm mb-4">Anda bisa mendapatkan layanan kesehatan kami dari rumah dengan nyaman.</p>
                <button onClick={() => setActiveCatalogGroup('homecare')} className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all">
                  Jelajahi Layanan Homecare <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <button className="w-9 h-9 border border-slate-200 bg-white rounded-lg flex items-center justify-center text-slate-500 hover:border-blue-900 hover:text-blue-900 transition-all">
                <ChevronLeft size={15} />
              </button>
              {[1, 2, 3, '...', 8].map((p, i) => (
                <button key={i} onClick={() => typeof p === 'number' && setCurrentPage(p)}
                  className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${currentPage === p ? 'bg-blue-900 text-white shadow-md' : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-900 hover:text-blue-900'}`}>
                  {p}
                </button>
              ))}
              <button className="w-9 h-9 border border-slate-200 bg-white rounded-lg flex items-center justify-center text-slate-500 hover:border-blue-900 hover:text-blue-900 transition-all">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ServiceCard({ pkg, onAddToCart, inCart }: { pkg: ServicePackage; onAddToCart: (p: ServicePackage) => void; inCart: boolean }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group relative flex flex-col">
      {pkg.isPopular && <div className="absolute top-0 left-0 bg-teal-600 text-white text-xs font-black uppercase px-3 py-1 rounded-br-xl tracking-wider z-10">TERPOPULER</div>}
      {pkg.isNew && <div className="absolute top-0 right-0 bg-amber-500 text-white text-xs font-black uppercase px-3 py-1 rounded-bl-xl tracking-wider z-10">BARU</div>}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-6 pt-8 flex items-center justify-between">
        <span className="text-4xl">{pkg.icon}</span>
        <button className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Info size={13} className="text-slate-500" />
        </button>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-sm font-bold text-slate-800 leading-snug mb-2 flex-1">{pkg.name}</h3>
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">{pkg.itemCount} Item</span>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">{pkg.subcategory}</span>
        </div>
        <div className="text-xl font-black text-blue-900 mb-4">{pkg.priceFormatted}</div>
        <div className="flex gap-2 mt-auto">
          <button className="flex-1 border-2 border-slate-200 text-slate-700 text-xs font-bold py-2.5 rounded-xl hover:border-blue-900 hover:text-blue-900 transition-all">Lihat Detail</button>
          <button onClick={() => onAddToCart(pkg)} disabled={inCart}
            className={`flex-1 text-xs font-black py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 ${inCart ? 'bg-emerald-500 text-white cursor-default' : 'bg-blue-900 hover:bg-blue-800 text-white'}`}>
            {inCart ? <><Check size={12} strokeWidth={3} />Ditambahkan</> : <><ShoppingCart size={12} />+ Keranjang</>}
          </button>
        </div>
      </div>
    </div>
  )
}