import type { AdminStudentListParams } from '../validators/admin-student-list'
import type { AdminStudentListSort } from '../constants'

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function buildManagedStudentListFilter(
  params: AdminStudentListParams,
): Record<string, unknown> {
  const filter: Record<string, unknown> = {}

  if (params.status) {
    filter.status = params.status
  } else {
    filter.status = { $ne: 'archived' }
  }

  if (params.institution) {
    filter.educationalInstitution = params.institution
  }

  if (params.service === 'private-lessons') {
    filter['services.privateLessons'] = true
  } else if (params.service === 'personal-mentoring') {
    filter['services.personalMentoring'] = true
  } else if (params.service === 'none') {
    filter['services.privateLessons'] = false
    filter['services.personalMentoring'] = false
  }

  if (params.q) {
    const tokens = params.q.trim().split(/\s+/).filter(Boolean)

    if (tokens.length === 1) {
      const pattern = escapeRegex(tokens[0])
      filter.$or = [
        { firstName: { $regex: pattern, $options: 'i' } },
        { lastName: { $regex: pattern, $options: 'i' } },
        { email: { $regex: pattern, $options: 'i' } },
        { phone: { $regex: pattern, $options: 'i' } },
      ]
    } else if (tokens.length > 1) {
      filter.$and = tokens.map((token) => {
        const pattern = escapeRegex(token)
        return {
          $or: [
            { firstName: { $regex: pattern, $options: 'i' } },
            { lastName: { $regex: pattern, $options: 'i' } },
            { email: { $regex: pattern, $options: 'i' } },
            { phone: { $regex: pattern, $options: 'i' } },
          ],
        }
      })
    }
  }

  return filter
}

export function buildManagedStudentListSort(sort: AdminStudentListSort): Record<string, 1 | -1> {
  switch (sort) {
    case 'joined-asc':
      return { joinedAt: 1 }
    case 'name-asc':
      return { lastName: 1, firstName: 1 }
    case 'name-desc':
      return { lastName: -1, firstName: -1 }
    case 'joined-desc':
    default:
      return { joinedAt: -1 }
  }
}