'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  User,
  Activity,
  Clock,
  Gauge,
  Sparkles,
  ArrowRight,
  AlertOctagon,
  CheckCircle2,
  Stethoscope,
  Phone,
  MessageCircle,
} from 'lucide-react'
import { BRAND, WHATSAPP_URL } from '@/lib/constants'

// ─── Types ────────────────────────────────────────────────────────────────────
type Gender = 'Laki-laki' | 'Perempuan'
type Duration = '< 2 Hari' | '3-7 Hari' | '> 1 Minggu'
type Severity = 'Ringan' | 'Sedang' | 'Berat'

interface SymptomMatchResult {
  condition: string
  matchScore: number
  recommendedClinic: string
  advice: string
  isEmergency: boolean
}

// ─── Constants ─────────────────────────────────────────────────────────────────
const SYMPTOMS = [
  'Sakit Kepala / Pusing',
  'Mual & Muntah',
  'Nyeri Dada',
  'Sesak Napas',
  'Demam Tinggi',
  'Batuk & Flu',
  'Nyeri Perut / Kembung',
]

const DURATIONS: Duration[] = ['< 2 Hari', '3-7 Hari', '> 1 Minggu']
const SEVERITIES: Severity[] = ['Ringan', 'Sedang', 'Berat']

const STEP_LABELS = ['Biodata', 'Gejala', 'Durasi & Tingkat', 'Hasil Analisis']

// ─── Clinical Matching Algorithm ──────────────────────────────────────────────
function matchSymptoms(symptoms: string[], severity: Severity): SymptomMatchResult {
  const has = (kw: string) => symptoms.some((s) => s.includes(kw))

  if (has('Nyeri Dada') && has('Sesak Napas')) {
    return {
      condition: 'Indikasi Iskemia Miokardial / Kardiovaskular',
      matchScore: 92,
      recommendedClinic: 'Pusat Layanan Jantung & Pembuluh Darah',
      advice:
        'Kombinasi nyeri dada dan sesak napas dapat menjadi tanda gangguan jantung serius. ' +
        'Segera cari pertolongan medis darurat — jangan menunda dan jangan mengemudi sendiri.',
      isEmergency: true,
    }
  }

  if (has('Sakit Kepala') && has('Mual')) {
    return {
      condition: 'Vertigo Posisional / Migrain Berulang',
      matchScore: 88,
      recommendedClinic: 'Poliklinik Spesialis Saraf (Neurologi)',
      advice:
        'Kombinasi sakit kepala dan mual sering berkaitan dengan migrain atau gangguan vestibular. ' +
        'Istirahat di ruangan gelap, hindari pemicu seperti cahaya terang dan kafein berlebihan, ' +
        'dan konsultasikan dengan dokter spesialis saraf untuk evaluasi lebih lanjut.',
      isEmergency: false,
    }
  }

  if (has('Nyeri Perut') && has('Mual')) {
    return {
      condition: 'Dispepsia Akut / Gastritis',
      matchScore: 85,
      recommendedClinic: 'Poliklinik Spesialis Penyakit Dalam',
      advice:
        'Gejala nyeri perut disertai mual dapat mengindikasikan gangguan asam lambung atau gastritis. ' +
        'Hindari makanan pedas, asam, dan berlemak, makan dalam porsi kecil namun sering, ' +
        'dan konsultasikan dengan dokter spesialis penyakit dalam jika gejala berlanjut.',
      isEmergency: false,
    }
  }

  if (has('Demam Tinggi') && has('Batuk')) {
    return {
      condition: 'Infeksi Saluran Pernapasan Akut',
      matchScore: 80,
      recommendedClinic: 'Poliklinik Umum / Penyakit Dalam',
      advice:
        'Demam tinggi disertai batuk dapat mengindikasikan infeksi pada saluran pernapasan. ' +
        'Perbanyak istirahat dan cairan, kompres hangat untuk menurunkan demam, ' +
        'dan periksakan diri ke dokter jika demam tidak turun dalam 2 hari.',
      isEmergency: false,
    }
  }

  // Default fallback based on severity
  const baseScore = severity === 'Berat' ? 70 : severity === 'Sedang' ? 60 : 50
  return {
    condition: 'Gejala Umum / Memerlukan Evaluasi Lanjutan',
    matchScore: baseScore,
    recommendedClinic: 'Poliklinik Umum',
    advice:
      'Berdasarkan kombinasi gejala yang Anda pilih, kami menyarankan pemeriksaan lebih lanjut ' +
      'oleh dokter umum untuk diagnosis yang lebih akurat. Catat perkembangan gejala Anda ' +
      'untuk membantu proses konsultasi.',
    isEmergency: false,
  }
}

// ─── Match Score Bar Sub-Component ────────────────────────────────────────────
function MatchScoreBar({ score }: { score: number }) {
  const colorClass =
    score >= 90 ? 'bg-red-500' : score >= 80 ? 'bg-amber-500' : 'bg-emerald-500'

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
          Tingkat Kesesuaian
        </span>
        <span className="text-sm font-black text-slate-800">{score}%</span>
      </div>
      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${colorClass} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function SymptomCheckerPage() {
  const [currentStep, setCurrentStep] = useState<number>(1)
  const [age, setAge] = useState<string>('')
  const [gender, setGender] = useState<Gender>('Laki-laki')
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [duration, setDuration] = useState<Duration>('< 2 Hari')
  const [severity, setSeverity] = useState<Severity>('Ringan')

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    )
  }

  const canProceed = (): boolean => {
    if (currentStep === 1) return age.trim().length > 0 && parseInt(age, 10) > 0
    if (currentStep === 2) return selectedSymptoms.length > 0
    return true
  }

  const handleNext = () => {
    if (currentStep < 4 && canProceed()) {
      setCurrentStep((s) => s + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1)
  }

  const handleRestart = () => {
    setCurrentStep(1)
    setAge('')
    setGender('Laki-laki')
    setSelectedSymptoms([])
    setDuration('< 2 Hari')
    setSeverity('Ringan')
  }

  const result: SymptomMatchResult | null =
    currentStep === 4 ? matchSymptoms(selectedSymptoms, severity) : null

  // Build query params for find-doctor / booking CTAs
  const findDoctorHref = '/find-doctor'
  const bookHref = '/appointments/new?specialty=Dokter%20Umum'

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="max-w-4xl mx-auto px-4 lg:px-8 py-10">
        {/* Breadcrumb */}
        <p className="text-xs text-slate-400 flex items-center gap-1 mb-2">
          <Link href="/" className="hover:text-blue-900">Beranda</Link>
          <ChevronRight size={12} />
          <span className="hover:text-blue-900">Healthpedia</span>
          <ChevronRight size={12} />
          <span className="text-slate-700 font-medium">AI Symptom Checker</span>
        </p>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-blue-900/10 rounded-2xl flex items-center justify-center">
            <Sparkles size={20} className="text-blue-900" />
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900">
            Thafhan AI Symptom Checker
          </h1>
        </div>

        {/* Medical Disclaimer */}
        <div className="bg-amber-50 text-amber-900 p-4 border-l-4 border-amber-500 rounded-r-xl text-xs font-medium mb-4 flex items-start gap-2">
          <AlertTriangle size={15} className="flex-shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p>
              <strong>Bukan diagnosis medis.</strong> Alat ini hanya helper skrining awal &amp; edukasi.
              Hasil tidak menggantikan pemeriksaan dokter, laboratorium, atau penanganan IGD.
            </p>
            <p>
              Jika gejala berat, nyeri dada, sesak napas, atau penurunan kesadaran — segera ke IGD
              atau hubungi hotline {BRAND.hotline}.
            </p>
          </div>
        </div>

        {/* ─── Step Progress Indicator ─────────────────────────────────── */}
        <div className="flex items-center mb-10">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1
            const isActive = currentStep === stepNum
            const isDone = currentStep > stepNum
            return (
              <div key={label} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-black border-2 transition-all ${
                      isDone
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : isActive
                        ? 'bg-blue-900 border-blue-900 text-white shadow-lg scale-110'
                        : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    {isDone ? <CheckCircle2 size={16} /> : stepNum}
                  </div>
                  <span
                    className={`text-xs mt-2 font-semibold text-center max-w-[70px] leading-tight ${
                      isActive ? 'text-blue-900' : 'text-slate-400'
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {stepNum < STEP_LABELS.length && (
                  <div
                    className={`flex-1 h-0.5 mx-2 mb-5 transition-all ${
                      currentStep > stepNum ? 'bg-emerald-500' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
            )
          })}
        </div>

        {/* ─── Form Card ───────────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 md:p-10">

          {/* ── STEP 1: Biodata ── */}
          {currentStep === 1 && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-black text-slate-900 mb-1">Data Diri Anda</h2>
              <p className="text-sm text-slate-500 mb-8">
                Informasi dasar untuk membantu kami memberikan rekomendasi yang lebih akurat.
              </p>

              {/* Age Input */}
              <div className="mb-6">
                <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-2">
                  <User size={12} className="text-blue-900" />
                  Umur (Tahun)
                </label>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Contoh: 30"
                  className="w-full md:w-1/2 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:border-emerald-400 transition-colors"
                />
              </div>

              {/* Gender Toggle */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-3">
                  <Activity size={12} className="text-blue-900" />
                  Jenis Kelamin
                </label>
                <div className="grid grid-cols-2 gap-3 max-w-md">
                  {(['Laki-laki', 'Perempuan'] as Gender[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`py-3.5 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                        gender === g
                          ? 'bg-emerald-500 text-white border-emerald-500 shadow-md'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 2: Symptom Selection ── */}
          {currentStep === 2 && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-black text-slate-900 mb-1">Pilih Gejala yang Anda Rasakan</h2>
              <p className="text-sm text-slate-500 mb-8">
                Anda bisa memilih lebih dari satu gejala yang sesuai dengan kondisi Anda saat ini.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SYMPTOMS.map((symptom) => {
                  const isSelected = selectedSymptoms.includes(symptom)
                  return (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => toggleSymptom(symptom)}
                      className={`flex items-center gap-3 px-4 py-4 rounded-2xl border-2 text-left text-sm font-semibold transition-all duration-200 ${
                        isSelected
                          ? 'bg-blue-900 border-blue-900 text-white shadow-md'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          isSelected ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'
                        }`}
                      >
                        {isSelected && <CheckCircle2 size={13} className="text-white" strokeWidth={3} />}
                      </div>
                      {symptom}
                    </button>
                  )
                })}
              </div>

              {selectedSymptoms.length === 0 && (
                <p className="text-xs text-amber-600 mt-4 flex items-center gap-1.5">
                  <AlertTriangle size={12} />
                  Pilih minimal satu gejala untuk melanjutkan
                </p>
              )}
            </div>
          )}

          {/* ── STEP 3: Severity & Timeline ── */}
          {currentStep === 3 && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-black text-slate-900 mb-1">Durasi & Tingkat Keparahan</h2>
              <p className="text-sm text-slate-500 mb-8">
                Informasi ini membantu kami memperkirakan urgensi kondisi Anda.
              </p>

              {/* Duration */}
              <div className="mb-8">
                <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-3">
                  <Clock size={12} className="text-blue-900" />
                  Sudah Berapa Lama Gejala Dirasakan?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {DURATIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`py-3.5 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                        duration === d
                          ? 'bg-blue-900 text-white border-blue-900 shadow-md'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Severity */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-3">
                  <Gauge size={12} className="text-blue-900" />
                  Seberapa Berat Gejala yang Dirasakan?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SEVERITIES.map((s) => {
                    const colorMap: Record<Severity, string> = {
                      Ringan: 'border-emerald-500 bg-emerald-500',
                      Sedang: 'border-amber-500 bg-amber-500',
                      Berat: 'border-red-500 bg-red-500',
                    }
                    const isSelected = severity === s
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSeverity(s)}
                        className={`py-3.5 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                          isSelected
                            ? `${colorMap[s]} text-white shadow-md`
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {s}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Summary of selected symptoms */}
              <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                  Gejala Terpilih
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((s) => (
                    <span
                      key={s}
                      className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 4: Results ── */}
          {currentStep === 4 && result && (
            <div className="animate-fadeIn">
              {/* Emergency Banner */}
              {result.isEmergency && (
                <div className="bg-red-500 text-white rounded-2xl p-5 mb-6 flex items-start gap-3 risk-pulse">
                  <AlertOctagon size={24} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-black text-base mb-1">SEGERA KE INSTALASI GAWAT DARURAT (IGD)!</h3>
                    <p className="text-sm text-red-50 leading-relaxed">
                      Kombinasi gejala yang Anda alami berpotensi mengindikasikan kondisi darurat.
                      Segera hubungi layanan ambulans atau pergi ke IGD ThafhanHospital terdekat.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={18} className="text-blue-900" />
                <h2 className="text-xl font-black text-slate-900">Hasil Analisis Gejala</h2>
              </div>
              <p className="text-sm text-slate-500 mb-6">
                Berdasarkan {selectedSymptoms.length} gejala yang Anda pilih dengan tingkat keparahan{' '}
                <strong>{severity}</strong> selama <strong>{duration}</strong>.
              </p>

              {/* Condition Card */}
              <div className="bg-blue-950 text-white rounded-2xl p-6 mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2">
                  Estimasi Arah Pemeriksaan (bukan diagnosis)
                </p>
                <h3 className="text-2xl font-black mb-4">{result.condition}</h3>
                <MatchScoreBar score={result.matchScore} />
              </div>

              {/* Advice */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-6">
                <p className="text-xs font-black uppercase tracking-widest text-emerald-700 mb-2">
                  Saran & Edukasi Kesehatan
                </p>
                <p className="text-sm text-emerald-800 leading-relaxed">{result.advice}</p>
              </div>

              {/* Recommended Clinic */}
              <div className="bg-white border-2 border-blue-100 rounded-2xl p-5 mb-8 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-900/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Stethoscope size={22} className="text-blue-900" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-0.5">
                    Klinik yang Direkomendasikan
                  </p>
                  <p className="text-base font-black text-slate-900">{result.recommendedClinic}</p>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col gap-3">
                {result.isEmergency ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href="tel:1500911"
                      className="bg-red-600 text-white font-bold px-6 py-3 rounded-full hover:bg-red-500 transition-all text-center text-sm flex items-center justify-center gap-2"
                    >
                      <Phone size={15} />
                      Hotline IGD {BRAND.hotline}
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-emerald-500 text-white font-bold px-6 py-3 rounded-full hover:bg-emerald-400 transition-all text-center text-sm flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={15} />
                      WhatsApp Darurat
                    </a>
                  </div>
                ) : null}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href={bookHref}
                    className="bg-teal-500 text-white font-bold px-8 py-3 rounded-full hover:bg-teal-600 transition-all text-center text-sm flex items-center justify-center gap-2 flex-1"
                  >
                    Buat Janji Dokter Umum
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href={findDoctorHref}
                    className="border-2 border-blue-900 text-blue-900 font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-all text-sm text-center flex items-center justify-center"
                  >
                    Cari Dokter
                  </Link>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="border-2 border-slate-200 text-slate-600 font-bold px-8 py-3 rounded-full hover:border-slate-400 transition-all text-sm"
                  >
                    Mulai Ulang
                  </button>
                </div>
                <p className="text-xs text-slate-400 text-center">
                  Hasil ini hanya panduan awal. Keputusan medis tetap dari dokter.
                </p>
              </div>
            </div>
          )}

          {/* ─── Step Navigation Controls ──────────────────────────────── */}
          {currentStep < 4 && (
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 1}
                className={`flex items-center gap-1.5 px-6 py-3 rounded-full text-sm font-bold border-2 transition-all ${
                  currentStep === 1
                    ? 'border-slate-100 text-slate-300 cursor-not-allowed'
                    : 'border-slate-200 text-slate-600 hover:border-slate-400'
                }`}
              >
                <ChevronLeft size={15} />
                Kembali
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex items-center gap-1.5 px-8 py-3 rounded-full text-sm font-bold transition-all ${
                  canProceed()
                    ? 'bg-teal-500 text-white hover:bg-teal-600 shadow-md hover:shadow-lg hover:scale-105'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                {currentStep === 3 ? 'Analisis Gejala Sekarang' : 'Lanjutkan'}
                <ChevronRight size={15} />
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  )
}   