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
  familyMemberId: z.string().optional().nullable(),
})

function mapAppointment(a: {
  id: string
  code: string
  specialty: string
  location: string
  date: string
  timeSlot: string
  status: string
  meetingUrl: string | null
  forName: string | null
  forRelation: string | null
  familyMemberId: string | null
  createdAt: Date
  doctor: { name: string; credentials: string; specialty: { name: string }; branch: { name: string } }
}) {
  return {
    id: a.id,
    code: a.code,
    doctor: doctorDisplayName(a.doctor.name, a.doctor.credentials),
    specialty: a.specialty || a.doctor.specialty.name,
    location: a.location || a.doctor.branch.name,
    date: a.date,
    timeSlot: a.timeSlot,
    status: a.status,
    meetingUrl: a.meetingUrl,
    forName: a.forName,
    forRelation: a.forRelation,
    familyMemberId: a.familyMemberId,
    createdAt: a.createdAt.toISOString(),
  }
}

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
    appointments: appointments.map(mapAppointment),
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

    let familyMemberId: string | null = null
    let forName = patient.name
    let forRelation = 'Diri sendiri'

    const requestedMemberId = parsed.data.familyMemberId
    if (requestedMemberId && requestedMemberId !== 'self') {
      const member = await prisma.familyMember.findFirst({
        where: { id: requestedMemberId, patientId: patient.id },
      })
      if (!member) {
        return NextResponse.json({ error: 'Anggota keluarga tidak ditemukan' }, { status: 400 })
      }
      familyMemberId = member.id
      forName = member.name
      forRelation = member.relation
    }

    const code = generateBookingCode()
    const meetingUrl = buildMeetingUrl(code)

    const appointment = await prisma.appointment.create({
      data: {
        code,
        patientId: patient.id,
        doctorId: doctor.id,
        familyMemberId,
        forName,
        forRelation,
        date: parsed.data.date,
        timeSlot: parsed.data.timeSlot,
        location: parsed.data.location || doctor.branch.name,
        specialty: parsed.data.specialty || doctor.specialty.name,
        status: 'CONFIRMED',
        meetingUrl,
      },
      include: { doctor: { include: { specialty: true, branch: true } } },
    })

    return NextResponse.json({
      appointment: mapAppointment(appointment),
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal membuat janji' }, { status: 500 })
  }
}
