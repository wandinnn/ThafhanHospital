import type { Doctor as DoctorModel, Specialty, Branch } from '@prisma/client'

type DoctorWithRelations = DoctorModel & {
  specialty: Specialty
  branch: Branch
  slots?: { dayOfWeek: string; label: string }[]
}

export function mapDoctor(doctor: DoctorWithRelations) {
  let schedule: string[] = []
  try {
    schedule = JSON.parse(doctor.scheduleJson) as string[]
  } catch {
    schedule = []
  }

  return {
    id: doctor.legacyId,
    dbId: doctor.id,
    name: doctor.name,
    credentials: doctor.credentials,
    specialty: doctor.specialty.name,
    hospital: doctor.branch.name,
    rating: doctor.rating,
    reviewCount: doctor.reviewCount,
    experience: doctor.experience,
    schedule,
    available: doctor.available,
    avatarColor: doctor.avatarColor,
    initials: doctor.initials,
    photo: doctor.photo ?? undefined,
  }
}

export function doctorDisplayName(name: string, credentials: string) {
  return credentials ? `${name}, ${credentials}` : name
}
