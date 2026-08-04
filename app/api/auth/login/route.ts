import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import {
  createSession,
  patientPublic,
  verifyPassword,
} from '@/lib/auth'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Data tidak valid' }, { status: 400 })
    }

    const email = parsed.data.email.toLowerCase().trim()
    const patient = await prisma.patient.findUnique({ where: { email } })
    if (!patient) {
      return NextResponse.json({ error: 'Email atau password salah' }, { status: 401 })
    }

    const ok = await verifyPassword(parsed.data.password, patient.passwordHash)
    if (!ok) {
      return NextResponse.json({ error: 'Email atau password salah' }, { status: 401 })
    }

    await createSession(patient.id)
    return NextResponse.json({ patient: patientPublic(patient) })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal masuk' }, { status: 500 })
  }
}
