import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import {
  createSession,
  generateMrId,
  hashPassword,
  patientPublic,
} from '@/lib/auth'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  bloodType: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Data tidak valid' }, { status: 400 })
    }

    const email = parsed.data.email.toLowerCase().trim()
    const existing = await prisma.patient.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: 'Email sudah terdaftar' }, { status: 409 })
    }

    const patient = await prisma.patient.create({
      data: {
        email,
        name: parsed.data.name.trim(),
        passwordHash: await hashPassword(parsed.data.password),
        mrId: generateMrId(),
        bloodType: parsed.data.bloodType?.trim() || null,
      },
    })

    await createSession(patient.id)
    return NextResponse.json({ patient: patientPublic(patient) })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal mendaftar' }, { status: 500 })
  }
}
