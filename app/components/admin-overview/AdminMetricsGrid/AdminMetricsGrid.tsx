import type { OverviewMetricDefinition } from '../../../../lib/admin-dashboard/metrics'
import AdminMetricCard from '../AdminMetricCard/AdminMetricCard'
import styles from './AdminMetricsGrid.module.scss'

type AdminMetricsGridProps = {
  metrics: OverviewMetricDefinition[]
}

export default function AdminMetricsGrid({ metrics }: AdminMetricsGridProps) {
  return (
    <section className={styles.grid} aria-label="מדדי סקירה">
      {metrics.map((metric) => (
        <AdminMetricCard key={metric.id} metric={metric} />
      ))}
    </section>
  )
}