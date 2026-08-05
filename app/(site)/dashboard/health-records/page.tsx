'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ChevronRight,
  User,
  Droplet,
  Activity,
  FileText,
  CreditCard,
  TrendingUp,
} from 'lucide-react'
import DashboardNav from '@/components/layout/DashboardNav'
import HealthRecordsLab from '@/components/dashboard/HealthRecordsLab'
import DemoDataBanner from '@/components/dashboard/DemoDataBanner'

// ─── Types ────────────────────────────────────────────────────────────────────
type TabKey = 'ringkasan' | 'vital' | 'dokumen' | 'transaksi'

type PatientMe = {
  name: string
  mrId: string
  bloodType: string | null
  birthDate: string | null
  initials: string
}

type AppointmentRow = {
  id: string
  code: string
  doctor: string
  specialty: string
  location: string
  date: string
  timeSlot: string
  status: string
  forName?: string | null
}

type OrderRow = {
  id: string
  code: string
  items: { id: number; name: string; price: number }[]
  totalAmount: number
  status: string
  createdAt: string
}

const TAB_ITEMS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'ringkasan', label: 'Ringkasan Medis', icon: <User size={15} /> },
  { key: 'vital', label: 'Tren Tanda Vital', icon: <Activity size={15} /> },
  { key: 'dokumen', label: 'Dokumen Lab & Radiologi', icon: <FileText size={15} /> },
  { key: 'transaksi', label: 'Riwayat Transaksi', icon: <CreditCard size={15} /> },
]

// Demo vital datasets (ilustrasi)
const BP_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
const SYSTOLIC = [120, 122, 135, 128, 118, 121]
const DIASTOLIC = [78, 80, 88, 82, 76, 79]
const GLUCOSE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
const GLUCOSE_VALUES = [95, 102, 110, 98, 92, 96]
const CHOLESTEROL_VALUES = [180, 195, 210, 188, 175, 182]

function formatIdr(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

function formatOrderDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

function orderStatusLabel(status: string) {
  if (status === 'DONE') return 'Selesai'
  if (status === 'CONFIRMED') return 'Dikonfirmasi'
  if (status === 'SCHEDULED') return 'Terjadwal'
  if (status === 'CANCELLED') return 'Dibatalkan'
  return 'Diajukan'
}

function orderStatusTone(status: string) {
  if (status === 'DONE') return 'bg-emerald-50 text-emerald-700'
  if (status === 'CANCELLED') return 'bg-slate-100 text-slate-600'
  if (status === 'CONFIRMED' || status === 'SCHEDULED') return 'bg-blue-50 text-blue-800'
  return 'bg-amber-50 text-amber-700'
}

function appointmentStatusTone(status: string) {
  if (status === 'CANCELLED') return 'bg-slate-100 text-slate-600'
  return 'bg-emerald-50 text-emerald-700'
}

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

// ─── Main Page Component ───────────────────────────────────────────────────────
export default function HealthRecordsPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabKey>('ringkasan')
  const [patient, setPatient] = useState<PatientMe | null>(null)
  const [appointments, setAppointments] = useState<AppointmentRow[]>([])
  const [orders, setOrders] = useState<OrderRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const meRes = await fetch('/api/auth/me')
        if (meRes.status === 401) {
          router.push('/login')
          return
        }
        if (meRes.ok) {
          const meData = await meRes.json()
          if (!cancelled) setPatient(meData.patient)
        }

        const [apptRes, orderRes] = await Promise.all([
          fetch('/api/appointments'),
          fetch('/api/orders'),
        ])
        if (apptRes.ok) {
          const data = await apptRes.json()
          if (!cancelled) setAppointments(data.appointments ?? [])
        }
        if (orderRes.ok) {
          const data = await orderRes.json()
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
  }, [router])

  const visitCount = appointments.filter((a) => a.status !== 'CANCELLED').length

  if (loading || !patient) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-sm text-slate-400">Memuat rekam medis...</p>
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
            <span className="text-slate-700 font-medium">Rekam Medis Elektronik</span>
          </p>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
            Rekam Medis Elektronik Saya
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
                    <p className="text-xs text-blue-200">{patient.birthDate || 'Tanggal lahir belum diisi'}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/20 pt-3">
                  <div>
                    <p className="text-xs text-blue-200">No. Rekam Medis</p>
                    <p className="text-sm font-mono font-bold">{patient.mrId}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-blue-200">Gol. Darah</p>
                    <p className="text-lg font-black text-red-300">{patient.bloodType || '—'}</p>
                  </div>
                </div>
              </div>
            </div>

            <nav className="p-3">
              {TAB_ITEMS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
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

        <main className="lg:col-span-9">
          {activeTab === 'ringkasan' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  {
                    label: 'Total Kunjungan',
                    value: String(visitCount),
                    icon: <User size={18} className="text-blue-900" />,
                    sub: 'Janji aktif / terkonfirmasi',
                  },
                  {
                    label: 'Tekanan Darah Terkini',
                    value: '121/79',
                    icon: <Activity size={18} className="text-emerald-600" />,
                    sub: 'Ilustrasi — mmHg',
                  },
                  {
                    label: 'Gula Darah Terkini',
                    value: '96',
                    icon: <TrendingUp size={18} className="text-blue-900" />,
                    sub: 'Ilustrasi — mg/dL',
                  },
                ].map((card) => (
                  <div key={card.label} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mb-3">
                      {card.icon}
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                      {card.label}
                    </p>
                    <p className="text-2xl font-black text-slate-900">{card.value}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{card.sub}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-black text-slate-900">Riwayat Kunjungan</h3>
                    <p className="text-xs text-slate-400 mt-1">Dari janji temu akun Anda</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('dokumen')}
                    className="text-xs font-bold text-teal-700 hover:text-teal-800 whitespace-nowrap"
                  >
                    Dokumen lab →
                  </button>
                </div>
                {appointments.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-400">
                    Belum ada janji. Buat janji dari{' '}
                    <Link href="/appointments/new" className="font-semibold text-teal-700">
                      sini
                    </Link>
                    .
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 text-left text-xs font-black uppercase tracking-widest text-slate-500">
                          <th className="px-5 py-3">Tanggal</th>
                          <th className="px-5 py-3">Spesialis</th>
                          <th className="px-5 py-3">Dokter</th>
                          <th className="px-5 py-3">Untuk</th>
                          <th className="px-5 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.map((record) => (
                          <tr
                            key={record.id}
                            className="border-t border-slate-100 hover:bg-slate-50/50 transition-colors"
                          >
                            <td className="px-5 py-4 font-semibold text-slate-800 whitespace-nowrap">
                              {record.date}
                              <span className="block text-xs font-normal text-slate-400">
                                {record.timeSlot}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-slate-600">{record.specialty}</td>
                            <td className="px-5 py-4 text-slate-600">{record.doctor}</td>
                            <td className="px-5 py-4 text-slate-600">
                              {record.forName || patient.name}
                            </td>
                            <td className="px-5 py-4">
                              <span
                                className={`text-xs font-bold px-2.5 py-1 rounded-full ${appointmentStatusTone(record.status)}`}
                              >
                                {record.status}
                              </span>
                              <span className="block text-[10px] text-slate-400 mt-1 font-mono">
                                {record.code}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'vital' && (
            <div className="space-y-6 animate-fadeIn">
              <DemoDataBanner />
              <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
                <h3 className="font-black text-slate-900 mb-1">
                  Grafik Pemantauan Vital Sign - 6 Bulan Terakhir
                </h3>
                <p className="text-xs text-slate-400 mb-5">
                  Tekanan Darah (Sistolik / Diastolik) — data contoh
                </p>
                <BloodPressureChart />
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
                <h3 className="font-black text-slate-900 mb-1">Kadar Gula Darah & Kolesterol</h3>
                <p className="text-xs text-slate-400 mb-5">
                  Hasil pemeriksaan laboratorium berkala — data contoh
                </p>
                <GlucoseCholesterolChart />
              </div>
            </div>
          )}

          {activeTab === 'dokumen' && <HealthRecordsLab />}

          {activeTab === 'transaksi' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden animate-fadeIn">
              <div className="p-5 border-b border-slate-100">
                <h3 className="font-black text-slate-900">Riwayat Transaksi</h3>
                <p className="text-xs text-slate-400 mt-1">Dari pesanan layanan (MCU / paket)</p>
              </div>
              {orders.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-400">
                  Belum ada pesanan.{' '}
                  <Link href="/services" className="font-semibold text-teal-700">
                    Lihat layanan
                  </Link>
                </div>
              ) : (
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
                      {orders.map((tx) => (
                        <tr
                          key={tx.id}
                          className="border-t border-slate-100 hover:bg-slate-50/50 transition-colors"
                        >
                          <td className="px-5 py-4 font-semibold text-slate-800 whitespace-nowrap">
                            {formatOrderDate(tx.createdAt)}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            <span className="font-mono text-xs text-slate-400">{tx.code}</span>
                            <span className="block">
                              {tx.items.map((i) => i.name).join(', ') || 'Pesanan layanan'}
                            </span>
                          </td>
                          <td className="px-5 py-4 font-bold text-blue-900 whitespace-nowrap">
                            {formatIdr(tx.totalAmount)}
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`text-xs font-bold px-2.5 py-1 rounded-full ${orderStatusTone(tx.status)}`}
                            >
                              {orderStatusLabel(tx.status)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}