'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Package, MessageCircle, ArrowRight, Check } from 'lucide-react'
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

const PROGRESS_STEPS = [
  { key: 'PENDING', label: 'Diajukan', hint: 'Menunggu konfirmasi RS' },
  { key: 'CONFIRMED', label: 'Dikonfirmasi', hint: 'RS sudah menerima' },
  { key: 'SCHEDULED', label: 'Jadwal siap', hint: 'Tanggal MCU diatur' },
  { key: 'DONE', label: 'Selesai', hint: 'Layanan selesai' },
] as const

function formatIdr(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

function stepIndex(status: string) {
  if (status === 'CANCELLED') return -1
  const idx = PROGRESS_STEPS.findIndex((s) => s.key === status)
  return idx >= 0 ? idx : 0
}

function statusLabel(status: string) {
  if (status === 'CANCELLED') return 'Dibatalkan'
  return PROGRESS_STEPS.find((s) => s.key === status)?.label ?? status
}

function statusTone(status: string) {
  if (status === 'DONE') return 'text-emerald-700 bg-emerald-50'
  if (status === 'CANCELLED') return 'text-slate-600 bg-slate-100'
  if (status === 'CONFIRMED' || status === 'SCHEDULED') return 'text-blue-800 bg-blue-50'
  return 'text-amber-700 bg-amber-50'
}

export default function DashboardOrders() {
  const [orders, setOrders] = useState<ServiceOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [error, setError] = useState('')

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

  const markConfirmed = async (order: ServiceOrder) => {
    setError('')
    setUpdatingId(order.id)
    try {
      const res = await fetch(`/api/orders/${order.id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'CONFIRMED' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'Gagal memperbarui status')
        return
      }
      setOrders((prev) =>
        prev.map((item) => (item.id === order.id ? { ...item, status: 'CONFIRMED' } : item))
      )
    } catch {
      setError('Tidak dapat terhubung ke server')
    } finally {
      setUpdatingId(null)
    }
  }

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
  const activeStep = stepIndex(latest.status)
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
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusTone(latest.status)}`}>
          {statusLabel(latest.status)}
        </span>
      </div>

      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Kode</p>
      <p className="text-lg font-black text-slate-900 mb-2">{latest.code}</p>
      <p className="text-sm text-slate-600 mb-1">
        {latest.items.length} paket · {formatIdr(latest.totalAmount)}
      </p>
      <ul className="text-xs text-slate-500 mb-5 space-y-1">
        {latest.items.slice(0, 3).map((item) => (
          <li key={item.id}>• {item.name}</li>
        ))}
      </ul>

      {latest.status !== 'CANCELLED' ? (
        <div className="mb-5">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">
            Progress pesanan
          </p>
          <div className="grid grid-cols-4 gap-2">
            {PROGRESS_STEPS.map((step, idx) => {
              const done = activeStep > idx
              const current = activeStep === idx
              return (
                <div key={step.key} className="text-center">
                  <div
                    className={`mx-auto mb-1.5 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border ${
                      done
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : current
                          ? 'bg-amber-500 border-amber-500 text-white'
                          : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    {done ? <Check size={12} strokeWidth={3} /> : idx + 1}
                  </div>
                  <p
                    className={`text-[10px] font-bold leading-tight ${
                      current || done ? 'text-slate-800' : 'text-slate-400'
                    }`}
                  >
                    {step.label}
                  </p>
                </div>
              )
            })}
          </div>
          <p className="text-xs text-slate-500 mt-3">
            {PROGRESS_STEPS[Math.max(activeStep, 0)]?.hint}
            {latest.status === 'PENDING'
              ? ' — kirim WA ke RS, lalu tandai sudah dikonfirmasi jika sudah direspons.'
              : null}
          </p>
        </div>
      ) : null}

      {error ? <p className="text-xs text-rose-600 mb-3">{error}</p> : null}

      <div className="flex flex-wrap gap-3 mb-4">
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700"
        >
          <MessageCircle size={13} /> Konfirmasi via WA
        </a>
        {latest.status === 'PENDING' ? (
          <button
            type="button"
            onClick={() => markConfirmed(latest)}
            disabled={updatingId === latest.id}
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 disabled:opacity-50"
          >
            {updatingId === latest.id ? 'Menyimpan...' : 'Tandai sudah dikonfirmasi RS'}
          </button>
        ) : null}
        <Link href="/services" className="inline-flex items-center gap-1 text-xs font-bold text-teal-600">
          Pesan lagi <ArrowRight size={12} />
        </Link>
      </div>

      {orders.length > 1 ? (
        <div className="space-y-2 border-t border-slate-100 pt-4">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Pesanan lain</p>
          {orders.slice(1, 4).map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 text-xs text-slate-600"
            >
              <span className="font-semibold text-slate-800">{item.code}</span>
              <span className={`font-bold px-2 py-0.5 rounded-full ${statusTone(item.status)}`}>
                {statusLabel(item.status)}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
