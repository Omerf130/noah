import type { ReactNode } from 'react'
import styles from './AdminPageHeader.module.scss'

type AdminPageHeaderProps = {
  eyebrow?: string
  title: string
  lead?: string
  actions?: ReactNode
}

export default function AdminPageHeader({ eyebrow, title, lead, actions }: AdminPageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.main}>
        {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
        <h1 className={styles.title}>{title}</h1>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </header>
  )
}