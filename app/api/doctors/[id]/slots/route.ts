import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const legacyId = Number(params.id)
  const doctor = Number.isFinite(legacyId)
    ? await prisma.doctor.findUnique({ where: { legacyId } })
    : await prisma.doctor.findUnique({ where: { id: params.id } })

  if (!doctor) {
    return NextResponse.json({ error: 'Dokter tidak ditemukan' }, { status: 404 })
  }

  const slots = await prisma.scheduleSlot.findMany({
    where: { doctorId: doctor.id },
    orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
  })

  return NextResponse.json({
    doctorId: doctor.legacyId,
    days: JSON.parse(doctor.scheduleJson) as string[],
    slots: slots.map((s) => ({
      id: s.id,
      dayOfWeek: s.dayOfWeek,
      startTime: s.startTime,
      endTime: s.endTime,
      label: s.label,
    })),
  })
}
