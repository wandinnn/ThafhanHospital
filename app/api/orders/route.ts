import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { generateBookingCode, getCurrentPatient } from '@/lib/auth'

const createSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.number(),
        name: z.string().min(1),
        price: z.number().int().nonnegative(),
      })
    )
    .min(1),
  note: z.string().optional(),
})

export async function GET() {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const orders = await prisma.serviceOrder.findMany({
    where: { patientId: patient.id },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({
    orders: orders.map((o) => ({
      id: o.id,
      code: o.code,
      items: JSON.parse(o.itemsJson) as { id: number; name: string; price: number }[],
      totalAmount: o.totalAmount,
      status: o.status,
      note: o.note,
      createdAt: o.createdAt.toISOString(),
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
      return NextResponse.json({ error: 'Data pesanan tidak valid' }, { status: 400 })
    }

    const totalAmount = parsed.data.items.reduce((sum, item) => sum + item.price, 0)
    const code = `ORD-${generateBookingCode().replace('THF-', '')}`

    const order = await prisma.serviceOrder.create({
      data: {
        code,
        patientId: patient.id,
        itemsJson: JSON.stringify(parsed.data.items),
        totalAmount,
        status: 'PENDING',
        note: parsed.data.note?.trim() || null,
      },
    })

    return NextResponse.json({
      order: {
        id: order.id,
        code: order.code,
        items: parsed.data.items,
        totalAmount: order.totalAmount,
        status: order.status,
        createdAt: order.createdAt.toISOString(),
      },
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal membuat pesanan' }, { status: 500 })
  }
}
