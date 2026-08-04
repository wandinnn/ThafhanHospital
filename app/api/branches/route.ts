import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const branches = await prisma.branch.findMany({ orderBy: { name: 'asc' } })
  return NextResponse.json({
    branches: branches.map((b) => ({ id: b.id, name: b.name, city: b.city })),
  })
}
