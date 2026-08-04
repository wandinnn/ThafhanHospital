'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ClipboardList, ArrowRight } from 'lucide-react'
import { getLatestPreVisit, type PreVisitIntake } from '@/lib/previsit'

export default function DashboardPreVisit() {
  const [intake, setIntake] = useState<PreVisitIntake | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch('/api/pre-visit')
        if (res.ok) {
          const data = await res.json()
          const latest = data.latest
          if (!cancelled && latest) {
            setIntake({
              id: latest.id,
              bookingCode: latest.bookingCode ?? undefined,
              chiefComplaint: latest.chiefComplaint,
              duration: latest.duration,
              allergies: latest.allergies,
              currentMeds: latest.currentMeds,
              medicalHistory: latest.medicalHistory,
              createdAt: latest.createdAt,
            })
            return
          }
        }
      } catch {
        // fallback
      }
      if (!cancelled) setIntake(getLatestPreVisit())
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-3">
        <ClipboardList size={18} className="text-blue-900" />
        <h3 className="font-bold text-slate-900">Pre-Visit</h3>
      </div>

      {intake ? (
        <>
          <p className="text-sm text-slate-500 mb-3">
            Formulir terakhir tersimpan
            {intake.bookingCode ? (
              <>
                {' '}
                untuk kode <span className="font-semibold text-slate-800">{intake.bookingCode}</span>
              </>
            ) : null}
            .
          </p>
          <p className="text-sm text-slate-800 font-semibold mb-4 line-clamp-2">
            Keluhan: {intake.chiefComplaint}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={intake.bookingCode ? `/pre-visit?code=${encodeURIComponent(intake.bookingCode)}` : '/pre-visit'}
              className="inline-flex items-center gap-1 text-xs font-bold text-teal-600"
            >
              Lihat / edit <ArrowRight size={12} />
            </Link>
            <Link
              href="/visit-prep"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-900"
            >
              Persiapan kunjungan <ArrowRight size={12} />
            </Link>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-slate-500 mb-4">
            Belum ada pre-visit. Isi 5 pertanyaan singkat agar konsultasi lebih efisien.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pre-visit"
              className="inline-flex items-center gap-1 text-xs font-bold text-teal-600"
            >
              Isi pre-visit <ArrowRight size={12} />
            </Link>
            <Link
              href="/visit-prep"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-900"
            >
              Persiapan kunjungan <ArrowRight size={12} />
            </Link>
          </div>
        </>
      )}
    </div>
  )
}
