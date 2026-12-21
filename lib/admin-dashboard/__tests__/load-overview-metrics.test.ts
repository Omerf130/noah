import { describe, expect, it, vi } from 'vitest'

vi.mock('../../students/queries/admin-student-metrics-query', () => ({
  getManagedStudentMetrics: vi.fn(),
}))

import { getManagedStudentMetrics } from '../../students/queries/admin-student-metrics-query'
import { loadOverviewMetricsForAdmin } from '../load-overview-metrics'

describe('loadOverviewMetricsForAdmin', () => {
  it('connects active students KPI to managed student metrics', async () => {
    vi.mocked(getManagedStudentMetrics).mockResolvedValue({
      totalStudents: 10,
      activeStudents: 4,
      privateLessonsStudents: 2,
      personalMentoringStudents: 1,
    })

    const { metrics } = await loadOverviewMetricsForAdmin()
    const active = metrics.find((metric) => metric.id === 'active-students')

    expect(active?.value).toEqual({ status: 'available', displayValue: '4' })
    expect(active?.href).toBe('/admin/students?status=active')
  })

  it('marks active students KPI as error when metrics query fails', async () => {
    vi.mocked(getManagedStudentMetrics).mockRejectedValue(new Error('db down'))

    const { metrics, activeStudentsError } = await loadOverviewMetricsForAdmin()
    const active = metrics.find((metric) => metric.id === 'active-students')

    expect(activeStudentsError).toBe(true)
    expect(active?.value).toEqual({ status: 'error' })
  })
})