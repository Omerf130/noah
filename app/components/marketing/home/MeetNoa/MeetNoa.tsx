import Image from 'next/image'
import Link from 'next/link'
import Container from '../../../ui/Container/Container'
import {
  HeroIconGraduation,
  HeroIconHeart,
  HeroIconStethoscope,
} from '../../../Hero/HeroIcons'
import { homepageMeetNoa } from '../../../../../lib/content/homepage'
import MeetNoaBackground from './MeetNoaBackground'
import styles from './MeetNoa.module.scss'

const PORTRAIT_WIDTH = 1294
const PORTRAIT_HEIGHT = 1216

type CredentialIcon = (typeof homepageMeetNoa.credentials)[number]['icon']

function CredentialIcon({ name }: { name: CredentialIcon }) {
  const size = 26
  switch (name) {
    case 'stethoscope':
      return <HeroIconStethoscope size={size} />
    case 'graduation':
      return <HeroIconGraduation size={size} />
    case 'heart':
      return <HeroIconHeart size={size} />
    default:
      return null
  }
}

function CtaArrowIcon() {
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

export default function MeetNoa() {
  return (
    <section
      className={styles.wrapper}
      id="about"
      aria-labelledby="meet-noa-title"
    >
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.portraitColumn}>
            <MeetNoaBackground />
            <div className={styles.portraitStage}>
              <Image
                src="/pics/nice.png"
                alt={homepageMeetNoa.portraitAlt}
                width={PORTRAIT_WIDTH}
                height={PORTRAIT_HEIGHT}
                className={styles.portraitImage}
                sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 520px"
              />
            </div>
          </div>

          <div className={styles.textColumn}>
            <div className={styles.textHead}>
              <p className={styles.eyebrow}>{homepageMeetNoa.eyebrow}</p>
              <h2 id="meet-noa-title" className={styles.title}>
                {homepageMeetNoa.title}
              </h2>
            </div>

            <div className={styles.textBody}>
              <div className={styles.paragraphs}>
                {homepageMeetNoa.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={styles.text}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <ul className={styles.credentials}>
                {homepageMeetNoa.credentials.map((item) => (
                  <li key={item.id} className={styles.credentialItem}>
                    <span className={styles.credentialIcon} aria-hidden="true">
                      <CredentialIcon name={item.icon} />
                    </span>
                    <span className={styles.credentialLabel}>{item.label}</span>
                  </li>
                ))}
              </ul>

              <Link href={homepageMeetNoa.ctaHref} className={styles.cta}>
                <span>{homepageMeetNoa.ctaLabel}</span>
                <CtaArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}