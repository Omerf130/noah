import { z } from 'zod'
import {
  ADMIN_STUDENT_LIST_SORTS,
  MANAGED_STUDENT_SERVICE_FILTERS,
  MANAGED_STUDENT_STATUSES,
  type AdminStudentListSort,
} from '../constants'

export type AdminStudentListParams = {
  q?: string
  institution?: string
  service?: (typeof MANAGED_STUDENT_SERVICE_FILTERS)[number]
  status?: (typeof MANAGED_STUDENT_STATUSES)[number]
  sort: AdminStudentListSort
  page: number
}

const sortSchema = z.enum(ADMIN_STUDENT_LIST_SORTS).catch('joined-desc' as AdminStudentListSort)

const pageSchema = z.coerce.number().int().min(1).max(500).catch(1)

const adminStudentListParamsSchema = z.object({
  q: z.string().trim().min(1).max(120).optional(),
  institution: z.string().trim().min(1).max(160).optional(),
  service: z.enum(MANAGED_STUDENT_SERVICE_FILTERS).optional(),
  status: z.enum(MANAGED_STUDENT_STATUSES).optional(),
  sort: sortSchema,
  page: pageSchema,
})

function readParam(
  searchParams: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined {
  const value = searchParams[key]
  if (Array.isArray(value)) {
    return value[0]?.trim() || undefined
  }

  const trimmed = value?.trim()
  return trimmed ? trimmed : undefined
}

export function parseAdminStudentListParams(
  searchParams: Record<string, string | string[] | undefined>,
): AdminStudentListParams {
  const parsed = adminStudentListParamsSchema.safeParse({
    q: readParam(searchParams, 'q'),
    institution: readParam(searchParams, 'institution'),
    service: readParam(searchParams, 'service'),
    status: readParam(searchParams, 'status'),
    sort: readParam(searchParams, 'sort'),
    page: readParam(searchParams, 'page'),
  })

  if (parsed.success) {
    return parsed.data
  }

  return {
    sort: 'joined-desc',
    page: 1,
  }
}

export function hasActiveAdminStudentListFilters(params: AdminStudentListParams): boolean {
  return Boolean(params.q || params.institution || params.service || params.status)
}

export function buildAdminStudentListQueryString(
  params: AdminStudentListParams,
  overrides?: Partial<AdminStudentListParams>,
): string {
  const merged = { ...params, ...overrides }
  const query = new URLSearchParams()

  if (merged.q) {
    query.set('q', merged.q)
  }

  if (merged.institution) {
    query.set('institution', merged.institution)
  }

  if (merged.service) {
    query.set('service', merged.service)
  }

  if (merged.status) {
    query.set('status', merged.status)
  }

  if (merged.sort !== 'joined-desc') {
    query.set('sort', merged.sort)
  }

  if (merged.page > 1) {
    query.set('page', String(merged.page))
  }

  const value = query.toString()
  return value ? `?${value}` : ''
}