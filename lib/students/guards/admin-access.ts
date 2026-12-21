import 'server-only'

import { requireAdminRole } from '../../auth/authorization'
import { getCurrentUser } from '../../auth/current-user'
import type { SafeUser } from '../../auth/types'
import { StudentAccessDeniedError } from '../errors'

export async function assertAdminStudentDataAccess(): Promise<SafeUser> {
  const user = await getCurrentUser()

  if (!user || !requireAdminRole(user.role)) {
    throw new StudentAccessDeniedError()
  }

  return user
}