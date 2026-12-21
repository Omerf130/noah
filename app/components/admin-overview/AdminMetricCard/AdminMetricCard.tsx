import Link from 'next/link'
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
  const isError = metric.value.status === 'error'
  const isInteractive = Boolean(metric.href) && metric.value.status === 'available'

  const cardClassName = [
    styles.card,
    isInteractive ? styles.cardInteractive : '',
  ]
    .filter(Boolean)
    .join(' ')

  const body = (
    <>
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
      <p
        className={[styles.value, isUnavailable || isError ? styles.valueUnavailable : '']
          .filter(Boolean)
          .join(' ')}
      >
        {displayValue}
      </p>
      {isUnavailable ? (
        <span className={styles.hint}>נתון יוצג כשהמודול יחובר</span>
      ) : null}
      {isError ? (
        <span className={styles.hint}>לא ניתן לטעון את הנתון כרגע</span>
      ) : null}
    </>
  )

  if (isInteractive && metric.href) {
    return (
      <Link
        href={metric.href}
        className={cardClassName}
        aria-label={`${metric.label}: ${displayValue}. מעבר לרשימת סטודנטים מסוננת`}
      >
        {body}
      </Link>
    )
  }

  return (
    <article className={cardClassName} aria-label={metric.label}>
      {body}
    </article>
  )
}