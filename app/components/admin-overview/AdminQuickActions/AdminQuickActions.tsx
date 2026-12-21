'use client'

import { useState } from 'react'
import { overviewQuickActions } from '../../../../lib/admin-dashboard/quick-actions'
import CreateStudentModal from '../../admin/students/CreateStudentModal'
import AdminDashboardIcon from '../AdminDashboardIcon/AdminDashboardIcon'
import styles from './AdminQuickActions.module.scss'

export default function AdminQuickActions() {
  const [createStudentOpen, setCreateStudentOpen] = useState(false)

  return (
    <section className={styles.section} aria-labelledby="admin-quick-actions-title">
      <header className={styles.header}>
        <span className={styles.bolt} aria-hidden="true">
          <AdminDashboardIcon name="bolt" size={16} />
        </span>
        <h2 id="admin-quick-actions-title" className={styles.title}>
          פעולות מהירות
        </h2>
      </header>

      <ul className={styles.grid}>
        {overviewQuickActions.map((action) => {
          const enabled = action.enabled

          if (action.id === 'new-student' && enabled) {
            return (
              <li key={action.id}>
                <button
                  type="button"
                  className={[styles.tile, styles.tileEnabled].join(' ')}
                  onClick={() => setCreateStudentOpen(true)}
                >
                  <span className={styles.tileIcon}>
                    <AdminDashboardIcon name={action.icon} size={20} />
                  </span>
                  <span className={styles.tileLabel}>{action.label}</span>
                </button>
              </li>
            )
          }

          return (
            <li key={action.id}>
              <button
                type="button"
                className={styles.tile}
                disabled
                aria-disabled="true"
                title="בקרוב"
              >
                <span className={styles.tileIcon}>
                  <AdminDashboardIcon name={action.icon} size={20} />
                </span>
                <span className={styles.tileLabel}>{action.label}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <CreateStudentModal
        open={createStudentOpen}
        onOpenChange={setCreateStudentOpen}
        showTrigger={false}
      />
    </section>
  )
}