'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckSquare, ClipboardList, MessageCircle, ArrowRight } from 'lucide-react'
import {
  buildVisitChecklistItems,
  findUpcomingVisitChecklist,
  horizonLabel,
} from '@/lib/visit-checklist'
import { bookingReminderMessage, buildWaUrl } from '@/lib/whatsapp'
import type { StoredAppointment } from '@/lib/booking'

type ApiAppointment = StoredAppointment & { status?: string }

export default function DashboardVisitChecklist() {
  const [payload, setPayload] = useState<{
    appointment: ApiAppointment
    horizon: 'H0' | 'H1'
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch('/api/appointments')
        if (!res.ok) {
          if (!cancelled) setLoading(false)
          return
        }
        const data = await res.json()
        const found = findUpcomingVisitChecklist(data.appointments ?? [])
        if (!cancelled) {
          setPayload(found)
          if (found) {
            const key = `thafhan_checklist_${found.appointment.code}`
            try {
              const raw = localStorage.getItem(key)
              if (raw) setChecked(JSON.parse(raw) as Record<string, boolean>)
            } catch {
              // ignore
            }
          }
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

  const toggle = (id: string, code: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      try {
        localStorage.setItem(`thafhan_checklist_${code}`, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  if (loading || !payload) return null

  const { appointment, horizon } = payload
  const items = buildVisitChecklistItems({
    specialty: appointment.specialty,
    horizon,
  })
  const doneCount = items.filter((i) => checked[i.id]).length
  const waUrl = buildWaUrl(bookingReminderMessage(appointment))

  return (
    <div className="bg-white border border-teal-100 rounded-2xl p-6 shadow-sm mb-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <CheckSquare size={18} className="text-teal-600" />
          <div>
            <h3 className="font-bold text-slate-900">Checklist Kunjungan</h3>
            <p className="text-xs text-slate-500">
              {horizonLabel(horizon)} · {appointment.date} · {appointment.timeSlot}
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
          {doneCount}/{items.length} siap
        </span>
      </div>

      <p className="text-sm text-slate-600 mb-4">
        Kode <span className="font-bold text-slate-900">{appointment.code}</span>
        {' · '}
        {appointment.doctor} · {appointment.location}
      </p>

      <ul className="space-y-2 mb-5">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-slate-100 px-3 py-2.5 hover:border-teal-200 transition-colors">
              <input
                type="checkbox"
                checked={!!checked[item.id]}
                onChange={() => toggle(item.id, appointment.code)}
                className="mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <span
                className={`text-sm ${
                  checked[item.id] ? 'text-slate-400 line-through' : 'text-slate-700'
                }`}
              >
                {item.label}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/visit-prep"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900"
        >
          <ClipboardList size={13} /> Panduan lengkap <ArrowRight size={12} />
        </Link>
        <Link href="/pre-visit" className="inline-flex items-center gap-1 text-xs font-bold text-teal-600">
          Isi pre-visit
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700"
        >
          <MessageCircle size={13} /> Kirim pengingat WA
        </a>
      </div>
    </div>
  )
}
