import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { generateBookingCode, getCurrentPatient } from '@/lib/auth'
import { doctorDisplayName } from '@/lib/mappers'
import { buildMeetingUrl } from '@/lib/whatsapp'

const createSchema = z.object({
  doctorId: z.union([z.number(), z.string()]),
  date: z.string().min(1),
  timeSlot: z.string().min(1),
  location: z.string().optional(),
  specialty: z.string().optional(),
  teleconsult: z.boolean().optional(),
})

export async function GET() {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const appointments = await prisma.appointment.findMany({
    where: { patientId: patient.id },
    include: { doctor: { include: { specialty: true, branch: true } } },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({
    appointments: appointments.map((a) => ({
      id: a.id,
      code: a.code,
      doctor: doctorDisplayName(a.doctor.name, a.doctor.credentials),
      specialty: a.specialty || a.doctor.specialty.name,
      location: a.location || a.doctor.branch.name,
      date: a.date,
      timeSlot: a.timeSlot,
      status: a.status,
      meetingUrl: a.meetingUrl,
      createdAt: a.createdAt.toISOString(),
    })),
  })
}

export async function POST(req: Request) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Silakan masuk dulu' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const parsed = createSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Data janji tidak valid' }, { status: 400 })
    }

    const rawId = parsed.data.doctorId
    const legacyId = typeof rawId === 'string' ? Number(rawId) : rawId
    const doctor = Number.isFinite(legacyId)
      ? await prisma.doctor.findUnique({
          where: { legacyId },
          include: { specialty: true, branch: true },
        })
      : await prisma.doctor.findUnique({
          where: { id: String(rawId) },
          include: { specialty: true, branch: true },
        })

    if (!doctor) {
      return NextResponse.json({ error: 'Dokter tidak ditemukan' }, { status: 404 })
    }

    const code = generateBookingCode()
    const meetingUrl = buildMeetingUrl(code)

    const appointment = await prisma.appointment.create({
      data: {
        code,
        patientId: patient.id,
        doctorId: doctor.id,
        date: parsed.data.date,
        timeSlot: parsed.data.timeSlot,
        location: parsed.data.location || doctor.branch.name,
        specialty: parsed.data.specialty || doctor.specialty.name,
        status: 'CONFIRMED',
        meetingUrl,
      },
      include: { doctor: true },
    })

    return NextResponse.json({
      appointment: {
        id: appointment.id,
        code: appointment.code,
        doctor: doctorDisplayName(doctor.name, doctor.credentials),
        specialty: appointment.specialty,
        location: appointment.location,
        date: appointment.date,
        timeSlot: appointment.timeSlot,
        status: appointment.status,
        meetingUrl: appointment.meetingUrl,
        createdAt: appointment.createdAt.toISOString(),
      },
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal membuat janji' }, { status: 500 })
  }
}
