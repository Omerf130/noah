import type { ManagedStudentStatus } from '../../../../lib/students/constants'
import { getManagedStudentStatusLabel } from '../../../../lib/students/formatters/display'
import styles from './StudentManagement.module.scss'

type StudentStatusBadgeProps = {
  status: ManagedStudentStatus
}

export default function StudentStatusBadge({ status }: StudentStatusBadgeProps) {
  const className = [
    styles.status,
    status === 'active'
      ? styles.statusActive
      : status === 'paused'
        ? styles.statusPaused
        : styles.statusNeutral,
  ].join(' ')

  return (
    <span className={className}>
      <span className={styles.statusDot} aria-hidden="true" />
      {getManagedStudentStatusLabel(status)}
    </span>
  )
}