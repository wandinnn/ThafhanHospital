'use client'

import { useCallback, useEffect, useState } from 'react'
import { Ticket, RefreshCw, MapPin, User, Clock } from 'lucide-react'

type QueueTicketView = {
  id: string
  number: number
  displayCode: string
  branchName: string
  specialty: string
  doctorName: string
  visitDate: string
  timeSlot: string
  bookingCode: string
  status: string
  statusLabel: string
  ahead: number
  etaMinutes: number
  etaText: string
}

export default function DashboardQueue() {
  const [tickets, setTickets] = useState<QueueTicketView[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const load = useCallback(async (soft = false) => {
    if (soft) setRefreshing(true)
    try {
      const res = await fetch('/api/queue')
      if (res.ok) {
        const data = await res.json()
        setTickets(data.tickets ?? [])
      }
    } catch {
      // ignore
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    load()
    const id = setInterval(() => load(true), 30000)
    const onUpdate = () => load(true)
    window.addEventListener('thafhan-queue-updated', onUpdate)
    return () => {
      clearInterval(id)
      window.removeEventListener('thafhan-queue-updated', onUpdate)
    }
  }, [load])

  if (loading) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm mb-5">
        <p className="text-sm text-slate-400">Memuat antrean...</p>
      </div>
    )
  }

  if (tickets.length === 0) return null

  const ticket = tickets[0]

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm mb-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-blue-900/50 mb-1">
            Antrean Saya
          </p>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Ticket size={18} className="text-blue-900" />
            Tiket poliklinik
          </h3>
        </div>
        <button
          type="button"
          onClick={() => load(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-blue-900 disabled:opacity-50"
        >
          <RefreshCw size={12} className={refreshing ? 'animate-spin' : ''} />
          Perbarui
        </button>
      </div>

      <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50/80 to-blue-50/60 p-5 text-center mb-4">
        <p className="text-[10px] font-black uppercase tracking-widest text-teal-800/60 mb-2">
          Nomor antrean
        </p>
        <p className="text-5xl font-black text-blue-900 tracking-tight mb-1">
          {ticket.displayCode}
        </p>
        <p className="text-xs font-semibold text-slate-500">{ticket.statusLabel}</p>
      </div>

      <p className="text-sm font-semibold text-slate-800 text-center mb-4">{ticket.etaText}</p>

      <ul className="space-y-2 text-sm text-slate-700 mb-3">
        <li className="flex items-start gap-2">
          <User size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
          <span>
            {ticket.doctorName}
            <span className="text-slate-400"> · {ticket.specialty}</span>
          </span>
        </li>
        <li className="flex items-start gap-2">
          <MapPin size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
          <span>{ticket.branchName}</span>
        </li>
        <li className="flex items-start gap-2">
          <Clock size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
          <span>
            {ticket.visitDate} · {ticket.timeSlot}
          </span>
        </li>
      </ul>

      <p className="text-[11px] text-slate-400 leading-relaxed">
        Booking {ticket.bookingCode}. Tunjukkan nomor ini di loket / area tunggu poli. ETA
        bersifat estimasi.
      </p>
    </div>
  )
}
