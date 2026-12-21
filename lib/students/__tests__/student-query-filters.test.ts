import { describe, expect, it } from 'vitest'
import { buildManagedStudentListFilter } from '../queries/student-query-filters'

describe('managed student list filters', () => {
  it('excludes archived students by default', () => {
    expect(buildManagedStudentListFilter({ sort: 'joined-desc', page: 1 })).toEqual({
      status: { $ne: 'archived' },
    })
  })

  it('supports explicit archived status filtering', () => {
    expect(
      buildManagedStudentListFilter({ sort: 'joined-desc', page: 1, status: 'archived' }),
    ).toEqual({
      status: 'archived',
    })
  })

  it('combines service, institution, and search filters', () => {
    expect(
      buildManagedStudentListFilter({
        sort: 'joined-desc',
        page: 1,
        institution: 'בר אילן',
        service: 'personal-mentoring',
        q: '052',
      }),
    ).toEqual({
      status: { $ne: 'archived' },
      educationalInstitution: 'בר אילן',
      'services.personalMentoring': true,
      $or: [
        { firstName: { $regex: '052', $options: 'i' } },
        { lastName: { $regex: '052', $options: 'i' } },
        { email: { $regex: '052', $options: 'i' } },
        { phone: { $regex: '052', $options: 'i' } },
      ],
    })
  })
})