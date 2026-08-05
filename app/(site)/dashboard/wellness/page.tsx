'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ChevronRight,
  User,
  Activity,
  FileText,
  CreditCard,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Sparkles,
  Lightbulb,
  Droplet,
} from 'lucide-react'
import DashboardNav from '@/components/layout/DashboardNav'
import DemoDataBanner from '@/components/dashboard/DemoDataBanner'

// ─── Types ────────────────────────────────────────────────────────────────────
type TabKey = 'ringkasan' | 'wellness' | 'dokumen' | 'transaksi'
type CardioRiskTier = 'Low' | 'Moderate' | 'High'

type PatientMe = {
  name: string
  mrId: string
  bloodType: string | null
  initials: string
}

interface VitalsHistoryNode {
  id: string
  date: string
  sysBP: number
  diaBP: number
  weightKg: number
  cholesterolMg: number
  bloodSugarMg: number
}

interface PredictiveOutcome {
  wellnessScore: number
  obesityTrend: string
  cardioRiskTier: CardioRiskTier
  preventiveActionItems: string[]
}

// ─── Demo Data: 6-Month Vitals History (ilustrasi) ────────────────────────────
const VITALS_HISTORY: VitalsHistoryNode[] = [
  { id: 'v1', date: 'Jan', sysBP: 118, diaBP: 76, weightKg: 72.0, cholesterolMg: 178, bloodSugarMg: 92 },
  { id: 'v2', date: 'Feb', sysBP: 121, diaBP: 78, weightKg: 72.4, cholesterolMg: 182, bloodSugarMg: 95 },
  { id: 'v3', date: 'Mar', sysBP: 126, diaBP: 82, weightKg: 73.1, cholesterolMg: 192, bloodSugarMg: 99 },
  { id: 'v4', date: 'Apr', sysBP: 131, diaBP: 85, weightKg: 73.8, cholesterolMg: 201, bloodSugarMg: 104 },
  { id: 'v5', date: 'Mei', sysBP: 134, diaBP: 87, weightKg: 74.5, cholesterolMg: 208, bloodSugarMg: 108 },
  { id: 'v6', date: 'Jun', sysBP: 137, diaBP: 89, weightKg: 75.2, cholesterolMg: 215, bloodSugarMg: 112 },
]

const TAB_ITEMS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'ringkasan', label: 'Ringkasan Medis', icon: <User size={15} /> },
  { key: 'wellness', label: 'Wellness Dashboard', icon: <Activity size={15} /> },
  { key: 'dokumen', label: 'Dokumen Lab & Radiologi', icon: <FileText size={15} /> },
  { key: 'transaksi', label: 'Riwayat Transaksi', icon: <CreditCard size={15} /> },
]

// ─── Predictive Wellness Scoring Algorithm ────────────────────────────────────
function computePredictiveOutcome(history: VitalsHistoryNode[]): PredictiveOutcome {
  const first = history[0]
  const last = history[history.length - 1]

  // Delta calculations
  const deltaBP = (last.sysBP - first.sysBP) + (last.diaBP - first.diaBP)
  const bmiProxy = (val: number) => val / Math.pow(1.70, 2) // assuming fixed height 170cm for proxy
  const deltaBMI = bmiProxy(last.weightKg) - bmiProxy(first.weightKg)
  const deltaBioChem = (last.cholesterolMg - first.cholesterolMg) + (last.bloodSugarMg - first.bloodSugarMg)

  // Score = 100 - (ΔBP × 0.4) - (ΔBMI × 0.3) - (ΔBioChem × 0.3)
  const rawScore = 100 - (deltaBP * 0.4) - (deltaBMI * 30 * 0.3) - (deltaBioChem * 0.3)
  const wellnessScore = Math.max(0, Math.min(100, Math.round(rawScore)))

  // Obesity trend
  const weightDelta = last.weightKg - first.weightKg
  const obesityTrend =
    weightDelta > 2
      ? 'Meningkat Signifikan (+' + weightDelta.toFixed(1) + ' kg dalam 6 bulan)'
      : weightDelta > 0
      ? 'Meningkat Ringan (+' + weightDelta.toFixed(1) + ' kg dalam 6 bulan)'
      : 'Stabil / Terkendali'

  // Cardio risk tier
  let cardioRiskTier: CardioRiskTier = 'Low'
  if (last.sysBP >= 140 || last.diaBP >= 90 || last.cholesterolMg >= 240) {
    cardioRiskTier = 'High'
  } else if (last.sysBP >= 120 || last.diaBP >= 80 || last.cholesterolMg >= 200) {
    cardioRiskTier = 'Moderate'
  }

  // Preventive action items
  const preventiveActionItems: string[] = [
    'Rekomendasi Personal: Kurangi konsumsi sodium 10% minggu ini, pertahankan jadwal jalan kaki 25 menit di Healing Green Garden ThafhanHospital, dan jadwalkan skrining lanjutan via Paket Skrining Jantung Lite.',
  ]

  if (last.bloodSugarMg >= 100) {
    preventiveActionItems.push(
      'Pantau asupan gula sederhana dan karbohidrat olahan; pertimbangkan konsultasi gizi klinis untuk evaluasi pola makan.'
    )
  }
  if (last.cholesterolMg >= 200) {
    preventiveActionItems.push(
      'Tingkatkan konsumsi serat dan asam lemak omega-3, kurangi makanan tinggi lemak jenuh untuk mengelola kolesterol.'
    )
  }
  if (weightDelta > 1) {
    preventiveActionItems.push(
      'Pertimbangkan evaluasi Indeks Massa Tubuh dengan Kalkulator Kesehatan ThafhanHospital secara berkala.'
    )
  }

  return { wellnessScore, obesityTrend, cardioRiskTier, preventiveActionItems }
}

// ─── Score Color Helper ────────────────────────────────────────────────────────
function getScoreColorClasses(score: number): { ring: string; text: string; bg: string } {
  if (score >= 80) return { ring: 'border-emerald-500', text: 'text-emerald-600', bg: 'bg-emerald-50' }
  if (score >= 60) return { ring: 'border-amber-500', text: 'text-amber-600', bg: 'bg-amber-50' }
  return { ring: 'border-red-500', text: 'text-red-600', bg: 'bg-red-50' }
}

const RISK_TIER_LABEL: Record<CardioRiskTier, { label: string; color: string }> = {
  Low: { label: 'Risiko Rendah', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  Moderate: { label: 'Risiko Sedang', color: 'text-amber-600 bg-amber-50 border-amber-200' },
  High: { label: 'Risiko Tinggi', color: 'text-red-600 bg-red-50 border-red-200' },
}

// ─── Micro Bar Chart Sub-Component ─────────────────────────────────────────────
function MicroBarChart({
  data,
  valueKey,
  color,
  unit,
  maxOverride,
}: {
  data: VitalsHistoryNode[]
  valueKey: keyof VitalsHistoryNode
  color: string
  unit: string
  maxOverride?: number
}) {
  const values = data.map((d) => Number(d[valueKey]))
  const maxVal = maxOverride ?? Math.max(...values) * 1.15

  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((d) => {
        const val = Number(d[valueKey])
        const heightPct = (val / maxVal) * 100
        return (
          <div key={d.id} className="flex-1 flex flex-col items-center justify-end h-full">
            <span className="text-xs font-bold text-slate-700 mb-1">{val}</span>
            <div className="w-full bg-slate-100 rounded-md overflow-hidden flex items-end" style={{ height: '100px' }}>
              <div
                className={`w-full rounded-md transition-all duration-700 ${color}`}
                style={{ height: `${heightPct}%` }}
              />
            </div>
            <span className="text-xs text-slate-400 mt-1.5">{d.date}</span>
          </div>
        )
      })}
    </div>
  )
}

// ─── Dual Bar Chart (BP: Systolic + Diastolic) ─────────────────────────────────
function DualBarChart({ data }: { data: VitalsHistoryNode[] }) {
  const maxVal = Math.max(...data.map((d) => d.sysBP)) * 1.15

  return (
    <div className="flex items-end gap-3 h-36">
      {data.map((d) => (
        <div key={d.id} className="flex-1 flex flex-col items-center justify-end h-full">
          <div className="flex items-end gap-1 w-full justify-center h-full">
            <div className="flex flex-col items-center justify-end h-full flex-1">
              <span className="text-xs font-bold text-blue-900 mb-1">{d.sysBP}</span>
              <div className="w-full bg-slate-100 rounded-t-md overflow-hidden flex items-end" style={{ height: '100px' }}>
                <div
                  className="w-full bg-blue-900 rounded-t-md transition-all duration-700"
                  style={{ height: `${(d.sysBP / maxVal) * 100}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col items-center justify-end h-full flex-1">
              <span className="text-xs font-bold text-amber-500 mb-1">{d.diaBP}</span>
              <div className="w-full bg-slate-100 rounded-t-md overflow-hidden flex items-end" style={{ height: '100px' }}>
                <div
                  className="w-full bg-amber-500 rounded-t-md transition-all duration-700"
                  style={{ height: `${(d.diaBP / maxVal) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <span className="text-xs text-slate-400 mt-1.5">{d.date}</span>
        </div>
      ))}
    </div>
  )
}

// ─── Main Page Component ───────────────────────────────────────────────────────
export default function WellnessDashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabKey>('wellness')
  const [history] = useState<VitalsHistoryNode[]>(VITALS_HISTORY)
  const [patient, setPatient] = useState<PatientMe | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch('/api/auth/me')
        if (res.status === 401) {
          router.push('/login')
          return
        }
        if (res.ok) {
          const data = await res.json()
          if (!cancelled) setPatient(data.patient)
        }
      } catch {
        if (!cancelled) router.push('/login')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [router])

  const outcome: PredictiveOutcome = useMemo(() => computePredictiveOutcome(history), [history])
  const scoreColors = getScoreColorClasses(outcome.wellnessScore)
  const riskInfo = RISK_TIER_LABEL[outcome.cardioRiskTier]

  const last = history[history.length - 1]
  const first = history[0]
  const bpTrendUp = last.sysBP > first.sysBP
  const showHypertensionWarning = last.sysBP >= 120 && last.sysBP < 140 && bpTrendUp

  if (loading || !patient) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-sm text-slate-400">Memuat wellness...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <p className="text-xs text-slate-400 flex items-center gap-1 mb-2">
            <Link href="/" className="hover:text-blue-900">
              Beranda
            </Link>
            <ChevronRight size={12} />
            <Link href="/dashboard" className="hover:text-blue-900">
              Portal Pasien
            </Link>
            <ChevronRight size={12} />
            <span className="text-slate-700 font-medium">Wellness Dashboard</span>
          </p>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
            Analitik Tren Kesehatan &amp; Prediksi Wellness Preventif
          </h1>
          <DashboardNav />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto py-12 px-4 lg:px-8">
        <aside className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden sticky top-24">
            <div className="bg-gradient-to-br from-blue-900 to-blue-700 text-white p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-28 h-28 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black uppercase tracking-widest text-blue-200">
                    ThafhanHospital
                  </span>
                  <Droplet size={16} className="text-red-300" />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0">
                    {patient.initials}
                  </div>
                  <div>
                    <p className="font-bold text-sm leading-tight">{patient.name}</p>
                    <p className="text-xs text-blue-200">No. RM: {patient.mrId}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/20 pt-3">
                  <div>
                    <p className="text-xs text-blue-200">Gol. Darah</p>
                    <p className="text-lg font-black text-red-300">{patient.bloodType || '—'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-blue-200">Wellness Score</p>
                    <p className={`text-lg font-black ${scoreColors.text}`}>{outcome.wellnessScore}%</p>
                    <p className="text-[10px] text-blue-200/80">ilustrasi</p>
                  </div>
                </div>
              </div>
            </div>

            <nav className="p-3">
              {TAB_ITEMS.map((tab) => (
                <Link
                  key={tab.key}
                  href={tab.key === 'wellness' ? '/dashboard/wellness' : '/dashboard/health-records'}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all mb-1 ${
                    activeTab === tab.key
                      ? 'bg-blue-900 text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-blue-900'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        <main className="lg:col-span-9 space-y-6">
          <DemoDataBanner>
            Skor wellness dan grafik di bawah memakai data contoh untuk demo prediksi, bukan pengukuran
            klinik Anda.
          </DemoDataBanner>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6 md:p-8">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles size={18} className="text-blue-900" />
              <h2 className="font-black text-slate-900 text-lg">Prediksi Kesehatan Personal Anda</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 flex flex-col items-center">
                <div
                  className={`w-36 h-36 rounded-full border-8 flex flex-col justify-center items-center font-black ${scoreColors.ring} ${scoreColors.bg}`}
                >
                  <span className={`text-4xl ${scoreColors.text}`}>{outcome.wellnessScore}%</span>
                  <span className="text-xs font-bold text-slate-400 mt-1">Thafhan Wellness Score</span>
                </div>
                <span
                  className={`mt-4 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${riskInfo.color}`}
                >
                  {riskInfo.label} Kardiovaskular
                </span>
              </div>

              <div className="md:col-span-8 space-y-4">
                {showHypertensionWarning && (
                  <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-4 flex items-start gap-3">
                    <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-black text-amber-800 mb-1">
                        PREDIKSI KLINIS 30 HARI KEDEPAN (ILUSTRASI)
                      </p>
                      <p className="text-sm text-amber-700">
                        Risiko Hipertensi Stadium 1 Meningkat 15% berdasarkan tren tekanan darah 6
                        bulan terakhir (data contoh).
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Tren Berat Badan
                    </p>
                    <div className="flex items-center gap-2">
                      {last.weightKg > first.weightKg ? (
                        <TrendingUp size={16} className="text-amber-500" />
                      ) : (
                        <TrendingDown size={16} className="text-emerald-500" />
                      )}
                      <p className="text-sm font-bold text-slate-800">{outcome.obesityTrend}</p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Tekanan Darah Terkini
                    </p>
                    <p className="text-sm font-bold text-slate-800">
                      {last.sysBP}/{last.diaBP} mmHg
                    </p>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb size={15} className="text-emerald-700" />
                    <p className="text-xs font-black uppercase tracking-widest text-emerald-700">
                      Rekomendasi Preventif Personal
                    </p>
                  </div>
                  <ul className="space-y-2">
                    {outcome.preventiveActionItems.map((item, idx) => (
                      <li key={idx} className="text-sm text-emerald-800 leading-relaxed flex gap-2">
                        <span className="text-emerald-500 font-black flex-shrink-0">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
              <h3 className="text-sm font-black text-slate-900 mb-1">Tren Tekanan Darah Terpantau</h3>
              <p className="text-xs text-slate-400 mb-4">
                Sistolik (navy) vs Diastolik (amber) — mmHg · contoh
              </p>
              <DualBarChart data={history} />
              <div className="flex items-center gap-4 mt-3">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="w-3 h-3 bg-blue-900 rounded-sm inline-block" />
                  Sistolik
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="w-3 h-3 bg-amber-500 rounded-sm inline-block" />
                  Diastolik
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
              <h3 className="text-sm font-black text-slate-900 mb-1">
                Fluktuasi Berat Badan &amp; Massa Tubuh
              </h3>
              <p className="text-xs text-slate-400 mb-4">Berat badan bulanan — kg · contoh</p>
              <MicroBarChart data={history} valueKey="weightKg" color="bg-teal-500" unit="kg" />
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
              <h3 className="text-sm font-black text-slate-900 mb-1">
                Metabolisme: Gula Darah &amp; Kolesterol
              </h3>
              <p className="text-xs text-slate-400 mb-4">Nilai laboratorium contoh</p>
              <div className="space-y-4">
                {[
                  { label: 'Gula Darah Puasa', value: last.bloodSugarMg, max: 140, unit: 'mg/dL', safe: 100 },
                  { label: 'Kolesterol Total', value: last.cholesterolMg, max: 280, unit: 'mg/dL', safe: 200 },
                ].map((row) => {
                  const pct = Math.min(100, (row.value / row.max) * 100)
                  const isHigh = row.value > row.safe
                  return (
                    <div key={row.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-semibold text-slate-600">{row.label}</span>
                        <span
                          className={`text-xs font-black ${isHigh ? 'text-amber-600' : 'text-emerald-600'}`}
                        >
                          {row.value} {row.unit}
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${isHigh ? 'bg-amber-500' : 'bg-emerald-500'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        Batas aman: &lt;{row.safe} {row.unit}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}