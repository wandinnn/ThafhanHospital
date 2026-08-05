import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'

const ALLOWED = ['PENDING', 'CONFIRMED', 'SCHEDULED', 'DONE', 'CANCELLED'] as const

const schema = z.object({
  status: z.enum(ALLOWED),
})

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const order = await prisma.serviceOrder.findFirst({
    where: { id: params.id, patientId: patient.id },
  })

  if (!order) {
    return NextResponse.json({ error: 'Pesanan tidak ditemukan' }, { status: 404 })
  }

  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Status tidak valid' }, { status: 400 })
    }

    const updated = await prisma.serviceOrder.update({
      where: { id: order.id },
      data: { status: parsed.data.status },
    })

    return NextResponse.json({
      order: {
        id: updated.id,
        code: updated.code,
        status: updated.status,
      },
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memperbarui status' }, { status: 500 })
  }
}
