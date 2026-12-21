import type { OverviewMetricDefinition } from '../../../../lib/admin-dashboard/metrics'
import { formatMetricValue } from '../../../../lib/admin-dashboard/metrics'
import AdminDashboardIcon from '../AdminDashboardIcon/AdminDashboardIcon'
import styles from './AdminMetricCard.module.scss'

type AdminMetricCardProps = {
  metric: OverviewMetricDefinition
}

export default function AdminMetricCard({ metric }: AdminMetricCardProps) {
  const displayValue = formatMetricValue(metric.value)
  const isUnavailable = metric.value.status === 'unavailable'

  return (
    <article
      className={styles.card}
      aria-label={metric.label}
      data-unavailable={isUnavailable ? 'true' : undefined}
    >
      <div className={styles.header}>
        <span className={styles.label}>{metric.label}</span>
        <span
          className={[
            styles.iconWrap,
            metric.tone === 'gold' ? styles.iconGold : styles.iconPurple,
          ].join(' ')}
        >
          <AdminDashboardIcon name={metric.icon} size={20} className={styles.icon} />
        </span>
      </div>
      <p className={[styles.value, isUnavailable ? styles.valueUnavailable : ''].filter(Boolean).join(' ')}>
        {displayValue}
      </p>
      {isUnavailable ? (
        <span className={styles.hint}>נתון יוצג כשהמודול יחובר</span>
      ) : null}
    </article>
  )
}