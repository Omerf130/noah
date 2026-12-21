import { notFound } from 'next/navigation'
import StudentProfileHeader from '../../../../components/admin/students/profile/StudentProfileHeader'
import StudentProfileOverview from '../../../../components/admin/students/profile/StudentProfileOverview'
import StudentProfileTabs from '../../../../components/admin/students/profile/StudentProfileTabs'
import StudentProfileUnavailableTab from '../../../../components/admin/students/profile/StudentProfileUnavailableTab'
import styles from '../../../../components/admin/students/profile/StudentProfile.module.scss'
import { requireAdmin } from '../../../../../lib/auth/current-user'
import { StudentDataQueryError } from '../../../../../lib/students/errors'
import { getManagedStudentDetail } from '../../../../../lib/students/queries/admin-student-detail-query'
import { listManagedStudentNotes } from '../../../../../lib/students/queries/admin-student-notes-query'
import { listManagedStudentReminders } from '../../../../../lib/students/queries/admin-student-reminders-query'
import { parseAdminStudentProfileTab } from '../../../../../lib/students/validators/admin-student-profile-tab'
import { buildPageMetadata } from '../../../../../lib/seo'

export const runtime = 'nodejs'

type AdminStudentProfilePageProps = {
  params: Promise<{ studentId: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({ params }: AdminStudentProfilePageProps) {
  const { studentId } = await params
  const student = await getManagedStudentDetail(studentId)

  return buildPageMetadata({
    title: student ? student.fullName : 'סטודנט לא נמצא',
    description: student
      ? `פרופיל ניהול עבור ${student.fullName}`
      : 'הסטודנט המבוקש לא נמצא.',
    path: `/admin/students/${studentId}`,
    noIndex: true,
  })
}

export default async function AdminStudentProfilePage({
  params,
  searchParams,
}: AdminStudentProfilePageProps) {
  const { studentId } = await params
  const resolvedSearchParams = await searchParams
  const activeTab = parseAdminStudentProfileTab(resolvedSearchParams)

  await requireAdmin({ returnTo: `/admin/students/${studentId}` })

  try {
    const student = await getManagedStudentDetail(studentId)
    if (!student) {
      notFound()
    }

    const [notes, reminders] =
      activeTab === 'overview'
        ? await Promise.all([
            listManagedStudentNotes(studentId),
            listManagedStudentReminders(studentId),
          ])
        : [[], []]

    return (
      <div className={styles.page}>
        <StudentProfileHeader student={student} />
        <StudentProfileTabs studentId={student.id} activeTab={activeTab} />

        <section className={styles.panel}>
          {activeTab === 'overview' ? (
            <StudentProfileOverview student={student} notes={notes} reminders={reminders} />
          ) : null}
          {activeTab === 'activity' ? (
            <StudentProfileUnavailableTab
              title="פעילות ומפגשים"
              description="מודול השיעורים הפרטיים והליווי האישי טרם חובר. לא מוצגים מפגשים, סטטיסטיקות או היסטוריה לדוגמה."
            />
          ) : null}
          {activeTab === 'payments' ? (
            <StudentProfileUnavailableTab
              title="תשלומים"
              description="מודול התשלומים וההזמנות טרם חובר. לא מוצגים יתרות, סכומים או היסטוריית תשלומים."
            />
          ) : null}
        </section>
      </div>
    )
  } catch (error) {
    if (error instanceof StudentDataQueryError) {
      return (
        <div className={styles.page}>
          <p className={styles.summary} role="status">
            לא ניתן לטעון את פרופיל הסטודנט כרגע. נסו לרענן את העמוד.
          </p>
        </div>
      )
    }

    throw error
  }
}