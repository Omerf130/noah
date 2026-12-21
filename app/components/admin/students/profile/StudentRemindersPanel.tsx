'use client'

import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useState, useTransition } from 'react'
import {
  completeStudentReminderAction,
  createStudentReminderAction,
  deleteStudentReminderAction,
  reopenStudentReminderAction,
  updateStudentReminderAction,
} from '../../../../../lib/students/actions/student-reminder-actions'
import { initialStudentReminderMutationState } from '../../../../../lib/students/actions/student-reminder-action-state'
import type { AdminStudentReminderDto } from '../../../../../lib/students/mappers/to-admin-student-reminder-dto'
import {
  formatManagedStudentJoinedDate,
  getStudentReminderTimingState,
} from '../../../../../lib/students/formatters/display'
import AdminButton from '../../AdminButton/AdminButton'
import AdminConfirmDialog from '../../AdminConfirmDialog/AdminConfirmDialog'
import AdminDashboardIcon from '../../../admin-overview/AdminDashboardIcon/AdminDashboardIcon'
import styles from './StudentProfile.module.scss'

type StudentRemindersPanelProps = {
  studentId: string
  initialReminders: AdminStudentReminderDto[]
}

function formatDueDateInput(value: string): string {
  const date = new Date(value)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function StudentRemindersPanel({
  studentId,
  initialReminders,
}: StudentRemindersPanelProps) {
  const router = useRouter()
  const [composerOpen, setComposerOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, startDelete] = useTransition()
  const [isUpdating, startUpdate] = useTransition()
  const boundCreate = createStudentReminderAction.bind(null, studentId)
  const [createState, createAction, createPending] = useActionState(
    boundCreate,
    initialStudentReminderMutationState,
  )

  useEffect(() => {
    if (createState.status === 'success') {
      setComposerOpen(false)
      router.refresh()
    }
  }, [createState.status, router])

  return (
    <section className={styles.workshopSection}>
      <header className={styles.sectionHeader}>
        <div className={styles.sectionHeading}>
          <AdminDashboardIcon name="calendar" size={16} />
          <h2 className={styles.sectionTitle}>תזכורות</h2>
          {initialReminders.length > 0 ? (
            <span className={styles.sectionCount}>{initialReminders.length}</span>
          ) : null}
        </div>
        {!composerOpen ? (
          <AdminButton type="button" variant="outline" onClick={() => setComposerOpen(true)}>
            הוספת תזכורת
          </AdminButton>
        ) : null}
      </header>

      {initialReminders.length === 0 && !composerOpen ? (
        <p className={styles.sectionEmpty}>אין תזכורות לסטודנט זה.</p>
      ) : null}

      <div className={styles.itemList}>
        {initialReminders.map((reminder) => (
          <ReminderItem
            key={reminder.id}
            reminder={reminder}
            studentId={studentId}
            onDelete={() => setDeleteId(reminder.id)}
            onRefresh={() => router.refresh()}
            isUpdating={isUpdating}
            startUpdate={startUpdate}
          />
        ))}
      </div>

      {composerOpen ? (
        <form action={createAction} className={styles.composer}>
          <label className={styles.fieldLabel} htmlFor={`reminder-title-${studentId}`}>
            כותרת
          </label>
          <input
            id={`reminder-title-${studentId}`}
            name="title"
            className={styles.fieldInput}
            required
            disabled={createPending}
          />
          <label className={styles.fieldLabel} htmlFor={`reminder-due-${studentId}`}>
            תאריך יעד
          </label>
          <input
            id={`reminder-due-${studentId}`}
            name="dueDate"
            type="date"
            className={styles.fieldInput}
            required
            disabled={createPending}
          />
          <label className={styles.fieldLabel} htmlFor={`reminder-desc-${studentId}`}>
            תיאור (אופציונלי)
          </label>
          <textarea
            id={`reminder-desc-${studentId}`}
            name="description"
            className={styles.textarea}
            disabled={createPending}
          />
          <div className={styles.composerActions}>
            <AdminButton type="submit" variant="primary" isLoading={createPending} disabled={createPending}>
              שמירה
            </AdminButton>
            <AdminButton type="button" variant="ghost" onClick={() => setComposerOpen(false)} disabled={createPending}>
              ביטול
            </AdminButton>
          </div>
        </form>
      ) : null}

      <AdminConfirmDialog
        open={Boolean(deleteId)}
        title="מחיקת תזכורת"
        description="התזכורת תוסר לצמיתות מפרופיל הסטודנט."
        confirmLabel="מחיקה"
        onConfirm={() => {
          if (!deleteId) {
            return
          }

          startDelete(async () => {
            const result = await deleteStudentReminderAction(studentId, deleteId)
            setDeleteId(null)
            if (result.status === 'success') {
              router.refresh()
            }
          })
        }}
        onClose={() => setDeleteId(null)}
        isPending={isDeleting}
        destructive
      />
    </section>
  )
}

function ReminderItem({
  reminder,
  studentId,
  onDelete,
  onRefresh,
  isUpdating,
  startUpdate,
}: {
  reminder: AdminStudentReminderDto
  studentId: string
  onDelete: () => void
  onRefresh: () => void
  isUpdating: boolean
  startUpdate: ReturnType<typeof useTransition>[1]
}) {
  const [editing, setEditing] = useState(false)
  const boundUpdate = updateStudentReminderAction.bind(null, studentId, reminder.id)
  const [state, action, pending] = useActionState(boundUpdate, initialStudentReminderMutationState)

  useEffect(() => {
    if (state.status === 'success') {
      setEditing(false)
      onRefresh()
    }
  }, [state.status, onRefresh])

  const timing = getStudentReminderTimingState(reminder.status, reminder.dueDate)
  const timingClass =
    timing === 'overdue'
      ? styles.itemOverdue
      : timing === 'upcoming'
        ? styles.itemUpcoming
        : styles.itemCompleted

  const timingLabel =
    timing === 'completed' ? 'הושלמה' : timing === 'overdue' ? 'באיחור' : 'קרובה'

  return (
    <article className={[styles.itemCard, timingClass].filter(Boolean).join(' ')}>
      {editing ? (
        <form action={action} className={styles.composer}>
          <input name="title" defaultValue={reminder.title} className={styles.fieldInput} required disabled={pending} />
          <input
            name="dueDate"
            type="date"
            defaultValue={formatDueDateInput(reminder.dueDate)}
            className={styles.fieldInput}
            required
            disabled={pending}
          />
          <textarea
            name="description"
            defaultValue={reminder.description ?? ''}
            className={styles.textarea}
            disabled={pending}
          />
          <div className={styles.composerActions}>
            <AdminButton type="submit" variant="primary" isLoading={pending} disabled={pending}>
              שמירה
            </AdminButton>
            <AdminButton type="button" variant="ghost" onClick={() => setEditing(false)} disabled={pending}>
              ביטול
            </AdminButton>
          </div>
        </form>
      ) : (
        <>
          <div className={styles.reminderTop}>
            <input
              type="checkbox"
              className={styles.reminderCheck}
              checked={reminder.status === 'completed'}
              disabled={isUpdating}
              aria-label={`סימון תזכורת ${reminder.title}`}
              onChange={() => {
                startUpdate(async () => {
                  const actionFn =
                    reminder.status === 'pending'
                      ? completeStudentReminderAction
                      : reopenStudentReminderAction
                  const result = await actionFn(studentId, reminder.id)
                  if (result.status === 'success') {
                    onRefresh()
                  }
                })
              }}
            />
            <div>
              <strong className={styles.itemBody}>{reminder.title}</strong>
              {reminder.description ? <p className={styles.itemMeta}>{reminder.description}</p> : null}
              <p className={styles.itemMeta}>
                יעד: {formatManagedStudentJoinedDate(reminder.dueDate)} · {timingLabel}
              </p>
            </div>
          </div>
          <div className={styles.iconActions}>
            <AdminButton type="button" variant="ghost" onClick={() => setEditing(true)}>
              עריכה
            </AdminButton>
            <AdminButton type="button" variant="ghost" onClick={onDelete}>
              מחיקה
            </AdminButton>
          </div>
        </>
      )}
    </article>
  )
}