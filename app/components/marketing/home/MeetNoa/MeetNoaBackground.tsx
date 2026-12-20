import styles from './MeetNoaBackground.module.scss'

type SparkleProps = {
  className: string
  elongated?: boolean
}

function Sparkle({ className, elongated }: SparkleProps) {
  const path = elongated
    ? 'M16 0.5 17.6 13.2 31 16 17.6 18.8 16 31.5 14.4 18.8 1 16 14.4 13.2 16 0.5Z'
    : 'M12 2.5 13.4 9.2 20 10.6 13.4 12 12 18.7 10.6 12 4 10.6 10.6 9.2 12 2.5Z'

  return (
    <svg className={className} viewBox={elongated ? '0 0 32 32' : '0 0 24 24'} aria-hidden="true">
      <path fill="currentColor" d={path} />
    </svg>
  )
}

export default function MeetNoaBackground() {
  return (
    <div className={styles.artwork} aria-hidden="true">
      <svg
        className={styles.canvas}
        viewBox="0 0 960 880"
        preserveAspectRatio="xMaxYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="meetBaseWash" cx="72%" cy="48%" r="68%">
            <stop offset="0%" stopColor="#E5D6F7" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#EEE3FA" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F7F1FC" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="meetMidGlow" cx="58%" cy="62%" r="52%">
            <stop offset="0%" stopColor="#DCC7F2" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#EEE3FA" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#F7F1FC" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="meetLavLayerA" x1="100%" y1="8%" x2="20%" y2="92%">
            <stop offset="0%" stopColor="#DCC7F2" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#E5D6F7" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#F7F1FC" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="meetLavLayerB" x1="92%" y1="0%" x2="35%" y2="100%">
            <stop offset="0%" stopColor="#CBB0EC" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#DCC7F2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#EEE3FA" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="meetLavLayerC" x1="70%" y1="100%" x2="30%" y2="30%">
            <stop offset="0%" stopColor="#CBB0EC" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#F7F1FC" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="meetGoldCurveA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D5AC4E" stopOpacity="0.15" />
            <stop offset="35%" stopColor="#E8C66D" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F5D991" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="meetGoldCurveB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D5AC4E" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#E8C66D" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#F5D991" stopOpacity="0.4" />
          </linearGradient>
          <filter id="meetSoftBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        <rect width="960" height="880" fill="url(#meetBaseWash)" />
        <ellipse cx="680" cy="460" rx="420" ry="380" fill="url(#meetMidGlow)" filter="url(#meetSoftBlur)" />

        <path
          fill="url(#meetLavLayerA)"
          d="M 940 40
             C 880 180, 920 320, 860 460
             C 820 580, 720 680, 580 760
             C 440 835, 280 820, 200 700
             C 130 595, 160 450, 260 360
             C 360 275, 520 220, 660 200
             C 780 185, 880 120, 940 40 Z"
        />
        <path
          fill="url(#meetLavLayerB)"
          fillOpacity="0.9"
          d="M 820 0
             C 920 90, 960 240, 930 400
             C 905 530, 820 650, 690 730
             C 560 805, 400 790, 310 680
             C 230 580, 250 420, 340 310
             C 430 205, 590 140, 720 115
             C 780 102, 820 55, 820 0 Z"
        />
        <path
          fill="url(#meetLavLayerC)"
          d="M 760 520
             C 840 470, 910 530, 940 630
             C 965 715, 900 820, 780 860
             C 660 895, 520 860, 450 760
             C 390 675, 420 565, 510 510
             C 590 465, 680 560, 760 520 Z"
        />
        <path
          fill="#EEE3FA"
          fillOpacity="0.35"
          d="M 520 280
             C 460 240, 400 290, 420 370
             C 440 445, 520 480, 580 430
             C 635 385, 595 310, 520 280 Z"
        />

        <path
          fill="none"
          stroke="url(#meetGoldCurveA)"
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M 240 195
             C 340 130, 480 85, 620 72
             C 760 58, 870 95, 948 178"
        />
        <path
          fill="none"
          stroke="url(#meetGoldCurveB)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M 95 735
             C 175 640, 300 585, 420 535
             C 540 485, 650 455, 780 430
             C 850 418, 920 450, 955 520"
        />
      </svg>

      <Sparkle className={`${styles.sparkle} ${styles.sparkleGoldLarge}`} elongated />
      <Sparkle className={`${styles.sparkle} ${styles.sparkleGoldMid}`} elongated />
      <Sparkle className={`${styles.sparkle} ${styles.sparkleGoldLower}`} elongated />
      <Sparkle className={`${styles.sparkle} ${styles.sparkleLavUpper}`} />
      <Sparkle className={`${styles.sparkle} ${styles.sparkleLavLower}`} />

      <span className={`${styles.lavCircle} ${styles.lavCircleA}`} />
      <span className={`${styles.lavCircle} ${styles.lavCircleB}`} />
      <span className={`${styles.lavCircle} ${styles.lavCircleC}`} />
      <span className={`${styles.lavCircle} ${styles.lavCircleD}`} />

      <span className={`${styles.goldDot} ${styles.goldDotA}`} />
      <span className={`${styles.goldDot} ${styles.goldDotB}`} />
      <span className={`${styles.goldDot} ${styles.goldDotC}`} />
    </div>
  )
}