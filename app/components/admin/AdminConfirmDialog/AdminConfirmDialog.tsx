'use client'

import { useCallback, useEffect, useId, useRef } from 'react'
import { supportsNativeDialog } from '../../ui/supports-native-dialog'
import AdminButton from '../AdminButton/AdminButton'
import styles from './AdminConfirmDialog.module.scss'

type AdminConfirmDialogProps = {
  open: boolean
  title: string
  description: string
  confirmLabel: string
  cancelLabel?: string
  onConfirm: () => void
  onClose: () => void
  isPending?: boolean
  destructive?: boolean
}

export default function AdminConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'ביטול',
  onConfirm,
  onClose,
  isPending = false,
  destructive = false,
}: AdminConfirmDialogProps) {
  const titleId = useId()
  const descriptionId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const useNativeDialog = supportsNativeDialog()

  const closeDialog = useCallback(() => {
    if (isPending) {
      return
    }

    onClose()
  }, [isPending, onClose])

  useEffect(() => {
    if (!open) {
      if (useNativeDialog && dialogRef.current?.open) {
        dialogRef.current.close()
      }
      return
    }

    if (useNativeDialog && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal()
    }
  }, [open, useNativeDialog])

  if (!open) {
    return null
  }

  const panel = (
    <>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <p id={descriptionId} className={styles.description}>
        {description}
      </p>
      <div className={styles.actions}>
        <AdminButton type="button" variant="outline" onClick={closeDialog} disabled={isPending}>
          {cancelLabel}
        </AdminButton>
        <AdminButton
          type="button"
          variant={destructive ? 'destructive' : 'primary'}
          onClick={onConfirm}
          isLoading={isPending}
          disabled={isPending}
        >
          {confirmLabel}
        </AdminButton>
      </div>
    </>
  )

  if (useNativeDialog) {
    return (
      <dialog
        ref={dialogRef}
        className={styles.backdrop}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
      >
        <div className={styles.panel}>{panel}</div>
      </dialog>
    )
  }

  return (
    <div className={styles.backdrop} role="presentation" onClick={closeDialog}>
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={(event) => event.stopPropagation()}
      >
        {panel}
      </div>
    </div>
  )
}