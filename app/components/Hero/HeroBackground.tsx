import styles from './HeroBackground.module.scss'

export default function HeroBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.gradientLayers} />
      <svg
        className={styles.waveSvg}
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heroLavenderFill" x1="0%" y1="100%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9D8F7" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#E9D8F7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E9D8F7" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="heroGoldStroke" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#CC962A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F9E7AE" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="heroWarmLower" cx="82%" cy="96%" r="72%">
            <stop offset="0%" stopColor="#FFF5D8" stopOpacity="0.98" />
            <stop offset="40%" stopColor="#FBE9B0" stopOpacity="0.78" />
            <stop offset="72%" stopColor="#F9E3A0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FCF9F7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heroWarmCorner" cx="100%" cy="100%" r="85%">
            <stop offset="0%" stopColor="#F9E3A0" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#FBE9B0" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFF5D8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          className={styles.lavenderWave}
          fill="url(#heroLavenderFill)"
          d="M0 380 C180 320 320 420 520 360 S920 300 1100 380 S1360 440 1440 400 L1440 520 L0 520 Z"
        />
        <path
          className={styles.lavenderWaveSoft}
          fill="url(#heroLavenderFill)"
          fillOpacity="0.32"
          d="M0 420 C220 360 400 460 620 400 S980 340 1200 420 S1400 480 1440 450 L1440 520 L0 520 Z"
        />
        <ellipse
          className={styles.warmLowerGlow}
          cx="1080"
          cy="505"
          rx="580"
          ry="210"
          fill="url(#heroWarmLower)"
        />
        <ellipse
          className={styles.warmCornerGlow}
          cx="1380"
          cy="520"
          rx="460"
          ry="220"
          fill="url(#heroWarmCorner)"
        />
        <path
          className={styles.warmLowerSweep}
          fill="url(#heroWarmLower)"
          fillOpacity="0.72"
          d="M720 520 C920 470 1080 430 1260 450 S1440 500 1440 520 Z"
        />
        <path
          className={styles.goldCurve}
          fill="none"
          stroke="url(#heroGoldStroke)"
          strokeWidth="2"
          d="M1440 80 C1200 160 1050 140 900 200 S650 280 500 240"
        />
        <path
          className={styles.goldCurveThin}
          fill="none"
          stroke="#CC962A"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          d="M1440 120 C1180 200 960 180 760 260 S520 320 380 300"
        />
        <ellipse className={styles.lavenderGlow} cx="180" cy="420" rx="280" ry="160" fill="#E9D8F7" fillOpacity="0.45" />
        <ellipse className={styles.goldGlow} cx="1180" cy="100" rx="220" ry="120" fill="#F9E7AE" fillOpacity="0.5" />
      </svg>
    </div>
  )
}