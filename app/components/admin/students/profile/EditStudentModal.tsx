'use client'

import { useActionState, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { updateStudentAction } from '../../../../../lib/students/actions/update-student'
import { initialUpdateStudentActionState } from '../../../../../lib/students/actions/update-student-action-state'
import { getFirstFieldError as getFirstUpdateStudentFieldError } from '../../../../../lib/students/actions/student-action-utils'
import type { AdminStudentDetailDto } from '../../../../../lib/students/mappers/to-admin-student-detail-dto'
import { mapDetailDtoToFormValues } from '../../../../../lib/students/mappers/to-admin-student-detail-dto'
import AdminButton from '../../AdminButton/AdminButton'
import ClientMount from '../../../ui/ClientMount/ClientMount'
import AdminFormDialog from '../../AdminFormDialog/AdminFormDialog'
import StudentFormFields from '../StudentFormFields'
import formStyles from '../StudentForm.module.scss'

type EditStudentModalProps = {
  student: AdminStudentDetailDto
}

function EditStudentModalInner({ student }: EditStudentModalProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const boundAction = updateStudentAction.bind(null, student.id)
  const [state, formAction, isPending] = useActionState(boundAction, initialUpdateStudentActionState)

  useEffect(() => {
    if (state.status === 'success') {
      setOpen(false)
      router.refresh()
    }
  }, [state.status, router])

  const initialValues = mapDetailDtoToFormValues(student)
  const values = state.values ?? initialValues
  const showDuplicateConfirmation = state.status === 'duplicate_confirmation'

  return (
    <>
      <AdminButton type="button" variant="secondary" onClick={() => setOpen(true)}>
        עריכת פרטים
      </AdminButton>

      <AdminFormDialog
        open={open}
        title="עריכת פרטי סטודנט"
        onClose={() => setOpen(false)}
        isPending={isPending}
      >
        {(state.status === 'error' && state.message) || state.fieldErrors ? (
          <div className={formStyles.errorSummary} role="alert">
            {state.message ? <p>{state.message}</p> : null}
          </div>
        ) : null}

        {showDuplicateConfirmation ? (
          <div className={formStyles.warningBox} role="status">
            <p>{state.message}</p>
            <ul>
              {state.duplicateCandidates?.map((candidate) => (
                <li key={`${candidate.id}-${candidate.matchedOn}`}>
                  {candidate.fullName}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <form
          key={`edit-${student.id}-${student.privateLessons}-${student.personalMentoring}-${student.status}-${showDuplicateConfirmation}`}
          action={formAction}
          noValidate
          aria-busy={isPending}
        >
          {showDuplicateConfirmation ? (
            <input type="hidden" name="acknowledgeDuplicates" value="true" />
          ) : null}
          <StudentFormFields
            mode="edit"
            values={values}
            getFieldError={(field) => getFirstUpdateStudentFieldError(state.fieldErrors, field)}
            isPending={isPending}
          />
          <div className={formStyles.formActions}>
            <AdminButton type="button" variant="outline" onClick={() => setOpen(false)} disabled={isPending}>
              ביטול
            </AdminButton>
            <AdminButton type="submit" variant="primary" isLoading={isPending} disabled={isPending}>
              שמירת שינויים
            </AdminButton>
          </div>
        </form>
      </AdminFormDialog>
    </>
  )
}

export default function EditStudentModal(props: EditStudentModalProps) {
  return (
    <ClientMount>
      <EditStudentModalInner {...props} />
    </ClientMount>
  )
}