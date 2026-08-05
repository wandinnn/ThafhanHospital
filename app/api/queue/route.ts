import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'
import { doctorDisplayName } from '@/lib/mappers'
import { getVisitHorizon } from '@/lib/visit-checklist'
import {
  estimateEtaMinutes,
  etaLabel,
  formatQueueCode,
  queueStatusLabel,
  specialtyPrefix,
} from '@/lib/queue'

const checkInSchema = z.object({
  appointmentId: z.string().min(1),
})

async function serializeTicket(ticket: {
  id: string
  number: number
  displayCode: string
  branchName: string
  specialty: string
  doctorName: string
  visitDate: string
  status: string
  checkedInAt: Date
  appointment: { code: string; timeSlot: string }
}) {
  const ahead =
    ticket.status === 'WAITING'
      ? await prisma.queueTicket.count({
          where: {
            visitDate: ticket.visitDate,
            specialty: ticket.specialty,
            branchName: ticket.branchName,
            status: 'WAITING',
            number: { lt: ticket.number },
          },
        })
      : 0

  return {
    id: ticket.id,
    number: ticket.number,
    displayCode: ticket.displayCode,
    branchName: ticket.branchName,
    specialty: ticket.specialty,
    doctorName: ticket.doctorName,
    visitDate: ticket.visitDate,
    timeSlot: ticket.appointment.timeSlot,
    bookingCode: ticket.appointment.code,
    status: ticket.status,
    statusLabel: queueStatusLabel(ticket.status),
    ahead,
    etaMinutes: estimateEtaMinutes(ahead),
    etaText: etaLabel(ahead),
    checkedInAt: ticket.checkedInAt.toISOString(),
  }
}

export async function GET() {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const tickets = await prisma.queueTicket.findMany({
    where: {
      patientId: patient.id,
      status: { in: ['WAITING', 'CALLED'] },
    },
    include: { appointment: true },
    orderBy: { checkedInAt: 'desc' },
  })

  const serialized = await Promise.all(tickets.map((t) => serializeTicket(t)))
  return NextResponse.json({ tickets: serialized })
}

export async function POST(req: Request) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Silakan masuk dulu' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const parsed = checkInSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Data check-in tidak valid' }, { status: 400 })
    }

    const appointment = await prisma.appointment.findFirst({
      where: { id: parsed.data.appointmentId, patientId: patient.id },
      include: { doctor: true, queueTicket: true },
    })

    if (!appointment) {
      return NextResponse.json({ error: 'Janji tidak ditemukan' }, { status: 404 })
    }
    if (appointment.status === 'CANCELLED') {
      return NextResponse.json({ error: 'Janji sudah dibatalkan' }, { status: 400 })
    }
    if (appointment.queueTicket) {
      const existing = await prisma.queueTicket.findUnique({
        where: { id: appointment.queueTicket.id },
        include: { appointment: true },
      })
      if (existing) {
        return NextResponse.json({
          ticket: await serializeTicket(existing),
          alreadyCheckedIn: true,
        })
      }
    }

    const horizon = getVisitHorizon(appointment.date)
    if (horizon !== 'H0') {
      return NextResponse.json(
        { error: 'Check-in antrean hanya untuk janji hari ini' },
        { status: 400 }
      )
    }

    const specialty = appointment.specialty
    const branchName = appointment.location
    const visitDate = appointment.date
    const prefix = specialtyPrefix(specialty)

    const last = await prisma.queueTicket.findFirst({
      where: { visitDate, specialty, branchName },
      orderBy: { number: 'desc' },
      select: { number: true },
    })
    const number = (last?.number ?? 0) + 1
    const displayCode = formatQueueCode(prefix, number)

    const ticket = await prisma.queueTicket.create({
      data: {
        number,
        displayCode,
        patientId: patient.id,
        appointmentId: appointment.id,
        branchName,
        specialty,
        doctorName: doctorDisplayName(appointment.doctor.name, appointment.doctor.credentials),
        visitDate,
        status: 'WAITING',
      },
      include: { appointment: true },
    })

    return NextResponse.json({
      ticket: await serializeTicket(ticket),
      alreadyCheckedIn: false,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal check-in antrean' }, { status: 500 })
  }
}
