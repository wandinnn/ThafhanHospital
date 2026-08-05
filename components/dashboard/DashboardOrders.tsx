'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Package, MessageCircle, ArrowRight } from 'lucide-react'
import { buildWaUrl, serviceOrderMessage } from '@/lib/whatsapp'

type OrderItem = { id: number; name: string; price: number }
type ServiceOrder = {
  id: string
  code: string
  items: OrderItem[]
  totalAmount: number
  status: string
  createdAt: string
}

function formatIdr(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

export default function DashboardOrders() {
  const [orders, setOrders] = useState<ServiceOrder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch('/api/orders')
        if (res.ok) {
          const data = await res.json()
          if (!cancelled) setOrders(data.orders ?? [])
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6">
        <p className="text-sm text-slate-400">Memuat pesanan layanan...</p>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <Package size={18} className="text-blue-900" />
          <h3 className="font-bold text-slate-900">Pesanan MCU / Layanan</h3>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          Belum ada pesanan. Ajukan paket dari halaman Layanan — status PENDING, konfirmasi via WA.
        </p>
        <Link href="/services" className="inline-flex items-center gap-1 text-xs font-bold text-teal-600">
          Lihat layanan <ArrowRight size={12} />
        </Link>
      </div>
    )
  }

  const latest = orders[0]
  const waUrl = buildWaUrl(
    serviceOrderMessage({
      code: latest.code,
      totalFormatted: formatIdr(latest.totalAmount),
      items: latest.items.map((i) => i.name),
    })
  )

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Package size={18} className="text-blue-900" />
          <h3 className="font-bold text-slate-900">Pesanan MCU / Layanan</h3>
        </div>
        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
          {latest.status}
        </span>
      </div>

      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Kode</p>
      <p className="text-lg font-black text-slate-900 mb-2">{latest.code}</p>
      <p className="text-sm text-slate-600 mb-1">{latest.items.length} paket · {formatIdr(latest.totalAmount)}</p>
      <ul className="text-xs text-slate-500 mb-4 space-y-1">
        {latest.items.slice(0, 3).map((item) => (
          <li key={item.id}>• {item.name}</li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700"
        >
          <MessageCircle size={13} /> Konfirmasi via WA
        </a>
        <Link href="/services" className="inline-flex items-center gap-1 text-xs font-bold text-teal-600">
          Pesan lagi <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  )
}
