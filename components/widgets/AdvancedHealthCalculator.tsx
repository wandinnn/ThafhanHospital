'use client'

import { useState, useCallback } from 'react'
import { Heart, AlertTriangle, CheckCircle, ArrowRight, Activity, Scale } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
type Gender = 'Laki-laki' | 'Perempuan'
type SmokerStatus = 'Ya' | 'Tidak'
type BloodPressure = 'Normal (<120/80 mmHg)' | 'Prehipertensi (120-139/80-89 mmHg)' | 'Hipertensi Tahap 1 (140-159/90-99 mmHg)' | 'Hipertensi Tahap 2 (>=160/100 mmHg)'

interface HealthInputs {
  gender: Gender
  isSmoker: SmokerStatus
  weight: string
  height: string
  age: string
  bloodPressure: BloodPressure
}

interface BMIResult {
  value: number
  category: string
  badgeClass: string
}

interface CardioResult {
  level: 'low' | 'moderate' | 'high'
  label: string
  description: string
  colorClass: string
}

// ─── BMI Classification (Asia-Pacific Thresholds) ─────────────────────────
function classifyBMI(bmi: number): BMIResult {
  if (bmi < 18.5) {
    return {
      value: bmi,
      category: 'Berat Badan Kurang (Underweight)',
      badgeClass: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500',
    }
  } else if (bmi <= 22.9) {
    return {
      value: bmi,
      category: 'Berat Badan Normal / Ideal',
      badgeClass: 'bg-green-500/20 text-green-400 border border-green-500',
    }
  } else if (bmi <= 24.9) {
    return {
      value: bmi,
      category: 'Kelebihan Berat Badan (Overweight)',
      badgeClass: 'bg-orange-400/20 text-orange-400 border border-orange-400',
    }
  } else if (bmi <= 29.9) {
    return {
      value: bmi,
      category: 'Obesitas Tingkat 1 (Moderate Obese)',
      badgeClass: 'bg-orange-600/20 text-orange-500 border border-orange-600',
    }
  } else {
    return {
      value: bmi,
      category: 'Obesitas Tingkat 2 (Severely Obese - Risiko Tinggi)',
      badgeClass: 'bg-red-500/20 text-red-400 border border-red-500',
    }
  }
}

// ─── Cardiovascular Risk Engine ───────────────────────────────────────────
function calcCardioRisk(
  bmi: number,
  isSmoker: SmokerStatus,
  bloodPressure: BloodPressure
): CardioResult {
  let score = 0

  // BMI scoring
  if (bmi >= 30) score += 3
  else if (bmi >= 25) score += 2
  else if (bmi >= 23) score += 1

  // Smoking scoring
  if (isSmoker === 'Ya') score += 2

  // Blood pressure scoring
  if (bloodPressure.includes('Hipertensi Tahap 2')) score += 3
  else if (bloodPressure.includes('Hipertensi Tahap 1')) score += 2
  else if (bloodPressure.includes('Prehipertensi')) score += 1

  if (score <= 1) {
    return {
      level: 'low',
      label: 'Risiko Rendah (Low Risk)',
      description: 'Kondisi kardiovaskular Anda terlihat baik. Pertahankan gaya hidup sehat.',
      colorClass: 'text-green-400',
    }
  } else if (score <= 4) {
    return {
      level: 'moderate',
      label: 'Risiko Sedang (Moderate Risk)',
      description: 'Ada beberapa faktor risiko. Konsultasikan dengan dokter untuk evaluasi lebih lanjut.',
      colorClass: 'text-amber-400',
    }
  } else {
    return {
      level: 'high',
      label: 'Risiko Tinggi (High Cardiovascular Alert)',
      description: 'Segera konsultasi dengan spesialis jantung. Faktor risiko Anda memerlukan perhatian medis serius.',
      colorClass: 'text-red-400',
    }
  }
}

// ─── Main Component ────────────────────────────────────────────────────────
export default function AdvancedHealthCalculator() {
  const [inputs, setInputs] = useState<HealthInputs>({
    gender: 'Laki-laki',
    isSmoker: 'Tidak',
    weight: '',
    height: '',
    age: '',
    bloodPressure: 'Normal (<120/80 mmHg)',
  })

  // Derived computed values
  const computeResults = useCallback(() => {
    const w = parseFloat(inputs.weight)
    const h = parseFloat(inputs.height)
    if (!w || !h || w <= 0 || h <= 0) return null

    const bmi = w / Math.pow(h / 100, 2)
    const bmiResult = classifyBMI(bmi)
    const cardioResult = calcCardioRisk(bmi, inputs.isSmoker, inputs.bloodPressure)
    return { bmiResult, cardioResult }
  }, [inputs])

  const results = computeResults()

  const handleInput = (field: keyof HealthInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }))
  }

  // ─── Toggle Button component ─────────────────────────────────────────
  function ToggleGroup<T extends string>({
    label,
    options,
    value,
    onChange,
  }: {
    label: string
    options: T[]
    value: T
    onChange: (v: T) => void
  }) {
    return (
      <div className="mb-6">
        <label className="block text-xs font-semibold text-blue-200 uppercase tracking-widest mb-3">
          {label}
        </label>
        <div className="flex gap-3">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                value === opt
                  ? 'bg-emerald-500 text-white border-emerald-500 shadow-md'
                  : 'bg-white/10 text-white/80 border-white/20 hover:bg-white/20'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <section className="py-16 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <div className="text-center mb-10">
          <span className="inline-block bg-blue-900/10 text-blue-900 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Tools Kesehatan
          </span>
          <h2 className="text-3xl font-black text-slate-900 mb-2">
            Kalkulator Kesehatan Mandiri
          </h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            Hitung risiko jantung dan deteksi obesitas berdasarkan standar klinis Asia-Pasifik
          </p>
        </div>

        {/* Main Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white">

          {/* ─── Left: Info Panel (4 cols) ─────────────────────────────── */}
          <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-between border-r border-slate-100">
            <div>
              <div className="w-12 h-12 bg-blue-900/10 rounded-2xl flex items-center justify-center mb-5">
                <Heart size={24} className="text-blue-900" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4">
                Kalkulator Kesehatan: Hitung Risiko Jantung &amp; Deteksi Obesitas Mandiri
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Kelebihan lemak tubuh meningkatkan tekanan darah arteri dan memicu kerentanan kardiovaskular.
                Gunakan kalkulator ini sebagai deteksi dini mandiri.
              </p>

              {/* Steps guide */}
              <div className="space-y-4">
                {[
                  { step: '01', text: 'Isi data jenis kelamin dan kebiasaan merokok' },
                  { step: '02', text: 'Masukkan berat dan tinggi badan Anda' },
                  { step: '03', text: 'Isi usia dan tekanan darah terakhir' },
                  { step: '04', text: 'Hasil analisis BMI & risiko jantung tampil otomatis' },
                ].map(({ step, text }) => (
                  <div key={step} className="flex items-start gap-3">
                    <span className="w-7 h-7 bg-blue-900 text-white text-xs font-black rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      {step}
                    </span>
                    <p className="text-sm text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="text-xs text-amber-700 flex items-start gap-2">
                <AlertTriangle size={13} className="mt-0.5 flex-shrink-0" />
                Hasil kalkulator ini bersifat edukatif dan tidak menggantikan diagnosis medis profesional.
              </p>
            </div>
          </div>

          {/* ─── Right: Input Panel (8 cols) ───────────────────────────── */}
          <div className="lg:col-span-8 bg-blue-950 text-white p-8 lg:p-12 relative overflow-hidden">
            {/* Decorative background shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900/40 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-teal-900/30 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-8">
                <Scale size={20} className="text-teal-400" />
                <h4 className="text-lg font-black text-white">Data Medis Anda</h4>
              </div>

              {/* Row 1: Gender Toggle */}
              <ToggleGroup<Gender>
                label="Jenis Kelamin"
                options={['Laki-laki', 'Perempuan']}
                value={inputs.gender}
                onChange={(v) => handleInput('gender', v)}
              />

              {/* Row 2: Smoking Toggle */}
              <ToggleGroup<SmokerStatus>
                label="Apakah kamu merokok?"
                options={['Ya', 'Tidak']}
                value={inputs.isSmoker}
                onChange={(v) => handleInput('isSmoker', v)}
              />

              {/* Row 3: Biometrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Weight */}
                <div>
                  <label className="block text-xs font-semibold text-blue-200 uppercase tracking-widest mb-2">
                    Berat Badan
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min={20}
                      max={300}
                      value={inputs.weight}
                      onChange={(e) => handleInput('weight', e.target.value)}
                      placeholder="70"
                      className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-xl px-4 py-3 pr-12 text-sm focus:border-emerald-400 transition-colors"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-blue-300 font-semibold">
                      kg
                    </span>
                  </div>
                </div>

                {/* Height */}
                <div>
                  <label className="block text-xs font-semibold text-blue-200 uppercase tracking-widest mb-2">
                    Tinggi Badan
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min={100}
                      max={250}
                      value={inputs.height}
                      onChange={(e) => handleInput('height', e.target.value)}
                      placeholder="170"
                      className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-xl px-4 py-3 pr-12 text-sm focus:border-emerald-400 transition-colors"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-blue-300 font-semibold">
                      cm
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 4: Age + Blood Pressure */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {/* Age */}
                <div>
                  <label className="block text-xs font-semibold text-blue-200 uppercase tracking-widest mb-2">
                    Umur
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={inputs.age}
                    onChange={(e) => handleInput('age', e.target.value)}
                    placeholder="30"
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 transition-colors"
                  />
                </div>

                {/* Blood Pressure */}
                <div>
                  <label className="block text-xs font-semibold text-blue-200 uppercase tracking-widest mb-2">
                    Tekanan Darah
                  </label>
                  <select
                    value={inputs.bloodPressure}
                    onChange={(e) => handleInput('bloodPressure', e.target.value as BloodPressure)}
                    className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 text-sm focus:border-emerald-400 transition-colors appearance-none cursor-pointer"
                  >
                    <option className="text-slate-900 bg-white" value="Normal (<120/80 mmHg)">Normal (&lt;120/80)</option>
                    <option className="text-slate-900 bg-white" value="Prehipertensi (120-139/80-89 mmHg)">Prehipertensi</option>
                    <option className="text-slate-900 bg-white" value="Hipertensi Tahap 1 (140-159/90-99 mmHg)">Hipertensi Tahap 1</option>
                    <option className="text-slate-900 bg-white" value="Hipertensi Tahap 2 (>=160/100 mmHg)">Hipertensi Tahap 2</option>
                  </select>
                </div>
              </div>

              {/* ─── Results Panel ─────────────────────────────────────── */}
              {results ? (
                <div className="border border-white/20 rounded-2xl p-6 bg-white/5 animate-fadeIn">
                  <div className="flex items-center gap-2 mb-5">
                    <Activity size={16} className="text-teal-400" />
                    <h5 className="text-sm font-black uppercase tracking-widest text-teal-400">
                      Hasil Analisis
                    </h5>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-5">
                    {/* BMI Score */}
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-xs text-blue-200 mb-1 font-semibold uppercase tracking-wide">
                        Indeks Massa Tubuh
                      </p>
                      <p className="text-3xl font-black text-white">
                        {results.bmiResult.value.toFixed(1)}
                      </p>
                      <p className="text-xs text-blue-300 mt-0.5">kg/m²</p>
                    </div>

                    {/* Cardio Risk */}
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-xs text-blue-200 mb-1 font-semibold uppercase tracking-wide">
                        Risiko Kardiovaskular
                      </p>
                      <p className={`text-sm font-black mt-1 leading-tight ${results.cardioResult.colorClass} ${results.cardioResult.level === 'high' ? 'risk-pulse' : ''}`}>
                        {results.cardioResult.level === 'low' ? '🟢' : results.cardioResult.level === 'moderate' ? '🟡' : '🔴'}{' '}
                        {results.cardioResult.level === 'low' ? 'Risiko Rendah' : results.cardioResult.level === 'moderate' ? 'Risiko Sedang' : 'Risiko Tinggi'}
                      </p>
                    </div>
                  </div>

                  {/* BMI Category Badge */}
                  <div className="mb-4">
                    <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full ${results.bmiResult.badgeClass}`}>
                      {results.bmiResult.category}
                    </span>
                  </div>

                  {/* Cardio Description */}
                  <p className="text-xs text-blue-200 leading-relaxed mb-4">
                    {results.cardioResult.description}
                  </p>

                  {/* Full label */}
                  <p className={`text-sm font-bold ${results.cardioResult.colorClass}`}>
                    {results.cardioResult.label}
                  </p>
                </div>
              ) : (
                <div className="border border-white/10 rounded-2xl p-6 bg-white/5 text-center">
                  <CheckCircle size={32} className="text-white/20 mx-auto mb-2" />
                  <p className="text-sm text-white/40">
                    Isi berat dan tinggi badan untuk melihat hasil analisis
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── CTA Bar ──────────────────────────────────────────────────── */}
        <div className="mt-0 bg-blue-900 rounded-b-3xl px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 -mt-1">
          <p className="text-sm text-blue-100">
            Ingin melakukan pemeriksaan lebih lengkap?
          </p>
          <a
            href="#"
            className="flex items-center gap-2 text-amber-400 font-bold text-sm hover:text-amber-300 transition-colors whitespace-nowrap"
          >
            Lihat Paket Medical Check Up Terdekat
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}