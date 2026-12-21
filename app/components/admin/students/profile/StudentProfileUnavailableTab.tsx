import styles from './StudentProfile.module.scss'

type StudentProfileUnavailableTabProps = {
  title: string
  description: string
}

export default function StudentProfileUnavailableTab({
  title,
  description,
}: StudentProfileUnavailableTabProps) {
  return (
    <div className={styles.unavailable}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}