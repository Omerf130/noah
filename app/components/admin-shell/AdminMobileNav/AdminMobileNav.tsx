'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import AdminSidebar from '../AdminSidebar/AdminSidebar'
import styles from './AdminMobileNav.module.scss'

function MenuIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 7a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1zm0 5a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1zm0 5a1 1 0 0 1 1-1h10a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1z"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.2 5.3a1 1 0 0 1 1.4 0L12 9.7l4.4-4.4a1 1 0 1 1 1.4 1.4L13.4 11l4.4 4.4a1 1 0 0 1-1.4 1.4L12 12.4l-4.4 4.4a1 1 0 0 1-1.4-1.4L10.6 11 6.2 6.6a1 1 0 0 1 0-1.4z"
      />
    </svg>
  )
}

export default function AdminMobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)
  const dialogTitleId = useId()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus()
    } else if (wasOpenRef.current) {
      menuButtonRef.current?.focus()
    }

    wasOpenRef.current = isOpen
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  const drawer =
    isOpen && isMounted
      ? createPortal(
          <div className={styles.portalRoot}>
            <button
              type="button"
              className={styles.overlay}
              aria-label="סגירת תפריט"
              onClick={closeMenu}
            />
            <div
              className={styles.drawer}
              role="dialog"
              aria-modal="true"
              aria-labelledby={dialogTitleId}
            >
              <div className={styles.drawerHeader}>
                <h2 id={dialogTitleId} className={styles.drawerTitle}>
                  ניווט
                </h2>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className={styles.closeButton}
                  aria-label="סגירת תפריט ניווט"
                  onClick={closeMenu}
                >
                  <CloseIcon />
                </button>
              </div>
              <div className={styles.drawerBody}>
                <AdminSidebar variant="drawer" onNavigate={closeMenu} />
              </div>
            </div>
          </div>,
          document.body,
        )
      : null

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        className={styles.menuButton}
        aria-label="פתיחת תפריט ניווט"
        aria-expanded={isOpen}
        aria-controls={isOpen ? dialogTitleId : undefined}
        onClick={() => setIsOpen(true)}
      >
        <MenuIcon />
      </button>
      {drawer}
    </>
  )
}