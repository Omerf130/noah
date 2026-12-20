import Link from 'next/link'
import Container from '../../../ui/Container/Container'
import { heeboMarketing } from '../../marketing-font'
import {
  HeroIconGraduation,
  HeroIconHeart,
  HeroIconLaptop,
} from '../../../Hero/HeroIcons'
import { homepageServices } from '../../../../../lib/content/homepage'
import ServicesBackground from './ServicesBackground'
import styles from './ServicesShowcase.module.scss'

type ServiceIconName = (typeof homepageServices.items)[number]['icon']

function ServiceCardIcon({ name }: { name: ServiceIconName }) {
  const iconSize = 30
  switch (name) {
    case 'laptop':
      return <HeroIconLaptop size={iconSize} />
    case 'graduation':
      return <HeroIconGraduation size={iconSize} />
    case 'heart':
      return <HeroIconHeart size={iconSize} />
    default:
      return null
  }
}

function CtaArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19 12H5m0 0 6-6m-6 6 6 6"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ServicesShowcase() {
  return (
    <section
      className={`${styles.wrapper} ${heeboMarketing.className}`}
      id="services"
      aria-labelledby="services-title"
    >
      <ServicesBackground />

      <Container className={styles.inner}>
        <header className={styles.header}>
          <h2 id="services-title" className={styles.title}>
            {homepageServices.title}
          </h2>
          <p className={styles.subtitle}>
            {homepageServices.subtitleLines.map((line) => (
              <span key={line} className={styles.subtitleLine}>
                {line}
              </span>
            ))}
          </p>
        </header>

        <div className={styles.cards}>
          {homepageServices.items.map((service) => (
            <article key={service.id} className={styles.card}>
              <div className={styles.iconCircle} aria-hidden="true">
                <ServiceCardIcon name={service.icon} />
              </div>

              <h3 className={styles.cardTitle}>{service.title}</h3>

              <p className={styles.cardText}>{service.text}</p>

              <Link href={service.href} className={styles.cta}>
                <span>{homepageServices.ctaLabel}</span>
                <CtaArrowIcon />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}