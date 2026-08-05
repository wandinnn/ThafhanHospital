import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'
import { FAMILY_RELATIONS } from '@/lib/family'

const createSchema = z.object({
  name: z.string().trim().min(2).max(80),
  relation: z.enum(FAMILY_RELATIONS),
  birthDate: z.string().trim().max(40).optional().nullable(),
  bloodType: z.string().trim().max(5).optional().nullable(),
})

function serialize(m: {
  id: string
  name: string
  relation: string
  birthDate: string | null
  bloodType: string | null
}) {
  return {
    id: m.id,
    name: m.name,
    relation: m.relation,
    birthDate: m.birthDate,
    bloodType: m.bloodType,
  }
}

export async function GET() {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const members = await prisma.familyMember.findMany({
    where: { patientId: patient.id },
    orderBy: { createdAt: 'asc' },
  })

  return NextResponse.json({
    self: { id: 'self', name: patient.name, relation: 'Diri sendiri' },
    members: members.map(serialize),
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
      return NextResponse.json({ error: 'Data anggota tidak valid' }, { status: 400 })
    }

    const count = await prisma.familyMember.count({ where: { patientId: patient.id } })
    if (count >= 8) {
      return NextResponse.json({ error: 'Maksimal 8 anggota keluarga' }, { status: 400 })
    }

    const member = await prisma.familyMember.create({
      data: {
        patientId: patient.id,
        name: parsed.data.name,
        relation: parsed.data.relation,
        birthDate: parsed.data.birthDate || null,
        bloodType: parsed.data.bloodType || null,
      },
    })

    return NextResponse.json({ member: serialize(member) })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menambah anggota' }, { status: 500 })
  }
}
