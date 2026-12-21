import { buildPersonalizedGreeting } from '../../../../lib/admin-dashboard/greeting'
import AdminWelcomeBannerArt from './AdminWelcomeBannerArt'
import styles from './AdminWelcomeBanner.module.scss'

type AdminWelcomeBannerProps = {
  fullName: string
}

export default function AdminWelcomeBanner({ fullName }: AdminWelcomeBannerProps) {
  const greeting = buildPersonalizedGreeting(fullName)

  return (
    <section className={styles.banner} aria-labelledby="admin-welcome-title">
      <AdminWelcomeBannerArt />
      <div className={styles.copy}>
        <span className={styles.eyebrow}>מרכז הניהול שלך</span>
        <h1 id="admin-welcome-title" className={styles.title}>
          {greeting}
        </h1>
        <p className={styles.subtitle}>כל מה שקורה בעסק שלך, במקום אחד.</p>
      </div>
    </section>
  )
}