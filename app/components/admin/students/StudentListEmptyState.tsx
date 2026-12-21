import styles from './StudentManagement.module.scss'

type StudentListEmptyStateProps = {
  variant: 'empty-database' | 'no-results'
}

export default function StudentListEmptyState({ variant }: StudentListEmptyStateProps) {
  return (
    <div className={styles.empty}>
      {variant === 'empty-database' ? (
        <>
          <h2>עדיין אין סטודנטים במערכת</h2>
          <p>כשתוסיפו סטודנטים מנוהלים, הם יופיעו כאן עם חיפוש, סינון ומדדים אמיתיים.</p>
        </>
      ) : (
        <>
          <h2>לא נמצאו סטודנטים לפי החיפוש או הסינון</h2>
          <p>נסו לעדכן את מילות החיפוש או לנקות חלק מהמסננים.</p>
        </>
      )}
    </div>
  )
}