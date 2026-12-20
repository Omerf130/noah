import Image from 'next/image'
import Link from 'next/link'
import { marketingNavLinks } from '../../../lib/navigation/auth-nav'
import { siteConfig } from '../../../lib/site'
import styles from './Footer.module.scss'

type FooterLink = {
  href: string
  label: string
}

type FooterProps = {
  navLinks: readonly FooterLink[]
}

const ACCOUNT_HREFS = new Set(['/register', '/login', '/dashboard', '/admin'])

const serviceLinks = [
  { href: '/courses', label: 'קורסים דיגיטליים' },
  { href: '/private-lessons', label: 'שיעורים פרטיים' },
  { href: '/personal-guidance', label: 'ליווי אישי' },
  { href: '/products', label: 'מוצרים' },
] as const

const primaryNavLinks = marketingNavLinks.filter(
  (link) => !serviceLinks.some((service) => service.href === link.href),
)

export default function Footer({ navLinks }: FooterProps) {
  const accountLinks = navLinks.filter((link) => ACCOUNT_HREFS.has(link.href))
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('שלום, אשמח לקבל מידע.')}`

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.logoLink}>
              <Image
                src="/pics/logo.jpeg"
                alt={`${siteConfig.name} – לוגו`}
                width={72}
                height={72}
                className={styles.logoImage}
              />
            </Link>
            <p className={styles.brandName}>{siteConfig.name}</p>
            <p className={styles.brandDescription}>{siteConfig.description}</p>
          </div>

          <nav className={styles.column} aria-label="ניווט באתר">
            <h2 className={styles.columnTitle}>ניווט</h2>
            <ul className={styles.linkList}>
              {primaryNavLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="שירותים">
            <h2 className={styles.columnTitle}>שירותים</h2>
            <ul className={styles.linkList}>
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>יצירת קשר</h2>
            <ul className={styles.contactList}>
              <li>
                <a href={`tel:${siteConfig.phoneTel}`} className={styles.link}>
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className={styles.link}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  וואטסאפ
                </a>
              </li>
              <li>
                <Link href="/contact" className={styles.link}>
                  טופס יצירת קשר
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          {accountLinks.length > 0 ? (
            <nav className={styles.accountLinks} aria-label="חשבון">
              {accountLinks.map((link) => (
                <Link key={link.href} href={link.href} className={styles.bottomLink}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ) : null}
          <p className={styles.credit}>
            אתר זה נבנה על ידי{' '}
            <a href="https://weblio.co.il" target="_blank" rel="noopener noreferrer">
              weblio
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}