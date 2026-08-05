import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { BLOOD_TYPES, bloodStatusFromUnits } from '@/lib/blood'

export async function GET(req: NextRequest) {
  const branchName = req.nextUrl.searchParams.get('branch')?.trim()

  const stocks = await prisma.bloodStock.findMany({
    where: branchName ? { branch: { name: branchName } } : undefined,
    include: { branch: true },
    orderBy: [{ branch: { name: 'asc' } }, { bloodType: 'asc' }],
  })

  const byBranch = new Map<
    string,
    {
      branchId: string
      branchName: string
      city: string
      stocks: {
        id: string
        bloodType: string
        units: number
        status: string
        updatedAt: string
      }[]
    }
  >()

  for (const item of stocks) {
    const key = item.branchId
    if (!byBranch.has(key)) {
      byBranch.set(key, {
        branchId: item.branchId,
        branchName: item.branch.name,
        city: item.branch.city,
        stocks: [],
      })
    }
    byBranch.get(key)!.stocks.push({
      id: item.id,
      bloodType: item.bloodType,
      units: item.units,
      status: bloodStatusFromUnits(item.units),
      updatedAt: item.updatedAt.toISOString(),
    })
  }

  // Ensure every blood type appears even if missing in DB for a branch
  const branchGroups = Array.from(byBranch.values())
  for (const group of branchGroups) {
    const existing = new Set(group.stocks.map((s) => s.bloodType))
    for (const type of BLOOD_TYPES) {
      if (!existing.has(type)) {
        group.stocks.push({
          id: `${group.branchId}-${type}`,
          bloodType: type,
          units: 0,
          status: bloodStatusFromUnits(0),
          updatedAt: new Date().toISOString(),
        })
      }
    }
    group.stocks.sort(
      (a, b) =>
        BLOOD_TYPES.indexOf(a.bloodType as (typeof BLOOD_TYPES)[number]) -
        BLOOD_TYPES.indexOf(b.bloodType as (typeof BLOOD_TYPES)[number])
    )
  }

  return NextResponse.json({
    bloodTypes: BLOOD_TYPES,
    branches: branchGroups,
    note: 'Stok dikelola manual di database lokal (bukan realtime SIMRS).',
  })
}
