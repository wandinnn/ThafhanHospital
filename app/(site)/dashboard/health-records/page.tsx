'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import {
  ChevronRight,
  User,
  Droplet,
  Activity,
  FileText,
  CreditCard,
  Download,
  Loader2,
  CheckCircle2,
  X,
  TrendingUp,
} from 'lucide-react'
import DashboardNav from '@/components/layout/DashboardNav'
import { MOCK_PATIENT } from '@/data/patient'

// ─── Types ────────────────────────────────────────────────────────────────────
type TabKey = 'ringkasan' | 'vital' | 'dokumen' | 'transaksi'

interface VisitRecord {
  id: number
  date: string
  clinic: string
  doctor: string
  diagnosis: string
  hasLabResult: boolean
}

interface TransactionRecord {
  id: number
  date: string
  description: string
  amount: string
  status: 'Lunas' | 'Pending'
}

interface Toast {
  id: number
  message: string
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const PATIENT = MOCK_PATIENT

const TAB_ITEMS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'ringkasan', label: 'Ringkasan Medis', icon: <User size={15} /> },
  { key: 'vital', label: 'Tren Tanda Vital', icon: <Activity size={15} /> },
  { key: 'dokumen', label: 'Dokumen Lab & Radiologi', icon: <FileText size={15} /> },
  { key: 'transaksi', label: 'Riwayat Transaksi', icon: <CreditCard size={15} /> },
]

// Blood Pressure dataset (systolic/diastolic)
const BP_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
const SYSTOLIC = [120, 122, 135, 128, 118, 121]
const DIASTOLIC = [78, 80, 88, 82, 76, 79]

// Glucose & Cholesterol dataset
const GLUCOSE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
const GLUCOSE_VALUES = [95, 102, 110, 98, 92, 96]
const CHOLESTEROL_VALUES = [180, 195, 210, 188, 175, 182]

const VISIT_RECORDS: VisitRecord[] = [
  {
    id: 1,
    date: '14 Mei 2026',
    clinic: 'Kardiologi',
    doctor: 'dr. Bambang Harsono, Sp.JP (K)',
    diagnosis: 'Aritmia Ringan / Pemulihan Pasca PCI',
    hasLabResult: true,
  },
  {
    id: 2,
    date: '2 April 2026',
    clinic: 'Penyakit Dalam',
    doctor: 'Prof. Dr. dr. Endang Susalit, SpPD-KGH',
    diagnosis: 'Kontrol Fungsi Ginjal Rutin',
    hasLabResult: true,
  },
  {
    id: 3,
    date: '20 Februari 2026',
    clinic: 'Ortopedi (Tulang dan Traumatologi)',
    doctor: 'dr. Starifulkani Arif, Sp.OT (K) Spine',
    diagnosis: 'Evaluasi Pasca Operasi Tulang Belakang',
    hasLabResult: false,
  },
  {
    id: 4,
    date: '8 Januari 2026',
    clinic: 'Penyakit Dalam',
    doctor: 'dr. Budi Santoso, Sp.PD',
    diagnosis: 'Medical Check Up Tahunan',
    hasLabResult: true,
  },
]

const TRANSACTIONS: TransactionRecord[] = [
  { id: 1, date: '14 Mei 2026', description: 'Konsultasi Kardiologi + Lab Panel', amount: 'Rp1.250.000', status: 'Lunas' },
  { id: 2, date: '2 April 2026', description: 'Kontrol Fungsi Ginjal + Obat', amount: 'Rp685.000', status: 'Lunas' },
  { id: 3, date: '20 Februari 2026', description: 'Konsultasi Ortopedi', amount: 'Rp450.000', status: 'Lunas' },
  { id: 4, date: '8 Januari 2026', description: 'Advanced Premium MCU Executive', amount: 'Rp12.500.000', status: 'Lunas' },
]

// ─── SVG Line Chart Sub-Component (Blood Pressure) ────────────────────────────
function BloodPressureChart() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)

  const width = 600
  const height = 220
  const padding = 40
  const maxVal = 160
  const minVal = 60

  const xStep = (width - padding * 2) / (BP_MONTHS.length - 1)

  const toY = (val: number) =>
    height - padding - ((val - minVal) / (maxVal - minVal)) * (height - padding * 2)

  const buildPath = (values: number[]) =>
    values
      .map((v, i) => `${i === 0 ? 'M' : 'L'} ${padding + i * xStep} ${toY(v)}`)
      .join(' ')

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {[60, 90, 120, 150].map((val) => (
          <g key={val}>
            <line
              x1={padding}
              y1={toY(val)}
              x2={width - padding}
              y2={toY(val)}
              stroke="#f1f5f9"
              strokeWidth="1"
            />
            <text x={4} y={toY(val) + 4} fontSize="10" fill="#94a3b8">
              {val}
            </text>
          </g>
        ))}

        {/* Diastolic line */}
        <path d={buildPath(DIASTOLIC)} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
        {/* Systolic line */}
        <path d={buildPath(SYSTOLIC)} fill="none" stroke="#1e3a8a" strokeWidth="2.5" strokeLinecap="round" />

        {/* Data points + hover targets */}
        {BP_MONTHS.map((month, i) => (
          <g key={month}>
            <circle cx={padding + i * xStep} cy={toY(SYSTOLIC[i])} r="4" fill="#1e3a8a" />
            <circle cx={padding + i * xStep} cy={toY(DIASTOLIC[i])} r="4" fill="#10b981" />
            {/* Invisible hover target */}
            <rect
              x={padding + i * xStep - xStep / 2}
              y={0}
              width={xStep}
              height={height}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              style={{ cursor: 'pointer' }}
            />
            {/* X-axis label */}
            <text x={padding + i * xStep} y={height - 12} fontSize="11" fill="#64748b" textAnchor="middle">
              {month}
            </text>
            {/* Highlight vertical line on hover */}
            {hoverIdx === i && (
              <line
                x1={padding + i * xStep}
                y1={padding - 10}
                x2={padding + i * xStep}
                y2={height - padding}
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="4,3"
              />
            )}
          </g>
        ))}
      </svg>

      {/* Tooltip */}
      {hoverIdx !== null && (
        <div className="absolute top-2 right-2 bg-blue-950 text-white rounded-xl px-4 py-2.5 shadow-xl text-xs animate-fadeIn">
          <p className="font-black mb-1">{BP_MONTHS[hoverIdx]} 2026</p>
          <p className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-blue-400 rounded-full inline-block" />
            Sistolik: <strong>{SYSTOLIC[hoverIdx]} mmHg</strong>
          </p>
          <p className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full inline-block" />
            Diastolik: <strong>{DIASTOLIC[hoverIdx]} mmHg</strong>
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-4 mt-2">
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <span className="w-3 h-0.5 bg-blue-900 inline-block" />
          Sistolik
        </span>
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <span className="w-3 h-0.5 bg-emerald-500 inline-block" />
          Diastolik
        </span>
      </div>
    </div>
  )
}

// ─── SVG Bar Chart Sub-Component (Glucose & Cholesterol) ──────────────────────
function GlucoseCholesterolChart() {
  const [activeMetric, setActiveMetric] = useState<'glucose' | 'cholesterol'>('glucose')
  const values = activeMetric === 'glucose' ? GLUCOSE_VALUES : CHOLESTEROL_VALUES
  const safeThreshold = activeMetric === 'glucose' ? 100 : 200
  const maxVal = activeMetric === 'glucose' ? 130 : 240

  const width = 600
  const height = 220
  const padding = 40
  const barGap = 16
  const barWidth = (width - padding * 2) / values.length - barGap

  const toHeight = (val: number) => ((val / maxVal) * (height - padding * 2))
  const toY = (val: number) => height - padding - toHeight(val)
  const thresholdY = toY(safeThreshold)

  return (
    <div>
      {/* Tab Switcher */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setActiveMetric('glucose')}
          className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
            activeMetric === 'glucose'
              ? 'bg-blue-900 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Gula Darah (mg/dL)
        </button>
        <button
          onClick={() => setActiveMetric('cholesterol')}
          className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
            activeMetric === 'cholesterol'
              ? 'bg-blue-900 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Kolesterol (mg/dL)
        </button>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
        {/* Safe range shaded zone */}
        <rect
          x={padding}
          y={thresholdY}
          width={width - padding * 2}
          height={height - padding - thresholdY}
          fill="#10b981"
          opacity="0.08"
        />
        <line
          x1={padding}
          y1={thresholdY}
          x2={width - padding}
          y2={thresholdY}
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="5,4"
        />
        <text x={width - padding} y={thresholdY - 6} fontSize="10" fill="#10b981" textAnchor="end" fontWeight="bold">
          Batas Aman: &lt;{safeThreshold}
        </text>

        {/* Bars */}
        {values.map((val, i) => {
          const x = padding + i * (barWidth + barGap)
          const barHeight = toHeight(val)
          const isAbove = val >= safeThreshold
          return (
            <g key={i}>
              <rect
                x={x}
                y={toY(val)}
                width={barWidth}
                height={barHeight}
                rx={4}
                fill={isAbove ? '#f59e0b' : '#1e3a8a'}
              />
              <text x={x + barWidth / 2} y={toY(val) - 6} fontSize="10" fill="#475569" textAnchor="middle" fontWeight="bold">
                {val}
              </text>
              <text x={x + barWidth / 2} y={height - 12} fontSize="11" fill="#64748b" textAnchor="middle">
                {GLUCOSE_MONTHS[i]}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// ─── Toast Notification ────────────────────────────────────────────────────
function ToastNotification({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: number) => void }) {
  return (
    <div className="fixed top-20 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="bg-emerald-600 text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-fadeIn"
        >
          <CheckCircle2 size={15} />
          {t.message}
          <button onClick={() => onRemove(t.id)} className="ml-2 opacity-70 hover:opacity-100">
            <X size={13} />
          </button>
        </div>
      ))}
    </div>
  )
}

// ─── Main Page Component ───────────────────────────────────────────────────────
export default function HealthRecordsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('ringkasan')
  const [downloadingId, setDownloadingId] = useState<number | null>(null)
  const [toasts, setToasts] = useState<Toast[]>([])

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const handleDownload = (record: VisitRecord) => {
    if (downloadingId !== null) return
    setDownloadingId(record.id)

    setTimeout(() => {
      setDownloadingId(null)
      const toastId = Date.now()
      setToasts((prev) => [
        ...prev,
        { id: toastId, message: `Laporan lab tanggal ${record.date} berhasil diunduh` },
      ])
      setTimeout(() => removeToast(toastId), 3500)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <ToastNotification toasts={toasts} onRemove={removeToast} />

      {/* ─── Breadcrumb ─────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <p className="text-xs text-slate-400 flex items-center gap-1 mb-2">
            <Link href="/" className="hover:text-blue-900">Beranda</Link>
            <ChevronRight size={12} />
            <Link href="/dashboard" className="hover:text-blue-900">Portal Pasien</Link>
            <ChevronRight size={12} />
            <span className="text-slate-700 font-medium">Rekam Medis Elektronik</span>
          </p>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">Rekam Medis Elektronik Saya</h1>
          <DashboardNav />
        </div>
      </div>

      {/* ─── Dashboard Shell ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto py-12 px-4 lg:px-8">

        {/* ─── Left Navigation Pane (3 cols) ─────────────────────────────── */}
        <aside className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden sticky top-24">

            {/* Digital Insurance ID Card */}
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
                    {PATIENT.initials}
                  </div>
                  <div>
                    <p className="font-bold text-sm leading-tight">{PATIENT.name}</p>
                    <p className="text-xs text-blue-200">{PATIENT.birthDate}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/20 pt-3">
                  <div>
                    <p className="text-xs text-blue-200">No. Rekam Medis</p>
                    <p className="text-sm font-mono font-bold">{PATIENT.mrId}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-blue-200">Gol. Darah</p>
                    <p className="text-lg font-black text-red-300">{PATIENT.bloodType}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tab Links */}
            <nav className="p-3">
              {TAB_ITEMS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all mb-1 ${
                    activeTab === tab.key
                      ? 'bg-blue-900 text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-blue-900'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* ─── Right Main Content Deck (9 cols) ──────────────────────────── */}
        <main className="lg:col-span-9">

          {/* ── TAB: Ringkasan Medis ── */}
          {activeTab === 'ringkasan' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  { label: 'Total Kunjungan', value: VISIT_RECORDS.length.toString(), icon: <User size={18} className="text-blue-900" />, sub: 'Sepanjang 2026' },
                  { label: 'Tekanan Darah Terkini', value: '121/79', icon: <Activity size={18} className="text-emerald-600" />, sub: 'mmHg - Normal' },
                  { label: 'Gula Darah Terkini', value: '96', icon: <TrendingUp size={18} className="text-blue-900" />, sub: 'mg/dL - Normal' },
                ].map((card) => (
                  <div key={card.label} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mb-3">
                      {card.icon}
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{card.label}</p>
                    <p className="text-2xl font-black text-slate-900">{card.value}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{card.sub}</p>
                  </div>
                ))}
              </div>

              {/* Riwayat Kunjungan Table */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
                <div className="p-5 border-b border-slate-100">
                  <h3 className="font-black text-slate-900">Riwayat Kunjungan & Dokumen Hasil Laboratorium</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-left text-xs font-black uppercase tracking-widest text-slate-500">
                        <th className="px-5 py-3">Tanggal Kunjungan</th>
                        <th className="px-5 py-3">Poliklinik/Spesialis</th>
                        <th className="px-5 py-3">Dokter Penanggung Jawab</th>
                        <th className="px-5 py-3">Diagnosa Utama</th>
                        <th className="px-5 py-3">Hasil Tes Lab</th>
                      </tr>
                    </thead>
                    <tbody>
                      {VISIT_RECORDS.map((record) => (
                        <tr key={record.id} className="border-t border-slate-100 hover:bg-slate-50/50 transition-colors">
                          <td className="px-5 py-4 font-semibold text-slate-800 whitespace-nowrap">{record.date}</td>
                          <td className="px-5 py-4 text-slate-600">{record.clinic}</td>
                          <td className="px-5 py-4 text-slate-600">{record.doctor}</td>
                          <td className="px-5 py-4 text-slate-600">{record.diagnosis}</td>
                          <td className="px-5 py-4">
                            {record.hasLabResult ? (
                              <button
                                onClick={() => handleDownload(record)}
                                disabled={downloadingId === record.id}
                                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
                                  downloadingId === record.id
                                    ? 'bg-slate-100 text-slate-400 cursor-wait'
                                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                                }`}
                              >
                                {downloadingId === record.id ? (
                                  <Loader2 size={12} className="animate-spin" />
                                ) : (
                                  <Download size={12} />
                                )}
                                {downloadingId === record.id ? 'Mengunduh...' : 'Unduh PDF Laboratorium'}
                              </button>
                            ) : (
                              <span className="text-xs text-slate-300">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB: Tren Tanda Vital ── */}
          {activeTab === 'vital' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
                <h3 className="font-black text-slate-900 mb-1">Grafik Pemantauan Vital Sign - 6 Bulan Terakhir</h3>
                <p className="text-xs text-slate-400 mb-5">Tekanan Darah (Sistolik / Diastolik)</p>
                <BloodPressureChart />
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
                <h3 className="font-black text-slate-900 mb-1">Kadar Gula Darah & Kolesterol</h3>
                <p className="text-xs text-slate-400 mb-5">Hasil pemeriksaan laboratorium berkala</p>
                <GlucoseCholesterolChart />
              </div>
            </div>
          )}

          {/* ── TAB: Dokumen Lab & Radiologi ── */}
          {activeTab === 'dokumen' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden animate-fadeIn">
              <div className="p-5 border-b border-slate-100">
                <h3 className="font-black text-slate-900">Dokumen Lab & Radiologi</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {VISIT_RECORDS.filter((r) => r.hasLabResult).map((record) => (
                  <div key={record.id} className="p-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText size={18} className="text-red-500" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-800">Hasil Lab — {record.clinic}</p>
                        <p className="text-xs text-slate-400">{record.date}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDownload(record)}
                      disabled={downloadingId === record.id}
                      className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                        downloadingId === record.id
                          ? 'bg-slate-100 text-slate-400 cursor-wait'
                          : 'bg-blue-900 text-white hover:bg-blue-800'
                      }`}
                    >
                      {downloadingId === record.id ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Download size={12} />
                      )}
                      {downloadingId === record.id ? 'Mengunduh...' : 'Unduh PDF'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── TAB: Riwayat Transaksi ── */}
          {activeTab === 'transaksi' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden animate-fadeIn">
              <div className="p-5 border-b border-slate-100">
                <h3 className="font-black text-slate-900">Riwayat Transaksi</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-left text-xs font-black uppercase tracking-widest text-slate-500">
                      <th className="px-5 py-3">Tanggal</th>
                      <th className="px-5 py-3">Deskripsi</th>
                      <th className="px-5 py-3">Jumlah</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TRANSACTIONS.map((tx) => (
                      <tr key={tx.id} className="border-t border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="px-5 py-4 font-semibold text-slate-800 whitespace-nowrap">{tx.date}</td>
                        <td className="px-5 py-4 text-slate-600">{tx.description}</td>
                        <td className="px-5 py-4 font-bold text-blue-900 whitespace-nowrap">{tx.amount}</td>
                        <td className="px-5 py-4">
                          <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

    </div>
  )
}