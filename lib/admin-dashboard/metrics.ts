import type { AdminDashboardIconName } from './icons'

export type MetricAvailability =
  | { status: 'unavailable' }
  | { status: 'available'; displayValue: string }
  | { status: 'error' }

export type OverviewMetricDefinition = {
  id: string
  label: string
  icon: AdminDashboardIconName
  tone: 'purple' | 'gold'
  value: MetricAvailability
  href?: string
}

export const UNAVAILABLE_METRIC_DISPLAY = '—'

export const overviewMetrics: OverviewMetricDefinition[] = [
  {
    id: 'active-students',
    label: 'סטודנטים פעילים',
    icon: 'users',
    tone: 'purple',
    value: { status: 'unavailable' },
  },
  {
    id: 'lessons-week',
    label: 'שיעורים השבוע',
    icon: 'calendar',
    tone: 'gold',
    value: { status: 'unavailable' },
  },
  {
    id: 'monthly-revenue',
    label: 'הכנסות החודש',
    icon: 'coins',
    tone: 'gold',
    value: { status: 'unavailable' },
  },
  {
    id: 'new-inquiries',
    label: 'פניות חדשות',
    icon: 'mail',
    tone: 'purple',
    value: { status: 'unavailable' },
  },
]

export function formatMetricValue(metric: MetricAvailability): string {
  if (metric.status === 'unavailable' || metric.status === 'error') {
    return UNAVAILABLE_METRIC_DISPLAY
  }

  return metric.displayValue
}