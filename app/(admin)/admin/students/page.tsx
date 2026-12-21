import StudentListEmptyState from '../../../components/admin/students/StudentListEmptyState'
import StudentListFilters from '../../../components/admin/students/StudentListFilters'
import StudentListPagination from '../../../components/admin/students/StudentListPagination'
import StudentMetricsRow from '../../../components/admin/students/StudentMetricsRow'
import StudentMobileList from '../../../components/admin/students/StudentMobileList'
import StudentPageHeader from '../../../components/admin/students/StudentPageHeader'
import StudentTable from '../../../components/admin/students/StudentTable'
import styles from '../../../components/admin/students/StudentManagement.module.scss'
import { requireAdmin } from '../../../../lib/auth/current-user'
import { StudentDataQueryError } from '../../../../lib/students/errors'
import { listManagedStudentInstitutions } from '../../../../lib/students/queries/admin-student-institutions-query'
import { listManagedStudents } from '../../../../lib/students/queries/admin-student-list-query'
import { getManagedStudentMetrics } from '../../../../lib/students/queries/admin-student-metrics-query'
import {
  hasActiveAdminStudentListFilters,
  parseAdminStudentListParams,
} from '../../../../lib/students/validators/admin-student-list'
import { buildPageMetadata } from '../../../../lib/seo'

export const runtime = 'nodejs'

export const metadata = buildPageMetadata({
  title: 'ניהול סטודנטים',
  description: 'ניהול סטודנטים מנוהלים באזור הניהול של נוח.',
  path: '/admin/students',
  noIndex: true,
})

type AdminStudentsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function AdminStudentsPage({ searchParams }: AdminStudentsPageProps) {
  await requireAdmin({ returnTo: '/admin/students' })

  const resolvedSearchParams = await searchParams
  const params = parseAdminStudentListParams(resolvedSearchParams)
  const hasFilters = hasActiveAdminStudentListFilters(params)

  let metricsFailed = false
  let listFailed = false
  let institutions: string[] = []

  let metrics = null as Awaited<ReturnType<typeof getManagedStudentMetrics>> | null
  let list = null as Awaited<ReturnType<typeof listManagedStudents>> | null

  try {
    metrics = await getManagedStudentMetrics()
  } catch (error) {
    if (error instanceof StudentDataQueryError) {
      metricsFailed = true
    } else {
      throw error
    }
  }

  try {
    list = await listManagedStudents(params)
    institutions = await listManagedStudentInstitutions()
  } catch (error) {
    if (error instanceof StudentDataQueryError) {
      listFailed = true
    } else {
      throw error
    }
  }

  const showingCount = list?.items.length ?? 0
  const totalCount = list?.totalItems ?? 0

  return (
    <div className={styles.page}>
      <StudentPageHeader />

      {metricsFailed ? (
        <p className={styles.metricsError} role="status">
          לא ניתן לטעון את מדדי הסטודנטים כרגע. נסו לרענן את העמוד.
        </p>
      ) : metrics ? (
        <StudentMetricsRow metrics={metrics} />
      ) : null}

      <section className={styles.panel}>
        <StudentListFilters params={params} institutions={institutions} />

        {listFailed ? (
          <p className={styles.dataError} role="status">
            לא ניתן לטעון את רשימת הסטודנטים כרגע. נסו לרענן את העמוד.
          </p>
        ) : list ? (
          <>
            <p className={styles.summary}>
              מציג {showingCount} מתוך {totalCount} סטודנטים
            </p>

            {list.totalItems === 0 ? (
              <StudentListEmptyState variant={hasFilters ? 'no-results' : 'empty-database'} />
            ) : (
              <>
                <StudentTable items={list.items} />
                <StudentMobileList items={list.items} />
                <StudentListPagination
                  params={params}
                  page={list.page}
                  totalPages={list.totalPages}
                  totalItems={list.totalItems}
                  pageSize={list.pageSize}
                />
              </>
            )}
          </>
        ) : null}
      </section>
    </div>
  )
}