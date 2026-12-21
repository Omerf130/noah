import 'server-only'

import { getManagedStudentMetrics } from '../students/queries/admin-student-metrics-query'
import { StudentAccessDeniedError } from '../students/errors'
import {
  overviewMetrics,
  type OverviewMetricDefinition,
} from './metrics'

const ACTIVE_STUDENTS_LIST_HREF = '/admin/students?status=active'

export async function loadOverviewMetricsForAdmin(): Promise<{
  metrics: OverviewMetricDefinition[]
  activeStudentsError: boolean
}> {
  const metrics = overviewMetrics.map((metric) => ({ ...metric }))

  try {
    const studentMetrics = await getManagedStudentMetrics()
    const activeIndex = metrics.findIndex((metric) => metric.id === 'active-students')

    if (activeIndex >= 0) {
      metrics[activeIndex] = {
        ...metrics[activeIndex],
        href: ACTIVE_STUDENTS_LIST_HREF,
        value: {
          status: 'available',
          displayValue: String(studentMetrics.activeStudents),
        },
      }
    }

    return { metrics, activeStudentsError: false }
  } catch (error) {
    if (error instanceof StudentAccessDeniedError) {
      throw error
    }

    const activeIndex = metrics.findIndex((metric) => metric.id === 'active-students')
    if (activeIndex >= 0) {
      metrics[activeIndex] = {
        ...metrics[activeIndex],
        value: { status: 'error' },
      }
    }

    console.error('Active students dashboard metric failed', {
      error: error instanceof Error ? error.message : 'Unknown metrics error',
    })

    return { metrics, activeStudentsError: true }
  }
}