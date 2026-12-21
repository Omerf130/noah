import { z } from 'zod'
import { ADMIN_STUDENT_PROFILE_TABS, type AdminStudentProfileTab } from '../constants'

const tabSchema = z.enum(ADMIN_STUDENT_PROFILE_TABS).catch('overview' as AdminStudentProfileTab)

export function parseAdminStudentProfileTab(
  searchParams: Record<string, string | string[] | undefined>,
): AdminStudentProfileTab {
  const raw = searchParams.tab
  const value = Array.isArray(raw) ? raw[0] : raw
  return tabSchema.parse(value)
}