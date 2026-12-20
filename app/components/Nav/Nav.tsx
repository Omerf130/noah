'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { marketingNavLinks, type PublicAuthNavItem } from '../../../lib/navigation/auth-nav'
import { headerContactCta } from '../../../lib/content/homepage'
import { heeboMarketing } from '../marketing/marketing-font'
import { HeroIconPhone } from '../Hero/HeroIcons'
import styles from './Nav.module.scss'

const SCROLL_THRESHOLD = 12

type NavProps = {
  authItems: PublicAuthNavItem[]
}

function isNavLinkActive(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/'
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Nav({ authItems }: NavProps) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })

    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  const closeMenu = () => setIsMenuOpen(false)

  const mobileDrawerLinks = [...marketingNavLinks, ...authItems]

  return (
    <header
      className={[
        styles.navWrapper,
        heeboMarketing.className,
        isScrolled ? styles.scrolled : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <nav className={styles.navContainer} aria-label="ניווט ראשי">
        <div className={styles.logo}>
          <Link href="/" onClick={closeMenu}>
            <Image
              src="/pics/logo.jpeg"
              alt="נוח – לוגו ליווי סטודנטים לסיעוד"
              width={72}
              height={72}
              className={styles.logoImage}
              priority
            />
          </Link>
        </div>

        <div className={styles.centerLinks}>
          {marketingNavLinks.map((link) => {
            const active = isNavLinkActive(pathname, link.href)
            return (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                className={[styles.navLink, active ? styles.navLinkActive : ''].filter(Boolean).join(' ')}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        <div className={styles.actions}>
          <Link href={headerContactCta.href} className={styles.contactCta}>
            <HeroIconPhone size={17} />
            <span>{headerContactCta.label}</span>
          </Link>
          <div className={styles.authLinks}>
            {authItems.map((item) => (
              <Link key={`${item.href}-${item.label}`} href={item.href} className={styles.authLink}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="תפריט"
          aria-expanded={isMenuOpen}
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>

        {isMenuOpen ? <div className={styles.overlay} onClick={closeMenu} aria-hidden="true" /> : null}

        <div className={`${styles.mobileDrawer} ${isMenuOpen ? styles.mobileDrawerOpen : ''}`}>
          {mobileDrawerLinks.map((link) => {
            const active = isNavLinkActive(pathname, link.href)
            return (
              <Link
                key={`mobile-${link.href}-${link.label}`}
                href={link.href}
                onClick={closeMenu}
                className={[styles.mobileLink, active ? styles.mobileLinkActive : ''].filter(Boolean).join(' ')}
              >
                {link.label}
              </Link>
            )
          })}
          <Link href={headerContactCta.href} onClick={closeMenu} className={styles.mobileContactCta}>
            {headerContactCta.label}
          </Link>
        </div>
      </nav>
    </header>
  )
}