'use client'

import { useCallback, useEffect, useId, useRef, type ReactNode } from 'react'
import { supportsNativeDialog } from '../../ui/supports-native-dialog'
import styles from './AdminFormDialog.module.scss'

type AdminFormDialogProps = {
  open: boolean
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
  isPending?: boolean
}

export default function AdminFormDialog({
  open,
  title,
  description,
  onClose,
  children,
  isPending = false,
}: AdminFormDialogProps) {
  const titleId = useId()
  const descriptionId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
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

  if (useNativeDialog) {
    return (
      <dialog ref={dialogRef} className={styles.backdrop} onCancel={closeDialog} aria-labelledby={titleId}>
        <div ref={panelRef} className={styles.panel} onClick={(event) => event.stopPropagation()}>
          <header className={styles.header}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className={styles.description}>
                {description}
              </p>
            ) : null}
            <button type="button" className={styles.closeButton} onClick={closeDialog} aria-label="סגירה">
              ×
            </button>
          </header>
          <div className={styles.body}>{children}</div>
        </div>
      </dialog>
    )
  }

  return (
    <div className={styles.backdropFallback} role="presentation" onClick={closeDialog}>
      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {description ? (
            <p id={descriptionId} className={styles.description}>
              {description}
            </p>
          ) : null}
          <button type="button" className={styles.closeButton} onClick={closeDialog} aria-label="סגירה">
            ×
          </button>
        </header>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  )
}