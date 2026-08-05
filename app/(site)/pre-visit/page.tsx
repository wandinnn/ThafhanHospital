'use client'

import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'
import { getLatestPreVisit, savePreVisit, type PreVisitIntake } from '@/lib/previsit'

const DURATIONS = ['< 2 hari', '2–7 hari', '1–4 minggu', '> 1 bulan', 'Tidak yakin']

export default function PreVisitPage() {
  const [bookingCode, setBookingCode] = useState('')
  const [chiefComplaint, setChiefComplaint] = useState('')
  const [duration, setDuration] = useState(DURATIONS[0])
  const [allergies, setAllergies] = useState('')
  const [currentMeds, setCurrentMeds] = useState('')
  const [medicalHistory, setMedicalHistory] = useState('')
  const [saved, setSaved] = useState<PreVisitIntake | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code') || ''
    if (code) setBookingCode(code)

    const existing = getLatestPreVisit(code || undefined)
    if (existing) {
      setBookingCode(existing.bookingCode || code)
      setChiefComplaint(existing.chiefComplaint)
      setDuration(existing.duration)
      setAllergies(existing.allergies)
      setCurrentMeds(existing.currentMeds)
      setMedicalHistory(existing.medicalHistory)
    }
  }, [])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!chiefComplaint.trim()) return

    const intake: PreVisitIntake = {
      id: `pv-${Date.now()}`,
      bookingCode: bookingCode.trim() || undefined,
      chiefComplaint: chiefComplaint.trim(),
      duration,
      allergies: allergies.trim() || 'Tidak ada / tidak diketahui',
      currentMeds: currentMeds.trim() || 'Tidak ada',
      medicalHistory: medicalHistory.trim() || 'Tidak ada',
      createdAt: new Date().toISOString(),
    }

    try {
      const res = await fetch('/api/pre-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingCode: intake.bookingCode,
          chiefComplaint: intake.chiefComplaint,
          duration: intake.duration,
          allergies: intake.allergies,
          currentMeds: intake.currentMeds,
          medicalHistory: intake.medicalHistory,
        }),
      })

      if (res.status === 401) {
        const next =
          bookingCode.trim()
            ? `/pre-visit?code=${encodeURIComponent(bookingCode.trim())}`
            : '/pre-visit'
        window.location.href = `/login?next=${encodeURIComponent(next)}`
        return
      }

      if (res.ok) {
        const data = await res.json()
        setSaved({
          id: data.preVisit.id,
          bookingCode: data.preVisit.bookingCode ?? undefined,
          chiefComplaint: data.preVisit.chiefComplaint,
          duration: data.preVisit.duration,
          allergies: data.preVisit.allergies,
          currentMeds: data.preVisit.currentMeds,
          medicalHistory: data.preVisit.medicalHistory,
          createdAt: data.preVisit.createdAt,
        })
        return
      }
    } catch {
      // fallback local
    }

    savePreVisit(intake)
    setSaved(intake)
  }

  return (
    <InfoPageShell
      eyebrow="Pre-Visit Intake"
      title="Formulir Sebelum Kunjungan"
      description="Isi 5 pertanyaan singkat. Data tersimpan di akun Anda (jika sudah masuk) dan juga bisa disimpan lokal sebagai cadangan."
      ctaHref="/visit-prep"
      ctaLabel="Lihat Persiapan Kunjungan"
    >
      {saved ? (
        <div className="max-w-2xl mx-auto bg-white border border-slate-100 rounded-3xl p-8 shadow-sm text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={28} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Pre-visit tersimpan</h2>
          <p className="text-sm text-slate-500 mb-6">
            Terima kasih. Tunjukkan ringkasan ini saat admisi atau simpan di portal pasien.
          </p>
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-left space-y-3 mb-6 text-sm">
            {saved.bookingCode && (
              <div className="flex justify-between gap-4">
                <span className="text-slate-400 font-semibold">Kode booking</span>
                <span className="font-bold text-slate-900">{saved.bookingCode}</span>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <span className="text-slate-400 font-semibold">Keluhan</span>
              <span className="font-bold text-slate-900 text-right">{saved.chiefComplaint}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400 font-semibold">Durasi</span>
              <span className="font-bold text-slate-900">{saved.duration}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400 font-semibold">Alergi</span>
              <span className="font-bold text-slate-900 text-right">{saved.allergies}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400 font-semibold">Obat saat ini</span>
              <span className="font-bold text-slate-900 text-right">{saved.currentMeds}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400 font-semibold">Riwayat</span>
              <span className="font-bold text-slate-900 text-right">{saved.medicalHistory}</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 bg-blue-900 text-white text-sm font-bold px-5 py-3 rounded-full hover:bg-blue-800"
            >
              Ke Portal Pasien <ArrowRight size={14} />
            </Link>
            <Link
              href="/visit-prep"
              className="inline-flex items-center justify-center gap-2 border border-slate-200 text-slate-700 text-sm font-semibold px-5 py-3 rounded-full hover:border-blue-300"
            >
              Persiapan kunjungan
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className="max-w-2xl mx-auto bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-5"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
              <ClipboardList size={18} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">5 pertanyaan singkat</h2>
              <p className="text-xs text-slate-500">Bukan diagnosis — hanya membantu konsultasi</p>
            </div>
          </div>

          <div>
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">
              Kode booking (opsional)
            </label>
            <input
              type="text"
              value={bookingCode}
              onChange={(e) => setBookingCode(e.target.value)}
              placeholder="Contoh: THF-12345678"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">
              1. Keluhan utama *
            </label>
            <textarea
              required
              rows={3}
              value={chiefComplaint}
              onChange={(e) => setChiefComplaint(e.target.value)}
              placeholder="Contoh: demam dan batuk sejak beberapa hari..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">
              2. Sejak kapan keluhan muncul?
            </label>
            <div className="flex flex-wrap gap-2">
              {DURATIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setDuration(item)}
                  className={`px-3 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    duration === item
                      ? 'bg-blue-900 text-white border-blue-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">
              3. Alergi obat / makanan
            </label>
            <input
              type="text"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              placeholder="Contoh: alergi penicillin / tidak ada"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">
              4. Obat yang sedang dikonsumsi
            </label>
            <input
              type="text"
              value={currentMeds}
              onChange={(e) => setCurrentMeds(e.target.value)}
              placeholder="Contoh: paracetamol, vitamin / tidak ada"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">
              5. Riwayat penyakit / komorbid
            </label>
            <textarea
              rows={3}
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              placeholder="Contoh: hipertensi, diabetes, asma / tidak ada"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-xl py-3.5 text-sm transition-colors"
          >
            Simpan pre-visit
          </button>
        </form>
      )}
    </InfoPageShell>
  )
}
