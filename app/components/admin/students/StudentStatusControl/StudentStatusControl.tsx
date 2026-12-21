'use client'

import { useRouter } from 'next/navigation'
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
} from 'react'
import { createPortal } from 'react-dom'
import { MANAGED_STUDENT_STATUSES, type ManagedStudentStatus } from '../../../../../lib/students/constants'
import { getManagedStudentStatusLabel } from '../../../../../lib/students/formatters/display'
import AdminConfirmDialog from '../../AdminConfirmDialog/AdminConfirmDialog'
import {
  STUDENT_STATUS_MENU_OPEN_EVENT,
  STUDENT_STATUS_MENU_Z_INDEX,
  computeStudentStatusMenuPosition,
  notifyStudentStatusMenuOpened,
  type StudentStatusMenuPosition,
} from './compute-status-menu-position'
import styles from './StudentStatusControl.module.scss'

type StudentStatusControlProps = {
  studentId: string
  status: ManagedStudentStatus
  className?: string
  onStatusChangeSuccess?: () => void
}

function getTriggerClass(status: ManagedStudentStatus): string {
  switch (status) {
    case 'active':
      return styles.triggerActive
    case 'paused':
      return styles.triggerPaused
    case 'completed':
      return styles.triggerCompleted
    case 'archived':
      return styles.triggerArchived
    default:
      return styles.triggerArchived
  }
}

function getDotClass(status: ManagedStudentStatus): string {
  switch (status) {
    case 'active':
      return styles.dotActive
    case 'paused':
      return styles.dotPaused
    case 'completed':
      return styles.dotCompleted
    case 'archived':
      return styles.dotArchived
    default:
      return styles.dotArchived
  }
}

export default function StudentStatusControl({
  studentId,
  status,
  className = '',
  onStatusChangeSuccess,
}: StudentStatusControlProps) {
  const router = useRouter()
  const menuId = useId()
  const instanceId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [canPortal, setCanPortal] = useState(false)
  const [menuPosition, setMenuPosition] = useState<StudentStatusMenuPosition | null>(null)
  const [currentStatus, setCurrentStatus] = useState(status)
  const [pendingArchive, setPendingArchive] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const closeMenu = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) {
      triggerRef.current?.focus()
    }
  }, [])

  const updateMenuPosition = useCallback(() => {
    const trigger = triggerRef.current
    if (!trigger) {
      return
    }

    const menuHeight = menuRef.current?.offsetHeight ?? 0
    setMenuPosition(computeStudentStatusMenuPosition(trigger.getBoundingClientRect(), menuHeight))
  }, [])

  useEffect(() => {
    setCurrentStatus(status)
  }, [status])

  useEffect(() => {
    setCanPortal(true)
  }, [])

  useEffect(() => {
    function onOtherMenuOpened(event: Event) {
      const detail = (event as CustomEvent<string>).detail
      if (detail !== instanceId) {
        setOpen(false)
      }
    }

    document.addEventListener(STUDENT_STATUS_MENU_OPEN_EVENT, onOtherMenuOpened)
    return () => {
      document.removeEventListener(STUDENT_STATUS_MENU_OPEN_EVENT, onOtherMenuOpened)
    }
  }, [instanceId])

  useLayoutEffect(() => {
    if (!open) {
      setMenuPosition(null)
      return
    }

    notifyStudentStatusMenuOpened(instanceId)
    updateMenuPosition()
  }, [open, instanceId, updateMenuPosition])

  useLayoutEffect(() => {
    if (!open || !menuRef.current) {
      return
    }

    updateMenuPosition()
  }, [open, updateMenuPosition, currentStatus])

  useEffect(() => {
    if (!open) {
      return
    }

    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return
      }

      closeMenu(true)
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu(true)
      }
    }

    function onScrollOrResize() {
      updateMenuPosition()
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)

    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
    }
  }, [open, closeMenu, updateMenuPosition])

  function applyStatus(nextStatus: ManagedStudentStatus, confirmArchive = false) {
    const previous = currentStatus

    startTransition(async () => {
      setFeedback(null)
      const { updateStudentStatusAction } = await import(
        '../../../../../lib/students/actions/update-student-status'
      )
      const result = await updateStudentStatusAction(studentId, nextStatus, {
        confirmArchive,
      })

      if (result.requiresArchiveConfirmation) {
        setPendingArchive(true)
        setOpen(false)
        return
      }

      if (result.status === 'error') {
        setCurrentStatus(previous)
        setFeedback(result.message ?? 'לא ניתן לעדכן את הסטטוס.')
        return
      }

      setCurrentStatus(nextStatus)
      setOpen(false)
      setPendingArchive(false)
      onStatusChangeSuccess?.()
      router.refresh()
    })
  }

  const menu =
    open && menuPosition ? (
      <ul
        ref={menuRef}
        id={menuId}
        className={styles.menuPortal}
        role="listbox"
        aria-label="עדכון סטטוס סטודנט"
        style={{
          top: menuPosition.top,
          left: menuPosition.left,
          width: menuPosition.width,
          zIndex: STUDENT_STATUS_MENU_Z_INDEX,
        }}
      >
        {MANAGED_STUDENT_STATUSES.map((option) => {
          const selected = option === currentStatus
          return (
            <li key={option} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={selected}
                className={[styles.option, selected ? styles.optionSelected : ''].filter(Boolean).join(' ')}
                disabled={isPending || selected}
                onClick={() => {
                  if (option === 'archived') {
                    setPendingArchive(true)
                    setOpen(false)
                    return
                  }

                  applyStatus(option)
                }}
              >
                <span className={[styles.dot, getDotClass(option)].join(' ')} aria-hidden="true" />
                {getManagedStudentStatusLabel(option)}
                {selected ? <span className={styles.check}>✓</span> : null}
              </button>
            </li>
          )
        })}
      </ul>
    ) : null

  return (
    <div
      className={[styles.wrap, className].filter(Boolean).join(' ')}
      ref={rootRef}
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
    >
      <button
        ref={triggerRef}
        type="button"
        className={[styles.trigger, getTriggerClass(currentStatus)].join(' ')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        disabled={isPending}
        onClick={() => {
          setOpen((value) => {
            const next = !value
            if (next) {
              notifyStudentStatusMenuOpened(instanceId)
            }
            return next
          })
        }}
      >
        <span className={[styles.dot, getDotClass(currentStatus)].join(' ')} aria-hidden="true" />
        <span className={styles.label}>{getManagedStudentStatusLabel(currentStatus)}</span>
        <span className={styles.chevron} aria-hidden="true">
          ▼
        </span>
      </button>

      {canPortal && menu ? createPortal(menu, document.body) : null}

      {feedback ? (
        <p className={styles.feedback} role="status">
          {feedback}
        </p>
      ) : null}

      <AdminConfirmDialog
        open={pendingArchive}
        title="העברה לארכיון"
        description="הסטודנט יוסר מברירת המחדל ברשימה. הערות, תזכורות והיסטוריה יישמרו."
        confirmLabel="העברה לארכיון"
        onConfirm={() => {
          setCurrentStatus('archived')
          applyStatus('archived', true)
        }}
        onClose={() => setPendingArchive(false)}
        isPending={isPending}
        destructive
      />
    </div>
  )
}