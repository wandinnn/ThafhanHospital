'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, Droplet, MessageCircle, ArrowRight } from 'lucide-react'
import { buildWaUrl, donorRegisterMessage } from '@/lib/whatsapp'
import type { BloodStatus } from '@/lib/blood'

type CriticalStock = {
  bloodType: string
  units: number
  status: BloodStatus
  branchName: string
}

export default function DashboardBloodAlert() {
  const [critical, setCritical] = useState<CriticalStock[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch('/api/blood-bank')
        if (!res.ok) {
          if (!cancelled) setLoading(false)
          return
        }
        const data = await res.json()
        const rows: CriticalStock[] = []
        for (const branch of data.branches ?? []) {
          for (const stock of branch.stocks ?? []) {
            if (stock.status === 'Kritis' || stock.status === 'Terbatas') {
              rows.push({
                bloodType: stock.bloodType,
                units: stock.units,
                status: stock.status,
                branchName: branch.branchName,
              })
            }
          }
        }
        // Prefer kritis first, then limited; max 4 cards
        rows.sort((a, b) => {
          if (a.status === b.status) return a.units - b.units
          return a.status === 'Kritis' ? -1 : 1
        })
        if (!cancelled) setCritical(rows.slice(0, 4))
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

  if (loading || critical.length === 0) return null

  const kritisCount = critical.filter((c) => c.status === 'Kritis').length
  const donorWa = buildWaUrl(donorRegisterMessage(critical[0]?.branchName))

  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 mb-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-2">
          <AlertTriangle size={18} className="text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-rose-950">Butuh donor darah</h3>
            <p className="text-xs text-rose-800/80">
              {kritisCount > 0
                ? `${kritisCount} golongan berstatus kritis`
                : 'Beberapa golongan stoknya terbatas'}
              . Update manual dari bank darah lokal — bukan SIMRS realtime.
            </p>
          </div>
        </div>
        <Link
          href="/blood-bank"
          className="inline-flex items-center gap-1 text-xs font-bold text-rose-800"
        >
          Lihat stok <ArrowRight size={12} />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {critical.map((item) => (
          <div
            key={`${item.branchName}-${item.bloodType}`}
            className="bg-white/80 border border-rose-100 rounded-xl p-3 text-center"
          >
            <Droplet size={16} className="mx-auto text-rose-500 mb-1" />
            <p className="text-lg font-black text-slate-900">{item.bloodType}</p>
            <p className="text-[11px] text-slate-500">{item.units} kantong</p>
            <p
              className={`text-[10px] font-bold mt-1 ${
                item.status === 'Kritis' ? 'text-rose-600' : 'text-amber-600'
              }`}
            >
              {item.status}
            </p>
          </div>
        ))}
      </div>

      <a
        href={donorWa}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 rounded-full transition-colors"
      >
        <MessageCircle size={13} /> Daftar donor via WhatsApp
      </a>
    </div>
  )
}
