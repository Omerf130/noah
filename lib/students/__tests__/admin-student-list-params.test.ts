import { describe, expect, it } from 'vitest'
import {
  buildAdminStudentListQueryString,
  parseAdminStudentListParams,
} from '../validators/admin-student-list'

describe('admin student list params', () => {
  it('parses validated search, filter, sort, and page params', () => {
    const params = parseAdminStudentListParams({
      q: ' נועה ',
      institution: 'אוניברסיטת חיפה',
      service: 'private-lessons',
      status: 'active',
      sort: 'name-asc',
      page: '2',
    })

    expect(params).toEqual({
      q: 'נועה',
      institution: 'אוניברסיטת חיפה',
      service: 'private-lessons',
      status: 'active',
      sort: 'name-asc',
      page: 2,
    })
  })

  it('falls back to safe defaults for invalid values', () => {
    expect(parseAdminStudentListParams({ sort: 'bad-sort', page: '-3' })).toEqual({
      sort: 'joined-desc',
      page: 1,
    })
  })

  it('omits page from query string when resetting to first page', () => {
    const query = buildAdminStudentListQueryString(
      {
        q: 'דנה',
        sort: 'joined-desc',
        page: 3,
      },
      { page: 1 },
    )

    expect(query).toBe('?q=%D7%93%D7%A0%D7%94')
  })
})