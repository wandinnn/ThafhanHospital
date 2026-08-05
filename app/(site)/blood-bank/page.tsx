'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Droplet,
  CalendarDays,
  MapPin,
  HeartHandshake,
  AlertTriangle,
  ArrowRight,
  MessageCircle,
} from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'
import { HOSPITAL_BRANCHES } from '@/lib/constants'
import { bloodStatusTone, type BloodStatus } from '@/lib/blood'
import { bloodNeedMessage, buildWaUrl, donorRegisterMessage } from '@/lib/whatsapp'

type StockItem = {
  id: string
  bloodType: string
  units: number
  status: BloodStatus
  updatedAt: string
}

type BranchStock = {
  branchId: string
  branchName: string
  city: string
  stocks: StockItem[]
}

export default function BloodBankPage() {
  const [branches, setBranches] = useState<BranchStock[]>([])
  const [selectedBranch, setSelectedBranch] = useState<string>(HOSPITAL_BRANCHES[0])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const res = await fetch('/api/blood-bank')
        if (!res.ok) throw new Error('Gagal memuat stok')
        const data = await res.json()
        if (!cancelled) {
          setBranches(data.branches ?? [])
          if (data.branches?.[0]?.branchName) {
            setSelectedBranch(data.branches[0].branchName)
          }
        }
      } catch {
        if (!cancelled) setError('Tidak dapat memuat stok darah dari server.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const current = branches.find((b) => b.branchName === selectedBranch) ?? branches[0]
  const donorWa = buildWaUrl(donorRegisterMessage(selectedBranch))
  const updatedLabel = current?.stocks[0]?.updatedAt
    ? new Date(current.stocks[0].updatedAt).toLocaleString('id-ID')
    : null
  const criticalHere = (current?.stocks ?? []).filter(
    (s) => s.status === 'Kritis' || s.status === 'Terbatas'
  )
  const kritisTypes = criticalHere
    .filter((s) => s.status === 'Kritis')
    .map((s) => s.bloodType)
    .join(', ')

  return (
    <InfoPageShell
      eyebrow="Donor & Transfusi"
      title="Bank Darah ThafhanHospital"
      description="Stok golongan darah per cabang dari database lokal. Bukan realtime SIMRS — update manual. Daftar donor via WhatsApp."
      ctaHref={donorWa}
      ctaLabel="Daftar Donor via WA"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-4 mb-6 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Pilih cabang</p>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-blue-400"
          >
            {(branches.length
              ? branches.map((b) => b.branchName)
              : [...HOSPITAL_BRANCHES]
            ).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
        {updatedLabel ? (
          <p className="text-xs text-slate-400">Terakhir diperbarui: {updatedLabel}</p>
        ) : null}
      </div>

      {!loading && !error && criticalHere.length > 0 ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-rose-600 flex-shrink-0 mt-0.5" size={18} />
            <div>
              <p className="text-sm font-bold text-rose-950 mb-1">
                Alert stok {kritisTypes ? `kritis: ${kritisTypes}` : 'terbatas'}
              </p>
              <p className="text-xs text-rose-800/80">
                {criticalHere.length} golongan di {selectedBranch} perlu perhatian. Donor dapat
                mendaftar via WhatsApp.
              </p>
            </div>
          </div>
          <a
            href={donorWa}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 rounded-full flex-shrink-0"
          >
            <MessageCircle size={13} /> Daftar donor sekarang
          </a>
        </div>
      ) : null}

      {loading ? (
        <p className="text-sm text-slate-400 mb-10">Memuat stok darah...</p>
      ) : error ? (
        <p className="text-sm text-rose-600 mb-10">{error}</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {(current?.stocks ?? []).map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm text-center"
            >
              <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                <Droplet size={22} />
              </div>
              <p className="text-2xl font-black text-slate-900 mb-1">{item.bloodType}</p>
              <p className="text-xs text-slate-500 mb-2">{item.units} kantong</p>
              <span
                className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${bloodStatusTone(item.status)}`}
              >
                {item.status}
              </span>
              {(item.status === 'Kritis' || item.status === 'Terbatas') && (
                <a
                  href={buildWaUrl(bloodNeedMessage(item.bloodType, selectedBranch))}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-rose-600"
                >
                  <MessageCircle size={11} /> Info via WA
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <CalendarDays className="text-blue-900 mb-4" size={22} />
          <h2 className="font-bold text-slate-900 mb-2">Jadwal Donor Rutin</h2>
          <p className="text-sm text-slate-500 leading-relaxed mb-4">
            Setiap Sabtu pukul 08.00–12.00 di cabang utama. Pendaftaran walk-in atau via WhatsApp.
          </p>
          <a
            href={donorWa}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-teal-600 inline-flex items-center gap-1"
          >
            Daftar donor <ArrowRight size={13} />
          </a>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <MapPin className="text-blue-900 mb-4" size={22} />
          <h2 className="font-bold text-slate-900 mb-2">Lokasi Layanan</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            {HOSPITAL_BRANCHES.map((branch) => (
              <li key={branch}>{branch}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <HeartHandshake className="text-blue-900 mb-4" size={22} />
          <h2 className="font-bold text-slate-900 mb-2">Syarat Donor</h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-4">
            <li>Usia 17–65 tahun</li>
            <li>Berat badan minimal 45 kg</li>
            <li>Sehat jasmani & rohani</li>
            <li>Interval donor minimal 3 bulan</li>
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex gap-3 mb-6">
        <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
        <p className="text-sm text-amber-900 leading-relaxed">
          Stok dari database lokal ThafhanHospital (update manual). Integrasi realtime SIMRS / alert
          otomatis belum aktif — gunakan WhatsApp untuk permintaan mendesak.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href={donorWa}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold bg-emerald-500 text-white hover:bg-emerald-400"
        >
          <MessageCircle size={15} /> Daftar Donor via WA
        </a>
        <Link
          href="/contact"
          className="px-4 py-2.5 rounded-full text-sm font-semibold border border-slate-200 text-slate-700 hover:border-blue-300"
        >
          Hubungi Koordinator
        </Link>
      </div>
    </InfoPageShell>
  )
}
