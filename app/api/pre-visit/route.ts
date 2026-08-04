import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'

const schema = z.object({
  bookingCode: z.string().optional(),
  chiefComplaint: z.string().min(3),
  duration: z.string().min(1),
  allergies: z.string().min(1),
  currentMeds: z.string().min(1),
  medicalHistory: z.string().min(1),
})

export async function GET(req: NextRequest) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const code = req.nextUrl.searchParams.get('code')?.trim()
  const items = await prisma.preVisit.findMany({
    where: {
      patientId: patient.id,
      ...(code ? { bookingCode: code } : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: 20,
  })

  return NextResponse.json({
    preVisits: items,
    latest: items[0] ?? null,
  })
}

export async function POST(req: Request) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Silakan masuk dulu' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Data pre-visit tidak valid' }, { status: 400 })
    }

    let appointmentId: string | undefined
    if (parsed.data.bookingCode) {
      const appointment = await prisma.appointment.findFirst({
        where: {
          code: parsed.data.bookingCode,
          patientId: patient.id,
        },
      })
      appointmentId = appointment?.id
    }

    const preVisit = await prisma.preVisit.create({
      data: {
        patientId: patient.id,
        appointmentId,
        bookingCode: parsed.data.bookingCode || null,
        chiefComplaint: parsed.data.chiefComplaint.trim(),
        duration: parsed.data.duration,
        allergies: parsed.data.allergies.trim(),
        currentMeds: parsed.data.currentMeds.trim(),
        medicalHistory: parsed.data.medicalHistory.trim(),
      },
    })

    return NextResponse.json({ preVisit })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menyimpan pre-visit' }, { status: 500 })
  }
}
