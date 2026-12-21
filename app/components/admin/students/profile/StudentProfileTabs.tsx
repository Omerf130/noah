import Link from 'next/link'
import { ADMIN_STUDENT_PROFILE_TABS } from '../../../../../lib/students/constants'
import { getAdminStudentProfileTabLabel } from '../../../../../lib/students/formatters/display'
import type { AdminStudentProfileTab } from '../../../../../lib/students/constants'
import styles from './StudentProfile.module.scss'

type StudentProfileTabsProps = {
  studentId: string
  activeTab: AdminStudentProfileTab
}

export default function StudentProfileTabs({ studentId, activeTab }: StudentProfileTabsProps) {
  return (
    <nav className={styles.tabs} aria-label="לשוניות פרופיל סטודנט">
      {ADMIN_STUDENT_PROFILE_TABS.map((tab) => {
        const href =
          tab === 'overview' ? `/admin/students/${studentId}` : `/admin/students/${studentId}?tab=${tab}`

        return (
          <Link
            key={tab}
            href={href}
            className={tab === activeTab ? styles.tabActive : styles.tab}
            aria-current={tab === activeTab ? 'page' : undefined}
          >
            {getAdminStudentProfileTabLabel(tab)}
          </Link>
        )
      })}
    </nav>
  )
}