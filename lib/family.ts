export const FAMILY_RELATIONS = [
  'Pasangan',
  'Anak',
  'Orang tua',
  'Saudara',
  'Lainnya',
] as const

export type FamilyRelation = (typeof FAMILY_RELATIONS)[number]

export const SELF_BOOKING_KEY = 'self'

export type FamilyMemberView = {
  id: string
  name: string
  relation: string
  birthDate: string | null
  bloodType: string | null
}

export function formatForLabel(forName?: string | null, forRelation?: string | null) {
  if (!forName) return null
  if (!forRelation || forRelation === 'Diri sendiri') return forName
  return `${forName} (${forRelation})`
}
