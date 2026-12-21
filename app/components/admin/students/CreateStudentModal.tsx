'use client'

import { useActionState, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createStudentAction } from '../../../../lib/students/actions/create-student'
import { initialCreateStudentActionState } from '../../../../lib/students/actions/create-student-action-state'
import { getFirstFieldError as getFirstCreateStudentFieldError } from '../../../../lib/students/actions/student-action-utils'
import AdminButton from '../AdminButton/AdminButton'
import ClientMount from '../../ui/ClientMount/ClientMount'
import AdminFormDialog from '../AdminFormDialog/AdminFormDialog'
import AdminDashboardIcon from '../../admin-overview/AdminDashboardIcon/AdminDashboardIcon'
import StudentFormFields from './StudentFormFields'
import formStyles from './StudentForm.module.scss'
import styles from './StudentManagement.module.scss'

function CreateStudentModalInner() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [state, formAction, isPending] = useActionState(
    createStudentAction,
    initialCreateStudentActionState,
  )

  useEffect(() => {
    if (state.status === 'success') {
      setOpen(false)
      router.refresh()
    }
  }, [state.status, router])

  const showDuplicateConfirmation = state.status === 'duplicate_confirmation'

  return (
    <>
      <button type="button" className={styles.primaryAction} onClick={() => setOpen(true)}>
        <AdminDashboardIcon name="userPlus" size={18} />
        סטודנט חדש
      </button>

      <AdminFormDialog
        open={open}
        title="סטודנט חדש"
        description="הוספת סטודנט מנוהל חדש למערכת. לא נוצר חשבון אתר או גישה לקורסים אוטומטית."
        onClose={() => setOpen(false)}
        isPending={isPending}
      >
        {(state.status === 'error' && state.message) || state.fieldErrors ? (
          <div className={formStyles.errorSummary} role="alert">
            {state.message ? <p>{state.message}</p> : null}
            {state.fieldErrors ? <p>יש לתקן את השגיאות בטופס.</p> : null}
          </div>
        ) : null}

        {showDuplicateConfirmation ? (
          <div className={formStyles.warningBox} role="status">
            <p>{state.message}</p>
            <ul>
              {state.duplicateCandidates?.map((candidate) => (
                <li key={`${candidate.id}-${candidate.matchedOn}`}>
                  {candidate.fullName} ({candidate.matchedOn === 'email' ? 'אימייל דומה' : 'טלפון דומה'})
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <form
          key={`create-${showDuplicateConfirmation}-${state.values?.firstName ?? 'new'}`}
          action={formAction}
          noValidate
          aria-busy={isPending}
        >
          {showDuplicateConfirmation ? (
            <input type="hidden" name="acknowledgeDuplicates" value="true" />
          ) : null}
          <StudentFormFields
            mode="create"
            values={state.values}
            getFieldError={(field) => getFirstCreateStudentFieldError(state.fieldErrors, field)}
            isPending={isPending}
          />
          <div className={formStyles.formActions}>
            <AdminButton type="button" variant="outline" onClick={() => setOpen(false)} disabled={isPending}>
              ביטול
            </AdminButton>
            <AdminButton type="submit" variant="primary" isLoading={isPending} disabled={isPending}>
              {showDuplicateConfirmation ? 'המשך ויצירת סטודנט' : 'יצירת סטודנט'}
            </AdminButton>
          </div>
        </form>
      </AdminFormDialog>
    </>
  )
}

export default function CreateStudentModal() {
  return (
    <ClientMount>
      <CreateStudentModalInner />
    </ClientMount>
  )
}