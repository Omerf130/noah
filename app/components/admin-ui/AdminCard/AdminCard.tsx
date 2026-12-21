import type { ReactNode } from 'react'
import styles from './AdminCard.module.scss'

type AdminCardProps = {
  title?: string
  titleId?: string
  children: ReactNode
  className?: string
}

export default function AdminCard({ title, titleId, children, className = '' }: AdminCardProps) {
  return (
    <section
      className={[styles.card, className].filter(Boolean).join(' ')}
      aria-labelledby={title && titleId ? titleId : undefined}
    >
      {title ? (
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  )
}