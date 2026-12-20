'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import Container from '../ui/Container/Container'
import { heeboMarketing } from '../marketing/marketing-font'
import {
  homepageHero,
  homepageHeroServiceHighlights,
} from '../../../lib/content/homepage'
import HeroBackground from './HeroBackground'
import HeroBenefitCards from './HeroBenefitCards'
import {
  HeroIconBook,
  HeroIconChat,
  HeroIconGraduation,
  HeroIconHeart,
  HeroIconLaptop,
} from './HeroIcons'
import styles from './Hero.module.scss'

const PORTRAIT_WIDTH = 1338
const PORTRAIT_HEIGHT = 1175

function HighlightIcon({ name }: { name: (typeof homepageHeroServiceHighlights)[number]['icon'] }) {
  switch (name) {
    case 'laptop':
      return <HeroIconLaptop />
    case 'graduation':
      return <HeroIconGraduation />
    case 'heart':
      return <HeroIconHeart />
    default:
      return null
  }
}

export default function Hero() {
  const reducedMotion = useReducedMotion()

  const fade = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] as const },
        }

  return (
    <section className={`${styles.hero} ${heeboMarketing.className}`} aria-labelledby="hero-title">
      <HeroBackground />
      <Container className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.contentColumn}>
            <motion.h1 id="hero-title" className={styles.headline} {...fade(0.05)}>
              <span className={styles.headlinePurple}>{homepageHero.headlineLine1}</span>
              <span className={styles.headlineGold}>{homepageHero.headlineLine2}</span>
            </motion.h1>

            <motion.div className={styles.body} {...fade(0.12)}>
              <p>{homepageHero.bodyLine1}</p>
              <p>{homepageHero.bodyLine2}</p>
              <p>{homepageHero.bodyLine3}</p>
            </motion.div>

            <motion.div className={styles.ctaRow} {...fade(0.2)}>
              <Link href={homepageHero.primaryHref} className={styles.ctaPrimary}>
                <HeroIconBook size={19} />
                <span>{homepageHero.primaryCta}</span>
              </Link>
              <Link href={homepageHero.secondaryHref} className={styles.ctaSecondary}>
                <HeroIconChat size={19} />
                <span>{homepageHero.secondaryCta}</span>
              </Link>
            </motion.div>
          </div>

          <div className={styles.visualColumn}>
            <div className={styles.portraitStage}>
              <div className={styles.portraitComposition}>
                <Image
                  src="/pics/hero.png"
                  alt={homepageHero.portraitAlt}
                  width={PORTRAIT_WIDTH}
                  height={PORTRAIT_HEIGHT}
                  className={styles.portrait}
                  sizes="(max-width: 768px) 88vw, (max-width: 1024px) 46vw, 44vw"
                  priority
                />
                <HeroBenefitCards />
              </div>
            </div>
          </div>

          <motion.div className={styles.highlights} {...fade(0.28)}>
            {homepageHeroServiceHighlights.map((item, index) => (
              <div key={item.id} className={styles.highlightItemWrap}>
                {index > 0 ? <span className={styles.highlightDivider} aria-hidden="true" /> : null}
                <Link href={item.href} className={styles.highlightItem}>
                  <span className={styles.highlightIcon} aria-hidden="true">
                    <HighlightIcon name={item.icon} />
                  </span>
                  <span className={styles.highlightTitle}>{item.title}</span>
                  <span className={styles.highlightDescription}>{item.description}</span>
                </Link>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}