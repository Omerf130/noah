import Link from 'next/link'
import Container from '../../../ui/Container/Container'
import Icon from '../../Icon/Icon'
import { heeboMarketing } from '../../marketing-font'
import { homepagePainPoints } from '../../../../../lib/content/homepage'
import styles from './PainPoints.module.scss'

function PainPointsDivider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <svg viewBox="0 0 100 400" className={styles.dividerSvg} preserveAspectRatio="xMidYMid meet">
        <path
          d="M54 14 C22 72, 78 128, 46 196 C18 262, 76 318, 48 386"
          fill="none"
          stroke="#E9D8F7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M72 32 C92 96, 58 158, 80 224 C96 286, 64 342, 74 388"
          fill="none"
          stroke="#F3E2A6"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
        <path
          d="M34 44 C10 108, 40 168, 18 232 C6 292, 36 348, 26 392"
          fill="none"
          stroke="#DCC6EF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.72"
        />
        <circle cx="60" cy="108" r="2.75" fill="#E9D8F7" />
        <circle cx="28" cy="178" r="2.25" fill="#DCC6EF" opacity="0.85" />
        <circle cx="82" cy="248" r="2.5" fill="#F3E2A6" />
        <circle cx="44" cy="318" r="2" fill="#E9D8F7" opacity="0.9" />
        <circle cx="68" cy="352" r="1.75" fill="#F3E2A6" opacity="0.8" />
      </svg>
    </div>
  )
}

function CheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2.75 12.25 8.25 17.75 21.25 4.75"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HeartOutlineIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 19.35c-5.2-3.55-7.75-6.35-7.75-9.1C4.25 8.45 6.05 6.75 8.1 6.75c1.35 0 2.55.65 3.35 1.7l.55.7.55-.7c.8-1.05 2-1.7 3.35-1.7 2.05 0 3.85 1.7 3.85 3.5 0 2.75-2.55 5.55-7.75 9.1Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

type HomepagePainPointsProps = {
  content?: typeof homepagePainPoints
  title?: never
  items?: never
}

type AudiencePainPointsProps = {
  title: string
  items: readonly string[]
  content?: never
}

type PainPointsProps = HomepagePainPointsProps | AudiencePainPointsProps

function AudiencePainPoints({ title, items }: AudiencePainPointsProps) {
  return (
    <section className={styles.audienceWrapper} aria-labelledby="audience-pain-title">
      <Container>
        <header className={styles.audienceHeader}>
          <h2 id="audience-pain-title" className={styles.audienceTitle}>
            {title}
          </h2>
        </header>
        <ul className={styles.audienceList}>
          {items.map((text) => (
            <li key={text} className={styles.audienceItem}>
              <Icon name="checklist" className={styles.audienceIcon} size={28} />
              <p className={styles.audienceItemText}>{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function HomepagePainPoints({ content = homepagePainPoints }: HomepagePainPointsProps) {
  return (
    <section
      className={`${styles.section} ${heeboMarketing.className}`}
      aria-labelledby="pain-points-title"
    >
      <Container>
        <div className={styles.layout}>
          <div className={styles.contentColumn}>
            <h2 id="pain-points-title" className={styles.headline}>
              <span className={styles.headlinePurple}>{content.headlineLine1}</span>
              <span className={styles.headlineGold}>{content.headlineLine2}</span>
            </h2>

            <div className={styles.body}>
              {content.bodyLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className={styles.empathy}>
              <span className={styles.empathyIcon} aria-hidden="true">
                <HeartOutlineIcon />
              </span>
              <p className={styles.empathyText}>{content.empathyText}</p>
            </div>

            <Link href={content.ctaHref} className={styles.cta}>
              <span>{content.ctaLabel}</span>
              <ArrowLeftIcon />
            </Link>
          </div>

          <PainPointsDivider />

          <ul className={styles.cards}>
            {content.items.map((text) => (
              <li key={text} className={styles.card}>
                <span className={styles.cardIcon} aria-hidden="true">
                  <CheckIcon />
                </span>
                <p className={styles.cardText}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

export default function PainPoints(props: PainPointsProps) {
  if ('title' in props && props.title) {
    return <AudiencePainPoints title={props.title} items={props.items} />
  }
  return <HomepagePainPoints content={props.content} />
}