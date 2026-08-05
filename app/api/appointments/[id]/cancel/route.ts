import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'

export async function PATCH(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const appointment = await prisma.appointment.findFirst({
    where: { id: params.id, patientId: patient.id },
  })

  if (!appointment) {
    return NextResponse.json({ error: 'Janji tidak ditemukan' }, { status: 404 })
  }

  if (appointment.status === 'CANCELLED') {
    return NextResponse.json({
      appointment: {
        id: appointment.id,
        code: appointment.code,
        status: appointment.status,
      },
    })
  }

  const updated = await prisma.appointment.update({
    where: { id: appointment.id },
    data: { status: 'CANCELLED' },
  })

  return NextResponse.json({
    appointment: {
      id: updated.id,
      code: updated.code,
      status: updated.status,
    },
  })
}
