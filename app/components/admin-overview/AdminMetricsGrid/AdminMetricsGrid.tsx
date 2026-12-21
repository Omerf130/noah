import { overviewMetrics } from '../../../../lib/admin-dashboard/metrics'
import AdminMetricCard from '../AdminMetricCard/AdminMetricCard'
import styles from './AdminMetricsGrid.module.scss'

export default function AdminMetricsGrid() {
  return (
    <section className={styles.grid} aria-label="מדדי סקירה">
      {overviewMetrics.map((metric) => (
        <AdminMetricCard key={metric.id} metric={metric} />
      ))}
    </section>
  )
}