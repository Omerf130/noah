'use client'

import type { CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'
import { homepageHeroBenefitCards } from '../../../lib/content/homepage'
import {
  HeroIconCheckCircle,
  HeroIconHeartOutline,
  HeroIconStethoscope,
} from './HeroIcons'
import styles from './HeroBenefitCards.module.scss'

function BenefitIcon({ name }: { name: (typeof homepageHeroBenefitCards)[number]['icon'] }) {
  switch (name) {
    case 'checkCircle':
      return <HeroIconCheckCircle />
    case 'stethoscope':
      return <HeroIconStethoscope />
    case 'heartOutline':
      return <HeroIconHeartOutline />
    default:
      return null
  }
}

export default function HeroBenefitCards() {
  const reducedMotion = useReducedMotion()

  return (
    <>
      {homepageHeroBenefitCards.map((card, index) => (
        <div
          key={card.id}
          className={[
            styles.card,
            styles[`position_${card.position}`],
            reducedMotion ? '' : styles[`float_${index}`],
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ '--card-rotation': `${card.rotation}deg` } as CSSProperties}
        >
          <div className={styles.text}>
            <p className={styles.title}>{card.title}</p>
            <p className={styles.description}>{card.description}</p>
          </div>
          <span className={styles.iconWrap} aria-hidden="true">
            <BenefitIcon name={card.icon} />
          </span>
        </div>
      ))}
    </>
  )
}