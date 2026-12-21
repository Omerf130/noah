'use client'

import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useState, useTransition } from 'react'
import {
  createStudentNoteAction,
  deleteStudentNoteAction,
  updateStudentNoteAction,
} from '../../../../../lib/students/actions/student-note-actions'
import { initialStudentNoteMutationState } from '../../../../../lib/students/actions/student-note-action-state'
import type { AdminStudentNoteDto } from '../../../../../lib/students/mappers/to-admin-student-note-dto'
import { formatManagedStudentDateTime } from '../../../../../lib/students/formatters/display'
import AdminButton from '../../AdminButton/AdminButton'
import AdminConfirmDialog from '../../AdminConfirmDialog/AdminConfirmDialog'
import AdminDashboardIcon from '../../../admin-overview/AdminDashboardIcon/AdminDashboardIcon'
import styles from './StudentProfile.module.scss'

type StudentNotesPanelProps = {
  studentId: string
  initialNotes: AdminStudentNoteDto[]
}

export default function StudentNotesPanel({ studentId, initialNotes }: StudentNotesPanelProps) {
  const router = useRouter()
  const [composerOpen, setComposerOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, startDelete] = useTransition()
  const boundCreate = createStudentNoteAction.bind(null, studentId)
  const [createState, createAction, createPending] = useActionState(
    boundCreate,
    initialStudentNoteMutationState,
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
          <AdminDashboardIcon name="mail" size={16} />
          <h2 className={styles.sectionTitle}>הערות פנימיות</h2>
          {initialNotes.length > 0 ? (
            <span className={styles.sectionCount}>{initialNotes.length}</span>
          ) : null}
        </div>
        {!composerOpen ? (
          <AdminButton type="button" variant="outline" onClick={() => setComposerOpen(true)}>
            הוספת הערה
          </AdminButton>
        ) : null}
      </header>

      {initialNotes.length === 0 && !composerOpen ? (
        <p className={styles.sectionEmpty}>אין עדיין הערות פנימיות לסטודנט זה.</p>
      ) : null}

      <div className={styles.itemList}>
        {initialNotes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            studentId={studentId}
            editing={editingId === note.id}
            onEdit={() => setEditingId(note.id)}
            onCancelEdit={() => setEditingId(null)}
            onDelete={() => setDeleteId(note.id)}
            onSaved={() => {
              setEditingId(null)
              router.refresh()
            }}
          />
        ))}
      </div>

      {composerOpen ? (
        <form action={createAction} className={styles.composer}>
          <textarea
            name="content"
            className={styles.textarea}
            placeholder="כתבו הערה פנימית..."
            required
            disabled={createPending}
          />
          {createState.fieldErrors?.content ? (
            <p className={styles.composerError} role="alert">
              {createState.fieldErrors.content[0]}
            </p>
          ) : null}
          {createState.message ? (
            <p className={styles.composerError} role="alert">
              {createState.message}
            </p>
          ) : null}
          <div className={styles.composerActions}>
            <AdminButton type="submit" variant="primary" isLoading={createPending} disabled={createPending}>
              שמירה
            </AdminButton>
            <AdminButton
              type="button"
              variant="ghost"
              onClick={() => setComposerOpen(false)}
              disabled={createPending}
            >
              ביטול
            </AdminButton>
          </div>
        </form>
      ) : null}

      <AdminConfirmDialog
        open={Boolean(deleteId)}
        title="מחיקת הערה"
        description="הפעולה תסיר את ההערה לצמיתות מהפרופיל."
        confirmLabel="מחיקה"
        onConfirm={() => {
          if (!deleteId) {
            return
          }

          startDelete(async () => {
            const result = await deleteStudentNoteAction(studentId, deleteId)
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

function NoteItem({
  note,
  studentId,
  editing,
  onEdit,
  onCancelEdit,
  onSaved,
  onDelete,
}: {
  note: AdminStudentNoteDto
  studentId: string
  editing: boolean
  onEdit: () => void
  onCancelEdit: () => void
  onSaved: () => void
  onDelete: () => void
}) {
  const boundUpdate = updateStudentNoteAction.bind(null, studentId, note.id)
  const [state, action, pending] = useActionState(boundUpdate, initialStudentNoteMutationState)

  useEffect(() => {
    if (state.status === 'success') {
      onSaved()
    }
  }, [state.status, onSaved])

  return (
    <article className={styles.itemCard}>
      {editing ? (
        <form action={action} className={styles.composer}>
          <textarea
            name="content"
            className={styles.textarea}
            defaultValue={note.content}
            required
            disabled={pending}
          />
          <div className={styles.composerActions}>
            <AdminButton type="submit" variant="primary" isLoading={pending} disabled={pending}>
              שמירה
            </AdminButton>
            <AdminButton type="button" variant="ghost" onClick={onCancelEdit} disabled={pending}>
              ביטול
            </AdminButton>
          </div>
        </form>
      ) : (
        <>
          <p className={styles.itemBody}>{note.content}</p>
          <p className={styles.itemMeta}>נוצר: {formatManagedStudentDateTime(note.createdAt)}</p>
          <div className={styles.iconActions}>
            <AdminButton type="button" variant="ghost" onClick={onEdit}>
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