import NavWithAuth from '../components/Nav/NavWithAuth'
import FooterWithAuth from '../components/Footer/FooterWithAuth'
import { heeboMarketing } from '../components/marketing/marketing-font'
import styles from './layout.module.scss'

export const dynamic = 'force-dynamic'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={heeboMarketing.className}>
      <a href="#main-content" className="skip-link">
        דלג לתוכן הראשי
      </a>
      <NavWithAuth />
      <main id="main-content" className={styles.main}>
        {children}
      </main>
      <FooterWithAuth />
    </div>
  )
}
